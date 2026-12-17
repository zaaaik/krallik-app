'use strict';
// Solo para ver el panel con datos: inserta visitas INVENTADAS de los últimos 30 días.
//   node tools/demo-stats.js <slug>          agrega datos de ejemplo
//   node tools/demo-stats.js <slug> --clear  borra todas las estadísticas de ese local
const store = require('../store');
const [slug, flag] = process.argv.slice(2);
if (!slug || !store.getRestaurant(slug)) { console.log('Uso: node tools/demo-stats.js <slug> [--clear]'); process.exit(1); }
if (flag === '--clear') { store.db.prepare('DELETE FROM stats WHERE slug = ?').run(slug); console.log('Estadísticas borradas.'); process.exit(0); }
const items = JSON.parse(store.getRestaurant(slug).menu).items;
const pick = n => items.filter(i => i.id).slice(0, 40).filter((_, k) => k % Math.max(1, Math.floor(40 / n)) === 0).slice(0, n);
const hot = pick(8);
const up = store.db.prepare('INSERT INTO stats (slug, day, k, n) VALUES (?, ?, ?, ?) ON CONFLICT (slug, day, k) DO UPDATE SET n = excluded.n');
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < 30; i++) {
  const day = store.db.prepare('SELECT 1').get() && new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' }).format(new Date(Date.now() - i * 86400000));
  const dow = new Date(Date.now() - i * 86400000).getDay(), weekend = dow === 5 || dow === 6;
  const v = Math.round((40 + rnd() * 30 + (weekend ? 60 : 0)) * (1 + (30 - i) / 90));
  up.run(slug, day, 'v', v); up.run(slug, day, 'q', Math.round(v * (0.25 + rnd() * 0.15)));
  hot.forEach((it, k) => up.run(slug, day, 'd:' + it.id, Math.round(v * (0.5 - k * 0.05) * (0.6 + rnd() * 0.6))));
}
console.log('Datos de ejemplo agregados a', slug, '(son inventados; bórralos con --clear).');
process.exit(0);
