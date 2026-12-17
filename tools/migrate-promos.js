'use strict';
// Convierte las promociones "hechas a mano" (copias de platos con el precio rebajado) en reglas de descuento:
//   - "Happy Hour 50%": 29 cócteles copiados  ->  una regla -50% sobre la subcategoría Cócteles (menos los que no entran)
//   - "Promo del lunes / martes": platos copiados con -$1.000  ->  una regla de -$1.000 solo para esos platos
// Antes de borrar una copia comprueba que su precio sea exactamente el del plato original menos el descuento;
// las copias que no cuadran se dejan y se avisa. Agrega además el calendario semanal que falta, APAGADO, para que el dueño lo confirme.
// Uso: node tools/migrate-promos.js <slug|--seed> [--apply]     (sin --apply es un simulacro)
const fs = require('fs');
const path = require('path');
const store = require('../store');
const { friesKey, words } = require('./migrate-variants');

const price = p => (typeof p === 'number' ? p : null);
const sameName = (a, b) => words(a).join(' ') === words(b).join(' ');

function migratePromos(raw) {
  const m = store.clean(raw);                       // asegura ids y precios numéricos
  const log = [], keep = [];
  const cat = re => m.cats.find(c => re.test(c.name));
  const itemsIn = c => m.items.filter(i => i.c === c.id);
  const drop = new Set();
  const addPromo = p => { m.promos.push({ id: 'pr' + require('crypto').randomBytes(5).toString('hex'), title: '', text: '', on: true, days: [], from: 18, to: 23, pct: 0, scopeG: '*', scopeCs: [], ...p }); };

  // ---- Happy Hour 50% ----
  const hh = cat(/^happy hour 50%/i), cocteles = m.cats.find(c => c.name === 'Cócteles');
  let hhSkip = [];
  if (hh && cocteles) {
    const base = itemsIn(cocteles), alias = { 'mojito saborizado': 'mojito sabores', 'daiquiri saborizado': 'daiquiri sabores' };
    const matched = new Set(); let bad = 0;
    for (const c of itemsIn(hh)) {
      const nm = c.n.replace(/\s*50%\s*$/i, '').trim(), key = alias[words(nm).join(' ')] || nm;
      const b = base.find(x => sameName(x.n, key));
      if (!b) { keep.push(`Happy Hour: "${c.n}" no tiene plato original en Cócteles`); bad++; continue; }
      if (price(b.p) == null || Math.round(b.p / 2) !== c.p) { keep.push(`Happy Hour: "${c.n}" cuesta ${c.p} y la mitad de "${b.n}" sería ${Math.round(b.p / 2)}`); bad++; continue; }
      matched.add(b.id); drop.add(c);
    }
    hhSkip = base.filter(b => !matched.has(b.id)).map(b => b.id);
    log.push(`Happy Hour 50%: ${matched.size} copias verificadas, ${hhSkip.length} cócteles quedan fuera: ${base.filter(b => hhSkip.includes(b.id)).map(b => b.n).join(', ')}`);
    const ex = m.promos.find(p => /happy hour/i.test(p.title + ' ' + p.text)) || null;
    const rule = { title: 'Happy Hour 50%', text: 'Happy Hour: cócteles al 50% de 18:00 a 23:00.', pct: 50, scopeG: cocteles.g, scopeCs: [cocteles.id], skip: hhSkip };
    if (ex) Object.assign(ex, rule); else addPromo({ ...rule, days: [1, 2] });
    // calendario semanal pendiente de confirmar: Happy Hour 20% de viernes a domingo (apagada)
    addPromo({ title: 'Happy Hour 20% (confirmar)', text: 'Happy Hour: cócteles al 20% de 18:00 a 23:00.', on: false, days: [5, 6, 0], pct: 20, scopeG: cocteles.g, scopeCs: [cocteles.id], skip: hhSkip });
    log.push('Happy Hour 20% (vie, sáb y dom) agregado APAGADO: sale de la foto del menú y falta confirmarlo.');
  }

  // ---- Promo del lunes / martes (-$1.000) ----
  const findBase = (it, kind) => {
    const k = friesKey(it.n.replace(/\s*promo\s*$/i, ' ').trim() + (/(con|sin)\s+papas/i.test(it.n) ? '' : ''));
    if (!k) return null;
    const cand = m.items.filter(x => !x.n.match(/promo/i) && x.pl && words(x.n).filter(w => w !== 'armado').sort().join(' ') === k.key)[0];
    return cand ? { item: cand, label: k.kind === 'con' ? 'Con papas' : 'Sin papas' } : null;
  };
  const dayPromo = (re, day, title, text) => {
    const c = cat(re); if (!c) return [];
    const ids = [];
    for (const it of itemsIn(c)) {
      const b = findBase(it);
      if (!b) { keep.push(`${title}: "${it.n}" no se encontró el plato original`); continue; }
      const orig = b.label === 'Con papas' ? b.item.p : (b.item.v || []).find(v => v.l === 'Sin papas')?.p;
      if (orig == null || orig - 1000 !== it.p) { keep.push(`${title}: "${it.n}" cuesta ${it.p} y "${b.item.n}" ${b.label.toLowerCase()} menos $1.000 sería ${orig == null ? '?' : orig - 1000}`); continue; }
      drop.add(it); if (!ids.includes(b.item.id)) ids.push(b.item.id);
    }
    log.push(`${title}: ${ids.length} platos originales con -$1.000`);
    if (ids.length) addPromo({ title, text, days: [day], amt: 1000, only: ids });
    return ids;
  };
  dayPromo(/^promo del lunes/i, 1, 'Promo del lunes', 'Lunes: $1.000 menos en shawarmas de pollo.');
  dayPromo(/^promo del martes/i, 2, 'Promo del martes', 'Martes: $1.000 menos en shawarmas mixtos.');

  // ---- resto de la semana, según la foto del menú (apagadas, para confirmar) ----
  const byName = re => m.items.filter(i => i.pl && re.test(i.n)).map(i => i.id);
  const casa = itemsIn(cat(/^shawarmas de la casa/i) || { id: '-' }).map(i => i.id);
  const draft = (title, text, day, ids, scopeCs) => addPromo({ title: title + ' (confirmar)', text, on: false, days: [day], amt: 1000, ...(ids && ids.length ? { only: ids } : {}), ...(scopeCs ? { scopeCs } : {}) });
  draft('Promo del miércoles', 'Miércoles: $1.000 menos en shawarma de vacuno.', 3, byName(/^shawarma (armado )?vacuno/i));
  draft('Promo del jueves', 'Jueves: $1.000 menos en shawarmas de la casa.', 4, casa);
  draft('Promo del viernes', 'Viernes: $1.000 menos en shawarma falafel y veggie.', 5, byName(/^shawarma armado (falafell|veggie)/i));
  const sw = [cat(/^arma tu sándwich/i), cat(/^hamburguesas$/i)].filter(Boolean);
  if (sw.length) draft('Promo del sábado', 'Sábado: $1.000 menos en sándwich y hamburguesa.', 6, sw.flatMap(c => itemsIn(c).map(i => i.id)));
  log.push('Miércoles a sábado agregados APAGADOS (salen de la foto del menú; hay que confirmar días, horas y platos).');

  // ---- borrar las copias verificadas y las categorías que queden vacías ----
  m.items = m.items.filter(i => !drop.has(i));
  const used = new Set(m.items.map(i => i.c));
  for (const c of m.cats.filter(c => !used.has(c.id))) log.push(`categoría vacía eliminada: ${c.name}`);
  m.cats = m.cats.filter(c => used.has(c.id));
  return { menu: store.clean(m), log, keep, removed: drop.size };
}
module.exports = { migratePromos };

