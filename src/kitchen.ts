import * as THREE from 'three';
import { add, canvasTex, G, mesh, toon } from './toon';
import { Garden, oak, shadow } from './materials';
import { makeItem } from './items';
import { batchTrim } from './interior';

const pi = Math.PI;
const walnut = toon(0x844631), china = toon(0xfff3d8), cocoa = toon(0x492f2a);
const brass = new THREE.MeshPhongMaterial({color:0xeaa449,specular:0x80643b,shininess:38});
const glass = new THREE.MeshPhongMaterial({color:0xc2ecf6,specular:0xffffff,shininess:60,transparent:true,opacity:.13,depthWrite:false});
const light = toon(0xffe7ad,{emissive:0xffb858,ei:1.25});
const counterY = .945;

function block(g:THREE.Object3D,m:THREE.Material,x:number,y:number,z:number,w:number,h:number,d:number,r=.018) {
  return add(g,mesh(G.rbox(w,h,d,r,2),m),x,y,z);
}

function front(g:THREE.Object3D,tex:THREE.Texture,x:number,y:number,z:number,w:number,h:number) {
  return add(g,new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex})),x,y,z);
}

// A recessed two-tier patisserie case. Each shelf has its own warm light strip.
function pastryCase(parent:THREE.Group,india:boolean,paint:THREE.Material) {
  const g = add(parent,new THREE.Group(),-3.26,0,-1.836);
  block(g,walnut,0,.495,-.375,1.29,.786,.428);
  block(g,toon(0xffcd88,{emissive:0xff9542,ei:.21}),0,.49,-.153,1.25,.671,.021);
  for (const s of [-1,1]) block(g,paint,.609*s,.5,-.064,.079,.75,.262);
  for (const [row,y] of [.193,.514].entries()) {
    block(g,china,0,y,-.016,1.17,.044,.27);
    block(g,brass,0,y,.116,1.17,.024,.022);
    block(g,light,0,y+.263,-.078,1.137,.026,.058);
    for(let j=0;j<4;j++) {
      if(!india && !row) {
        const x=(j-1.5)*.277;
        add(g,mesh(G.cyl(.12,.105,.018,24),china),x,y+.034,-.019);
        for (let k=0;k<4;k++) {
          const layer = [0xf8c283,0xf69190,0xfac487,0xfff8e8][k];
          add(g,mesh(G.cyl(.09,.09,.034,24),toon(layer)),x,y+.059+k*.034,-.019);
        }
        add(g,mesh(G.sphere(.034,14,10),toon(0xe83d4c)),x,y+.201,.003);
        continue;
      }
      const id = india ? (row?'gulabjamun':'jalebi') : 'purin';
      const cake=makeItem(id).g;
      add(g,cake,(j-1.5)*.277,y+.021,-.02,0,-.35,0,2.19);
    }
  }
  block(g,paint,0,.141,0,1.3,.103,.215);
  block(g,paint,0,.829,0,1.3,.068,.22);
  add(g,new THREE.Mesh(new THREE.PlaneGeometry(1.15,.63),glass),0,.499,.122);
}

function cloche(parent:THREE.Group,india:boolean) {
  const g = add(parent,new THREE.Group(),-3.605,counterY,-2.105);
  add(g,mesh(G.cyl(.128,.169,.035,32),walnut),0,.021,0);
  add(g,mesh(G.cyl(.062,.09,.076,24),brass),0,.067,0);
  add(g,mesh(G.cyl(.252,.207,.045,40),china),0,.123,0);
  add(g,mesh(G.torus(.242,.009,8,40),brass),0,.14,0,pi/2);
  for(let i=0;i<4;i++) {
    const x=i<3?.107*Math.sin(i*2*pi/3):0, z=i<3?.107*Math.cos(i*2*pi/3):0;
    const y=i<3?.206:.311;
    if (india) {
      add(g,mesh(G.sphere(.076,18,12),toon(i%2?0xf3a126:0xffc149)),x,y,z);
      add(g,mesh(G.sphere(.022,10,6),toon(0x7b963c)),x,y+.07,z,0,i,.2,[1.2,.38,.64]);
    } else {
      const shell=toon([0xff8899,0x9abf70,0xfaca6f,0xe79dba][i]);
      add(g,mesh(G.cyl(.081,.081,.029,24),china),x,y,z);
      for(const t of [-1,1]) add(g,mesh(G.sphere(.087,24,12),shell),x,y+t*.025,z,0,0,0,[1,.35,1]);
    }
  }
  const dome=G.lathe([[.239,.141],[.239,.265],[.225,.325],[.182,.396],[.105,.436],[0,.45]],40);
  add(g,new THREE.Mesh(dome,glass));
  add(g,mesh(G.sphere(.041,16,12),brass),0,.477,0);
  const shine = new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.49,depthWrite:false});
  const arc = new THREE.CatmullRomCurve3([new THREE.Vector3(-.163,.225,.18),new THREE.Vector3(-.153,.322,.174),new THREE.Vector3(-.113,.39,.153)]);
  add(g,new THREE.Mesh(new THREE.TubeGeometry(arc,12,.009,6),shine));
}

