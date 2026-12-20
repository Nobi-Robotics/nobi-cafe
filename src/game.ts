// Game simulation: Cubby driving + carrying, customers, kitchen, staff AI, days and economy.
import * as THREE from 'three';
import { World, Table } from './world';
import { Cubby, Animal, Eyes } from './chars';
import { makeItem, ItemMesh, paintLatte, ITEM_S } from './items';
export const CS = 1.3; // character scale (cute chibi readability)
import { STAMP_GOAL, STAMP_REWARD, MENU_BY_ID, REGULARS, Regular, WALKIN_KINDS, FUR, OUTFITS, dayInfo, LETTERS, GIFTS, SHOP, MENU, Look, MapId, itemMap, BASE_MENU, DAY2_FREE, WALKIN_KINDS_IN, OUTFITS_IN, ACC_IN } from './data';
import { audio } from './audio';
import { SaveData, store } from './save';
import type { UI } from './ui';

const DAY_LEN = 210; // seconds of play per day (9:00 → 18:00)
const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion();
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const angDiff = (a: number, b: number) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };

export interface Held { id: string; it: ItemMesh; q: number; art?: number; dishes?: boolean; }
type CState = 'arrive' | 'toSeat' | 'browse' | 'want' | 'waitFood' | 'eating' | 'leave' | 'gone';
export interface Cust {
  uid: number; look: Look; reg?: Regular; a: Animal; state: CState; table: Table; seat: number; x: number; z: number; yaw: number;
  path: [number, number][]; patience: number; rate: number; order: string[]; got: Held[]; t: number; bubble: HTMLElement; mood: number; tip: number; party?: Cust;
}
interface Ticket { id: string; station: 'drink' | 'food'; }
interface SlotItem { held: Held; slot: number; artBtn?: HTMLElement; from?: THREE.Vector3; placedAt: number; }
type Action = { type: 'move'; x: number; z: number } | { type: 'table'; t: Table } | { type: 'slot'; i: number } | { type: 'bin' } | { type: 'neko' } | { type: 'dot' };

export class Game {
  cubby = new Cubby(); pos = new THREE.Vector2(3.0, 0.2); yaw = Math.PI * 0.75; speed = 0; yawRate = 0; path: [number, number][] = []; action: Action | null = null;
  hands: (Held | null)[] = [null, null]; pocket: Held[] = []; dash = false; slosh = 0; busy = 0; busyLabel = ''; reach = [0, 0];
  custs: Cust[] = []; tickets: Ticket[] = []; slotItems: (SlotItem | null)[] = [null, null, null, null];
  panda = { x: -2.2, task: null as null | { tk: Ticket; t: number; dur: number; phase: 'go' | 'cook' | 'place'; x: number }, carry: null as null | Held };
  vibe = { task: null as null | { tk: Ticket; t: number; dur: number; phase: 'cook' | 'place' }, carry: null as null | Held, on: false };
  aura = { on: false, x: -0.3, z: 2.55, yaw: 0, path: [] as [number, number][], task: null as null | { t: Table | null; phase: 'go' | 'collect' | 'bin' | 'drop' | 'home'; time: number }, load: [] as Held[] };
  dot = { x: 3.3, z: 1.8, hop: 0, busy: 0, target: null as null | { x: number; z: number }, home: { x: 3.3, z: 1.8 } };
  clock = 0; running = false; closing = false; spawnT = 3; nextUid = 1; regularsToday: { reg: Regular; at: number; done: boolean }[] = [];
  stats = { served: 0, sales: 0, tips: 0, bonus: 0, hearts: 0, happy: 0, grumpy: 0, spills: 0, perfect: 0, arts: 0, bestCombo: 0, customers: 0 };
  combo = 0; comboT = 0; time = 0; blinkT = 2; eyesOverride: { e: Eyes; t: number } | null = null; gripCtx: null | { slot: number; p: number; holding: boolean; band: [number, number] } = null;
  selfie = false; latte = false; dropped: { held: Held; x: number; z: number; t: number } | null = null;
  constructor(public world: World, public save: SaveData, public ui: UI) {
    world.scene.add(this.cubby.root); this.cubby.root.scale.setScalar(CS);
    this.applySave();
  }
  get day() { return this.save.day; }
  get map(): MapId { return this.save.map ?? 'japan'; }
  regs() { return REGULARS.filter(r => !r.map || r.map === this.map); }
  applySave() {
    const s = this.save, W = this.world;
    for (const id of BASE_MENU[this.map]) if (!s.menu.includes(id)) s.menu.push(id);
    if (s.day >= 2 && !s.menu.includes(DAY2_FREE[this.map])) s.menu.push(DAY2_FREE[this.map]);
    W.setTablesEnabled(s.owned.includes('table4'), s.owned.includes('window'));
    W.setDecor(s.owned.filter(k => SHOP.find(x => x.id === k)?.cat === 'decor'), s.owned.includes('cushions'));
    this.cubby.setStyle(s.style);
    this.aura.on = s.day >= 3; W.aura.root.visible = this.aura.on;
    this.cubby.kairo.visible = s.day >= 4;
    this.vibe.on = s.day >= 6; W.vibe.root.visible = this.vibe.on; audio.dj = this.vibe.on; audio.raga = this.map === 'india';
  }
  cozy() { return this.save.owned.reduce((a, k) => a + (SHOP.find(x => x.id === k)?.cozy ?? 0), 0); }
  maxSpeed() { return (this.save.owned.includes('wheels') ? 1.15 : 0.92) * (this.dash ? 1.55 : 1); }
  pocketCap() { return this.save.owned.includes('pocket') ? 4 : 2; }

  // ------------------------------------------------------------------ day flow
  startDay() {
    const di = dayInfo(this.day, this.map); this.clock = 0; this.running = true; this.closing = false; this.spawnT = 2.5;
    this.stats = { served: 0, sales: 0, tips: 0, bonus: 0, hearts: 0, happy: 0, grumpy: 0, spills: 0, perfect: 0, arts: 0, bestCombo: 0, customers: 0 };
    this.world.setWeather(di.weather ?? 'none'); audio.setRain(di.weather === 'rain'); audio.mood = di.weather === 'rain' ? 'rain' : 'day';
    this.regularsToday = this.regs().filter(r => r.day <= this.day).map(r => ({ reg: r, at: rand(0.08, 0.7), done: false }));
    this.applySave(); this.pos.set(3.0, 0.2); this.yaw = .55; this.ui.hud(true); this.updateHud();
    // Start with a guest already seated so there's a choice to make on opening.
    this.spawn(undefined, true);
    this.monaT = 0;
    this.ui.stamps(0);
    this.guide();
    audio.chirin(); this.say('happy', 1.5);
  }
  endDay() {
    this.running = false; this.ui.hud(false);
    this.cancelGrip();
    this.timers = []; this.reach = [0, 0]; this.auraClaim.clear();
    this.combo = this.comboT = this.listenT = 0;
    const st = this.stats, ratio = st.happy / Math.max(1, st.happy + st.grumpy);
    let stars = Math.max(1, Math.round(1 + 4 * ratio * Math.min(1, st.served / 6))); if (st.served === 0) stars = 1;
    this.save.stars[this.day] = Math.max(this.save.stars[this.day] ?? 0, stars);
    // clear leftovers
    for (const c of this.custs) this.removeCust(c); this.custs = []; this.tickets = [];
    this.slotItems.forEach((s, i) => { if (s) this.clearSlot(i); }); this.hands.forEach((h, i) => { if (h) this.dropHeld(i); }); this.pocket.forEach(h => this.cubby.pocketAnchor.remove(h.it.g)); this.pocket = [];
    for (const t of this.world.tables) this.clearDirty(t);
    if (this.panda.carry) { this.panda.carry.it.g.removeFromParent(); this.panda.carry = null; } this.panda.task = null;
    if (this.vibe.carry) { this.vibe.carry.it.g.removeFromParent(); this.vibe.carry = null; } this.vibe.task = null;
    this.aura.task = null; this.aura.load.forEach(h => h.it.g.removeFromParent()); this.aura.load = []; this.path = []; this.action = null; this.busy = 0;
    const day = this.day; this.save.day++; this.save.served += st.served; store(this.save);
    this.ui.summary(day, st, stars, () => this.night());
  }
  night() {
    const unread = this.save.letters.filter(l => !this.save.lettersRead.includes(l));
    const next = () => { const l = unread.shift(); if (!l) { this.ui.shop(this.save, this, () => this.morning(), k => this.onMove(k)); return; }
      const [rid, k] = l.split(':'); const reg = REGULARS.find(r => r.id === rid)!; const gift = +k === 1 ? GIFTS[rid] : undefined;
      if (gift && !this.save.owned.includes(gift)) { this.save.owned.push(gift); if (SHOP.find(s => s.id === gift)?.cat === 'style' && !this.save.style.includes(gift)) this.save.style.push(gift); }
      this.save.lettersRead.push(l); store(this.save); this.applySave();
      this.ui.letter(reg, LETTERS[rid][+k], gift ? SHOP.find(s => s.id === gift)!.name : undefined, next); };
    next();
  }
  morning() {
    const d = this.day, unlocks: string[] = [];
    if (d >= 2 && !this.save.menu.includes(DAY2_FREE[this.map])) { this.save.menu.push(DAY2_FREE[this.map]); unlocks.push('New menu: ' + MENU_BY_ID[DAY2_FREE[this.map]].name); }
    if (d === 3) unlocks.push('Aura joined the staff! She clears the dirty tables.');
    if (d === 4) unlocks.push('Kairo is now clipped to Cubby\'s pocket: serve in a row for combos!');
    if (d === 6) unlocks.push('VibeBot joined as barista and DJ: drinks are made in parallel.');
    for (const r of this.regs()) if (r.day === d) unlocks.push(`New regular: ${r.name} (${r.jp})`);
    const shopNew = MENU.filter(m => m.day === d && m.cost > 0 && itemMap(m.id) === this.map).map(m => m.name); if (shopNew.length) unlocks.push('In the shop: ' + shopNew.join(', '));
    store(this.save); this.applySave();
    this.ui.morning(d, dayInfo(d, this.map), unlocks, () => this.startDay(), this.map);
  }

