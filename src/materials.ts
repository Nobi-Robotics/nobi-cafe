import * as THREE from 'three';
import { add, canvasTex, G, mesh, PAL, toon } from './toon';

// Local seeds keep the patterns stationary and independent of the simulation.
export function randomStream(seed: number) {
  return () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
}

export function oak(planks = false) {
  const random = randomStream(32);
  const map = canvasTex(1024, 768, c => {
    c.fillStyle = '#bd8057'; c.fillRect(0, 0, 1024, 768);
    const rows = planks ? 16 : 1;
    const h = 768 / rows;
    for (let j = 0; j < rows; j++) {
      const w = planks ? 318 : 1024;
      const offset = planks ? (j * 137) % w : 0;
      for (let x = -offset; x < 1024; x += w) {
        c.save(); c.translate(x, j * h);
        c.fillStyle = ['#eabe91','#eab78a','#e2ac80','#f0c594','#e7b787'][Math.floor(random()*5)];
        c.fillRect(0, 0, w-1.4, h-1.8);
        c.fillStyle = '#fff5cd80'; c.fillRect(0, 0, w-2, 1.6);
        c.beginPath(); c.rect(0,0,w-2,h-2); c.clip();
        const knot = random() * w, mid = random() * h;
        for (let y = 1; y < h; y += random()*3 + 1) {
          c.strokeStyle = random() < .45 ? '#96422221' : '#fff4c634';
          c.lineWidth = random() * 1.8 + .5;
          c.beginPath();
          for (let i = 0; i <= w; i += 5) {
            const ripple = Math.exp(-(((i-knot)/35)**2 + ((y-mid)/10)**2));
            c.lineTo(i,y + 1.7*Math.sin(i*.023+j+y*.06) + (y-mid)*1.4*ripple + random()*.6);
          }
          c.stroke();
        }
        if (random() < .55) {
          c.fillStyle = '#91462432'; c.beginPath(); c.ellipse(knot, mid, 10, 2.8, 0, 0, 7); c.fill();
        }
        c.restore();
      }
    }
  });
  return new THREE.MeshPhongMaterial({ map, shininess: 30, specular: 0x35251d });
}

export function tiles() {
  const map = canvasTex(1024, 768, c => {
    c.fillStyle = '#bd7d61'; c.fillRect(0,0,1024,768);
    for (let i=0; i<16; i++) for (let j=0; j<12; j++) {
      c.save(); c.translate(i*64+32,j*64+32);
      const pale = (i+j)%2;
      c.fillStyle = pale ? '#ffdbb7' : '#f1ae8d';
      c.beginPath(); c.roundRect(-31.3,-31.3,62.6,62.6,3); c.fill();
      for (let k=0;k<4;k++) {
        c.rotate(Math.PI/2);
        c.fillStyle = pale ? '#e39371' : '#ffdfb4';
        c.beginPath(); c.arc(32,32,13,Math.PI,Math.PI*1.5); c.lineTo(32,32); c.fill();
        c.fillStyle = '#588c84';
        c.beginPath(); c.arc(32,32,6,Math.PI,Math.PI*1.5); c.lineTo(32,32); c.fill();
        if (!pale) {
          c.fillStyle = '#fde3bc'; c.beginPath(); c.ellipse(0,-10,4,8,0,0,7); c.fill();
        }
      }
      c.restore();
    }
  });
  return new THREE.MeshPhongMaterial({ map, shininess: 48, specular: 0x493731 });
}

export function linen(india: boolean) {
  const map = canvasTex(256,256,c=>{
    c.fillStyle = '#fff2d6'; c.fillRect(0,0,256,256);
    c.fillStyle = india ? '#157d7799' : '#ea556c80';
    for(let i=0;i<256;i+=32) {
      c.fillRect(i,0,16,256); c.fillRect(0,i,256,16);
    }
    c.strokeStyle='#fff5df'; c.setLineDash([5,4]); c.lineWidth=2; c.strokeRect(7,7,242,242);
  });
  return new THREE.MeshPhongMaterial({ map, specular: 0x0c0808 });
}