function drinks(parent:THREE.Group,india:boolean) {
  const g = add(parent,new THREE.Group(),-.835,counterY,-2.314);
  const enamel = toon(india?0x238378:0xcf514a);
  block(g,walnut,0,.032,.047,.599,.065,.37,.024);
  block(g,brass,0,.067,.047,.586,.023,.352);
  if (india) {
    add(g,mesh(G.cyl(.195,.222,.095,32),enamel),0,.115,0);
    add(g,mesh(G.lathe([[0,0],[.173,0],[.199,.053],[.167,.18],[.177,.227],[.155,.229],[.15,.05],[0,.047]],36),brass),0,.158,0);
    add(g,mesh(G.cyl(.156,.156,.015,28),toon(0xb15c31)),0,.368,0);
    for(const s of [-1,1]) {
      add(g,mesh(G.torus(.059,.013,8,16),walnut),s*.197,.328,0);
      add(g,mesh(G.cyl(.056,.042,.114,16),toon(0xc06b43)),s*.227,.134,.155);
    }
  } else {
    block(g,enamel,0,.278,-.027,.563,.46,.222,.05);
    block(g,cocoa,0,.227,.09,.465,.269,.056);
    block(g,enamel,0,.423,.06,.602,.216,.297,.048);
    block(g,brass,0,.327,.101,.582,.023,.217);
    for(const s of [-1,1]){
      add(g,mesh(G.cyl(.038,.038,.036,20),brass),s*.187,.42,.209,pi/2);
      add(g,mesh(G.cyl(.04,.032,.061,16),cocoa),s*.108,.293,.159);
      add(g,mesh(G.cyl(.065,.05,.094,24),china),s*.108,.131,.166);
      add(g,mesh(G.torus(.033,.008,6,14),china),s*.172,.135,.166);
      add(g,mesh(G.cyl(.057,.057,.009,24),walnut),s*.108,.177,.166);
    }
    add(g,mesh(G.cyl(.081,.081,.032,32),brass),0,.427,.21,pi/2);
    add(g,mesh(G.cyl(.061,.061,.008,32),china),0,.427,.23,pi/2);
    block(g,cocoa,.012,.442,.24,.012,.057,.012).rotation.z=-.65;
    for(let i=0;i<3;i++) add(g,mesh(G.cyl(.06,.071,.076,18),china),(i-1)*.149,.566,0);
  }
  // Blue dish return with a raised rolled rim.
  const tub = add(parent,new THREE.Group(),-.756,counterY,-1.986);
  block(tub,toon(0x6ba6c5),0,.066,0,.433,.145,.246,.034);
  block(tub,toon(0xafddf4),0,.138,0,.467,.048,.275,.022);
  block(tub,toon(0x4684aa),0,.159,0,.381,.012,.192);
  for(let j=0;j<3;j++) add(tub,mesh(G.cyl(.077,.071,.017,24),china),.058,.17+j*.019,.003);
  block(tub,toon(0x3f779b),0,.078,.126,.14,.043,.012);
}

function pantry(g:THREE.Group,india:boolean) {
  const green = toon(0x68a98a);
  for(const y of [1.468,2.017]) {
    block(g,walnut,-3.427,y,-2.77,.915,.058,.334);
    block(g,brass,-3.427,y,-2.599,.908,.017,.015);
    for(const x of [-3.8,-3.075]) block(g,walnut,x,y-.088,-2.854,.052,.168,.111);
  }
  for(let i=0;i<3;i++) {
    const x=-3.71+i*.285;
    const jar = [green,china,toon(0xe68173)][i];
    add(g,mesh(G.cyl(.108,.108,.251,24),jar),x,1.623,-2.762);
    add(g,mesh(G.cyl(.117,.117,.044,24),walnut),x,1.765,-2.762);
    add(g,mesh(G.sphere(.028,14,8),brass),x,1.802,-2.762);
    add(g,mesh(G.cyl(.064,.064,.021,24),china),x,1.63,-2.658,pi/2);
    add(g,mesh(G.sphere(.034,12,8),i===0?green:walnut),x,1.63,-2.643,0,0,.55,[.61,1,.24]);
  }
  const blooms = new Garden(g,india);
  blooms.planter(-3.618,2.047,-2.749,.132,0); blooms.finish();
  for (let i=0;i<3;i++) {
    const x=-3.259,y=2.124+i*.107;
    add(g,mesh(G.cyl(.096,.078,.144,24),i%2?green:china),x,y,-2.758);
    add(g,mesh(G.torus(.047,.012,8,18),i%2?green:china),x+.099,y,-2.758);
    add(g,mesh(G.cyl(.081,.081,.011,20),walnut),x,y+.07,-2.758);
  }
  // Soft linen shade above the prep window, keeping the chef's silhouette clear.
  for(let j=0;j<8;j++){
    const x=-2.917+j*.165, fabric=j%2?china:toon(india?0xf19443:0xe98a80);
    block(g,fabric,x,2.341,-2.853,.166,.225,.094);
    add(g,mesh(G.cyl(.083,.083,.095,18),fabric),x,2.239,-2.853,pi/2);
  }
  block(g,walnut,-2.335,2.477,-2.856,1.43,.07,.169);
}

