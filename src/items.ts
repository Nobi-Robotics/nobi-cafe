// 3D menu items (toon, slightly oversized so they read from the diorama camera).
import * as THREE from 'three';
import { PAL, toon, basic, mesh, G, add, canvasTex } from './toon';

export interface ItemMesh { g: THREE.Group; liquid?: THREE.Mesh; art?: THREE.CanvasTexture; artCanvas?: HTMLCanvasElement; fill: number; }
export const ITEM_S = 2.04; const S = ITEM_S;

let vapor: THREE.SpriteMaterial;
function steam(g: THREE.Group) {
  vapor ??= new THREE.SpriteMaterial({
    depthWrite:false, transparent:true,
    map:canvasTex(64,64,c=>{
      const gradient=c.createRadialGradient(32,32,0,32,32,32);
      gradient.addColorStop(0,'#fffbe5ba'); gradient.addColorStop(1,'#fffbe500');
      c.fillStyle=gradient; c.fillRect(0,0,64,64);
    }),
  });
  for(const phase of [0,.33,.67]) {
    const puff = new THREE.Sprite(vapor);
    puff.scale.setScalar(0);
    puff.userData.steam=phase;
    g.add(puff);
  }
}

function cupMesh(body: number, liquid: number, opts: { saucer?: boolean; handle?: boolean; art?: boolean; mallow?: boolean } = {}): ItemMesh {
  const g = new THREE.Group(); const it: ItemMesh = { g, fill: 1 };
  if (opts.saucer !== false) plate(g);
  steam(g);
  add(g,mesh(G.torus(.041,.0024,8,32),toon(0xfff4da)),0,.061,0,Math.PI/2);
  for (const s of [-1,1]) add(g,mesh(G.sphere(.0038,10,8),toon(0x57392e)),s*.014,.04,.036);
  add(g,mesh(G.torus(.005,.0014,5,12,Math.PI),toon(0x57392e)),0,.038,.039,0,0,Math.PI);
  add(g, mesh(G.lathe([[0.001, 0.008], [0.026, 0.008], [0.036, 0.02], [0.042, 0.06], [0.04, 0.062], [0.034, 0.022], [0.001, 0.022]], 28), toon(body)), 0, 0, 0);
  if (opts.handle !== false) add(g, mesh(G.torus(0.014, 0.004, 6, 14, Math.PI * 1.3), toon(body)), 0.046, 0.04, 0, 0, 0, -Math.PI * 0.65);
  let topMat: THREE.Material = toon(liquid);
  if (opts.art) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d')!;
    c.fillStyle = '#' + liquid.toString(16).padStart(6, '0'); c.fillRect(0, 0, 128, 128);
    c.strokeStyle='#ffedcd'; c.lineWidth=5; c.beginPath(); c.arc(64,64,59,0,7); c.stroke();
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; it.art = t; it.artCanvas = cv;
    topMat = new THREE.MeshPhongMaterial({ map: t, color: 0xffffff });
  }
  const liq = new THREE.Mesh(new THREE.CircleGeometry(0.038, 28), topMat); liq.rotation.x = -Math.PI / 2; liq.position.y = 0.055;
  g.add(liq); it.liquid = liq;
  if (opts.mallow) for (const [x, z] of [[-0.012, 0.006], [0.01, -0.008]]) add(liq, mesh(G.rbox(0.014, 0.014, 0.01, 0.003), toon(0xfffaf3)), x, -z, 0.004);
  g.scale.setScalar(S); return it;
}
function glassMesh(liquid: number, extras?: (g: THREE.Group) => void, h = 0.09): ItemMesh {
  const g = new THREE.Group(); const it: ItemMesh = { g, fill: 1 };
  const outer = new THREE.Mesh(G.lathe([[0.001, 0], [0.028, 0], [0.034, h], [0.032, h], [0.026, 0.006], [0.001, 0.006]], 24), new THREE.MeshPhongMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.45, depthWrite: false }));
  g.add(outer);
  const liq = mesh(G.lathe([[0.001, 0.006], [0.025, 0.006], [0.03, h * 0.8], [0.001, h * 0.8]], 24), toon(liquid)); g.add(liq); it.liquid = liq;
  extras?.(g);
  g.scale.setScalar(S); return it;
}
export function makeItem(id: string): ItemMesh {
  switch (id) {
    case 'matcha': return cupMesh(0x88cfaf, 0x9cc98a, { art: true });
    case 'cocoa': return cupMesh(PAL.sakura, 0x8b5a3c, { mallow: true });
    case 'strawberry': return glassMesh(0xf7b7c6, g => {
      add(g,mesh(G.cyl(.031,.03,.009,24),toon(0xfff5e4)),0,.076,0);
      add(g,mesh(G.cyl(.003,.003,.097,8),toon(0xf86479)),-.013,.083,0,0,0,.16);
      add(g,mesh(G.sphere(.014,16,10),toon(0xee3448)),.022,.089,.014,0,0,-.32,[1,1.26,1]);
      add(g,mesh(G.sphere(.008,10,8),toon(0x83af51)),.027,.104,.014,0,0,-.32,[1.34,.46,1]);
    });
    case 'icedcoffee': return glassMesh(0xa8754d, g => { add(g, mesh(G.rbox(0.016, 0.016, 0.016, 0.004), basic(0xffffff, { transparent: true, opacity: 0.8 })), -0.008, 0.06, 0.006); add(g, mesh(G.cyl(0.003, 0.003, 0.1, 6), toon(0xf6c9d0)), 0.012, 0.08, 0, 0, 0, 0.2); });
    case 'ramune': { const g = new THREE.Group(); add(g, mesh(G.lathe([[0.001, 0], [0.024, 0], [0.026, 0.06], [0.016, 0.085], [0.012, 0.11], [0.001, 0.11]], 20), new THREE.MeshPhongMaterial({ color: 0xa9dcef, transparent: true, opacity: 0.75 })), 0, 0, 0); add(g, mesh(G.sphere(0.009, 10, 8), toon(0xd8f1fa)), 0, 0.085, 0); add(g, mesh(G.cyl(0.027, 0.027, 0.022, 20), toon(0x5fa8d8)), 0, 0.03, 0); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'shortcake': { const g = new THREE.Group(); plate(g); const sl = new THREE.Group(); g.add(sl); sl.position.y = 0.008;
      const wedge = new THREE.CylinderGeometry(0.05, 0.05, 0.045, 16, 1, false, 0, Math.PI / 3); add(sl, mesh(wedge, toon(0xfff3e2)), 0, 0.0225, 0);
      add(sl, mesh(new THREE.CylinderGeometry(0.051, 0.051, 0.008, 16, 1, false, 0, Math.PI / 3), toon(0xfffaf3)), 0, 0.048, 0);
      add(sl, mesh(new THREE.CylinderGeometry(0.0505, 0.0505, 0.006, 16, 1, false, 0, Math.PI / 3), toon(0xf7b7c6)), 0, 0.022, 0);
      add(sl, mesh(G.sphere(0.011, 10, 8), toon(0xe8566e)), 0.02, 0.06, 0.012, 0, 0, 0, [1, 1.2, 1]); sl.rotation.y = -Math.PI / 6; g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'purin': { const g = new THREE.Group(); plate(g); add(g, mesh(G.cyl(0.026, 0.034, 0.04, 20), toon(0xfbd76a)), 0, 0.028, 0); add(g, mesh(G.cyl(0.026, 0.026, 0.008, 20), toon(0xa0602e)), 0, 0.049, 0);
      add(g, mesh(G.sphere(0.014, 10, 8), toon(0xfffaf3)), 0, 0.058, 0); add(g, mesh(G.sphere(0.008, 8, 6), toon(0xe8566e)), 0, 0.072, 0); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'taiyaki': { const g = new THREE.Group(); const f = add(g, mesh(G.sphere(0.035, 16, 12), toon(0xe0a25a)), 0, 0.03, 0, 0, 0, 0, [1.3, 0.9, 0.45]); add(f, mesh(G.cone(0.03, 0.035, 4), toon(0xe0a25a)), 0.045, 0, 0, 0, 0, -Math.PI / 2, [1, 1, 0.4]);
      add(g, mesh(G.sphere(0.004, 6, 4), toon(0x3a2a22)), -0.03, 0.036, 0.015); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'dango': { const g = new THREE.Group(); add(g, mesh(G.cyl(0.002, 0.002, 0.12, 6), toon(PAL.wood)), 0, 0.06, 0); [0xf6b3c3, 0xfffaf3, 0x9fd28a].forEach((c, i) => add(g, mesh(G.sphere(0.016, 12, 10), toon(c)), 0, 0.03 + i * 0.03, 0)); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'onigiri': { const g = new THREE.Group(); const o = add(g, mesh(G.cyl(0.01, 0.036, 0.06, 3), toon(0xfffaf3)), 0, 0.03, 0, Math.PI / 2, 0, 0, [1, 0.5, 1]); void o;
      add(g, mesh(G.rbox(0.04, 0.03, 0.033, 0.004), toon(0x2f4a3a)), 0, 0.016, 0); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'melonpan': { const g = new THREE.Group(); add(g, mesh(G.sphere(0.04, 18, 10, ), toon(0xf3d27a)), 0, 0.012, 0, 0, 0, 0, [1, 0.6, 1]); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'pancake': { const g = new THREE.Group(); plate(g); for (let i = 0; i < 3; i++) add(g, mesh(G.cyl(0.036, 0.038, 0.024, 22), toon(0xf3c98a)), 0, 0.02 + i * 0.025, 0);
      add(g, mesh(G.rbox(0.018, 0.008, 0.018, 0.003), toon(0xfbe7a1)), 0, 0.088, 0); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'parfait': { const it = glassMesh(0xbfe3a8, g => { add(g, mesh(G.sphere(0.03, 16, 12), toon(0xfffaf3)), 0, 0.1, 0); for (const s of [-1, 1]) add(g, mesh(G.sphere(0.01, 8, 6), toon(0x2a2626)), s * 0.018, 0.124, 0); add(g, mesh(G.cyl(0.003, 0.003, 0.05, 6), toon(0x7ab06a)), 0.02, 0.12, 0, 0, 0, -0.4); }, 0.1); return it; }
    case 'chai': { const g = new THREE.Group(); steam(g); const it: ItemMesh = { g, fill: 1 };
      add(g, mesh(G.lathe([[0.001, 0], [0.024, 0], [0.036, 0.06], [0.034, 0.062], [0.022, 0.006], [0.001, 0.006]], 24), toon(0xc8774a)), 0, 0, 0);
      const liq = new THREE.Mesh(new THREE.CircleGeometry(0.032, 24), toon(0xd8a273)); liq.rotation.x = -Math.PI / 2; liq.position.y = 0.054; g.add(liq); it.liquid = liq;
      add(g, mesh(G.torus(0.03, 0.002, 4, 24), toon(0xe8c9a8)), 0, 0.03, 0, Math.PI / 2, 0, 0, [1.02, 1.02, 1]);
      g.scale.setScalar(S); return it; }
    case 'lassi': return glassMesh(0xfbcf5f, g => { add(g, mesh(G.cyl(0.031, 0.031, 0.012, 20), toon(0xfff3d6)), 0, 0.076, 0); add(g, mesh(G.sphere(0.004, 6, 4), toon(0xe8762c)), 0.01, 0.083, 0.005); add(g, mesh(G.cyl(0.003, 0.003, 0.1, 6), toon(0x7ab06a)), -0.012, 0.09, 0, 0, 0, 0.25); });
    case 'nimbu': return glassMesh(0xe9f5c9, g => { add(g, mesh(G.cyl(0.018, 0.018, 0.004, 16), toon(0xf3e36a)), 0.022, 0.085, 0, 0, 0, Math.PI / 2); for (let i = 0; i < 3; i++) add(g, mesh(G.sphere(0.003, 6, 4), basic(0xffffff)), -0.01 + i * 0.008, 0.03 + i * 0.015, 0.012); });
    case 'filtercoffee': { const g = new THREE.Group(); steam(g); const it: ItemMesh = { g, fill: 1 }; const steel = toon(0xd6dde4);
      add(g, mesh(G.lathe([[0.001, 0], [0.05, 0], [0.056, 0.03], [0.053, 0.03], [0.046, 0.004], [0.001, 0.004]], 24), steel), 0, 0, 0);
      add(g, mesh(G.lathe([[0.001, 0.004], [0.024, 0.004], [0.03, 0.08], [0.028, 0.08], [0.022, 0.01], [0.001, 0.01]], 24), toon(0xe8edf2)), 0, 0, 0);
      const liq = new THREE.Mesh(new THREE.CircleGeometry(0.027, 20), toon(0xc99a6b)); liq.rotation.x = -Math.PI / 2; liq.position.y = 0.074; g.add(liq); it.liquid = liq; g.scale.setScalar(S); return it; }
    case 'samosa': { const g = new THREE.Group(); plate(g); for (const [x, r] of [[-0.016, 0.3], [0.018, -0.4]]) add(g, mesh(G.cone(0.03, 0.05, 3), toon(0xe3a64f)), x, 0.032, 0, 0, r, 0); add(g, mesh(G.sphere(0.01, 8, 6), toon(0x7ab06a)), 0.035, 0.012, 0.02, 0, 0, 0, [1.4, 0.5, 1]); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'jalebi': { const g = new THREE.Group(); plate(g); const pts: THREE.Vector3[] = []; for (let a = 0; a < 13; a += 0.25) { const r = 0.034 * (1 - a / 15); pts.push(new THREE.Vector3(Math.cos(a) * r, 0.016 + Math.sin(a * 3) * 0.002, Math.sin(a) * r)); }
      add(g, mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.006, 6), toon(0xf08a1c)), 0, 0, 0); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'vadapav': { const g = new THREE.Group(); add(g, mesh(G.sphere(0.036, 16, 10), toon(0xf3c98a)), 0, 0.012, 0, 0, 0, 0, [1, 0.45, 1]); add(g, mesh(G.cyl(0.032, 0.032, 0.014, 16), toon(0xc9893a)), 0, 0.026, 0);
      add(g, mesh(G.sphere(0.036, 16, 10), toon(0xf6d29a)), 0, 0.034, 0, 0, 0, 0, [1, 0.55, 1]); add(g, mesh(G.cap(0.004, 0.03, 6), toon(0x3f8a3a)), 0.04, 0.03, 0, 0, 0, 0.9); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'gulabjamun': { const g = new THREE.Group(); add(g, mesh(G.lathe([[0.001, 0], [0.026, 0], [0.046, 0.03], [0.044, 0.031], [0.024, 0.004], [0.001, 0.004]], 24), toon(0xc9d3dc)), 0, 0, 0);
      add(g, mesh(G.cyl(0.04, 0.04, 0.002, 20), toon(0xe6b25a)), 0, 0.024, 0); for (const [x, z] of [[-0.013, 0.006], [0.014, 0.004], [0, -0.014]]) add(g, mesh(G.sphere(0.013, 12, 10), toon(0x8b3a22)), x, 0.03, z); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'kulfi': { const g = new THREE.Group(); add(g, mesh(G.cyl(0.003, 0.003, 0.05, 6), toon(PAL.wood)), 0, 0.025, 0); add(g, mesh(G.cyl(0.018, 0.012, 0.06, 14), toon(0xfbe7b8)), 0, 0.075, 0);
      for (let i = 0; i < 4; i++) add(g, mesh(G.rbox(0.008, 0.004, 0.004, 0.001), toon(0x7ab06a)), Math.cos(i * 1.6) * 0.016, 0.07 + i * 0.008, Math.sin(i * 1.6) * 0.016); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'thali': { const g = new THREE.Group(); add(g, mesh(G.cyl(0.06, 0.056, 0.008, 28), toon(0xd6dde4)), 0, 0.004, 0);
      [[0xf3c34a, -0.03, -0.02], [0xc9542a, 0, -0.035], [0x7ab06a, 0.03, -0.02]].forEach(([c, x, z]) => { add(g, mesh(G.cyl(0.014, 0.012, 0.012, 14), toon(0xe8edf2)), x as number, 0.014, z as number); add(g, mesh(G.cyl(0.012, 0.012, 0.002, 14), toon(c as number)), x as number, 0.02, z as number); });
      add(g, mesh(G.sphere(0.022, 12, 8), toon(0xfffaf3)), -0.01, 0.012, 0.022, 0, 0, 0, [1.2, 0.5, 0.9]); add(g, mesh(G.sphere(0.014, 10, 8), toon(0xe6b25a)), 0.03, 0.012, 0.022, 0, 0, 0, [1, 0.4, 1]); g.scale.setScalar(S); return { g, fill: 1 }; }
    case 'dishes': { const g = new THREE.Group(); plate(g); add(g, mesh(G.lathe([[0.001, 0.008], [0.026, 0.008], [0.036, 0.02], [0.04, 0.05], [0.038, 0.052], [0.032, 0.022], [0.001, 0.022]], 20), toon(0xf2ece2)), 0.01, 0, 0.005, 0.25);
      add(g, mesh(G.cyl(0.002, 0.002, 0.07, 6), toon(0xc9c2b0)), -0.02, 0.012, 0.01, Math.PI / 2, 0.3); g.scale.setScalar(S); return { g, fill: 1 }; }
  }
  return cupMesh(PAL.white, 0x9cc98a);
}
function plate(g: THREE.Group) {
  add(g,mesh(G.lathe([[0,0],[.044,0],[.058,.008],[.058,.012],[.044,.008],[0,.008]],32),toon(PAL.white)));
  add(g,mesh(G.torus(.055,.0016,6,28),toon(0xe5a550)),0,.011,0,Math.PI/2);
}

/** draw a latte-art stroke set onto a cup's art canvas */
export function paintLatte(it: ItemMesh, strokes: { x: number; y: number }[][], base = '#9cc98a') {
  if (!it.artCanvas) return; const c = it.artCanvas.getContext('2d')!; c.fillStyle = base; c.fillRect(0, 0, 128, 128);
  c.strokeStyle = '#fffaf3'; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round';
  for (const s of strokes) { c.beginPath(); s.forEach((p, i) => (i ? c.lineTo(p.x * 128, p.y * 128) : c.moveTo(p.x * 128, p.y * 128))); c.stroke(); }
  it.art!.needsUpdate = true;
}
