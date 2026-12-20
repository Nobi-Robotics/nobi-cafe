// Hand-drawn style vector icons for menu items (used in UI bubbles and on 3D items).
const OL = '#5a3d2b';
type Ctx = CanvasRenderingContext2D;
function rr(c: Ctx, x: number, y: number, w: number, h: number, r: number) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function fs(c: Ctx, fill: string, lw = 5) { c.fillStyle = fill; c.fill(); c.lineWidth = lw; c.strokeStyle = OL; c.stroke(); }
function ell(c: Ctx, x: number, y: number, rx: number, ry: number, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); }
function cup(c: Ctx, body: string, top: string, mug = true) {
  // saucer
  ell(c, 64, 104, 46, 11); fs(c, '#fffaf3');
  c.beginPath(); c.moveTo(28, 50); c.lineTo(36, 100); c.quadraticCurveTo(64, 110, 92, 100); c.lineTo(100, 50); c.closePath(); fs(c, body);
  if (mug) { c.beginPath(); c.arc(104, 70, 13, -1.2, 1.4); c.lineWidth = 6; c.strokeStyle = OL; c.stroke(); }
  ell(c, 64, 50, 36, 10); fs(c, top);
}
function glass(c: Ctx, liquid: string, extra?: (c: Ctx) => void) {
  c.beginPath(); c.moveTo(36, 24); c.lineTo(42, 108); c.quadraticCurveTo(64, 116, 86, 108); c.lineTo(92, 24); c.closePath();
  c.fillStyle = 'rgba(230,245,255,0.9)'; c.fill();
  c.beginPath(); c.moveTo(39, 46); c.lineTo(43, 106); c.quadraticCurveTo(64, 113, 85, 106); c.lineTo(89, 46); c.closePath(); c.fillStyle = liquid; c.fill();
  extra?.(c);
  c.beginPath(); c.moveTo(36, 24); c.lineTo(42, 108); c.quadraticCurveTo(64, 116, 86, 108); c.lineTo(92, 24); c.lineWidth = 5; c.strokeStyle = OL; c.stroke();
  ell(c, 64, 24, 28, 6); c.lineWidth = 4; c.stroke();
}
export const DRAW: Record<string, (c: Ctx) => void> = {
  matcha: c => { cup(c, '#fffaf3', '#9cc98a'); // latte heart
    c.beginPath(); c.moveTo(64, 56); c.bezierCurveTo(50, 46, 50, 40, 58, 42); c.bezierCurveTo(62, 43, 64, 46, 64, 48); c.bezierCurveTo(64, 46, 66, 43, 70, 42); c.bezierCurveTo(78, 40, 78, 46, 64, 56); c.fillStyle = '#fffaf3'; c.fill(); },
  strawberry: c => glass(c, '#f7b7c6', c => { c.fillStyle = '#e8566e'; ell(c, 64, 92, 9, 7); c.fill(); }),
  icedcoffee: c => glass(c, '#a8754d', c => { c.fillStyle = 'rgba(255,255,255,.85)'; rr(c, 50, 52, 14, 12, 3); c.fill(); rr(c, 66, 64, 13, 12, 3); c.fill(); c.fillStyle = '#efe2cc'; c.fillRect(40, 46, 48, 7); }),
  cocoa: c => { cup(c, '#f6c9d0', '#8b5a3c'); c.fillStyle = '#fffaf3'; rr(c, 50, 42, 10, 9, 3); c.fill(); rr(c, 64, 44, 10, 9, 3); c.fill(); c.strokeStyle = OL; c.lineWidth = 3; rr(c, 50, 42, 10, 9, 3); c.stroke(); rr(c, 64, 44, 10, 9, 3); c.stroke(); },
  ramune: c => { c.beginPath(); c.moveTo(52, 14); c.lineTo(76, 14); c.lineTo(76, 34); c.quadraticCurveTo(92, 46, 90, 64); c.lineTo(90, 108); c.quadraticCurveTo(64, 116, 38, 108); c.lineTo(38, 64); c.quadraticCurveTo(36, 46, 52, 34); c.closePath(); fs(c, '#a9dcef');
    c.fillStyle = '#d8f1fa'; ell(c, 64, 40, 9, 9); c.fill(); c.lineWidth = 3; c.stroke(); c.fillStyle = '#5fa8d8'; rr(c, 42, 70, 44, 18, 4); c.fill(); },
  shortcake: c => { c.beginPath(); c.moveTo(18, 78); c.lineTo(100, 56); c.lineTo(110, 76); c.lineTo(110, 100); c.lineTo(18, 104); c.closePath(); fs(c, '#fff3e2');
    c.fillStyle = '#f7b7c6'; c.fillRect(20, 86, 88, 6); c.beginPath(); c.moveTo(18, 78); c.lineTo(100, 56); c.lineTo(110, 76); c.lineTo(20, 80); c.closePath(); fs(c, '#fffaf3', 4);
    c.beginPath(); c.moveTo(62, 40); c.quadraticCurveTo(48, 58, 62, 66); c.quadraticCurveTo(78, 58, 62, 40); fs(c, '#e8566e', 4); c.fillStyle = '#7ab06a'; rr(c, 58, 34, 8, 8, 2); c.fill(); },
  purin: c => { ell(c, 64, 104, 46, 10); fs(c, '#fffaf3'); c.beginPath(); c.moveTo(34, 100); c.lineTo(42, 50); c.quadraticCurveTo(64, 40, 86, 50); c.lineTo(94, 100); c.quadraticCurveTo(64, 108, 34, 100); fs(c, '#fbd76a');
    c.beginPath(); c.moveTo(42, 50); c.quadraticCurveTo(64, 40, 86, 50); c.lineTo(84, 60); c.quadraticCurveTo(64, 52, 44, 60); c.closePath(); fs(c, '#a0602e', 4);
    ell(c, 64, 40, 12, 9); fs(c, '#fffaf3', 4); ell(c, 64, 28, 7, 7); fs(c, '#e8566e', 4); },
  taiyaki: c => { c.beginPath(); c.moveTo(18, 64); c.quadraticCurveTo(30, 30, 76, 40); c.lineTo(104, 24); c.lineTo(98, 64); c.lineTo(104, 104); c.lineTo(76, 88); c.quadraticCurveTo(30, 98, 18, 64); fs(c, '#e0a25a');
    c.fillStyle = OL; ell(c, 36, 58, 4, 4); c.fill(); c.lineWidth = 3; c.strokeStyle = '#b5773a'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(58 + i * 9, 64, 7, -1, 1); c.stroke(); } },
  dango: c => { c.lineWidth = 6; c.strokeStyle = '#c99a6b'; c.beginPath(); c.moveTo(24, 112); c.lineTo(104, 16); c.stroke(); c.lineWidth = 5; c.strokeStyle = OL;
    [['#f6b3c3', 44, 86], ['#fffaf3', 64, 62], ['#9fd28a', 84, 38]].forEach(([col, x, y]) => { ell(c, x as number, y as number, 17, 17); fs(c, col as string); }); },
  onigiri: c => { c.beginPath(); c.moveTo(64, 18); c.quadraticCurveTo(76, 20, 104, 84); c.quadraticCurveTo(108, 106, 86, 106); c.lineTo(42, 106); c.quadraticCurveTo(20, 106, 24, 84); c.quadraticCurveTo(52, 20, 64, 18); fs(c, '#fffaf3');
    rr(c, 44, 74, 40, 32, 4); fs(c, '#2f4a3a', 4); c.fillStyle = OL; ell(c, 54, 62, 3.5, 3.5); c.fill(); ell(c, 74, 62, 3.5, 3.5); c.fill(); c.fillStyle = '#f6b3c3'; ell(c, 46, 68, 5, 3); c.fill(); ell(c, 82, 68, 5, 3); c.fill(); },
  melonpan: c => { c.beginPath(); c.arc(64, 74, 44, Math.PI, 0); c.quadraticCurveTo(108, 98, 64, 98); c.quadraticCurveTo(20, 98, 20, 74); fs(c, '#f3d27a');
    c.save(); c.beginPath(); c.arc(64, 74, 42, Math.PI, 0); c.clip(); c.strokeStyle = '#d9a94a'; c.lineWidth = 3; for (let i = -4; i < 5; i++) { c.beginPath(); c.moveTo(64 + i * 14 - 30, 30); c.lineTo(64 + i * 14 + 30, 100); c.stroke(); c.beginPath(); c.moveTo(64 + i * 14 + 30, 30); c.lineTo(64 + i * 14 - 30, 100); c.stroke(); } c.restore(); },
  pancake: c => { ell(c, 64, 106, 48, 10); fs(c, '#fffaf3'); for (let i = 0; i < 3; i++) { rr(c, 26, 76 - i * 22, 76, 26, 13); fs(c, '#f3c98a'); }
    rr(c, 52, 26, 24, 12, 3); fs(c, '#fbe7a1', 4); c.fillStyle = '#c98a3a'; c.beginPath(); c.moveTo(30, 40); c.quadraticCurveTo(40, 60, 34, 72); c.lineTo(40, 72); c.quadraticCurveTo(46, 56, 38, 40); c.fill(); },
  parfait: c => { glass(c, '#bfe3a8', c => { c.fillStyle = '#fffaf3'; c.fillRect(40, 70, 48, 12); c.fillStyle = '#9cc98a'; c.fillRect(42, 84, 44, 12); });
    ell(c, 64, 18, 22, 16); fs(c, '#fffaf3', 4); c.fillStyle = OL; ell(c, 48, 6, 7, 7); c.fill(); ell(c, 80, 6, 7, 7); c.fill(); ell(c, 56, 18, 4, 5); c.fill(); ell(c, 72, 18, 4, 5); c.fill(); },
  chai: c => { // clay kulhad with steam
    c.beginPath(); c.moveTo(34, 50); c.lineTo(44, 106); c.quadraticCurveTo(64, 114, 84, 106); c.lineTo(94, 50); c.closePath(); fs(c, '#c8774a');
    ell(c, 64, 50, 30, 9); fs(c, '#d8a273'); c.strokeStyle = '#e8c9a8'; c.lineWidth = 4; c.beginPath(); c.moveTo(42, 70); c.lineTo(86, 70); c.stroke();
    c.strokeStyle = '#c9b8a8'; c.lineWidth = 4; for (const x of [54, 70]) { c.beginPath(); c.moveTo(x, 36); c.bezierCurveTo(x - 8, 26, x + 8, 20, x, 10); c.stroke(); } },
  lassi: c => glass(c, '#fbcf5f', c => { c.fillStyle = '#fff3d6'; c.fillRect(40, 46, 48, 10); c.fillStyle = '#e8762c'; ell(c, 56, 50, 3, 3); c.fill(); ell(c, 70, 48, 3, 3); c.fill(); c.fillStyle = '#7ab06a'; ell(c, 62, 52, 4, 2.5); c.fill(); }),
  samosa: c => { ell(c, 64, 104, 46, 10); fs(c, '#fffaf3'); c.beginPath(); c.moveTo(64, 22); c.quadraticCurveTo(70, 22, 104, 96); c.quadraticCurveTo(64, 108, 24, 96); c.quadraticCurveTo(58, 22, 64, 22); fs(c, '#e3a64f');
    c.strokeStyle = '#c4843a'; c.lineWidth = 3; c.beginPath(); c.moveTo(64, 30); c.lineTo(64, 98); c.stroke(); c.fillStyle = '#7ab06a'; ell(c, 92, 104, 10, 5); c.fill(); },
  filtercoffee: c => { c.beginPath(); c.moveTo(22, 92); c.lineTo(28, 112); c.lineTo(100, 112); c.lineTo(106, 92); c.closePath(); fs(c, '#d6dde4'); // dabara
    c.beginPath(); c.moveTo(42, 30); c.lineTo(48, 98); c.lineTo(80, 98); c.lineTo(86, 30); c.closePath(); fs(c, '#e8edf2'); ell(c, 64, 30, 22, 6); fs(c, '#c99a6b', 4); c.fillStyle = '#fff3e2'; ell(c, 64, 29, 14, 3); c.fill();
    c.strokeStyle = '#b7c2cc'; c.lineWidth = 3; c.beginPath(); c.moveTo(46, 50); c.lineTo(82, 50); c.stroke(); },
  jalebi: c => { ell(c, 64, 102, 48, 12); fs(c, '#fffaf3'); c.strokeStyle = '#f08a1c'; c.lineWidth = 9; c.lineCap = 'round';
    for (const [cx, cy, r] of [[46, 74, 22], [82, 70, 20]] as const) { c.beginPath(); for (let a = 0; a < 14; a += 0.2) { const rr = r * (1 - a / 16); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.75; a ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } },
  nimbu: c => glass(c, '#e9f5c9', c => { ell(c, 66, 32, 14, 14); c.fillStyle = '#f3e36a'; c.fill(); c.lineWidth = 3; c.strokeStyle = OL; c.stroke(); c.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y] of [[54, 70], [70, 84], [62, 96]]) { ell(c, x, y, 3, 3); c.fill(); } }),
  vadapav: c => { ell(c, 64, 84, 44, 26); fs(c, '#f3c98a'); rr(c, 22, 66, 84, 16, 8); fs(c, '#c9893a', 4); c.fillStyle = '#7ab06a'; rr(c, 26, 62, 76, 6, 3); c.fill();
    c.beginPath(); c.arc(64, 66, 42, Math.PI, 0); c.quadraticCurveTo(106, 70, 64, 70); c.quadraticCurveTo(22, 70, 22, 66); fs(c, '#f6d29a'); c.fillStyle = '#3f8a3a'; c.beginPath(); c.moveTo(96, 40); c.quadraticCurveTo(112, 30, 108, 16); c.lineTo(104, 18); c.quadraticCurveTo(104, 30, 92, 38); c.fill(); },
  gulabjamun: c => { c.beginPath(); c.moveTo(18, 62); c.quadraticCurveTo(64, 132, 110, 62); c.closePath(); fs(c, '#c9d3dc'); ell(c, 64, 62, 46, 12); fs(c, '#e6b25a');
    for (const [x, y] of [[48, 58], [76, 58], [62, 50]]) { ell(c, x, y, 15, 13); fs(c, '#8b3a22', 4); c.fillStyle = 'rgba(255,255,255,.6)'; ell(c, x - 4, y - 5, 4, 3); c.fill(); } },
  kulfi: c => { c.lineWidth = 6; c.strokeStyle = '#c99a6b'; c.beginPath(); c.moveTo(64, 112); c.lineTo(64, 84); c.stroke(); c.beginPath(); c.moveTo(44, 20); c.quadraticCurveTo(64, 12, 84, 20); c.lineTo(76, 88); c.quadraticCurveTo(64, 94, 52, 88); c.closePath(); fs(c, '#fbe7b8');
    c.fillStyle = '#7ab06a'; for (const [x, y] of [[56, 30], [68, 40], [60, 54], [72, 64]]) { rr(c, x, y, 7, 4, 2); c.fill(); } c.fillStyle = '#e8762c'; ell(c, 66, 26, 3, 2); c.fill(); },
  thali: c => { ell(c, 64, 70, 56, 40); fs(c, '#d6dde4'); ell(c, 64, 70, 48, 32); c.lineWidth = 3; c.strokeStyle = '#b7c2cc'; c.stroke();
    [['#f3c34a', 40, 52], ['#c9542a', 64, 44], ['#7ab06a', 88, 52]].forEach(([col, x, y]) => { ell(c, x as number, y as number, 12, 9); fs(c, col as string, 3); });
    ell(c, 56, 82, 22, 12); fs(c, '#fffaf3', 3); ell(c, 86, 82, 12, 10); fs(c, '#e6b25a', 3); },
  dishes: c => { ell(c, 64, 92, 46, 14); fs(c, '#fffaf3'); ell(c, 64, 80, 36, 11); fs(c, '#efe6d8'); c.beginPath(); c.moveTo(44, 46); c.lineTo(48, 76); c.quadraticCurveTo(64, 82, 80, 76); c.lineTo(84, 46); c.closePath(); fs(c, '#fffaf3'); ell(c, 64, 46, 20, 6); fs(c, '#e6d9c4', 4); },
  heart: c => { c.beginPath(); c.moveTo(64, 108); c.bezierCurveTo(10, 70, 14, 24, 46, 24); c.bezierCurveTo(56, 24, 62, 32, 64, 40); c.bezierCurveTo(66, 32, 72, 24, 82, 24); c.bezierCurveTo(114, 24, 118, 70, 64, 108); fs(c, '#f2899e'); c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, 40, 44, 8, 6, -0.6); c.fill(); },
  coin: c => { ell(c, 64, 64, 44, 44); fs(c, '#f7d46a'); ell(c, 64, 64, 30, 30); c.lineWidth = 4; c.strokeStyle = '#d9a83a'; c.stroke(); c.fillStyle = '#c98a2a'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('¥', 64, 66); },
};
const urlCache: Record<string, string> = {};
export function iconURL(id: string, size = 128) {
  const k = id + size; if (urlCache[k]) return urlCache[k];
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const c = cv.getContext('2d')!;
  c.scale(size / 128, size / 128); c.lineJoin = 'round'; c.lineCap = 'round';
  (DRAW[id] ?? DRAW.heart)(c);
  return (urlCache[k] = cv.toDataURL());
}
