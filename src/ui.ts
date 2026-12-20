// HTML overlay UI: HUD, bubbles, grip meter, latte art, screens (title, morning, summary, letters, shop, album, settings, selfie).
import * as THREE from 'three';
import { symbol, logo, postcard } from './illustrations';
import { iconURL } from './icons';
import { STAMP_GOAL, STAMP_REWARD, MENU, MENU_BY_ID, SHOP, REGULARS, Regular, DayInfo, MAPS, MapId, itemMap } from './data';
import type { Held, Game } from './game';
import type { SaveData } from './save';
import { album } from './save';
import { audio } from './audio';

const h = (tag: string, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

export class UI {
  root: HTMLElement; layer: HTMLElement; hudEl: HTMLElement; cam!: THREE.Camera; W = 1; H = 1;
  els: Record<string, HTMLElement> = {}; gripEl!: HTMLElement; onSqueeze: (down: boolean) => void = () => {};
  onStep = () => {};
  onCancelGrip = () => {};
  onSelfie: () => void = () => {}; onDash: (on: boolean) => void = () => {}; onMenu: () => void = () => {};
  constructor(root: HTMLElement) {
    this.root = root; this.layer = h('div', 'layer'); root.appendChild(this.layer);
    this.hudEl = h('div', 'hud hidden'); root.appendChild(this.hudEl);
    this.hudEl.innerHTML = `
      <div class="top"><div class="pill day"><span class="ring"><i></i></span><span class="dtxt"></span></div>
        <div class="combo hidden"><span class="kairo">🐼</span><b>×1</b><i><u></u></i></div>
        <div class="pill money"><img src="${iconURL('coin', 64)}"><b class="coins">0</b><img src="${iconURL('heart', 64)}"><b class="hearts">0</b></div></div>
      <div class="bottom"><div class="carry"><div class="slot hand" data-i="0"></div><div class="slot hand" data-i="1"></div><div class="pocket"></div>
        <div class="wobble hidden"><i></i><span>slosh</span></div></div>
        <div class="btns"><button class="rb dash" title="Dash" aria-label="Dash">${symbol("dash")}</button><button class="rb snap" title="Selfie" aria-label="Selfie">${symbol("camera")}</button><button class="rb menu" title="Menu" aria-label="Menu">${symbol("menu")}</button></div></div>
      <div class="stamps" title="Every ${STAMP_GOAL} happy guests earn ¥${STAMP_REWARD} today"></div>
      <button class="step hidden" aria-live="polite" aria-keyshortcuts="E"></button>`;
    const q = (s: string) => this.hudEl.querySelector(s) as HTMLElement;
    this.els = { dtxt: q('.dtxt'), ring: q('.ring i'), coins: q('.coins'), hearts: q('.hearts'), carry: q('.carry'), pocket: q('.pocket'), wobble: q('.wobble'), combo: q('.combo'), step: q('.step'), stamps: q('.stamps') };
    q('.step').onclick = () => this.onStep();
    q('.dash').onclick = () => { const on = !q('.dash').classList.contains('on'); q('.dash').classList.toggle('on', on); this.onDash(on); audio.click(); };
    q(".snap").onclick = () => this.onSelfie(); q('.menu').onclick = () => this.onMenu();
    // grip panel
    this.gripEl = h('div', 'grip hidden', `
      <img class="gi" alt=""><strong class="item-name"></strong><button class="cancel-grip" aria-label="Leave on counter">×</button>
      <div class="meter"><div class="band"></div><div class="needle"></div></div>
      <button class="squeeze">Hold to squeeze</button>
      <div class="gtip">Release in the green zone <kbd>Space</kbd></div>`);
    root.appendChild(this.gripEl);
    const sq = this.gripEl.querySelector('.squeeze') as HTMLElement;
    (this.gripEl.querySelector('.cancel-grip') as HTMLElement).onclick = () => this.onCancelGrip();
    sq.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      e.preventDefault();
      sq.setPointerCapture(e.pointerId);
      this.onSqueeze(true);
    };
    sq.onpointerup = e => { if (sq.hasPointerCapture(e.pointerId)) this.onSqueeze(false); };
    sq.onpointercancel = () => this.onCancelGrip();
  }
  setCamera(cam: THREE.Camera, W: number, H: number) { this.cam = cam; this.W = W; this.H = H; }
  project(v: THREE.Vector3) { const p = v.clone().project(this.cam); return { x: (p.x * 0.5 + 0.5) * this.W, y: (-p.y * 0.5 + 0.5) * this.H, vis: p.z < 1 }; }
  place(el: HTMLElement, v: THREE.Vector3) { const p = this.project(v); el.style.transform = `translate(${p.x}px, ${p.y}px)`; }
  icon(id: string) { return iconURL(id, 96); }
  bubble() { const b = h('button', 'bubble'); this.layer.appendChild(b); return b; }
  hud(on: boolean) { this.hudEl.classList.toggle('hidden', !on); }
  setMoney(c: number, hearts: number) { this.els.coins.textContent = String(c); this.els.hearts.textContent = String(hearts); }
  setClock(day: number, frac: number, w?: string) {
    const mins = 9 * 60 + Math.floor(frac * 9 * 60); const hh = Math.floor(mins / 60), mm = mins % 60;
    const icon = w === 'rain' ? '☔' : w === 'petals' ? '🌸' : frac > 0.75 ? '🌙' : '☀️';
    const t = `Day ${day} · ${hh}:${String(mm).padStart(2, '0')} ${icon}`; if (this.els.dtxt.textContent !== t) this.els.dtxt.textContent = t;
    this.els.ring.style.setProperty('--p', String(frac));
  }
  setCombo(n: number, frac: number) { const c = this.els.combo; c.classList.toggle('hidden', n < 2); if (n >= 2) { (c.querySelector('b') as HTMLElement).textContent = '×' + n; (c.querySelector('u') as HTMLElement).style.width = Math.max(0, frac * 100) + '%'; } }
  setHands(hands: (Held | null)[], pocket: Held[], cap: number) {
    this.hudEl.querySelectorAll('.slot.hand').forEach((s, i) => { const it = hands[i]; (s as HTMLElement).innerHTML = it ? `<img src="${this.icon(it.id)}">${it.q < 0.95 && !it.dishes ? '<em>' + Math.round(it.q * 100) + '%</em>' : ''}` : `<span>${i ? 'R' : 'L'}</span>`; s.classList.toggle('full', !!it); });
    this.els.pocket.innerHTML = Array.from({ length: cap }, (_, i) => pocket[i] ? `<i><img src="${this.icon(pocket[i].id)}"></i>` : '<i></i>').join('');
  }
  setWobble(v: number | null) { const w = this.els.wobble; w.classList.toggle('hidden', v === null); if (v !== null) { const i = w.querySelector('i') as HTMLElement; i.style.width = Math.round(v * 100) + '%'; i.style.background = v < 0.6 ? '#9fd28a' : v < 0.85 ? '#f5c86a' : '#f2899e'; } }
  toast(msg: string) { this.root.querySelector('.toast')?.remove(); const t = h('div', 'toast', msg); this.root.appendChild(t); setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3200); }
  nextStep(label: string, detail: string, icon?: string, active = false) {
    const el = this.els.step as HTMLButtonElement;
    const key = [label, detail, icon, active].join('|');
    if (el.dataset.key === key) return;
    el.dataset.key = key;
    el.classList.toggle('hidden', !label);
    el.disabled = !active;
    if (!label) return;
    const art = icon === '!' ? '<b>!</b>' : icon ? `<img alt="" src="${this.icon(icon)}">` : '';
    el.innerHTML = `${art}<span>${label}<small>${detail}</small></span>${active ? '<kbd>E</kbd><i>›</i>' : ''}`;
  }
  private stampTimer?: number;
  stamps(happy: number) {
    clearTimeout(this.stampTimer);
    const full = happy > 0 && happy % STAMP_GOAL === 0;
    const count = full ? STAMP_GOAL : happy % STAMP_GOAL;
    const el = this.els.stamps;
    el.classList.toggle('complete', full);
    el.setAttribute('aria-label', `${count} of ${STAMP_GOAL} happy guests for ¥${STAMP_REWARD}`);
    el.innerHTML = Array.from({length:STAMP_GOAL}, (_,i) =>
      `<span class="${i<count?'filled':''}">${i<count ? `<img alt="" src="${this.icon('heart')}">` : '♡'}</span>`).join('') +
      `<b>+¥${STAMP_REWARD}</b>`;
    if (full) this.stampTimer = window.setTimeout(() => this.stamps(0), 1800);
  }
  popupWorld(v: THREE.Vector3, text: string, cls = '') { const p = this.project(v); const e = h('div', 'popup ' + cls, text); e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; this.layer.appendChild(e); setTimeout(() => e.remove(), 1600); }
  drip(v: THREE.Vector3) { const p = this.project(v); const e = h('div', 'drip'); e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; this.layer.appendChild(e); setTimeout(() => e.remove(), 700); }
  marker(x: number, z: number) { const p = this.project(new THREE.Vector3(x, 0.08, z)); const e = h('div', 'marker'); e.style.left = p.x + 'px'; e.style.top = p.y + 'px'; this.layer.appendChild(e); setTimeout(() => e.remove(), 700); }
  showGrip(id: string, band: [number, number]) {
    const g = this.gripEl;
    (g.querySelector('.gi') as HTMLImageElement).src = this.icon(id);
    g.querySelector('.item-name').textContent = MENU_BY_ID[id].name;
    const b = g.querySelector('.band') as HTMLElement;
    b.style.left = band[0] * 100 + '%'; b.style.width = (band[1] - band[0]) * 100 + '%';
    this.setGrip(0, 'Hold to squeeze');
    g.classList.remove('hidden');
    this.nextStep('', '');
  }
  setGrip(p: number, text: string) {
    (this.gripEl.querySelector('.needle') as HTMLElement).style.left = p * 100 + '%';
    const button = this.gripEl.querySelector('.squeeze');
    if (button.textContent !== text) {
      button.textContent = text;
      button.classList.toggle('release', text === 'Release now!');
    }
  }
  hideGrip() { this.gripEl.classList.add('hidden'); }
  artButton(cb: () => void) { const b = h('button', 'artbtn', '✍️'); b.title = 'Latte art'; b.onclick = e => { e.stopPropagation(); cb(); }; this.layer.appendChild(b); return b; }

  // ------------------------------------------------------------ modal helpers
  modal(cls: string, html: string) { const m = h('div', 'modal ' + cls, `<div class="card">${html}</div>`); this.root.appendChild(m); requestAnimationFrame(() => m.classList.add('in')); return m; }
  close(m: HTMLElement) { m.classList.remove('in'); setTimeout(() => m.remove(), 250); }

  mapPicker(current: MapId, onPick: (m: MapId) => void, title = 'Where is your café?') {
    const card = (k: MapId) => `<button class="mapcard ${k} ${k === current ? 'on' : ''}" data-m="${k}"><span class="mart">${postcard(k === "india")}</span><b>${MAPS[k].name}</b><small>${MAPS[k].local} · ${MAPS[k].place}</small><i>${MAPS[k].blurb}</i></button>`;
    const d = this.modal('maps', `<h2>${title}</h2><div class="mapgrid">${card('japan')}${card('india')}</div><p class="soft">Coins, upgrades, decor and Cubby's outfits come with you. Each place has its own menu, regulars and story.</p><button class="ghost close">Back</button>`);
    d.querySelectorAll('.mapcard').forEach(b => (b as HTMLElement).onclick = () => { audio.click(); this.close(d); onPick((b as HTMLElement).dataset.m as MapId); });
    (d.querySelector('.close') as HTMLElement).onclick = () => this.close(d);
  }
  title(hasSave: boolean, onPlay: (fresh: boolean, map?: MapId) => void, map: MapId = 'japan', onSwitch?: (m: MapId) => void) {
    const M = MAPS[map];
    const m = h('div', 'title-screen', `
      <div class="welcome">
        ${logo(map==='india',M.local)}
        <div class="tbtns">
          <button class="big ${hasSave?'go':'new'}">${symbol('play')}${hasSave?'Continue':'Open the café'}</button>
          ${hasSave ? `<div class="secondary"><button class="ghost where">${symbol('pin')}${M.place}</button><button class="ghost new">New café</button></div>` : ''}
        </div>
      </div>
      <p class="credit">Nobi Robotics</p>`);
    this.root.appendChild(m);
    const go = (fresh: boolean, mp?: MapId) => { audio.start(); audio.chirin(); m.classList.add('out'); setTimeout(() => m.remove(), 600); onPlay(fresh, mp); };
    (m.querySelector('.where') as HTMLElement | null)?.addEventListener('click', () => this.mapPicker(map, k => { if (k !== map) onSwitch?.(k); }, 'Move the café?'));
    (m.querySelector('.go') as HTMLElement | null)?.addEventListener('click', () => go(false));
    (m.querySelector('.new') as HTMLElement).addEventListener('click', () => {
      if (!hasSave) return this.mapPicker(map, k => go(true, k));
      const d = this.modal('confirm', `<h2>Start a new café?</h2><p>Your current café, coins and letters will be erased.</p><div class="row"><button class="ghost no">Keep playing</button><button class="big yes">Start fresh</button></div>`);
      (d.querySelector('.no') as HTMLElement).onclick = () => this.close(d); (d.querySelector('.yes') as HTMLElement).onclick = () => { this.close(d); this.mapPicker(map, k => go(true, k)); }; });
  }
  morning(day: number, di: DayInfo, unlocks: string[], onOpen: () => void, map: MapId = 'japan') {
    const w = di.weather === 'rain' ? '☔ Rainy' : di.weather === 'petals' ? (map === 'india' ? '🪔 Festival' : '🌸 Petal storm') : '☀️ Sunny';
    const m = this.modal('morning', `<div class="kicker">Day ${day} · ${w}</div><div class="place">📍 ${MAPS[map].place}</div><h2>${di.title}</h2><div class="jp">${di.jp}</div><p>${di.brief}</p>
      ${unlocks.length ? '<ul class="unl">' + unlocks.map(u => `<li>✨ ${u}</li>`).join('') + '</ul>' : ''}<button class="big">Flip the sign to OPEN</button>`);
    (m.querySelector('button') as HTMLElement).onclick = () => { audio.start(); audio.click(); this.close(m); onOpen(); };
  }
  summary(day: number, st: any, stars: number, onNext: () => void) {
    const sx = '★'.repeat(stars) + '<span class="off">' + '★'.repeat(5 - stars) + '</span>';
    const m = this.modal('summary', `<div class="kicker">Day ${day} · closing time 🌙</div><h2>Thanks for today!</h2><div class="stars">${sx}</div>
      <div class="grid"><div><b>${st.served}</b>served</div><div><b>¥${st.sales + st.tips + st.bonus}</b>earned</div><div><b>${st.happy}</b>happy guests</div>
      <div><b>${st.perfect}</b>perfect grips</div><div><b>${st.arts}</b>latte arts</div><div><b>${st.bestCombo || '-'}</b>best combo</div></div>
      ${st.bonus ? `<p class="stamp-pay">♥ Stamp cards earned ¥${st.bonus} of your total</p>` : ''}
      ${st.grumpy ? `<p class="soft">${st.grumpy} guest${st.grumpy > 1 ? 's' : ''} left waiting too long.</p>` : '<p class="soft">Nobody left grumpy. Perfect service ♡</p>'}
      <button class="big">Good night ~</button>`);
    audio.fanfare(); (m.querySelector('button') as HTMLElement).onclick = () => { audio.click(); this.close(m); onNext(); };
  }
  letter(reg: Regular, text: string, gift: string | undefined, onClose: () => void) {
    const m = this.modal('letter', `<div class="env">💌</div><div class="paper">${text.replace(/\n/g, '<br>')}</div>${gift ? `<div class="gift">🎁 Gift: <b>${gift}</b></div>` : ''}<button class="big">Keep it ♡</button>`);
    audio.heart(); (m.querySelector('button') as HTMLElement).onclick = () => { this.close(m); onClose(); };
    void reg;
  }
  shop(save: SaveData, game: Game, onDone: () => void, onMove?: (m: MapId) => void) {
    const map: MapId = save.map ?? 'japan';
    let tab: 'menu' | 'upgrade' | 'decor' | 'style' | 'friends' = 'menu';
    const m = this.modal('shop', `<div class="shophead"><h2>Night shop</h2><div class="pill money"><img src="${iconURL('coin', 64)}"><b class="sc"></b></div></div>
      <div class="tabs">${[['menu', 'Menu'], ['upgrade', 'Upgrades'], ['decor', 'Decor'], ['style', 'Cubby'], ['friends', 'Regulars']].map(([k, n]) => `<button data-t="${k}">${n}</button>`).join('')}</div>
      <div class="items"></div><div class="row"><button class="ghost alb">📷 Album</button><button class="ghost mv">📍 ${MAPS[map].place}</button><button class="big next">Open Day ${save.day} →</button></div>`);
    const list = m.querySelector('.items') as HTMLElement;
    const render = () => {
      (m.querySelector('.sc') as HTMLElement).textContent = String(save.coins);
      m.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', (b as HTMLElement).dataset.t === tab));
      let rows: string[] = [];
      if (tab === 'menu') rows = MENU.filter(it => itemMap(it.id) === map).map(it => { const have = save.menu.includes(it.id); const locked = it.day > save.day; const free = it.cost === 0;
        return `<div class="it ${have ? 'have' : ''} ${locked ? 'locked' : ''}"><img src="${iconURL(it.id, 96)}"><div><b>${it.name}</b><small>${it.jp} · sells ¥${it.price}</small></div>${have ? '<span class="tagok">on menu</span>' : locked ? `<span class="tagl">Day ${it.day}</span>` : free ? `<span class="tagl">Day ${it.day}</span>` : `<button data-buy="${it.id}">¥${it.cost}</button>`}</div>`; });
      else if (tab === 'friends') rows = REGULARS.filter(r => !r.map || r.map === map).map(r => { const f = save.friends[r.id] ?? 0; const met = r.day <= save.day;
        return `<div class="it ${met ? '' : 'locked'}"><span class="face">${({ shiba: '🐕', bunny: '🐰', tanuki: '🦝', penguin: '🐧', pixo: '👾', elephant: '🐘', cat: '🐱' } as any)[r.look.kind] ?? '🐾'}</span><div><b>${met ? r.name : '???'}</b><small>${met ? r.blurb : 'Arrives on day ' + r.day}</small></div><span class="hearts">${'♥'.repeat(Math.min(6, f))}<span class="off">${'♥'.repeat(Math.max(0, 6 - f))}</span></span></div>`; });
      else rows = SHOP.filter(s => s.cat === tab).map(s => { const have = save.owned.includes(s.id); const locked = (s.day ?? 1) > save.day;
        const btn = have ? (s.cat === 'style' ? `<button class="ghost" data-style="${s.id}">${save.style.includes(s.id) ? 'Wearing' : 'Wear'}</button>` : '<span class="tagok">owned</span>') : locked ? `<span class="tagl">Day ${s.day}</span>` : `<button data-buy="${s.id}">¥${s.cost}</button>`;
        return `<div class="it ${have ? 'have' : ''} ${locked ? 'locked' : ''}"><span class="face">${({ upgrade: '🛠️', decor: '🪴', style: '🎀' } as any)[s.cat]}</span><div><b>${s.name}</b><small>${s.jp} · ${s.desc}</small></div>${btn}</div>`; });
      list.innerHTML = rows.join('');
      list.querySelectorAll('[data-buy]').forEach(b => (b as HTMLElement).onclick = () => { const id = (b as HTMLElement).dataset.buy!; if (game.buy(id)) { this.toast('Bought! ✨'); render(); } else { audio.sad(); this.toast('Not enough coins yet ~'); } });
      list.querySelectorAll('[data-style]').forEach(b => (b as HTMLElement).onclick = () => { game.toggleStyle((b as HTMLElement).dataset.style!); render(); });
    };
    m.querySelectorAll('.tabs button').forEach(b => (b as HTMLElement).onclick = () => { tab = (b as HTMLElement).dataset.t as any; audio.click(); render(); });
    (m.querySelector('.next') as HTMLElement).onclick = () => { audio.click(); this.close(m); onDone(); };
    (m.querySelector('.alb') as HTMLElement).onclick = () => this.albumView();
    (m.querySelector('.mv') as HTMLElement).onclick = () => this.mapPicker(map, k => { if (k !== map) { this.close(m); onMove?.(k); } }, 'Move the café?');
    render();
  }
  albumView() {
    const a = album();
    const m = this.modal('album', `<h2>Café scrapbook</h2>${a.length ? `<div class="photos">${a.map((u, i) => `<img src="${u}" data-i="${i}">`).join('')}</div>` : '<p class="soft">No photos yet. Tap 📸 during the day to take a selfie with your guests!</p>'}<button class="big">Close</button>`);
    m.querySelectorAll('.photos img').forEach(im => (im as HTMLElement).onclick = () => this.photo((im as HTMLImageElement).src, false));
    (m.querySelector('.big') as HTMLElement).onclick = () => this.close(m);
  }
  photo(url: string, saved: boolean) {
    const framed = window.self !== window.top; // sandboxed viewers block downloads and sharing
    const m = this.modal('photo', `<img src="${url}"><p class="soft">${saved ? 'Saved to your scrapbook ♡' : ''}${framed ? ' Long-press the photo to save it.' : ''}</p><div class="row">${framed ? '' : `<a class="ghost dl" download="nobi-cafe-${Date.now()}.jpg" href="${url}">Download</a>${navigator.share ? '<button class="ghost sh">Share</button>' : ''}`}<button class="big">Close</button></div>`);
    (m.querySelector('.big') as HTMLElement).onclick = () => this.close(m);
    (m.querySelector('.sh') as HTMLElement | null)?.addEventListener('click', async () => { try { const b = await (await fetch(url)).blob(); await navigator.share({ files: [new File([b], 'nobi-cafe.jpg', { type: 'image/jpeg' })], title: 'Nobi Café' }); } catch { /* cancelled */ } });
  }
  pause(save: SaveData, apply: () => void, onQuit: () => void) {
    const S = save.settings;
    const m = this.modal('pause', `<h2>Paused</h2><div class="opts">
      <label><input type="checkbox" data-k="music" ${S.music ? 'checked' : ''}> Music</label><label><input type="checkbox" data-k="sfx" ${S.sfx ? 'checked' : ''}> Sound effects</label>
      <label><input type="checkbox" data-k="autoGrip" ${S.autoGrip ? 'checked' : ''}> Easy grip (auto squeeze)</label><label><input type="checkbox" data-k="fx" ${S.fx ? 'checked' : ''}> Soft focus and lighting</label></div>
      <div class="how"><b>How to play</b><br>Tap the suggested action or press <b>E</b>. You can also tap a guest’s bubble. <b>!</b> takes an order, a number picks up from that coaster and <b>✓</b> serves the guest.<br>Hold and release in green to pick up. Clear dirty tables and bring dishes to the blue bin. Dash with <b>F</b> when your hands are empty.<br>Every ${STAMP_GOAL} happy guests in a day earn ¥${STAMP_REWARD} extra.</div>
      <div class="row"><button class="ghost alb">📷 Album</button><button class="ghost quit">Title</button><button class="big">Resume</button></div>`);
    m.querySelectorAll('input').forEach(i => (i as HTMLInputElement).onchange = () => { (S as any)[(i as HTMLInputElement).dataset.k!] = (i as HTMLInputElement).checked; apply(); });
    (m.querySelector('.big') as HTMLElement).onclick = () => this.close(m);
    (m.querySelector('.alb') as HTMLElement).onclick = () => this.albumView();
    (m.querySelector('.quit') as HTMLElement).onclick = () => { this.close(m); onQuit(); };
    return m;
  }
  selfieUI(onShoot: () => void, onCancel: () => void) {
    const f = h('div', 'selfie', `<div class="frame"><span>Nobi Café ♡</span></div><div class="row"><button class="ghost x">Cancel</button><button class="shutter"></button><span class="sp"></span></div>`);
    this.root.appendChild(f); (f.querySelector('.shutter') as HTMLElement).onclick = onShoot; (f.querySelector('.x') as HTMLElement).onclick = onCancel; return f;
  }

  // ------------------------------------------------------------ latte art mini-game
  latteArt(): Promise<{ strokes: { x: number; y: number }[][]; score: number } | null> {
    return new Promise(res => {
      const tpls = ['heart', 'cubby', 'leaf', 'star'] as const; const tpl = tpls[Math.floor(Math.random() * tpls.length)];
      const names: Record<string, string> = { heart: 'a heart', cubby: 'Cubby\'s face', leaf: 'a leaf', star: 'a star' };
      const m = this.modal('latte', `<div class="kicker">Latte art ✍️</div><h2>Draw ${names[tpl]}!</h2><canvas width="320" height="320"></canvas><div class="row"><button class="ghost skip">Skip</button><button class="big done">Done</button></div><div class="soft timer">8</div>`);
      const cv = m.querySelector('canvas') as HTMLCanvasElement, c = cv.getContext('2d')!;
      const guide = document.createElement('canvas'); guide.width = guide.height = 320; const gc = guide.getContext('2d')!; drawTemplate(gc, tpl, 320);
      const strokes: { x: number; y: number }[][] = []; let cur: { x: number; y: number }[] | null = null;
      const draw = () => { c.clearRect(0, 0, 320, 320); c.fillStyle = '#d9c3a3'; c.beginPath(); c.arc(160, 160, 158, 0, 7); c.fill(); c.fillStyle = '#9cc98a'; c.beginPath(); c.arc(160, 160, 140, 0, 7); c.fill();
        c.globalAlpha = 0.22; c.drawImage(guide, 0, 0); c.globalAlpha = 1; c.strokeStyle = '#fffaf3'; c.lineWidth = 20; c.lineCap = 'round'; c.lineJoin = 'round';
        for (const s of strokes) { c.beginPath(); s.forEach((p, i) => (i ? c.lineTo(p.x * 320, p.y * 320) : c.moveTo(p.x * 320, p.y * 320))); c.stroke(); } };
      const pos = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; };
      cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = [pos(e)]; strokes.push(cur); draw(); });
      cv.addEventListener('pointermove', e => { if (!cur) return; cur.push(pos(e)); draw(); });
      cv.addEventListener('pointerup', () => { cur = null; });
      draw(); let left = 8; const iv = setInterval(() => { left--; (m.querySelector('.timer') as HTMLElement).textContent = String(left); if (left <= 0) finish(); }, 1000);
      const finish = () => { clearInterval(iv); if (!m.isConnected) return;
        // score: overlap between strokes and template
        const a = document.createElement('canvas'); a.width = a.height = 64; const ac = a.getContext('2d')!; ac.strokeStyle = '#fff'; ac.lineWidth = 4; ac.lineCap = 'round'; for (const s of strokes) { ac.beginPath(); s.forEach((p, i) => (i ? ac.lineTo(p.x * 64, p.y * 64) : ac.moveTo(p.x * 64, p.y * 64))); ac.stroke(); }
        const b = document.createElement('canvas'); b.width = b.height = 64; const bc = b.getContext('2d')!; bc.drawImage(guide, 0, 0, 64, 64);
        const A = ac.getImageData(0, 0, 64, 64).data, B = bc.getImageData(0, 0, 64, 64).data; let inter = 0, ua = 0, ub = 0;
        for (let i = 3; i < A.length; i += 4) { const x = A[i] > 60, y = B[i] > 60; if (x) ua++; if (y) ub++; if (x && y) inter++; }
        const score = ua ? Math.min(1, (inter / ub) * 1.3) * Math.min(1, (inter / ua) * 1.4) : 0;
        const msg = score > 0.6 ? 'So cute!! ♡' : score > 0.3 ? 'Nice and swirly ~' : strokes.length ? 'Abstract art!' : '';
        if (msg) this.toast(msg + (score > 0.6 ? ' +♥' : ''));
        this.close(m); res(strokes.length ? { strokes: strokes.map(s => s.map(p => ({ x: 0.06 + p.x * 0.88, y: 0.06 + p.y * 0.88 }))), score } : null); };
      (m.querySelector('.done') as HTMLElement).onclick = finish; (m.querySelector('.skip') as HTMLElement).onclick = () => { clearInterval(iv); this.close(m); res(null); };
    });
  }
}

