'use strict';
// Nombres simples para las categorías y secciones del menú de Krallik (demo). Uso: node tools/rename-demo.js
const fs = require('node:fs');
const path = require('node:path');
const GROUPS = { promos: 'Promos', comer: 'Para comer', tablas: 'Tablas', extras: 'Extras', tragos: 'Tragos', cervezas: 'Cervezas y vinos', bebidas: 'Bebidas y postres' };
const CATS = {
  'Arma tu shawama': 'Arma tu shawarma',
  'Hamburguesa con papas': 'Hamburguesas con papas',
  'Sandwich sin papas': 'Sándwiches sin papas',
  'Extras': 'Papas y extras',
  'Bebestibles': 'Bebidas',
  'Algo dulce': 'Postres',
  'Coctelería': 'Cócteles',
  'Cocteleria de autor': 'Cócteles de autor',
  'Mocktails (sin alcohol)': 'Sin alcohol',
  'Cervezas envasadas': 'Cervezas de botella',
  'Happy hour 50% lun-mar': 'Happy Hour 50%',
  'Promo lunes': 'Promo del lunes',
  'Promo martes': 'Promo del martes',
  'Descuento cocteleria de autor': 'Cócteles de autor con descuento',
};
function apply(menu) {
  for (const c of menu.cats) if (CATS[c.name]) c.name = CATS[c.name];
  for (const g of menu.groups || []) if (GROUPS[g.id]) g.name = GROUPS[g.id];
  return menu;
}
const seedFile = path.join(__dirname, '..', 'seed', 'krallik.json');
fs.writeFileSync(seedFile, JSON.stringify(apply(JSON.parse(fs.readFileSync(seedFile, 'utf8'))), null, 1));
const store = require('../store');
const r = store.getRestaurant('krallik');
if (r) store.saveMenu('krallik', apply(JSON.parse(r.menu)));
console.log('listo');
