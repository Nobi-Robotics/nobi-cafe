// Procedural toon characters: Cubby, Nobi staff (Panda, Dot, Aura, VibeBot, Kairo charm), animal folk customers.
import * as THREE from 'three';
import { PAL, toon, basic, mesh, G, add, smoothProfile, canvasTex } from './toon';
import { shadow } from './materials';
import type { Look } from './data';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------------------------------------------------------------- screen eyes
export type Eyes = 'open' | 'blink' | 'happy' | 'wow' | 'heart' | 'sleepy' | 'shy' | 'sad' | 'focus' | 'up';
export class ScreenFace {
  tex: THREE.CanvasTexture; cv: HTMLCanvasElement; c: CanvasRenderingContext2D; mode: Eyes = 'open'; color: string;
  constructor(w = 256, h = 176, color = '#ffffff', public shape: 'oval' | 'square' = 'oval') {
    this.cv = document.createElement('canvas'); this.cv.width = w; this.cv.height = h; this.c = this.cv.getContext('2d')!;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.color = color; this.draw('open');
  }
  draw(mode: Eyes, lookX = 0, lookY = 0) {
    this.mode = mode; const c = this.c, W = this.cv.width, H = this.cv.height; c.clearRect(0, 0, W, H);
    const col = this.color; c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
    const ex = W * 0.27, cy = H * 0.5 + lookY * H * 0.12, lx = lookX * W * 0.06;
    for (const s of [-1, 1]) {
      const x = W / 2 + s * ex + lx; c.lineWidth = W * 0.056;
      const sq = this.shape === 'square';
      switch (mode) {
        case 'open': case 'up': case 'focus': {
          const ry = mode === 'focus' ? H * 0.12 : H * 0.2, rx = W * 0.075;
          c.beginPath(); if (sq) c.roundRect(x - rx, cy - ry * 0.8 - (mode === 'up' ? H * 0.08 : 0), rx * 2, ry * 1.6, 8); else c.ellipse(x, cy - (mode === 'up' ? H * 0.08 : 0), rx, ry, 0, 0, 7); c.fill(); break; }
        case 'blink': c.beginPath(); c.moveTo(x - W * 0.07, cy); c.lineTo(x + W * 0.07, cy); c.stroke(); break;
        case 'sleepy': c.beginPath(); c.moveTo(x - W * 0.07, cy + 4); c.quadraticCurveTo(x, cy + H * 0.1, x + W * 0.07, cy + 4); c.stroke(); break;
        case 'happy': c.beginPath(); c.moveTo(x - W * 0.075, cy + H * 0.06); c.quadraticCurveTo(x, cy - H * 0.2, x + W * 0.075, cy + H * 0.06); c.stroke(); break;
        case 'sad': c.beginPath(); c.ellipse(x, cy + 6, W * 0.06, H * 0.14, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - s * W * 0.09, cy - H * 0.24); c.lineTo(x + s * W * 0.02, cy - H * 0.3); c.stroke(); break;
        case 'wow': c.beginPath(); c.arc(x, cy, H * 0.22, 0, 7); c.fill(); c.fillStyle = '#20262b'; c.beginPath(); c.arc(x + 6, cy - 8, H * 0.06, 0, 7); c.fill(); c.fillStyle = col; break;
        case 'heart': { c.fillStyle = '#ff9fb4'; const r = H * 0.13; c.beginPath(); c.moveTo(x, cy + r * 1.5); c.bezierCurveTo(x - r * 2.4, cy, x - r * 1.2, cy - r * 1.9, x, cy - r * 0.6); c.bezierCurveTo(x + r * 1.2, cy - r * 1.9, x + r * 2.4, cy, x, cy + r * 1.5); c.fill(); c.fillStyle = col; break; }
        case 'shy': c.beginPath(); c.ellipse(x, cy, W * 0.06, H * 0.16, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,140,170,.75)'; c.beginPath(); c.ellipse(x + s * W * 0.06, cy + H * 0.27, W * 0.06, H * 0.05, 0, 0, 7); c.fill(); c.fillStyle = col; break;
      }
    }
    if (this.color === '#ffffff') {
      // Rosy pixel cheeks and a tiny changing mouth on the visor.
      c.fillStyle = '#ff8da2';
      for(const sign of [-1,1]) {
        const x = W*.5 + sign*W*.332 + lx;
        c.beginPath(); c.ellipse(x,H*.719,W*.067,H*.052,0,0,7); c.fill();
      }
      c.strokeStyle=col; c.lineWidth=W*.026;
      const mx = W*.5+lx;
      c.beginPath();
      if (mode==='wow') c.ellipse(mx,H*.67,W*.034,H*.07,0,0,7);
      else {
        c.moveTo(mx-W*.068,H*.63);
        c.quadraticCurveTo(mx,H*(mode==='sad'?.51:.78),mx+W*.068,H*.63);
      }
      c.stroke();
    }
    this.tex.needsUpdate = true;
  }
}

