import * as THREE from 'three';
import { welcome } from './welcome';
import { createLens } from './lens';
import './style.css';
import { World } from './world';
import { Game } from './game';
import { UI } from './ui';
import { audio } from './audio';
import { load, fresh, store, wipe, addPhoto } from './save';
import type { MapId } from './data';

const app = document.getElementById('app')!;
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
renderer.domElement.className = 'gl'; app.appendChild(renderer.domElement);

let save = load() ?? fresh(); if (!save.map) save.map = 'japan';
const world = new World(save.map);
const camera = new THREE.PerspectiveCamera(28, 1, 0.5, 200);
const ui = new UI(app);
let game = new Game(world, save, ui);
function moveCafe(k: MapId, auto = true) { save.map = k; store(save); try { if (auto) sessionStorage.setItem('nobi-auto', '1'); } catch { } location.reload(); }
game.onMove = k => moveCafe(k);

const lens = createLens(renderer, camera, world.scene);

// Camera rig
const rig = { target: new THREE.Vector3(0, 0.68, 0.05), dist: 20, az: 0.52, el: 0.69, wantDist: 20, title: true };
function fitDist() { const a = camera.aspect; return a < 0.8 ? Math.min(48, 21.2 / a) : Math.max(17.5, 22.2 / a); }
const portrait = () => camera.aspect < 0.8;
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  // Cap the off-screen buffers on large Retina displays.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, save.settings.fx ? 2 : 1.25, Math.sqrt(3600000 / (w*h))));
  renderer.setSize(w, h); lens.resize(save.settings.fx); camera.aspect = w / h; camera.updateProjectionMatrix();
  rig.wantDist = fitDist(); ui.setCamera(camera, w, h);
}
window.addEventListener('resize', resize); resize(); rig.dist = rig.wantDist;
const camPos = new THREE.Vector3(), focusPoint = new THREE.Vector3();
function updateCamera(dt: number, t: number) {
  let az = portrait() ? 1.08 : rig.az, el = portrait() ? 0.81 : rig.el, dist = rig.dist, target = rig.target.clone();
  if (portrait() && !rig.title) target.lerp(new THREE.Vector3(game.pos.x, 0.3, game.pos.y), 0.12);
  if (rig.title) {
    const tall = camera.aspect < .91;
    dist = tall ? Math.max(3.35,2.19/camera.aspect) : Math.max(2.77,4.12/camera.aspect);
    az = .025*Math.sin(t*.5); el = .235;
    target.set(1.53-(tall ? 0 : .097*dist*camera.aspect), tall ? .96 : .767, .5);
  }
  // Cut away the tall entry sign when it would cover the service aisle.
  world.entry.visible = game.selfie || !portrait();
  const want = new THREE.Vector3(target.x + Math.sin(az) * Math.cos(el) * dist, target.y + Math.sin(el) * dist, target.z + Math.cos(az) * Math.cos(el) * dist);
  if (game.selfie) {
    const p = game.pos, y = game.yaw; const f = new THREE.Vector3(Math.sin(y), 0, Math.cos(y)), r = new THREE.Vector3(Math.cos(y), 0, -Math.sin(y));
    want.set(p.x, 0, p.y).addScaledVector(f, 3.4).addScaledVector(r, -0.7).setY(1.35); target.set(p.x, 0.75, p.y).addScaledVector(r, 0.25);
  }
  if (rig.title) {camPos.copy(want); lookT.copy(target);}
  camPos.lerp(want, Math.min(1, dt * (game.selfie ? 4 : 2.5))); camera.position.copy(camPos);
  lookT.lerp(target, Math.min(1, dt * 4)); camera.lookAt(lookT);
  camera.fov += ((game.selfie ? 38 : 28) - camera.fov) * Math.min(1, dt * 4); camera.updateProjectionMatrix();
  rig.dist += (rig.wantDist - rig.dist) * Math.min(1, dt * 3);
}
const lookT = new THREE.Vector3(0, 0.68, 0.05); camPos.set(14, 12, 16);

// input: tap / drag-pan / pinch-zoom / wheel
const ray = new THREE.Raycaster(); const ptrs = new Map<number, { x: number; y: number; sx: number; sy: number; t: number }>(); let pinch0 = 0, dist0 = 0;
renderer.domElement.addEventListener('pointerdown', e => { ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }); if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); dist0 = rig.wantDist; } });
renderer.domElement.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); rig.wantDist = THREE.MathUtils.clamp(dist0 * pinch0 / Math.max(1, d), 9, 48); return; }
  if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 10 && !rig.title && !game.selfie) { // pan on the ground plane
    const k = rig.dist * 0.0016; const caz = portrait() ? 1.08 : rig.az; const r = new THREE.Vector3(Math.cos(caz), 0, -Math.sin(caz)), f = new THREE.Vector3(Math.sin(caz), 0, Math.cos(caz));
    rig.target.addScaledVector(r, -dx * k).addScaledVector(f, -dy * k); rig.target.x = THREE.MathUtils.clamp(rig.target.x, -5, 7); rig.target.z = THREE.MathUtils.clamp(rig.target.z, -4, 4);
  }
});
const up = (e: PointerEvent) => {
  const p = ptrs.get(e.pointerId); ptrs.delete(e.pointerId); if (!p || ptrs.size) return;
  if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 10 || performance.now() - p.t > 600) return;
  const m = new THREE.Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1); ray.setFromCamera(m, camera);
  const hit = ray.intersectObjects(world.hits.filter(o => o.visible && (o.parent?.visible ?? true)), false)[0];
  if (hit) { const k = hit.object.userData.kind; game.tap(k, k === 'table' ? hit.object.userData.table : k === 'slot' ? hit.object.userData.slot : null, hit.point); }
};
renderer.domElement.addEventListener('pointerup', up); renderer.domElement.addEventListener('pointercancel', e => ptrs.delete(e.pointerId));
renderer.domElement.addEventListener('wheel', e => { e.preventDefault(); rig.wantDist = THREE.MathUtils.clamp(rig.wantDist * (1 + e.deltaY * 0.001), 9, 48); }, { passive: false });
window.addEventListener('keydown', e => {
  if (paused || !game.running || game.selfie || game.latte || e.altKey || e.metaKey || e.ctrlKey || app.querySelector('.modal')) return;
  if (e.code === 'Space' && game.gripCtx) {
    e.preventDefault();
    if (!e.repeat) game.squeeze(true);
  }
  if (e.repeat) return;
  if (e.code === 'Escape') game.cancelGrip();
  if (e.code === 'KeyE') game.followSuggestion();
  if (e.code === 'KeyF' && !game.gripCtx) (ui.hudEl.querySelector('.rb.dash') as HTMLElement)?.click();
});
window.addEventListener('keyup', e => { if (e.code === 'Space' && !paused) game.squeeze(false); });
window.addEventListener('blur', () => { if (game.gripCtx?.holding) game.cancelGrip(); });

