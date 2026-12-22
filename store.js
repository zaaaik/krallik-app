'use strict';
// Base de datos (SQLite incluido en Node) y reglas de los datos del menú.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(path.join(DATA_DIR, 'menu.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS restaurants (
    slug TEXT PRIMARY KEY, name TEXT NOT NULL, pass TEXT NOT NULL,
    menu TEXT NOT NULL, updated INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL, menu TEXT NOT NULL, at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS secrets (k TEXT PRIMARY KEY, v TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS stats (slug TEXT NOT NULL, day TEXT NOT NULL, k TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (slug, day, k));
`);

// ---- contraseñas ----
function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const h = crypto.scryptSync(pw, salt, 64);
  return salt.toString('hex') + ':' + h.toString('hex');
}
function verifyPassword(pw, stored) {
  const [s, h] = String(stored).split(':');
  if (!s || !h) return false;
  const calc = crypto.scryptSync(pw, Buffer.from(s, 'hex'), 64);
  const want = Buffer.from(h, 'hex');
  return calc.length === want.length && crypto.timingSafeEqual(calc, want);
}
// Versión asíncrona: no congela el servidor mientras calcula (importante en equipos lentos).
function verifyPasswordAsync(pw, stored) {
  return new Promise(resolve => {
    const [s, h] = String(stored).split(':');
    if (!s || !h) return resolve(false);
    crypto.scrypt(pw, Buffer.from(s, 'hex'), 64, (err, calc) => {
      const want = Buffer.from(h, 'hex');
      resolve(!err && calc.length === want.length && crypto.timingSafeEqual(calc, want));
    });
  });
}
function randomPassword() { return crypto.randomBytes(9).toString('base64url'); }

// ---- secreto para firmar sesiones (se guarda, así sobreviven reinicios) ----
function sessionSecret() {
  const row = db.prepare('SELECT v FROM secrets WHERE k = ?').get('session');
  if (row) return row.v;
  const v = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO secrets (k, v) VALUES (?, ?)').run('session', v);
  return v;
}

// ---- limpieza de lo que llega del panel ----
const exOf = v => (Array.isArray(v) ? v : []).slice(0, 30).map(x => ({ n: str(x && x.n, 80), p: str(x && x.p, 40) })).filter(x => x.n);
const str = (v, n) => String(v ?? '').replace(/<[^>]*>/g, '').trim().slice(0, n);
// precio en pesos como entero (acepta número o texto antiguo como "$8.500"); null si no hay precio válido
function priceOf(v) {
  if (typeof v === 'number') return Number.isFinite(v) && v >= 0 && v <= 99999999 ? Math.round(v) : null;
  const m = /^\$?\s*(\d[\d.]*)$/.exec(String(v ?? '').trim()); if (!m) return null;
  const n = Number(m[1].replace(/\./g, '')); return Number.isFinite(n) && n <= 99999999 ? n : null;
}
// variantes: el precio principal (p) lleva su etiqueta (pl); las demás van en v [{l, p}], p. ej. "Con papas" / "Sin papas"
const variantsOf = v => (Array.isArray(v) ? v : []).slice(0, 6).map(x => ({ l: str(x && x.l, 40), p: priceOf(x && x.p) })).filter(x => x.l || x.p != null);
// Title Case en español: mayúscula inicial en cada palabra, salvo conectores (de, y, con...) que no abren el título.
const SMALL = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y', 'e', 'o', 'u', 'a', 'al', 'con', 'sin', 'en', 'por', 'para', 'un', 'una', 'the', 'of', 'on', 'and', 'with']);
const ACRONYM = new Set(['ipa', 'bbq', 'xl', 'xxl', 'pet']);
function titleCase(s) {
  let first = true;
  return String(s ?? '').replace(/[^\s\-\/(]+/gu, w => {
    const lw = w.toLocaleLowerCase('es'), core = lw.replace(/[^\p{L}]/gu, '');
    const isFirst = first; first = false;
    if (!core || /^\d/.test(lw)) return lw;
    if (ACRONYM.has(core)) return lw.toLocaleUpperCase('es');
    if (!isFirst && SMALL.has(core)) return lw;
    const i = lw.search(/\p{L}/u);
    return lw.slice(0, i) + lw[i].toLocaleUpperCase('es') + lw.slice(i + 1);
  });
}
const IMG_RE = /^\/uploads\/[a-f0-9]{16,64}\.(webp|jpg|png)$/;
const GLB_RE = /^\/mu\/[a-f0-9]{16,64}\.glb$/;
// medidas reales del modelo en metros [ancho, alto, fondo]
const dimsOf = v => Array.isArray(v) && v.length === 3 && v.every(n => typeof n === 'number' && Number.isFinite(n) && n > 0 && n <= 100) ? v.map(n => Math.round(n * 1e5) / 1e5) : null;
const hooks = { afterSave: null }; // el servidor lo usa para limpiar fotos huérfanas
const hourOf = (v, def) => { const n = Number(v); return Number.isFinite(n) ? Math.min(24, Math.max(0, Math.round(n))) : def; };
const daysOf = v => [...new Set((Array.isArray(v) ? v : []).map(Number).filter(n => Number.isInteger(n) && n >= 0 && n <= 6))];
const idOf = v => String(v ?? '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
const idsOf = v => [...new Set((Array.isArray(v) ? v : []).filter(x => typeof x === 'string').map(idOf).filter(Boolean))].slice(0, 400);
// lo que clean() borraría sin avisar: se revisa antes de publicar desde el panel (respaldos y menús antiguos siguen pasando solo por clean)
const PROMO_MAX = 30;
function promosError(d) {
  const list = (Array.isArray(d && d.promos) ? d.promos : []).filter(p => p && typeof p === 'object');
  if (list.length > PROMO_MAX) return 'Hay más de ' + PROMO_MAX + ' promociones. Elimina las que sobran.';
  const p = list.find(x => !str(x.text, 200));
  return p ? 'A la promoción «' + (str(p.title, 80) || 'sin título') + '» le falta el texto.' : '';
}
function clean(d) {
  // secciones: agrupan categorías. Con días, la sección se destaca solo esos días.
  const groups = [], gids = new Set();
  for (const g of Array.isArray(d.groups) ? d.groups : []) {
    const id = String(g.id ?? '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
    if (!id || gids.has(id)) continue;
    gids.add(id);
    groups.push({ id, name: str(g.name, 60), desc: str(g.desc, 200), days: daysOf(g.days), from: hourOf(g.from, 0), to: hourOf(g.to, 24) });
  }
  const cats = [], ids = new Set();
  for (const c of Array.isArray(d.cats) ? d.cats : []) {
    const id = String(c.id ?? '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
    if (!id || ids.has(id)) continue;
    ids.add(id);
    cats.push({ id, name: str(c.name, 80), sub: str(c.sub, 200), g: gids.has(c.g) ? c.g : '', ...(exOf(c.ex).length ? { ex: exOf(c.ex) } : {}), ...(str(c.exd, 200) ? { exd: str(c.exd, 200) } : {}), ...(str(c.ext, 40) ? { ext: str(c.ext, 40) } : {}) });
  }
  const items = [], iids = new Set();
  for (const i of Array.isArray(d.items) ? d.items.slice(0, 3000) : []) {
    if (!ids.has(i.c)) continue;
    // id estable del plato: las promociones lo usan para elegir platos concretos
    let iid = typeof i.id === 'string' && /^[a-zA-Z0-9_-]{1,40}$/.test(i.id) ? i.id : '';
    const until = Math.round(Number(i.until)) || 0;   // agotado hasta esta hora (milisegundos); sin valor = hasta que lo repongan
    if (!iid || iids.has(iid)) { do { iid = 'i' + crypto.randomBytes(5).toString('hex'); } while (iids.has(iid)); }
    iids.add(iid);
    const sp = i.nt === undefined ? splitNotes(str(i.d, 700)) : null;   // datos antiguos: las notas salen de la descripción
    items.push({
      id: iid, c: i.c, n: titleCase(str(i.n, 120)), d: sp ? str(sp.d, 400) : str(i.d, 400), nt: sp ? str(sp.nt, 300) : str(i.nt, 300), p: priceOf(i.p),
      ...(str(i.pl, 40) ? { pl: str(i.pl, 40) } : {}), ...(variantsOf(i.v).length ? { v: variantsOf(i.v) } : {}),
      m: ['shawarma', 'tabla'].includes(i.m) ? i.m : '',
      veg: i.veg ? 1 : 0, off: i.off && !(until && until <= Date.now()) ? 1 : 0,
      ...(i.off && until > Date.now() ? { until } : {}),
      img: IMG_RE.test(i.img) ? i.img : '',
      glb: GLB_RE.test(i.glb) ? i.glb : '',
      ...(dimsOf(i.md) ? { md: dimsOf(i.md) } : {}),
    });
  }
  // promociones: antes había una sola (texto normal + texto mientras estaba activa); ahora son varias independientes,
  // cada una con su propio interruptor, y solo se muestran al cliente mientras están activas.
  const rawPromos = Array.isArray(d.promos) ? d.promos
    : (d.promo && typeof d.promo === 'object' ? [{ ...d.promo, text: d.promo.liveText || d.promo.text, on: true }] : []);
  const promos = [], pids = new Set();
  for (const p of rawPromos.slice(0, PROMO_MAX)) {
    if (!p || typeof p !== 'object') continue;
    const text = str(p.text, 200); if (!text) continue;
    let id = typeof p.id === 'string' ? p.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) : '';
    if (!id || pids.has(id)) id = crypto.randomBytes(6).toString('hex');
    pids.add(id);
    // descuento: '*' = todo el menú, '' = sin sección, o el id de una sección; las subcategorías (si hay) deben ser de esa sección
    let scopeG = typeof p.scopeG !== 'string' || p.scopeG === '*' ? '*' : idOf(p.scopeG);
    const rawCs = Array.isArray(p.scopeCs) ? p.scopeCs : (typeof p.scopeC === 'string' && p.scopeC ? [p.scopeC] : []);   // datos antiguos: una sola subcategoría
    // si los grupos elegidos que quedan están todos en una misma sección, la promoción los sigue a esa sección
    const chosenCs = idsOf(rawCs), secOf = new Map(cats.map(c => [c.id, c.g]));
    const secs = new Set(chosenCs.filter(c => secOf.has(c)).map(c => secOf.get(c)));
    if (secs.size === 1) scopeG = [...secs][0];
    const okCs = chosenCs.filter(c => secOf.get(c) === scopeG);
    const pct = Math.round(Number(p.pct)) || 0;
    const amt = Math.round(Number(p.amt)) || 0;   // descuento fijo en pesos por plato (p. ej. -$1.000)
    const chosen = idsOf(p.only), okOnly = chosen.filter(x => iids.has(x)), skip = idsOf(p.skip).filter(x => iids.has(x));   // solo estos platos / todos menos estos
    // si ya no queda nada de lo elegido, se apaga y conserva lo elegido: una lista vacía significaría "todo" y ampliaría el descuento.
    // Sin descuento (solo mensaje) sigue encendida: el alcance no le afecta
    const lost = (pct > 0 || amt > 0) && (chosen.length ? !okOnly.length : chosenCs.length ? !okCs.length
      : scopeG !== '*' && !(scopeG ? gids.has(scopeG) : cats.some(c => !c.g)));
    const scopeCs = okCs.length ? okCs : chosenCs, only = okOnly.length ? okOnly : chosen;
    promos.push({
      id, title: str(p.title, 80), text, on: p.on !== false && !lost, days: daysOf(p.days), from: hourOf(p.from, 18), to: hourOf(p.to, 23),
      pct: Math.min(90, Math.max(0, pct)), ...(amt > 0 ? { amt: Math.min(1000000, amt) } : {}), scopeG, scopeCs,
      ...(only.length ? { only } : {}), ...(skip.length ? { skip } : {}),
    });
  }
  const url = str(d.url, 200), close = Number.isInteger(d.close) && d.close >= 0 && d.close <= 23 ? d.close : null;   // hora de cierre del local (para "agotado hasta el cierre")
  return { name: str(d.name, 80) || 'Menú', ...(/^https?:\/\/[^\s<>"']+$/i.test(url) ? { url } : {}), ...(close != null ? { close } : {}), groups, cats, items, promos };
}

// Reparte las categorías existentes en secciones, según su nombre. Solo si el menú aún no tiene secciones.
const plain = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const GROUP_RULES = [
  ['promos', 'Promos', /happy|promo|descuento/, [1, 2], 18, 23, 'Descuentos y promociones del día. Revisa los días y horarios de cada una.'],
  ['tablas', 'Tablas', /tabla/, [], 0, 24, 'Para compartir entre amigos, o arma la tuya con tus ingredientes.'],
  ['comer', 'Para comer', /shawarma|shawama|\bass\b|sandwich|hamburguesa/, [], 0, 24, 'Elige uno de la casa o arma el tuyo con tus ingredientes favoritos.'],
  ['extras', 'Extras', /extra|salsa|nino/, [], 0, 24, 'Papas, salsas y menú para los más chicos.'],
  ['tragos', 'Tragos', /cocteler|cocteles|destilad|sin alcohol|mocktail/, [], 0, 24, 'Cócteles clásicos y de autor, destilados y opciones sin alcohol.'],
  ['cervezas', 'Cervezas y vinos', /cerveza|vino/, [], 0, 24, 'Cervezas de botella y vinos para acompañar tu comida.'],
  ['bebidas', 'Bebidas y postres', /bebest|bebidas|dulce|postre/, [], 0, 24, 'Bebidas para refrescarte y algo dulce para cerrar.'],
];
const GROUP_ORDER = ['promos', 'comer', 'tablas', 'extras', 'tragos', 'cervezas', 'bebidas'];
function autoGroup(menu) {
  if (Array.isArray(menu.groups) && menu.groups.length) return null;
  const used = new Set();
  const cats = (menu.cats || []).map(c => {
    const n = plain(c.name);
    const rule = GROUP_RULES.find(r => r[2].test(n));
    if (rule) used.add(rule[0]);
    return { ...c, g: rule ? rule[0] : '' };
  });
  if (!used.size) return null;
  const groups = GROUP_ORDER.filter(id => used.has(id)).map(id => {
    const r = GROUP_RULES.find(x => x[0] === id);
    return { id, name: r[1], ...(r[6] ? { desc: r[6] } : {}), days: r[3] || [], from: r[4] ?? 0, to: r[5] ?? 24 };
  });
  return { ...menu, groups, cats };
}
// Notas aparte de la descripción: separa las que antes iban dentro del mismo texto
// (líneas que terminan en punto, o las frases que siguen a la primera).
function splitNotes(d) {
  const t = String(d || '').trim(); if (!t) return { d: '', nt: '' };
  if (/\n/.test(t)) {
    const lines = t.split(/\n+/).map(x => x.trim()).filter(Boolean);
    const notes = lines.filter(l => /\.$/.test(l)), keep = lines.filter(l => !/\.$/.test(l));
    return notes.length ? { d: keep.join('\n'), nt: notes.join('\n') } : { d: t, nt: '' };
  }
  const sent = t.split(/(?<=\.)\s+/).map(x => x.trim()).filter(Boolean);
  return sent.length < 2 ? { d: t, nt: '' } : { d: sent[0], nt: sent.slice(1).join('\n') };
}
function ensureGroups() {
  for (const { slug } of listRestaurants()) {
    const cur = JSON.parse(getRestaurant(slug).menu);
    const next = autoGroup(cur);
    if (next) saveMenu(slug, next);
    else {
      const items = cur.items || [];
      const needNotes = items.some(i => i.nt === undefined && splitNotes(i.d).nt);
      const needIds = items.some(i => !i.id);
      const needPromos = cur.promo && !Array.isArray(cur.promos);   // datos antiguos: una sola promoción (ahora son varias)
      if (needNotes || needPromos || needIds || items.some(i => titleCase(i.n) !== i.n)) saveMenu(slug, cur);   // y nombres a Title Case
    }
  }
}

// ---- estadísticas: solo contadores por día (sin IP, sin cookies, sin datos personales) ----
const dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' });
const chileDay = (d = new Date()) => dayFmt.format(d);
let lastPrune = 0;
function hit(slug, k) {
  db.prepare('INSERT INTO stats (slug, day, k, n) VALUES (?, ?, ?, 1) ON CONFLICT (slug, day, k) DO UPDATE SET n = n + 1').run(slug, chileDay(), k);
  if (Date.now() - lastPrune > 86400000) { lastPrune = Date.now(); db.prepare('DELETE FROM stats WHERE day < ?').run(chileDay(new Date(Date.now() - 400 * 86400000))); }
}
// días = cuántos días hacia atrás (1 = solo hoy). Devuelve serie diaria, totales, platos más vistos y últimas publicaciones.
function statsFor(slug, days) {
  days = Math.max(1, Math.min(90, Math.round(days) || 7));
  const list = []; for (let i = days - 1; i >= 0; i--) list.push(chileDay(new Date(Date.now() - i * 86400000)));
  const rows = db.prepare('SELECT day, k, n FROM stats WHERE slug = ? AND day >= ?').all(slug, list[0]);
  const series = list.map(d => ({ d, v: 0, q: 0 })), at = new Map(series.map(x => [x.d, x])), dish = {};
  for (const r of rows) {
    const x = at.get(r.day); if (!x) continue;
    if (r.k === 'v') x.v += r.n; else if (r.k === 'q') x.q += r.n; else if (r.k.startsWith('d:')) dish[r.k.slice(2)] = (dish[r.k.slice(2)] || 0) + r.n;
  }
  const top = Object.entries(dish).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id, n]) => ({ id, n }));
  const saves = db.prepare('SELECT at FROM history WHERE slug = ? ORDER BY id DESC LIMIT 6').all(slug).map(r => r.at);
  const cur = getRestaurant(slug); if (cur && !saves.length) saves.push(cur.updated);
  return { series, v: series.reduce((a, x) => a + x.v, 0), q: series.reduce((a, x) => a + x.q, 0), top, saves };
}

// ---- operaciones ----
const validSlug = s => /^[a-z0-9][a-z0-9-]{0,40}$/.test(s);
const getRestaurant = slug => db.prepare('SELECT * FROM restaurants WHERE slug = ?').get(slug);
const listRestaurants = () => db.prepare('SELECT slug, name FROM restaurants ORDER BY slug').all();

function createRestaurant(slug, name, menu, password) {
  const pw = password || randomPassword();
  const data = clean({ ...(menu || { cats: [{ id: 'c1', name: 'Platos', sub: '' }], items: [] }), name });
  db.prepare('INSERT INTO restaurants (slug, name, pass, menu, updated) VALUES (?, ?, ?, ?, ?)')
    .run(slug, data.name, hashPassword(pw), JSON.stringify(data), Date.now());
  return pw;
}
function saveMenu(slug, raw) {
  const data = clean(raw);
  if (!data.cats.length) throw new Error('empty');
  const cur = getRestaurant(slug);
  if (cur) {
    db.prepare('INSERT INTO history (slug, menu, at) VALUES (?, ?, ?)').run(slug, cur.menu, Date.now());
    db.prepare('DELETE FROM history WHERE slug = ? AND id NOT IN (SELECT id FROM history WHERE slug = ? ORDER BY id DESC LIMIT 30)').run(slug, slug);
  }
  db.prepare('UPDATE restaurants SET name = ?, menu = ?, updated = ? WHERE slug = ?').run(data.name, JSON.stringify(data), Date.now(), slug);
  if (hooks.afterSave) { try { hooks.afterSave(); } catch (e) {} }
  return data;
}
// Versiones anteriores: las copias guardadas en history (30 como máximo), las más recientes primero.
function listVersions(slug) {
  return db.prepare('SELECT id, at, menu FROM history WHERE slug = ? ORDER BY id DESC LIMIT 30').all(slug).map(r => {
    let n = 0; try { n = (JSON.parse(r.menu).items || []).length; } catch {}
    return { id: r.id, at: r.at, items: n };
  });
}
// Aplica una copia del historial. El estado actual queda en history, así que se puede deshacer.
function restoreVersion(slug, id) {
  const row = db.prepare('SELECT menu FROM history WHERE slug = ? AND id = ?').get(slug, id);
  if (!row) return null;
  return saveMenu(slug, JSON.parse(row.menu));
}
function setPassword(slug, pw) {
  db.prepare('UPDATE restaurants SET pass = ? WHERE slug = ?').run(hashPassword(pw), slug);
}

module.exports = {
  splitNotes,
  verifyPasswordAsync,
  titleCase, priceOf, hit, statsFor,
  db, DATA_DIR, IMG_RE, GLB_RE, hooks, hashPassword, verifyPassword, randomPassword, sessionSecret, clean, promosError, validSlug,
  getRestaurant, listRestaurants, createRestaurant, saveMenu, setPassword, ensureGroups, listVersions, restoreVersion,
};