function drawTemplate(c: CanvasRenderingContext2D, t: string, S: number) {
  c.strokeStyle = '#fffaf3'; c.lineWidth = S * 0.06; c.lineCap = 'round'; c.lineJoin = 'round'; c.fillStyle = 'rgba(0,0,0,0)';
  const k = S / 320; c.save(); c.scale(k, k); c.beginPath();
  if (t === 'heart') { c.moveTo(160, 240); c.bezierCurveTo(60, 170, 80, 90, 130, 95); c.bezierCurveTo(150, 97, 158, 112, 160, 125); c.bezierCurveTo(162, 112, 170, 97, 190, 95); c.bezierCurveTo(240, 90, 260, 170, 160, 240); }
  if (t === 'cubby') { c.roundRect(90, 110, 140, 110, 34); c.moveTo(118, 110); c.arc(104, 100, 18, 0.3, Math.PI * 1.9); c.moveTo(220, 100); c.arc(216, 100, 18, Math.PI * 1.1, Math.PI * 2.7); c.moveTo(138, 150); c.lineTo(138, 172); c.moveTo(182, 150); c.lineTo(182, 172); }
  if (t === 'leaf') { c.moveTo(160, 70); c.quadraticCurveTo(250, 150, 160, 250); c.quadraticCurveTo(70, 150, 160, 70); c.moveTo(160, 80); c.lineTo(160, 250); for (let i = 0; i < 4; i++) { c.moveTo(160, 110 + i * 32); c.lineTo(125, 95 + i * 32); c.moveTo(160, 110 + i * 32); c.lineTo(195, 95 + i * 32); } }
  if (t === 'star') { for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 45 : 100; const x = 160 + Math.cos(a) * r, y = 165 + Math.sin(a) * r; if (i) c.lineTo(x, y); else c.moveTo(x, y); } }
  c.stroke(); c.restore();
}