// ui wiring
ui.onStep = () => game.followSuggestion();
ui.onCancelGrip = () => game.cancelGrip();
ui.onSqueeze = d => game.squeeze(d);
ui.onDash = on => (game.dash = on);
ui.onMenu = () => { if (game.gripCtx?.holding) game.cancelGrip(); paused = true; const m = ui.pause(save, applySettings, () => { paused = false; toTitle(); }); const obs = new MutationObserver(() => { if (!m.isConnected) { paused = false; obs.disconnect(); } }); obs.observe(app, { childList: true }); };
ui.onSelfie = () => {
  if (game.selfie || game.gripCtx) return; game.selfie = true; audio.beep('cubby');
  const f = ui.selfieUI(() => { audio.shutter(); const url = capture(); const fl = document.createElement('div'); fl.className = 'flash'; app.appendChild(fl); setTimeout(() => fl.remove(), 500); f.remove(); game.selfie = false; const ok = addPhoto(url); ui.photo(url, ok); }, () => { f.remove(); game.selfie = false; });
};
let lastFX = save.settings.fx;
function applySettings() { if (lastFX !== save.settings.fx) { resize(); lastFX = save.settings.fx; } audio.setMusic(save.settings.music); audio.setSfx(save.settings.sfx); store(save); }
let paused = false;

function capture() {
  lens.render(3.45); const src = renderer.domElement; const W = src.width, H = src.height; const s = Math.min(W, H) * 0.86;
  const out = document.createElement('canvas'); out.width = 560; out.height = 640; const c = out.getContext('2d')!;
  c.fillStyle = '#fffaf3'; c.fillRect(0, 0, 560, 640); c.drawImage(src, (W - s) / 2, (H - s) / 2, s, s, 24, 24, 512, 512);
  c.fillStyle = '#5a3d2b'; c.font = 'bold 30px "Hiragino Maru Gothic ProN","Arial Rounded MT Bold",sans-serif'; c.textAlign = 'center'; c.fillText(`Nobi Café · Day ${save.day}`, 280, 590);
  c.fillStyle = '#d8352a'; c.beginPath(); c.arc(60, 588, 12, 0, 7); c.fill();
  return out.toDataURL('image/jpeg', 0.86);
}

function toTitle() {
  // reset scene state, show title
  if (game.running) { game.running = false; }
  location.reload();
}
function start(freshGame: boolean, map?: MapId) {
  welcomeScene?.close(); welcomeScene=undefined;
  if (freshGame) { wipe(); save = fresh(); save.map = map ?? 'japan'; if (save.map !== world.theme) { moveCafe(save.map); return; } world.scene.remove(game.cubby.root); game = new Game(world, save, ui); game.onMove = k => moveCafe(k); }
  rig.title = false; applySettings(); store(save); game.updateHud();
  setTimeout(() => game.morning(), 500);
}

let welcomeScene: ReturnType<typeof welcome> | undefined;
world.drawMona([], 'happy'); world.setTime(0.2);
let auto = false; try { auto = sessionStorage.getItem('nobi-auto') === '1'; sessionStorage.removeItem('nobi-auto'); } catch { }
if (auto && load()) { rig.title = false; applySettings(); game.updateHud(); setTimeout(() => game.morning(), 400); }
else { welcomeScene=welcome(game); ui.title(!!load(), start, save.map, k => moveCafe(k, false)); }

let last = performance.now(), t = 0, frames = 0, slow = 0;
function loop(now: number) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
  if (!paused) { const n = (window as any).__steps || 1; for (let k = 0; k < n; k++) { game.update(dt); world.update(dt, t); } }
  welcomeScene?.update(t);
  updateCamera(dt, t);
  lens.render(rig.title ? camera.position.distanceTo(focusPoint.copy(game.cubby.root.position).setY(.92))-.16 : game.selfie ? 3.45 : 0);
  // auto-lower quality on slow devices
  frames++; if (dt > 1 / 32) slow++; if (frames === 240 && slow > 120 && save.settings.fx) { save.settings.fx = lastFX = false; resize(); ui.toast('Switched to lighter graphics for smoother play'); }
}
requestAnimationFrame(loop);
(window as any).__game = () => game; (window as any).__world = world;
