import * as THREE from 'three';
import { add, basic, canvasTex, G, mesh, smoothProfile, toon } from './toon';

const tau = 2 * Math.PI;
const up = new THREE.Vector3(0, 1, 0);
const cream = toon(0xfff8e9), fur = toon(0x332d35), red = toon(0xd84844);
const gold = toon(0xffbc52);

// Project onto the face in local space. Patches stay flush with the cheeks
// and their silhouettes don't depend on the camera or the depth buffer.
function pandaHead() {
  const map = canvasTex(768, 768, c => {
    c.fillStyle = '#fff9ed';
    c.fillRect(0, 0, 768, 768);
    c.translate(384, 384);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      c.fillStyle = '#372e35';
      c.beginPath();
      c.moveTo(73, 34);
      c.bezierCurveTo(46, -53, 134, -122, 213, -57);
      c.bezierCurveTo(277, 1, 269, 122, 187, 128);
      c.bezierCurveTo(137, 130, 93, 91, 73, 34);
      c.fill();
      const blush = c.createRadialGradient(245, 157, 4, 245, 157, 63);
      blush.addColorStop(0, '#ff9a9c'); blush.addColorStop(.54, '#ffacaa'); blush.addColorStop(1, '#ff958500');
      c.scale(1, .66); c.translate(0, 68);
      c.fillStyle = blush; c.fillRect(176, 89, 138, 136);
      c.restore();
    }
  });
  const geo = G.sphere(1, 64, 44);
  const {position, uv} = geo.attributes;
  for (let i=0; i<position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    uv.setXY(i, (1+x)*.5, z < 0 ? 1 : (1+y)*.5);
    position.setXYZ(i, .367*x*(1-.105*y), .306*y, .264*z);
  }
  geo.computeVertexNormals();
  return mesh(geo, new THREE.MeshPhongMaterial({map, specular:0x14100d}));
}

function toque(parent: THREE.Group) {
  const hat = add(parent, new THREE.Group(), -.022, .246, -.014, 0, 0, .105);
  const white = toon(0xfffef9);
  add(hat,mesh(G.cyl(.164,.155,.114,40),white),0,.053,0);
  add(hat,mesh(G.cyl(.161,.16,.021,40),red),0,.032,0);
  add(hat,mesh(G.torus(.157,.008,8,40),cream),0,.011,0,Math.PI/2);
  // Scalloped, gathered crown with a single continuous silhouette.
  const crown = G.sphere(1,80,32);
  const p = crown.attributes.position;
  for(let i=0;i<p.count;i++) {
    const x=p.getX(i),z=p.getZ(i),y=p.getY(i);
    const pinch = 1 + .092 * Math.cos(8*Math.atan2(z,x)) * (1-y*y);
    p.setXYZ(i,x*.216*pinch, .121*y + .02*(pinch-1),z*.191*pinch);
  }
  crown.computeVertexNormals();
  add(hat,mesh(crown,white),0,.166,0);
  // Brass paw pin.
  add(hat,mesh(G.sphere(.019,14,10),gold),0,.032,.164,0,0,0,[1.2,.82,.5]);
  for(const s of [-1,0,1]) add(hat,mesh(G.sphere(.008,10,8),gold),s*.018,.058-.006*Math.abs(s),.164);
}

// All positions are relative to the work surface. The paws can stay planted
// while the chef breathes, mixes ingredients, or holds a finished order level.
export class Panda {
  root = new THREE.Group();
  body = new THREE.Group();
  head = new THREE.Group();
  hand = new THREE.Group();
  private eyes: THREE.Group[] = [];
  private paws: THREE.Group[] = [];
  private sleeves: THREE.Mesh[] = [];
  private bowl = new THREE.Group();
  private spoon = new THREE.Group();
  private pitcher = new THREE.Group();
  private mixingBowl = new THREE.Group();
  private mix = 0;
  private gaze = .3;

