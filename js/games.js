/* The minigames. Mini.play({game, o:{skin, level, vs, who}, title, how, me, wear, poetry}) -> Promise<{score 0-100, text}>. */
(function (G) {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), R = (a, b) => a + Math.random() * (b - a), pickOf = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = ms => new Promise(r => setTimeout(r, ms)), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const snd = (n, a) => G.Sound && Sound.play(n, a);
  // pictures loaded from a string must be strict XML, so let the browser tidy the markup first
  const xml = str => { const d = document.createElement('div'); d.innerHTML = str; return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(d.firstChild)); };
  const heads = {};
  const headURL = (id, ex, fit) => { const k = [id, ex, fit].join(); return heads[k] || (heads[k] = xml(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="260" viewBox="150 14 300 325">${Cast.svg(id, { expr: ex || 'happy', outfit: fit, pose: 'idle' })}</svg>`)); };
  const img = (id, ex, fit) => { const i = new Image(); i.src = headURL(id, ex, fit); return i; };
  const figure = (id, o, vb) => `<svg viewBox="${vb || '0 0 600 1000'}" preserveAspectRatio="xMidYMax meet">${Cast.svg(id, o)}</svg>`;

  let kill = null; // stops whatever is running, used when the player quits to the menu

  /* one running game: collects listeners and timers so everything is cleaned up at the end */
  function context(body, o) {
    const off = []; let dead = false;
    const c = {
      body, o, lvl: o.o.level || 1, me: o.me, get dead() { return dead; },
      on(t, e, f, x) { t.addEventListener(e, f, x); off.push(() => t.removeEventListener(e, f, x)); },
      loop(f) { let last = performance.now(); const t = now => { if (dead) return; const dt = Math.min(.05, (now - last) / 1000); last = now; f(dt, now); requestAnimationFrame(t); }; requestAnimationFrame(t); },
      hold(t, set) { c.on(t, 'pointerdown', e => { if (e.target.closest('[data-stop]')) return; e.preventDefault(); set(true); }); c.on(window, 'pointerup', () => set(false)); c.on(window, 'pointercancel', () => set(false)); c.on(window, 'blur', () => set(false)); c.on(window, 'keydown', e => { if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); if (!e.repeat) set(true); } }); c.on(window, 'keyup', e => { if (e.code === 'Space' || e.code === 'ArrowUp') set(false); }); },
      end() { dead = true; off.splice(0).forEach(f => f()); }
    };
    return c;
  }
  function canvas(c, W, H) {
    const cv = document.createElement('canvas'), g = cv.getContext('2d'); let k = 1; cv.className = 'mgcanvas'; c.body.appendChild(cv);
    const fit = () => { const r = c.body.getBoundingClientRect(), s = Math.min(r.width / W, r.height / H) || .5, d = Math.min(2, devicePixelRatio || 1); cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px'; cv.width = W * s * d; cv.height = H * s * d; k = s * d; }; fit(); c.on(window, 'resize', fit);
    return { cv, g, W, H, start() { g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; }, x: e => (e.clientX - cv.getBoundingClientRect().left) / cv.getBoundingClientRect().width * W };
  }
  const tall = () => innerWidth < innerHeight * .9;
  const bar = (v, c) => `<div class="mgbar"><u style="width:${clamp(v, 0, 100)}%;background:${c || 'var(--pink)'}"></u></div>`;

  const GAMES = {
    /* hold to drip, stop at the faintest pink */
    async titrate(c) {
      const win = [0, 7, 5, 4][c.lvl], res = [];
      c.body.innerHTML = `<div class="tit"><svg viewBox="0 0 420 460"><rect x="190" y="0" width="40" height="230" rx="6" fill="#fff" opacity=".92" stroke="#53302a" stroke-width="4"/><rect class="bl" x="194" y="4" width="32" height="222" fill="#bfe8f7"/>${Array.from({ length: 11 }, (_, i) => `<path d="M194 ${14 + i * 20}h${i % 5 ? 10 : 18}" stroke="#53302a" stroke-width="2"/>`).join('')}<path d="M202 230h16l-4 26h-8z" fill="#fff" stroke="#53302a" stroke-width="4"/><circle cx="238" cy="240" r="9" fill="#2b56b8" stroke="#53302a" stroke-width="3"/><circle class="dr" cx="210" cy="270" r="6" fill="#9fdcf2" opacity="0"/><path d="M184 280V322L104 430Q98 448 118 448H302Q322 448 316 430L236 322V280Z" fill="#f4fcff" stroke="#53302a" stroke-width="5"/><path class="lq" d="M150 368L107 428Q102 444 120 444H300Q318 444 313 428L270 368Q240 358 210 368T150 368Z" fill="#eef9fc"/><path class="pk" d="M150 368L107 428Q102 444 120 444H300Q318 444 313 428L270 368Q240 358 210 368T150 368Z" fill="#ff3f9a" opacity="0"/><ellipse class="sw" cx="210" cy="382" rx="34" ry="9" fill="#ff3f9a" opacity="0"/></svg><div class="tside"><b class="tn"></b><button class="btn go big" data-hold>HOLD TO DRIP</button><button class="btn" data-stop data-done>DONE</button><p class="tmsg"></p></div></div>`;
      const q = s => $(s, c.body); let hold = false, T;
      c.hold(c.body, v => { hold = v; q('[data-hold]').classList.toggle('on', v); });
      const flasks = 2;
      for (let f = 0; f < flasks; f++) {
        let vol = 0, press = 0, flash = 0, done; T = R(42, 78); q('.tn').textContent = `Flask ${f + 1} of ${flasks}`; q('.tmsg').textContent = 'The swirl lasts longer when you are close.'; q('[data-done]').disabled = false;
        const fin = new Promise(r => { done = r; }); let live = true, tick = 0;
        q('[data-done]').onclick = e => { e.stopPropagation(); if (vol > 4) done(); }; const enter = e => { if (e.key === 'Enter') { e.preventDefault(); if (vol > 4) done(); } }; c.on(window, 'keydown', enter);
        c.loop((dt, now) => {
          if (!live) return; press = hold ? press + dt : 0; if (hold) { vol += dt * Math.min(24, 5 + press * 9); if (now - tick > 170 - Math.min(110, press * 50)) { tick = now; snd('hover'); } }
          const d = vol - T, near = clamp(1 + d / 16, 0, 1); flash = hold ? near * near * .85 : Math.max(0, flash - dt * (3.4 - near * 2.9));
          q('.bl').setAttribute('y', 4 + vol * 2.1); q('.bl').setAttribute('height', Math.max(0, 222 - vol * 2.1)); q('.dr').setAttribute('opacity', hold ? 1 : 0); q('.dr').setAttribute('cy', 262 + (now / 3) % 80);
          q('.sw').setAttribute('opacity', d < 0 ? flash : 0); q('.sw').setAttribute('rx', 24 + near * 46); q('.pk').setAttribute('opacity', d < 0 ? near * near * .05 : d < win ? .16 + d / win * .12 : Math.min(.95, .3 + (d - win) * .06));
          if (vol >= 100) done();
        });
        await fin; live = false; if (c.dead) return 0; const d = vol - T, s = d < -1 ? 100 + (d + 1) * 8 : d <= win ? 100 - Math.max(0, d) / win * 14 : 84 - (d - win) * 8; res.push(clamp(s, 0, 100));
        q('.tmsg').innerHTML = d < -1 ? `Too soon! It was ${-d < 6 ? '*this* close'.replace(/\*/g, '') : 'still basically water'}.` : d <= win ? 'PERFECT. A rumor of pink.' : d < win + 6 ? 'A little loud. Still pink.' : 'That is magenta. It has a podcast.'; q('[data-done]').disabled = true; snd(s > 60 ? 'right' : 'bad'); await wait(1500);
      }
      return res.reduce((a, b) => a + b, 0) / res.length;
    },

    async quiz(c) {
      const deck = shuffle(DATA.quiz[c.o.o.skin || 'orgo']).slice(0, 5), T = [0, 20, 16, 12][c.lvl]; let right = 0;
      for (let i = 0; i < deck.length; i++) {
        const [q, ...a] = deck[i], opts = shuffle(a); let left = T, done;
        c.body.innerHTML = `<div class="quiz"><div class="qn">${i + 1} / ${deck.length} &nbsp; ${'●'.repeat(right)}</div>${bar(100)}<h3>${esc(q)}</h3><div class="qo">${opts.map((o, k) => `<button class="opt" data-k="${k}"><i>${k + 1}</i>${esc(o)}</button>`).join('')}</div></div>`;
        const p = new Promise(r => { done = r; }); let live = true; c.body.querySelectorAll('.opt').forEach(b => { b.onclick = () => live && done(+b.dataset.k); }); c.on(window, 'keydown', e => { if (live && /^[1-4]$/.test(e.key)) done(+e.key - 1); });
        const u = $('.mgbar u', c.body); c.loop(dt => { if (!live) return; left -= dt; u.style.width = left / T * 100 + '%'; if (left < 4) u.style.background = '#e0433f'; if (left <= 0) done(-1); });
        const k = await p; live = false; if (c.dead) return 0; const ok = opts[k] === a[0]; if (ok) right++; c.body.querySelectorAll('.opt').forEach((b, j) => { if (opts[j] === a[0]) b.classList.add('good'); else if (j === k) b.classList.add('no'); }); snd(ok ? 'right' : 'bad'); await wait(ok ? 750 : 1500); if (c.dead) return 0;
      }
      return right / deck.length * 100;
    },

    async poem(c) {
      const lec = c.o.o.skin === 'lecture', set = lec ? DATA.poems.lecture : c.me === 'colin' ? DATA.poems.colin : DATA.poems.ode, P = lec ? set[(c.lvl - 1) % set.length] : pickOf(set), words = []; let pts = 0, max = 0;
      const plain = i => `${P.l[i][0]} ${words[i]}${/^[.,?!"]/.test(P.l[i][2]) ? '' : ' '}${P.l[i][2]}`.trim();
      const draw = i => P.l.map((l, k) => k > i ? '' : `<p>${esc(l[0])} <b class="${k === i && !words[k] ? 'blank' : ''}">${words[k] ? esc(words[k]).replace(/\*/g, '') : '&nbsp;'.repeat(12)}</b>${/^[.,?!"]/.test(l[2]) ? '' : ' '}${esc(l[2])}</p>`).join('');
      for (let i = 0; i < P.l.length; i++) {
        const opts = shuffle(P.l[i][1]); max += 3;
        c.body.innerHTML = `<div class="poem ${lec ? 'chalk' : ''}"><div class="page"><h3>${esc(P.t)}</h3>${draw(i)}</div><div class="qo">${opts.map((o, k) => `<button class="opt ${c.me === 'colin' && !lec ? 'shine' : ''}" data-k="${k}">${esc(o[0]).replace(/\*/g, '')}</button>`).join('')}</div></div>`;
        const k = await new Promise(r => { c.body.querySelectorAll('.opt').forEach(b => { b.onclick = () => r(+b.dataset.k); }); c.on(window, 'keydown', e => { if (/^[1-4]$/.test(e.key) && opts[+e.key - 1]) r(+e.key - 1); }); }); if (c.dead) return 0;
        words[i] = opts[k][0]; pts += opts[k][1]; snd(opts[k][1] >= 2 ? 'love' : opts[k][1] ? 'hover' : 'buzz');
      }
      c.body.innerHTML = `<div class="poem ${lec ? 'chalk' : ''}"><div class="page done"><h3>${esc(P.t)}</h3>${draw(9)}</div></div>`; await wait(2600);
      const natural = lec ? 0 : clamp(((c.o.poetry || 50) - 50) / 5, -4, 10); return { score: pts / max * 100 + natural, text: lec ? '' : P.t + '\n' + P.l.map((_, i) => plain(i)).join('\n') };
    },

    async lift(c) {
      const reps = 6, id = c.me, flex = c.o.o.skin === 'flex', fig = p => figure(id, { expr: p ? 'happy' : 'angry', pose: p ? 'cheer' : 'fist', outfit: c.o.wear }, flex ? '-60 60 720 640' : '60 80 480 560');
      c.body.innerHTML = `<div class="lift"><div class="lf"><div class="lb"><i></i></div><div class="lg">${fig(0)}</div></div><div class="lm"><u></u><b></b></div><div class="lr"></div><button class="btn go big" data-hit>LIFT!</button></div>`;
      const Q = s => $(s, c.body), zone = Q('.lm u'), mk = Q('.lm b'); let pts = 0;
      for (let r = 0; r < reps; r++) {
        const w = [0, 30, 23, 17][c.lvl] - r * 1.1, z = R(12, 88 - w), sp = (.62 + r * .09 + c.lvl * .1); zone.style.left = z + '%'; zone.style.width = w + '%'; Q('.lr').textContent = `Rep ${r + 1} of ${reps}`;
        let t = R(0, 2), pos = 0, hit, live = true; const p = new Promise(res => { hit = res; });
        c.loop(dt => { if (!live) return; t += dt * sp; const f = t % 2; pos = (f < 1 ? f : 2 - f) * 100; mk.style.left = pos + '%'; });
        const go = e => { if (live) { e && e.preventDefault && e.preventDefault(); hit(); } }; Q('[data-hit]').onpointerdown = go; c.on(window, 'keydown', e => { if (live && (e.code === 'Space' || e.code === 'Enter') && !e.repeat) go(e); });
        await p; live = false; if (c.dead) return 0; const d = Math.abs(pos - (z + w / 2)), ok = d <= w / 2 + 1; pts += ok ? (d < w * .22 ? 1 : .82) : d < w ? .3 : 0;
        Q('.lf').classList.toggle('up', ok); Q('.lg').innerHTML = fig(ok ? 1 : 0); Q('.lr').textContent = ok ? (d < w * .22 ? 'PERFECT FORM' : 'Clean!') : 'Wobbly...'; snd(ok ? 'boom' : 'buzz'); await wait(620); Q('.lf').classList.remove('up'); Q('.lg').innerHTML = fig(0); await wait(160);
      }
      return pts / reps * 100;
    },

    async simon(c) {
      const K = { ritual: [['🕯️', 'Candle'], ['💀', 'Skull'], ['🐶', 'Dan'], ['🍖', 'Ham'], ['📜', 'Page']], mob: [['👏', 'Clap'], ['🙌', 'Hands'], ['🕺', 'Point'], ['🦵', 'Kick'], ['🍗', 'Nugget']], skincare: [['🧼', 'Cleanse'], ['💧', 'Tone'], ['🥒', 'Cucumber'], ['🧴', 'Cream'], ['✨', 'Glow']], pose: [['💪', 'Biceps'], ['🦵', 'Quads'], ['🦋', 'Lats'], ['🍞', 'Buns'], ['😤', 'Neck']] }[c.o.o.skin] || [];
      const n = c.lvl < 2 ? 4 : 5, keys = K.slice(0, n), rounds = [3, 4, 5].concat(c.lvl > 1 ? [6] : []), seq = []; let passed = 0, strike = 0; const col = ['#ef5b8f', '#f3b53b', '#4fae7c', '#3f8fd6', '#9a6be0'];
      c.body.innerHTML = `<div class="simon"><div class="sm">Watch...</div><div class="pads">${keys.map((k, i) => `<button class="pad" data-i="${i}" style="--c:${col[i]}"><span>${k[0]}</span>${k[1]}</button>`).join('')}</div><div class="sd"></div></div>`;
      const pad = i => $(`[data-i="${i}"]`, c.body), msg = t => { $('.sm', c.body).textContent = t; }; let got = null; const press = i => { if (got && keys[i]) { const g = got; got = null; g(i); } };
      const lit = async (i, ms) => { pad(i).classList.add('lit'); snd('note', i); await wait(ms); pad(i).classList.remove('lit'); };
      c.body.querySelectorAll('.pad').forEach(b => { b.onpointerdown = e => { e.preventDefault(); press(+b.dataset.i); }; }); c.on(window, 'keydown', e => { if (/^[1-5]$/.test(e.key)) press(+e.key - 1); });
      for (const len of rounds) {
        while (seq.length < len) { let k; do { k = Math.floor(Math.random() * n); } while (k === seq[seq.length - 1] && Math.random() < .7); seq.push(k); }
        for (;;) {
          msg('Watch...'); await wait(450); for (const k of seq) { if (c.dead) return 0; await lit(k, c.lvl > 2 ? 300 : 380); await wait(120); } msg('Your turn!'); let ok = true;
          for (let i = 0; i < seq.length; i++) { $('.sd', c.body).textContent = '●'.repeat(i) + '○'.repeat(seq.length - i); const k = await new Promise(r => { got = r; }); if (c.dead) return 0; lit(k, 170); if (k !== seq[i]) { ok = false; break; } }
          $('.sd', c.body).textContent = ''; if (ok) { passed++; msg('Yes!'); snd('right'); await wait(550); break; }
          strike++; snd('bad'); msg(strike > 1 ? 'Out of order. Out of time.' : 'Not quite. One more try...'); await wait(900); if (strike > 1) return passed / rounds.length * 100;
        }
      }
      return 100 - strike * 12;
    },

    async dance(c) {
      const W = 520, H = 460, V = canvas(c, W, H), g = V.g, bpm = [0, 104, 118, 132][c.lvl], beat = 60 / bpm, n = [0, 24, 30, 36][c.lvl], ln = 520 / 4, Y = H - 74, sp = 250, glyph = c.o.o.skin === 'pose' ? ['💪', '🦵', '🦋', '😤'] : null, col = ['#ff5c9a', '#4bb3e0', '#5fc98a', '#ffc04a'];
      const N = []; let t0 = 2; for (let i = 0; i < n; i++) { N.push({ t: t0, k: Math.floor(Math.random() * 4) }); t0 += beat * pickOf(i % 4 === 3 ? [1, 1, .5] : [1, 1, .5, 1.5].slice(0, 2 + c.lvl)); }
      let t = 0, pts = 0, combo = 0, say = '', sayT = 0, best = 0; const fl = [0, 0, 0, 0], me = img(c.me, 'happy', c.o.wear); let fin; const p = new Promise(r => { fin = r; });
      const hit = k => { fl[k] = .16; const x = N.filter(a => !a.d && a.k === k && Math.abs(a.t - t) < .19).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0]; if (!x) { combo = 0; return; } x.d = 1; const e = Math.abs(x.t - t); pts += e < .085 ? 1 : .75; combo++; best = Math.max(best, combo); say = e < .085 ? 'PERFECT' : 'Nice'; sayT = .5; snd('note', k); };
      c.on(V.cv, 'pointerdown', e => { e.preventDefault(); hit(clamp(Math.floor(V.x(e) / ln), 0, 3)); }); c.on(window, 'keydown', e => { const k = { ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3, d: 0, f: 1, j: 2, k: 3 }[e.key]; if (k !== undefined) { e.preventDefault(); if (!e.repeat) hit(k); } });
      const arrow = (x, y, k, s, f) => { g.save(); g.translate(x, y); if (glyph) { g.font = `${s * 1.5}px serif`; g.fillText(glyph[k], 0, 2); } else { g.rotate([Math.PI, Math.PI / 2, -Math.PI / 2, 0][k]); g.beginPath(); g.moveTo(s, 0); g.lineTo(-s * .1, -s * .95); g.lineTo(-s * .1, -s * .4); g.lineTo(-s, -s * .4); g.lineTo(-s, s * .4); g.lineTo(-s * .1, s * .4); g.lineTo(-s * .1, s * .95); g.closePath(); g.fillStyle = f; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); } g.restore(); };
      c.loop(dt => {
        t += dt; V.start(); for (let k = 0; k < 4; k++) { g.fillStyle = fl[k] > 0 ? 'rgba(255,255,255,.3)' : `rgba(255,255,255,${k % 2 ? .07 : .12})`; g.fillRect(k * ln, 0, ln, H); fl[k] -= dt; g.globalAlpha = .45; arrow(k * ln + ln / 2, Y, k, 27, 'rgba(0,0,0,.35)'); g.globalAlpha = 1; }
        g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(0, Y + 38, W, 3); N.forEach(a => { if (a.d) return; const y = Y - (a.t - t) * sp; if (t - a.t > .2) { a.d = 1; combo = 0; say = 'Miss'; sayT = .4; return; } if (y > -40) arrow(a.k * ln + ln / 2, y, a.k, 27, col[a.k]); });
        const b = Math.abs(Math.sin(t / beat * Math.PI)) * 10; if (me.complete && me.naturalWidth) g.drawImage(me, W - 92, 8 - b + 10, 78, 84); if ((sayT -= dt) > 0) { g.font = '900 34px R, sans-serif'; g.fillStyle = say === 'Miss' ? '#ff9a9a' : '#ffe27a'; g.fillText(say, W / 2, 150); } if (combo > 3) { g.font = '900 20px R, sans-serif'; g.fillStyle = '#fff'; g.fillText(combo + ' combo', W / 2, 184); }
        if (t < 1.6) { g.font = '900 60px R, sans-serif'; g.fillStyle = '#fff'; g.fillText(t < .8 ? 'Ready' : 'Go!', W / 2, 220); } if (t > t0 + .5) fin();
      }); await p; return pts / n * 108;
    },

    /* catch the good things, dodge the bad ones; every hometown has its own weather */
    async fall(c) {
      const S = { charleston: [['🍑', '🦐', '🥧', '💗'], ['🕳️', '🪳', '🚗'], ['#8fd0f0', '#4b8794']], brooklyn: [['🥯', '☕', '🐈', '💗'], ['🐀', '🚕', '🛴'], ['#6f7f9c', '#3f3f4a']], philly: [['🥪', '🔔', '🥨', '💗'], ['🐦', '🛞', '🍍'], ['#4a6fae', '#8f7a5c']], cdmx: [['🌮', '🌽', '🥭', '💗'], ['🚌', '🚧', '⚽'], ['#5b7fc4', '#2f6a5f']], okc: [['🍦', '🍞', '🥧', '💗'], ['🚜', '🛖', '🐄'], ['#4c5a4a', '#a87f33']], miami: [['☕', '🥭', '🕶️', '💗'], ['🦎', '🦎', '🌴'], ['#ff8fae', '#e8c98a']], nuggets: [['🍗', '🍗', '🍯', '💗'], ['🥬', '🍴', '🐟'], ['#8a6040', '#4a3022']], notes: [['💌', '💌', '🌹', '💐'], ['📓', '🍗', '🧪'], ['#5f7f86', '#54382a']], gary: [['💐', '🟢', '🎟️', '💗'], ['📄', '🧊', '🚗'], ['#1f2a55', '#8f9cc4']], chris: [['🍗', '🍗', '🍯', '🥽'], ['💐', '💍', '🎺', '🎻'], ['#8a78b8', '#7a6a8c']] }[c.o.o.skin];
      const P = tall(), W = P ? 440 : 860, H = P ? 520 : 440, V = canvas(c, W, H), g = V.g, dur = 21, L = [], me = img(c.me, 'happy', c.o.wear), ow = img(c.me, 'shock', c.o.wear), bits = [], r = P ? 40 : 42; V.cv.items = L; let x = W / 2, tx = x, t = 0, next = .4, good = 0, seen = 0, bad = 0, hurt = 0, dir = 0, fin; const p = new Promise(q => { fin = q; });
      const mv = e => { tx = V.x(e); }; c.on(c.body, 'pointermove', mv); c.on(c.body, 'pointerdown', e => { e.preventDefault(); mv(e); }); const kd = (e, v) => { const d = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 }[e.key]; if (d) { e.preventDefault(); if (v) dir = d; else if (dir === d) dir = 0; } }; c.on(window, 'keydown', e => kd(e, 1)); c.on(window, 'keyup', e => kd(e, 0));
      c.loop(dt => {
        t += dt; if (dir) tx = clamp(tx + dir * dt * 760, 0, W); x += (clamp(tx, r, W - r) - x) * Math.min(1, dt * 14);
        if ((next -= dt) <= 0 && t < dur) { next = Math.max(.3, .74 - t * .012 - c.lvl * .06); const b = Math.random() < .3 + c.lvl * .055; if (!b) seen++; L.push({ e: pickOf(b ? S[1] : S[0]), b, x: R(34, W - 34), y: -30, v: R(150, 210) + t * 5 + c.lvl * 16, w: R(-1, 1), a: R(0, 6) }); }
        V.start(); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, S[2][0]); gr.addColorStop(1, S[2][1]); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, H - 20, W, 20);
        const py = H - 20 - r; for (const o of L) { o.y += o.v * dt; o.a += dt * o.w * 3; o.x += Math.sin(o.a * 2) * .5; if (!o.d && Math.hypot(o.x - x, o.y - py) < r + 17) { o.d = 1; if (o.b) { bad++; hurt = .5; snd('buzz'); bits.push([x, py - 50, '-1', 1, '#ffd0d0']); } else { good++; snd('note', good % 5); bits.push([o.x, o.y - 26, '+1', 1, '#fff6b0']); } } if (o.d || o.y > H + 40) continue; g.save(); g.translate(o.x, o.y); g.rotate(Math.sin(o.a) * .3); if (o.b) { g.fillStyle = 'rgba(255,60,60,.24)'; g.beginPath(); g.arc(0, 0, 27, 0, 7); g.fill(); } g.font = '38px serif'; g.fillStyle = '#000'; g.fillText(o.e, 0, 2); g.restore(); }
        for (let i = L.length - 1; i >= 0; i--) if (L[i].d || L[i].y > H + 40) L.splice(i, 1);
        hurt -= dt; const im = hurt > 0 ? ow : me; g.save(); g.translate(x + (hurt > 0 ? Math.sin(t * 60) * 5 : 0), py); g.rotate(clamp((tx - x) / 300, -.25, .25)); if (im.complete && im.naturalWidth) g.drawImage(im, -r * 1.06, -r * 1.35, r * 2.12, r * 2.3); g.restore();
        bits.forEach(b => { b[1] -= 60 * dt; b[3] -= dt * 1.4; g.globalAlpha = Math.max(0, b[3]); g.font = '900 26px R, sans-serif'; g.fillStyle = b[4]; g.fillText(b[2], b[0], b[1]); }); g.globalAlpha = 1; for (let i = bits.length - 1; i >= 0; i--) if (bits[i][3] <= 0) bits.splice(i, 1);
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(14, 14, W - 28, 13); g.fillStyle = '#ffe27a'; g.fillRect(14, 14, (W - 28) * clamp(1 - t / dur, 0, 1), 13); g.font = '900 20px R, sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(`${good} caught`, 18, 46); g.textAlign = 'right'; if (bad) g.fillText(`${bad} ouch`, W - 18, 46);
        if (t > dur + 2.4 || (t > dur && !L.length)) fin();
      }); await p; return good / Math.max(1, seen) * 122 - bad * 6;
    },

    async stare(c) {
      const who = c.o.o.who || 'chris', dur = 15, w = [0, 34, 28, 23][c.lvl], F = (e) => figure(who, { expr: e, outfit: c.o.whoWear, pose: 'idle' }, '108 6 384 429');
      c.body.innerHTML = `<div class="stare"><div class="sf">${F('smile')}</div><div class="smeter"><u></u><b></b><i style="top:2%">FELONY</i><i style="top:46%">EYE CONTACT</i><i style="bottom:2%">HIS NAME TAG</i></div><div class="sinfo"><div class="mgbar"><u></u></div><p>Hold to look</p></div></div>`;
      const Q = s => $(s, c.body); let hold = false, v = 20, vel = 0, t = 0, inz = 0, fel = 0, cur = 'smile', at = 0, fin; const ph = R(0, 6), p = new Promise(r => { fin = r; }); c.hold(c.body, x => { hold = x; });
      c.loop((dt, now) => {
        t += dt; vel += (hold ? 190 : -170) * dt; vel *= Math.pow(.08, dt); v += vel * dt; if (v < 0) { v = 0; vel = 0; } if (v > 100) { v = 100; vel = -30; }
        const z = 50 + Math.sin(t * .75 + ph) * 15 + Math.sin(t * 1.9 + ph) * (3 + c.lvl * 2), ok = Math.abs(v - z) < w / 2; if (ok) inz += dt; if (v > 94) { fel += dt; }
        Q('.smeter u').style.bottom = z - w / 2 + '%'; Q('.smeter u').style.height = w + '%'; Q('.smeter b').style.bottom = v + '%'; Q('.sinfo .mgbar u').style.width = (1 - t / dur) * 100 + '%';
        const e = v > 88 ? 'panic' : ok ? (inz > 6 ? 'love' : 'blush') : v > z ? 'worried' : 'deadpan'; if (e !== cur && now - at > 260) { cur = e; at = now; Q('.sf').innerHTML = F(e); Q('.sinfo p').textContent = { panic: 'BLINK! BLINK!', love: 'Oh. Oh, wow.', blush: 'Perfect. Stay there.', worried: 'A little intense...', deadpan: 'He thinks you are reading his shirt.' }[e]; if (e === 'love') snd('love'); if (e === 'panic') snd('shock'); }
        if (t >= dur) fin();
      }); await p; return inz / dur * 132 - fel * 9;
    },

    /* pop-up patrol: catch the lovesick (or the sleepy) and leave the innocent alone */
    async whack(c) {
      const sl = c.o.o.skin === 'sleep', dur = 24, who = Engine.SIX.filter(k => !sl || k !== c.me); let hit = 0, wrong = 0, total = 0, t = 0, next = .5, fin; const p = new Promise(r => { fin = r; });
      c.body.innerHTML = `<div class="whack">${bar(100, '#ffe27a')}<div class="holes">${'<button class="hole"><span></span><em></em></button>'.repeat(6)}</div><div class="wi"></div></div>`; const H = [...c.body.querySelectorAll('.hole')], up = H.map(() => null);
      H.forEach((h, i) => { h.onpointerdown = e => { e.preventDefault(); const u = up[i]; if (!u || u.x) return; u.x = 1; h.classList.remove('up'); if (u.b) { hit++; h.classList.add('yes'); snd(sl ? 'pick' : 'whistle'); } else { wrong++; h.classList.add('oops'); snd('bad'); } setTimeout(() => h.classList.remove('yes', 'oops'), 350); up[i] = null; }; });
      c.on(window, 'keydown', e => { if (/^[1-6]$/.test(e.key)) H[+e.key - 1].onpointerdown(e); });
      c.loop(dt => {
        t += dt; $('.mgbar u', c.body).style.width = (1 - t / dur) * 100 + '%'; $('.wi', c.body).textContent = `${hit} ${sl ? 'awake' : 'stopped'}${wrong ? `  ·  ${wrong} innocent` : ''}`;
        up.forEach((u, i) => { if (u && (u.t -= dt) <= 0) { H[i].classList.remove('up'); up[i] = null; } });
        if ((next -= dt) <= 0 && t < dur - 1) { next = R(.42, .72) - c.lvl * .035; const f = up.map((u, i) => u ? -1 : i).filter(i => i >= 0); if (f.length) { const i = pickOf(f), b = Math.random() < .64, k = pickOf(who); if (b) total++; up[i] = { b, t: R(1.05, 1.45) - c.lvl * .07 }; H[i].querySelector('span').innerHTML = `<img alt="" src="${headURL(k, b ? (sl ? 'dead' : 'obsessed') : (sl ? 'think' : 'smile'))}">`; H[i].querySelector('em').textContent = b ? pickOf(sl ? ['💤', '😴'] : ['💐', '🍫', '💍', '🎺', '🌹']) : pickOf(sl ? ['📚', '✏️'] : ['📓', '🧪', '📐']); H[i].classList.add('up'); } }
        if (t >= dur) fin();
      }); await p; return hit / Math.max(1, total) * 118 - wrong * 9;
    },

    async sort(c) {
      const D = DATA.sorts[c.o.o.skin], deck = shuffle(D.cards).slice(0, 10), T = [0, 11, 9, 7][c.lvl]; let right = 0;
      for (let i = 0; i < deck.length; i++) {
        const [t, a, note] = deck[i]; let left = T, done, live = true, sx = null, dx = 0;
        c.body.innerHTML = `<div class="sort"><div class="qn">${i + 1} / ${deck.length} &nbsp; ${'●'.repeat(right)}</div>${bar(100)}<div class="sc"><p>${esc(t)}</p></div><div class="sb"><button class="btn no" data-v="L">◀ ${D.left}</button><button class="btn yes" data-v="R">${D.right} ▶</button></div></div>`;
        const p = new Promise(r => { done = r; }), card = $('.sc', c.body), u = $('.mgbar u', c.body); c.body.querySelectorAll('[data-v]').forEach(b => { b.onclick = () => live && done(b.dataset.v); });
        c.on(window, 'keydown', e => { if (live && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); done(e.key === 'ArrowLeft' ? 'L' : 'R'); } });
        card.onpointerdown = e => { sx = e.clientX; try { card.setPointerCapture(e.pointerId); } catch (x) { } }; card.onpointermove = e => { if (sx === null || !live) return; dx = e.clientX - sx; card.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; }; card.onpointerup = card.onpointercancel = () => { if (sx === null) return; sx = null; if (Math.abs(dx) > 70) done(dx < 0 ? 'L' : 'R'); else card.style.transform = ''; dx = 0; };
        c.loop(dt => { if (!live) return; left -= dt; u.style.width = left / T * 100 + '%'; if (left <= 0) done(''); });
        const v = await p; live = false; if (c.dead) return 0; const ok = v === a; if (ok) right++; snd(ok ? 'right' : 'bad'); card.style.transition = 'transform .2s'; card.style.transform = ''; card.className = 'sc ' + (ok ? 'good' : 'no'); card.innerHTML = `<b>${ok ? 'Correct.' : v ? 'Nope.' : 'Too slow.'} ${a === 'L' ? D.left : D.right}</b><p>${esc(note)}</p>`; await wait(ok ? 1250 : 1750); if (c.dead) return 0;
      }
      return right / deck.length * 100;
    },

    async sneak(c) {
      const patrol = c.o.o.skin === 'patrol', dur = 34; let hold = false, x = 0, t = 0, st = 'away', left = 1.6, strikes = 0, stun = 0, fin; const p = new Promise(r => { fin = r; });
      c.body.innerHTML = `<div class="sneak ${patrol ? 'pat' : ''}"><div class="wt"><div class="wf">${patrol ? '<span class="cop">🚔</span>' : figure('elder', {}, '100 20 400 520')}</div><b></b></div><div class="lane"><img alt="" src="${headURL(c.me, 'smirk', c.o.wear)}"><i>${patrol ? '🚐' : '🍪'}</i></div>${bar(100, '#ffe27a')}<button class="btn go big" data-hold>HOLD TO WALK</button></div>`;
      const Q = s => $(s, c.body), face = Q('.lane img'); c.hold(c.body, v => { hold = v; Q('[data-hold]').classList.toggle('on', v); }); const label = () => { const w = Q('.wt'); w.className = 'wt ' + st; Q('.wt b').textContent = { away: patrol ? 'eating a donut' : 'polishing the stapler', warn: 'hm?', look: patrol ? 'WHO GOES THERE' : 'I SEE EVERYTHING' }[st]; }; label();
      c.loop(dt => {
        t += dt; stun -= dt; if ((left -= dt) <= 0) { st = { away: 'warn', warn: 'look', look: 'away' }[st]; left = st === 'away' ? R(1.1, 2.7) : st === 'warn' ? .62 - c.lvl * .07 : R(.9, 1.6); label(); if (st === 'look') snd('shock'); }
        if (hold && stun <= 0) { if (st === 'look') { strikes++; stun = .9; x = Math.max(0, x - 16); snd('bad'); face.src = headURL(c.me, 'panic', c.o.wear); setTimeout(() => { if (!c.dead) face.src = headURL(c.me, 'smirk', c.o.wear); }, 800); } else x += dt * (17 - c.lvl); }
        face.style.left = `calc(${clamp(x, 0, 100)}% * .86)`; face.classList.toggle('walk', hold && stun <= 0); Q('.mgbar u').style.width = (1 - t / dur) * 100 + '%'; if (x >= 100 || t >= dur) fin();
      }); await p; if (x >= 100) snd('win'); return x >= 100 ? Math.max(42, 100 - strikes * 17) : x * .5;
    },

    async mash(c) {
      const vs = c.o.o.vs || 'colin'; let pos = 50, t = 0, fin, taps = 0; const dur = 13, pull = [0, 12.5, 15.5, 18][c.lvl], p = new Promise(r => { fin = r; });
      c.body.innerHTML = `<div class="mash"><div class="rope"><div class="ro"><img alt="" src="${headURL(c.me, 'angry')}"><s></s><img alt="" src="${headURL(vs, 'angry')}"></div><span class="chili">🌶️ cold chili 🌶️</span></div><button class="btn go big" data-tap>PULL!</button><div class="mgbar"><u></u></div></div>`;
      const Q = s => $(s, c.body), tap = () => { if (!go) return; taps++; pos += 3.15; if (taps % 3 === 0) snd('hover'); Q('.rope').classList.toggle('j', taps % 2); }; Q('[data-tap]').onpointerdown = e => { e.preventDefault(); tap(); }; c.on(window, 'keydown', e => { if (e.code === 'Space' && !e.repeat) { e.preventDefault(); tap(); } });
      let go = false; setTimeout(() => { go = true; }, 700);
      c.loop(dt => { if (!go) return; t += dt; pos -= dt * pull * (1 + Math.sin(t * 2.1) * .28); pos = clamp(pos, 0, 100); Q('.ro').style.transform = `translateX(${(50 - pos) * .56}%)`; Q('.mgbar u').style.width = (1 - t / dur) * 100 + '%'; if (pos >= 100 || pos <= 0 || t >= dur) { go = false; fin(); } });
      await p; if (pos >= 100) snd('win'); else if (pos <= 0) snd('boom'); await wait(500); return pos >= 100 ? 80 + (1 - t / dur) * 26 : pos <= 0 ? 12 : pos * .78;
    },

    async push(c) {
      const gear = c.o.o.skin === 'gear', risks = [0, 4, 9, 16, 25, 36, 50, 65].map(r => r ? r + (c.lvl - 1) * 2 : 0); let power = 0, n = 0, done, live = true; const p = new Promise(r => { done = r; });
      const say = gear ? ['It tastes like a tire.', 'You can hear colors. They are yelling.', 'Your veins have veins.', 'A door just opened. You did not touch it.', 'You are legally a building.', 'Your shadow left.', 'Oh no.'] : ['It purrs.', 'Your hair has improved.', 'You understand jazz.', 'The walls are breathing. They are in shape.', 'You can taste the number nine.', 'It said your name.', 'Oh no.'];
      c.body.innerHTML = `<div class="push"><div class="pf">${gear ? '🥤' : '⚗️'}<i></i></div><div class="pr"><label>POWER</label><div class="mgbar big"><u style="background:#35bff0"></u></div><label>CHANCE THE NEXT ONE GOES WRONG: <b class="rk">0%</b></label><div class="mgbar"><u class="ru" style="background:#e0433f"></u></div><p>Go on. A little.</p><div class="sb"><button class="btn go" data-a>${gear ? 'One more scoop' : 'Another scoop'}</button><button class="btn" data-b disabled>Stop here</button></div></div></div>`;
      const Q = s => $(s, c.body), upd = () => { Q('.mgbar.big u').style.width = Math.min(100, power) + '%'; const r = risks[Math.min(n, 7)]; Q('.rk').textContent = r + '%'; Q('.ru').style.width = r + '%'; Q('.pf').style.setProperty('--s', 1 + n * .07); Q('.pf').style.animationDuration = Math.max(.08, .9 - n * .13) + 's'; }; upd();
      Q('[data-a]').onclick = () => { if (!live) return; if (Math.random() * 100 < risks[Math.min(n, 7)]) { live = false; Q('.pf').innerHTML = '💥'; Q('p', c.body); $('.pr p', c.body).textContent = gear ? 'Your heart has filed a complaint.' : '*Plip.*'.replace(/\*/g, ''); snd('boom'); setTimeout(() => done(16), 1300); return; } n++; power += R(14, 21); $('.pr p', c.body).textContent = say[Math.min(n - 1, 6)]; snd('note', Math.min(4, n)); Q('[data-b]').disabled = false; upd(); if (power >= 100) { live = false; setTimeout(() => done(100), 700); } };
      Q('[data-b]').onclick = () => { if (live && n) { live = false; snd('right'); done(power); } }; return p;
    },

    async mix(c) {
      const rgb = d => `rgb(${[d[0], d[1], d[2]].map((v, i) => Math.round(255 * Math.exp(-.36 * v) * (1 - .035 * (d[(i + 1) % 3] + d[(i + 2) % 3])))).join()})`, N = ['Cyan', 'Magenta', 'Yellow'], res = [];
      for (let r = 0; r < 2; r++) {
        let T; do { T = [0, 0, 0].map(() => Math.floor(R(0, 4.6))); } while (T[0] + T[1] + T[2] < 4 || T[0] + T[1] + T[2] > 8); const d = [0, 0, 0]; let done; const p = new Promise(q => { done = q; });
        c.body.innerHTML = `<div class="mix"><div class="sw"><div><i style="background:${rgb(T)}"></i>TARGET</div><div><i class="mine"></i>YOURS</div></div><div class="qn">Beaker ${r + 1} of 2 &nbsp; <span class="hint"></span></div><div class="md">${N.map((n, i) => `<button class="btn" data-i="${i}" style="--k:${['#25c3e6', '#ef4fa0', '#f3cf2f'][i]}"><b></b>${n}<em>0</em></button>`).join('')}</div><div class="sb"><button class="btn sm" data-r>Rinse it out</button><button class="btn go" data-s>SERVE</button></div></div>`;
        const dist = () => d.reduce((a, v, i) => a + Math.abs(v - T[i]), 0), upd = () => { $('.mine', c.body).style.background = rgb(d); c.body.querySelectorAll('.md em').forEach((e, i) => { e.textContent = d[i]; }); const k = dist(); $('.hint', c.body).textContent = k > 6 ? 'cold' : k > 3 ? 'warmer' : k > 1 ? 'hot' : 'it is singing'; }; upd();
        c.body.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => { if (d[+b.dataset.i] < 6) { d[+b.dataset.i]++; snd('note', +b.dataset.i); upd(); } }; }); $('[data-r]', c.body).onclick = () => { d.fill(0); snd('hover'); upd(); }; $('[data-s]', c.body).onclick = () => done(); await p; if (c.dead) return 0;
        const s = clamp(104 - dist() * 14, 0, 100); res.push(s); snd(s > 60 ? 'right' : 'bad'); $('.hint', c.body).textContent = s > 95 ? 'EXACT.' : s > 60 ? 'Close enough for science.' : 'That is soup.'; await wait(1100);
      }
      return (res[0] + res[1]) / 2;
    }
  };

  const grade = s => s >= 92 ? 'A+' : s >= 75 ? 'A' : s >= 58 ? 'B' : s >= 40 ? 'C' : s >= 20 ? 'D' : 'F';
  const REMARK = { 'A+': 'See me after class. To celebrate.', A: 'Excellent. There is a sticker.', B: 'Solid! Like a precipitate!', C: 'Partial credit. Always partial credit.', D: 'I drew a little frowny face.', F: 'I have questions.' };

  G.Mini = {
    get active() { return !!kill; }, GAMES, headURL, figure, xml,
    stop() { if (kill) kill(); },
    play(o) {
      const root = document.getElementById('mini');
      return new Promise(resolve => {
        root.innerHTML = `<div class="mg mg-${o.game}"><div class="mgh"><h2>${esc(o.title)}</h2><p>${esc(o.how).replace(/\*([^*]+)\*/g, '<em>$1</em>')}</p></div><div class="mgbody"><div class="mgstart"><img alt="" src="${headURL(o.me, 'smirk', o.wear)}"><button class="btn go big" data-go>Start</button><button class="link" data-skip>Skip it and take a C</button></div></div></div>`;
        root.hidden = false; const body = $('.mgbody', root); let ctx = null;
        const finish = (r, quit) => { if (ctx) ctx.end(); kill = null; removeEventListener('keydown', key); root.hidden = true; root.innerHTML = ''; if (!quit) resolve(r); };
        kill = () => finish(0, true);
        const run = async () => {
          removeEventListener('keydown', key); body.innerHTML = ''; ctx = context(body, o); let r = await GAMES[o.game](ctx); if (ctx.dead) return; ctx.end(); if (typeof r === 'number') r = { score: r, text: '' }; r.score = clamp(Math.round(r.score), 0, 100); const g = grade(r.score);
          body.innerHTML = `<div class="mgend g${g[0]}"><div class="gr">${g}</div><p>"${REMARK[g]}"</p><button class="btn go" data-go>Continue</button></div>`; snd(r.score >= 75 ? 'win' : r.score >= 40 ? 'ding' : 'bad'); const b = $('[data-go]', root); b.onclick = () => finish(r); setTimeout(() => b.focus && b.focus(), 350);
        };
        const key = e => { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); if (!e.repeat) run(); } }; addEventListener('keydown', key);
        $('[data-go]', root).onclick = run; $('[data-skip]', root).onclick = () => finish({ score: 45, text: '' });
      });
    }
  };
})(window);