  // ------------------------------------------------------------------ input
  tap(kind: string, data: any, point?: THREE.Vector3) {
    if (!this.running || this.gripCtx || this.selfie || this.latte) return;
    audio.click();
    if (kind === 'table') { const t = this.world.tables[data]; if (t.enabled) this.setAction({ type: 'table', t }); }
    else if (kind === 'slot') {
      if (this.slotItems[data]) this.setAction({ type: 'slot', i: data });
      else if (this.hands.some(h => h?.dishes)) this.setAction({ type: 'bin' });
      else this.ui.toast('This coaster is empty');
    }
    else if (kind === 'bin') this.setAction({ type: 'bin' });
    else if (kind === 'neko') this.setAction({ type: 'neko' });
    else if (kind === 'dot') this.setAction({ type: 'dot' });
    else if (kind === 'floor' && point) {
      // tapping the counter area while carrying dishes means "drop at bin"
      if (point.z < -1.6 && point.x < -0.3) { if (this.hands.some(h => h?.dishes)) return this.setAction({ type: 'bin' }); }
      this.setAction({ type: 'move', x: point.x, z: point.z });
    }
  }
  setAction(a: Action) {
    // Movement already waits for the current gesture to finish. Remember the
    // latest destination even if the player taps mid-gesture.
    this.action = a; this.faceYaw = null;
    let tx = 0, tz = 0;
    if (a.type === 'move') { tx = a.x; tz = a.z; }
    else if (a.type === 'table') { [tx, tz] = this.servicePoint(a.t); }
    else if (a.type === 'slot') { tx = this.world.slots[a.i].x; tz = -1.42; }
    else if (a.type === 'bin') { tx = -0.75; tz = -1.42; }
    else if (a.type === 'neko') { tx = -2.85; tz = -0.75; }
    else if (a.type === 'dot') { tx = this.dot.x - 0.5; tz = this.dot.z; }
    const path = this.world.grid.find(this.pos.x, this.pos.y, tx, tz);
    this.path = path.slice(1);
    // A blocked target can resolve to the same walkable cell as Cubby.
    if (!this.path.length) {
      const [i,j] = this.world.grid.nearestFree(tx,tz);
      const [x,z] = this.world.grid.center(i,j);
      if (Math.hypot(x-this.pos.x,z-this.pos.y) > this.world.grid.cell) {
        this.action = null;
        this.ui.toast('No clear path here');
        return;
      }
    }
    this.ui.marker(tx, tz);
  }
  servicePoint(t: Table): [number, number] {
    if (t.window) return [-2.1, t.z];
    let best: [number, number] = [t.x, t.z + 0.85], bd = 1e9;
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; const x = t.x + Math.sin(a) * 0.82, z = t.z + Math.cos(a) * 0.82;
      if (!this.world.grid.freeAt(x, z)) continue; const d = Math.hypot(x - this.pos.x, z - this.pos.y) + (Math.abs(Math.sin(a)) > 0.8 ? 0.6 : 0); if (d < bd) { bd = d; best = [x, z]; } }
    return best;
  }
  arrive() {
    const a = this.action!; this.action = null;
    const face = (x: number, z: number) => (this.faceYaw = Math.atan2(x - this.pos.x, z - this.pos.y));
    if (a.type === 'table') { face(a.t.x, a.t.z); this.atTable(a.t); }
    else if (a.type === 'slot') { this.faceYaw = Math.PI; this.atSlot(a.i); }
    else if (a.type === 'bin') { this.faceYaw = Math.PI; this.atBin(); }
    else if (a.type === 'neko') { face(-3.5, -1.0); this.setBusy(1.0, 'boop'); this.reach[0] = 1; this.later(() => { this.reach[0] = 0; }, 600); audio.purr(); this.say('heart', 1.5); this.ui.popupWorld(new THREE.Vector3(-3.5, 0.9, -1.0), '♥', 'pop-heart'); this.world.neko.body.scale.set(1.15, 0.85, 1.15); }
    else if (a.type === 'dot') { face(this.dot.x, this.dot.z); this.dot.hop = 1; audio.beep('dot'); this.say('happy', 1.2); }
  }
  faceYaw: number | null = null;
  onMove: (m: MapId) => void = () => {};
  timers: { t: number; fn: () => void }[] = [];
  later(fn: () => void, ms: number) { this.timers.push({ t: ms / 1000, fn }); }

  // ---- at a table: take order, serve, or clear dishes
  atTable(t: Table) {
    const seated = this.custs.filter(c => c.table === t && c.state !== 'leave' && c.state !== 'gone' && c.state !== 'arrive' && c.state !== 'toSeat');
    // serve anything matching
    let served = false;
    for (const c of seated) {
      if (c.state !== 'waitFood') continue;
      for (const id of [...c.order]) {
        const hi = this.hands.findIndex(h => h && h.id === id); let held: Held | null = null;
        if (hi >= 0) { held = this.hands[hi]; this.hands[hi] = null; this.reach[hi] = 1; }
        else { const pi = this.pocket.findIndex(h => h.id === id); if (pi >= 0) { held = this.pocket.splice(pi, 1)[0]; this.reach[1] = 1; } }
        if (held) { c.order.splice(c.order.indexOf(id), 1); this.giveTo(c, held); served = true; }
      }
    }
    // A second guest at the same table can be ready to order during delivery.
    if (served) {
      this.later(() => { this.reach = [0, 0]; }, 650);
      this.layoutPocket(); this.updateHud();
    }
    if (seated.some(c => c.state === 'want')) {
      this.setBusy(1.25, 'listen'); this.listenT = 1.25; audio.beep('cubby');
      this.later(() => {
        for (const c of seated) if (c.state === 'want') this.takeOrder(c);
      }, 1100);
      return;
    }
    if (served) { this.setBusy(0.7, 'serve'); return; }
    if (t.dirty && !seated.length) { const fi = this.hands.findIndex(h => !h); if (fi < 0) { this.ui.toast('Hands full! Free a hand to clear dishes.'); return; }
      const it = makeItem('dishes'); const h: Held = { id: 'dishes', it, q: 1, dishes: true }; this.hands[fi] = h; this.cubby.arms[fi].hand.add(it.g); it.g.scale.setScalar(ITEM_S / CS); this.clearDirty(t); this.reach[fi] = 1; this.later(() => (this.reach[fi] = 0), 500);
      this.setBusy(0.6, 'bus'); audio.pop(); this.updateHud(); return; }
    if (seated.some(c => c.state === 'waitFood')) { this.say('focus', 1); this.ui.toast('Bring their order from the counter!'); }
  }
  listenT = 0;
  takeOrder(c: Cust) {
    const menu = this.save.menu.filter(id => MENU_BY_ID[id] && itemMap(id) === this.map); const n = this.day >= 2 && Math.random() < 0.42 ? 2 : 1; const order: string[] = [];
    const favs = c.reg ? c.reg.favs.filter(f => menu.includes(f)) : [];
    const drinks = menu.filter(m => MENU_BY_ID[m].kind === 'drink'), foods = menu.filter(m => MENU_BY_ID[m].kind === 'food');
    for (let i = 0; i < n; i++) { let id: string;
      if (favs.length && Math.random() < 0.7) id = pick(favs); else if (i === 0 && drinks.length) id = pick(drinks); else id = pick(foods.length ? foods : drinks);
      if (i === 1 && order[0] === id) id = pick(menu); order.push(id); }
    if (c.reg?.id === 'pixo' && menu.length >= 3) { order.length = 0; for (let i = 0; i < 3; i++) order.push(pick(menu)); }
    c.order = order; c.state = 'waitFood'; c.patience = Math.min(1, c.patience + 0.35); c.rate *= 0.75; audio.ding();
    for (const id of order) this.tickets.push({ id, station: MENU_BY_ID[id].station ?? 'food' });
    this.monaT = 0;
  }
  giveTo(c: Cust, h: Held) {
    // place on table near the seat
    const t = c.table; h.it.g.removeFromParent(); this.world.scene.add(h.it.g);
    // Keep each plate on its guest's half, clear of the flower vase.
    const k = c.got.length;
    const side = c.seat ? 1 : -1;
    const x = t.window ? t.x + .48 + (k % 2)*.18 : t.x + side*(k===2 ? .015 : .17);
    const z = t.window ? t.z + side*(k===2 ? .05 : .183) : t.z + (k===0 ? -.077 : k===1 ? .165 : .043);
    h.it.g.position.set(x,t.window ? .65 : .714,z);
    h.it.g.rotation.set(0,.22,0); h.it.g.scale.setScalar(ITEM_S);
    c.got.push(h); audio.pon();
    // grade
    const m = MENU_BY_ID[h.id]; const quality = h.q; const combo = this.cubby.kairo.visible ? this.bumpCombo() : 0;
    let tip = Math.round((2 + c.patience * 4) * quality * (1 + combo * 0.1) + (h.art ? h.art * 4 : 0) + this.cozy() * 0.3);
    const warm = ['cocoa', 'matcha', 'chai', 'filtercoffee'].includes(m.id) && this.world.weather === 'rain'; if (warm) tip += 3;
    c.tip += tip; c.mood += quality; this.stats.sales += m.price; this.stats.served++; this.save.coins += m.price; this.updateHud();
    this.ui.popupWorld(new THREE.Vector3(c.x, 1.3, c.z), quality > 0.95 ? (h.art ? 'So cute!! ✨' : 'Yay! ✨') : quality > 0.7 ? 'Thank you!' : 'Hmm… it\'s okay', 'pop-say');
    if (c.order.length === 0) { c.state = 'eating'; c.t = 0; }
    this.say(quality > 0.9 ? 'happy' : 'shy', 1.2);
  }
  bumpCombo() { this.combo = this.comboT > 0 ? this.combo + 1 : 1; this.comboT = 11; this.stats.bestCombo = Math.max(this.stats.bestCombo, this.combo); if (this.combo >= 2) { audio.heart(); this.ui.toast(`Combo ×${this.combo}! Kairo cheers ♪`); } return this.combo - 1; }

  // ---- at the counter: pick up
  atSlot(i: number) {
    const si = this.slotItems[i]; if (!si) { this.ui.toast('Nothing ready here yet.'); return; }
    const m = MENU_BY_ID[si.held.id]; const free = this.hands.findIndex(h => !h);
    const toPocket = free < 0 && m.small && this.pocket.length < this.pocketCap();
    if (free < 0 && !toPocket) { this.ui.toast(m.small ? 'Hands and pocket are full!' : 'Both hands are full!'); this.say('sad', 1); return; }
    if (this.save.settings.autoGrip) { this.finishGrip(i, (m.grip[0] + m.grip[1]) / 2); return; }
    const band: [number, number] = [m.grip[0], m.grip[1]]; if (this.save.owned.includes('assist')) { band[0] = Math.max(0.05, band[0] - 0.07); band[1] = Math.min(0.98, band[1] + 0.07); }
    this.gripCtx = { slot: i, p: 0, holding: false, band };
    this.ui.showGrip(si.held.id, band);
  }
  cancelGrip() {
    this.gripCtx = null;
    this.ui.hideGrip();
  }
  squeeze(down: boolean) {
    const g = this.gripCtx;
    if (!g || g.holding === down) return;
    g.holding = down;
    if (down) this.ui.setGrip(0, 'Hold…');
    else this.finishGrip(g.slot, g.p);
  }
  finishGrip(i: number, p: number) {
    const si = this.slotItems[i];
    if (!si) return this.cancelGrip();
    const m = MENU_BY_ID[si.held.id];
    const band = this.gripCtx?.band ?? m.grip;
    if (this.gripCtx && p < band[0] && !this.save.settings.autoGrip) {
      this.gripCtx.p = 0;
      this.ui.setGrip(0, 'Too soft · Hold a little longer');
      audio.slip(); this.say('wow', .6);
      return;
    }
    this.cancelGrip();
    const free = this.hands.findIndex(h => !h); const hand = free >= 0 ? free : 1;
    this.reach[hand] = 1; this.later(() => (this.reach[hand] = 0), 500);
    const held = si.held; this.clearSlot(i, false);
    if (p > band[1] && !this.save.settings.autoGrip) { audio.squish(); held.q = Math.min(held.q, m.kind === 'drink' ? 0.75 : 0.65); if (m.kind === 'drink') { held.it.fill = 0.7; this.setFill(held); } else held.it.g.scale.y *= 0.8; this.stats.spills++;
      this.ui.popupWorld(new THREE.Vector3(this.world.slots[i].x, 1.3, -1.98), 'Squish! Too hard', 'pop-bad'); this.say('shy', 1); }
    else { audio.pop(); this.stats.perfect++; this.ui.popupWorld(new THREE.Vector3(this.world.slots[i].x, 1.3, -1.98), 'Just right ✨', 'pop-good'); }
    if (free >= 0) { this.hands[free] = held; this.cubby.arms[free].hand.add(held.it.g); held.it.g.position.set(0, -0.005, 0); held.it.g.scale.setScalar(ITEM_S / CS * (held.it.g.scale.y < ITEM_S * 0.9 ? 0.8 : 1)); }
    else { this.pocket.push(held); this.cubby.pocketAnchor.add(held.it.g); this.layoutPocket(); }
    this.setBusy(0.45, 'pick'); this.updateHud();
  }
  layoutPocket() { this.pocket.forEach((h, k) => { h.it.g.position.set(-0.07 + k * 0.05, -0.04, (k % 2) * 0.02); h.it.g.rotation.set(0, 0, 0); h.it.g.scale.setScalar(ITEM_S / CS * 0.75); }); }
  atBin() {
    let any = false; this.hands.forEach((h, i) => { if (h?.dishes) { h.it.g.removeFromParent(); this.hands[i] = null; this.reach[i] = 1; any = true; } });
    if (any) { audio.pop(); this.setBusy(0.5, 'drop'); this.later(() => (this.reach = [0, 0]), 450); this.ui.popupWorld(new THREE.Vector3(-0.75, 1.3, -2.1), 'Clean! ✨', 'pop-good'); this.updateHud(); }
  }
  dropHeld(i: number) { const h = this.hands[i]; if (!h) return; h.it.g.removeFromParent(); this.hands[i] = null; }
  setBusy(t: number, label: string) { this.busy = t; this.busyLabel = label; }
  clearSlot(i: number, remove = true) {
    const s = this.slotItems[i];
    if (!s) return;
    if (remove) s.held.it.g.removeFromParent();
    s.artBtn?.remove();
    this.slotItems[i] = null;
    this.monaT = 0;
  }
  setFill(h: Held) { const l = h.it.liquid; if (!l) return; const f = Math.max(0.15, h.it.fill); if ((l.geometry as any).type === 'CircleGeometry') l.position.y = 0.022 + 0.033 * f; else l.scale.y = f; }

  // latte art on a counter cup
  async doLatte(i: number) {
    const s = this.slotItems[i]; if (!s || this.latte || this.gripCtx || this.selfie || !this.running) return; this.latte = true;
    const res = await this.ui.latteArt();
    this.latte = false; if (!res) return; paintLatte(s.held.it, res.strokes); s.held.art = res.score; s.artBtn?.remove(); s.artBtn = undefined; this.stats.arts++;
    if (res.score > 0.6) { audio.heart(); this.stats.hearts++; this.save.heartsTotal++; }
  }

  // ------------------------------------------------------------------ customers
  spawn(reg?: Regular, opening = false) {
    const free = this.world.tables.filter(t => t.enabled && !t.dirty && t.seats.every(s => !s.taken));
    if (!free.length) return false;
    const t = opening ? free[0] : pick(free); const party = opening ? 1 : reg ? (reg.party ?? 1) : (Math.random() < 0.3 ? 2 : 1);
    let first: Cust | null = null;
    for (let k = 0; k < party; k++) {
      const IN = this.map === 'india';
      const look: Look = reg ? (k && reg.look2 ? reg.look2 : { ...reg.look, acc: reg.id === 'pengwin' ? ['scarf'] : reg.look.acc, outfit: reg.id === 'pengwin' ? (k ? 0xbfd9f2 : 0xf6c9d0) : reg.look.outfit }) : (() => { const kind = pick(IN ? WALKIN_KINDS_IN : WALKIN_KINDS); return { kind, fur: FUR[kind][0], fur2: FUR[kind][1], outfit: pick(IN ? OUTFITS_IN : OUTFITS), outfit2: IN ? pick(OUTFITS_IN) : undefined, acc: IN ? pick(ACC_IN) : undefined }; })();
      const a = new Animal(look, (reg ? 1.05 : rand(0.92, 1.02)) * CS); this.world.scene.add(a.root);
      const c: Cust = { uid: this.nextUid++, look, reg, a, state: 'arrive', table: t, seat: k, x: 13 + k * 0.6, z: IN ? 3.18 : 4.9, yaw: -Math.PI / 2, path: [[6.2, IN ? 3.28 : 4.4], [6.0, 0.8], [4.6, 0.8], [3.4, 0.8 + k * 0.2]], patience: 1, rate: 1 / (55 * (reg?.patience ?? rand(0.85, 1.25)) * (this.save.owned.includes('cushions') ? 1.25 : 1) * (this.vibe.on ? 1.1 : 1) * (1 + this.cozy() * 0.03)), order: [], got: [], t: 0, bubble: this.ui.bubble(), mood: 0, tip: 0 };
      if (opening) {
        const seat = t.seats[k];
        c.state = 'want'; c.x = seat.x; c.z = seat.z; c.yaw = seat.face; c.path = [];
        a.root.position.set(c.x, .42, c.z); a.root.rotation.y = c.yaw;
      }
      c.bubble.onclick = () => this.guestTap(c);
      t.seats[k].taken = c; if (first) { c.party = first; first.party = c; } else first = c;
      this.custs.push(c); this.stats.customers++;
    }
    return true;
  }
  removeCust(c: Cust) { c.a.root.removeFromParent(); c.bubble.remove(); c.got.forEach(h => h.it.g.removeFromParent()); if (c.table.seats[c.seat].taken === c) c.table.seats[c.seat].taken = null; c.state = 'gone'; }
  makeDirty(t: Table) {
    if (t.dirty) return; const g = new THREE.Group(); this.world.scene.add(g);
    for (const s of t.seats) { const it = makeItem('dishes'); it.g.position.set(t.window ? t.x : t.x + (s.x - t.x) * 0.45, t.window ? 0.66 : 0.71, t.window ? s.z * 0.4 + t.z * 0.6 : t.z); g.add(it.g); }
    t.dirty = g;
  }
  clearDirty(t: Table) { if (t.dirty) { t.dirty.removeFromParent(); t.dirty = null; } }
  leave(c: Cust, happy: boolean) {
    c.state = 'leave'; c.got.forEach(h => h.it.g.removeFromParent()); c.got = [];
    c.bubble.style.display = 'none';
    const seat = c.table.seats[c.seat]; seat.taken = null; if (c.table.seats.every(s => !s.taken)) this.makeDirty(c.table);
    if (c.order.length) this.cancelUnserved(c);
    const [ax, az] = this.approach(c.table, c.seat); c.x = ax; c.z = az;
    // Keep foot traffic on the pavement alongside the rickshaw lanes.
    const IN = this.map === 'india';
    c.path = [...this.world.custGrid.find(ax, az, 3.4, 0.8).slice(1), [4.6, 0.8], [6.0, 0.8], [6.2, IN ? 3.28 : 4.4], [14, IN ? 3.18 : 4.9]];
    const p = new THREE.Vector3(c.x, 1.3, c.z);
    if (happy) {
      const pay = Math.round(c.tip); this.stats.tips += pay; this.stats.happy++; this.stats.hearts++; this.save.heartsTotal++;
      const bonus = this.stats.happy % STAMP_GOAL === 0 ? STAMP_REWARD : 0;
      this.stats.bonus += bonus; this.save.coins += pay + bonus;
      this.ui.stamps(this.stats.happy);
      if (bonus) { audio.chirin(); this.ui.toast(`Stamp card full! +¥${bonus}`); }
      audio.coin(); this.ui.popupWorld(p, `+¥${pay} tip`, 'pop-coin'); this.later(() => { audio.heart(); this.ui.popupWorld(p.clone().setY(1.6), '♥', 'pop-heart'); }, 350);
      if (c.reg) { const f = (this.save.friends[c.reg.id] ?? 0) + 1; this.save.friends[c.reg.id] = f; if (f === 3 || f === 6) { const l = `${c.reg.id}:${f === 3 ? 0 : 1}`; if (!this.save.letters.includes(l)) { this.save.letters.push(l); this.ui.toast(`💌 ${c.reg.name} will write you a letter tonight!`); } } }
    } else { this.stats.grumpy++; audio.sad(); this.ui.popupWorld(p, 'Too slow… 💧', 'pop-bad'); }
    this.updateHud();
  }
  approach(t: Table, seat: number): [number, number] { const s = t.seats[seat]; if (t.window) return [-2.65, s.z]; return [s.x, s.z + 0.5]; }

  // ------------------------------------------------------------------ main update
  update(dt: number) {
    // Keep the grip meter responsive without charging guests' patience while
    // reading the controls or drawing latte art.
    if (this.latte) return;
    if (this.gripCtx) {
      const g = this.gripCtx;
      if (this.save.settings.autoGrip) return this.finishGrip(g.slot, (g.band[0]+g.band[1])/2);
      if (g.holding) {
        g.p = Math.min(1, g.p + dt * .78);
        this.ui.setGrip(g.p, g.p < g.band[0] ? 'Hold…' : g.p <= g.band[1] ? 'Release now!' : 'Too tight!');
        this.cubby.grip(Math.max(0,this.hands.findIndex(h => !h)), g.p);
      }
      return;
    }
    this.time += dt; const W = this.world;
    if (this.timers.length) { for (const tm of this.timers) tm.t -= dt; const due = this.timers.filter(tm => tm.t <= 0); this.timers = this.timers.filter(tm => tm.t > 0); due.forEach(tm => tm.fn()); }
    if (this.running) {
      if (!this.closing) { this.clock += dt; if (this.clock >= DAY_LEN) { this.closing = true; this.ui.toast('Closing time ~ the last customers are finishing up 🌙'); } }
      const di = dayInfo(this.day, this.map); const frac = Math.min(1, this.clock / DAY_LEN);
      W.setTime(frac * 0.92 + (this.closing ? 0.08 : 0)); audio.mood = di.weather === 'rain' ? 'rain' : frac > 0.7 ? 'evening' : 'day';
      // spawning
      if (!this.closing && frac < 0.9) {
        this.spawnT -= dt * (di.rush && frac > 0.35 && frac < 0.6 ? 1.8 : 1) * (di.weather === 'rain' ? 0.8 : 1);
        for (const r of this.regularsToday) if (!r.done && frac > r.at) { if (this.spawn(r.reg)) { r.done = true; audio.chirin(); this.ui.toast(`${r.reg.name} is here! ♪`); } }
        if (this.spawnT <= 0) { this.spawnT = di.spawn * rand(0.7, 1.3) * (this.day === 1 && this.clock < 30 ? 0.6 : 1); if (this.spawn()) audio.chirin(); }
      }
      if (this.closing && this.custs.every(c => c.state === 'gone' || c.state === 'leave')) return this.endDay();
      this.updateCusts(dt); this.updateKitchen(dt); this.updateAura(dt); this.updateDot(dt);
      if (this.comboT > 0) { this.comboT -= dt; if (this.comboT <= 0) this.combo = 0; }
      this.ui.setClock(this.day, frac, di.weather); this.ui.setCombo(this.cubby.kairo.visible ? this.combo : 0, this.comboT / 11);
      this.updateMona();
    }
    this.updateCubby(dt); this.animStaff(dt);
    if (this.running) this.guide();
  }

  updateCubby(dt: number) {
    const C = this.cubby;
    if (this.busy > 0) { this.busy -= dt; this.speed = Math.max(0, this.speed - dt * 4); }
    else if (this.action && !this.path.length) { this.speed = 0; this.arrive(); }
    else if (this.path.length) {
      const [tx, tz] = this.path[0]; const dx = tx - this.pos.x, dz = tz - this.pos.y, d = Math.hypot(dx, dz);
      const last = this.path.length === 1;
      if (d < (last ? 0.07 : 0.18)) { this.path.shift(); if (!this.path.length) { this.speed = 0; if (this.action) this.arrive(); } }
      else {
        const want = Math.atan2(dx, dz), diff = angDiff(this.yaw, want);
        const turn = Math.sign(diff) * Math.min(Math.abs(diff), dt * 5.2); this.yawRate = turn / dt; this.yaw += turn;
        const accel = this.dash ? 3.4 : 2.0; let target = Math.abs(diff) > 0.7 ? 0 : this.maxSpeed() * Math.max(0, Math.cos(diff));
        if (last) target = Math.min(target, Math.max(0.25, d * 2.2));
        const prev = this.speed; this.speed += Math.sign(target - this.speed) * Math.min(Math.abs(target - this.speed), accel * dt);
        this.linAcc = (this.speed - prev) / dt;
        this.pos.x += Math.sin(this.yaw) * this.speed * dt; this.pos.y += Math.cos(this.yaw) * this.speed * dt;
      }
    } else { this.speed = Math.max(0, this.speed - dt * 3); this.yawRate = 0; this.linAcc = 0;
      if (this.faceYaw !== null) { const diff = angDiff(this.yaw, this.faceYaw); this.yaw += Math.sign(diff) * Math.min(Math.abs(diff), dt * 5); if (Math.abs(diff) < 0.01) this.faceYaw = null; } }
    // slosh & spill
    const carryingDrink = this.hands.some(h => h && MENU_BY_ID[h.id]?.kind === 'drink');
    const target = Math.abs(this.linAcc ?? 0) * 0.17 + Math.abs(this.yawRate) * this.speed * 0.14;
    this.slosh += (target - this.slosh) * Math.min(1, dt * 5);
    if (carryingDrink && this.slosh > 0.42) {
      for (const h of this.hands) if (h && MENU_BY_ID[h.id]?.kind === 'drink') { const sp = (MENU_BY_ID[h.id].spill ?? 1) * (this.slosh - 0.42) * 0.9 * dt; h.it.fill -= sp; h.q = Math.max(0.3, Math.min(h.q, 0.4 + h.it.fill * 0.6)); this.setFill(h); if (Math.random() < dt * 8) this.ui.drip(this.handWorld(this.hands.indexOf(h))); }
      if (!this.spillWarned) { this.spillWarned = true; this.stats.spills++; this.ui.toast('Careful! Drinks slosh when you rush or turn sharply.'); this.say('wow', 0.8); }
    } else if (this.slosh < 0.2) this.spillWarned = false;
    this.ui.setWobble(carryingDrink ? Math.min(1, this.slosh / 0.6) : null);
    // pose
    C.root.position.set(this.pos.x, 0.06, this.pos.y); C.root.rotation.y = this.yaw;
    const lean = THREE.MathUtils.clamp(-(this.linAcc ?? 0) * 0.035, -0.12, 0.12); C.tilt.rotation.x += (lean + Math.sin(this.time * 9) * this.slosh * 0.03 - C.tilt.rotation.x) * Math.min(1, dt * 8);
    C.tilt.rotation.z += (-this.yawRate * this.speed * 0.03 - C.tilt.rotation.z) * Math.min(1, dt * 6);
    C.tilt.position.y = this.speed > 0.05 ? Math.abs(Math.sin(this.time * 14)) * 0.006 : Math.sin(this.time * 2) * 0.003;
    for (const w of C.wheels) w.rotation.x += this.speed * dt / 0.07;
    // arms
    for (let i = 0; i < 2; i++) {
      const h = this.hands[i]; const r = this.reach[i];
      let sh = h ? 0.75 : 0.12, el = h ? 1.15 : 0.55;
      if (this.selfie && i === 1) { sh = 2.0; el = 1.2; }
      if (r) { sh = 1.25; el = 0.35; }
      const a = C.arms[i]; const cs = -a.sh.rotation.x, ce = -a.el.rotation.x;
      C.setArm(i, cs + (sh - cs) * Math.min(1, dt * 10), ce + (el - ce) * Math.min(1, dt * 10), 0, h || this.selfie ? 0.06 : 0.12);
      if (!this.gripCtx) C.grip(i, h ? 0.75 : 0.1);
      if (h) { // keep items upright
        a.hand.getWorldQuaternion(tmpQ); tmpQ2.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw); h.it.g.quaternion.copy(tmpQ.invert().multiply(tmpQ2));
        h.it.g.position.set(0, -0.005, 0);
      }
    }
    // head + eyes + listening
    if (this.listenT > 0) this.listenT -= dt;
    const listen = this.listenT > 0 ? 1 : 0; C.setListen(listen * (0.6 + 0.4 * Math.sin(this.time * 12)));
    const roll = listen ? 0.28 : this.selfie ? -0.12 : Math.sin(this.time * 0.7) * 0.04; C.headPivot.rotation.z += (roll - C.headPivot.rotation.z) * Math.min(1, dt * 6);
    const nod = this.selfie ? -0.12 : listen ? -0.23 : -0.31; C.headPivot.rotation.x += (nod - C.headPivot.rotation.x) * Math.min(1, dt * 6);
    let eyes: Eyes = 'open';
    if (this.eyesOverride) { this.eyesOverride.t -= dt; eyes = this.eyesOverride.e; if (this.eyesOverride.t <= 0) this.eyesOverride = null; }
    else if (listen) eyes = 'up'; else if (this.selfie) eyes = 'happy'; else if (this.gripCtx) eyes = 'focus'; else if (carryingDrink && this.slosh > 0.42) eyes = 'wow';
    this.blinkT -= dt; if (this.blinkT < 0) { if (eyes === 'open') eyes = 'blink'; if (this.blinkT < -0.12) this.blinkT = rand(2.5, 5); }
    const lx = this.path.length ? 0 : Math.sin(this.time * 0.5) * 0.6;
    if (C.face.mode !== eyes || this.lastLook !== Math.round(lx * 4)) { C.face.draw(eyes, lx, 0); this.lastLook = Math.round(lx * 4); }
    C.phone.visible = this.selfie;
  }
  linAcc = 0; spillWarned = false; lastLook = 0;
  say(e: Eyes, t: number) { this.eyesOverride = { e, t }; }
  handWorld(i: number) { const v = new THREE.Vector3(); this.cubby.arms[i].hand.getWorldPosition(v); return v; }

  updateCusts(dt: number) {
    for (const c of this.custs) {
      if (c.state === 'gone') continue; c.t += dt; const a = c.a;
      const walking = c.state === 'arrive' || c.state === 'toSeat' || c.state === 'leave';
      if (walking) {
        a.head.rotation.y=0; a.head.rotation.x=-.16;
        if (c.path.length) { const [tx, tz] = c.path[0]; const dx = tx - c.x, dz = tz - c.z, d = Math.hypot(dx, dz); const sp = 1.05 * dt;
          if (d < 0.06) c.path.shift(); else { c.x += dx / d * Math.min(sp, d); c.z += dz / d * Math.min(sp, d); c.yaw = Math.atan2(dx, dz); } }
        else if (c.state === 'arrive') { c.state = 'toSeat'; const [ax, az] = this.approach(c.table, c.seat); c.path = [...this.world.custGrid.find(c.x, c.z, ax, az).slice(1), [ax, az]]; if (c.seat === 0) { this.dot.target = { x: ax + 0.4, z: az + 0.3 }; this.dot.busy = 4; audio.beep('dot'); } }
        else if (c.state === 'toSeat') { const s = c.table.seats[c.seat]; c.x = s.x; c.z = s.z; c.yaw = s.face; c.state = 'browse'; c.t = 0; }
        else if (c.state === 'leave') { this.removeCust(c); continue; }
        a.root.position.set(c.x, 0.06 + Math.abs(Math.sin(c.t * 9)) * 0.05, c.z); a.root.rotation.y = c.yaw;
        a.feet[0].position.z = 0.03 + Math.sin(c.t * 9) * 0.03; a.feet[1].position.z = 0.03 - Math.sin(c.t * 9) * 0.03; a.body.rotation.z = Math.sin(c.t * 9) * 0.06;
      } else {
        const s = c.table.seats[c.seat]; a.root.position.set(s.x, c.table.window ? 0.46 : 0.42, s.z); a.root.rotation.y = s.face; a.body.rotation.z = 0;
        if(c.state!=='eating') {
          a.head.rotation.x = -.26 + .038*Math.sin(c.t*2.6);
          a.head.rotation.y = (c.seat ? 1 : -1)*(.49 + .11*Math.sin(c.t*1.4));
        }
        if (c.state === 'browse') { if (c.t > rand(2.2, 2.6) + c.seat * 0.4) { c.state = 'want'; c.t = 0; audio.pop(); } }
        else if (c.state === 'want' || c.state === 'waitFood') { c.patience -= c.rate * dt * (this.closing ? 0.6 : 1); if (c.patience <= 0) { this.leave(c, false); if (c.party && c.party.state !== 'leave' && c.party.state !== 'gone') this.leave(c.party, false); continue; } }
        else if (c.state === 'eating') { a.head.rotation.x = Math.sin(c.t * 6) * 0.08; for (const ar of a.arms) ar.rotation.x = -0.6 + Math.sin(c.t * 6) * 0.2; if (c.t > (c.reg?.id === 'usagi' ? 10 : 7)) { a.head.rotation.x = 0; for (const ar of a.arms) ar.rotation.x = 0; c.mood /= Math.max(1, c.got.length); this.leave(c, true); continue; } }
        a.body.position.y = Math.sin(c.t * 2 + c.uid) * 0.01;
      }
      this.updateBubble(c);
    }
    this.custs = this.custs.filter(c => c.state !== 'gone');
  }
  updateBubble(c: Cust) {
    const b = c.bubble; let html = '', cls = '';
    let label = '';
    if (c.state === 'browse') { html = '<span class="b-emoji">📖</span>'; cls = 'soft'; }
    else if (c.state === 'want') {
      html = '<span class="b-bang">!</span>'; cls = 'want';
      label = 'Take order';
    } else if (c.state === 'waitFood') {
      const held = this.matchingItem(c);
      const slot = this.readySlot(c);
      html = c.order.map(id => `<img alt="" src="${this.ui.icon(id)}">`).join('');
      if (held) {
        cls = 'deliver'; label = 'Serve ' + MENU_BY_ID[held].name;
        html += '<strong>✓</strong>';
      } else if (slot >= 0) {
        cls = 'ready'; label = 'Pick up from coaster ' + (slot + 1);
        html += `<strong>${slot+1}</strong>`;
      } else label = 'Preparing ' + c.order.map(id => MENU_BY_ID[id].name).join(' and ');
    } else if (c.state === 'eating') { html = '<span class="b-emoji">♪</span>'; cls = 'soft'; }
    if (c.reg && (c.state === 'want' || c.state === 'browse')) html = `<span class="b-name">${c.reg.name}</span>` + html;
    const key = c.state + label + c.order.join(',');
    if (b.dataset.k !== key) {
      b.dataset.k = key;
      b.innerHTML = html + (label ? '<i class="pat"><b></b></i>' : '');
      b.className = 'bubble ' + cls;
      (b as HTMLButtonElement).disabled = !label;
      b.title = label;
      b.setAttribute('aria-label', label + ' · Table ' + (c.table.id+1));
    }
    const pb = b.querySelector('.pat b') as HTMLElement | null; if (pb) { pb.style.width = Math.max(0, c.patience * 100) + '%'; pb.style.background = c.patience > 0.5 ? '#9fd28a' : c.patience > 0.25 ? '#f5c86a' : '#f2899e'; }
    b.style.display = html ? '' : 'none';
    if (html) this.ui.place(b, new THREE.Vector3(c.x, (c.state === 'arrive' || c.state === 'toSeat' || c.state === 'leave') ? 1.2 : 1.55, c.z));
  }

  updateKitchen(dt: number) {
    const mult = (st: 'drink' | 'food') => (st === 'food' && this.save.owned.includes('kitchen') ? 0.7 : 1) * (this.day === 1 ? 0.85 : 1);
    const freeSlot = () => this.slotItems.findIndex(s => !s);
    const place = (held: Held) => {
      const i = freeSlot(); if (i < 0) return false;
      const from = held.it.g.parent === this.world.panda.hand ? held.it.g.getWorldPosition(new THREE.Vector3()) : undefined;
      const s = this.world.slots[i];
      this.world.scene.add(held.it.g);
      held.it.g.position.set(s.x, .96, s.z);
      held.it.g.quaternion.identity();
      const si: SlotItem = { held, slot: i, from, placedAt: this.time };
      if (MENU_BY_ID[held.id].art) si.artBtn = this.ui.artButton(() => this.doLatte(i));
      this.slotItems[i] = si;
      this.monaT = 0;
      audio.ding();
      this.ui.popupWorld(new THREE.Vector3(s.x, 1.25, s.z), 'Ready!', 'pop-good');
      return true;
    };
    const P = this.panda;
    // panda: food always; drinks too unless VibeBot is on
    if (!P.task && !P.carry) { const k = this.tickets.findIndex(t => t.station === 'food' || !this.vibe.on); if (k >= 0) { const tk = this.tickets.splice(k, 1)[0]; const x = tk.station === 'drink' ? -1.4 : (tk.id === 'shortcake' ? -3.4 : -3.1); P.task = { tk, t: 0, dur: MENU_BY_ID[tk.id].prep * mult(tk.station), phase: 'go', x }; } }
    if (P.task) { const T = P.task; if (T.phase === 'go') { const d = T.x - P.x; P.x += Math.sign(d) * Math.min(Math.abs(d), dt * 1.4); if (Math.abs(d) < 0.02) { T.phase = 'cook'; audio.beep('panda'); } }
      else if (T.phase === 'cook') { T.t += dt; if (T.t >= T.dur) { const it = makeItem(T.tk.id); P.carry = { id: T.tk.id, it, q: 1 }; this.world.panda.hand.add(it.g); it.g.position.set(0, 0, 0); P.task = null; } } }
    if (P.carry && freeSlot() < 0) { // counter full: Panda snacks on something nobody is waiting for
      const wanted = new Set(this.custs.filter(c => c.state === 'waitFood').flatMap(c => c.order)); const k = this.slotItems.findIndex(s => s && !wanted.has(s.held.id));
      if (k >= 0) { this.clearSlot(k); this.ui.popupWorld(new THREE.Vector3(this.world.slots[k].x, 1.3, -1.98), 'Panda ate it 🐼', 'pop-say'); } }
    if (P.carry) { const i = freeSlot(); const tx = i >= 0 ? this.world.slots[i].x : -2.2; const d = tx - P.x; P.x += Math.sign(d) * Math.min(Math.abs(d), dt * 1.4); if (Math.abs(d) < 0.03 && i >= 0) { if (place(P.carry)) P.carry = null; } }
    const VB = this.vibe;
    if (VB.on) {
      if (!VB.task && !VB.carry) { const k = this.tickets.findIndex(t => t.station === 'drink'); if (k >= 0) { const tk = this.tickets.splice(k, 1)[0]; VB.task = { tk, t: 0, dur: MENU_BY_ID[tk.id].prep * 0.8, phase: 'cook' }; audio.beep('vibe'); } }
      if (VB.task) { VB.task.t += dt; if (VB.task.t >= VB.task.dur) { const it = makeItem(VB.task.tk.id); VB.carry = { id: VB.task.tk.id, it, q: 1 }; VB.task = null; } }
      if (VB.carry && place(VB.carry)) VB.carry = null;
    }
    // The rail ends before the appliances. Keep the simulation travel times,
    // and let the paws reach the outer coasters without moving into the shelves.
    const chef = this.world.panda;
    const x = P.task || P.carry ? THREE.MathUtils.clamp(P.x,-2.63,-1.72) : -2.2;
    chef.root.position.x = THREE.MathUtils.damp(chef.root.position.x, x, 11, dt);
    for (const item of this.slotItems) {
      if (!item?.from) continue;
      const t = THREE.MathUtils.smoothstep(this.time-item.placedAt,0,.27);
      const slot = this.world.slots[item.slot];
      const pos = item.held.it.g.position.set(slot.x,.96,slot.z).lerp(item.from,1-t);
      pos.y += .064*Math.sin(Math.PI*t);
      if (t===1) item.from=undefined;
    }
    // latte art buttons follow cups
    this.slotItems.forEach(s => { if (s?.artBtn) this.ui.place(s.artBtn, new THREE.Vector3(this.world.slots[s.slot].x, 1.32, -1.98)); });
  }

  updateAura(dt: number) {
    const A = this.aura, W = this.world; if (!A.on) return;
    if (!A.task) { const t = W.tables.find(t => t.dirty && !t.seats.some(s => s.taken) && !this.auraClaim.has(t.id)); if (t) { this.auraClaim.add(t.id); const [x, z] = this.servicePoint(t); A.path = W.grid.find(A.x, A.z, x, z).slice(1); A.task = { t, phase: 'go', time: 0 }; audio.beep('aura'); } }
    const move = () => { if (!A.path.length) return true; const [tx, tz] = A.path[0]; const dx = tx - A.x, dz = tz - A.z, d = Math.hypot(dx, dz); if (d < 0.08) { A.path.shift(); return !A.path.length; } A.yaw = Math.atan2(dx, dz); const sp = 0.8 * dt; A.x += dx / d * Math.min(sp, d); A.z += dz / d * Math.min(sp, d); return false; };
    if (A.task) { const T = A.task; T.time += dt;
      if (T.phase === 'go' && move()) { T.phase = 'collect'; T.time = 0; }
      else if (T.phase === 'collect' && T.time > 0.8) { if (T.t && T.t.dirty) { const it = makeItem('dishes'); W.aura.tray.add(it.g); it.g.position.set(0, 0.01, 0); A.load.push({ id: 'dishes', it, q: 1 }); this.clearDirty(T.t); audio.pop(); } if (T.t) this.auraClaim.delete(T.t.id); T.t = null; T.phase = 'bin'; A.path = W.grid.find(A.x, A.z, -0.75, -1.42).slice(1); }
      else if (T.phase === 'bin' && move()) { T.phase = 'drop'; T.time = 0; }
      else if (T.phase === 'drop' && T.time > 0.6) { A.load.forEach(h => h.it.g.removeFromParent()); A.load = []; T.phase = 'home'; A.path = W.grid.find(A.x, A.z, -0.3, 2.55).slice(1); }
      else if (T.phase === 'home' && move()) A.task = null;
      if (T.t && !T.t.dirty && T.phase === 'go') { this.auraClaim.delete(T.t.id); A.task = null; A.path = W.grid.find(A.x, A.z, -0.3, 2.55).slice(1); }
    } else move();
    W.aura.root.position.set(A.x, 0.07, A.z); W.aura.root.rotation.y += angDiff(W.aura.root.rotation.y, A.yaw) * Math.min(1, dt * 6);
    W.aura.head.position.y = 0.44 + Math.sin(this.time * 2) * 0.02; for (const w of W.aura.wheels) w.rotation.x += dt * (A.path.length ? 8 : 0);
  }
  auraClaim = new Set<number>();

  updateDot(dt: number) {
    const D = this.dot, W = this.world;
    if (D.busy > 0) { D.busy -= dt; const t = D.target; if (t) { const dx = t.x - D.x, dz = t.z - D.z, d = Math.hypot(dx, dz); if (d > 0.05) { D.x += dx / d * Math.min(dt * 1.6, d); D.z += dz / d * Math.min(dt * 1.6, d); W.dot.root.rotation.y = Math.atan2(dx, dz); } } if (D.busy <= 0) D.target = null; }
    else { const dx = D.home.x - D.x, dz = D.home.z - D.z, d = Math.hypot(dx, dz); if (d > 0.05) { D.x += dx / d * Math.min(dt * 1.2, d); D.z += dz / d * Math.min(dt * 1.2, d); W.dot.root.rotation.y = Math.atan2(dx, dz); } else W.dot.root.rotation.y += angDiff(W.dot.root.rotation.y, -0.6) * dt * 3; }
    const moving = D.busy > 0 || Math.hypot(D.home.x - D.x, D.home.z - D.z) > 0.06;
    if (D.hop > 0) D.hop -= dt * 1.5;
    const hop = moving ? Math.abs(Math.sin(this.time * 9)) * 0.12 : D.hop > 0 ? Math.sin(D.hop * Math.PI) * 0.3 : Math.abs(Math.sin(this.time * 1.5)) * 0.02;
    W.dot.root.position.set(D.x, 0.07 + hop, D.z); W.dot.body.scale.set(1 + (hop < 0.02 && moving ? 0.1 : 0), 1 - (hop < 0.02 && moving ? 0.1 : 0), 1);
    W.dot.petal.rotation.z = 0.5 + Math.sin(this.time * 4) * 0.3;
    const de: Eyes = D.hop > 0 ? 'happy' : moving ? 'open' : (Math.floor(this.time * 0.5) % 7 === 0 ? 'blink' : 'open'); if (W.dot.face.mode !== de) W.dot.face.draw(de);
  }

  animStaff(dt: number) {
    const W = this.world, P = W.panda; const cooking = this.panda.task?.phase === 'cook';
    const reachX = THREE.MathUtils.clamp(this.panda.x-P.root.position.x,-.21,.21);
    P.animate(this.time, dt, cooking, !!this.panda.carry, this.panda.task?.tk.station==='drink', reachX);
    if (this.vibe.on) { const V = W.vibe; V.head.rotation.z = Math.sin(this.time * 4.4) * 0.12; V.body.position.y = Math.abs(Math.sin(this.time * 4.4)) * 0.02; V.armR.rotation.x = this.vibe.task ? -1.2 + Math.sin(this.time * 9) * 0.3 : -0.2; V.armL.rotation.x = this.vibe.task ? -1.0 : -0.1; }
    const N = W.neko; N.body.scale.x += (1 - N.body.scale.x) * dt * 4; N.body.scale.y += (1 - N.body.scale.y) * dt * 4; N.body.scale.z += (1 - N.body.scale.z) * dt * 4; N.head.rotation.z = Math.sin(this.time * 0.8) * 0.1;
    for (const e of N.eyes) e.scale.y = Math.floor(this.time * 0.4) % 3 === 0 ? 0.15 : 1;
  }

  updateMona() {
    if ((this.monaT = (this.monaT ?? 0) - 1) > 0) return; this.monaT = 20;
    const lines: { icon: string; label: string; ready: boolean }[] = [];
    this.slotItems.forEach(s => { if (s) lines.push({ icon: s.held.id, label: (s.slot+1) + '   ' + MENU_BY_ID[s.held.id].jp + '  ' + MENU_BY_ID[s.held.id].name, ready: true }); });
    const cooking = [this.panda.task?.tk, this.vibe.task?.tk].filter(Boolean) as Ticket[];
    for (const t of [...cooking, ...this.tickets]) lines.push({ icon: t.id, label: MENU_BY_ID[t.id].jp + '  ' + MENU_BY_ID[t.id].name, ready: false });
    this.world.drawMona(lines, this.combo >= 2 ? 'happy' : 'open');
  }
  monaT = 0;

  // Items are interchangeable. If a guest leaves, cancel one unit per
  // outstanding item, keeping finished work for other matching orders.
  private cancelUnserved(c: Cust) {
    for (const id of c.order) {
      const index = this.tickets.findIndex(t => t.id === id);
      if (index >= 0) { this.tickets.splice(index,1); continue; }
      const cook = [this.panda, this.vibe].find(k => k.task?.tk.id === id);
      if (cook) { cook.task = null; continue; }
      const carrying = [this.panda, this.vibe].find(k => k.carry?.id === id);
      if (carrying) { carrying.carry.it.g.removeFromParent(); carrying.carry = null; continue; }
      const slot = this.slotItems.findIndex(s => s?.held.id === id);
      if (slot >= 0) { this.clearSlot(slot); continue; }
      const pi = this.pocket.findIndex(h => h.id === id);
      if (pi >= 0) { this.pocket.splice(pi,1)[0].it.g.removeFromParent(); this.layoutPocket(); continue; }
      const hand = this.hands.findIndex(h => h?.id === id);
      if (hand >= 0) this.dropHeld(hand);
    }
    this.monaT = 0;
  }

  private matchingItem(c: Cust) {
    if (c.state !== 'waitFood') return;
    return c.order.find(id => this.hands.some(h => h?.id === id) || this.pocket.some(h => h.id === id));
  }

  private readySlot(c: Cust) {
    if (c.state !== 'waitFood') return -1;
    return this.slotItems.findIndex(s => s && c.order.includes(s.held.id) &&
      (this.hands.includes(null) || (MENU_BY_ID[s.held.id].small && this.pocket.length < this.pocketCap())));
  }

  private guestTap(c: Cust) {
    if (!this.running || this.gripCtx || this.latte || this.selfie) return;
    if (c.state === 'want' || this.matchingItem(c)) return this.tap('table', c.table.id);
    if (c.state !== 'waitFood') return;
    const slot = this.readySlot(c);
    if (slot >= 0) return this.tap('slot', slot);
    this.ui.toast(this.hands.includes(null) ? 'In the kitchen · ' + c.order.map(id => MENU_BY_ID[id].name).join(' + ') : 'Free a hand first');
  }

  private suggestion(): { label: string; detail: string; icon?: string; action?: Action } {
    const guests = this.custs.filter(c => c.state === 'want' || c.state === 'waitFood')
      .sort((a,b) => a.patience-b.patience);
    for (const c of guests) {
      const id = this.matchingItem(c);
      if (id) return { label: 'Serve table ' + (c.table.id+1), detail: MENU_BY_ID[id].name, icon: id, action: {type:'table',t:c.table} };
    }
    if (this.hands.some(h => h?.dishes))
      return { label:'Drop off dishes', detail:'Blue bin by the counter', icon:'dishes', action:{type:'bin'} };
    for (const c of guests) {
      const i = this.readySlot(c);
      if (i >= 0) {
        const id = this.slotItems[i].held.id;
        return { label:'Pick up ' + MENU_BY_ID[id].name, detail:'Coaster ' + (i+1) + ' · Table ' + (c.table.id+1), icon:id, action:{type:'slot',i} };
      }
    }
    const want = guests.find(c => c.state === 'want');
    if (want) return { label:'Take order', detail:want.reg?.name ?? 'Table ' + (want.table.id+1), icon:'!', action:{type:'table',t:want.table} };
    const dirty = this.world.tables.find(t => t.enabled && t.dirty);
    if (dirty && !this.aura.on && this.hands.includes(null))
      return { label:'Clear table ' + (dirty.id+1), detail:'Collect the dishes', icon:'dishes', action:{type:'table',t:dirty} };
    const id = this.panda.task?.tk.id ?? this.vibe.task?.tk.id ?? this.panda.carry?.id ?? guests[0]?.order[0];
    if (id) {
      const far = Math.hypot(this.pos.x+2.2, this.pos.y+1.42) > 1;
      return { label: far ? 'Head to counter' : 'In the kitchen', detail:MENU_BY_ID[id].name, icon:id,
        action: far ? {type:'move',x:-2.2,z:-1.42} : undefined };
    }
    return { label:'',detail:'' };
  }

  private guide() {
    if (this.gripCtx || this.latte || this.selfie || this.busy > 0) {
      this.ui.nextStep('', '');
      return;
    }
    const a = this.action;
    if (a) {
      const meal = a.type === 'slot' ? this.slotItems[a.i]?.held : null;
      if (a.type === 'table') this.ui.nextStep('On the way', 'Table ' + (a.t.id+1), a.t.dirty ? 'dishes' : undefined);
      else if (meal) this.ui.nextStep('Picking up', MENU_BY_ID[meal.id].name, meal.id);
      else if (a.type === 'bin') this.ui.nextStep('Returning dishes', 'Blue bin', 'dishes');
      else this.ui.nextStep('', '');
      return;
    }
    const step = this.suggestion();
    this.ui.nextStep(step.label, step.detail, step.icon, !!step.action);
  }

  followSuggestion() {
    if (!this.running || this.gripCtx || this.latte || this.selfie || this.action || this.busy > 0) return;
    const step = this.suggestion();
    if (step.action) { audio.click(); this.setAction(step.action); this.guide(); }
  }

  updateHud() { this.ui.setMoney(this.save.coins, this.save.heartsTotal); this.ui.setHands(this.hands, this.pocket, this.pocketCap()); }

  // ------------------------------------------------------------------ shop
  buy(id: string): boolean {
    const m = MENU_BY_ID[id]; const s = SHOP.find(x => x.id === id); const cost = m ? m.cost : s?.cost ?? 0;
    if (this.save.coins < cost) return false; this.save.coins -= cost;
    if (m) this.save.menu.push(id); else { this.save.owned.push(id); if (s?.cat === 'style') this.save.style.push(id); }
    audio.coin(); store(this.save); this.applySave(); return true;
  }
  toggleStyle(id: string) { const st = this.save.style; const i = st.indexOf(id); if (i >= 0) st.splice(i, 1); else st.push(id); store(this.save); this.applySave(); }
}
