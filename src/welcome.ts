import * as THREE from 'three';
import { add, G, mesh, toon, PAL, canvasTex } from './toon';
import { Garden, linen, oak, shadow } from './materials';
import type { Game } from './game';

// A removable counter for the opening shot. Everything behind it belongs
// to the playable room, including the train and the view through the windows.
export function welcome(game: Game) {
  const { world, cubby } = game;
  const india = world.IN;
  const props = new THREE.Group();
  props.position.set(1.53,.524,.5);
  world.scene.add(props);
  for (const t of world.tables.slice(2)) t.group.visible=false;
  game.pos.set(props.position.x,props.position.z);
  game.yaw = -.13;
  cubby.setStyle(game.save.style.length ? game.save.style : ['beret']);
  add(props,mesh(G.rbox(5,.096,1.28,.028),oak()),-.68,-.048,.932);
  const cloth = linen(india); cloth.map!.wrapS=THREE.RepeatWrapping; cloth.map!.repeat.x=2;
  const mat=add(props,new THREE.Mesh(new THREE.PlaneGeometry(1.34,.61),cloth),-.036,.002,.637,-Math.PI/2,0,-.042);
  mat.receiveShadow=true;
  const china = new THREE.MeshPhongMaterial({color:0xfff8e0,specular:0x767071,shininess:65});
  const caramel = toon(0x914831), cream = toon(0xfff5df), berry = toon(0xed3746);
  const plate=(x:number,z:number,r:number)=>{
    shadow(props,x,.004,z,r*2.95,r*2.95);
    add(props,mesh(G.lathe([[0,.006],[r*.82,.006],[r,.024],[r,.033],[r*.86,.023],[0,.022]],48),china),x,0,z);
    add(props,mesh(G.torus(r*.951,.003,6,48),toon(0xecaf54)),x,.031,z,Math.PI/2);
    return add(props,new THREE.Group(),x,.023,z);
  };
  const cake=plate(-.328,.578,.227);
  if(india) {
    add(cake,mesh(G.cyl(.163,.14,.064,32),caramel),0,.033,0);
    const syrup = new THREE.MeshPhongMaterial({color:0xa63d15,specular:0x895b3b,shininess:24});
    add(cake,mesh(G.torus(.163,.009,8,32),toon(0xfec462)),0,.065,0,Math.PI/2);
    for(let i=0;i<4;i++) {
      const a=i*2.1;
      const sweet = add(cake,mesh(G.sphere(.075),syrup),i===3?0:Math.cos(a)*.082,i===3?.176:.074,i===3?0:Math.sin(a)*.082);
      for(let j=0;j<5;j++) add(sweet,mesh(G.sphere(.007,8,6),toon(j%2?0xc5bb52:0xffedb9)),Math.sin(j*4)*.027,.065,Math.cos(j*4)*.03,.3,j,.33,[.66,.54,2.2]);
    }
  } else {
    // A strawberry cream gâteau, with a piped border and seeded berries.
    for(let i=0;i<5;i++) add(cake,mesh(G.cyl(.153,.153,.034,48),i%2 ? i===3?toon(0xffadab):cream : toon(0xf4bb70)),0,.017+i*.034,0);
    add(cake,mesh(G.cyl(.157,.157,.031,48),cream),0,.182,0);
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6;
      add(cake,mesh(G.sphere(.037,16,12),cream),Math.cos(a)*.118,.203,Math.sin(a)*.118,0,a,.23,[1,1.16,1]);
    }
    for(let i=0;i<3;i++) {
      const a=i*2.094;
      const fruit=add(cake,mesh(G.sphere(.048,24,18),berry),Math.cos(a)*.06,.243,Math.sin(a)*.06,-.15,a,-.32,[1,1.35,1]);
      for(let j=0;j<5;j++) add(fruit,mesh(G.sphere(.014,12,8),toon(j%2?0x6baf4a:0x86bd58)),Math.sin(j*1.257)*.014,.048,Math.cos(j*1.257)*.014,-.11,j*1.257,0,[.72,.32,1.72]);
      for(let j=0;j<9;j++){
        const y=(j%3-1)*.47, b=j*2.4;
        const r=.048*Math.sqrt(1-y*y);
        add(fruit,mesh(G.sphere(.0027,7,5),toon(0xffcf85),{cast:false}),Math.sin(b)*r,y*.048,Math.cos(b)*r);
      }
    }
  }
  const cup = plate(.178,.52,.187);
  const glaze = new THREE.MeshPhongMaterial({color:india?0xe78b57:0x80cdb2,specular:0x765844,shininess:51});
  add(cup,mesh(G.lathe([[0,0],[.079,0],[.089,.006],[.091,.023],[.11,.036],[.123,.068],[.128,.173],[.126,.182],[.118,.182],[.116,.12],[0,.12]],48),glaze));
  add(cup,mesh(G.torus(.063,.016,12,40),glaze),.13,.096,0);
  add(cup,mesh(G.torus(.122,.006,10,48),china),0,.18,0,Math.PI/2);
  const tea = canvasTex(256,256,c=>{
    c.fillStyle=india?'#c37937':'#80a348'; c.fillRect(0,0,256,256);
    c.lineWidth=8; c.strokeStyle='#fff1ba'; c.beginPath(); c.arc(128,128,116,0,7); c.stroke();
    c.fillStyle='#ffffdd'; c.beginPath(); c.moveTo(128,205); c.bezierCurveTo(-60,60,112,36,128,91); c.bezierCurveTo(150,36,316,60,128,205); c.fill();
  });
  add(cup,mesh(new THREE.CircleGeometry(.118,48),new THREE.MeshPhongMaterial({map:tea})),0,.168,0,-Math.PI/2);
  for(const s of [-1,1]) {
    add(cup,mesh(G.sphere(.01,12,10),toon(0x4f2c28)),s*.044,.103,.119,0,0,0,[1,1.35,.7]);
    add(cup,mesh(G.sphere(.011,12,10),toon(0xff9494)),s*.064,.083,.109,0,s*.5,0,[1.4,.65,.6]);
  }
  add(cup,mesh(G.torus(.014,.0036,6,16,Math.PI),toon(0x532c21)),0,.094,.128,0,0,Math.PI);
  const steam=Array.from({length:3},(_,i)=>{
    const path=Array.from({length:10},(_,j)=>new THREE.Vector3(.009*Math.sin(j*.87+i),j*.016,0));
    const tube=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path),20,.004,6);
    return add(cup,new THREE.Mesh(tube,new THREE.MeshBasicMaterial({color:0xfff7db,transparent:true,depthWrite:false})),(i-1)*.047,.207,0) as THREE.Mesh<THREE.TubeGeometry,THREE.MeshBasicMaterial>;
  });
  const flora = new Garden(props,india);
  flora.planter(.625,.002,.479,.145);
  flora.planter(-1.54,.002,.5,.182,1);
  flora.finish();
  const petals = new Garden(props,india);
  for(let i=0;i<22;i++) petals.oval(-1.44+i*.104,.012,.82+Math.sin(i*37)*.118,.026,.005,.014,india?0xffb336:0xff8fa9,0,i);
  petals.finish();
  const key = new THREE.DirectionalLight(0xffefdc,.96);
  key.position.set(-3,2,5); props.add(key);
  return {
    update(time:number) {
      const c = cubby;
      c.headPivot.rotation.x=-.13+Math.sin(time*2)*.023;
      c.headPivot.rotation.z=.087+Math.sin(time*1.75)*.042;
      c.setArm(1,2.82,.24,0,.424+Math.sin(time*5)*.145);
      c.setArm(0,.74,1.06,0,.25);
      if (Math.sin(time*.95)<.28 && c.face.mode!=='happy') c.face.draw('happy');
      steam.forEach((w,i)=>{
        const phase = (time*.54+i/3)%1;
        w.position.y=.18+phase*.128; w.rotation.z=.13*Math.sin(time*2+i);
        w.material.opacity=.42*Math.sin(Math.PI*phase);
      });
    },
    close() {
      world.scene.remove(props);
      for (const t of world.tables.slice(2)) t.group.visible=t.enabled;
      cubby.setStyle(game.save.style);
      const materials = new Set<THREE.Material>([china, glaze, ...steam.map(w=>w.material)]);
      props.traverse(o=>{if(o instanceof THREE.Mesh) {
        o.geometry.dispose();
        if (o instanceof THREE.InstancedMesh) o.dispose();
        if (o.material.map && !o.material.transparent) materials.add(o.material);
      }});
      materials.forEach(m=>{(m as THREE.MeshPhongMaterial).map?.dispose();m.dispose();});
    },
  };
}