function eyeDot(r: number) {
  const g = new THREE.Group();
  add(g, mesh(G.sphere(r, 16, 12), toon(0x2a2220), { cast: false }), 0, 0, 0, 0, 0, 0, [1, 1.15, 0.6]);
  add(g, mesh(G.sphere(r * 0.38, 10, 8), basic(0xffffff), { cast: false }), -r * 0.28, r * 0.42, r * 0.59);
  return g;
}

// ---------------------------------------------------------------- Cubby
export interface Arm { sh: THREE.Group; el: THREE.Group; wr: THREE.Group; fa: THREE.Mesh; fb: THREE.Mesh; hand: THREE.Group; }
export class Cubby {
  root = new THREE.Group(); tilt = new THREE.Group(); headPivot = new THREE.Group(); head = new THREE.Group();
  face = new ScreenFace(512, 352, '#ffffff'); arms: Arm[] = []; earMat: THREE.MeshPhongMaterial; pocketAnchor = new THREE.Group();
  wheels: THREE.Mesh[] = []; acc: Record<string, THREE.Object3D> = {}; phone: THREE.Mesh; kairo: THREE.Group;
  constructor() {
    shadow(this.root,0,.023,0,.76);
    const beige = new THREE.MeshPhongMaterial({color:0xffe2b1, specular:0x594533,shininess:42}), beige2 = toon(PAL.beige2), dark = toon(PAL.dark), dark2 = toon(PAL.dark2);
    this.root.add(this.tilt);
    const T = this.tilt;
    // base + wheels
    add(T, mesh(G.cyl(0.172, 0.168, 0.13, 32), dark), 0, 0.095, 0);
    add(T, mesh(G.cyl(0.16, 0.172, 0.012, 32), dark2), 0, 0.156, 0);
    for (const s of [-1, 1]) {
      const w = add(T, mesh(G.cyl(0.07, 0.07, 0.045, 20), toon(0x2b2b2d)), s * 0.168, 0.07, 0, 0, 0, Math.PI / 2) as THREE.Mesh;
      add(w, mesh(G.cyl(0.042, 0.042, 0.05, 16), dark2), 0, 0, 0); this.wheels.push(w);
    }
    for (const z of [-0.128, 0.128]) add(T, mesh(G.sphere(0.018, 10, 8), toon(0x2b2b2d)), 0, 0.018, z);
    // body egg
    const prof = smoothProfile([[0.0, 0.16], [0.164, 0.16], [0.178, 0.17], [0.188, 0.2], [0.192, 0.25], [0.188, 0.31], [0.174, 0.37], [0.152, 0.42], [0.124, 0.458], [0.09, 0.482], [0.058, 0.49], [0.0, 0.491]]);
    add(T, mesh(G.lathe(prof, 40), beige), 0, 0, 0);
    // pocket
    const pk = add(T, mesh(G.rbox(0.245, 0.17, 0.11, 0.05), beige2), 0, 0.265, 0.16) as THREE.Mesh;
    add(pk, mesh(G.rbox(0.215, 0.02, 0.075, 0.01), toon(0x8a7a64)), 0, 0.077, -0.005);
    T.add(this.pocketAnchor); this.pocketAnchor.position.set(0, 0.3, 0.165);
    // Enamel heart on the front pocket.
    for(const sign of [-1,1]) add(pk,mesh(G.sphere(.022,16,10),toon(0xe95460)),sign*.013,0,.056,0,0,-sign*.64,[.89,1.4,.36]);
    add(T, mesh(G.torus(.111,.024,10,32),toon(0xe65757)),0,.468,0,Math.PI/2);
    // chest camera
    add(T, mesh(G.rbox(0.06, 0.018, 0.01, 0.006), toon(0x161616)), 0, 0.405, 0.15, -0.5);
    // collar + neck
    add(T, mesh(G.cyl(0.06, 0.06, 0.014, 24), dark), 0, 0.49, 0);
    add(T, mesh(G.cyl(0.032, 0.034, 0.06, 16), dark), 0, 0.52, 0);
    T.add(this.headPivot); this.headPivot.position.set(0, 0.545, 0);
    add(this.headPivot, mesh(G.rbox(0.07, 0.035, 0.06, 0.01), dark), 0, 0.005, 0);
    this.headPivot.add(this.head); this.head.position.set(0, 0.14, 0);
    const H = this.head; H.scale.setScalar(1.28);
    add(H, mesh(G.rbox(0.33, 0.27, 0.25, 0.1, 4), beige), 0, 0, 0);
    // Extrude the rounded bezel in the screen plane to preserve the corner radius.
    function bezel(w:number,h:number,r:number,color:number,z:number) {
      const path = new THREE.Shape();
      const x=w/2,y=h/2;
      path.moveTo(-x+r,-y); path.lineTo(x-r,-y); path.quadraticCurveTo(x,-y,x,-y+r);
      path.lineTo(x,y-r); path.quadraticCurveTo(x,y,x-r,y); path.lineTo(-x+r,y);
      path.quadraticCurveTo(-x,y,-x,y-r); path.lineTo(-x,-y+r); path.quadraticCurveTo(-x,-y,-x+r,-y);
      const geo = new THREE.ExtrudeGeometry(path,{depth:.012,bevelSize:.005,bevelThickness:.004,bevelSegments:4,curveSegments:10});
      add(H,mesh(geo,new THREE.MeshPhongMaterial({color,specular:0x43394a,shininess:56})),0,0,z);
    }
    bezel(.27,.194,.058,0xd69a68,.11);
    bezel(.259,.183,.053,0x221d26,.122);
    const eyes = new THREE.Mesh(new THREE.PlaneGeometry(.237,.163),new THREE.MeshBasicMaterial({map:this.face.tex,transparent:true,depthWrite:false}));
    eyes.position.set(0,0,.1386); H.add(eyes);
    const gleam = basic(0xfff7eb,{transparent:true,opacity:.25});
    add(H,mesh(G.sphere(.012,20,10),gleam,{cast:false}),-.083,.067,.139,0,0,.27,[1.65,.42,.12]);
    add(H,mesh(G.sphere(.004,12,8),gleam,{cast:false}),-.055,.073,.139,0,0,0,[1,1,.3]);
    this.earMat = toon(0xf3c6c6, { emissive: PAL.cyan, ei: 0, key: 'cubbyEar' }) as THREE.MeshPhongMaterial;
    for (const s of [-1, 1]) {
      const ear = add(H, mesh(G.sphere(0.06, 24, 18), beige), s * 0.132, 0.133, 0, 0, 0, -s * 0.35, [1, 0.95, 0.5]);
      add(ear, mesh(G.sphere(0.039, 20, 14), this.earMat), 0, 0.006, 0.05, 0, 0, 0, [1, 1, 0.5]);
    }

    // arms
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(s * 0.235, 0.42, 0); T.add(sh);
      add(T, mesh(G.cyl(0.022, 0.022, 0.08, 12), dark), s * 0.18, 0.42, 0, 0, 0, Math.PI / 2);
      add(sh, mesh(G.sphere(0.04, 18, 14), beige), 0, 0, 0);
      add(sh, mesh(G.cap(0.031, 0.05, 10), beige), 0, -0.06, 0);
      const el = new THREE.Group(); el.position.set(0, -0.105, 0); sh.add(el);
      add(el, mesh(G.sphere(0.028, 14, 10), dark), 0, 0, 0);
      add(el, mesh(G.cap(0.03, 0.045, 10), beige), 0, -0.05, 0);
      const wr = new THREE.Group(); wr.position.set(0, -0.1, 0); el.add(wr);
      add(wr, mesh(G.cyl(0.027, 0.027, 0.012, 16), dark), 0, -0.004, 0);
      add(wr, mesh(G.cyl(0.03, 0.03, 0.026, 16), beige), 0, -0.02, 0);
      add(wr, mesh(G.rbox(0.108, 0.048, 0.064, 0.015), beige), 0, -0.055, 0);
      add(wr, mesh(G.rbox(0.104, 0.012, 0.06, 0.012), dark), 0, -0.083, 0);
      const fa = add(wr, mesh(G.rbox(0.014, 0.062, 0.034, 0.004), dark), 0.046, -0.12, 0) as THREE.Mesh;
      const fb = add(wr, mesh(G.rbox(0.014, 0.062, 0.034, 0.004), dark), -0.046, -0.12, 0) as THREE.Mesh;
      const hand = new THREE.Group(); hand.position.set(0, -0.13, 0); wr.add(hand);
      this.arms.push({ sh, el, wr, fa, fb, hand });
    }
    // phone (selfie)
    this.phone = mesh(G.rbox(0.072, 0.15, 0.009, 0.01), toon(0x2b2c30));
    this.phone.visible = false; this.arms[1].hand.add(this.phone); this.phone.position.set(0, -0.04, 0);
    // Kairo charm (hidden until unlocked)
    this.kairo = makeKairo(); this.kairo.visible = false; T.add(this.kairo); this.kairo.position.set(0.1, 0.34, 0.22);
    this.buildAccessories();
    this.root.traverse(o => { (o as any).userData.isCubby = true; });
    this.setArms(0, 0, 0, 0); this.grip(0, 0.0); this.grip(1, 0.0);
  }
  buildAccessories() {
    const T = this.tilt, H = this.head;
    const apron = new THREE.Group(); T.add(apron);
    const ap = mesh(G.lathe(smoothProfile([[0.195, 0.19], [0.197, 0.25], [0.192, 0.31], [0.178, 0.37], [0.15, 0.42]]), 32), toon(PAL.sakura));
    (ap.geometry as THREE.LatheGeometry).dispose(); ap.geometry = new THREE.LatheGeometry(smoothProfile([[0.196, 0.19], [0.198, 0.25], [0.193, 0.31], [0.18, 0.37], [0.155, 0.415]]).map(([x, y]) => new THREE.Vector2(x, y)), 24, -0.9, 1.8);
    (ap.material as THREE.Material).side = THREE.DoubleSide; apron.add(ap); ap.rotation.y = 0; this.acc.apron = apron; apron.visible = false;
    const beret = new THREE.Group(); H.add(beret); beret.position.set(0.04, 0.14, 0); beret.rotation.z = -0.2;
    add(beret, mesh(G.sphere(0.12, 20, 12), toon(0xd8553f)), 0, 0, 0, 0, 0, 0, [1, 0.32, 0.95]);
    add(beret, mesh(G.cyl(0.008, 0.01, 0.03, 8), toon(0xd8553f)), 0, 0.045, 0);
    this.acc.beret = beret; beret.visible = false;
    const scarf = new THREE.Group(); T.add(scarf);
    add(scarf, mesh(G.torus(0.075, 0.032, 10, 28), toon(0xd9a43a)), 0, 0.5, 0, Math.PI / 2);
    add(scarf, mesh(G.rbox(0.05, 0.13, 0.02, 0.01), toon(0xd9a43a)), 0.05, 0.43, 0.1, 0.2, 0, 0.15);
    this.acc.scarf = scarf; scarf.visible = false;
    const crown = new THREE.Group(); H.add(crown); crown.position.set(0, 0.14, 0);
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; add(crown, mesh(G.sphere(0.022, 10, 8), toon(i % 2 ? PAL.sakura : 0xffffff)), Math.cos(a) * 0.1, 0, Math.sin(a) * 0.08); }
    this.acc.flowers = crown; crown.visible = false;
    const bow = new THREE.Group(); H.add(bow); bow.position.set(-0.13, 0.15, 0.02); bow.rotation.z = 0.4;
    for (const s of [-1, 1]) add(bow, mesh(G.sphere(0.025, 12, 8), toon(PAL.red)), s * 0.025, 0, 0, 0, 0, s * 0.4, [1.2, 0.7, 0.5]);
    add(bow, mesh(G.sphere(0.012, 8, 6), toon(PAL.red)), 0, 0, 0.004);
    this.acc.bow = bow; bow.visible = false;
    const mala = new THREE.Group(); T.add(mala); mala.position.set(0, 0.47, 0.02); mala.rotation.x = 0.55;
    for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2; add(mala, mesh(G.sphere(0.022, 10, 8), toon(i % 3 === 0 ? 0xf3c34a : 0xf08a1c)), Math.cos(a) * 0.1, 0, Math.sin(a) * 0.12); }
    this.acc.mala = mala; mala.visible = false;
  }
  setStyle(ids: string[]) { for (const k in this.acc) this.acc[k].visible = ids.includes(k); }
  /** sh: shoulder pitch forward (rad), el: elbow bend (rad) per side 0=left,1=right */
  setArm(i: number, sh: number, el: number, wr = 0, roll = 0) { const a = this.arms[i]; a.sh.rotation.set(-sh, 0, (i === 0 ? -1 : 1) * roll); a.el.rotation.x = -el; a.wr.rotation.y = wr; }
  setArms(shL: number, elL: number, shR: number, elR: number) { this.setArm(0, shL, elL); this.setArm(1, shR, elR); }
  /** close 0..1 */
  grip(i: number, close: number) { const a = this.arms[i]; const d = 0.046 - close * 0.03; a.fa.position.x = d; a.fb.position.x = -d; }
  setListen(v: number) { this.earMat.emissiveIntensity = v * 1.6; }
}

