'use strict';
// Administración desde la terminal.
//   node cli.js list
//   node cli.js create <slug> "<Nombre del local>"
//   node cli.js passwd <slug>
const store = require('./store');
const [cmd, slug, name] = process.argv.slice(2);

if (cmd === 'list') {
  for (const r of store.listRestaurants()) console.log(`/${r.slug}\t${r.name}`);
} else if (cmd === 'create' && slug && name) {
  if (!store.validSlug(slug)) { console.error('Slug inválido. Usa minúsculas, números y guiones.'); process.exit(1); }
  if (store.getRestaurant(slug)) { console.error('Ya existe.'); process.exit(1); }
  const pw = store.createRestaurant(slug, name);
  console.log(`Creado /${slug}\nPanel: /${slug}/admin\nContraseña: ${pw}`);
} else if (cmd === 'passwd' && slug) {
  if (!store.getRestaurant(slug)) { console.error('No existe.'); process.exit(1); }
  const pw = store.randomPassword();
  store.setPassword(slug, pw);
  console.log(`Nueva contraseña de /${slug}: ${pw}`);
} else {
  console.log('Uso:\n  node cli.js list\n  node cli.js create <slug> "<Nombre>"\n  node cli.js passwd <slug>');
}