  constructor() {
    this.root.add(this.body, this.hand, this.bowl);
    this.body.add(this.head);
    this.head.position.set(0,.598,.014);
    this.head.rotation.order='YXZ';
    this.head.add(pandaHead());
    for(const s of [-1,1]) {
      add(this.head,mesh(G.sphere(.111,28,20),fur),s*.276,.2,-.029,0,s*.22,-s*.28,[1,1.06,.68]);
      add(this.head,mesh(G.sphere(.065,20,12),toon(0x66505a)),s*.286,.204,.021,0,s*.22,0,[1,1,.47]);
      const eye = new THREE.Group();
      add(this.head,eye,s*.138,-.01,.245,0,s*.28);
      this.eyes.push(eye);
      add(eye,mesh(G.sphere(.045,24,16),toon(0x906451),{cast:false}),0,0,0,0,0,0,[.95,1.05,.43]);
      add(eye,mesh(G.sphere(.041,24,16),toon(0x15121a),{cast:false}),-s*.002,.002,.01,0,0,0,[.96,1.075,.62]);
      for (const [x,y,r] of [[-.014,.018,.0145],[.016,-.009,.0065]])
        add(eye,mesh(G.sphere(r,12,8),basic(0xfffefa),{cast:false}),x,y,.035);
    }
    add(this.head,mesh(G.sphere(.089,32,20),cream),0,-.084,.246,0,0,0,[1.12,.74,.51]);
    add(this.head,mesh(G.sphere(.029,20,14),fur,{cast:false}),0,-.058,.288,0,0,0,[1.22,.78,.57]);
    for (const s of [-1,1]) {
      const smile = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0,-.071,.292), new THREE.Vector3(0,-.093,.292),
        new THREE.Vector3(s*.025,-.109,.288), new THREE.Vector3(s*.047,-.094,.287)
      ]);
      add(this.head,mesh(new THREE.TubeGeometry(smile,16,.0065,7),fur,{cast:false}));
    }
    toque(this.head);
    add(this.body,mesh(G.sphere(.26,32,24),cream),0,.078,0,0,0,0,[1,1.12,.75]);
    const apron = toon(0x38877c);
    add(this.body,mesh(G.sphere(.254,32,22),apron),0,.035,.018,0,0,0,[1,1.05,.775]);
    for (const s of [-1,1]) {
      add(this.body,mesh(G.rbox(.053,.182,.034,.017),apron),s*.136,.19,.135,-.52,0,-s*.35);
      add(this.body,mesh(G.sphere(.018,14,10),gold),s*.12,.139,.179);
      add(this.body,mesh(G.sphere(.1,20,12),fur),s*.12,-.167,.045,0,0,0,[1,.75,1.1]);
      const sleeve = mesh(G.sphere(1,24,16),fur);
      const paw = new THREE.Group();
      this.root.add(sleeve,paw);
      this.sleeves.push(sleeve); this.paws.push(paw);
      add(paw,mesh(G.sphere(.091,22,16),fur),0,0,0,0,0,0,[1,.87,.99]);
      add(paw,mesh(G.sphere(.039,14,10),fur),-s*.069,.022,.023);
    }
    // Folded kerchief with a knot and two loose ends.
    add(this.body,mesh(G.torus(.172,.043,12,44),red),0,.324,.018,Math.PI/2+.21,0,0,[1.14,.94,1]);
    for(const s of [-1,1]) add(this.body,mesh(G.sphere(.047,18,12),red),s*.056,.201,.2,0,0,s*.61,[.83,1.59,.56]);
    add(this.body,mesh(G.sphere(.054,22,14),toon(0xed5950)),0,.25,.209,0,0,0,[1.09,.87,.84]);

    this.hand.position.set(0,.172,.43);
    this.bowl.position.set(0,0,.318);
    this.bowl.add(this.pitcher,this.mixingBowl);
    const steel = new THREE.MeshPhongMaterial({color:0x9ecfc9,specular:0x728682,shininess:32});
    add(this.pitcher,mesh(G.cyl(.127,.098,.185,32),steel),0,.093,0);
    add(this.pitcher,mesh(G.torus(.122,.009,8,32),cream),0,.185,0,Math.PI/2);
    add(this.pitcher,mesh(G.cyl(.115,.115,.012,32),toon(0xe7ba81)),0,.185,0);
    add(this.pitcher,mesh(G.torus(.052,.012,8,20),steel),-.129,.099,0);
    const profile = smoothProfile([[0,0],[.109,0],[.154,.048],[.177,.142],[.161,.142],[.123,.049],[0,.027]],4);
    add(this.mixingBowl,mesh(G.lathe(profile),toon(0xf59468)));
    add(this.mixingBowl,mesh(G.torus(.17,.012,8,36),cream),0,.14,0,Math.PI/2);
    add(this.mixingBowl,mesh(G.cyl(.153,.14,.02,32),toon(0xffdc99)),0,.108,0);
    this.bowl.add(this.spoon);
    add(this.spoon,mesh(G.cyl(.017,.015,.33,12),toon(0x895133)),0,.153,0);
    add(this.spoon,mesh(G.sphere(.039,14,10),toon(0xca8b54)),0,.026,0,0,0,0,[1,1.5,.53]);
    this.animate(0,0,false,false);
  }

  private shoulder = new THREE.Vector3();
  private reach = new THREE.Vector3();
  animate(time: number, dt: number, cooking: boolean, carrying: boolean, drink = false, reachX = 0) {
    const easing = 1-Math.exp(-dt*10);
    this.mix += (Number(cooking)-this.mix)*easing;
    this.gaze += ((cooking || carrying ? .125+reachX : .32+.1*Math.sin(time*1.13))-this.gaze)*easing;
    const phase = time*8, bob = .009*Math.sin(time*2.6) + .011*this.mix*Math.sin(phase);
    this.body.position.y = bob;
    this.head.rotation.set(-.36+.25*this.mix+.022*Math.sin(time*2.2),this.gaze,.049*Math.sin(time*1.9),'YXZ');
    const blink = Math.min(1, Math.abs((time+1.2)%4.15-2.075)*10);
    for (const eye of this.eyes) eye.scale.y = .03+.97*blink;
    this.bowl.visible=cooking;
    this.pitcher.visible=drink;
    this.mixingBowl.visible=!drink;
    this.hand.position.set(reachX,.172,.43);
    this.spoon.position.set(.053*Math.cos(phase),drink ? .144 : .084,.055*Math.sin(phase));
    this.spoon.rotation.z=-.61+.115*Math.sin(phase);
    for(let i=0;i<2;i++) {
      const s=i*2-1, paw=this.paws[i];
      if (carrying) paw.position.set(reachX+s*.106,.124,.424);
      else if (cooking && i===1) {
        paw.position.set(0,.214,0).applyQuaternion(this.spoon.quaternion).add(this.spoon.position).add(this.bowl.position);
      } else paw.position.set(s*(.236-.032*this.mix),.081+.019*this.mix,.322+.022*this.mix);
      this.shoulder.set(s*.214,.201+bob,.012);
      this.reach.subVectors(paw.position,this.shoulder);
      const arm=this.sleeves[i];
      arm.position.lerpVectors(this.shoulder,paw.position,.5);
      arm.scale.set(.09,this.reach.length()*.5+.069,.09);
      arm.quaternion.setFromUnitVectors(up,this.reach.normalize());
    }
  }
}
