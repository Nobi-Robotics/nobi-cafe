import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { add, canvasTex, G, mesh, PAL, toon } from './toon';
import { Garden, linen, oak, randomStream, shadow } from './materials';

const tau = Math.PI*2;

export function dressRoom(scene: THREE.Scene, india: boolean, entry: THREE.Group) {
  const frame = new THREE.Group();
  scene.add(frame);
  const timber = toon(india ? 0xae5640 : 0x995637), gold = toon(0xf5b754);
  const paint = toon(india ? 0x298784 : 0x77aa95);
  const accent = toon(india ? 0xe87043 : 0xee828c);
  const ivory = toon(0xffefd1);
  const leaf = new Garden(frame,india);
  const planks = oak();
  const box = (parent:THREE.Object3D, mat:THREE.Material, x:number,y:number,z:number,w:number,h:number,d:number,r=.018) =>
    add(parent,mesh(G.rbox(w,h,d,r,1),mat),x,y,z);

  // Both wall assemblies use their own local X as the width of the room.
  function wall(x:number,z:number,angle:number,width:number,centers:number[]) {
    const g = add(frame,new THREE.Group(),x,0,z,0,angle);
    const garden = new Garden(g,india);
    box(g,paint,0,.49,.092,width,.86,.055);
    box(g,timber,0,.16,.13,width,.18,.10);
    box(g,planks,0,.94,.135,width,.085,.17);
    box(g,timber,0,2.67,.10,width,.14,.12);
    for (let i=0;i<=Math.round(width/.25);i++)
      box(g,paint,-width/2+i*.25,.54,.125,.023,.68,.025);
    for (const t of [-1,1]) box(g,timber,t*(width/2-.05),1.38,.12,.145,2.68,.16);
    for(const center of centers) {
      const w = angle ? 2.4 : 2.2;
      for (const t of [-1,1]) {
        box(g,timber,center+t*w/2,1.52,.085,.11,1.17,.12);
        box(g,timber,center+t*w/4,1.52,.075,.038,1.08,.06);
      }
      box(g,timber,center,1.72,.085,w,.045,.07);
      box(g,timber,center,1.52,.088,.052,1.06,.068);
      box(g,planks,center,.966,.15,w+.22,.085,.32);
      box(g,timber,center,2.08,.1,w+.22,.08,.18);
      if (center >= 0 || angle) {
        for (let j=0;j<3;j++) garden.planter(center-w*.4+j*.26,1.01,.18,.09+j%2*.02,j);
        garden.planter(center+w*.4,1.01,.18,.135,1);
        // Sloping striped sunshade and a soft scalloped hem.
        const count=11, step=(w+.22)/count;
        for(let j=0;j<count;j++) {
          const a=center+(j-count/2+.5)*step, fabric=j%2 ? ivory : accent;
          const stripe=box(g,fabric,a,2.24,.22,step+.002,.048,.4);
          stripe.rotation.x=.46;
          box(g,fabric,a,2.09,.394,step,.126,.05);
          add(g,mesh(G.cyl(step*.5,step*.5,.05,18),fabric),a,2.04,.394,Math.PI/2);
        }
        // Mini pendant light with brass socket and opal bulb.
        const xx=center+.42;
        add(g,mesh(G.cyl(.011,.011,.71,8),timber),xx,2.4,.52);
        box(g,timber,xx,2.675,.34,.06,.06,.52);
        add(g,mesh(G.cyl(.064,.067,.13,14),gold),xx,2.09,.52);
        add(g,mesh(G.cyl(.08,.206,.13,24),paint),xx,1.99,.52);
        add(g,mesh(G.torus(.201,.012,6,28),gold),xx,1.926,.52,Math.PI/2);
        add(g,mesh(G.sphere(.089,16,12),toon(0xfff1bd,{emissive:0xffc969,ei:1.2}),{cast:false}),xx,1.91,.52);
      }
    }
    garden.finish();
  }
  wall(0,-3.02,0,8.16,[-1.9,1.65]);
  wall(-4.02,0,Math.PI/2,6.16,[-.3]);

  const side = add(frame, new THREE.Group(),-4.02,0,0,0,Math.PI/2);
  // Framed print, dial and brass hands on the two solid wall panels.
  const print=canvasTex(384,464,c=>{
    c.fillStyle=india?'#ffe2af':'#ffe1d7'; c.fillRect(0,0,384,464);
    c.fillStyle='#f18372'; c.beginPath(); c.arc(268,127,76,0,tau); c.fill();
    for(let j=0;j<3;j++) {
      c.fillStyle=['#649f97','#8ac4b1','#498380'][j];
      c.beginPath(); c.moveTo(-30,430); c.lineTo(-30,250+j*50);
      c.quadraticCurveTo(120,74+j*100,400,320-j%2*125); c.lineTo(400,430); c.fill();
    }
    c.fillStyle='#fff3d7'; c.fillRect(0,370,384,94);
    c.textAlign='center'; c.font='bold 40px sans-serif'; c.fillStyle='#884a35';
    c.fillText(india?'GULABI GALI':'HOSHIZORA',192,433);
  });
  box(frame,timber,3.48,1.71,-2.883,.77,.95,.10);
  add(frame,new THREE.Mesh(new THREE.PlaneGeometry(.67,.83),new THREE.MeshBasicMaterial({map:print})),3.48,1.71,-2.827);
  const clock=add(side,new THREE.Group(),-2.25,2,.155);
  add(clock,mesh(G.cyl(.33,.33,.12,36),timber),0,0,0,Math.PI/2);
  add(clock,mesh(G.cyl(.28,.28,.024,36),ivory),0,0,.06,Math.PI/2);
  for(let j=0;j<12;j++) add(clock,mesh(G.sphere(.015,8,6),timber),Math.sin(j*tau/12)*.23,Math.cos(j*tau/12)*.23,.074);
  for (const [a,r] of [[1,.09],[-1.05,.065]]) box(clock,timber,Math.sin(a)*r,Math.cos(a)*r,.088,.023,r*2,.025).rotation.z=-a;

  // Entrance, wraparound trim and street-facing flower boxes.
  box(frame,timber,0,.086,3.13,8.2,.13,.14);
  box(frame,paint,0,.215,3.135,8.2,.15,.05);
  box(frame,planks,0,.349,3.075,8.26,.068,.228);
  for (const z of [.15,1.45]) {
    box(frame,timber,4.05,.224,z,.22,.32,.22);
    box(frame,gold,4.05,.388,z,.226,.04,.226);
    box(entry,gold,4.05,1.967,z,.181,.063,.181);
  }
  box(entry,accent,4.05,2.22,.8,.41,.11,1.88,.044);
  for(const x of [-2.96,-1.0,.97,2.94]) {
    box(frame,paint,x,.19,3.28,1.8,.265,.27,.032);
    box(frame,planks,x,.307,3.28,1.88,.063,.32);
    for(let i=0;i<8;i++) {
      const a=x-.784+i*.222;
      leaf.foliage(a,.335,3.28,.174,i);
      leaf.flower(a,.483+.043*Math.cos(i*4+x),3.31,.084,i);
    }
  }
  for (let i=0;i<8;i++) {
    const z=-2.73+i*.363;
    leaf.foliage(4.24,.21,z,.26,i);
    leaf.flower(4.29,.44+.065*Math.sin(i),z,.128,i);
  }
  leaf.planter(4.33,.05,1.68,.21);
  leaf.planter(4.34,.05,-.1,.17,1);
  leaf.finish();
  batchTrim(frame);
}

