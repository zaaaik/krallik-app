'use strict';
// Servidor del menú: sin dependencias externas. Requiere Node 22.5 o más nuevo.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const store = require('./store');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC = path.join(__dirname, 'public');
const SECRET = store.sessionSecret();
const SESSION_MS = 7 * 24 * 3600 * 1000;
const UPLOADS = path.join(store.DATA_DIR, 'uploads');
const MAX_IMG = 2 * 1024 * 1024;            // una foto: 2 MB como máximo
const MAX_RESTORE = 80 * 1024 * 1024;       // un respaldo completo: 80 MB como máximo
const IMG_NAME = /^[a-f0-9]{16,64}\.(webp|jpg|png)$/;
const IMG_TYPE = { webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png' };

// ---- primer arranque: crea Krallik con el menú que ya tenían ----
if (!store.listRestaurants().length) {
  const seedFile = path.join(__dirname, 'seed', 'krallik.json');
  if (fs.existsSync(seedFile)) {
    const pw = process.env.KRALLIK_PASSWORD || undefined;
    const used = store.createRestaurant('krallik', 'Krallik', JSON.parse(fs.readFileSync(seedFile, 'utf8')), pw);
    console.log('\n  Menú "krallik" creado.');
    if (!process.env.KRALLIK_PASSWORD) console.log('  Contraseña del administrador (guárdala y cámbiala en el panel):  ' + used + '\n');
  }
}

store.ensureGroups(); // menús antiguos sin secciones: se reparten solos la primera vez

// ---- fotos de los platos ----
// Tipo real por los primeros bytes (nunca por lo que diga el cliente).
function sniffImage(b) {
  if (b.length < 12) return null;
  if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return 'jpg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) return 'png';
  if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return 'webp';
  return null;
}
// Borra de uploads lo que ningún menú (actual o en el historial) usa y tiene más de una hora.
function cleanOrphans() {
  let names; try { names = fs.readdirSync(UPLOADS); } catch { return; }
  if (!names.length) return;
  const used = new Set();
  const scan = text => { for (const m of String(text).matchAll(/\/uploads\/([a-f0-9]{16,64}\.(?:webp|jpg|png))/g)) used.add(m[1]); };
  for (const r of store.db.prepare('SELECT menu FROM restaurants').all()) scan(r.menu);
  for (const r of store.db.prepare('SELECT menu FROM history').all()) scan(r.menu);
  const limit = Date.now() - 3600 * 1000;
  for (const n of names) {
    if (!IMG_NAME.test(n) || used.has(n)) continue;
    try { const f = path.join(UPLOADS, n); if (fs.statSync(f).mtimeMs < limit) fs.unlinkSync(f); } catch {}
  }
}
const scheduleClean = () => setImmediate(() => { try { cleanOrphans(); } catch (e) { console.error('limpieza de fotos:', e.message); } });
store.hooks.afterSave = scheduleClean;
scheduleClean();
const uploadsLog = new Map(); // ip -> instantes de subidas recientes
function uploadAllowed(ip) {
  const now = Date.now(), list = (uploadsLog.get(ip) || []).filter(t => t > now - 3600 * 1000);
  if (list.length >= 60) { uploadsLog.set(ip, list); return false; }
  list.push(now); uploadsLog.set(ip, list); return true;
}

// ---- sesiones ----
const fingerprint = r => crypto.createHash('sha256').update(r.pass).digest('hex').slice(0, 16);
const sign = (slug, exp, r) => crypto.createHmac('sha256', SECRET).update(`${slug}.${exp}.${fingerprint(r)}`).digest('hex');
function makeToken(r) { const exp = Date.now() + SESSION_MS; return `${r.slug}.${exp}.${sign(r.slug, exp, r)}`; }
function readCookie(req, name) {
  for (const part of String(req.headers.cookie || '').split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return '';
}
function authed(req, slug) {
  const [s, exp, mac] = readCookie(req, 'sid').split('.');
  if (s !== slug || !exp || !mac || Number(exp) < Date.now()) return null;
  const r = store.getRestaurant(slug);
  if (!r) return null;
  const want = Buffer.from(sign(slug, exp, r)), got = Buffer.from(mac);
  return want.length === got.length && crypto.timingSafeEqual(want, got) ? r : null;
}
const isHttps = req => req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https';
function cookie(req, value, maxAge) {
  return `sid=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}` + (isHttps(req) ? '; Secure' : '');
}

// ---- freno a intentos de contraseña ----
const fails = new Map();
function blocked(ip) { const f = fails.get(ip); return f && f.until > Date.now(); }
function fail(ip) {
  const f = fails.get(ip) || { n: 0, until: 0 };
  f.n++;
  if (f.n >= 5) { f.until = Date.now() + 5 * 60 * 1000; f.n = 0; }
  fails.set(ip, f);
}
const clientIp = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();

// ---- utilidades ----
const SEC = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(self), accelerometer=(self), gyroscope=(self), magnetometer=(self), xr-spatial-tracking=(self)',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob:; worker-src 'self' blob:; frame-ancestors 'none'",
};
// gzip: reduce ~70% el peso de html, js, json y modelos; lo comprimido de archivos se guarda en memoria
const gzCache = new Map();
const COMPRESSIBLE = /^(text\/|application\/(javascript|json)|image\/svg|model\/gltf-binary)/;
function send(res, code, body, type = 'text/plain; charset=utf-8', extra = {}, key) {
  const h = { 'Content-Type': type, ...SEC, ...extra };
  if (res.gzip && COMPRESSIBLE.test(type) && body.length > 1024) {
    let z = key && gzCache.get(key);
    if (!z) {
      z = zlib.gzipSync(body, { level: 6 });
      if (key) { gzCache.set(key, z); if (gzCache.size > 60) gzCache.delete(gzCache.keys().next().value); }
    }
    h['Content-Encoding'] = 'gzip'; h['Vary'] = 'Accept-Encoding'; body = z;
  }
  res.writeHead(code, h);
  res.end(body);
}
const json = (res, code, obj, extra) => send(res, code, JSON.stringify(obj), 'application/json; charset=utf-8', { 'Cache-Control': 'no-store', ...extra });
function readBody(req, limit = 1024 * 1024) {
  return readRaw(req, limit).then(b => { try { return JSON.parse(b.toString() || '{}'); } catch { throw new Error('bad_json'); } });
}
function readRaw(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > limit) { reject(new Error('too_big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
function file(res, rel, type, cache) {
  const f = path.join(PUBLIC, rel);
  if (!f.startsWith(PUBLIC + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return send(res, 404, 'No encontrado');
  const st = fs.statSync(f);
  send(res, 200, fs.readFileSync(f), type, { 'Cache-Control': cache }, f + ':' + st.mtimeMs);
}
const page404 = res => send(res, 404, '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:system-ui;background:#120d0b;color:#f6ece4;display:grid;place-items:center;height:100vh;margin:0"><p>Este menú no existe.</p>', 'text/html; charset=utf-8');

// ---- rutas ----
async function handle(req, res) {
  res.gzip = /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  const url = new URL(req.url, 'http://x');
  const parts = url.pathname.split('/').filter(Boolean);
  const method = req.method;

  if (url.pathname === '/healthz') return send(res, 200, 'ok');
  if (url.pathname === '/favicon.ico') return send(res, 204, '');

  if (method === 'GET' && (parts[0] === 'vendor' || parts[0] === 'models' || url.pathname === '/dishes.js')) {
    const ext = path.extname(url.pathname);
    const type = { '.js': 'application/javascript; charset=utf-8', '.glb': 'model/gltf-binary' }[ext];
    if (!type) return send(res, 404, 'No encontrado');
    return file(res, url.pathname, type, 'public, max-age=86400');
  }

  // Fotos de los platos (públicas, nombre al azar, no cambian nunca)
  if (method === 'GET' && parts[0] === 'uploads' && parts.length === 2) {
    let name = ''; try { name = decodeURIComponent(parts[1]); } catch {}
    if (!IMG_NAME.test(name)) return send(res, 404, 'No encontrado');
    let data; try { data = fs.readFileSync(path.join(UPLOADS, name)); } catch { return send(res, 404, 'No encontrado'); }
    return send(res, 200, data, IMG_TYPE[name.split('.')[1]], { 'Cache-Control': 'public, max-age=31536000, immutable' });
  }

  // API pública: el menú
  if (parts[0] === 'api' && parts[1] === 'menu' && parts[2] && method === 'GET') {
    const r = store.validSlug(parts[2]) && store.getRestaurant(parts[2]);
    if (!r) return json(res, 404, { error: 'not_found' });
    return send(res, 200, r.menu, 'application/json; charset=utf-8', { 'Cache-Control': 'no-cache' }, 'menu:' + r.slug + ':' + r.updated);
  }

  // API del administrador: /api/:slug/...
  if (parts[0] === 'api' && parts[1] && parts[2]) {
    const slug = parts[1], action = parts[2];
    if (!store.validSlug(slug) || !store.getRestaurant(slug)) return json(res, 404, { error: 'not_found' });
    if (method !== 'GET' && req.headers['x-requested-with'] !== 'fetch') return json(res, 403, { error: 'csrf' });

    if (action === 'login' && method === 'POST') {
      const ip = clientIp(req);
      if (blocked(ip)) return json(res, 429, { error: 'Demasiados intentos. Espera unos minutos.' });
      const body = await readBody(req, 4096);
      const r = store.getRestaurant(slug);
      if (typeof body.password !== 'string' || !(await store.verifyPasswordAsync(body.password, r.pass))) { fail(ip); return json(res, 401, { error: 'Contraseña incorrecta.' }); }
      fails.delete(ip);
      return json(res, 200, { ok: 1 }, { 'Set-Cookie': cookie(req, makeToken(r), SESSION_MS / 1000) });
    }
    if (action === 'logout' && method === 'POST') return json(res, 200, { ok: 1 }, { 'Set-Cookie': cookie(req, '', 0) });

    const r = authed(req, slug);
    if (!r) return json(res, 401, { error: 'login' });

    if (action === 'me' && method === 'GET') return json(res, 200, { ok: 1, name: r.name });
    if (action === 'menu' && method === 'PUT') {
      const saved = store.saveMenu(slug, await readBody(req));
      return json(res, 200, { ok: 1, items: saved.items.length });
    }
    if (action === 'upload' && method === 'POST') {
      if (Number(req.headers['content-length']) > MAX_IMG) return json(res, 413, { error: 'La foto pesa más de 2 MB.' }, { Connection: 'close' });
      if (!uploadAllowed(clientIp(req))) return json(res, 429, { error: 'Demasiadas fotos en poco tiempo. Intenta más tarde.' });
      const buf = await readRaw(req, MAX_IMG);
      const ext = sniffImage(buf);
      if (!ext) return json(res, 415, { error: 'El archivo no es una imagen válida (JPG, PNG o WebP).' });
      fs.mkdirSync(UPLOADS, { recursive: true });
      const name = crypto.randomBytes(16).toString('hex') + '.' + ext;
      fs.writeFileSync(path.join(UPLOADS, name), buf);
      return json(res, 200, { ok: 1, url: '/uploads/' + name });
    }
    if (action === 'backup' && method === 'GET') {
      const menu = JSON.parse(r.menu), images = {};
      for (const it of menu.items) {
        const n = String(it.img || '').slice('/uploads/'.length);
        if (!it.img || images[n] || !IMG_NAME.test(n)) continue;
        try { images[n] = fs.readFileSync(path.join(UPLOADS, n)).toString('base64'); } catch {}
      }
      const day = new Date().toISOString().slice(0, 10);
      return json(res, 200, { version: 1, savedAt: new Date().toISOString(), menu, images },
        { 'Content-Disposition': `attachment; filename="krallik-respaldo-${day}.json"` });
    }
    if (action === 'restore' && method === 'POST') {
      let body;
      try { body = await readBody(req, MAX_RESTORE); }
      catch (e) { return json(res, e.message === 'too_big' ? 413 : 400, { error: e.message === 'too_big' ? 'El respaldo es demasiado grande (máximo 80 MB).' : 'El archivo no es un respaldo válido.' }); }
      if (!body || body.version !== 1 || !body.menu || typeof body.menu !== 'object' || !Array.isArray(body.menu.cats) || !body.menu.cats.length || !Array.isArray(body.menu.items))
        return json(res, 400, { error: 'El archivo no es un respaldo de Krallik válido.' });
      const imgs = body.images && typeof body.images === 'object' && !Array.isArray(body.images) ? body.images : {};
      const decoded = new Map();
      for (const [name, b64] of Object.entries(imgs)) {
        if (!IMG_NAME.test(name)) return json(res, 400, { error: 'El respaldo trae una imagen con nombre no permitido.' });
        if (typeof b64 !== 'string' || b64.length > Math.ceil(MAX_IMG / 3) * 4 + 4) return json(res, 400, { error: 'Una imagen del respaldo pesa más de 2 MB.' });
        const buf = Buffer.from(b64, 'base64');
        if (buf.length > MAX_IMG) return json(res, 400, { error: 'Una imagen del respaldo pesa más de 2 MB.' });
        const ext = sniffImage(buf);
        if (!ext || ext !== name.split('.')[1]) return json(res, 400, { error: 'El respaldo trae un archivo que no es una imagen válida.' });
        decoded.set(name, buf);
      }
      // fotos que el menú nombra pero ni el respaldo ni el servidor tienen: se quitan en vez de dejar enlaces rotos
      for (const it of body.menu.items) {
        const n = String((it && it.img) || '').slice('/uploads/'.length);
        if (it && it.img && !decoded.has(n) && !(IMG_NAME.test(n) && fs.existsSync(path.join(UPLOADS, n)))) it.img = '';
      }
      let saved;
      try {
        fs.mkdirSync(UPLOADS, { recursive: true });
        for (const [name, buf] of decoded) fs.writeFileSync(path.join(UPLOADS, name), buf);
        saved = store.saveMenu(slug, body.menu);
      } catch (e) { return json(res, 400, { error: 'No se pudo restaurar: el menú del respaldo no es válido.' }); }
      return json(res, 200, { ok: 1, items: saved.items.length });
    }
    if (action === 'versions' && method === 'GET' && parts.length === 3) return json(res, 200, store.listVersions(slug));
    if (action === 'versions' && method === 'POST' && parts.length === 5 && parts[4] === 'restore') {
      if (!/^[0-9]{1,12}$/.test(parts[3])) return json(res, 400, { error: 'Versión no válida.' });
      let saved;
      try { saved = store.restoreVersion(slug, Number(parts[3])); }
      catch (e) { return json(res, 400, { error: 'No se pudo restaurar esa versión.' }); }
      if (!saved) return json(res, 404, { error: 'Esa versión ya no existe.' });
      return json(res, 200, { ok: 1, items: saved.items.length });
    }
    if (action === 'password' && method === 'POST') {
      const body = await readBody(req, 4096);
      if (!(await store.verifyPasswordAsync(String(body.old || ''), r.pass))) return json(res, 401, { error: 'La contraseña actual no coincide.' });
      if (String(body.new || '').length < 8) return json(res, 400, { error: 'La nueva contraseña necesita al menos 8 caracteres.' });
      store.setPassword(slug, String(body.new));
      const r2 = store.getRestaurant(slug);
      return json(res, 200, { ok: 1 }, { 'Set-Cookie': cookie(req, makeToken(r2), SESSION_MS / 1000) });
    }
    return json(res, 404, { error: 'not_found' });
  }

  // Páginas
  if (method === 'GET') {
    if (parts.length === 0) {
      const all = store.listRestaurants();
      if (all.length === 1) return send(res, 302, '', 'text/plain', { Location: '/' + all[0].slug });
      return page404(res);
    }
    if (store.validSlug(parts[0]) && store.getRestaurant(parts[0])) {
      if (parts.length === 1) return file(res, 'index.html', 'text/html; charset=utf-8', 'no-cache');
      if (parts.length === 2 && parts[1] === 'admin') return file(res, 'admin.html', 'text/html; charset=utf-8', 'no-cache');
    }
    return page404(res);
  }
  return send(res, 405, 'Método no permitido');
}

http.createServer((req, res) => {
  handle(req, res).catch(e => {
    const code = e.message === 'too_big' ? 413 : e.message === 'bad_json' ? 400 : e.message === 'empty' ? 400 : 500;
    if (code === 500) console.error(e);
    if (!res.headersSent) json(res, code, { error: code === 500 ? 'error' : e.message });
  });
}).listen(PORT, () => console.log(`Menú en http://localhost:${PORT}`));
