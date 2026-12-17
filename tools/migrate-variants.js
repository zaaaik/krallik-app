'use strict';
// Junta en un solo plato las copias que solo cambian por una variante:
//   "Sigir con Papas" + "Sigir sin Papas"            -> Sigir  (Con papas / Sin papas)
//   "Tabla 1 (2-3 Personas)" + "(4-5 Personas)"      -> Tabla 1 (2-3 personas / 4-5 personas)
// Uso:
//   node tools/migrate-variants.js <slug>            simulacro: muestra qué haría, no guarda nada
//   node tools/migrate-variants.js <slug> --apply    guarda (antes deja una copia en data/backups/ y en el historial de versiones)
//   node tools/migrate-variants.js --seed [--apply]  lo mismo sobre seed/krallik.json
const fs = require('fs');
const path = require('path');

const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const words = s => strip(s).replace(/hamb\./g, 'hamburguesa').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);

// "Shawarma Armado Vacuno con Papas" y "Shawarma Vacuno Armado sin Papas" deben dar la misma clave
const FRIES = /\s*\b(con|sin)\s+papas\b\s*(promo)?\s*$/i;
const SIZE = /\s*\(\s*(\d)\s*-\s*(\d)(?:\s*personas?)?\s*\)\s*$/i;

function friesKey(n) { const m = FRIES.exec(n); if (!m) return null; const base = n.replace(FRIES, '').trim(); return { base, kind: m[1].toLowerCase(), key: words(base).filter(w => w !== 'armado').sort().join(' ') }; }
function sizeKey(n) { const m = SIZE.exec(n); if (!m) return null; const base = n.replace(SIZE, '').trim(); return { base, size: m[1] + '-' + m[2], key: words(base).join(' ') }; }
const tidy = n => n.replace(/\bHamb\./i, 'Hamburguesa').replace(/\s+/g, ' ').trim();

function migrate(menu) {
  const m = JSON.parse(JSON.stringify(menu));
  const log = [];
  const price = p => { const x = /(\d[\d.]*)/.exec(String(p ?? '')); return typeof p === 'number' ? p : (x ? Number(x[1].replace(/\./g, '')) : null); };

  // 1) con papas / sin papas (de la misma sección "Para comer"); el plato "con papas" queda y recibe el precio "sin papas"
  const withF = new Map(), without = [];
  for (const it of m.items) {
    const k = friesKey(it.n); if (!k || /promo/i.test(it.n)) continue;
    if (k.kind === 'con') (withF.get(k.key) || withF.set(k.key, []).get(k.key)).push(it); else without.push([it, k]);
  }
  const drop = new Set(), orphans = [];
  for (const [it, k] of without) {
    const cand = (withF.get(k.key) || []).find(x => !x._m);
    if (!cand) { orphans.push(it.n); continue; }
    cand._m = 1; drop.add(it);
    cand.pl = 'Con papas'; cand.v = [{ l: 'Sin papas', p: price(it.p) }];
    if (!cand.d && it.d) cand.d = it.d;
    if (it.off && !cand.off) { /* si uno está agotado y el otro no, se deja disponible: se revisa a mano */ }
    cand.n = tidy(friesKey(cand.n).base);
    log.push(`papas  ${cand.n}: ${price(cand.p)} / ${price(it.p)}   (quita "${it.n}")`);
  }
  for (const k of withF.values()) for (const it of k) if (!it._m) { orphans.push(it.n + '  (con papas, sin pareja)'); }

  // 2) tamaños 2-3 / 4-5 personas
  const bySize = new Map();
  for (const it of m.items) { const k = sizeKey(it.n); if (!k) continue; const kk = it.c + '|' + k.key; (bySize.get(kk) || bySize.set(kk, []).get(kk)).push([it, k]); }
  for (const list of bySize.values()) {
    if (list.length < 2) continue;
    list.sort((a, b) => a[1].size.localeCompare(b[1].size));
    const [main, mk] = list[0];
    main.n = tidy(mk.base); main.pl = mk.size.replace('-', '-') + ' personas';
    main.v = list.slice(1).map(([it, k]) => { drop.add(it); return { l: k.size + ' personas', p: price(it.p) }; });
    log.push(`tamaño ${main.n}: ${list.map(([it, k]) => k.size + '=' + price(it.p)).join(' / ')}`);
  }

  m.items = m.items.filter(i => !drop.has(i)).map(i => { delete i._m; return i; });
  // categorías que quedaron vacías (p. ej. "Shawarmas sin papas")
  const used = new Set(m.items.map(i => i.c));
  const emptied = m.cats.filter(c => !used.has(c.id));
  m.cats = m.cats.filter(c => used.has(c.id));
  for (const c of m.cats) { const nn = c.name.replace(/\s+con\s+papas\s*$/i, '').trim(); if (nn !== c.name) { log.push(`categoría renombrada: ${c.name} -> ${nn}`); c.name = nn; } }
  for (const c of emptied) log.push(`categoría vacía eliminada: ${c.name}`);
  return { menu: m, log, orphans, before: menu.items.length, after: m.items.length };
}
module.exports = { migrate, friesKey, words };

if (require.main === module) {
  const args = process.argv.slice(2), apply = args.includes('--apply'), useSeed = args.includes('--seed');
  const slug = args.find(a => !a.startsWith('--'));
  if (!useSeed && !slug) { console.log('Uso: node tools/migrate-variants.js <slug|--seed> [--apply]'); process.exit(1); }
  let menu, store;
  const seedFile = path.join(__dirname, '..', 'seed', 'krallik.json');
  if (useSeed) menu = JSON.parse(fs.readFileSync(seedFile, 'utf8'));
  else { store = require('../store'); const r = store.getRestaurant(slug); if (!r) { console.error('No existe ese local.'); process.exit(1); } menu = JSON.parse(r.menu); }
  const out = migrate(menu);
  out.log.forEach(l => console.log(l));
  if (out.orphans.length) { console.log('\nSin pareja (no se tocaron):'); out.orphans.forEach(o => console.log('  - ' + o)); }
  console.log(`\nPlatos: ${out.before} -> ${out.after}   Categorías: ${menu.cats.length} -> ${out.menu.cats.length}`);
  if (!apply) { console.log('Simulacro: no se guardó nada. Agrega --apply para guardar.'); process.exit(0); }
  if (useSeed) { fs.writeFileSync(seedFile + '.bak', JSON.stringify(menu, null, 2)); fs.writeFileSync(seedFile, JSON.stringify(out.menu, null, 2)); console.log('Seed actualizado (copia en seed/krallik.json.bak).'); }
  else {
    const dir = path.join(store.DATA_DIR, 'backups'); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, `${slug}-antes-de-variantes-${Date.now()}.json`); fs.writeFileSync(f, JSON.stringify(menu));
    store.saveMenu(slug, out.menu); console.log('Guardado. Copia previa en ' + f + ' (y en Versiones anteriores del panel).');
  }
  process.exit(0);
}
