// Grid A* with string-pulling for tap-to-move.
export class Grid {
  w: number; h: number; blocked: Uint8Array;
  constructor(public x0: number, public z0: number, public x1: number, public z1: number, public cell = 0.2) {
    this.w = Math.ceil((x1 - x0) / cell); this.h = Math.ceil((z1 - z0) / cell); this.blocked = new Uint8Array(this.w * this.h);
  }
  idx(i: number, j: number) { return j * this.w + i; }
  toCell(x: number, z: number): [number, number] { return [Math.floor((x - this.x0) / this.cell), Math.floor((z - this.z0) / this.cell)]; }
  center(i: number, j: number): [number, number] { return [this.x0 + (i + 0.5) * this.cell, this.z0 + (j + 0.5) * this.cell]; }
  inside(i: number, j: number) { return i >= 0 && j >= 0 && i < this.w && j < this.h; }
  isFree(i: number, j: number) { return this.inside(i, j) && !this.blocked[this.idx(i, j)]; }
  freeAt(x: number, z: number) { const [i, j] = this.toCell(x, z); return this.isFree(i, j); }
  clear() { this.blocked.fill(0); }
  blockRect(xa: number, za: number, xb: number, zb: number, inflate = 0) {
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) { const [x, z] = this.center(i, j); if (x > xa - inflate && x < xb + inflate && z > za - inflate && z < zb + inflate) this.blocked[this.idx(i, j)] = 1; }
  }
  blockCircle(cx: number, cz: number, r: number) {
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) { const [x, z] = this.center(i, j); if ((x - cx) ** 2 + (z - cz) ** 2 < r * r) this.blocked[this.idx(i, j)] = 1; }
  }
  nearestFree(x: number, z: number): [number, number] {
    let [ci, cj] = this.toCell(x, z); ci = Math.max(0, Math.min(this.w - 1, ci)); cj = Math.max(0, Math.min(this.h - 1, cj));
    if (this.isFree(ci, cj)) return [ci, cj];
    for (let r = 1; r < 30; r++) { let best: [number, number] | null = null, bd = 1e9;
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue; const i = ci + di, j = cj + dj; if (!this.isFree(i, j)) continue; const [px, pz] = this.center(i, j); const d = (px - x) ** 2 + (pz - z) ** 2; if (d < bd) { bd = d; best = [i, j]; } }
      if (best) return best; }
    return [ci, cj];
  }
  los(ax: number, az: number, bx: number, bz: number) {
    const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / (this.cell * 0.4));
    for (let k = 0; k <= n; k++) { const t = k / Math.max(1, n); if (!this.freeAt(ax + (bx - ax) * t, az + (bz - az) * t)) return false; }
    return true;
  }
  find(sx: number, sz: number, tx: number, tz: number): [number, number][] {
    const [si, sj] = this.nearestFree(sx, sz), [ti, tj] = this.nearestFree(tx, tz);
    const N = this.w * this.h, g = new Float32Array(N).fill(1e9), came = new Int32Array(N).fill(-1), open: number[] = [], closed = new Uint8Array(N);
    const s = this.idx(si, sj), t = this.idx(ti, tj); g[s] = 0; open.push(s);
    const hf = (k: number) => { const i = k % this.w, j = (k / this.w) | 0; return Math.hypot(i - ti, j - tj); };
    const f = new Float32Array(N).fill(1e9); f[s] = hf(s);
    while (open.length) {
      let bi = 0; for (let k = 1; k < open.length; k++) if (f[open[k]] < f[open[bi]]) bi = k;
      const cur = open.splice(bi, 1)[0]; if (cur === t) break; closed[cur] = 1;
      const ci = cur % this.w, cj = (cur / this.w) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue; const ni = ci + di, nj = cj + dj; if (!this.isFree(ni, nj)) continue;
        if (di && dj && (!this.isFree(ci + di, cj) || !this.isFree(ci, cj + dj))) continue;
        const nk = this.idx(ni, nj); if (closed[nk]) continue; const ng = g[cur] + (di && dj ? 1.414 : 1);
        if (ng < g[nk]) { g[nk] = ng; came[nk] = cur; f[nk] = ng + hf(nk); if (!open.includes(nk)) open.push(nk); }
      }
    }
    const pts: [number, number][] = []; let k = t; if (came[k] === -1 && k !== s) return [[tx, tz]];
    while (k !== -1) { const i = k % this.w, j = (k / this.w) | 0; pts.push(this.center(i, j)); k = came[k]; }
    pts.reverse(); pts[0] = [sx, sz];
    if (this.freeAt(tx, tz)) pts.push([tx, tz]);
    // string pull
    const out: [number, number][] = [pts[0]]; let a = 0;
    while (a < pts.length - 1) { let b = pts.length - 1; while (b > a + 1 && !this.los(pts[a][0], pts[a][1], pts[b][0], pts[b][1])) b--; out.push(pts[b]); a = b; }
    return out;
  }
}
