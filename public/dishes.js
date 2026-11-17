/* Platos 3D dibujados con código. Los usa el menú (navegador) y tools/make-models.js (genera los .glb para la cámara). */
(function (root) {
  function buildDishes(THREE) {
let seed = 7; const rnd = ()=> (seed = (seed*16807)%2147483647)/2147483647;
const M = (c,r=0.7,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const mats = {
  wrap:M(0xe8c88f,.9), paper:M(0xd62828,.6), meat:M(0x6b3a1c,.8), chick:M(0xc98a45,.7),
  lett:M(0x5fb34a,.8), tom:M(0xd9372b,.5), onion:M(0xb06ad0,.7), fry:M(0xf2c14e,.7),
  cup:M(0xf6ece4,.6), wood:M(0x8a5a33,.85), avo:M(0x8bc34a,.6), fal:M(0x7a5a2a,.9),
  sauce:M(0xfff3d6,.3), pep:M(0xf4a300,.6), pepg:M(0x3f9e45,.6), choc:M(0xffd54a,.6), cheese:M(0xfff1b8,.6)
};
const mesh=(g,m)=>new THREE.Mesh(g,m);

function buildShawarma(){
  const g = new THREE.Group();
  seed=7;
  // tortilla cónica
  const prof=[[0.02,0],[0.3,0.02],[0.36,0.3],[0.62,2.5],[0.55,2.52],[0.3,0.34],[0.02,0.2]].map(p=>new THREE.Vector2(p[0],p[1]));
  const wrap = mesh(new THREE.LatheGeometry(prof,40),mats.wrap); wrap.material.side=THREE.DoubleSide; g.add(wrap);
  // papel envoltorio
  const pp=[[0.02,-0.02],[0.34,0],[0.4,0.3],[0.5,1.3],[0.46,1.32],[0.38,0.34],[0.02,0.1]].map(p=>new THREE.Vector2(p[0],p[1]));
  const paper = mesh(new THREE.LatheGeometry(pp,40),mats.paper); paper.material.side=THREE.DoubleSide; g.add(paper);
  // relleno asomando
  const fills=[mats.meat,mats.chick,mats.lett,mats.tom,mats.onion,mats.meat,mats.lett];
  for(let i=0;i<22;i++){
    const a=rnd()*Math.PI*2, r=rnd()*0.4, m=fills[i%fills.length];
    let o;
    if(m===mats.lett){ o=mesh(new THREE.SphereGeometry(.22,10,8),m); o.scale.set(1.4,.35,1.2); }
    else if(m===mats.tom){ o=mesh(new THREE.SphereGeometry(.17,12,10),m); }
    else if(m===mats.onion){ o=mesh(new THREE.TorusGeometry(.13,.035,6,14),m); o.rotation.x=rnd()*3; }
    else { o=mesh(new THREE.DodecahedronGeometry(.17,0),m); o.scale.set(1.3,.7,1); }
    o.position.set(Math.cos(a)*r,2.45+rnd()*.3,Math.sin(a)*r);
    o.rotation.y=rnd()*6; g.add(o);
  }
  // vaso de papas
  const cup = mesh(new THREE.CylinderGeometry(.62,.46,1.1,24,1,true),mats.paper); cup.material.side=THREE.DoubleSide;
  cup.position.set(1.9,.55,.2); g.add(cup);
  for(let i=0;i<34;i++){
    const f=mesh(new THREE.BoxGeometry(.11,1+rnd()*.7,.11),mats.fry);
    const a=rnd()*6.28, r=rnd()*.45;
    f.position.set(1.9+Math.cos(a)*r,.95+rnd()*.3,.2+Math.sin(a)*r);
    f.rotation.set((rnd()-.5)*.5,rnd()*3,(rnd()-.5)*.5); g.add(f);
  }
  // salsa
  const s=mesh(new THREE.CylinderGeometry(.28,.22,.3,18),mats.sauce); s.position.set(-1.7,.15,.9); g.add(s);
  return g;
}
function buildTabla(){
  const g=new THREE.Group(); seed=21;
  const board=mesh(new THREE.CylinderGeometry(2.6,2.6,.22,48),mats.wood); g.add(board);
  const rimr=mesh(new THREE.TorusGeometry(2.6,.06,8,48),M(0x6e4423,.8)); rimr.rotation.x=Math.PI/2; rimr.position.y=.11; g.add(rimr);
  // base de papas
  for(let i=0;i<150;i++){
    const f=mesh(new THREE.BoxGeometry(.12,.12,.9+rnd()*.5),mats.fry);
    const a=rnd()*6.28, r=Math.sqrt(rnd())*2.0;
    f.position.set(Math.cos(a)*r,.2+rnd()*.5,Math.sin(a)*r);
    f.rotation.set((rnd()-.5)*.8,rnd()*6.28,(rnd()-.5)*.8); g.add(f);
  }
  const put=(geo,mat,n,ry,ay,sc)=>{ for(let i=0;i<n;i++){
    const o=mesh(geo,mat); const a=rnd()*6.28, r=ry*(.3+rnd()*.7);
    o.position.set(Math.cos(a)*r,ay+rnd()*.35,Math.sin(a)*r); o.rotation.set(rnd()*3,rnd()*6,rnd()*3); if(sc)o.scale.set(...sc); g.add(o);} };
  put(new THREE.DodecahedronGeometry(.2,0),mats.meat,16,1.8,.75,[1.4,.7,1]);
  put(new THREE.DodecahedronGeometry(.2,0),mats.chick,8,1.8,.75,[1.3,.7,1]);
  put(new THREE.SphereGeometry(.24,12,10),mats.fal,8,1.7,.8);
  put(new THREE.SphereGeometry(.2,10,8),mats.avo,8,1.6,.8,[1.5,.5,1]);
  put(new THREE.BoxGeometry(.14,.14,.5),mats.pep,6,1.7,.9);
  put(new THREE.BoxGeometry(.14,.14,.5),mats.pepg,6,1.7,.9);
  put(new THREE.SphereGeometry(.12,10,8),mats.tom,6,1.7,.9);
  put(new THREE.SphereGeometry(.1,8,6),mats.choc,10,1.7,.9);
  // vasitos de salsa
  [0,1,2].forEach(k=>{ const a=k*2.1+.6; const c=mesh(new THREE.CylinderGeometry(.26,.2,.3,18),mats.sauce);
    c.position.set(Math.cos(a)*2.85,.15,Math.sin(a)*2.85); g.add(c); });
  return g;
}
    return { shawarma: buildShawarma(), tabla: buildTabla() };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = buildDishes;
  else root.buildDishes = buildDishes;
})(typeof self !== 'undefined' ? self : this);
