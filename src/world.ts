// The Nobi Café diorama: café interior (cutaway), street corner, train, sea, sky, weather.
import * as THREE from 'three';
import { PAL, toon, basic, mesh, G, add, canvasTex } from './toon';
import { oak, tiles } from './materials';
import { dressRoom, dressTable, landscape } from './interior';
import { kitchen } from './kitchen';
import { makeRickshaws } from './rickshaw';
import { Grid } from './path';
import { Aura, Panda, Dot, VibeBot, makeNeko, makeKairo } from './chars';

export interface Table { id: number; x: number; z: number; seats: { x: number; z: number; face: number; taken: any }[]; group: THREE.Group; dirty: THREE.Group | null; enabled: boolean; window?: boolean; hit: THREE.Mesh; }

const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export class World {
  scene = new THREE.Scene(); grid = new Grid(-4, -3, 4, 3, 0.2); custGrid = new Grid(-4, -3, 4, 3, 0.2);
  tables: Table[] = []; slots: { x: number; z: number; item: any }[] = []; dishBin = V3(-0.75, 0.92, -2.15);
  hits: THREE.Object3D[] = []; floor!: THREE.Mesh;
  panda = new Panda(); dot = new Dot(); aura = new Aura(); vibe = new VibeBot(); neko = makeNeko();
  sun!: THREE.DirectionalLight; hemi!: THREE.HemisphereLight; skyMat!: THREE.ShaderMaterial; lamps: THREE.PointLight[] = []; glowMats: THREE.MeshPhongMaterial[] = [];
  decor: Record<string, THREE.Object3D> = {}; train = new THREE.Group(); trainT = -30; petals!: THREE.InstancedMesh; rain!: THREE.InstancedMesh; seaMat!: THREE.MeshPhongMaterial;
  weather: 'none' | 'rain' | 'petals' = 'none'; mona!: { tex: THREE.CanvasTexture; c: CanvasRenderingContext2D };
  entry = new THREE.Group();
  wetStreet = new THREE.Group();
  ripples!: THREE.InstancedMesh;
  puddles = [[-3.3,4.36,.87],[-1.25,5.4,1.16],[1.88,4.46,.69],[4.95,5.04,.93],[5.29,.77,.48],[6.04,2.57,.44]];
  door = { out: V3(6.5, 0, 4.6), gate: V3(4.6, 0, 0.8), inside: V3(3.5, 0, 0.8) };
  private autos: ReturnType<typeof makeRickshaws> = [];
  kites: THREE.Group[] = []; diyaMats: THREE.MeshPhongMaterial[] = [];
  get IN() { return this.theme === 'india'; }
  constructor(public theme: 'japan' | 'india' = 'japan') { this.build(); }

  build() {
    const S = this.scene;
    // sky dome
    this.skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { top: { value: new THREE.Color(0x9fd0f5) }, bot: { value: new THREE.Color(0xfde3ea) } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying vec3 vP; void main(){ float t = smoothstep(-0.05,0.6,vP.y); gl_FragColor = vec4(mix(bot, top, t),1.); }' });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 32, 16), this.skyMat); S.add(sky);
    S.fog = new THREE.Fog(0xfde3ea, 40, 85);
    // lights
    this.hemi = new THREE.HemisphereLight(0xfff8ff, 0xf6bea4, 1.25); S.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff1dc, 2.1); this.sun.position.set(8, 16, 9); this.sun.castShadow = true;
    const sc = this.sun.shadow.camera as THREE.OrthographicCamera; sc.left = -11; sc.right = 13; sc.top = 10; sc.bottom = -10; sc.near = 1; sc.far = 50;
    this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.012; this.sun.shadow.radius = 4;
    S.add(this.sun); S.add(this.sun.target);
    const rim = new THREE.DirectionalLight(0xffe5c8, .94);
    rim.position.set(3, 4, -5); S.add(rim);
    this.island(); this.cafe(); this.exterior(); this.staff(); this.fx();
    dressRoom(S, this.IN, this.entry); landscape(S, this.IN);
    this.rebuildGrid();
  }

  island() {
    const S = this.scene;
    const top = add(S, mesh(G.rbox(24, 0.5, 18, 0.25, 4), toon(this.IN ? 0xe9d6a4 : PAL.grass), { cast: false }), 2, -0.25, -1.5) as THREE.Mesh;
    add(S, mesh(G.rbox(23.6, 1.4, 17.6, 0.4, 4), toon(0xe3c9a6), { cast: false }), 2, -1.0, -1.5);
    void top;
    // street + sidewalk + crosswalk
    add(S, mesh(G.rbox(24, 0.04, 2.2, 0.02), toon(0xb9b6bd), { cast: false }), 2, 0.01, 4.9);
    add(S, mesh(G.rbox(24, 0.06, 1.0, 0.03), toon(PAL.path), { cast: false }), 2, 0.03, 3.45);
    for (let i = 0; i < 6; i++) add(S, mesh(G.rbox(0.35, 0.045, 1.8, 0.02), toon(0xfffaf3), { cast: false }), 7.2 + i * 0.55, 0.02, 4.9);
    for (let x = -9; x < 14; x += 2) add(S, mesh(G.rbox(0.9, 0.045, 0.08, 0.02), toon(0xfbe7a1), { cast: false }), x, 0.02, 4.9);
    // path from street to door
    add(S, mesh(G.rbox(2.4, 0.05, 1.2, 0.04), toon(PAL.path), { cast: false }), 5.3, 0.025, 0.8);
    add(S, mesh(G.rbox(1.2, 0.05, 3.0, 0.04), toon(PAL.path), { cast: false }), 6.0, 0.025, 2.4);
    // floor (wood) of café
    this.floor = add(S, mesh(G.rbox(8.2, 0.12, 6.2, 0.04), this.IN ? tiles() : oak(true), { cast: false }), 0, 0.0, 0) as THREE.Mesh;
    this.floor.userData.kind = 'floor'; this.hits.push(this.floor);
  }

  cafe() {
    const S = this.scene, IN = this.IN; const wallC = toon(IN ? 0xf6c1ae : 0xfaf1e4), trim = toon(IN ? 0xfdf3e7 : PAL.wood2), wood = toon(IN ? 0xe7a08a : PAL.wood);
    // back wall (z=-3) with windows
    const back = new THREE.Group(); S.add(back);
    add(back, mesh(G.rbox(8.2, 0.9, 0.16, 0.03), wallC), 0, 0.5, -3.02);
    add(back, mesh(G.rbox(8.2, 0.6, 0.16, 0.03), wallC), 0, 2.4, -3.02);
    for (const [x, w] of [[-3.55, 1.1], [-0.125, 1.37], [3.42, 1.36]] as const) add(back, mesh(G.rbox(w, 1.1, 0.16, 0.02), wallC), x, 1.5, -3.02);
    for (const xc of [-1.9, 1.65]) { // windows
      add(back, mesh(G.rbox(2.2, 0.08, 0.22, 0.02), trim), xc, 0.95, -3.0); add(back, mesh(G.rbox(2.2, 0.08, 0.22, 0.02), trim), xc, 2.06, -3.0);
      add(back, mesh(G.rbox(0.06, 1.1, 0.2, 0.01), trim), xc, 1.5, -3.0);
      const glass = add(back, new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), basic(0xcfe9f6, { transparent: true, opacity: 0.25 })), xc, 1.5, -3.04); void glass;
    }
    add(back, mesh(G.rbox(8.4, 0.12, 0.3, 0.04), trim), 0, 2.72, -3.0);
    if (IN) { // jharokha arches + scalloped trim (pink city)
      for (const xc of [1.65]) add(back, mesh(G.torus(1.08, 0.05, 8, 40, Math.PI), trim), xc, 2.06, -2.93, 0, 0, 0, [1, 0.45, 1]);
      add(S, mesh(G.torus(1.18, 0.05, 8, 40, Math.PI), trim), -3.93, 2.06, 0.3, 0, Math.PI / 2, 0, [1, 0.45, 1]);
      for (let i = 0; i < 17; i++) add(back, mesh(G.sphere(0.12, 10, 6, ), trim), -4 + i * 0.5, 2.8, -3.0, 0, 0, 0, [1, 0.8, 0.4]);
    }
    // Painted, double-sided shop sign on a bevelled wooden plaque.
    const sign = canvasTex(1024,256,c=>{
      c.fillStyle=IN?'#147f7a':'#b95154'; c.fillRect(0,0,1024,256);
      c.strokeStyle='#ffdd98'; c.lineWidth=6;
      c.beginPath(); c.roundRect(14,14,996,228,34); c.stroke();
      c.fillStyle='#fff5d8'; c.textAlign='center'; c.textBaseline='middle';
      c.font='bold 116px "Arial Rounded MT Bold",sans-serif';
      c.fillText(IN?'Nobi Chai Café':'Nobi Café',512,96,788);
      c.font='bold 54px "Hiragino Maru Gothic ProN","Kohinoor Devanagari",sans-serif';
      c.fillText(IN?'नोबी चाय कैफ़े':'ノビカフェ',512,191);
      for (const x of [92,932]) {
        c.fillStyle='#fff9dc';
        for (let i=0;i<5;i++) {
          const a=i*Math.PI*2/5;
          c.beginPath(); c.arc(x+31*Math.sin(a),128+31*Math.cos(a),23,0,7); c.fill();
        }
        c.fillStyle='#ffc446'; c.beginPath(); c.arc(x,128,16,0,7); c.fill();
      }
    });
    const plaque = add(S,mesh(G.rbox(3.46,.9,.185,.088,4),toon(PAL.woodDark)),-.2,3.165,-3,-.22);
    for(const side of [-1,1]) add(plaque,new THREE.Mesh(new THREE.PlaneGeometry(3.28,.76),new THREE.MeshBasicMaterial({map:sign})),0,0,side*.094,0,side>0?0:Math.PI);
    // left wall (x=-4)
    add(S, mesh(G.rbox(0.16, 0.9, 6.2, 0.03), wallC), -4.02, 0.5, 0);
    add(S, mesh(G.rbox(0.16, 0.6, 6.2, 0.03), wallC), -4.02, 2.4, 0);
    add(S, mesh(G.rbox(0.16, 1.1, 2.2, 0.02), wallC), -4.02, 1.5, -2.0); add(S, mesh(G.rbox(0.16, 1.1, 1.6, 0.02), wallC), -4.02, 1.5, 2.3);
    add(S, mesh(G.rbox(0.22, 0.08, 2.4, 0.02), trim), -4.0, 0.95, 0.3); add(S, mesh(G.rbox(0.22, 0.08, 2.4, 0.02), trim), -4.0, 2.06, 0.3);
    add(S, new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.1), basic(0xcfe9f6, { transparent: true, opacity: 0.25 })), -4.04, 1.5, 0.3, 0, Math.PI / 2);
    add(S, mesh(G.rbox(0.3, 0.12, 6.4, 0.04), trim), -4.0, 2.72, 0);
    // low front & right walls (cutaway) with door gap at x=4, z 0.2..1.4
    add(S, mesh(G.rbox(8.2, 0.32, 0.14, 0.05), wood), 0, 0.2, 3.05);
    add(S, mesh(G.rbox(0.14, 0.32, 3.2, 0.05), wood), 4.05, 0.2, -1.4);
    add(S, mesh(G.rbox(0.14, 0.32, 1.6, 0.05), wood), 4.05, 0.2, 2.25);
    S.add(this.entry);
    for (const z of [0.15, 1.45]) add(this.entry, mesh(G.rbox(0.14, 2.1, 0.14, 0.04), trim), 4.05, 1.05, z);
    add(this.entry, mesh(G.rbox(0.2, 0.14, 1.6, 0.04), trim), 4.05, 2.12, 0.8);
    if (IN) { // marigold toran over the door + mango leaves
      for (let i = 0; i < 16; i++) { const t = i / 15; const z = 0.22 + t * 1.16, y = 2.02 - Math.sin(t * Math.PI) * 0.12; add(this.entry, mesh(G.sphere(0.045, 10, 8), toon(i % 2 ? 0xf3c34a : 0xf08a1c)), 4.14, y, z);
        if (i % 3 === 1) { add(this.entry, mesh(G.cyl(0.004, 0.004, 0.22, 4), toon(0x4a4543)), 4.14, y - 0.13, z); for (let k = 0; k < 3; k++) add(this.entry, mesh(G.sphere(0.035, 8, 6), toon(k % 2 ? 0xf3c34a : 0xf08a1c)), 4.14, y - 0.06 - k * 0.07, z); }
        else if (i % 3 === 2) add(this.entry, mesh(G.cone(0.03, 0.12, 4), toon(0x5fa850)), 4.14, y - 0.1, z, Math.PI, 0, 0, [1, 1, 0.4]); }
      // rangoli at the entrance + diyas along the low front wall
      const rang = canvasTex(256, 256, c => { const cols = ['#e8566e', '#f08a1c', '#f3c34a', '#5fb3a0', '#8a7fd9']; for (let r = 5; r > 0; r--) { c.fillStyle = cols[r % 5]; c.beginPath(); for (let a = 0; a <= 64; a++) { const th = a / 64 * Math.PI * 2; const rr = r * 22 + Math.sin(th * 8) * 8; c.lineTo(128 + Math.cos(th) * rr, 128 + Math.sin(th) * rr); } c.fill(); } c.fillStyle = '#fffaf3'; c.beginPath(); c.arc(128, 128, 12, 0, 7); c.fill(); });
      const rg = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), new THREE.MeshPhongMaterial({ map: rang, color: 0xffffff, transparent: true })); rg.rotation.x = -Math.PI / 2; rg.position.set(4.9, 0.055, 0.8); rg.receiveShadow = true; S.add(rg);
      for (let i = 0; i < 12; i++) { const x = -3.7 + i * 0.68; add(S, mesh(G.cyl(0.05, 0.03, 0.035, 10), toon(0xc8774a)), x, 0.385, 3.05);
        const fm = toon(0xffd36a, { emissive: 0xffa53a, ei: 0.2, key: 'diya' + i }) as THREE.MeshPhongMaterial; this.diyaMats.push(fm); add(S, mesh(G.sphere(0.018, 8, 6), fm, { cast: false }), x, 0.42, 3.05, 0, 0, 0, [1, 1.6, 1]); }
    }
    // noren curtain
    const noren = canvasTex(256, 128, c => { c.fillStyle = '#e88aa0'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#fffaf3'; c.font = 'bold 54px "Hiragino Maru Gothic ProN",sans-serif'; c.textAlign = 'center'; c.fillText('ノビ', 64, 80); c.fillText('カフェ', 190, 80); c.fillStyle = '#d8352a'; c.beginPath(); c.arc(128, 22, 10, 0, 7); c.fill(); });
    for (let k = 0; k < (IN ? 0 : 2); k++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.55), new THREE.MeshPhongMaterial({ map: noren, color: 0xffffff, side: THREE.DoubleSide })); p.position.set(4.12, 1.75, 0.48 + k * 0.64); p.rotation.y = Math.PI / 2; (p.material as any).map = noren.clone(); (p.material as any).map.offset.x = (1-k) * 0.5; (p.material as any).map.repeat.x = 0.5; (p.material as any).map.needsUpdate = true; this.entry.add(p); }
    // door bell
    add(this.entry, mesh(G.sphere(0.06, 12, 8), toon(0xf4c430)), 4.05, 1.98, 1.32);
    const pass = [-3.04,-2.48,-1.92,-1.36];
    this.mona = kitchen(S, IN, pass);
    for (const x of pass) {
      this.slots.push({ x, z: -1.98, item: null });
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.6, 0.7), new THREE.MeshBasicMaterial({ visible: false })); h.position.set(x, 1.05, -2.0); h.userData.kind = 'slot'; h.userData.slot = this.slots.length - 1; S.add(h); this.hits.push(h);
    }
    // dish bin
    { const h = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.7), new THREE.MeshBasicMaterial({ visible: false })); h.position.set(-0.75, 1.05, -2.1); h.userData.kind = 'bin'; S.add(h); this.hits.push(h); }
    // ceiling beams (hang lanterns)
    // tables
    const tdefs = [[0.5, -0.7], [2.55, -0.7], [0.5, 1.6], [2.55, 1.6]];
    tdefs.forEach(([x, z], i) => this.tables.push(this.makeTable(i, x, z)));
    this.tables.push(this.makeWindowSeat(4));
    // clock + menu chalkboard (left wall)
    const chalk = IN ? canvasTex(256, 384, c => { c.fillStyle = '#3c4a44'; c.fillRect(0, 0, 256, 384); c.strokeStyle = '#d9a845'; c.lineWidth = 18; c.strokeRect(0, 0, 256, 384); c.fillStyle = '#fffaf3'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('MENU', 128, 60); c.font = '26px "Kohinoor Devanagari","Noto Sans Devanagari",sans-serif'; ['मसाला चाय', 'आम लस्सी', 'समोसा', 'जलेबी', 'कुल्फ़ी'].forEach((s, i) => c.fillText(s, 128, 120 + i * 48)); c.fillStyle = '#f08a1c'; c.beginPath(); c.arc(200, 340, 16, 0, 7); c.fill(); }) : canvasTex(256, 384, c => { c.fillStyle = '#3c4a44'; c.fillRect(0, 0, 256, 384); c.strokeStyle = '#c99a6b'; c.lineWidth = 18; c.strokeRect(0, 0, 256, 384); c.fillStyle = '#fffaf3'; c.font = 'bold 34px "Hiragino Maru Gothic ProN",sans-serif'; c.textAlign = 'center'; c.fillText('MENU', 128, 60); c.font = '24px "Hiragino Maru Gothic ProN",sans-serif'; ['抹茶ラテ', 'いちごミルク', 'ショートケーキ', 'プリン', 'たい焼き'].forEach((s, i) => c.fillText(s, 128, 120 + i * 48)); c.fillStyle = '#f6c9d0'; c.beginPath(); c.arc(200, 340, 16, 0, 7); c.fill(); });
    add(S, mesh(G.rbox(0.05, 1.1, 0.75, 0.02), new THREE.MeshPhongMaterial({ map: chalk, color: 0xffffff })), -3.9, 1.75, -1.95, 0, 0, 0, [1, 1, 1]);
    this.cafeDecor();
  }

  makeTable(id: number, x: number, z: number): Table {
    const S = this.scene, g = new THREE.Group(); g.position.set(x, 0, z); S.add(g);
    const IN = this.IN;
    add(g, mesh(G.cyl(0.393, 0.396, 0.05, 40), toon(IN ? 0xe8c06a : 0xfffaf3)), 0, 0.68, 0);
    add(g, mesh(G.cyl(0.404, 0.39, 0.046, 40), toon(IN ? 0xc99a3a : PAL.wood)), 0, 0.638, 0);
    add(g, mesh(G.cyl(0.04, 0.05, 0.64, 10), toon(PAL.wood2)), 0, 0.33, 0);
    add(g, mesh(G.cyl(0.2, 0.22, 0.04, 20), toon(PAL.wood2)), 0, 0.02, 0);
    dressTable(g,IN);
    add(g,mesh(G.torus(.386,.008,6,40),toon(0xeab970)),0,.705,0,Math.PI/2);
    const seats = [] as Table['seats'];
    for (const s of [-1, 1]) {
      const ch = add(g, new THREE.Group(), s * 0.62, 0, 0);
      if (IN) { // mudha stool (woven reed)
        add(ch, mesh(G.lathe([[0.001, 0], [0.19, 0], [0.12, 0.22], [0.19, 0.42], [0.001, 0.42]], 20), toon(0xd9b27a)), 0, 0, 0);
        for (const y of [0.08, 0.34]) add(ch, mesh(G.torus(y < 0.2 ? 0.165 : 0.165, 0.012, 6, 24), toon(0xb0803f)), 0, y, 0, Math.PI / 2);
      } else {
      add(ch, mesh(G.rbox(0.42, 0.08, 0.42, 0.06), toon(PAL.wood)), 0, 0.4, 0);
      for (const z of [-.163,.163]) add(ch, mesh(G.cyl(.025,.031,.43,10),toon(PAL.wood2)), s*.19,.621,z,0,0,-s*.1);
      add(ch, mesh(G.rbox(.083,.236,.482,.042),toon(PAL.wood)),s*.214,.777,0,0,0,-s*.12);
      add(ch, mesh(G.rbox(.099,.152,.388,.042),toon(id%2?0x83bba1:0xf48b89)),s*.213,.777,0,0,0,-s*.12);
      for (const z of [-.174,.174]) add(ch,mesh(G.sphere(.021,10,8),toon(0xf1b962)),s*.259,.777,z);
      for (const dx of [-0.15, 0.15]) for (const dz of [-0.15, 0.15]) add(ch, mesh(G.cyl(0.025, 0.025, 0.38, 8), toon(PAL.wood2)), dx, 0.19, dz); }
      const cush = add(ch, mesh(G.rbox(0.36, 0.06, 0.36, 0.05), toon(IN ? 0xe86a8a : PAL.sakura)), 0, 0.46, 0); cush.visible = false; cush.userData.cushion = true;
      seats.push({ x: x + s * 0.62, z, face: s > 0 ? -Math.PI / 2 : Math.PI / 2, taken: null });
    }
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 1.4, 12), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(0, 0.7, 0); g.add(hit);
    hit.userData.kind = 'table'; hit.userData.table = id; this.hits.push(hit);
    return { id, x, z, seats, group: g, dirty: null, enabled: true, hit };
  }
  makeWindowSeat(id: number): Table {
    const S = this.scene, g = new THREE.Group(); const x = -3.35, z = 0.3; g.position.set(x, 0, z); S.add(g);
    add(g, mesh(G.rbox(0.5, 0.42, 1.9, 0.08), toon(PAL.wood)), -0.15, 0.21, 0);
    add(g, mesh(G.rbox(0.46, 0.1, 1.84, 0.05), toon(this.IN ? 0xe86a8a : PAL.mint)), -0.15, 0.47, 0);
    if (this.IN) for (const zz of [-0.85, 0.85]) add(g, mesh(G.cap(0.08, 0.3, 10), toon(0xf3c34a)), -0.25, 0.6, zz * 0.98, Math.PI / 2, 0, 0, [1, 1, 1]);
    add(g, mesh(G.rbox(0.55, 0.05, 0.7, 0.05), toon(0xfffaf3)), 0.55, 0.62, 0);
    add(g, mesh(G.cyl(0.04, 0.05, 0.6, 10), toon(PAL.wood2)), 0.55, 0.3, 0);
    const seats = [{ x: x - 0.12, z: z - 0.6, face: Math.PI / 2, taken: null }, { x: x - 0.12, z: z + 0.6, face: Math.PI / 2, taken: null }];
    const hit = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 2.0), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(0.1, 0.7, 0); g.add(hit);
    hit.userData.kind = 'table'; hit.userData.table = id; this.hits.push(hit);
    return { id, x: x + 0.55, z, seats, group: g, dirty: null, enabled: false, window: true, hit };
  }

  cafeDecor() {
    const S = this.scene, D = this.decor, IN = this.IN;
    const g = (k: string) => { const o = new THREE.Group(); S.add(o); D[k] = o; o.visible = false; return o; };
    // plants
    const pl = g('plants');
    for (const [x, z] of [[3.6, -2.6], [-3.6, 2.65], [1.5, 2.7]]) { add(pl, mesh(G.cyl(0.18, 0.14, 0.3, 16), toon(IN ? 0xc8774a : 0xfffaf3)), x, 0.2, z); for (let i = 0; i < 7; i++) { const a = i * 0.9; add(pl, mesh(G.sphere(0.12, 10, 8), toon(i % 2 ? 0x8cc47a : 0x7ab06a)), x + Math.cos(a) * 0.12, 0.5 + (i % 3) * 0.1, z + Math.sin(a) * 0.12, 0, a, 0, [1, 0.6, 1.4]); } }
    // sakura garland along back & left walls
    const ga = g('garland');
    for (let i = 0; i < 26; i++) { const t = i / 25; add(ga, mesh(G.sphere(0.06, 10, 6), toon(IN ? (i % 2 ? 0xf3c34a : 0xf08a1c) : i % 3 ? PAL.sakura : 0xffffff)), -3.9 + t * 7.8, 2.55 - Math.sin(t * Math.PI * 4) ** 2 * 0.12, -2.9, 0, 0, 0, [1, 1, 0.5]); }
    for (let i = 0; i < 18; i++) { const t = i / 17; add(ga, mesh(G.sphere(0.06, 10, 6), toon(IN ? (i % 2 ? 0xf3c34a : 0xf08a1c) : i % 3 ? PAL.sakura : 0xffffff)), -3.9, 2.55 - Math.sin(t * Math.PI * 3) ** 2 * 0.12, -2.9 + t * 5.8, 0, 0, 0, [0.5, 1, 1]); }
    // paper lanterns over tables
    const la = g('lanterns');
    for (const [x, z] of [[0.5, -0.7], [2.55, -0.7], [0.5, 1.6], [2.55, 1.6]]) {
      add(la, mesh(G.cyl(0.004, 0.004, 0.35, 4), toon(0x4a4543)), x, 2.62, z);
      const m = toon(IN ? 0xffc98a : 0xffe3b0, { emissive: IN ? 0xff8a3a : 0xffb36b, ei: 0.2, key: 'lantern' + x + z }) as THREE.MeshPhongMaterial; this.glowMats.push(m);
      if (IN) { add(la, mesh(G.cyl(0.11, 0.08, 0.26, 8), m), x, 2.22, z); add(la, mesh(G.cone(0.12, 0.14, 8), toon(0xd9a845)), x, 2.42, z); add(la, mesh(G.cyl(0.09, 0.06, 0.04, 8), toon(0xd9a845)), x, 2.07, z); add(la, mesh(G.sphere(0.025, 8, 6), toon(0xd9a845)), x, 2.02, z); }
      else { add(la, mesh(G.sphere(0.17, 16, 12), m), x, 2.25, z, 0, 0, 0, [1, 1.25, 1]);
      add(la, mesh(G.cyl(0.07, 0.07, 0.04, 12), toon(PAL.red)), x, 2.47, z); add(la, mesh(G.cyl(0.07, 0.07, 0.04, 12), toon(PAL.red)), x, 2.03, z); }
    }
    // rug
    const rug = g('rug');
    if (IN) { const dt = canvasTex(256, 256, c => { const cols = ['#5fb3a0', '#f3c34a', '#e86a8a', '#f6e7d2', '#8a7fd9', '#f08a1c']; for (let i = 0; i < 16; i++) { c.fillStyle = cols[i % cols.length]; c.fillRect(0, i * 16, 256, 16); } c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 16; i++) for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(k * 32 + 16, i * 16 + 3); c.lineTo(k * 32 + 22, i * 16 + 8); c.lineTo(k * 32 + 16, i * 16 + 13); c.lineTo(k * 32 + 10, i * 16 + 8); c.fill(); } });
      add(rug, mesh(G.rbox(4.0, 0.02, 3.2, 0.1, 2), new THREE.MeshPhongMaterial({ map: dt, color: 0xffffff }), { cast: false }), 1.5, 0.068, 0.45); }
    else { add(rug, mesh(G.rbox(4.2, 0.02, 3.4, 0.6, 4), toon(0xf2d6e0), { cast: false }), 1.5, 0.065, 0.45);
    add(rug, mesh(G.rbox(3.8, 0.022, 3.0, 0.5, 4), toon(0xf8e6ec), { cast: false }), 1.5, 0.068, 0.45); }
    // plushie shelf on left wall
    const pp = g('plushies'); add(pp, mesh(G.rbox(0.3, 0.05, 1.3, 0.02), toon(PAL.wood)), -3.82, 1.25, 2.0);
    const k1 = makeKairo(); k1.scale.setScalar(2.2); k1.position.set(-3.8, 1.35, 1.5); k1.rotation.y = Math.PI / 2; pp.add(k1);
    const d1 = new Dot(); d1.root.scale.setScalar(0.6); d1.root.position.set(-3.8, 1.28, 2.0); d1.root.rotation.y = Math.PI / 2; pp.add(d1.root);
    const a1 = new Aura(); a1.root.scale.setScalar(0.45); a1.root.position.set(-3.8, 1.28, 2.45); a1.root.rotation.y = Math.PI / 2; pp.add(a1.root);
    // record player
    const rp = g('record'); add(rp, mesh(G.rbox(0.6, 0.55, 0.45, 0.05), toon(PAL.wood)), 3.55, 0.28, -2.65);
    add(rp, mesh(G.rbox(0.5, 0.1, 0.4, 0.03), toon(0xf6c9d0)), 3.55, 0.6, -2.65); const disc = add(rp, mesh(G.cyl(0.16, 0.16, 0.015, 24), toon(0x2a2626)), 3.5, 0.66, -2.65); disc.userData.spin = true;
    add(rp, mesh(G.cyl(0.05, 0.05, 0.018, 12), toon(PAL.red)), 3.5, 0.66, -2.65);
    // fairy lights along back windows
    const fl = g('fairy');
    for (let i = 0; i < 40; i++) { const t = i / 39; const m = toon(0xfff4c2, { emissive: 0xffe08a, ei: 0.6, key: 'fairy' + (i % 3) }) as THREE.MeshPhongMaterial; if (i < 3) this.glowMats.push(m); add(fl, mesh(G.sphere(0.03, 8, 6), m), -3.9 + t * 7.8, 2.15 - Math.sin(t * Math.PI * 7) ** 2 * 0.1, -2.88); }
    // neko on a pouf by the window seat
    add(S, mesh(G.cyl(0.24, 0.26, 0.22, 20), toon(PAL.butter)), -3.5, 0.11, -1.0);
    this.neko.root.position.set(-3.5, 0.22, -1.0); this.neko.root.rotation.y = 0.8; S.add(this.neko.root);
    const nh = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); nh.position.set(-3.5, 0.4, -1.0); nh.userData.kind = 'neko'; S.add(nh); this.hits.push(nh);
  }

  exterior() {
    const S = this.scene; if (this.IN) { this.exteriorIndia(); return; }
    // sakura trees
    const tree = (x: number, z: number, s = 1) => {
      const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); S.add(t);
      add(t, mesh(G.cyl(0.14, 0.22, 2.0, 10), toon(0x8a6448)), 0, 1.0, 0, 0, 0, 0.05);
      add(t, mesh(G.cyl(0.07, 0.1, 1.0, 8), toon(0x8a6448)), 0.35, 1.9, 0.1, 0, 0, -0.7);
      const c = [[0, 2.6, 0, 1.0], [0.8, 2.3, 0.3, 0.75], [-0.7, 2.35, -0.2, 0.8], [0.2, 3.1, -0.3, 0.7], [-0.3, 2.2, 0.6, 0.65], [0.5, 2.8, -0.6, 0.6]];
      c.forEach(([cx, cy, cz, r], i) => add(t, mesh(G.sphere(r, 18, 14), toon(i % 2 ? PAL.sakura : 0xf9dbe1)), cx, cy, cz));
      return t;
    };
    tree(7.6, -1.2, 1.1); tree(-6.8, 3.2, 0.8); tree(11, 1.5, 0.9);
    // vending machine
    const vm = new THREE.Group(); vm.position.set(5.0, 0, -2.3); S.add(vm);
    add(vm, mesh(G.rbox(0.9, 1.8, 0.7, 0.06), toon(0xf6c9d0)), 0, 0.9, 0);
    const vg = toon(0xeaf7ff, { emissive: 0xbfe8ff, ei: 0.5, key: 'vending' }) as THREE.MeshPhongMaterial; this.glowMats.push(vg);
    add(vm, mesh(G.rbox(0.7, 0.8, 0.04, 0.02), vg), 0, 1.25, 0.34);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) add(vm, mesh(G.cyl(0.04, 0.04, 0.16, 10), toon([PAL.sky, PAL.mint, PAL.butter, PAL.red][(i + r) % 4])), -0.24 + i * 0.16, 1.05 + r * 0.35, 0.33);
    add(vm, mesh(G.rbox(0.5, 0.14, 0.06, 0.02), toon(0x4a4543)), 0, 0.35, 0.34);
    vm.rotation.y = -0.3;
    // street lamps
    for (const x of [-7, 9.5]) { add(S, mesh(G.cyl(0.05, 0.06, 2.6, 8), toon(0x4a4543)), x, 1.3, 6.1); const m = toon(0xfff4d6, { emissive: 0xffc98a, ei: 0.1, key: 'lamp' + x }) as THREE.MeshPhongMaterial; this.glowMats.push(m); add(S, mesh(G.sphere(0.2, 14, 10), m), x, 2.7, 6.1); }
    // bus stop bench
    add(S, mesh(G.rbox(1.4, 0.1, 0.45, 0.04), toon(PAL.sky)), 9.5, 0.45, 3.4); add(S, mesh(G.rbox(1.4, 0.4, 0.08, 0.04), toon(PAL.sky)), 9.5, 0.75, 3.2);
    add(S, mesh(G.cyl(0.04, 0.04, 2.2, 8), toon(0x4a4543)), 10.4, 1.1, 3.6); add(S, mesh(G.cyl(0.3, 0.3, 0.06, 20), toon(PAL.butter)), 10.4, 2.2, 3.6, Math.PI / 2);
    // hedges + flowers
    for (let i = 0; i < 9; i++) add(S, mesh(G.sphere(0.35, 12, 10), toon(0x9fd28a)), -9 + i * 1.4, 0.25, -4.6 + (i % 2) * 0.1, 0, 0, 0, [1.2, 0.8, 1]);
    for (let i = 0; i < 14; i++) add(S, mesh(G.sphere(0.07, 8, 6), toon([PAL.sakura, 0xffffff, PAL.butter, 0xd9c8f0][i % 4])), -9 + i * 1.0, 0.5, -4.35);
    // hydrangeas near door
    for (let i = 0; i < 5; i++) add(S, mesh(G.sphere(0.22, 12, 10), toon([0xb9c8f2, 0xd9c8f0, 0xbfd9f2][i % 3])), 4.5 + (i % 2) * 0.3, 0.25, -0.4 + i * 0.12 - 0.6);
    // train track + station
    add(S, mesh(G.rbox(24, 0.08, 1.6, 0.04), toon(0xcfc6bd), { cast: false }), 2, 0.04, -6.4);
    for (const z of [-6.75, -6.05]) add(S, mesh(G.rbox(24, 0.06, 0.06, 0.02), toon(0x8c8c94)), 2, 0.12, z);
    for (let x = -10; x < 14; x += 0.6) add(S, mesh(G.rbox(0.14, 0.04, 1.1, 0.01), toon(0x9c7b5a), { cast: false }), x, 0.09, -6.4);
    add(S, mesh(G.rbox(5, 0.4, 1.4, 0.05), toon(0xeee6dc)), 8, 0.2, -4.9);
    const st = canvasTex(512, 160, c => { c.fillStyle = '#fffaf3'; c.fillRect(0, 0, 512, 160); c.fillStyle = '#5fa8d8'; c.fillRect(0, 118, 512, 42); c.fillStyle = '#3a3433'; c.textAlign = 'center'; c.font = 'bold 64px "Hiragino Maru Gothic ProN",sans-serif'; c.fillText('星空町', 256, 72); c.fillStyle = '#fff'; c.font = 'bold 30px sans-serif'; c.fillText('HOSHIZORA', 256, 150); });
    add(S, mesh(G.rbox(1.6, 0.5, 0.06, 0.03), new THREE.MeshPhongMaterial({ map: st, color: 0xffffff })), 8, 1.4, -4.4);
    for (const x of [7.3, 8.7]) add(S, mesh(G.cyl(0.04, 0.04, 1.2, 8), toon(0x4a4543)), x, 0.9, -4.42);
    // train
    S.add(this.train); this.train.position.set(-30, 0, -6.4);
    for (let k = 0; k < 2; k++) {
      const car = new THREE.Group(); car.position.x = k * 3.1; this.train.add(car);
      add(car, mesh(G.rbox(3.0, 1.2, 1.25, 0.3, 4), toon(k ? 0xfffaf3 : 0xbfe3d0)), 0, 0.9, 0);
      add(car, mesh(G.rbox(3.02, 0.2, 1.27, 0.08), toon(0x5fa8d8)), 0, 0.55, 0);
      for (let w = 0; w < 4; w++) add(car, mesh(G.rbox(0.45, 0.35, 1.28, 0.06), toon(0xcfe9f6, { emissive: 0xffffff, ei: 0.1 })), -1.05 + w * 0.7, 1.15, 0);
      for (const x of [-1, 1]) for (const z of [-0.5, 0.5]) add(car, mesh(G.cyl(0.14, 0.14, 0.1, 12), toon(0x4a4543)), x, 0.22, z, Math.PI / 2);
    }
    // shrine + torii on a little hill (back left)
    add(S, mesh(G.cyl(1.6, 2.2, 0.8, 24), toon(PAL.grass)), -8, 0.4, -6.5);
    const torii = new THREE.Group(); torii.position.set(-8, 0.8, -6.3); S.add(torii); const R = toon(0xe0553f);
    for (const x of [-0.6, 0.6]) add(torii, mesh(G.cyl(0.07, 0.08, 1.4, 10), R), x, 0.7, 0);
    add(torii, mesh(G.rbox(1.7, 0.12, 0.16, 0.04), R), 0, 1.45, 0); add(torii, mesh(G.rbox(1.4, 0.08, 0.12, 0.03), R), 0, 1.2, 0);
    add(torii, mesh(G.rbox(1.9, 0.08, 0.2, 0.03), toon(0x3a3433)), 0, 1.55, 0);
    for (let i = 0; i < 4; i++) add(S, mesh(G.rbox(1.0, 0.1, 0.35, 0.02), toon(0xd8d2ca)), -8, 0.05 + i * 0.2, -4.6 - i * 0.3);
    // sea beyond
    this.seaMat = toon(PAL.sea, { key: 'sea' }) as THREE.MeshPhongMaterial;
    add(S, mesh(new THREE.PlaneGeometry(220, 120), this.seaMat, { cast: false }), 2, -1.2, -70, -Math.PI / 2);
    for (let i = 0; i < 4; i++) add(S, mesh(G.sphere(1.5 + i * 0.3, 14, 10), toon(0xfffaf3), { cast: false }), -14 + i * 9, 14 + (i % 2) * 2, -48, 0, 0, 0, [2.2, 0.8, 1]);
  }

  exteriorIndia() {
    const S = this.scene;
    const tree = (x: number, z: number, s = 1, banyan = false) => {
      const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); S.add(t);
      add(t, mesh(G.cyl(banyan ? 0.3 : 0.15, banyan ? 0.4 : 0.22, 2.0, 10), toon(0x8a6448)), 0, 1.0, 0);
      const c = [[0, 2.5, 0, 1.0], [0.9, 2.3, 0.2, 0.8], [-0.9, 2.3, -0.2, 0.85], [0.2, 3.0, -0.3, 0.75], [-0.3, 2.2, 0.7, 0.7], [0.6, 2.7, -0.7, 0.65]];
      c.forEach(([cx, cy, cz, r], i) => add(t, mesh(G.sphere(r, 18, 14), toon(i % 2 ? 0x7ab86a : 0x9ccc7a)), cx * (banyan ? 1.3 : 1), cy, cz * (banyan ? 1.3 : 1)));
      if (banyan) for (let i = 0; i < 7; i++) add(t, mesh(G.cyl(0.02, 0.02, 1.7, 5), toon(0x8a6448)), Math.cos(i) * 1.1, 1.0, Math.sin(i) * 0.9);
    };
    tree(7.6, -1.2, 1.0); tree(-6.8, 3.2, 0.85, true); tree(11, 1.5, 0.9);
    // bougainvillea spilling over the walls
    for (let i = 0; i < 22; i++) add(S, mesh(G.sphere(0.16 + (i % 3) * 0.04, 10, 8), toon([0xe8458a, 0xf26aa8, 0xd9357a][i % 3])), 4.2 + (i % 2) * 0.15, 0.6 + (i % 5) * 0.4, -2.9 + (i / 22) * 2.6);
    for (let i = 0; i < 14; i++) add(S, mesh(G.sphere(0.18, 10, 8), toon([0xe8458a, 0xf26aa8, 0x7ab86a][i % 3])), 2.2 + i * 0.13, 2.85 + Math.sin(i) * 0.08, -3.1);
    // chai thela (cart) with striped umbrella
    const cart = new THREE.Group(); cart.position.set(5.3, 0, -2.2); cart.rotation.y = -0.4; S.add(cart);
    add(cart, mesh(G.rbox(1.3, 0.12, 0.7, 0.03), toon(PAL.wood)), 0, 0.75, 0); add(cart, mesh(G.rbox(1.25, 0.4, 0.66, 0.04), toon(0x5fb3a0)), 0, 0.52, 0);
    for (const x of [-0.45, 0.45]) add(cart, mesh(G.torus(0.25, 0.04, 8, 20), toon(0x4a4543)), x, 0.25, 0.36);
    add(cart, mesh(G.cyl(0.025, 0.025, 1.4, 6), toon(0x4a4543)), 0, 1.45, 0);
    const umb = canvasTex(256, 64, c => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f08a1c' : '#fffaf3'; c.fillRect(i * 32, 0, 32, 64); } });
    add(cart, mesh(G.cone(0.85, 0.35, 16), new THREE.MeshPhongMaterial({ map: umb, color: 0xffffff })), 0, 2.2, 0);
    add(cart, mesh(G.lathe([[0.001, 0], [0.12, 0], [0.13, 0.12], [0.07, 0.2], [0.001, 0.22]], 16), toon(0xd9a845)), -0.3, 0.81, 0);
    for (let k = 0; k < 6; k++) add(cart, mesh(G.cyl(0.04, 0.03, 0.07, 8), toon(0xc8774a)), 0.2 + (k % 3) * 0.1, 0.85 + Math.floor(k / 3) * 0.07, 0.05);
    // street lamps + auto stand sign + chabutra with a sleepy cow
    for (const x of [-7, 9.5]) { add(S, mesh(G.cyl(0.05, 0.06, 2.6, 8), toon(0x4a4543)), x, 1.3, 6.1); const m = toon(0xfff4d6, { emissive: 0xffc98a, ei: 0.1, key: 'lamp' + x }) as THREE.MeshPhongMaterial; this.glowMats.push(m); add(S, mesh(G.sphere(0.2, 14, 10), m), x, 2.7, 6.1); }
    const sign = canvasTex(512, 200, c => { c.fillStyle = '#7fb3d1'; c.fillRect(0, 0, 512, 200); c.strokeStyle = '#fffaf3'; c.lineWidth = 10; c.strokeRect(10, 10, 492, 180); c.fillStyle = '#fffaf3'; c.textAlign = 'center'; c.font = 'bold 64px "Kohinoor Devanagari","Noto Sans Devanagari",sans-serif'; c.fillText('गुलाबी गली', 256, 92); c.font = 'bold 40px sans-serif'; c.fillText('GULABI GALI', 256, 160); });
    add(S, mesh(G.rbox(1.5, 0.6, 0.06, 0.03), new THREE.MeshPhongMaterial({ map: sign, color: 0xffffff, alphaTest: .5 })), 10.4, 2.1, 3.6, 0, -0.2, 0); add(S, mesh(G.cyl(0.04, 0.04, 2.0, 8), toon(0x4a4543)), 10.4, 1.0, 3.62);
    add(S, mesh(G.rbox(2.2, 0.35, 1.4, 0.06), toon(0xe7a08a)), 8.6, 0.17, 1.9);
    const cow = new THREE.Group(); cow.position.set(8.5, 0.35, 1.9); cow.rotation.y = -0.6; S.add(cow); const W = toon(0xfffaf3);
    add(cow, mesh(G.sphere(0.4, 18, 12), W), 0, 0.22, 0, 0, 0, 0, [1.5, 0.7, 0.9]); add(cow, mesh(G.sphere(0.14, 12, 8), toon(0xd9cfc4)), -0.2, 0.42, 0.05, 0, 0, 0, [1, 0.7, 1]);
    for (const [x, z] of [[0.25, 0.25], [-0.2, -0.2], [0.35, -0.15]]) add(cow, mesh(G.sphere(0.1, 8, 6), toon(0x9a7b62)), x, 0.4, z, 0, 0, 0, [1.4, 0.3, 1]);
    const ch = add(cow, new THREE.Group(), 0.62, 0.42, 0.05); add(ch, mesh(G.sphere(0.2, 14, 10), W), 0, 0, 0, 0, 0, 0, [1.2, 1, 1]); add(ch, mesh(G.sphere(0.12, 12, 8), toon(0xf3c6d3)), 0.18, -0.06, 0, 0, 0, 0, [0.7, 0.8, 1]);
    for (const s of [-1, 1]) { add(ch, mesh(G.cone(0.035, 0.16, 8), toon(0xe8d6bb)), -0.02, 0.2, s * 0.1, s * -0.5, 0, 0); add(ch, mesh(G.sphere(0.07, 10, 8), W), -0.06, 0.08, s * 0.2, 0, 0, 0, [0.5, 0.6, 1]); const e = add(ch, mesh(G.sphere(0.022, 8, 6), toon(0x2a2220)), 0.15, 0.06, s * 0.08); void e; }
    add(ch, mesh(G.torus(0.13, 0.025, 6, 20), toon(0xf08a1c)), -0.12, -0.12, 0, 0, 0, 0.3);
    // hedges, marigolds and planters
    for (let i = 0; i < 9; i++) add(S, mesh(G.sphere(0.35, 12, 10), toon(0x9fd28a)), -9 + i * 1.4, 0.25, -4.6 + (i % 2) * 0.1, 0, 0, 0, [1.2, 0.8, 1]);
    for (let i = 0; i < 14; i++) add(S, mesh(G.sphere(0.08, 8, 6), toon([0xf08a1c, 0xf3c34a, 0xe8458a, 0xfffaf3][i % 4])), -9 + i * 1.0, 0.5, -4.35);
    for (let i = 0; i < 3; i++) { const x = 4.55, z = -0.9 + i * 0.32; add(S, mesh(G.cyl(0.15, 0.11, 0.24, 12), toon(0xc8774a)), x, 0.12, z); for (let k = 0; k < 5; k++) add(S, mesh(G.sphere(0.07, 8, 6), toon(k % 2 ? 0xf3c34a : 0xf08a1c)), x + Math.cos(k * 1.3) * 0.07, 0.3 + (k % 2) * 0.05, z + Math.sin(k * 1.3) * 0.07); }
    // chhatri on the little hill (back left)
    add(S, mesh(G.cyl(1.6, 2.2, 0.8, 24), toon(0xe9d6a4)), -8, 0.4, -6.5);
    const ct = new THREE.Group(); ct.position.set(-8, 0.8, -6.4); S.add(ct); const P = toon(0xf0b49c);
    add(ct, mesh(G.rbox(1.6, 0.2, 1.6, 0.04), P), 0, 0.1, 0);
    for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) add(ct, mesh(G.cyl(0.07, 0.08, 1.1, 10), P), x, 0.75, z);
    add(ct, mesh(G.rbox(1.7, 0.14, 1.7, 0.04), P), 0, 1.35, 0); add(ct, mesh(G.sphere(0.62, 20, 12, ), toon(0xfdf3e7)), 0, 1.42, 0, 0, 0, 0, [1, 0.85, 1]); add(ct, mesh(G.cone(0.08, 0.3, 10), toon(0xd9a845)), 0, 2.05, 0);
    // distant pink fort on the hills + kites in the sky
    this.seaMat = toon(0xf0d0a8, { key: 'sea' }) as THREE.MeshPhongMaterial;
    add(S, mesh(new THREE.PlaneGeometry(220, 120), this.seaMat, { cast: false }), 2, -1.2, -70, -Math.PI / 2);
    for (const [x, z, r] of [[-12, -34, 9], [6, -40, 12], [22, -36, 8]]) add(S, mesh(G.sphere(r, 20, 12), toon(0xe7c49a), { cast: false }), x, -2, z, 0, 0, 0, [1.6, 0.55, 1]);
    const fort = new THREE.Group(); fort.position.set(6, 3.6, -38); S.add(fort); const F = toon(0xe9a08a);
    add(fort, mesh(G.rbox(12, 1.6, 1.2, 0.1), F), 0, 0, 0); for (let i = 0; i < 12; i++) add(fort, mesh(G.rbox(0.5, 0.5, 1.2, 0.05), F), -5.6 + i * 1.02, 1.0, 0);
    for (const x of [-6, 0, 6]) { add(fort, mesh(G.cyl(1.0, 1.1, 3, 14), F), x, 0.6, 0.2); add(fort, mesh(G.sphere(0.9, 14, 8), toon(0xfdf3e7)), x, 2.3, 0.2, 0, 0, 0, [1, 0.8, 1]); }
    const kc = [[0xe8458a, 0xf3c34a], [0x5fb3a0, 0xf08a1c], [0x8a7fd9, 0xfffaf3], [0xf08a1c, 0x5fb3a0]];
    kc.forEach(([a, b], i) => { const k = new THREE.Group(); k.position.set(-6 + i * 5, 9 + (i % 2) * 2.5, -9 - i * 2); S.add(k); this.kites.push(k);
      add(k, mesh(G.rbox(0.9, 0.9, 0.03, 0.02), toon(a), { cast: false }), 0, 0, 0, 0, 0, Math.PI / 4); add(k, mesh(G.rbox(0.45, 0.45, 0.035, 0.01), toon(b), { cast: false }), 0, 0.2, 0.01, 0, 0, Math.PI / 4);
      add(k, mesh(G.cone(0.14, 0.3, 3), toon(b), { cast: false }), 0, -0.75, 0, Math.PI, 0, 0); k.userData.ph = i * 1.7; });
    for (let i = 0; i < 3; i++) add(S, mesh(G.sphere(1.5 + i * 0.3, 14, 10), toon(0xfffaf3), { cast: false }), -14 + i * 12, 15 + (i % 2) * 2, -48, 0, 0, 0, [2.2, 0.8, 1]);
    this.autos = makeRickshaws(S, this.glowMats);
  }

  staff() {
    const S = this.scene;
    this.panda.root.position.set(-2.2, .945, -2.597); S.add(this.panda.root);
    this.dot.root.position.set(3.3, 0.07, 1.8); this.dot.body.scale.setScalar(1); this.dot.root.scale.setScalar(1.35); S.add(this.dot.root);
    this.aura.root.position.set(-0.3, 0.07, 2.55); this.aura.root.scale.setScalar(1.3); this.aura.root.visible = false; S.add(this.aura.root);
    this.vibe.root.position.set(-.675, .902, -2.639); this.vibe.root.scale.setScalar(1.23); this.vibe.root.visible = false; S.add(this.vibe.root);
    const dh = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), new THREE.MeshBasicMaterial({ visible: false })); dh.userData.kind = 'dot'; this.dot.root.add(dh); dh.position.y = 0.15; this.hits.push(dh);
  }

  fx() {
    const S = this.scene;
    const petal = new THREE.Shape();
    petal.moveTo(0,-.042); petal.bezierCurveTo(-.065,.004,-.021,.063,0,.031);
    petal.bezierCurveTo(.021,.063,.065,.004,0,-.042);
    const pg = new THREE.ShapeGeometry(petal,5); this.petals = new THREE.InstancedMesh(pg, new THREE.MeshBasicMaterial({ color: this.IN ? 0xf7a23a : 0xffa9bc, depthWrite:false, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }), 160);
    this.petals.userData.p = Array.from({ length: 160 }, () => ({ x: Math.random() * 20 - 8, y: Math.random() * 6, z: Math.random() * 14 - 8, s: Math.random() * 6, v: 0.3 + Math.random() * 0.4 }));
    this.petals.frustumCulled = false; S.add(this.petals);
    // Foreground drops can still project over tables in a cutaway view.
    // Fade them where the camera ray intersects the indoor floor.
    const rainMaterial = new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,
      vertexShader:`
        varying float strength;
        void main() {
          vec4 world = modelMatrix * instanceMatrix * vec4(position,1.);
          vec3 ray = world.xyz - cameraPosition;
          strength = .5;
          if (ray.y < -.01) {
            vec2 floorPoint = abs(cameraPosition.xz - ray.xz * (cameraPosition.y / ray.y));
            strength *= smoothstep(-.05,.55,max(floorPoint.x-4.,floorPoint.y-3.));
          }
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,
      fragmentShader:`
        varying float strength;
        void main() { gl_FragColor = vec4(.61,.82,1.,strength); }`
    });
    this.rain = new THREE.InstancedMesh(new THREE.BoxGeometry(.009,.24,.009),rainMaterial,500);
    this.rain.userData.p = Array.from({ length: 500 }, () => {
      let x,z;
      do {
        x=Math.random()*24-10; z=Math.random()*18-10;
      } while (Math.abs(x)<4.35 && Math.abs(z)<3.43);
      return {x,y:Math.random()*10,z};
    });
    this.rain.frustumCulled=false;
    this.wetStreet.add(this.rain);
    const wet = new THREE.MeshPhongMaterial({color:0x89bbda,shininess:64,specular:0xffffff,transparent:true,opacity:.49,depthWrite:false});
    for(const [x,z,r] of this.puddles) {
      const path = new THREE.Shape();
      for(let i=0;i<=48;i++) {
        const a=i*Math.PI/24, edge=r*(1+.16*Math.cos(3*a)+.07*Math.sin(5*a));
        path.lineTo(Math.cos(a)*edge,Math.sin(a)*edge*.45);
      }
      add(this.wetStreet,mesh(new THREE.ShapeGeometry(path),wet,{cast:false}),x,.064,z,-Math.PI/2);
    }
    const ripple = new THREE.RingGeometry(.925,1,32).rotateX(-Math.PI/2);
    this.ripples = new THREE.InstancedMesh(ripple,basic(0xe4f6ff,{transparent:true,opacity:.46}),this.puddles.length*3);
    this.ripples.frustumCulled=false;
    this.wetStreet.add(this.ripples);
    this.wetStreet.visible=false;
    S.add(this.wetStreet);
    // evening lamps (point lights over tables)
    for (const [x, z] of [[1.5, 0.4], [-2.2, -1.6]]) { const l = new THREE.PointLight(0xffc48a, 0, 6, 1.5); l.position.set(x, 2.1, z); S.add(l); this.lamps.push(l); }
  }

  rebuildGrid() {
    for (const [gr, inf] of [[this.grid, 0.3], [this.custGrid, 0.18]] as const) {
      gr.clear();
      gr.blockRect(-4.2, -3.2, 4.2, -2.85, inf); gr.blockRect(-4.2, -3.2, -3.85, 3.2, inf); gr.blockRect(-4.2, 2.9, 4.2, 3.2, inf);
      gr.blockRect(3.95, -3.2, 4.2, 0.15, inf); gr.blockRect(3.95, 1.45, 4.2, 3.2, inf);
      gr.blockRect(-4.2, -3.2, -0.42, -1.9, inf);
      gr.blockCircle(-3.5, -1.0, 0.26 + inf); // pouf
      if (this.decor.plants?.visible) for (const [x, z] of [[3.6, -2.6], [-3.6, 2.65], [1.5, 2.7]]) gr.blockCircle(x, z, 0.2 + inf);
      if (this.decor.record?.visible) gr.blockRect(3.25, -2.9, 3.85, -2.4, inf);
      for (const t of this.tables) {
        if (!t.enabled) continue;
        if (t.window) { gr.blockRect(-3.9, -0.7, -3.1, 1.3, inf); gr.blockRect(-3.1, 0.0, -2.55, 0.6, inf); continue; }
        gr.blockCircle(t.x, t.z, 0.38 + inf); for (const s of t.seats) gr.blockRect(s.x - 0.2, s.z - 0.2, s.x + 0.2, s.z + 0.2, inf);
      }
    }
  }

  setTablesEnabled(n4: boolean, win: boolean) {
    this.tables[3].enabled = n4; this.tables[3].group.visible = n4; this.tables[3].hit.visible = n4;
    this.tables[4].enabled = win; this.tables[4].group.visible = win;
    this.rebuildGrid();
  }
  setDecor(owned: string[], cushions: boolean) {
    for (const k in this.decor) this.decor[k].visible = owned.includes(k);
    for (const t of this.tables) t.group.traverse(o => { if (o.userData.cushion) o.visible = cushions; });
    this.rebuildGrid();
  }
  setWeather(w: 'none' | 'rain' | 'petals') { this.weather = w; this.wetStreet.visible = w === 'rain'; this.petals.visible = w !== 'rain'; }

  /** t: 0 (open, morning) .. 1 (closing, dusk) */
  setTime(t: number) {
    const keys = [
      { t: 0, top: 0xa9d6f7, bot: 0xfde7dc, sun: 0xfff1dc, si: 2.0, hi: 1.25, sea: 0x9fd6e8 },
      { t: 0.45, top: 0x8ccbf3, bot: 0xeaf4fb, sun: 0xffffff, si: 2.3, hi: 1.3, sea: 0x8fcde0 },
      { t: 0.75, top: 0xf7b9c4, bot: 0xffe1b8, sun: 0xffc9a0, si: 1.8, hi: 1.1, sea: 0xe9b6c4 },
      { t: 1, top: 0x6f7fc4, bot: 0xd9a6c8, sun: 0xb9a8ff, si: 0.9, hi: 0.8, sea: 0x8f8fc8 },
    ];
    let a = keys[0], b = keys[1]; for (let i = 0; i < keys.length - 1; i++) if (t >= keys[i].t && t <= keys[i + 1].t) { a = keys[i]; b = keys[i + 1]; }
    const u = (t - a.t) / (b.t - a.t || 1); const L = (x: number, y: number) => new THREE.Color(x).lerp(new THREE.Color(y), u);
    const rainy = this.weather === 'rain';
    const top = L(a.top, b.top), bot = L(a.bot, b.bot); if (rainy) { top.lerp(new THREE.Color(0xa7b3c4), 0.6); bot.lerp(new THREE.Color(0xd4d9e2), 0.6); }
    this.skyMat.uniforms.top.value.copy(top); this.skyMat.uniforms.bot.value.copy(bot); (this.scene.fog as THREE.Fog).color.copy(bot);
    this.sun.color.copy(L(a.sun, b.sun)); this.sun.intensity = (a.si + (b.si - a.si) * u) * (rainy ? 0.55 : 1); this.hemi.intensity = 1.16 * (a.hi + (b.hi - a.hi) * u);
    if (!this.IN) this.seaMat.color.copy(L(a.sea, b.sea));
    const ang = -0.79 + t * 2.05; this.sun.position.set(Math.sin(ang) * 14, 12 - t * 5, 9 + Math.cos(ang) * 2);
    const night = THREE.MathUtils.smoothstep(t, 0.7, 0.95) + (rainy ? 0.35 : 0);
    for (const m of this.glowMats) m.emissiveIntensity = 0.15 + Math.min(1, night) * 1.1;
    for (const m of this.diyaMats) m.emissiveIntensity = 0.35 + Math.min(1, night) * 1.6;
    for (const l of this.lamps) l.intensity = 0.72 + Math.min(1, night) * 5.5 * (this.decor.lanterns?.visible ? 1.4 : 1);
  }

  update(dt: number, time: number) {
    // train loop
    if (this.IN) {
      for (const drive of this.autos) drive(dt, time);
      this.kites.forEach(k => { k.position.y += Math.sin(time * 0.9 + k.userData.ph) * dt * 0.5; k.rotation.z = Math.sin(time * 1.3 + k.userData.ph) * 0.25; k.position.x += Math.sin(time * 0.3 + k.userData.ph) * dt * 0.4; });
      this.diyaMats.forEach((m, i) => m.emissiveIntensity *= 0.92 + 0.08 * Math.sin(time * 13 + i * 2.1));
    } else { this.trainT += dt * 6; if (this.trainT > 30) this.trainT = -60; this.train.position.x = this.trainT; }
    // petals
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    const P = this.petals.userData.p; const many = this.weather === 'petals';
    this.petals.count = many ? 160 : 82;
    for (let i = 0; i < this.petals.count; i++) {
      const o = P[i]; o.y -= dt * o.v * 0.5; o.x += dt * (0.25 + Math.sin(time + o.s) * 0.2); o.z += dt * 0.08;
      if (o.y < 0) { o.y = 5 + Math.random() * 2; o.x = Math.random() * 20 - 8; o.z = Math.random() * 14 - 8; }
      e.set(time * 1.3 + o.s, time * 0.9 + o.s * 2, o.s); q.setFromEuler(e); p.set(o.x, o.y, o.z);
      M.compose(p, q, s); this.petals.setMatrixAt(i, M);
    }
    this.petals.instanceMatrix.needsUpdate = true;
    if (this.wetStreet.visible) { const R = this.rain.userData.p; q.identity(); s.setScalar(1);
      for (let i = 0; i < R.length; i++) { const o = R[i]; o.y -= dt * 9; if (o.y < 0) o.y += 10; p.set(o.x, o.y, o.z); M.compose(p, q, s); this.rain.setMatrixAt(i, M); }
      this.rain.instanceMatrix.needsUpdate = true;
      for (let i=0;i<this.ripples.count;i++) {
        const [x,z,r] = this.puddles[Math.floor(i/3)];
        const age = (time*1.22+i*.369)%1, a = i*2.4+Math.floor(time*1.22+i*.369);
        const radius = age<.82 ? r*.25*age : 0;
        M.makeScale(radius,1,radius).setPosition(x+r*.5*Math.sin(a),.071,z+r*.19*Math.cos(a));
        this.ripples.setMatrixAt(i,M);
      }
      this.ripples.instanceMatrix.needsUpdate = true;
    }
    this.scene.traverseVisible(o => {
      if (o.userData.spin) o.rotation.y += dt * 3;
      if (o.userData.steam !== undefined) {
        const age = (time*.82+o.userData.steam)%1;
        o.position.y=.076+age*.068;
        o.position.x=.014*Math.sin(age*5+o.userData.steam*12);
        o.scale.setScalar(.058*Math.sin(age*Math.PI));
      }
    });
    this.seaMat.emissive?.setScalar(0);
  }

  drawMona(lines: { icon: string; label: string; ready: boolean }[], eyes = 'open') {
    const c = this.mona.c;
    c.fillStyle='#24433e'; c.fillRect(0,0,512,256);
    c.fillStyle='#ffe298'; c.font='bold 31px Nunito,sans-serif';
    c.textAlign='left'; c.textBaseline='middle';
    c.fillText(this.IN?'ORDERS   ऑर्डर':'ORDERS   ちゅうもん',19,32);
    c.strokeStyle='#83b7a4'; c.lineWidth=2;
    c.beginPath();c.moveTo(18,57);c.lineTo(494,57);c.stroke();
    c.fillStyle=c.strokeStyle='#aee9ca'; c.lineCap='round';c.lineWidth=5;
    for(const x of [426,470]){
      c.beginPath();
      if (eyes==='happy'||!lines.length) { c.arc(x,33,9,Math.PI,2*Math.PI); c.stroke(); }
      else { c.ellipse(x,27,6,10,0,0,7); c.fill(); }
    }
    c.beginPath(); c.arc(448,33,7,0,Math.PI);c.stroke();
    if(!lines.length) {
      c.textAlign='center';c.fillStyle='#fff6dc';c.font='bold 49px Nunito,sans-serif';
      c.fillText("Panda’s Kitchen",256,132);
      c.fillStyle='#ffbf9a';c.font='bold 28px Nunito,sans-serif'; c.fillText('•   Ready for orders   •',256,194);
    } else {
      c.font='bold 28px Nunito,sans-serif';
      lines.slice(0,5).forEach((l,i)=>{
        c.fillStyle=l.ready?'#bcf89f':'#fff8e0';
        c.fillText((l.ready?'✓  ':'•  ')+l.label,19,81+i*37,475);
      });
    }
    this.mona.tex.needsUpdate=true;
  }
}