export function makeKairo() {
  const g = new THREE.Group();
  add(g, mesh(G.torus(0.012, 0.003, 6, 16), toon(0xc9c2b0)), 0, 0.03, 0);
  const h = add(g, mesh(G.sphere(0.035, 16, 12), toon(0xfffaf3)), 0, 0, 0) as THREE.Mesh;
  for (const s of [-1, 1]) {
    add(h, mesh(G.sphere(0.014, 10, 8), toon(0x222222)), s * 0.026, 0.026, 0);
    add(h, mesh(G.sphere(0.011, 10, 8), toon(0x222222)), s * 0.013, 0.004, 0.028, 0, 0, 0, [1, 1.2, 0.5]);
    add(h, mesh(G.sphere(0.004, 8, 6), basic(PAL.cyan)), s * 0.012, 0.006, 0.034);
  }
  return g;
}

export { Panda } from './panda';

// ---------------------------------------------------------------- Dot
export class Dot {
  root = new THREE.Group(); body = new THREE.Group(); face = new ScreenFace(160, 110, '#4df2e6'); petal: THREE.Mesh;
  constructor() {
    this.root.add(this.body);
    add(this.body, mesh(G.sphere(0.13, 24, 18), toon(PAL.red)), 0, 0.12, 0, 0, 0, 0, [1.1, 0.95, 0.9]);
    add(this.body, mesh(G.rbox(0.16, 0.1, 0.03, 0.035), toon(0x121518)), 0, 0.14, 0.1);
    const e = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.09), new THREE.MeshBasicMaterial({ map: this.face.tex, transparent: true, toneMapped: false }));
    e.position.set(0, 0.14, 0.1165); this.body.add(e);
    const curve = new THREE.CatmullRomCurve3([V(0, 0.24, 0), V(0.02, 0.3, 0), V(-0.01, 0.35, 0.01), V(0.02, 0.39, 0)]);
    add(this.body, mesh(new THREE.TubeGeometry(curve, 16, 0.006, 6), toon(0x2a2626)), 0, 0, 0);
    this.petal = add(this.body, mesh(G.sphere(0.03, 12, 8), toon(PAL.sakura2)), 0.02, 0.405, 0, 0, 0, 0.5, [1, 0.6, 0.35]) as THREE.Mesh;
  }
}

