// Soft satin finishes shared by the miniature models.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const PAL = {
  cream: 0xf3e6cc, beige: 0xffdfae, beige2: 0xfff1d6, dark: 0x4a4543, dark2: 0x34302e,
  sakura: 0xf6c9d0, sakura2: 0xee9fb0, mint: 0xbfe3d0, butter: 0xfbe7a1, sky: 0xbfd9f2,
  wood: 0xc58354, wood2: 0x925333, woodDark: 0x623a2d, cyan: 0x4df2e6, red: 0xd8352a,
  white: 0xfffaf3, outline: 0x5a3d2b, grass: 0x98c97d, path: 0xeadfcf, sea: 0x8fcde0,
};

const cache = new Map<string, THREE.Material>();
export function toon(color: number, opts: { emissive?: number; ei?: number; transparent?: boolean; opacity?: number; key?: string } = {}) {
  const k = opts.key ?? `${color}-${opts.emissive ?? 0}-${opts.ei ?? 0}-${opts.opacity ?? 1}`;
  if (!opts.key && cache.has(k)) return cache.get(k) as THREE.MeshPhongMaterial;
  const m = new THREE.MeshPhongMaterial({ color, specular: 0x1e1511, shininess: 22 });
  if (opts.emissive !== undefined) { m.emissive = new THREE.Color(opts.emissive); m.emissiveIntensity = opts.ei ?? 1; }
  if (opts.transparent) { m.transparent = true; m.opacity = opts.opacity ?? 0.6; m.depthWrite = false; }
  if (!opts.key) cache.set(k, m);
  return m;
}
export function basic(color: number, opts: { transparent?: boolean; opacity?: number } = {}) {
  const k = `b-${color}-${opts.opacity ?? 1}`;
  if (cache.has(k)) return cache.get(k) as THREE.MeshBasicMaterial;
  const m = new THREE.MeshBasicMaterial({ color, transparent: !!opts.transparent, opacity: opts.opacity ?? 1 });
  if (opts.transparent) m.depthWrite = false;
  cache.set(k, m); return m;
}

export function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, opts: { cast?: boolean; recv?: boolean } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = opts.cast ?? true; m.receiveShadow = opts.recv ?? true;
  return m;
}

// geometry helpers
export const G = {
  rbox: (w: number, h: number, d: number, r = 0.04, seg = 2) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4)),
  sphere: (r: number, ws = 24, hs = 16) => new THREE.SphereGeometry(r, ws, hs),
  cyl: (rt: number, rb: number, h: number, s = 24) => new THREE.CylinderGeometry(rt, rb, h, s),
  cap: (r: number, len: number, s = 12) => new THREE.CapsuleGeometry(r, len, 6, s),
  torus: (r: number, t: number, rs = 10, ts = 32, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, rs, ts, arc),
  cone: (r: number, h: number, s = 16) => new THREE.ConeGeometry(r, h, s),
  lathe: (pts: [number, number][], s = 32) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), s),
};

export function add(parent: THREE.Object3D, m: THREE.Object3D, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s: number | [number, number, number] = 1) {
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  if (Array.isArray(s)) m.scale.set(s[0], s[1], s[2]); else m.scale.setScalar(s);
  parent.add(m); return m;
}

/** smooth-catmull lathe profile for eggs etc */
export function smoothProfile(pts: [number, number][], n = 6): [number, number][] {
  const out: [number, number][] = [];
  const P = [pts[0], ...pts, pts[pts.length - 1]];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([Math.max(0, f(p0[0], p1[0], p2[0], p3[0])), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d')!; draw(c);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
