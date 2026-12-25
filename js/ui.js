/* Everything you see and click: stage, text box, choices, campus map, story map, menus, saves. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), CAST = Cast.CAST, SIX = Engine.SIX, C = DATA.chars;
  const el = { game: $('#game'), bg: $('#bg'), stage: $('#stage'), fx: $('#fx'), hud: $('#hud'), pops: $('#pops'), phone: $('#phone'), ch: $('#choices'), box: $('#box'), name: $('#name'), text: $('#text'), bar: $('#bar'), card: $('#card'), over: $('#over'), mini: $('#mini') };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('ctz-' + k)) || d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('ctz-' + k, JSON.stringify(v)); } catch (e) { } }, del(k) { try { localStorage.removeItem('ctz-' + k); } catch (e) { } } };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, tall = () => innerWidth < innerHeight;
  const ver = sc => JSON.stringify(Engine.scenes[sc] || '').length;
  const START = { sterling: 'st1', flexner: 'fl1', gary: 'ga1', chris: 'ch1' }, first = me => START[me] || 'p_lab';

  /* ---------- drawing characters ---------- */
  let uid = 0; const live = new Set();
  const POSE = { panic: 'panic', think: 'think', love: 'heart', flustered: 'face', angry: 'fist', proud: 'hip', adorel: 'pockets', adorer: 'open', obsessed: 'heart' };
  class Figure {
    constructor(host, id, o) {
      this.id = id; this.u = 'f' + (++uid); this.o = Object.assign({ expr: 'neutral' }, o); this.o.uid = this.u;
      this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); this.svg.setAttribute('viewBox', this.o.vb || '0 0 600 1000'); this.svg.setAttribute('preserveAspectRatio', this.o.par || 'xMidYMax meet');
      host.appendChild(this.svg); this.draw(); live.add(this); this.blinkAt = performance.now() + 1500 + Math.random() * 3000;
    }
    draw() {
      if (CAST[this.id].animal) { this.svg.innerHTML = Cast.svg(this.id, this.o); return; }
      this.look = Cast.parts(this.id, this.o).look; this.svg.innerHTML = Cast.svg(this.id, this.pose());
      const q = k => this.svg.querySelector('.' + k); this.g = { low: q('p-low'), high: q('p-high'), face: q('p-face'), ex: q('p-ex'), head: q('p-head'), back: q('p-back') };
    }
    pose() { const o = Object.assign({}, this.o); if (!o.pose) o.pose = POSE[o.expr]; return o; }
    face(m, b) { if (this.g) this.g.face.innerHTML = Cast.face(this.id, this.o.expr, m, b, this.u); }
    arms() { if (!this.g) return; const a = Cast.arms(this.id, this.pose(), this.look); this.g.low.innerHTML = a.low; this.g.high.innerHTML = a.high; }
    set(o) {
      const old = this.o; this.o = Object.assign({}, old, o); if (CAST[this.id].animal) { if (o.expr && o.expr !== old.expr) this.draw(); return; }
      if (o.outfit !== old.outfit) { this.draw(); return; }
      if (this.o.expr !== old.expr) { const t = Cast.EXPR[this.o.expr] ? Cast.EXPR[this.o.expr][6] : 0; this.g.head.setAttribute('transform', `translate(300 344) scale(1.1) rotate(${t}) translate(-300 -340)`); this.g.back.setAttribute('transform', `translate(300 344) scale(1.1) rotate(${t * .4}) translate(-300 -340)`); this.g.ex.innerHTML = Cast.extras(this.id, this.o.expr); this.face(false, false); }
      if (this.o.pose !== old.pose || this.o.expr !== old.expr) this.arms();
    }
    frame(now) {
      if (!this.g) return;
      if (this.talk) { const m = (now / 95 | 0) % 2 === 0; if (m !== this.m) { this.m = m; this.face(m, false); } }
      else if (this.m) { this.m = false; this.face(false, false); }
      else if (now > this.blinkAt) { if (!this.bl) { this.bl = 1; this.face(false, true); this.blinkAt = now + 120; } else { this.bl = 0; this.face(false, false); this.blinkAt = now + 1900 + Math.random() * 3800; } }
    }
    kill() { live.delete(this); this.svg.remove(); }
  }
  let last = 0;
  (function loop(now) { requestAnimationFrame(loop); if (now - last < 30) return; last = now; live.forEach(f => { if (!f.svg.isConnected) live.delete(f); else f.frame(now); }); })(0);
  const heads = {}, head = (id, ex, fit) => heads[id + ex + fit] || (heads[id + ex + fit] = `<svg viewBox="146 16 308 308">${Cast.svg(id, { expr: ex || 'smile', pose: 'idle', outfit: fit })}</svg>`);

  /* ---------- game model ---------- */
  let G = null, sprites = {}, busy = null, auto = false, skip = false, typing = null, runId = 0, keyPick = null;
  const blank = () => ({ bg: 'black', cast: [], music: 'class', place: '', phone: null, log: [], speaker: null });
  function model(e) { // keep the picture of the scene up to date, even while fast-forwarding
    const M = G.M;
    if (e.t === 'cmd') {
      if (e.c === 'bg') { if (M.bg.split('.')[0] !== e.a.split('.')[0]) M.cast = []; M.bg = e.a; M.speaker = null; }
      if (e.c === 'music') M.music = e.a;
      if (e.c === 'cast') { M.cast = e.a.split(/\s+/).filter(Boolean).map(x => { const [w, ex] = x.split(':'); return { id: w, expr: ex || 'neutral' }; }); M.speaker = null; }
      if (e.c === 'exit') M.cast = M.cast.filter(c => c.id !== e.a);
    }
    if (e.t === 'place') M.place = e.text;
    if (e.t === 'say') {
      if (e.who && CAST[e.who]) { let c = M.cast.find(x => x.id === e.who); if (!c) { c = { id: e.who, expr: 'neutral' }; if (M.cast.length > 6) M.cast.pop(); M.cast.push(c); } if (e.expr) c.expr = e.expr; c.pose = e.pose || null; M.speaker = e.who; } else M.speaker = null;
      M.log.push({ who: e.who, name: e.label || (e.who ? CAST[e.who].name : ''), text: e.text, think: e.think });
    }
    if (e.t === 'phone') M.phone = { title: e.title, m: [] };
    if (e.t === 'msg') { M.phone.m.push(e); M.log.push({ who: e.who, name: e.label || (CAST[e.who] ? CAST[e.who].name : ''), text: e.text }); }
    if (e.t === 'phoneEnd') M.phone = null;
    if (M.log.length > 160) M.log.splice(0, 40);
  }

  /* ---------- painting ---------- */
  function paintBG() { if (el.bg.dataset.v === G.M.bg) return; el.bg.dataset.v = G.M.bg; const d = document.createElement('div'); d.innerHTML = Backgrounds.svg(G.M.bg); el.bg.appendChild(d); const old = [...el.bg.children].slice(0, -1); setTimeout(() => old.forEach(o => o.remove()), 750); }
  const fitOf = id => G.S.wear[id] || (id === 'chris' ? 'coat' : undefined);
  function paintCast() {
    const M = G.M, n = M.cast.length, P = tall();
    const slots = { 1: [50], 2: P ? [30, 70] : [35, 65], 3: P ? [19, 50, 81] : [23, 50, 77], 4: P ? [14, 38, 62, 86] : [15, 38, 62, 85], 5: [10, 30, 50, 70, 90], 6: [8, 25, 42, 58, 75, 92], 7: [7, 21.500, 36, 50, 64, 78.500, 93] }[Math.min(7, n)] || [];
    for (const id in sprites) if (!M.cast.find(c => c.id === id)) { const s = sprites[id]; delete sprites[id]; s.el.classList.add('out'); setTimeout(() => { s.fig.kill(); s.el.remove(); }, 320); }
    M.cast.forEach((c, i) => {
      let s = sprites[c.id]; const fit = fitOf(c.id), x = slots[i] !== undefined ? slots[i] : 50, ex = Share.look(c.expr, x < 50);
      if (!s) {
        const d = document.createElement('div'); d.className = 'sp out'; d.style.left = x + '%'; el.stage.appendChild(d); s = sprites[c.id] = { el: d, fig: new Figure(d, c.id, { expr: ex, outfit: fit, pose: c.pose || undefined }) }; requestAnimationFrame(() => requestAnimationFrame(() => d.classList.remove('out')));
        if (c.id === 'colin' && !skip && /smirk|happy|wink|proud|soft|sparkle|smug|neutral/.test(ex)) { const w = document.createElement('div'); w.className = 'awesome'; w.innerHTML = '<i>✦</i><i>✦</i><i>✦</i><i>✦</i>'; d.appendChild(w); setTimeout(() => w.remove(), 2600); }
      }
      const sc = CAST[c.id].scale || 1, base = P ? (n > 5 ? 34 : n > 4 ? 40 : n > 2 ? 49 : n > 1 ? 57 : 62) : n > 6 ? 82 : n > 5 ? 88 : n > 4 ? 94 : 102;
      s.el.style.setProperty('--h', `calc(${base * sc}vh)`); s.el.style.setProperty('--dy', P ? '-21vh' : '13%'); s.el.style.left = x + '%';
      s.el.classList.toggle('on', M.speaker === c.id || !M.speaker); s.el.classList.toggle('ghosty', !!CAST[c.id].ghost);
      const before = s.fig.o.expr; s.fig.set({ expr: ex, outfit: fit, pose: c.pose || undefined });
      if (before !== ex) { emote(s, ex); if (/shock|laugh|panic|happy|sparkle|angry|obsessed/.test(ex)) { s.el.classList.remove('hop'); void s.el.offsetWidth; s.el.classList.add('hop'); } }
    });
  }
  const bubble = (bg, inner) => `<svg viewBox="0 0 100 100"><path d="M14 8H86Q94 8 94 16V70Q94 78 86 78H40L22 96L24 78H14Q6 78 6 70V16Q6 8 14 8Z" fill="${bg}" stroke="#fff" stroke-width="6"/><g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  const HRT = '<path d="M50 66C20 46 28 22 40 24C46 24 50 32 50 34C50 32 54 24 60 24C72 22 80 46 50 66Z" fill="#fff"/>', DOTS = '<path d="M28 44V44.500M50 44V44.500M72 44V44.500" stroke-width="13"/>';
  const EMO = { laugh: bubble('#a86be0', '<path d="M22 34L34 26L44 36M56 36L66 26L78 34"/><path d="M26 48Q50 78 74 48Z" fill="#fff"/>'), happy: bubble('#ff8a4c', '<path d="M24 34Q32 24 40 34M60 34Q68 24 76 34M28 50Q50 70 72 50"/>'), shock: bubble('#e8413c', '<path d="M50 22V50M50 64V64.500" stroke-width="13"/>'), love: bubble('#ff4f87', HRT), obsessed: bubble('#ff2f6f', HRT), think: bubble('#5b86d8', DOTS), deadpan: bubble('#7d7a92', DOTS), angry: bubble('#c92f2f', '<path d="M42 20Q42 36 26 36M58 20Q58 36 74 36M42 66Q42 50 26 50M58 66Q58 50 74 50"/>'), sparkle: bubble('#f0b32a', '<path d="M50 18Q53 41 76 44Q53 47 50 70Q47 47 24 44Q47 41 50 18Z" fill="#fff"/>'), cringe: bubble('#4aa8c9', '<path d="M24 40Q32 30 40 40T56 40T72 40"/><path d="M30 58H70"/>'), blush: bubble('#ff8fb4', HRT) };
  function emote(s, ex) { s.el.querySelectorAll('.emo').forEach(x => x.remove()); if (!EMO[ex] || skip) return; const d = document.createElement('div'); d.className = 'emo'; d.innerHTML = EMO[ex]; s.el.appendChild(d); setTimeout(() => d.remove(), 1900); if (ex === 'shock') Sound.play('shock'); if (ex === 'love' || ex === 'obsessed') Sound.play('love'); }

  const meter = (l, v, c) => `<span class="mt"><b>${l}</b><span class="therm"><u style="width:${Math.max(2, Math.min(100, v))}%;${c ? `background:${c}` : ''}"></u></span></span>`;
  function paintHUD() {
    const S = G.S; let r = '';
    if (S.isLove()) r = `<span class="hrt">💗 <b>${Math.round(S.heart)}</b></span><span class="rk">${S.ord(S.place())} place</span>${meter('CHAOS', S.chaos, '#35bff0')}`;
    else if (S.me === 'sterling') r = meter('ORDER', S.order, '#4fae7c') + meter('INCIDENTS', S.incident, '#e0433f');
    else if (S.me === 'flexner') r = `<span><b>MASS</b> ${S.n(S.buff * 2)} kg</span><span><b>OFFICE HOURS</b> 0</span>`;
    else if (S.me === 'gary') r = meter('CUSTODY', S.custody, '#4fae7c') + meter('SPARKLE', S.sparkle, 'linear-gradient(90deg,#e8456f,#f4a53b,#ffe27a,#4fae5c,#4b7fe0,#8a5fc4)');
    else r = meter('NERVE', S.nerve, '#c2417a');
    el.hud.innerHTML = `<div class="tag where"><span class="hd">${head(S.me, 'smile')}</span><b class="p">${esc(G.M.place || C[S.me].name)}</b></div><div class="tag stat">${r}</div>`;
  }
  function pop(txt, c) { if (skip) return; const d = document.createElement('div'); d.className = 'pop'; d.style.setProperty('--c', c || '#3f5a8a'); d.textContent = txt; el.pops.appendChild(d); while (el.pops.children.length > 5) el.pops.firstChild.remove(); setTimeout(() => d.remove(), 2700); }
  const SC = { gpa: '#3f6fc0', looks: '#c98a1f', brawn: '#b3463a', poetry: '#8a5fc4', extras: '#3f8f6d', lab: '#1f93b8', charm: '#d0508a', heart: '#ff4f87', chaos: '#2aa5d6', order: '#3f8f6d', incident: '#e0433f', buff: '#7a4bb0', custody: '#3f8f6d', sparkle: '#d0508a', nerve: '#c2417a' };
  const SN = { heart: 'HEARTS', chaos: 'CHAOS', order: 'ORDER', incident: 'INCIDENTS', buff: 'KG OF GARGANTUAN', custody: 'CUSTODY', sparkle: 'SPARKLE', nerve: 'NERVE' };
  function stats(e) {
    const d = e.d, k = Object.keys(d); k.forEach(x => { const v = Math.round(d[x]); if (v) pop(`${v > 0 ? '+' : '−'}${Math.abs(v)} ${(SN[x] || DATA.statNames[x] || x).toUpperCase()}`, SC[x]); });
    if (e.note) pop(e.note, '#5b3a8a'); if (!skip && k.length) Sound.play(d.heart > 0 ? 'love' : k.some(x => d[x] < 0 && x !== 'chaos' && x !== 'incident') ? 'bad' : 'ding'); paintHUD();
  }
  const rich = t => esc(t).split(/(\*[^*]+\*)/).map(p => p[0] === '*' && p.length > 2 ? { h: 1, x: p.slice(1, -1) } : { x: p }), plain = t => rich(t).map(p => p.h ? `<em>${p.x}</em>` : p.x).join('');

  function clearBits() { if (!G.M.phone) el.phone.hidden = true; el.ch.hidden = true; el.ch.innerHTML = ''; }
  const click = () => new Promise(r => { busy = r; });
  function advance() { Sound.boot(); if (typing) { typing(); return; } if (busy) { const b = busy; busy = null; b(); } }

  /* ---------- showing events ---------- */
  async function showSay(e) {
    clearBits(); const who = e.who && CAST[e.who] ? e.who : null;
    el.box.hidden = false; el.bar.hidden = false; el.hud.hidden = false; paintCast();
    el.box.className = (e.who || e.label ? '' : 'narr ') + (e.think ? 'think' : ''); el.box.style.setProperty('--c', who ? CAST[who].color : '#6b7a94');
    el.name.innerHTML = esc(e.label || (who ? CAST[who].name : '')) + (e.think ? '<small>(thinking)</small>' : '');
    const fig = who && sprites[who] && sprites[who].fig; let html = '';
    rich(e.text).forEach(p => { html += (p.h ? '<em>' : '') + p.x.replace(/&\w+;|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\s\S]/g, c => c === ' ' ? ' ' : `<s>${c}</s>`) + (p.h ? '</em>' : ''); });
    el.text.innerHTML = html; const S = [...el.text.querySelectorAll('s')]; let i = 0, tm; const reveal = k => { S[k].style.opacity = 1; };
    if (skip) { S.forEach((_, k) => reveal(k)); el.box.classList.add('done'); await wait(22); return; }
    if (fig && !e.think) fig.talk = true;
    await new Promise(done => { const fin = () => { clearInterval(tm); typing = null; while (i < S.length) reveal(i++); done(); }; typing = fin; tm = setInterval(() => { for (let k = 0; k < 2 && i < S.length; k++) reveal(i++); if (i % 6 === 0 && !e.think) Sound.play('blip', who); if (i >= S.length) fin(); }, 28); });
    if (fig) fig.talk = false; el.box.classList.add('done');
    if (auto) { let t; await Promise.race([click(), new Promise(r => { t = setTimeout(r, 900 + e.text.length * 42); })]); clearTimeout(t); busy = null; } else await click();
  }
  function showChoice(e) {
    skip = false; barState(); clearBits(); el.hud.hidden = false; el.bar.hidden = false; el.box.hidden = true; const me = G.S.me;
    if (!G.M.phone) G.M.speaker = null; paintCast(); el.ch.style.setProperty('--c', CAST[me].color); el.ch.hidden = false; el.ch.scrollTop = 0;
    return new Promise(res => {
      const pick = i => { if (!e.opts[i] || e.opts[i].locked) return Sound.play('buzz'); Sound.play('pick'); el.ch.hidden = true; G.M.log.push({ who: me, name: CAST[me].name, text: '▶ ' + e.opts[i].text, pick: 1 }); keyPick = null; res(i); };
      const best = e.opts.some(o => o.best);
      el.ch.innerHTML = `<h2><span>${esc(CAST[me].name.toUpperCase())}</span><br>${plain(e.prompt)}</h2><div class="opts ${e.opts.length > 5 ? 'many' : ''}">` + e.opts.map((o, i) => `<button class="opt ${o.best ? 'best' : best ? 'meh' : ''}" data-i="${i}" style="animation-delay:${i * .06}s" ${o.locked ? 'disabled' : ''}>${o.locked ? '🔒 ' : ''}${plain(o.text)}${o.hint ? `<small>${plain(o.hint)}</small>` : ''}</button>`).join('') + '</div>';
      el.ch.querySelectorAll('[data-i]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); pick(+b.dataset.i); }; b.onmouseenter = () => Sound.play('hover'); }); keyPick = pick;
    });
  }
  function paintPhone() {
    const P = G.M.phone; el.phone.hidden = !P; if (!P) return; const me = G.S.me;
    el.phone.innerHTML = `<header>${esc(P.title)}</header><div class="m">${P.m.slice(-14).map((m, i, a) => { const c = CAST[m.who]; if (!m.who && !m.label) return `<div class="msg sys"><p>${plain(m.text)}</p></div>`; return `<div class="msg ${m.who === me ? 'me' : ''}" style="--c:${c ? c.color : '#6b7a94'}${i < a.length - 1 ? ';animation:none' : ''}"><small>${esc(m.label || (c ? c.name : ''))}</small><p>${plain(m.text)}</p></div>`; }).join('')}</div><footer>tap to continue</footer>`;
  }
  async function showMsg(e) { el.ch.hidden = true; el.box.hidden = true; paintPhone(); if (skip) return wait(20); Sound.play('ding'); if (auto) await Promise.race([click(), wait(900 + e.text.length * 40)]); else await click(); busy = null; }
  async function showCard(cls, html, ms, sound) {
    el.card.className = cls; el.card.innerHTML = html; el.card.hidden = false; el.card.style.animation = 'none'; void el.card.offsetWidth; el.card.style.animation = ''; if (sound) Sound.play(sound);
    if (skip) await wait(140); else await Promise.race([click(), wait(ms)]); busy = null; el.card.hidden = true;
  }
  const RAIN = { hearts: ['💗', '💕', '💖'], money: ['💵', '📚', '🎖️'], confetti: ['🎉', '✨', '🎊', '⭐'], crystals: ['💎', '🔷', '✨', '💠'], papers: ['📄', '📎', '📑', '🖊️'], nuggets: ['🍗', '🍯', '🍗'] };
  function rain(kind) { const set = RAIN[kind]; if (!set || calm) return; for (let i = 0; i < 34; i++) { const s = document.createElement('i'); s.textContent = set[i % set.length]; s.style.cssText = `left:${Math.random() * 100}%;font-size:${18 + Math.random() * 30}px;--dx:${Math.random() * 160 - 80}px;--r:${Math.random() * 720 - 360}deg;animation-duration:${1.9 + Math.random() * 1.9}s;animation-delay:${Math.random() * .9}s`; el.fx.appendChild(s); setTimeout(() => s.remove(), 5000); } }
  async function showCmd(e) {
    switch (e.c) {
      case 'bg': clearBits(); paintBG(); paintCast(); break;
      case 'cast': case 'exit': paintCast(); if (!skip) await wait(170); break;
      case 'music': Sound.music(e.a); break;
      case 'fx': if (skip) break; if (e.a === 'shake') { el.game.classList.remove('shake'); void el.game.offsetWidth; el.game.classList.add('shake'); Sound.play('boom'); } else if (e.a === 'flash') { const d = document.createElement('div'); d.className = 'flash'; el.fx.appendChild(d); setTimeout(() => d.remove(), 620); } else { rain(e.a); Sound.play(e.a === 'hearts' ? 'love' : 'ding'); } break;
      case 'sfx': Sound.play(e.a); break;
      case 'toast': pop(e.a); break;
      case 'card': { const [a, b] = e.a.split('|').map(x => x.trim()); el.box.hidden = true; el.ch.hidden = true; await showCard('day', `<div class="big">${esc(a)}</div><div class="sm">${plain(b || '')}</div>`, 4200, 'day'); break; }
      case 'later': el.box.hidden = true; await showCard('', `<div class="mid">${plain(e.a)}</div>`, 2100); break;
      case 'chaos': {
        el.box.hidden = true; if (skip) break; const names = DATA.chaos, all = Object.values(names), id = runId; el.card.className = ''; el.card.hidden = false; el.card.innerHTML = '<div class="mid">🎲 RANDOM EVENT 🎲</div><div class="spin"></div><div class="sm">The universe picks one. Nobody is in charge.</div>'; const sp = el.card.querySelector('.spin');
        for (let i = 0; i < 14 && id === runId; i++) { sp.textContent = all[(i * 7 + 3) % all.length]; Sound.play('hover'); await wait(55 + i * 9); } if (id !== runId) return; sp.textContent = names[e.a] || e.a; Sound.play('win'); await Promise.race([click(), wait(1700)]); busy = null; el.card.hidden = true; break;
      }
    }
  }
  const LUCK = ['A gust of wind fixes it.', 'You trip, and land in first place.', 'It turns out the judge went to camp with your cousin.', 'A bird does the rest of it for you.', 'You sneeze, and it is somehow perfect.', 'The clock stops, out of respect.', 'The sun comes out and points at you.'];
  async function showLucky(e) { el.box.hidden = true; if (skip) return; rain('confetti'); await showCard('lucky', `<div class="v">${head('colin', 'wink')}</div><div class="big">SOUTHERN LUCK</div><div class="sm">You flopped. Then: ${LUCK[Math.random() * LUCK.length | 0]}</div>`, 3200, 'win'); }

  function showGame(e) { skip = false; auto = false; barState(); clearBits(); el.box.hidden = true; el.bar.hidden = true; el.hud.hidden = true; return Mini.play({ game: e.game, o: Object.assign({ whoWear: fitOf(e.o.who || 'chris') }, e.o), title: e.title, how: e.how, me: e.me, wear: fitOf(e.me), poetry: e.poetry }).then(r => { el.bar.hidden = false; el.hud.hidden = false; return r; }); }

  /* the scoreboard after each round */
  function showRound(e) {
    el.box.hidden = true; el.bar.hidden = true; if (skip) return wait(60); const top = Math.max(1, ...e.rows.map(r => r.pts));
    return new Promise(res => {
      el.over.innerHTML = `<div class="sheet round"><h1>${esc(e.title)}</h1><div class="board">${e.rows.map((r, i) => `<div class="brow ${r.me ? 'me' : ''}" style="--c:${CAST[r.id].color};animation-delay:${(5 - i) * .28}s"><span class="pl">${Share.medal(i + 1)}</span><span class="hd">${head(r.id, i === 0 ? 'happy' : i < 3 ? 'smile' : i === 5 ? 'cry' : 'worried')}</span><span class="nm"><b>${CAST[r.id].name}${r.me ? ' (you)' : ''}</b><i><u style="width:${r.pts / top * 100}%"></u></i></span><span class="pt">${r.pts}</span><span class="ht">${r.h >= 0 ? '+' : '−'}${Math.abs(r.h)} 💗<small>${r.total} total</small></span></div>`).join('')}</div><button class="btn go">Continue</button></div>`;
      el.over.hidden = false; el.over.scrollTop = 0; Sound.play('day'); const go = () => { el.over.hidden = true; el.over.innerHTML = ''; el.bar.hidden = false; paintHUD(); res(); }; el.over.querySelector('.go').onclick = ev => { ev.stopPropagation(); Sound.play('pick'); go(); };
    });
  }

  /* the campus map: pick how to spend a free period */
  const CAMPUS = `<svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice"><rect width="1000" height="640" fill="#b9d8a0"/><path d="M0 250Q300 210 520 260T1000 220M330 0Q360 300 300 640M650 0Q620 330 720 640M0 480Q400 440 1000 500" fill="none" stroke="#fffaf0" stroke-width="30"/><path d="M0 250Q300 210 520 260T1000 220M330 0Q360 300 300 640M650 0Q620 330 720 640M0 480Q400 440 1000 500" fill="none" stroke="#e5d9c3" stroke-width="3" stroke-dasharray="14 12"/>${[[60, 60, 150, 90], [90, 300, 130, 120], [390, 40, 150, 100], [700, 40, 190, 110], [400, 300, 130, 90], [800, 290, 150, 90], [90, 540, 150, 70], [560, 520, 110, 80], [820, 540, 140, 80], [460, 520, 60, 60]].map(b => `<g transform="translate(${b[0]} ${b[1]})"><rect x="6" y="8" width="${b[2]}" height="${b[3]}" rx="6" fill="#000" opacity=".13"/><rect width="${b[2]}" height="${b[3]}" rx="6" fill="#d8c3a0" stroke="#8a7350" stroke-width="3"/><path d="M0 0L${b[2] / 2} ${b[3] / 2}L${b[2]} 0M0 ${b[3]}L${b[2] / 2} ${b[3] / 2}L${b[2]} ${b[3]}" stroke="#b39a70" stroke-width="3" fill="none"/></g>`).join('')}${[[240, 180], [280, 360], [560, 190], [600, 400], [760, 210], [930, 170], [380, 480], [40, 200], [960, 440], [250, 600], [700, 420], [540, 420], [30, 440]].map(t => `<g transform="translate(${t})"><circle r="21" fill="#6da35c"/><circle cx="-6" cy="-6" r="12" fill="#8bbf74"/></g>`).join('')}<g transform="translate(330 246)"><rect x="-17" y="-40" width="34" height="60" fill="#cbb48c" stroke="#8a7350" stroke-width="3"/><path d="M-17 -40L-12 -60L0 -48L12 -60L17 -40Z" fill="#cbb48c" stroke="#8a7350" stroke-width="3"/></g><g transform="translate(950 40)" fill="none" stroke="#8a7350" stroke-width="4"><circle r="24" fill="#fffaf0"/><path d="M0 -14V14M-14 0H14M0 -14l-5 8M0 -14l5 8"/></g><text x="80" y="238" transform="rotate(-6 80 238)" font-size="17" font-weight="800" fill="#a08a5f">Elm St</text><text x="742" y="486" transform="rotate(4 742 486)" font-size="17" font-weight="800" fill="#a08a5f">Chapel St</text></svg>`;
  function showPlan(e) {
    skip = false; barState(); clearBits(); el.box.hidden = true; el.bar.hidden = false; el.hud.hidden = false; const S = G.S, D = DATA.spots, P = tall();
    return new Promise(res => {
      const at = k => Object.keys(e.at).filter(r => e.at[r] === k), gain = d => d.stat === 'heart' ? '💗 Hearts' : DATA.statNames[d.stat] ? `${DATA.statIcon[d.stat]} ${DATA.statNames[d.stat]}` : d.stat === '???' ? '❓ Who knows' : d.stat === '-chaos' ? '🌪️ Less Chaos' : '💎 Big gains, more Chaos';
      el.ch.innerHTML = `<div class="plan"><div class="ph"><h2>Free period ${e.total - e.left + 1} of ${e.total}</h2><div class="minis">${Engine.STATS.map(k => `<span title="${DATA.statNames[k]}">${DATA.statIcon[k]}<b>${k === 'gpa' ? S.gpt(S.gpa) : Math.round(S[k])}</b></span>`).join('')}</div></div><div class="campus">${P ? '' : CAMPUS}${Object.keys(D).map((k, i) => `<button class="pin" data-k="${k}" style="left:${D[k].x}%;top:${D[k].y}%;animation-delay:${i * .03}s"><span class="ic">${D[k].icon}</span><span class="plb"><b>${esc(D[k].name)}</b><i>${gain(D[k])}</i><small>${esc(D[k].tag)}</small></span><span class="rv">${at(k).map(r => `<span title="${C[r].name} is here">${head(r, 'smug')}</span>`).join('')}</span></button>`).join('')}</div><p class="pt">Rivals are wandering around, too. Do well in front of them for bonus hearts.</p></div>`;
      el.ch.hidden = false; el.ch.scrollTop = 0; keyPick = null; el.ch.querySelectorAll('.pin').forEach(b => { b.onmouseenter = () => Sound.play('hover'); b.onclick = ev => { ev.stopPropagation(); Sound.play('pick'); el.ch.hidden = true; el.ch.innerHTML = ''; res(b.dataset.k); }; });
    });
  }
  async function show(e) {
    switch (e.t) {
      case 'say': return showSay(e); case 'msg': return showMsg(e); case 'choice': return showChoice(e); case 'game': return showGame(e); case 'plan': return showPlan(e); case 'round': return showRound(e); case 'lucky': return showLucky(e);
      case 'stat': return stats(e); case 'place': return paintHUD(); case 'wear': return paintCast(); case 'phone': clearBits(); el.box.hidden = true; return paintPhone(); case 'phoneEnd': el.phone.hidden = true; return; case 'cmd': return showCmd(e);
    }
  }

  /* ---------- the main loop, saving, rewinding, and jumping around the story ---------- */
  const INTER = /^(choice|game|plan)$/;
  function found(me, id, snap) { const N = store.get('nodes', {}); (N[me] = N[me] || {})[id] = snap; store.set('nodes', N); }
  function save() { store.set('save', { v: ver(G.scene), scene: G.scene, snap: G.snap, log: G.log, at: G.count, me: G.S.me, bg: G.M.keep }); }
  function wipeStage() { Object.values(sprites).forEach(s => { s.fig.kill(); s.el.remove(); }); sprites = {}; el.stage.innerHTML = ''; }
  async function play(sv) { // sv: {scene, snap, log, at, hist}
    const id = ++runId; Mini.stop(); wipeStage(); titleFigs.forEach(f => f.kill()); titleFigs = []; busy = typing = keyPick = null; auto = skip = false; barState(); el.fx.innerHTML = '';
    const S = Engine.load(JSON.parse(sv.snap)); G = { S, scene: sv.scene, snap: sv.snap, log: (sv.log || []).slice(), count: 0, marks: [], M: Object.assign(blank(), sv.bg || {}), hist: sv.hist || [] }; G.M.keep = sv.bg || null;
    const gen = Engine.story(S, sv.scene); let target = sv.at || 0, reply, li = 0, fresh = true;
    el.over.hidden = true; el.over.innerHTML = ''; el.card.hidden = true; el.mini.hidden = true; clearBits(); el.phone.hidden = true; el.bg.dataset.v = ''; paintBG();
    while (id === runId) {
      const r = gen.next(reply); reply = undefined; if (r.done) return toTitle();
      const e = r.value;
      if (e.t === 'node') {
        if (!fresh) { G.hist.push({ scene: G.scene, snap: G.snap, log: G.log, marks: G.marks, bg: G.M.keep }); if (G.hist.length > 40) G.hist.shift(); G.scene = e.id; G.snap = e.snap; G.log = []; G.marks = []; G.count = 0; li = 0; target = 0; G.M.keep = { bg: G.M.bg, music: G.M.music, place: G.M.place }; }
        fresh = false; found(S.me, e.id, e.snap); if (!G.count && target === 0) save(); continue;
      }
      G.count++; model(e); if (INTER.test(e.t)) G.marks.push(G.count);
      if (G.count < target && li <= G.log.length) { if (INTER.test(e.t)) { if (li >= G.log.length) { /* log ran out: carry on live */ } else { reply = G.log[li++]; continue; } } else continue; }
      if (G.count === target || !G.painted) { G.painted = 1; paintBG(); Sound.music(G.M.music); paintCast(); paintHUD(); if (G.M.phone) paintPhone(); }
      if (e.t === 'say' || e.t === 'msg' || INTER.test(e.t)) save();
      if (e.t === 'ending') { finish(e.id); return; }
      const v = await show(e); if (id !== runId) return;
      if (INTER.test(e.t)) { G.log = G.log.slice(0, li); G.log.push(v); li++; reply = v; }
    }
  }
  function rewind() { // back to the last decision, even across chapters
    if (!G) return false; const here = !el.ch.hidden || !el.mini.hidden; let m = G.marks.length - (here ? 2 : 1);
    if (m >= 0) { play({ scene: G.scene, snap: G.snap, log: G.log.slice(0, m), at: G.marks[m], hist: G.hist, bg: G.M.keep }); return true; }
    const H = G.hist.slice(); while (H.length) { const h = H.pop(); if (h.marks.length) { play({ scene: h.scene, snap: h.snap, log: h.log.slice(0, h.marks.length - 1), at: h.marks[h.marks.length - 1], hist: H, bg: h.bg }); return true; } } return false;
  }
  const start = me => { Sound.boot(); const S = Engine.newState(me, (Math.random() * 2147483000 | 0) + 1), sc = first(me); play({ scene: sc, snap: JSON.stringify(S) }); };

  /* ---------- progress ---------- */
  function progress(me) { const N = store.get('nodes', {}), one = k => { const m = DATA.map[k], f = N[k] || {}; return [m.filter(n => f[n.id]).length, m.length]; }; if (me) return one(me); return Object.keys(DATA.map).map(one).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]); }
  const pct = p => Math.floor(p[0] / p[1] * 100), unlocked = () => store.get('ends', []).length > 0;

  /* ---------- menus ---------- */
  function barState() { el.bar.querySelector('[data-b=auto]').classList.toggle('on', auto); el.bar.querySelector('[data-b=skip]').classList.toggle('on', skip); }
  function sheet(html, cls) { el.over.innerHTML = `<div class="sheet ${cls || ''}">${html}</div>`; el.over.hidden = false; el.over.scrollTop = 0; }
  const closeOver = () => { el.over.hidden = true; el.over.innerHTML = ''; }, on = (s, f) => el.over.querySelectorAll(s).forEach(b => b.onclick = ev => { ev.stopPropagation(); Sound.boot(); Sound.play('pick'); f(b); });
  const sndBtns = () => `<button class="btn sm" data-s="m">Music: ${Sound.on.m ? 'on' : 'off'}</button><button class="btn sm" data-s="s">Sounds: ${Sound.on.s ? 'on' : 'off'}</button>`;
  const bindSnd = () => on('[data-s]', b => { const k = b.dataset.s, v = Sound.toggle(k); b.textContent = (k === 'm' ? 'Music: ' : 'Sounds: ') + (v ? 'on' : 'off'); });
  function openMenu() {
    sheet(`<h1>Lab is paused</h1><p>Your spot saves itself after every line, so you can close this tab whenever.</p><div class="btns"><button class="btn go" data-x="back">Back to it</button></div><div class="btns"><button class="btn" data-x="rewind">Undo last choice</button><button class="btn" data-x="map">Story map</button><button class="btn" data-x="stats">Stats</button><button class="btn" data-x="ends">Endings</button><button class="btn" data-x="title">Quit to title</button></div><div class="btns">${sndBtns()}</div>`);
    bindSnd(); on('[data-x]', b => ({ back: closeOver, rewind: () => { if (!rewind()) pop('Nothing to undo yet'); }, map: () => openMap(openMenu), stats: () => openStats(openMenu), ends: () => endings(openMenu), title: toTitle })[b.dataset.x]());
  }
  function openLog() { sheet(`<h1>What just happened</h1><div class="panel">${G.M.log.slice(-90).map(l => `<div class="logl ${l.pick ? 'pick' : ''}" style="--c:${CAST[l.who] ? CAST[l.who].color : '#6b7a94'}">${l.name ? `<b>${esc(l.name)}</b>` : ''}${l.think ? '<i>' : ''}${plain(l.text)}${l.think ? '</i>' : ''}</div>`).join('') || 'Nothing yet.'}</div><button class="btn go" data-x>Close</button>`); on('[data-x]', closeOver); const p = el.over.querySelector('.panel'); p.scrollTop = p.scrollHeight; }
  function openStats(back) {
    const S = G.S, c = C[S.me], L = S.isLove();
    sheet(`<h1>${esc(c.name)}</h1><div class="stats"><div class="panel st1">${L ? Share.radar(S, 380) : `<div class="bigp"><svg viewBox="100 10 400 440">${Cast.svg(S.me, { expr: 'smirk', outfit: fitOf(S.me) })}</svg></div>`}<div class="abil"><b>${c.ability}</b>${c.does}</div></div><div class="panel st2">${L ? `<h3>Chris's heart</h3>${S.board().map((r, i) => `<div class="hrow ${r[0] === S.me ? 'me' : ''}"><span class="hd">${head(r[0], i ? 'smile' : 'happy')}</span><b>${CAST[r[0]].name}</b><i><u style="width:${Math.min(100, r[1] / Math.max(60, S.board()[0][1]) * 100)}%;background:${CAST[r[0]].color}"></u></i><span>${Math.round(r[1])}</span></div>`).join('')}` : ''}<div class="reps">${Share.report(S).map(r => `<div><span>${r[0]}</span><b>${esc(r[1])}</b></div>`).join('')}</div></div></div><button class="btn go" data-x>Close</button>`);
    on('[data-x]', () => back ? back() : closeOver());
  }
  let mapTab = '';
  function openMap(back, tab) {
    const N = store.get('nodes', {}), ends = store.get('ends', []), all = progress(), me = tab || mapTab || (G && G.S.me) || (store.get('save', {}) || {}).me || 'colin'; mapTab = me;
    const m = DATA.map[me], f = N[me] || {}, CW = 138, RH = 92, maxX = Math.max(...m.map(n => n.x)), maxY = Math.max(...m.map(n => n.y)), W = (maxX + 1) * CW + 40, H = (maxY + 1) * RH + 30, X = n => 20 + n.x * CW + CW / 2, Y = n => 14 + n.y * RH + RH / 2, by = {}; m.forEach(n => { by[n.id] = n; });
    const trail = G && G.S.me === me ? G.S.trail : [], cur = G && G.S.me === me ? G.scene : '', ran = (a, b) => { const i = trail.indexOf(b); return i > 0 && trail[i - 1] === a; };
    sheet(`<h1>Story map</h1><div class="prog"><span>Whole story: <b>${all[0]} of ${all[1]}</b> scenes found</span><span class="therm"><u style="width:${all[0] / all[1] * 100}%"></u></span><span>Endings: <b>${Object.keys(DATA.endings).filter(k => ends.includes(k)).length} of ${Object.keys(DATA.endings).length}</b></span></div><div class="tabs">${Object.keys(DATA.map).map(k => { const lock = C[k].secret && !unlocked(); return `<button class="tab ${k === me ? 'on' : ''}" data-t="${k}" ${lock ? 'disabled' : ''} style="--c:${CAST[k].color}"><span class="hd">${lock ? '🔒' : head(k, 'smile')}</span>${lock ? '???' : C[k].name.replace('Prof. ', '')}<i>${pct(progress(k))}%</i></button>`; }).join('')}</div>
      <div class="mapbox"><div class="map" style="width:${W}px;height:${H}px"><svg width="${W}" height="${H}">${m.map(n => n.from.map(p => { const a = by[p], x1 = X(a) + 40, y1 = Y(a) - 12, x2 = X(n) - 40, y2 = Y(n) - 12, q = (x2 - x1) * .5, known = f[n.id] && f[p]; return `<path d="M${x1} ${y1}C${x1 + q} ${y1} ${x2 - q} ${y2} ${x2} ${y2}" class="${ran(p, n.id) ? 'ran' : known ? 'known' : ''}"/>`; }).join('')).join('')}</svg>${m.map(n => { const E = n.end && DATA.endings[n.end], got = f[n.id]; return `<button class="node ${got ? 'got' : ''} ${E ? 'endn' + (E.star ? ' star' : '') + (E.dead ? ' dead' : '') : ''} ${n.id === cur ? 'cur' : ''}" data-n="${n.id}" ${got ? '' : 'disabled'} style="left:${X(n)}px;top:${Y(n)}px;--c:${CAST[me].color}"><span class="ic">${got ? (E ? (E.dead ? '💀' : E.star ? '⭐' : '🏁') : n.icon) : E ? '🏁' : '?'}</span><b>${got ? esc(E ? E.title : n.name) : '???'}</b></button>`; }).join('')}</div></div><p class="mhint">${Object.keys(f).length ? 'Tap any scene you have found to jump back to it. You keep the stats you had when you were last there.' : `You have not played as ${C[me].name} yet.`}</p><div class="btns"><button class="btn go" data-x>${G ? 'Back' : 'Close'}</button>${Object.keys(f).length ? '' : `<button class="btn" data-p>Play as ${C[me].name}</button>`}</div>`, 'mapsheet');
    const box = el.over.querySelector('.mapbox'), focus = by[cur] || m.filter(n => f[n.id]).pop(); if (focus) box.scrollLeft = X(focus) - box.clientWidth / 2;
    on('[data-t]', b => openMap(back, b.dataset.t)); on('[data-x]', () => back ? back() : closeOver()); on('[data-p]', () => start(me));
    on('[data-n]', b => { const n = by[b.dataset.n], snap = f[n.id], S = Engine.load(JSON.parse(snap)); const d = document.createElement('div'); d.className = 'ask'; d.innerHTML = `<div><h3>${esc(n.end ? DATA.endings[n.end].title : n.name)}</h3><p>Jump back here as <b>${C[me].name}</b>?${S.isLove() ? ` You had ${Math.round(S.heart)} hearts and were in ${S.ord(S.place())} place.` : ''}${G ? ' Your current spot will be left behind, but every scene you have found stays on the map.' : ''}</p><div class="btns"><button class="btn go">Jump</button><button class="btn">Never mind</button></div></div>`; el.over.appendChild(d); const [a, c] = d.querySelectorAll('button'); a.onclick = ev => { ev.stopPropagation(); Sound.play('day'); play({ scene: n.id, snap }); }; c.onclick = ev => { ev.stopPropagation(); d.remove(); }; });
  }
  function endings(back) {
    const got = store.get('ends', []), E = DATA.endings, ids = Object.keys(E);
    sheet(`<h1>Endings: ${ids.filter(i => got.includes(i)).length} of ${ids.length}</h1><div class="panel"><div class="end">${ids.map((k, i) => got.includes(k) ? `<div class="ecard ${E[k].star ? 'star' : ''} ${E[k].dead ? 'dead' : ''}"><b>${i + 1}. ${E[k].title}</b>${E[k].sub.replace('{nm(partner)}', 'Somebody')}</div>` : `<div class="ecard no"><b>${i + 1}. ???</b>Hint: ${E[k].hint}</div>`).join('')}</div></div><button class="btn go" data-x>Close</button>`); on('[data-x]', () => back ? back() : closeOver());
  }
  function finish(id) {
    const E = DATA.endings[id], S = G.S, ids = Object.keys(DATA.endings), got = store.get('ends', []), isNew = !got.includes(id), hadChris = unlocked(); if (isNew) { got.push(id); store.set('ends', got); }
    store.del('save'); wipeStage(); G.M.cast = []; el.box.hidden = el.bar.hidden = el.hud.hidden = true; clearBits(); Sound.music(E.dead ? 'night' : 'ending'); Sound.play(E.dead ? 'boom' : 'win'); rain(E.rain || 'confetti');
    const L = S.isLove(), P = progress(S.me);
    el.over.innerHTML = `<div id="ending" class="${E.dead ? 'dead' : ''} ${E.star ? 'star' : ''}"><div class="art">${Share.art(id, S)}</div><div class="no">${id === 'true' ? 'THE TRUE ENDING' : `ENDING ${ids.indexOf(id) + 1} OF ${ids.length}`}${isNew ? ' · NEW!' : ''}</div><h1>${E.title}</h1><p class="esub">${esc(Share.sub(id, S))}</p>${!hadChris ? '<p class="unlock">🔓 New character unlocked: <b>Chris</b>. Be the prize.</p>' : ''}<div class="rep"><h2>Final report: ${esc(S.nm(S.me))}</h2><div class="rr">${L ? `<div class="rad">${Share.radar(S, 300)}</div>` : ''}<div class="rl">${Share.report(S).map(r => `<div><span>${r[0]}</span><b>${esc(r[1])}</b></div>`).join('')}<div><span>Story found as ${esc(S.nm(S.me))}</span><b>${pct(P)}%</b></div></div></div>${S.poem ? `<blockquote>${esc(S.poem).replace(/\n/g, '<br>')}</blockquote>` : ''}</div><div class="btns"><button class="btn go" data-x="share">Share this ending</button></div><div class="btns"><button class="btn" data-x="last">Undo the last choice</button><button class="btn" data-x="map">Story map</button><button class="btn" data-x="again">Play somebody else</button><button class="btn" data-x="ends">All endings</button><button class="btn" data-x="title">Title</button></div></div>`;
    el.over.hidden = false; el.over.scrollTop = 0; const again = () => finish(id);
    on('[data-x]', b => ({ again: () => pickMode(), last: () => rewind(), ends: () => endings(again), map: () => openMap(again, S.me), title: toTitle, share: () => shareBox(id, S) })[b.dataset.x]());
  }
  async function shareBox(id, S) {
    const d = document.createElement('div'); d.className = 'ask share'; d.innerHTML = '<div><h3>Developing your photo...</h3></div>'; el.over.appendChild(d); let cv, blob;
    try { cv = await Share.picture(id, S, pct(progress())); blob = await new Promise((r, j) => cv.toBlob(b => b ? r(b) : j(new Error('no image')), 'image/png')); } catch (e) { d.firstChild.innerHTML = '<h3>The photo did not develop</h3><p>Your browser would not draw the picture. A screenshot of this page works too.</p><div class="btns"><button class="btn go">Close</button></div>'; d.querySelector('button').onclick = () => d.remove(); return; }
    const name = `chris-tallization-${DATA.endings[id].title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.png`, file = new File([blob], name, { type: 'image/png' }), can = navigator.canShare && navigator.canShare({ files: [file] }), clip = window.ClipboardItem && navigator.clipboard && navigator.clipboard.write, url = URL.createObjectURL(blob);
    d.firstChild.innerHTML = `<img alt="Your ending" src="${url}"><div class="btns">${can ? '<button class="btn go" data-y="s">Share</button>' : ''}<button class="btn ${can ? '' : 'go'}" data-y="d">Save image</button>${clip ? '<button class="btn" data-y="c">Copy image</button>' : ''}<button class="btn" data-y="x">Close</button></div>`;
    d.querySelectorAll('[data-y]').forEach(b => b.onclick = async ev => { ev.stopPropagation(); const k = b.dataset.y; try { if (k === 's') await navigator.share({ files: [file], title: 'Chris-tallization', text: `I got "${DATA.endings[id].title}" in Chris-tallization.` }); if (k === 'd') { const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); b.textContent = 'Saved!'; } if (k === 'c') { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); b.textContent = 'Copied!'; } } catch (e) { if (e.name !== 'AbortError') b.textContent = 'Did not work. Try Save'; } if (k === 'x') { d.remove(); URL.revokeObjectURL(url); } });
  }
  let picked = 'colin';
  function pickMode() {
    const lock = k => C[k].secret && !unlocked(), draw = () => {
      const c = C[picked], K = CAST[picked], S = Engine.newState(picked, 1), P = progress(picked), ex = { colin: 'smirk', graydon: 'deadpan', justin: 'happy', vicky: 'smug', walker: 'smile', tony: 'wink', sterling: 'deadpan', flexner: 'proud', gary: 'worried', chris: 'happy' }[picked];
      sheet(`<h1>Who are you?</h1><div class="pick"><div class="roster">${Object.keys(C).map((k, i) => `${i === 6 ? '<i class="sep">Faculty and others: shorter side stories</i>' : ''}<button class="who ${i > 5 ? 'q' : ''} ${k === picked ? 'on' : ''}" data-k="${k}" ${lock(k) ? 'disabled' : ''} style="--c:${CAST[k].color}"><span class="v">${lock(k) ? '<em>🔒</em>' : `<svg viewBox="110 8 380 330" preserveAspectRatio="xMidYMax meet">${Cast.svg(k, { expr: k === picked ? 'happy' : 'smile', pose: 'idle' })}</svg>`}</span><b>${lock(k) ? '???' : C[k].name.replace('Prof. ', '')}</b></button>`).join('')}</div>
        <div class="info" style="--c:${K.color}"><div class="fig"><svg viewBox="40 0 520 720" preserveAspectRatio="xMidYMin slice">${Cast.svg(picked, { expr: ex, outfit: picked === 'chris' ? 'base' : undefined })}</svg></div><div class="txt"><h2>${esc(c.name)}${picked === 'colin' ? ' <small>★ recommended</small>' : ''}</h2><i>${esc(c.from)}</i><p>${esc(c.line)}</p><div class="abil"><b>${c.ability}</b>${c.does}</div><div class="sbars">${Engine.STATS.map(k => `<span>${DATA.statIcon[k]} ${DATA.statNames[k]}</span><u><s style="width:${S[k]}%"></s></u><em>${k === 'gpa' ? S.gpt(S[k]) : S[k]}</em>`).join('')}</div>${c.awe ? `<div class="awe">${c.awe}</div>` : ''}${P[0] ? `<div class="found">Story found: ${pct(P)}%</div>` : ''}<button class="btn go" data-go>Play as ${esc(c.name)}</button></div></div></div><button class="btn sm" data-x>Back</button>`, 'picker');
      on('.who', b => { picked = b.dataset.k; const y = el.over.scrollTop; draw(); el.over.scrollTop = y; if (tall()) el.over.querySelector('.info').scrollIntoView({ block: 'nearest' }); }); on('[data-go]', () => start(picked)); on('[data-x]', toTitle);
    }; draw();
  }
  let titleFigs = [];
  function toTitle() {
    runId++; Mini.stop(); busy = typing = keyPick = null; wipeStage(); G = null; titleFigs.forEach(f => f.kill()); titleFigs = [];
    [el.box, el.bar, el.hud, el.phone, el.ch, el.card, el.mini].forEach(x => x.hidden = true); el.fx.innerHTML = ''; Sound.music('title');
    const sv = store.get('save', null), ok = sv && Engine.scenes[sv.scene] && C[sv.me], P = tall(), pr = progress();
    el.over.innerHTML = `<div id="title"><div class="tbg">${Backgrounds.svg('lab.blown')}</div>${Array.from({ length: 16 }, (_, i) => `<i class="petal" style="left:${i * 6.6}%;font-size:${14 + (i * 7) % 18}px;--dx:${(i % 5 - 2) * 50}px;--r:${i * 60}deg;animation-duration:${8 + (i * 3) % 8}s;animation-delay:-${i * 1.3}s">${i % 3 ? '💎' : '💗'}</i>`).join('')}<div class="cast"></div><div class="shade"></div><div class="logo"><div class="a">Chris<span>-tallization</span></div><div class="b">An Organic Chemistry Love Story</div></div><div class="menu">${ok ? `<button class="btn go" data-x="cont">Continue as ${esc(C[sv.me].name)}</button>` : ''}<div class="btns"><button class="btn ${ok ? '' : 'go'}" data-x="new">${ok ? 'New game' : 'Start the lab'}</button>${pr[0] ? `<button class="btn" data-x="map">Story map (${pct(pr)}%)</button>` : ''}<button class="btn" data-x="ends">Endings</button></div><div class="btns">${sndBtns()}</div><div class="fine">A loving parody of a lab section. The professors are made up. Nobody should cook anything, in any closet, ever.</div></div></div>`;
    el.over.hidden = false; const host = el.over.querySelector('.cast');
    (P ? [['vicky', 14, 'love'], ['walker', 86, 'love'], ['colin', 32, 'smirk'], ['tony', 68, 'love'], ['chris', 50, 'worried']] : [['graydon', 8, 'blush'], ['justin', 22, 'love'], ['vicky', 36, 'love'], ['walker', 78, 'love'], ['tony', 92, 'love'], ['colin', 64, 'smirk'], ['chris', 50, 'worried']]).forEach(([id, x, ex], i) => { const d = document.createElement('div'), h = id === 'chris' ? 1.06 : id === 'colin' ? 1 : .92; d.className = 'sp on'; d.style.cssText = `left:${x}%;--h:${(P ? 50 : 86) * h * (CAST[id].scale || 1)}vh;--dy:${P ? '-22vh' : '17%'};z-index:${id === 'chris' ? 4 : id === 'colin' ? 3 : 2}`; host.appendChild(d); titleFigs.push(new Figure(d, id, { expr: ex, outfit: id === 'chris' ? 'coat' : 'base', pose: id === 'chris' ? 'clipboard' : id === 'colin' ? 'flask' : undefined })); });
    bindSnd(); on('[data-x]', b => ({ cont: () => { const good = sv.v === ver(sv.scene); play({ scene: sv.scene, snap: sv.snap, log: good ? sv.log : [], at: good ? sv.at : 0, bg: sv.bg }); }, new: pickMode, map: () => openMap(toTitle), ends: () => endings(toTitle) })[b.dataset.x]());
  }

  /* ---------- input ---------- */
  el.box.onclick = el.stage.onclick = el.bg.onclick = el.phone.onclick = el.card.onclick = advance;
  el.game.addEventListener('click', e => { if (e.target === el.game) advance(); });
  el.bar.onclick = e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); Sound.boot(); Sound.play('hover'); ({ menu: openMenu, stats: () => openStats(), map: () => openMap(null, G.S.me), log: openLog, auto: () => { auto = !auto; skip = false; barState(); if (auto) advance(); }, skip: () => { skip = !skip; auto = false; barState(); if (skip) advance(); } })[b.dataset.b](); b.blur(); };
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || !G) return;
    if (e.key === 'Escape') { if (!el.mini.hidden) return; if (el.over.hidden) openMenu(); else { const b = el.over.querySelector('.ask .btn:last-child') || el.over.querySelector('.sheet:not(.round) [data-x=back],.sheet:not(.round) .btn.go[data-x=""]'); if (b) b.click(); } return; }
    if (!el.mini.hidden) return;
    if (!el.over.hidden) { const r = el.over.querySelector('.round .go'); if (r && (e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); r.click(); } return; }
    if (/^[1-9]$/.test(e.key) && keyPick) { keyPick(+e.key - 1); return; }
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { if (document.activeElement && document.activeElement.matches('#choices button')) return; e.preventDefault(); if (!e.repeat) advance(); }
    if (e.key === 'a') el.bar.querySelector('[data-b=auto]').click(); if (e.key === 's') el.bar.querySelector('[data-b=skip]').click(); if (e.key === 'l') openLog(); if (e.key === 'm') openMap(null, G.S.me);
  });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (G) paintCast(); else if (el.over.querySelector('#title')) toTitle(); }, 200); });
  addEventListener('pointerdown', () => Sound.boot(), { once: true });
  window.GAME = { play, start, finish, advance, rewind, openMap, toTitle, jump: (me, scene, tweak) => { const S = Engine.newState(me, 7); if (tweak) tweak(S); play({ scene, snap: JSON.stringify(S) }); }, get G() { return G; }, get typing() { return !!typing; }, get waiting() { return !!busy; } };
  toTitle();
})();