export function dressTable(parent:THREE.Group,india:boolean) {
  shadow(parent,0,.084,0,2.65,1.47);
  for(const x of [-.62,0,.62]) shadow(parent,x,.085,0,.86,.79);
  const runner = new THREE.Mesh(new THREE.PlaneGeometry(.32,.66),linen(india));
  runner.receiveShadow=true; add(parent,runner,0,.71,0,-Math.PI/2);
  const pos = add(parent,new THREE.Group(),0,.711,-.226);
  const vase = toon(india ? 0xe8ae50 : 0x6db9aa);
  add(pos,mesh(G.lathe([[0,0],[.05,0],[.065,.045],[.06,.08],[.036,.105],[.037,.14],[.025,.14]],18),vase));
  add(pos,mesh(G.cyl(.043,.043,.015,16),toon(0xffdfa0)),0,.14,0);
  const flowers = new Garden(parent,india);
  for(const i of [-1,0,1]) {
    add(pos,mesh(G.cyl(.005,.005,.13,6),toon(0x629d53)),.026*i,.19,0,0,0,-i*.42);
    flowers.flower(.059*i,.937+.044*(1-Math.abs(i)),-.22,.058,i+1);
  }
  flowers.finish();
}

// Trees, garden beds and dropped petals around the cutaway.
export function landscape(scene: THREE.Scene,india:boolean) {
  const random = randomStream(846);
  const garden = new Garden(scene,india);
  for(const [x,z,s] of [[-6.33,.23,1.03],[-5.3,-3.98,1.19],[4.16,-5.04,.92],[-1.2,-4.88,.8]]) {
    const tree=add(scene,new THREE.Group(),x,0,z,0,0,0,s);
    add(tree,mesh(G.cyl(.097,.22,2.9,10),toon(0x986548)),0,1.34,0,0,0,.09);
    shadow(scene,x,.01,z,3.5,2.6);
    for(let i=0;i<42;i++) {
      const a=i*2.4,d=Math.sqrt(random())*1.29;
      const r=.39+random()*.38;
      const cx=x+Math.sin(a)*d*s,cy=(3.24-d*.62+random()*.58)*s,cz=z+Math.cos(a)*d*s;
      const colors=india?[0x539760,0x99bd50,0x82b860,0xbbcd62]:[0xf28faa,0xffb9c9,0xffdae2,0xffa0b6];
      garden.oval(cx,cy,cz,r*s,.84*r*s,r*s,colors[i%4]);
      if (i%2) garden.flower(cx+.32*s,cy+.34*s,cz+.21*s,.126*s,i);
    }
  }
  for(let i=0;i<48;i++) {
    const x=-7+i*.26,z=-3.52-random()*.52;
    garden.foliage(x,.22,z,.41,i);
    garden.flower(x,.59+random()*.21,z,.115,i);
  }
  for(let i=0;i<240;i++) {
    const x=random()*14-7, z=random()*9-5;
    if (x>-4.13 && x<4.13 && z<3.22 && z>-3.18) continue;
    garden.oval(x,.067,z,.023,.008,.052,india?0xffb132:i%2?0xffebdf:0xff91ae,0,random()*tau);
  }
  garden.finish();
}

// The window frames, slats and scallops are static. Collapse hundreds of small
// meshes into a single draw per finish. Exclude transparent decals and plants.
export function batchTrim(frame: THREE.Group) {
  const batches = new Map<THREE.Material, THREE.Mesh[]>();
  frame.updateMatrixWorld(true);
  frame.traverse(o => {
    if (!(o instanceof THREE.Mesh) || o instanceof THREE.InstancedMesh ||
        !o.castShadow || !o.receiveShadow || o.material.transparent) return;
    const list = batches.get(o.material) ?? [];
    list.push(o);
    batches.set(o.material,list);
  });
  for (const [finish,parts] of batches) {
    if (parts.length < 3) continue;
    const geometries = parts.map(part=>{
      const g = part.geometry.index ? part.geometry.toNonIndexed() : part.geometry;
      return g.applyMatrix4(part.matrixWorld);
    });
    const merged = mergeGeometries(geometries);
    frame.add(mesh(merged,finish));
    for (const part of parts) part.removeFromParent();
  }
}