// ---------------------------------------------------------------- Aura (yellow-black rover)
export class Aura {
  root = new THREE.Group(); body = new THREE.Group(); head = new THREE.Group(); face = new ScreenFace(160, 100, '#4df2e6', 'square'); tray: THREE.Group; wheels: THREE.Mesh[] = [];
  constructor() {
    this.root.add(this.body); const Y = toon(0xf4c430), K = toon(0x2b2b2d);
    add(this.body, mesh(G.rbox(0.3, 0.14, 0.36, 0.05), K), 0, 0.13, 0);
    for (const x of [-0.16, 0.16]) for (const z of [-0.12, 0.12]) this.wheels.push(add(this.body, mesh(G.cyl(0.06, 0.06, 0.04, 16), toon(0x1e1e1e)), x, 0.06, z, 0, 0, Math.PI / 2) as THREE.Mesh);
    add(this.body, mesh(G.cyl(0.018, 0.018, 0.2, 10), toon(0x9a9a9a)), 0, 0.3, -0.05);
    this.body.add(this.head); this.head.position.set(0, 0.44, -0.05);
    add(this.head, mesh(G.rbox(0.22, 0.15, 0.14, 0.04), Y), 0, 0, 0);
    add(this.head, mesh(G.rbox(0.16, 0.09, 0.02, 0.02), toon(0x121518)), 0, 0, 0.065);
    const e = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.085), new THREE.MeshBasicMaterial({ map: this.face.tex, transparent: true, toneMapped: false }));
    e.position.set(0, 0, 0.0765); this.head.add(e);
    this.tray = new THREE.Group(); this.tray.position.set(0, 0.215, 0.06); this.body.add(this.tray);
    add(this.tray, mesh(G.cyl(0.13, 0.13, 0.012, 24), toon(PAL.wood)), 0, 0, 0);
  }
}

