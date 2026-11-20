'use strict';
// Lectura, validación y ajuste de tamaño de modelos 3D en formato GLB (glTF 2.0 binario). Sin dependencias.
const MAGIC = 0x46546C67, T_JSON = 0x4E4F534A, T_BIN = 0x004E4942;
const BLOCKED = ['KHR_draco_mesh_compression', 'EXT_meshopt_compression', 'KHR_texture_basisu'];
const COMP_MSG = 'Este modelo usa compresión (Draco, Meshopt o Basis) y el menú no puede leerla. Vuelve a exportarlo sin compresión (en Blender: Exportar glTF 2.0 > formato .glb, con "Compresión" desactivada) y súbelo otra vez.';

class GlbError extends Error { constructor(msg, status = 400) { super(msg); this.status = status; } }

const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const num = v => typeof v === 'number' && Number.isFinite(v);

// Separa el archivo en JSON + BIN con todas las comprobaciones de estructura.
function parse(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 20) throw new GlbError('El archivo no es un modelo .glb válido (es demasiado pequeño).', 415);
  if (buf.readUInt32LE(0) !== MAGIC) throw new GlbError('El archivo no es un modelo .glb válido (no empieza con "glTF"). Exporta tu modelo como "glTF binario (.glb)".', 415);
  if (buf.readUInt32LE(4) !== 2) throw new GlbError('El modelo debe ser glTF versión 2.', 415);
  if (buf.readUInt32LE(8) !== buf.length) throw new GlbError('El archivo .glb está incompleto o dañado (su tamaño no coincide). Vuelve a exportarlo e inténtalo de nuevo.');
  let off = 12, json = null, bin = null, n = 0;
  while (off < buf.length) {
    if (off + 8 > buf.length) throw new GlbError('El archivo .glb está dañado (bloque cortado).');
    const len = buf.readUInt32LE(off), type = buf.readUInt32LE(off + 4);
    if (len > buf.length - off - 8) throw new GlbError('El archivo .glb está dañado (un bloque excede el archivo).');
    const data = buf.subarray(off + 8, off + 8 + len);
    if (n === 0) {
      if (type !== T_JSON) throw new GlbError('El archivo .glb está dañado (falta el bloque JSON).');
      try { json = JSON.parse(data.toString('utf8').replace(/[\0 \t\r\n]+$/, '')); }
      catch { throw new GlbError('El archivo .glb está dañado (el bloque JSON no se puede leer).'); }
    } else if (type === T_BIN && !bin) bin = data;
    n++; off += 8 + len + ((4 - (len % 4)) % 4);
  }
  if (!isObj(json)) throw new GlbError('El archivo .glb está dañado (JSON inválido).');
  return { json, bin };
}

// Comprueba que sea un glTF 2.0 usable para el menú.
function check(json, bin) {
  const ext = [].concat(Array.isArray(json.extensionsUsed) ? json.extensionsUsed : [], Array.isArray(json.extensionsRequired) ? json.extensionsRequired : []);
  if (ext.some(e => BLOCKED.includes(e))) throw new GlbError(COMP_MSG, 415);
  if (!isObj(json.asset) || json.asset.version !== '2.0') throw new GlbError('El modelo no es glTF 2.0 (falta asset.version "2.0").');
  if (!Array.isArray(json.meshes) || !json.meshes.length) throw new GlbError('El modelo no tiene ninguna malla (geometría) que mostrar.');
  const buffers = Array.isArray(json.buffers) ? json.buffers : [];
  buffers.forEach((b, i) => {
    if (!isObj(b)) throw new GlbError('El modelo está dañado (buffer inválido).');
    if (b.uri !== undefined) { if (typeof b.uri !== 'string' || !/^data:/i.test(b.uri)) throw new GlbError('El modelo apunta a archivos externos. Expórtalo como .glb con todo incluido (texturas y datos embebidos).'); }
    else if (i === 0 && !bin) throw new GlbError('El modelo está dañado (faltan los datos binarios).');
  });
  for (const im of Array.isArray(json.images) ? json.images : []) {
    if (!isObj(im)) throw new GlbError('El modelo está dañado (imagen inválida).');
    if (im.uri !== undefined && (typeof im.uri !== 'string' || !/^data:/i.test(im.uri))) throw new GlbError('El modelo apunta a texturas externas. Expórtalo como .glb con las texturas incluidas.');
  }
  if (json.nodes !== undefined && !Array.isArray(json.nodes)) throw new GlbError('El modelo está dañado (nodos inválidos).');
}

