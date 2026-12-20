import * as THREE from 'three';
import { add, G, mesh, toon } from './toon';
import { batchTrim } from './interior';
import { shadow } from './materials';

const pi = Math.PI;
const rubber = toon(0x2c2930), frame = toon(0x393039), seat = toon(0x763f34);
const green = toon(0x188957), deepGreen = toon(0x12604a), yellow = toon(0xffbf32);
const ochre = toon(0xe5881b), ivory = toon(0xffedbe);
const metal = new THREE.MeshPhongMaterial({ color:0xc3d2d0, specular:0x8e9290, shininess:48 });
const glass = new THREE.MeshPhongMaterial({ color:0x466675, specular:0x789aa6, shininess:32 });
const tireRadius = .168;

function block(g: THREE.Object3D, m: THREE.Material, x:number,y:number,z:number, w:number,h:number,d:number, r=.018) {
  return add(g,mesh(G.rbox(w,h,d,r,1),m),x,y,z);
}

function rod(g: THREE.Object3D, m: THREE.Material, radius:number, a:THREE.Vector3, b:THREE.Vector3) {
  const part = mesh(G.cyl(radius,radius,a.distanceTo(b),10),m);
  part.position.lerpVectors(a,b,.5);
  part.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());
  g.add(part);
}

// Join rounded horizontal sections. Local +Z is the direction of travel.
// Each section specifies height, half width, rear edge and front edge.
function shell(g:THREE.Group, finish:THREE.Material, rows:[number,number,number,number][]) {
  const vertices:number[] = [], uv:number[] = [], indices:number[] = [];
  const n = 40;
  const curve = (v:number) => Math.sign(v)*Math.sqrt(Math.abs(v));
  rows.forEach(([y,w,rear,front],j) => {
    for (let i=0;i<n;i++) {
      const theta = i*2*pi/n;
      vertices.push(w*curve(Math.sin(theta)),y,(front+rear+(front-rear)*curve(Math.cos(theta)))*.5);
      uv.push(i/n,j/(rows.length-1));
      if (j) {
        const a = (j-1)*n+i, b = (j-1)*n+(i+1)%n;
        indices.push(a,b,a+n, b,b+n,a+n);
      }
    }
  });
  const top = (rows.length-1)*n;
  for (let i=1;i<n-1;i++) indices.push(0,i+1,i, top,top+i,top+i+1);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  g.add(mesh(geo,finish));
}

function makeWheel() {
  const g = new THREE.Group();
  add(g,mesh(G.torus(tireRadius-.045,.045,10,28),rubber),0,0,0,0,pi/2);
  add(g,mesh(G.cyl(.114,.114,.078,24),rubber),0,0,0,0,0,pi/2);
  add(g,mesh(G.cyl(.087,.087,.086,24),metal),0,0,0,0,0,pi/2);
  for (const s of [-1,1]) {
    add(g,mesh(G.sphere(.041,12,8),ochre),s*.044,0,0,0,0,0,[.48,1,1]);
    for(let k=0;k<5;k++) {
      const a = k*2*pi/5;
      add(g,mesh(G.sphere(.012,8,6),frame),s*.043,.061*Math.cos(a),.061*Math.sin(a));
    }
  }
  batchTrim(g);
  return g;
}

function driver(g: THREE.Group) {
  // A little dog in a khaki uniform, facing the handlebars.
  const fur = toon(0xe7a765), shirt = toon(0xe4bf8a);
  const v = THREE.Vector3;
  add(g,mesh(G.sphere(.143,16,12),shirt),0,.612,.18,0,0,0,[1,1.31,.9]);
  add(g,mesh(G.sphere(.16,20,14),fur),0,.865,.212,0,0,0,[1.05,.94,.97]);
  add(g,mesh(G.sphere(.075,14,10),ivory),0,.826,.34,0,0,0,[1.16,.72,.71]);
  add(g,mesh(G.sphere(.027,12,8),frame),0,.847,.391);
  rod(g,frame,.017,new v(-.215,.654,.413),new v(.215,.654,.413));
  rod(g,metal,.024,new v(0,.654,.413),new v(0,.432,.522));
  for(const s of [-1,1]) {
    add(g,mesh(G.sphere(.064,14,10),seat),s*.146,.874,.186,0,0,s*.28,[.75,1.38,1.02]);
    add(g,mesh(G.sphere(.018,10,8),frame),s*.094,.888,.335);
    rod(g,shirt,.044,new v(s*.11,.65,.181),new v(s*.166,.66,.402));
    add(g,mesh(G.sphere(.047,12,8),fur),s*.166,.66,.408);
  }
}