// ---------------------------------------------------------------- VibeBot (barista + DJ)
export class VibeBot {
  root = new THREE.Group(); body = new THREE.Group(); head = new THREE.Group(); armL: THREE.Group; armR: THREE.Group;
  constructor() {
    const C = toon(0xf6ecd9), O = toon(0xf08a3c), K = toon(0x2a2626);
    this.root.add(this.body);
    for (const s of [-1, 1]) { add(this.body, mesh(G.cap(0.035, 0.08, 8), C), s * 0.06, 0.09, 0); add(this.body, mesh(G.sphere(0.022, 10, 8), K), s * 0.06, 0.1, 0.03); add(this.body, mesh(G.rbox(0.07, 0.05, 0.1, 0.02), O), s * 0.06, 0.025, 0.02); }
    add(this.body, mesh(G.cap(0.12, 0.1, 14), O), 0, 0.3, 0, 0, 0, 0, [1, 1, 0.85]);
    for (const y of [0.32, 0.26]) add(this.body, mesh(G.cap(0.008, 0.02, 6), K), 0.03, y, 0.11, 0, 0, Math.PI / 2);
    const mk = (s: number) => { const g = new THREE.Group(); g.position.set(s * 0.13, 0.36, 0); this.body.add(g); add(g, mesh(G.cap(0.035, 0.1, 8), C), 0, -0.07, 0); add(g, mesh(G.sphere(0.045, 12, 10), C), 0, -0.15, 0.01); return g; };
    this.armL = mk(-1); this.armR = mk(1);
    add(this.body, mesh(G.torus(0.1, 0.035, 8, 24), O), 0, 0.43, 0, Math.PI / 2);
    this.body.add(this.head); this.head.position.set(0, 0.56, 0);
    add(this.head, mesh(G.sphere(0.17, 24, 18), C), 0, 0, 0, 0, 0, 0, [1.35, 0.85, 1]);
    for (const s of [-1, 1]) { add(this.head, mesh(G.torus(0.035, 0.012, 8, 20), C), s * 0.12, 0, 0.14); add(this.head, eyeDot(0.03), s * 0.12, 0, 0.14); }
    add(this.head, mesh(G.cone(0.05, 0.11, 16), O), -0.17, 0.12, 0, 0, 0, 0.5);
    add(this.head, mesh(G.sphere(0.05, 14, 10), K), 0.17, 0.11, 0, 0, 0, 0, [1, 0.8, 1]);
    // headphones for DJ vibes
    add(this.head, mesh(G.torus(0.2, 0.012, 6, 24, Math.PI), K), 0, 0.02, 0, 0, 0, 0);
  }
}