// ---- álgebra 4x4 (column-major, como glTF) ----
const I4 = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
function mul(a, b) {
  const o = new Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
    o[c * 4 + r] = s;
  }
  return o;
}
function trs(t, q, s) {
  const [x, y, z, w] = q, [sx, sy, sz] = s;
  const xx = x * x, yy = y * y, zz = z * z, xy = x * y, xz = x * z, yz = y * z, wx = w * x, wy = w * y, wz = w * z;
  return [
    (1 - 2 * (yy + zz)) * sx, (2 * (xy + wz)) * sx, (2 * (xz - wy)) * sx, 0,
    (2 * (xy - wz)) * sy, (1 - 2 * (xx + zz)) * sy, (2 * (yz + wx)) * sy, 0,
    (2 * (xz + wy)) * sz, (2 * (yz - wx)) * sz, (1 - 2 * (xx + yy)) * sz, 0,
    t[0], t[1], t[2], 1];
}
const vec = (v, n, def) => Array.isArray(v) && v.length === n && v.every(num) ? v : def;
function nodeMatrix(nd) {
  if (Array.isArray(nd.matrix) && nd.matrix.length === 16 && nd.matrix.every(num)) return nd.matrix;
  let q = vec(nd.rotation, 4, [0, 0, 0, 1]);
  const l = Math.hypot(...q) || 1; q = q.map(v => v / l);
  return trs(vec(nd.translation, 3, [0, 0, 0]), q, vec(nd.scale, 3, [1, 1, 1]));
}
const apply = (m, p) => [
  m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
  m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
  m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];

// Nodos raíz de la escena por defecto.
function rootsOf(json) {
  const nodes = Array.isArray(json.nodes) ? json.nodes : [];
  const scenes = Array.isArray(json.scenes) ? json.scenes : [];
  if (scenes.length) {
    const sc = scenes[Number.isInteger(json.scene) && scenes[json.scene] ? json.scene : 0];
    return (isObj(sc) && Array.isArray(sc.nodes) ? sc.nodes : []).filter(i => Number.isInteger(i) && nodes[i]);
  }
  const child = new Set(); nodes.forEach(n => (isObj(n) && Array.isArray(n.children) ? n.children : []).forEach(c => child.add(c)));
  return nodes.map((_, i) => i).filter(i => !child.has(i));
}

// Mínimo/máximo de un accessor POSITION (del propio accessor o leyendo los datos si faltan).
function posBounds(json, bin, ai) {
  const a = (json.accessors || [])[ai];
  if (!isObj(a) || a.type !== 'VEC3') return null;
  if (vec(a.min, 3, null) && vec(a.max, 3, null)) return [a.min, a.max];
  const bv = (json.bufferViews || [])[a.bufferView];
  if (!isObj(bv) || a.componentType !== 5126 || !bin || (bv.buffer || 0) !== 0) return null;
  const stride = bv.byteStride || 12, base = (bv.byteOffset || 0) + (a.byteOffset || 0);
  const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < (a.count || 0); i++) {
    const o = base + i * stride; if (o + 12 > bin.length) return null;
    for (let k = 0; k < 3; k++) { const v = bin.readFloatLE(o + k * 4); if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v; }
  }
  return mn.every(Number.isFinite) ? [mn, mx] : null;
}

