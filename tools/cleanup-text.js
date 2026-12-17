'use strict';
// Limpieza de textos de la carta: typos, tildes, nombres de marca, descripciones en MAYÚSCULAS y notas de papas.
// Solo toca texto visible (nombres, descripciones, notas, categorías, promos). No cambia precios, ids ni orden.
// Uso: node tools/cleanup-text.js <slug|--seed> [--apply]      (sin --apply es un simulacro que muestra cada cambio)
const fs = require('fs');
const path = require('path');
const store = require('../store');

// [patrón, reemplazo]  (con límites de palabra para no tocar otras palabras)
const FIXES = [
  [/\bFalafell\b/g, 'Falafel'], [/\bfalafell\b/g, 'falafel'],
  [/\bCheescake\b/g, 'Cheesecake'], [/\bBloddy\b/g, 'Bloody'], [/\bBeafeter\b/g, 'Beefeater'],
  [/\bRamazzoti\b/g, 'Ramazzotti'], [/\bJamaica Pink\b/g, 'Jamaican Pink'], [/\bJagermeister\b/g, 'Jägermeister'],
  [/\bFusion\b/g, 'Fusión'], [/\bCafe\b/g, 'Café'], [/\bTe Dilmah\b/g, 'Té Dilmah'], [/\bSangria\b/g, 'Sangría'],
  [/\bMelon\b/g, 'Melón'], [/\bSandwich\b/g, 'Sándwich'], [/\bsandwich\b/g, 'sándwich'], [/\bMonsters\b/g, 'Monster'],
  [/\bMenu Junaeb\b/g, 'Menú Junaeb'],
];
const TEXT_KEYS = new Set(['n', 'd', 'nt', 'name', 'sub', 'desc', 'text', 'title', 'exd', 'ext', 'l', 'pl']);

function fixText(s) { let o = s; for (const [re, to] of FIXES) o = o.replace(re, to); return o; }

// "PISCO, LIMON, GOMA" -> "Pisco, limón, goma"
function sentenceCase(s) {
  let o = s.toLowerCase().replace(/\blimon\b/g, 'limón').replace(/\bcafe\b/g, 'café');
  o = o.replace(/\b(campari|corona|beefeater)\b/g, w => w[0].toUpperCase() + w.slice(1));
  return o.charAt(0).toUpperCase() + o.slice(1);
}
const isShout = s => s && s === s.toUpperCase() && /[A-ZÁÉÍÓÚÑ]{4}/.test(s);
const SPECIAL_DESC = { 'Fernet': '+ $1.000 con bebida', 'Gin Beefeater (3 Oz)': 'Corto de gin' };

const NOTE_FRIES = 'Incluye papas fritas y salsas de la casa a elección.';

function cleanup(raw) {
  const m = store.clean(raw);
  const changes = [];
  const note = (where, a, b) => { if (a !== b) changes.push(`${where}\n     - ${JSON.stringify(a)}\n     + ${JSON.stringify(b)}`); };

  for (const it of m.items) {
    const w = `"${it.n}"`;
    // 1) la descripción cortada de Fusión: la nota empieza en minúscula = continúa la descripción
    const lines = it.nt ? it.nt.split('\n') : [];
    if (lines.length && /^[a-záéíóúñ]/.test(lines[0]) && it.d && /\.$/.test(it.d)) {
      const nd = it.d.replace(/\.$/, '') + ', ' + lines[0], nnt = lines.slice(1).join('\n');
      note(w + ' descripción', it.d, nd); note(w + ' nota', it.nt, nnt); it.d = nd; it.nt = nnt;
    }
    // 2) platos con "Con papas / Sin papas": la nota debe decir qué incluye cada uno
    if (it.pl === 'Con papas' && (it.v || []).some(v => v.l === 'Sin papas') && it.nt.includes(NOTE_FRIES)) {
      const nnt = it.nt.replace(NOTE_FRIES, 'Con papas: incluye papas fritas y salsas de la casa a elección.\nSin papas: incluye salsas de la casa a elección.');
      note(w + ' nota', it.nt, nnt); it.nt = nnt;
    }
    // 3) descripciones en mayúsculas
    if (isShout(it.d)) { const nd = SPECIAL_DESC[it.n] || sentenceCase(it.d); note(w + ' descripción', it.d, nd); it.d = nd; }
  }
  // 4) typos y tildes en todo el texto visible (platos, categorías, secciones, promociones, ingredientes de "Arma tu…")
  const walk = (o, where) => {
    if (Array.isArray(o)) return o.forEach((x, i) => walk(x, where));
    if (o && typeof o === 'object') for (const k of Object.keys(o)) {
      if (typeof o[k] === 'string' && TEXT_KEYS.has(k)) { const nv = fixText(o[k]); if (nv !== o[k]) { note(`${where} ${k}`, o[k], nv); o[k] = nv; } }
      else if (o[k] && typeof o[k] === 'object') walk(o[k], k === 'items' ? '' : (o.n ? `"${o.n}"` : o.name ? `[${o.name}]` : where));
    }
  };
  walk(m, '');
  return { menu: store.clean(m), changes };
}
module.exports = { cleanup };

if (require.main === module) {
  const args = process.argv.slice(2), apply = args.includes('--apply'), useSeed = args.includes('--seed');
  const slug = args.find(a => !a.startsWith('--'));
  if (!useSeed && !slug) { console.log('Uso: node tools/cleanup-text.js <slug|--seed> [--apply]'); process.exit(1); }
  const seedFile = path.join(__dirname, '..', 'seed', 'krallik.json');
  let menu;
  if (useSeed) menu = JSON.parse(fs.readFileSync(seedFile, 'utf8'));
  else { const r = store.getRestaurant(slug); if (!r) { console.error('No existe ese local.'); process.exit(1); } menu = JSON.parse(r.menu); }
  const out = cleanup(menu);
  out.changes.forEach(c => console.log(' • ' + c));
  const money = JSON.stringify(menu.items.map(i => [i.p, i.v])) === JSON.stringify(store.clean(menu).items.map(i => [i.p, i.v]));
  console.log(`\n${out.changes.length} cambios de texto. Precios sin tocar: ${money ? 'sí' : 'REVISAR'}. Platos: ${out.menu.items.length}`);
  if (!apply) { console.log('Simulacro: no se guardó nada. Agrega --apply para guardar.'); process.exit(0); }
  if (useSeed) { fs.writeFileSync(seedFile, JSON.stringify(out.menu, null, 2)); console.log('Seed actualizado (el anterior queda en git).'); }
  else {
    const dir = path.join(store.DATA_DIR, 'backups'); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, `${slug}-antes-de-limpieza-${Date.now()}.json`); fs.writeFileSync(f, JSON.stringify(menu));
    store.saveMenu(slug, out.menu); console.log('Guardado. Copia previa en ' + f + ' (y en Versiones anteriores del panel).');
  }
  process.exit(0);
}