// ---------------------------------------------------------------- animal folk
export class Animal {
  root = new THREE.Group(); body = new THREE.Group(); head = new THREE.Group(); eyes: THREE.Group[] = []; arms: THREE.Mesh[] = []; feet: THREE.Mesh[] = [];
  look: Look;
  constructor(look: Look, public scale = 1) {
    this.look = look; const fur = toon(look.fur), fur2 = toon(look.fur2 ?? 0xfffaf3), cloth = toon(look.outfit);
    const k = look.kind; this.root.add(this.body); this.body.scale.setScalar(scale);
    shadow(this.root,0,.026,0,.68,.57);
    // feet + body
    for (const s of [-1, 1]) this.feet.push(add(this.body, mesh(G.sphere(0.05, 12, 10), k === 'penguin' ? toon(0xf2a23a) : fur), s * 0.07, 0.03, 0.03, 0, 0, 0, [1, 0.7, 1.3]) as THREE.Mesh);
    if (k === 'penguin') {
      add(this.body, mesh(G.sphere(0.15, 20, 16), fur), 0, 0.2, 0, 0, 0, 0, [1, 1.1, 0.95]);
      add(this.body, mesh(G.sphere(0.12, 18, 14), toon(0xfffaf3)), 0, 0.19, 0.05, 0, 0, 0, [0.9, 1, 0.8]);
    } else {
      add(this.body, mesh(G.sphere(0.14, 20, 16), cloth), 0, 0.18, 0, 0, 0, 0, [1, 1.05, 0.92]);
      add(this.body, mesh(G.sphere(0.06, 12, 10), fur), 0, 0.33, 0, 0, 0, 0, [1.2, 0.5, 1.2]);
    }
    for (const s of [-1, 1]) this.arms.push(add(this.body, mesh(G.cap(0.035, 0.06, 8), k === 'penguin' ? fur : cloth), s * 0.145, 0.2, 0.02, 0, 0, s * 0.5) as THREE.Mesh);
    if (k === 'fox' || k === 'cat' || k === 'shiba' || k === 'tanuki') { const tail = add(this.body, mesh(G.sphere(0.06, 12, 10), fur), 0, 0.12, -0.14, 0.6, 0, 0, [0.8, 0.8, 1.6]); if (k === 'fox') add(tail, mesh(G.sphere(0.03, 10, 8), toon(0xfffaf3)), 0, 0, -0.08); }
    // head
    this.body.add(this.head); this.head.position.set(0, 0.49, 0); this.head.scale.setScalar(1.12);
    const hr = k === 'pixo' ? 0.2 : 0.185;
    add(this.head, mesh(k === 'pixo' ? fuzzy(hr) : G.sphere(hr, 28, 20), fur), 0, 0, 0, 0, 0, 0, [1.1, 0.95, 1]);
    // muzzle / face patches
    if (k === 'shiba' || k === 'fox' || k === 'hamster' || k === 'cat') add(this.head, mesh(G.sphere(0.1, 16, 12), toon(k === 'cat' ? 0xfff6e8 : 0xfff3e2)), 0, -0.06, 0.12, 0, 0, 0, [1.25, 0.75, 0.7]);
    if (k === 'tanuki') for (const s of [-1, 1]) add(this.head, mesh(G.sphere(0.06, 14, 10), toon(0x4a3b33)), s * 0.075, 0.0, 0.14, 0, 0, s * 0.6, [1.1, 0.8, 0.5]);
    if (k === 'penguin') add(this.head, mesh(G.sphere(0.15, 18, 14), toon(0xfffaf3)), 0, -0.02, 0.07, 0, 0, 0, [1, 0.8, 0.8]);
    if (k === 'bear') add(this.head, mesh(G.sphere(0.07, 14, 10), toon(0xe8cfb0)), 0, -0.06, 0.15, 0, 0, 0, [1.2, 0.8, 0.6]);
    // ears
    const triEar = (s: number, h = 0.09, inner = 0xf6c9d0, tip?: number) => { const e = add(this.head, mesh(G.cone(0.06, h, 4), fur), s * 0.11, 0.17, -0.01, 0, Math.PI / 4, -s * 0.35); add(e, mesh(G.cone(0.035, h * 0.6, 4), toon(inner)), 0, -0.01, 0.022); if (tip) add(e, mesh(G.cone(0.03, h * 0.3, 4), toon(tip)), 0, h * 0.36, 0); };
    const roundEar = (s: number, r = 0.05, col = look.fur) => add(this.head, mesh(G.sphere(r, 14, 10), toon(col)), s * 0.13, 0.15, -0.02, 0, 0, 0, [1, 1, 0.6]);
    for (const s of [-1, 1]) {
      if (k === 'shiba' || k === 'cat') triEar(s); if (k === 'fox') triEar(s, 0.13, 0xfff3e2, 0x3a2a22);
      if (k === 'bear' || k === 'hamster') roundEar(s, k === 'hamster' ? 0.04 : 0.055); if (k === 'tanuki') roundEar(s, 0.045, 0x4a3b33);
      if (k === 'bunny') { const e = add(this.head, mesh(G.cap(0.04, 0.16, 10), fur), s * 0.07, 0.27, -0.02, 0, 0, -s * 0.15, [1, 1, 0.6]); add(e, mesh(G.cap(0.022, 0.12, 8), toon(0xf6c9d0)), 0, 0, 0.02, 0, 0, 0, [1, 1, 0.5]); }
      if (k === 'frog') { add(this.head, mesh(G.sphere(0.06, 14, 10), fur), s * 0.09, 0.14, 0.04); }
      if (k === 'elephant') { const e = add(this.head, mesh(G.sphere(0.13, 18, 14), fur), s * 0.2, 0.02, -0.03, 0, s * 0.35, 0, [0.35, 1, 0.9]); add(e, mesh(G.sphere(0.1, 14, 10), toon(0xf3c6d3)), s * -0.3, 0, 0.02, 0, 0, 0, [0.3, 0.85, 0.8]); }
    }
    // eyes
    const ey = k === 'frog' ? 0.15 : 0.01, ez = k === 'frog' ? 0.095 : 0.17, ex = k === 'frog' ? 0.09 : 0.075;
    for (const s of [-1, 1]) { this.eyes.push(add(this.head, eyeDot(k === 'pixo' ? 0.036 : 0.03), s * ex, ey, ez) as THREE.Group);
      if (k !== 'penguin') add(this.head, mesh(G.sphere(0.03, 12, 8), basic(0xf6a3b5, { transparent: true, opacity: 0.6 }), { cast: false }), s * 0.12, -0.048, 0.151, 0, 0, 0, [1, 0.55, 0.3]); }
    if (k === 'elephant') { const curve = new THREE.CatmullRomCurve3([V(0, -0.02, 0.15), V(0, -0.08, 0.22), V(0, -0.14, 0.24), V(0, -0.17, 0.28)]);
      add(this.head, mesh(new THREE.TubeGeometry(curve, 16, 0.035, 10), fur), 0, 0, 0); add(this.head, mesh(G.sphere(0.036, 10, 8), fur), 0, -0.17, 0.28); }
    // nose / mouth
    if (k === 'penguin') add(this.head, mesh(G.cone(0.03, 0.06, 10), toon(0xf2a23a)), 0, -0.04, 0.18, Math.PI / 2);
    else if (k !== 'frog' && k !== 'pixo' && k !== 'elephant') add(this.head, mesh(G.sphere(0.016, 10, 8), toon(0x3a2a22)), 0, -0.035, 0.195, 0, 0, 0, [1.3, 0.9, 0.8]);
    add(this.head, mesh(G.torus(0.018, 0.005, 6, 12, Math.PI), toon(0x3a2a22)), 0, -0.065, k === 'frog' ? 0.177 : 0.193, 0, 0, Math.PI);
    // accessories
    for (const a of look.acc ?? []) {
      if (a === 'tie') { add(this.body, mesh(G.cone(0.025, 0.1, 4), toon(0xd8352a)), 0, 0.22, 0.125, Math.PI, 0, 0); add(this.body, mesh(G.cone(0.05, 0.06, 3), toon(0xfffaf3)), 0, 0.29, 0.105, 0.3, 0, Math.PI); }
      if (a === 'glasses') for (const s of [-1, 1]) add(this.head, mesh(G.torus(0.035, 0.006, 6, 20), toon(0x3a2a22)), s * 0.075, 0.01, 0.18);
      if (a === 'sailor') { add(this.body, mesh(G.rbox(0.22, 0.04, 0.12, 0.02), toon(0x4d6a9a)), 0, 0.3, 0.03); add(this.body, mesh(G.cone(0.03, 0.06, 3), toon(0xd8352a)), 0, 0.27, 0.13, Math.PI); }
      if (a === 'beret') add(this.head, mesh(G.sphere(0.13, 18, 10), toon(0x4d6a9a)), 0.03, 0.15, 0, 0, 0, -0.25, [1, 0.3, 1]);
      if (a === 'shawl') add(this.body, mesh(G.torus(0.12, 0.045, 8, 24), toon(0xd9c8f0)), 0, 0.3, 0, Math.PI / 2 + 0.2);
      if (a === 'scarf') add(this.body, mesh(G.torus(0.09, 0.03, 8, 24), toon(look.outfit)), 0, 0.33, 0, Math.PI / 2);
      if (a === 'kurta') { add(this.body, mesh(G.cyl(0.13, 0.16, 0.12, 20), cloth), 0, 0.07, 0); add(this.body, mesh(G.cyl(0.07, 0.07, 0.03, 16), toon(0xfffaf3)), 0, 0.31, 0); add(this.body, mesh(G.rbox(0.02, 0.12, 0.02, 0.008), toon(0xfffaf3)), 0, 0.24, 0.13); }
      if (a === 'dupatta') add(this.body, mesh(G.torus(0.15, 0.025, 8, 28), toon(look.outfit2 ?? 0xf3d36a)), 0, 0.22, 0, Math.PI / 2 - 0.1, 0.55, 0, [1, 0.8, 1]);
      if (a === 'topi') add(this.head, mesh(G.rbox(0.2, 0.07, 0.13, 0.03), toon(0xfffaf3)), 0, 0.17, 0, 0, 0, 0.1);
      if (a === 'turban') { const tc = toon(look.outfit2 ?? 0xf2a65a); add(this.head, mesh(G.torus(0.15, 0.055, 10, 28), tc), 0, 0.12, 0, Math.PI / 2 + 0.15); add(this.head, mesh(G.sphere(0.15, 18, 12), tc), 0, 0.15, -0.01, 0, 0, 0, [1.05, 0.6, 1.05]); add(this.head, mesh(G.sphere(0.022, 10, 8), toon(0xe8566e)), 0, 0.16, 0.16); }
      if (a === 'bindi') add(this.head, mesh(G.sphere(0.012, 8, 6), toon(0xd8352a)), 0, 0.075, 0.18);
      if (a === 'beanie') { add(this.head, mesh(G.sphere(0.2, 20, 12, ), toon(0xf08a3c)), 0, 0.07, -0.01, 0, 0, 0, [1.08, 0.75, 1.02]); add(this.head, mesh(G.torus(0.19, 0.03, 8, 28), toon(0xf08a3c)), 0, 0.08, 0, Math.PI / 2); add(this.head, mesh(G.cyl(0.035, 0.035, 0.01, 16), toon(0xfbe7a1)), 0.06, 0.12, 0.17, 1.2); }
    }
  }
}
function fuzzy(r: number) {
  const g = new THREE.IcosahedronGeometry(r, 4); const p = g.attributes.position as THREE.BufferAttribute; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 1 + 0.06 * Math.sin(v.x * 70) * Math.sin(v.y * 60) * Math.sin(v.z * 65); v.multiplyScalar(n); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}

// ---------------------------------------------------------------- the café cat (NPC loaf)
export function makeNeko() {
  const a = new Animal({ kind: 'cat', fur: 0xf3d9a8, outfit: 0xf3d9a8 }, 0.95);
  a.body.rotation.x = 0; for (const f of a.feet) f.visible = false; for (const ar of a.arms) ar.visible = false;
  a.head.position.y = 0.36; a.head.position.z = 0.06;
  return a;
}

// ---------------------------------------------------------------- items
export function canvasLatteTex() { return canvasTex(128, 128, c => { c.fillStyle = '#9cc98a'; c.fillRect(0, 0, 128, 128); }); }