export function kitchen(scene:THREE.Scene,india:boolean,slots:number[]) {
  const g = new THREE.Group();
  scene.add(g);
  const paint = toon(india?0x237e78:0x589582);
  // A raised platform gives the chef room to work above the counter.
  block(g,walnut,-2.21,.362,-2.67,3.41,.666,.41);
  block(g,paint,-1.552,.48,-2.135,2.218,.852,.594,.042);
  block(g,walnut,-2.197,.139,-1.851,3.487,.117,.125);
  block(g,oak(),-2.19,.897,-2.123,3.60,.096,.661,.046);
  block(g,brass,-2.19,.841,-1.827,3.56,.027,.042);
  shadow(g,-2.16,.067,-1.915,5.3,.7);
  pastryCase(g,india,paint);
  for(let i=0;i<2;i++) {
    const x=-1.337+.571*i;
    block(g,paint,x,.499,-1.822,.553,.652,.06);
    block(g,toon(india?0x36968b:0x76ae98),x,.485,-1.791,.452,.52,.034);
    add(g,mesh(G.sphere(.037,14,8),brass),x,.688,-1.749);
  }
  for(let i=0;i<13;i++) block(g,walnut,-2.575+i*.075,.502,-1.826,.055,.644,.062);
  const logo=canvasTex(384,384,c=>{
    c.fillStyle='#fff1cf';c.fillRect(0,0,384,384);
    function oval(x:number,y:number,w:number,h:number,a=0){
      c.beginPath();c.ellipse(x,y,w,h,a,0,pi*2);c.fill();
    }
    c.fillStyle='#4a302c';
    for(const s of [-1,1]) oval(192+s*99,115,49,49);
    oval(192,197,135,113);
    c.fillStyle='#fffdf3'; oval(192,197,124,102);
    for(const s of [-1,1]){
      c.fillStyle='#4a302c'; oval(192+s*54,191,32,38,s*.53);
      c.fillStyle='#fffef3'; oval(187+s*54,181,9,9);
      c.fillStyle='#f5908d'; oval(192+s*85,227,16,9);
    }
    c.fillStyle='#4a302c'; oval(192,221,14,10);
    c.strokeStyle='#4a302c'; c.lineWidth=8;c.lineCap='round';
    c.beginPath(); c.moveTo(175,240); c.quadraticCurveTo(192,259,209,240);c.stroke();
  });
  add(g,mesh(G.cyl(.254,.254,.061,48),brass),-2.122,.499,-1.761,pi/2);
  add(g,new THREE.Mesh(new THREE.CircleGeometry(.225,48),new THREE.MeshBasicMaterial({map:logo})),-2.122,.499,-1.728);
  cloche(g,india); drinks(g,india); pantry(g,india);
  // The numbered coasters correspond one-to-one with the four clickable slots.
  for(const [i,x] of slots.entries()) {
    const coaster = canvasTex(192,192,c=>{
      c.fillStyle='#ffefcf'; c.fillRect(0,0,192,192);
      c.strokeStyle=india?'#147979':'#c76358';c.lineWidth=6;c.setLineDash([10,8]);
      c.beginPath();c.arc(96,96,82,0,2*pi);c.stroke();
      c.fillStyle=c.strokeStyle;c.textAlign='center';c.textBaseline='middle';
      c.font='bold 89px "Arial Rounded MT Bold",sans-serif';c.fillText(String(i+1),96,103);
    });
    add(g,mesh(G.cyl(.157,.159,.013,36),walnut),x,.95,-1.98);
    add(g,new THREE.Mesh(new THREE.CircleGeometry(.147,36),new THREE.MeshPhongMaterial({map:coaster})),x,.958,-1.98,-pi/2);
  }
  const board=add(g,new THREE.Group(),-1.036,2.305,-2.811,-.12);
  block(board,walnut,0,0,0,1.474,.78,.124,.054);
  block(board,brass,0,0,.061,1.378,.696,.023);
  const tex = canvasTex(768,384,()=>{});
  const c = (tex.image as HTMLCanvasElement).getContext('2d')!;
  c.scale(1.5,1.5);
  front(board,tex,0,0,.077,1.337,.659);
  batchTrim(g);
  return {tex,c};
}