// Caja que envuelve todas las mallas de la escena, en metros: [ancho, alto, fondo].
function dims(json, bin) {
  const nodes = Array.isArray(json.nodes) ? json.nodes : [];
  const meshes = json.meshes || [];
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  const cache = new Map();
  let visits = 0;
  const meshBox = mi => {
    if (cache.has(mi)) return cache.get(mi);
    let box = null;
    for (const p of (isObj(meshes[mi]) && Array.isArray(meshes[mi].primitives) ? meshes[mi].primitives : [])) {
      const b = isObj(p) && isObj(p.attributes) && Number.isInteger(p.attributes.POSITION) ? posBounds(json, bin, p.attributes.POSITION) : null;
      if (!b) continue;
      box = box ? [box[0].map((v, k) => Math.min(v, b[0][k])), box[1].map((v, k) => Math.max(v, b[1][k]))] : b;
    }
    cache.set(mi, box); return box;
  };
  const walk = (ni, parent, depth) => {
    const nd = nodes[ni];
    if (!isObj(nd) || depth > 64 || ++visits > 100000) return;
    const m = mul(parent, nodeMatrix(nd));
    if (Number.isInteger(nd.mesh)) {
      const b = meshBox(nd.mesh);
      if (b) for (let c = 0; c < 8; c++) {
        const p = apply(m, [c & 1 ? b[1][0] : b[0][0], c & 2 ? b[1][1] : b[0][1], c & 4 ? b[1][2] : b[0][2]]);
        for (let k = 0; k < 3; k++) { if (p[k] < lo[k]) lo[k] = p[k]; if (p[k] > hi[k]) hi[k] = p[k]; }
      }
    }
    for (const c of Array.isArray(nd.children) ? nd.children : []) if (Number.isInteger(c)) walk(c, m, depth + 1);
  };
  for (const r of rootsOf(json)) walk(r, I4(), 0);
  const d = [0, 1, 2].map(k => hi[k] - lo[k]);
  if (!d.every(v => Number.isFinite(v) && v >= 0) || !d.some(v => v > 0)) throw new GlbError('No se pudo calcular el tamaño del modelo: la escena no tiene mallas visibles con posiciones.');
  // un plano (grosor 0) se acepta; se le da 1 mm para que el tamaño sea válido
  return d.map(v => Math.round(Math.max(v, 0.001) * 1e5) / 1e5);
}

// Validación completa: devuelve { dims }.
function inspect(buf) {
  const { json, bin } = parse(buf);
  check(json, bin);
  return { dims: dims(json, bin) };
}

const pad4 = (b, fill) => { const r = (4 - (b.length % 4)) % 4; return r ? Buffer.concat([b, Buffer.alloc(r, fill)]) : b; };
function build(json, bin) {
  const j = pad4(Buffer.from(JSON.stringify(json), 'utf8'), 0x20);
  const b = bin ? pad4(bin, 0) : null;
  const total = 12 + 8 + j.length + (b ? 8 + b.length : 0);
  const head = Buffer.alloc(20); head.writeUInt32LE(MAGIC, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(total, 8);
  head.writeUInt32LE(j.length, 12); head.writeUInt32LE(T_JSON, 16);
  const parts = [head, j];
  if (b) { const bh = Buffer.alloc(8); bh.writeUInt32LE(b.length, 0); bh.writeUInt32LE(T_BIN, 4); parts.push(bh, b); }
  return Buffer.concat(parts);
}

// Nuevo GLB con un nodo raíz envolvente que escala toda la escena por `factor`.
function rescale(buf, factor) {
  const { json, bin } = parse(buf);
  check(json, bin);
  const roots = rootsOf(json);
  if (!roots.length) throw new GlbError('El modelo no tiene nodos en la escena.');
  json.nodes = json.nodes || [];
  const idx = json.nodes.length;
  json.nodes.push({ name: 'krallik-escala', children: roots, scale: [factor, factor, factor] });
  if (Array.isArray(json.scenes) && json.scenes.length) {
    const si = Number.isInteger(json.scene) && json.scenes[json.scene] ? json.scene : 0;
    json.scenes[si].nodes = [idx];
  } else { json.scenes = [{ nodes: [idx] }]; json.scene = 0; }
  return build(json, bin);
}

module.exports = { inspect, rescale, parse, GlbError, COMP_MSG };
