// Web Audio: generative lofi café music + cute synthesized SFX (no audio files needed).
export class Audio {
  ctx: AudioContext | null = null; master!: GainNode; music!: GainNode; sfx!: GainNode; rainGain!: GainNode;
  musicOn = true; sfxOn = true; raga = false; private step = 0; private nextT = 0; private timer: any; mood: 'day' | 'evening' | 'rain' = 'day'; dj = false;
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const C = (this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)());
    this.master = C.createGain(); this.master.gain.value = 0.8; this.master.connect(C.destination);
    this.music = C.createGain(); this.music.gain.value = this.musicOn ? 0.32 : 0; this.music.connect(this.master);
    this.sfx = C.createGain(); this.sfx.gain.value = this.sfxOn ? 0.7 : 0; this.sfx.connect(this.master);
    // vinyl crackle + rain bed
    const nb = C.createBuffer(1, C.sampleRate * 2, C.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() < 0.0008 ? (Math.random() - 0.5) * 0.8 : (Math.random() - 0.5) * 0.02;
    const crackle = C.createBufferSource(); crackle.buffer = nb; crackle.loop = true; const cg = C.createGain(); cg.gain.value = 0.25; crackle.connect(cg).connect(this.music); crackle.start();
    const rb = C.createBuffer(1, C.sampleRate * 2, C.sampleRate), rd = rb.getChannelData(0); let last = 0; for (let i = 0; i < rd.length; i++) { last = last * 0.97 + (Math.random() - 0.5) * 0.3; rd[i] = last; }
    const rain = C.createBufferSource(); rain.buffer = rb; rain.loop = true; this.rainGain = C.createGain(); this.rainGain.gain.value = 0; const lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
    rain.connect(lp).connect(this.rainGain).connect(this.master); rain.start();
    this.nextT = C.currentTime + 0.1; this.timer = setInterval(() => this.schedule(), 50);
  }
  setMusic(on: boolean) { this.musicOn = on; if (this.music) this.music.gain.value = on ? 0.32 : 0; }
  setSfx(on: boolean) { this.sfxOn = on; if (this.sfx) this.sfx.gain.value = on ? 0.7 : 0; }
  setRain(on: boolean) { if (this.rainGain) this.rainGain.gain.setTargetAtTime(on ? 0.5 : 0, this.ctx!.currentTime, 0.8); }

  // ---- music: royal-road progression in C, 76 bpm, rhodes-ish chords + soft bass + brushed drums + pentatonic melody
  private schedule() {
    const C = this.ctx!; const spb = 60 / (this.dj ? 84 : 76) / 2; // eighth notes
    while (this.nextT < C.currentTime + 0.25) { this.tick(this.step, this.nextT, spb); this.nextT += spb; this.step++; }
  }
  private tick(s: number, t: number, spb: number) {
    if (this.raga) return this.tickRaga(s, t, spb);
    const prog = this.mood === 'evening' ? [[65, 69, 72, 76], [64, 67, 71, 74], [62, 65, 69, 72], [60, 64, 67, 71]] : [[65, 69, 72, 76], [67, 71, 74, 77], [64, 67, 71, 74], [69, 72, 76, 79]];
    const bar = Math.floor(s / 8) % 4, beat = s % 8, ch = prog[bar];
    if (beat === 0) ch.forEach((n, i) => this.ep(n - 12, t + i * 0.012, spb * 7.5, 0.05));
    if (beat === 5 && Math.random() < 0.5) ch.slice(1).forEach(n => this.ep(n - 12, t, spb * 2, 0.025));
    if (beat === 0 || beat === 3 || (beat === 6 && Math.random() < 0.6)) this.bass(ch[0] - 24, t, spb * 2.2);
    if (beat === 0 || beat === 4) this.kick(t); if (beat === 4) this.snare(t);
    if (beat % 2 === 1) this.hat(t, beat === 7 ? 0.05 : 0.03);
    const pent = [72, 74, 76, 79, 81, 84];
    if (beat % 2 === 0 && Math.random() < (this.mood === 'rain' ? 0.25 : 0.38)) this.bell(pent[Math.floor(Math.random() * pent.length)], t + (Math.random() < 0.3 ? spb * 0.5 : 0), 0.045);
  }
  // ---- Gulabi Gali: tanpura drone (Sa–Pa), tabla keherwa groove, santoor plucks in raag Bhupali (Sa Re Ga Pa Dha)
  private tickRaga(s: number, t: number, spb: number) {
    const beat = s % 8, bar = Math.floor(s / 8);
    if (beat === 0) [48, 55, 60, 48].forEach((n, i) => this.tanpura(n, t + i * spb * 2, spb * 9));
    const bols = ['dha', 'ge', 'na', 'ti', 'na', 'ka', 'dhi', 'na'];
    const b = bols[beat]; if (b === 'dha' || b === 'dhi') { this.bayan(t); this.dayan(t, 0.07); } else if (b === 'ge') this.bayan(t, 0.6); else if (b === 'na' || b === 'ti') this.dayan(t, beat === 4 ? 0.06 : 0.045); else if (b === 'ka') this.noise(t, 0.03, 0.03, 3000, this.music);
    const scale = [60, 62, 64, 67, 69, 72, 74, 76, 79];
    if (beat % 2 === 0 && Math.random() < (this.mood === 'rain' ? 0.3 : 0.45)) { const n = scale[Math.floor(Math.random() * scale.length)]; this.santoor(n, t, 0.05); if (Math.random() < 0.35) this.santoor(n, t + spb * 0.25, 0.03); }
    if (beat === 0 && bar % 4 === 3) [72, 69, 67, 64].forEach((n, i) => this.santoor(n, t + i * spb * 0.5, 0.04));
  }
  private tanpura(n: number, t: number, dur: number) { const C = this.ctx!; const g = C.createGain(); const lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; g.connect(lp).connect(this.music);
    for (const [m, v] of [[1, 1], [2, 0.5], [3, 0.35], [4, 0.2], [5, 0.12]] as const) { const o = C.createOscillator(); o.type = 'sine'; o.frequency.value = this.f(n) * m * (1 + (Math.random() - 0.5) * 0.002); const og = C.createGain(); og.gain.value = v; o.connect(og).connect(g); o.start(t); o.stop(t + dur + 0.2); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.03, t + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  private bayan(t: number, v = 1) { const C = this.ctx!; const o = C.createOscillator(), g = C.createGain(); o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(105, t + 0.12); o.frequency.exponentialRampToValueAtTime(80, t + 0.35); o.connect(g).connect(this.music); this.env(g, t, 0.004, 0.2 * v, 0.4); o.start(t); o.stop(t + 0.5); }
  private dayan(t: number, v: number) { const C = this.ctx!; for (const [fr, vv] of [[520, 1], [1040, 0.4], [1560, 0.2]] as const) { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = fr; o.connect(g).connect(this.music); this.env(g, t, 0.002, v * vv, 0.18); o.start(t); o.stop(t + 0.25); } this.noise(t, 0.02, v * 0.4, 2500, this.music); }
  private santoor(n: number, t: number, v: number) { const C = this.ctx!; for (const [m, vv] of [[1, 1], [2.01, 0.35], [3.02, 0.15]] as const) { const o = C.createOscillator(), g = C.createGain(); o.type = 'triangle'; o.frequency.value = this.f(n) * m; o.connect(g).connect(this.music); this.env(g, t, 0.002, v * vv, 0.7); o.start(t); o.stop(t + 0.8); } }
  private f(n: number) { return 440 * Math.pow(2, (n - 69) / 12); }
  private env(g: GainNode, t: number, a: number, peak: number, dec: number) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  private ep(n: number, t: number, dur: number, v: number) {
    const C = this.ctx!; const o = C.createOscillator(), o2 = C.createOscillator(), g = C.createGain(), lp = C.createBiquadFilter();
    o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = this.f(n); o2.frequency.value = this.f(n) * 2.001; lp.type = 'lowpass'; lp.frequency.value = 1600;
    const g2 = C.createGain(); g2.gain.value = 0.25; o.connect(g); o2.connect(g2).connect(g); g.connect(lp).connect(this.music); this.env(g, t, 0.015, v, dur); o.start(t); o2.start(t); o.stop(t + dur + 0.1); o2.stop(t + dur + 0.1);
  }
  private bass(n: number, t: number, dur: number) { const C = this.ctx!; const o = C.createOscillator(), g = C.createGain(); o.type = 'sine'; o.frequency.value = this.f(n); o.connect(g).connect(this.music); this.env(g, t, 0.02, 0.13, dur); o.start(t); o.stop(t + dur + 0.1); }
  private kick(t: number) { const C = this.ctx!; const o = C.createOscillator(), g = C.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18); o.connect(g).connect(this.music); this.env(g, t, 0.005, 0.22, 0.22); o.start(t); o.stop(t + 0.3); }
  private noise(t: number, dur: number, v: number, hp: number, dest: AudioNode) { const C = this.ctx!; const b = C.createBuffer(1, C.sampleRate * dur, C.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = C.createBufferSource(); s.buffer = b; const f = C.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const g = C.createGain(); s.connect(f).connect(g).connect(dest); this.env(g, t, 0.003, v, dur); s.start(t); }
  private snare(t: number) { this.noise(t, 0.16, 0.06, 1800, this.music); }
  private hat(t: number, v: number) { this.noise(t, 0.04, v, 7000, this.music); }
  private bell(n: number, t: number, v: number) { const C = this.ctx!; const o = C.createOscillator(), g = C.createGain(); o.type = 'sine'; o.frequency.value = this.f(n); const o2 = C.createOscillator(); o2.frequency.value = this.f(n) * 4; const g2 = C.createGain(); g2.gain.value = 0.15; o2.connect(g2).connect(g); o.connect(g).connect(this.music); this.env(g, t, 0.005, v, 0.9); o.start(t); o2.start(t); o.stop(t + 1); o2.stop(t + 1); }

  // ---- SFX
  private tone(freq: number, dur: number, v = 0.3, type: OscillatorType = 'sine', slide = 1, delay = 0) {
    if (!this.ctx) return; const C = this.ctx, t = C.currentTime + delay; const o = C.createOscillator(), g = C.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t); if (slide !== 1) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    o.connect(g).connect(this.sfx); this.env(g, t, 0.006, v, dur); o.start(t); o.stop(t + dur + 0.05);
  }
  chirin() { [2093, 2637, 3136].forEach((f, i) => this.tone(f, 0.9, 0.12, 'sine', 1, i * 0.07)); }
  pon() { this.tone(620, 0.16, 0.35, 'sine', 0.55); }
  pop() { this.tone(880, 0.08, 0.25, 'triangle', 1.6); }
  coin() { this.tone(1318, 0.08, 0.18, 'square', 1); this.tone(1760, 0.18, 0.16, 'square', 1, 0.07); }
  heart() { [784, 988, 1175].forEach((f, i) => this.tone(f, 0.22, 0.18, 'sine', 1, i * 0.06)); }
  beep(who: 'cubby' | 'dot' | 'aura' | 'panda' | 'vibe' = 'cubby') {
    const m: Record<string, number[]> = { cubby: [880, 1175], dot: [1568, 1976, 1568], aura: [660, 990], panda: [392, 330], vibe: [523, 784, 1046] };
    m[who].forEach((f, i) => this.tone(f, 0.09, 0.16, who === 'panda' ? 'triangle' : 'sine', 1, i * 0.08));
  }
  slip() { this.tone(500, 0.35, 0.25, 'sine', 0.3); }
  squish() { this.tone(180, 0.2, 0.3, 'sawtooth', 0.6); }
  ding() { this.tone(1568, 0.5, 0.2, 'sine'); this.tone(2093, 0.6, 0.12, 'sine', 1, 0.05); }
  purr() { if (!this.ctx) return; for (let i = 0; i < 6; i++) this.tone(60 + Math.random() * 10, 0.12, 0.2, 'sawtooth', 1, i * 0.13); }
  shutter() { if (!this.ctx) return; this.noise(this.ctx.currentTime, 0.08, 0.3, 2000, this.sfx); this.tone(1200, 0.05, 0.1, 'square', 1, 0.09); }
  fanfare() { [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, 0.3, 0.16, 'triangle', 1, i * 0.1)); }
  click() { this.tone(1000, 0.04, 0.12, 'sine'); }
  sad() { this.tone(440, 0.3, 0.16, 'sine', 0.8); this.tone(392, 0.4, 0.14, 'sine', 0.8, 0.18); }
}
export const audio = new Audio();
