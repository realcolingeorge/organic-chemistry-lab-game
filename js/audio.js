/* All music and sound is synthesised live, so there are no audio files to load. */
(function (G) {
  'use strict';
  let ac, master, mus, sfx, rev, timer, cur = '', step = 0, next = 0, tr = null;
  let on = { m: true, s: true };
  try { on = Object.assign(on, JSON.parse(localStorage.getItem('ctz-sound') || '{}')); } catch (e) { }
  const f = m => 440 * Math.pow(2, (m - 69) / 12);
  function boot() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); master = ac.createDynamicsCompressor(); master.connect(ac.destination);
    mus = ac.createGain(); sfx = ac.createGain(); mus.gain.value = on.m ? .5 : 0; sfx.gain.value = on.s ? .7 : 0; mus.connect(master); sfx.connect(master);
    rev = ac.createConvolver(); const len = ac.sampleRate * 1.8, b = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); } rev.buffer = b; const rg = ac.createGain(); rg.gain.value = .32; rev.connect(rg); rg.connect(mus);
    if (cur) { const c = cur; cur = ''; music(c); }
  }
  function tone(t, hz, d, type, v, out, wet, a) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (a || .008)); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(out); if (wet) g.connect(rev); o.start(t); o.stop(t + d + .05); return o;
  }
  const keys = (t, m, d, v) => { tone(t, f(m), d, 'triangle', v, mus, 1); tone(t, f(m) * 2, d * .5, 'sine', v * .35, mus, 1); };
  const pluck = (t, m, d, v) => { tone(t, f(m), d, 'square', v * .3, mus, 1); tone(t, f(m), d, 'sine', v * .8, mus); };
  const bass = (t, m, d, v) => { tone(t, f(m), d, 'sine', v, mus); tone(t, f(m), d * .6, 'triangle', v * .4, mus); };
  function noise(t, d, v, hp, out) { const l = Math.max(1, ac.sampleRate * d | 0), b = ac.createBuffer(1, l, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < l; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / l); const s = ac.createBufferSource(), h = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; h.type = 'highpass'; h.frequency.value = hp; g.gain.value = v; s.connect(h); h.connect(g); g.connect(out || mus); s.start(t); }
  const kick = (t, v) => { const o = tone(t, 120, .16, 'sine', v, mus); o.frequency.exponentialRampToValueAtTime(42, t + .12); };
  // chords as midi notes; lead is 16 steps per bar per chord ('.' rests, digits pick chord tones)
  const T = {
    title: { bpm: 100, ch: [[62, 66, 69, 73], [59, 62, 66, 69], [67, 71, 74, 78], [57, 61, 64, 67]], lead: '4.5.6...5..4.6..', bass: 'x.....x.x.....x.', dr: 'k...s...k.k.s...', ins: 'keys' },
    class: { bpm: 108, ch: [[60, 64, 67, 69], [65, 69, 72, 74], [62, 65, 69, 72], [67, 71, 74, 77]], lead: '2.4.5.4...2.1...', bass: 'x..x..x.x..x..x.', dr: 'k.h.s.h.k.hks.h.', ins: 'pluck' },
    romance: { bpm: 72, ch: [[65, 69, 72, 76], [64, 67, 71, 74], [62, 65, 69, 72], [60, 64, 67, 71]], lead: '4.....5...6.....', bass: 'x.......x.......', dr: '................', ins: 'keys', arp: 1 },
    chaos: { bpm: 152, ch: [[57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65], [52, 56, 59, 62]], lead: '4.4.5.4.6.5.4.2.', bass: 'x.x.x.x.x.x.x.x.', dr: 'k.hhs.h.k.hhs.hh', ins: 'pluck' },
    fancy: { bpm: 118, ch: [[62, 66, 69, 73], [59, 62, 66, 69], [55, 59, 62, 66], [57, 61, 64, 67]], lead: '..4..5..6..5..4.', bass: 'x...x...x...x...', dr: 'k..hs..hk..hs..h', ins: 'keys' },
    night: { bpm: 80, ch: [[57, 60, 64, 71], [53, 57, 60, 67], [60, 64, 67, 74], [55, 59, 62, 69]], lead: '......4.....2...', bass: 'x.........x.....', dr: 'k.......s.......', ins: 'keys', arp: 1 },
    tense: { bpm: 126, ch: [[50, 53, 57, 60], [50, 53, 58, 62], [48, 52, 55, 60], [49, 52, 57, 61]], lead: '1.......1...1.1.', bass: 'x.xx..x.x.xx..x.', dr: 'k.......k...h.h.', ins: 'pluck' },
    ending: { bpm: 84, ch: [[62, 66, 69, 74], [69, 73, 76, 81], [59, 62, 66, 71], [67, 71, 74, 79]], lead: '4...5...6.5.4...', bass: 'x...x...x...x...', dr: 'k...s...k...s.h.', ins: 'keys', arp: 1 }
  };
  function tick() {
    if (!tr || !ac) return;
    while (next < ac.currentTime + .18) {
      const s16 = 60 / tr.bpm / 4, i = step % 16, bar = (step / 16 | 0), c = tr.ch[bar % tr.ch.length], t = next + (i % 2 ? s16 * .12 : 0);
      if (tr.bass[i] === 'x') bass(t, c[0] - 24, s16 * 3, .3);
      if (i === 0 || (i === 8 && !tr.arp)) c.forEach((m, k) => keys(t + k * .012, m, s16 * (tr.arp ? 14 : 6), .055));
      if (tr.arp && i % 2 === 0) keys(t, c[[0, 1, 2, 3, 2, 1, 2, 3][i / 2]] + 12, s16 * 4, .045);
      const L = tr.lead[(i + (bar % 4 === 3 ? 4 : 0)) % 16]; if (L !== '.' && !(bar % 8 > 5 && i % 4)) { const k = +L, m = c[k % 4] + 12 * (k / 4 | 0) + (bar % 2 && k === 5 ? 2 : 0); (tr.ins === 'keys' ? keys : pluck)(t, m, s16 * 3.5, .1); }
      const d = tr.dr[i]; if (d === 'k') kick(t, .4); if (d === 's') noise(t, .12, .13, 1600); if (d === 'h') noise(t, .04, .055, 7000);
      next += s16; step++;
    }
  }
  function music(n) {
    if (n === cur) return; cur = n; tr = T[n] || null; if (!ac) return;
    step = 0; next = ac.currentTime + .12; if (!timer) timer = setInterval(tick, 40);
  }
  const V = { chris: 262, colin: 220, graydon: 165, justin: 277, vicky: 392, walker: 175, tony: 208, sterling: 330, flexner: 110, ghost: 98, gary: 196, lysander: 294, dominic: 311, auguste: 330, percival: 185, diane: 349, judge: 233, otis: 523, beatrix: 466, elder: 73, dan: 65, gull: 587 };
  const FX = {
    blip(w) { const h = V[w] || 300; tone(ac.currentTime, h * (1 + (Math.random() - .5) * .14), .05, 'triangle', .07, sfx); },
    pick() { [0, 4, 7].forEach((m, i) => tone(ac.currentTime + i * .05, f(76 + m), .16, 'triangle', .14, sfx)); },
    hover() { tone(ac.currentTime, 880, .04, 'sine', .05, sfx); },
    love() { [0, 4, 7, 12].forEach((m, i) => tone(ac.currentTime + i * .07, f(72 + m), .4, 'sine', .13, sfx)); },
    cash() { noise(ac.currentTime, .05, .2, 4000, sfx); [88, 93].forEach((m, i) => tone(ac.currentTime + .05 + i * .07, f(m), .3, 'square', .06, sfx)); },
    bad() { [0, -1, -2, -6].forEach((m, i) => tone(ac.currentTime + i * .14, f(58 + m), .22, 'sawtooth', .08, sfx)); },
    shock() { tone(ac.currentTime, 180, .3, 'sawtooth', .12, sfx).frequency.exponentialRampToValueAtTime(720, ac.currentTime + .12); },
    boom() { const o = tone(ac.currentTime, 130, .6, 'sine', .5, sfx); o.frequency.exponentialRampToValueAtTime(30, ac.currentTime + .5); noise(ac.currentTime, .4, .25, 200, sfx); },
    ding() { tone(ac.currentTime, f(84), .5, 'sine', .15, sfx); tone(ac.currentTime + .1, f(88), .6, 'sine', .13, sfx); },
    buzz() { [0, .16].forEach(t => tone(ac.currentTime + t, 140, .11, 'square', .07, sfx)); },
    right() { [72, 76, 79, 84].forEach((m, i) => tone(ac.currentTime + i * .08, f(m), .3, 'triangle', .14, sfx)); },
    day() { [60, 67, 72, 76, 79].forEach((m, i) => tone(ac.currentTime + i * .09, f(m), .9, 'triangle', .1, sfx)); },
    note(k) { tone(ac.currentTime, f(72 + [0, 2, 4, 7, 9][(k || 0) % 5]), .28, 'triangle', .16, sfx); },
    whistle() { [0, .05, .1, .15].forEach(t => tone(ac.currentTime + t, 2300 + (t * 20 % 2) * 260, .06, 'square', .035, sfx)); },
    win() { [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(ac.currentTime + i * .1, f(m), .9, 'triangle', .12, sfx)); }
  };
  G.Sound = {
    boot, music, on, play(n, a) { if (ac && on.s && FX[n]) try { FX[n](a); } catch (e) { } },
    toggle(k) { on[k] = !on[k]; if (ac) { mus.gain.value = on.m ? .5 : 0; sfx.gain.value = on.s ? .7 : 0; } try { localStorage.setItem('ctz-sound', JSON.stringify(on)); } catch (e) { } return on[k]; }
  };
})(window);