let shade: THREE.MeshBasicMaterial;
export function shadow(parent: THREE.Object3D, x: number, y: number, z: number, width: number, depth = width) {
  shade ??= new THREE.MeshBasicMaterial({ transparent:true, depthWrite:false,
    map:canvasTex(96,96,c=>{
      const g=c.createRadialGradient(48,48,0,48,48,48);
      g.addColorStop(0,'#481c19aa'); g.addColorStop(.48,'#61291352'); g.addColorStop(1,'#75372600');
      c.fillStyle=g; c.fillRect(0,0,96,96);
    })
  });
  return add(parent,new THREE.Mesh(new THREE.PlaneGeometry(width,depth),shade),x,y,z,-Math.PI/2);
}

// Bake small, repeated shapes into one draw call per primitive and parent.
export class Garden {
  private matrices: THREE.Matrix4[] = [];
  private colors: THREE.Color[] = [];
  private dummy = new THREE.Object3D();
  constructor(private parent: THREE.Object3D, private india: boolean) {}
  oval(x:number,y:number,z:number,w:number,h:number,d:number,col:number,pitch=0,yaw=0,roll=0) {
    const o = this.dummy;
    o.position.set(x,y,z); o.scale.set(w,h,d); o.rotation.set(pitch,yaw,roll,'YXZ'); o.updateMatrix();
    this.matrices.push(o.matrix.clone()); this.colors.push(new THREE.Color(col));
  }
  foliage(x:number,y:number,z:number,r:number,phase=0) {
    const greens = [0x438562,0x7cb459,0x91c568,0x4f995f,0xb0cd66];
    for (let i=0;i<10;i++) {
      const a = i*2.4 + phase, l = r*(.38+.23*Math.sin(i*1.7));
      this.oval(x+Math.sin(a)*l,y+r*.34+(.56-l/r)*r,z+Math.cos(a)*l,
        r*.29,r*.14,r*.56,greens[i%5],-.22-(.6-l/r)*1.8,a,.25*Math.sin(i));
    }
  }
  flower(x:number,y:number,z:number,r:number,index=0) {
    const color = (this.india ? [0xffb11d,0xff703e,0xffce45,0xf04471] : [0xff91ac,0xfffaf0,0xf86285,0xffc6d7])[index%4];
    const n = this.india ? 8 : 5;
    for (let j=0;j<n;j++) {
      const a = j*Math.PI*2/n + index;
      this.oval(x+Math.sin(a)*r*.56,y+Math.cos(a)*r*.39,z-Math.cos(a)*r*.4,
        r*.44,r*.42,r*.43,color);
    }
    this.oval(x,y+r*.18,z+r*.2,r*.37,r*.32,r*.32,this.india ? 0xffda57 : 0xffb82e);
  }
  planter(x:number,y:number,z:number,r:number,index=0) {
    const pot = toon(this.india ? 0xbd5c41 : index%2 ? 0xf4af9d : 0xffedd0);
    add(this.parent,mesh(G.cyl(r,r*.74,r*1.3,20),pot),x,y+r*.65,z);
    add(this.parent,mesh(G.cyl(r*1.07,r*1.07,r*.26,20),pot),x,y+r*1.19,z);
    this.foliage(x,y+1.2*r,z,r*1.6,index);
    for(let i=0;i<3;i++) this.flower(x+Math.cos(i*2.1)*r*.67,y+r*(2.36+i*.3),z+Math.sin(i*2.1)*r*.68,r*.54,i+index);
  }
  finish() {
    if (!this.matrices.length) return;
    const plants = new THREE.InstancedMesh(G.sphere(1,9,6),toon(0xffffff),this.matrices.length);
    this.matrices.forEach((m,i)=>{plants.setMatrixAt(i,m);plants.setColorAt(i,this.colors[i]);});
    plants.receiveShadow = plants.castShadow = true;
    this.parent.add(plants);
  }
}