if (require.main === module) {
  const args = process.argv.slice(2), apply = args.includes('--apply'), useSeed = args.includes('--seed');
  const slug = args.find(a => !a.startsWith('--'));
  if (!useSeed && !slug) { console.log('Uso: node tools/migrate-promos.js <slug|--seed> [--apply]'); process.exit(1); }
  const seedFile = path.join(__dirname, '..', 'seed', 'krallik.json');
  let menu;
  if (useSeed) menu = JSON.parse(fs.readFileSync(seedFile, 'utf8'));
  else { const r = store.getRestaurant(slug); if (!r) { console.error('No existe ese local.'); process.exit(1); } menu = JSON.parse(r.menu); }
  const out = migratePromos(menu);
  out.log.forEach(l => console.log(l));
  if (out.keep.length) { console.log('\nNo se tocaron (no cuadran):'); out.keep.forEach(k => console.log('  - ' + k)); }
  console.log(`\nCopias eliminadas: ${out.removed}   Platos: ${menu.items.length} -> ${out.menu.items.length}   Promociones: ${(menu.promos || []).length} -> ${out.menu.promos.length}`);
  if (!apply) { console.log('Simulacro: no se guardó nada. Agrega --apply para guardar.'); process.exit(0); }
  if (useSeed) { fs.writeFileSync(seedFile, JSON.stringify(out.menu, null, 2)); console.log('Seed actualizado (el anterior queda en git).'); }
  else {
    const dir = path.join(store.DATA_DIR, 'backups'); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, `${slug}-antes-de-promos-${Date.now()}.json`); fs.writeFileSync(f, JSON.stringify(menu));
    store.saveMenu(slug, out.menu); console.log('Guardado. Copia previa en ' + f + ' (y en Versiones anteriores del panel).');
  }
  process.exit(0);
}