function coachwork(lamp: THREE.Material) {
  const g = new THREE.Group();
  const v = THREE.Vector3;
  // Low step between the rear engine cover and the rounded front apron.
  block(g,deepGreen,0,.252,-.137,.63,.114,1.36,.046);
  block(g,frame,0,.323,-.136,.78,.045,1.39);
  block(g,green,0,.478,-.583,.836,.324,.558,.074);
  block(g,green,0,.371,.002,.796,.147,.17,.05);
  block(g,seat,0,.488,.096,.42,.09,.247,.04);
  block(g,seat,0,.546,-.506,.746,.118,.361,.053);
  block(g,seat,0,.716,-.706,.743,.331,.123,.052).rotation.x=-.105;
  driver(g);

  shell(g,green,[
    [.252,.256,.384,.558],[.299,.323,.367,.61],[.438,.384,.394,.755],
    [.555,.392,.428,.776],[.675,.382,.451,.721],[.716,.361,.476,.685]
  ]);
  shell(g,yellow,[
    [.665,.382,.45,.729],[.707,.387,.447,.72],[.75,.369,.46,.693]
  ]);
  // The glass, its black rubber seal and the wiper all follow the same rake.
  const screen = add(g,new THREE.Group(),0,.918,.576,-.363);
  block(screen,yellow,0,0,0,.73,.474,.125,.062);
  block(screen,frame,0,0,.056,.667,.39,.066,.033);
  block(screen,glass,0,0,.087,.617,.343,.034,.017);
  const glint = toon(0x91b9c6);
  for(const x of [-.224,-.157]) block(screen,glint,x,.054,.106,x < -.2 ? .036 : .014,.177,.006).rotation.z=-.49;
  block(screen,frame,.074,-.091,.111,.332,.017,.016).rotation.z=.26;
  add(g,mesh(G.cyl(.112,.101,.071,24),frame),0,.546,.778,pi/2);
  add(g,mesh(G.torus(.092,.015,8,24),metal),0,.546,.813);
  add(g,mesh(G.sphere(.088,20,12),lamp),0,.546,.817,0,0,0,[1,1,.44]);

  // Fabric rear quarters, rear window, engine vents and registration plate.
  block(g,yellow,0,.865,-.801,.83,.557,.145,.07);
  block(g,frame,0,.897,-.874,.572,.288,.048,.022);
  block(g,glass,0,.898,-.9,.516,.237,.02);
  for (const y of [.479,.526,.573]) block(g,deepGreen,0,y,-.865,.4,.022,.016);
  block(g,yellow,0,.399,-.866,.242,.096,.023);
  block(g,metal,0,.296,-.854,.794,.046,.083);
  for(const s of [-1,1]) {
    block(g,green,s*.373,.279,-.003,.104,.088,.675,.032);
    block(g,metal,s*.415,.295,-.002,.026,.027,.65);
    block(g,green,s*.404,.478,-.575,.039,.232,.472);
    block(g,ivory,s*.425,.547,-.579,.012,.023,.44);
    block(g,yellow,s*.384,.868,-.698,.065,.51,.266,.03);
    block(g,frame,s*.385,.879,-.567,.037,.491,.034);
    rod(g,frame,.019,new v(s*.367,.337,.019),new v(s*.392,1.139,.019));
    rod(g,metal,.014,new v(s*.32,.755,.627),new v(s*.434,.853,.604));
    add(g,mesh(G.sphere(.061,12,10),frame),s*.435,.866,.602,0,0,0,[.79,1.1,.55]);
    add(g,mesh(G.sphere(.041,12,8),ochre),s*.295,.569,.738);
    block(g,frame,s*.304,.496,-.858,.103,.188,.045);
    block(g,toon(0xd73931),s*.304,.462,-.882,.079,.097,.024);
    block(g,ochre,s*.304,.547,-.882,.079,.051,.024);
    // The arches and fork stay fixed while the wheels turn.
    add(g,mesh(G.torus(.186,.031,8,24,pi),green),s*.402,.168,-.548,0,pi/2,0,[1,1,1.56]);
    rod(g,metal,.018,new v(s*.063,.168,.744),new v(s*.063,.425,.616));
  }
  add(g,mesh(G.torus(.196,.031,10,28,pi),green),0,.168,.744,0,pi/2,0,[1,1,2.45]);
  // Rolled dark hem and softly crowned yellow canvas, clear of the windscreen.
  shell(g,frame,[[1.071,.421,-.847,.526],[1.103,.453,-.89,.572],[1.131,.456,-.896,.579]]);
  shell(g,yellow,[
    [1.114,.451,-.895,.58],[1.146,.457,-.9,.584],[1.197,.436,-.879,.558],
    [1.242,.377,-.821,.5],[1.269,.277,-.712,.389],[1.278,.175,-.57,.251]
  ]);
  batchTrim(g);
  return g;
}

export function makeRickshaws(scene:THREE.Scene, lights:THREE.MeshPhongMaterial[]) {
  const lamp = toon(0xfff2c3,{emissive:0xffdc89,ei:.2,key:'rickshaw-lamp'});
  lights.push(lamp);
  const body = coachwork(lamp), wheel = makeWheel();
  // Clone the assemblies so both lanes share materials and geometry.
  return [1,-1].map(direction => {
    const root = new THREE.Group();
    root.position.set(direction===1 ? -12 : 30,.03,direction===1 ? 4.45 : 5.48);
    root.rotation.y = direction*pi/2;
    scene.add(root);
    shadow(root,0,.004,-.045,1.27,2.36);
    const cabin = body.clone();
    root.add(cabin);
    const wheels = [[0,.744],[-.38,-.548],[.38,-.548]].map(([x,z]) =>
      add(root,wheel.clone(),x,tireRadius,z));
    return (dt:number,time:number) => {
      const distance = dt*2.4;
      root.position.x += direction*distance;
      if (root.position.x>18 && direction===1) root.position.x -= 58;
      if (root.position.x< -16 && direction===-1) root.position.x += 58;
      for (const tire of wheels) tire.rotation.x += distance/tireRadius;
      cabin.position.y = .005*Math.sin(time*9+direction);
      cabin.rotation.x = .004*Math.sin(time*6+direction);
    };
  });
}
