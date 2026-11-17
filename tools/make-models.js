'use strict';
// Genera public/models/*.glb desde public/dishes.js. Uso: node tools/make-models.js
// Los .glb salen en metros y apoyados sobre y=0, para que la cámara los ponga en tamaño real.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

globalThis.window = globalThis;
globalThis.FileReader = class {
  readAsArrayBuffer(blob) { blob.arrayBuffer().then(r => { this.result = r; this.onloadend && this.onloadend(); }); }
  readAsDataURL(blob) {
    blob.arrayBuffer().then(r => { this.result = 'data:' + (blob.type || 'application/octet-stream') + ';base64,' + Buffer.from(r).toString('base64'); this.onloadend && this.onloadend(); });
  }
};

const THREE = require('../public/vendor/three.min.js');
globalThis.THREE = THREE;
vm.runInThisContext(fs.readFileSync(path.join(__dirname, 'GLTFExporter.js'), 'utf8'));

const dishes = require('../public/dishes.js')(THREE);
const REAL_SIZE_M = { shawarma: 0.38, tabla: 0.40 }; // dimensión mayor, en metros
const outDir = path.join(__dirname, '..', 'public', 'models');
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  for (const [name, model] of Object.entries(dishes)) {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const k = REAL_SIZE_M[name] / Math.max(size.x, size.y, size.z);
    const root = new THREE.Group();
    root.name = name;
    model.position.set(-center.x, -box.min.y, -center.z);
    const holder = new THREE.Group();
    holder.add(model);
    holder.scale.setScalar(k);
    root.add(holder);
    root.updateMatrixWorld(true);
    const glb = await new Promise((res, rej) =>
      new THREE.GLTFExporter().parse(root, res, { binary: true }, rej));
    const file = path.join(outDir, name + '.glb');
    fs.writeFileSync(file, Buffer.from(glb));
    console.log(name + '.glb', (fs.statSync(file).size / 1024).toFixed(0) + ' KB');
  }
})().catch(e => { console.error(e); process.exit(1); });
