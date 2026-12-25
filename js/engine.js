/* Story engine: turns the plain-text script in js/story/*.js into a playable, saveable, branching game.

   SCRIPT CHEAT SHEET (indent with 2 spaces to nest)
     == scene_name                     start a scene (scenes listed in DATA.map show up on the story map)
     @bg lab.night                     background             @music romance      music
     @cast chris:happy me:smirk        who is on screen. "me" = whoever you are playing, "rival" = your top rival
     @wear colin tux                   change an outfit ("@wear all formal" dresses all six students)
     @card WEEK 1 | subtitle           big title card        @later LATER...     small one
     > text                            narration
     chris happy: text                 a line (expression optional; add (pose) to pose)
     ~me panic: text                   an inner thought      "Dean": text        a voice with no picture
     {expression}                      inside a line: show a value, like {nm(rival)} or {his(rival)}
     $ heart += 5; f.key = 1           change the state (f = story flags)
     ? prompt                          a choice, followed by "- option | small hint"
     - [if cond] [need cond] [best cond] option text
     @if cond / @elif cond / @else
     @by                               indented lines; only the ones spoken by the player's character play
     @some 2                           indented lines; plays 2 random ones, never the player's own
     @game type key=value | Title | How to play      then indented under it: @great / @ok / @bad blocks
     @round lab gpa | Title            scores everybody and shows the leaderboard
     @free 3                           three free periods on the campus map
     @scene name                       play another scene, then come back
     @goto name                        leave for another scene and never look back
     @chaos                            spin the random event wheel
     @phone Chat name                  indented lines become text messages
     @ending id                        roll the ending                                                   */
(function (G) {
  'use strict';
  const scenes = {}, SIX = ['colin', 'graydon', 'justin', 'vicky', 'walker', 'tony'];
  const STATS = ['gpa', 'looks', 'brawn', 'poetry', 'extras', 'lab', 'charm'];
  const OTHER = ['heart', 'chaos', 'order', 'incident', 'buff', 'custody', 'sparkle', 'nerve'];
  const TRACK = STATS.concat(OTHER);
  const SAY = /^(~?)([a-z][a-z0-9]*)(?:\s+([a-z]+))?(?:\s*\(([a-z]+)\))?:\s+(.*)$/, VOICE = /^"([^"]+)":\s+(.*)$/;

  function parse(src) {
    const L = src.split('\n').map(r => ({ i: r.search(/\S/), s: r.trim() })).filter(l => l.s && !l.s.startsWith('# '));
    let p = 0;
    const bad = l => { throw new Error('Script: cannot read line: ' + l.s); };
    function block(ind) {
      const out = [];
      while (p < L.length && L[p].i >= ind && !L[p].s.startsWith('== ')) {
        const l = L[p], s = l.s; if (l.i > ind) bad(l);
        const kids = () => (p < L.length && L[p].i > ind && !L[p].s.startsWith('== ')) ? block(L[p].i) : [];
        if (/^@(elif|else|great|ok|bad)\b/.test(s) || s.startsWith('- ')) break;
        p++;
        if (s.startsWith('>')) out.push({ t: 'say', text: s.slice(1).trim() });
        else if (s.startsWith('$')) out.push({ t: 'js', c: s.slice(1).trim() });
        else if (s.startsWith('?')) {
          const o = { t: 'choice', prompt: s.slice(1).trim(), opts: [] };
          const ci = p < L.length ? L[p].i : 0;
          while (p < L.length && ci >= ind && L[p].i === ci && L[p].s.startsWith('- ')) {
            let x = L[p].s.slice(2).trim(), b; const q = {}; p++;
            while ((b = x.match(/^\[(if|need|best)\s*((?:[^\]\[]|\[[^\]]*\])*)\]\s*/))) { q[b[1]] = b[2] || true; x = x.slice(b[0].length); }
            const h = x.split(/\s*\|\s*/); q.text = h[0].trim(); q.hint = (h[1] || '').trim(); q.kids = (p < L.length && L[p].i > ci && !L[p].s.startsWith('== ')) ? block(L[p].i) : []; o.opts.push(q);
          }
          if (!o.opts.length) bad(l); out.push(o);
        } else if (s.startsWith('@')) {
          const m = s.match(/^@(\w+)\s*(.*)$/), cmd = m[1], a = m[2];
          if (cmd === 'if') {
            const n = { t: 'if', br: [[a, kids()]] };
            while (p < L.length && L[p].i === ind && /^@(elif|else)\b/.test(L[p].s)) { const c = L[p].s.replace(/^@(elif|else)\s*/, '') || 'true'; p++; n.br.push([c, kids()]); }
            out.push(n);
          } else if (cmd === 'game') {
            const q = a.split('|').map(v => v.trim()), w = q[0].split(/\s+/), n = { t: 'game', game: w[0], o: {}, title: q[1] || '', how: q[2] || '', great: [], ok: [], bad: [] };
            w.slice(1).forEach(x => { const [k, v] = x.split('='); n.o[k] = isNaN(+v) ? v : +v; });
            if (p < L.length && L[p].i > ind) { const ci = L[p].i; while (p < L.length && L[p].i === ci && /^@(great|ok|bad)$/.test(L[p].s)) { const k = L[p].s.slice(1); p++; n[k] = (p < L.length && L[p].i > ci) ? block(L[p].i) : []; } }
            out.push(n);
          } else if (cmd === 'phone' || cmd === 'by' || cmd === 'some') out.push({ t: cmd, a, kids: kids() });
          else out.push({ t: 'cmd', c: cmd, a });
        } else {
          let m = s.match(VOICE);
          if (m) out.push({ t: 'say', label: m[1], text: m[2] });
          else { m = s.match(SAY) || bad(l); out.push({ t: 'say', think: !!m[1], who: m[2], expr: m[3], pose: m[4], text: m[5] }); }
        }
      }
      return out;
    }
    while (p < L.length) { const l = L[p]; if (!l.s.startsWith('== ')) bad(l); p++; const nm = l.s.slice(3).trim(); if (scenes[nm]) throw new Error('Scene written twice: ' + nm); scenes[nm] = block(0); }
  }

  /* ---------- state ---------- */
  function dress(S) { // helpers the script can call; hidden so they never end up in a save file
    const hid = (k, v) => Object.defineProperty(S, k, { value: v, enumerable: false, configurable: true });
    hid('rand', () => { S.seed = (S.seed * 16807) % 2147483647; return (S.seed & 0xfffffff) / 0x10000000; });
    hid('pick', (...a) => a[Math.floor(S.rand() * a.length)]);
    hid('nm', id => (G.DATA.chars[id] || {}).name || id);
    // pronouns for lines where the person changes: {he(rival)} {him(rival)} {his(rival)} {He(rival)} {His(rival)}
    const she = id => (G.DATA.chars[id] || {}).pro === 'she'; hid('he', id => she(id) ? 'she' : 'he'); hid('him', id => she(id) ? 'her' : 'him'); hid('his', id => she(id) ? 'her' : 'his'); hid('He', id => she(id) ? 'She' : 'He'); hid('His', id => she(id) ? 'Her' : 'His');
    hid('n', v => Math.round(v).toLocaleString('en-US'));
    hid('isLove', () => SIX.includes(S.me));
    hid('others', () => SIX.filter(k => k !== S.me));
    hid('board', () => (S.isLove() ? [[S.me, S.heart]] : []).concat(Object.keys(S.riv).map(k => [k, S.riv[k].heart])).sort((a, b) => b[1] - a[1]));
    hid('place', id => S.board().findIndex(r => r[0] === (id || S.me)) + 1);
    hid('ord', v => v + (['', 'st', 'nd', 'rd'][v] || 'th'));
    hid('went', k => S.visits[k] || 0);
    hid('gpt', v => (Math.min(100, Math.max(0, v)) * .04).toFixed(2));
    Object.defineProperty(S, 'rival', { get: () => { const r = S.board().filter(x => x[0] !== S.me)[0]; return r ? r[0] : 'colin'; }, enumerable: false, configurable: true });
    Object.defineProperty(S, 'city', { get: () => (G.DATA.chars[S.me] || {}).city || 'New Haven', enumerable: false, configurable: true });
    return S;
  }
  function newState(me, seed) {
    const D = G.DATA.chars, c = D[me], S = { me, seed: seed || 1, week: 0, place_: '', heart: c.heart || 0, chaos: 0, order: 60, incident: 0, buff: 82, custody: 8, sparkle: 0, nerve: 70, riv: {}, f: {}, wear: {}, seen: [], visits: {}, path: '', rounds: [], poem: '', last: 0, tier: 0, best: 0, end: '', partner: '', trail: [] };
    STATS.forEach(k => S[k] = (c.st && c.st[k]) || 0);
    SIX.filter(k => k !== me).forEach(k => { S.riv[k] = Object.assign({ heart: D[k].heart }, D[k].st); });
    if (SIX.includes(me)) S.wear.chris = 'coat';
    return dress(S);
  }
  const load = o => dress(JSON.parse(JSON.stringify(o)));

  const fc = {};
  const ev = (S, c) => (fc[c] || (fc[c] = new Function('S', 'with(S){return (' + c + ')}')))(S);
  const ex = (S, c) => (fc['$' + c] || (fc['$' + c] = new Function('S', 'with(S){' + c + '}')))(S);
  const fill = (S, t) => t.replace(/\{([^}]+)\}/g, (_, c) => ev(S, c));
  const who = (S, w) => w === 'me' ? S.me : w === 'rival' ? S.rival : w === 'partner' ? (S.partner || S.rival) : w;
  const clamp = S => { STATS.concat(['chaos', 'order', 'incident', 'custody', 'sparkle', 'nerve']).forEach(k => S[k] = Math.max(0, Math.min(100, S[k]))); S.heart = Math.max(0, S.heart); };

  /* change stats, then let the player's special ability have an opinion */
  function* change(S, fn) {
    const b = {}; TRACK.forEach(k => b[k] = S[k]); fn(); let note = '';
    if (S.isLove()) {
      const up = k => S[k] - b[k];
      if (S.me === 'vicky') TRACK.forEach(k => { if (k !== 'chaos' && up(k) < 0) { S[k] = b[k]; note = 'STICKY! Nothing comes off'; } });
      if (S.me === 'graydon' && up('heart') < 0) { S.heart = b.heart; note = 'UNBOTHERED. Hearts intact'; }
      if (S.me === 'justin' && up('extras') > 0) S.extras = b.extras + Math.ceil(up('extras') * 1.5);
      if (S.me === 'walker' && up('chaos') > 0) { S.brawn += Math.ceil(up('chaos') / 4); S.heart += Math.ceil(up('chaos') / 5); note = 'STORM CHASER. Chaos feeds you'; }
    }
    clamp(S); const d = {}; TRACK.forEach(k => { if (S[k] !== b[k]) d[k] = S[k] - b[k]; });
    if (Object.keys(d).length || note) yield { t: 'stat', d, note };
  }
  const gain = (v, g) => Math.max(1, Math.round(g * (v > 90 ? .35 : v > 75 ? .6 : v > 55 ? .85 : 1)));

  function rivalsTrain(S) { // everybody else has free periods too
    S.others().forEach(k => { if (!S.riv[k]) return; const r = S.riv[k]; for (let i = 0; i < 2; i++) { const s = STATS[Math.floor(S.rand() * 7)]; r[s] = Math.min(100, r[s] + 2 + Math.floor(S.rand() * 4)); } r.heart += S.rand() * 4.4; });
  }

  /* ---------- running a scene ---------- */
  function* story(S, first) { // plays scenes back to back until an ending
    S.go = first;
    while (S.go) { const id = S.go; S.go = ''; S.at = id; if (S.trail[S.trail.length - 1] !== id) S.trail.push(id); const snap = JSON.stringify(S); yield { t: 'node', id, snap }; yield* run(S, id); }
  }
  function* run(S, name, phone) { if (!scenes[name]) throw new Error('No scene called ' + name); yield* block(S, scenes[name], phone); }
  function* block(S, nodes, phone) {
    for (const n of nodes) {
      if (S.go || S.end) return;
      switch (n.t) {
        case 'say': yield { t: phone ? 'msg' : 'say', who: n.who && who(S, n.who), label: n.label && fill(S, n.label), expr: n.expr, pose: n.pose, think: n.think, text: fill(S, n.text) }; break;
        case 'js': yield* change(S, () => ex(S, n.c)); break;
        case 'if': for (const [c, k] of n.br) if (ev(S, c)) { yield* block(S, k, phone); break; } break;
        case 'by': yield* block(S, n.kids.filter(k => who(S, k.who) === S.me), phone); break;
        case 'some': { const pool = n.kids.filter(k => k.who !== S.me); for (let i = 0; i < (+n.a || 1) && pool.length; i++) yield* block(S, pool.splice(Math.floor(S.rand() * pool.length), 1), phone); break; }
        case 'choice': {
          const opts = n.opts.filter(o => !o.if || ev(S, o.if)).map(o => ({ text: fill(S, o.text), hint: fill(S, o.hint), best: !!o.best && (o.best === true || !!ev(S, o.best)), locked: !!(o.need && !ev(S, o.need)), kids: o.kids }));
          let i = yield { t: 'choice', prompt: fill(S, n.prompt), opts }; if (!opts[i]) i = 0;
          yield* block(S, opts[i].kids, phone); break;
        }
        case 'game': yield* game(S, n, phone); break;
        case 'phone': yield { t: 'phone', title: fill(S, n.a) }; yield* block(S, n.kids, true); yield { t: 'phoneEnd' }; break;
        case 'cmd': yield* command(S, n.c, n.a, phone); break;
      }
    }
  }
  function* game(S, n, phone) {
    const o = Object.assign({}, n.o); ['vs', 'who', 'me'].forEach(k => { if (o[k]) o[k] = who(S, o[k]); });
    if (o.round && S.me === 'tony') { // Double Down
      const i = yield { t: 'choice', prompt: 'Tony, the table is open. *Double down* on this round?', opts: [{ text: 'Double down', hint: 'Top two: hearts x2. Otherwise you lose some.' }, { text: 'Play it safe', hint: 'Coward (affectionate).' }] };
      S.f.dbl = i === 0 ? 1 : 0;
    }
    let sc = yield { t: 'game', game: n.game, o, title: fill(S, n.title), how: fill(S, n.how), me: o.me || S.me, poetry: S.poetry };
    let extra = ''; if (typeof sc === 'object' && sc) { extra = sc.text || ''; sc = sc.score; }
    sc = Math.max(0, Math.min(100, Math.round(sc || 0)));
    if (S.me === 'colin' && sc < 70 && S.rand() < .6) { yield { t: 'lucky', from: sc }; sc = 88; S.f.lucky = (S.f.lucky || 0) + 1; }
    S.last = sc; S.tier = sc >= 75 ? 2 : sc >= 40 ? 1 : 0; if (sc > S.best) S.best = sc; if (extra) S.poem = extra;
    if (S.me === 'graydon' && S.tier === 0) yield* change(S, () => { S.looks += 4; S.heart += 2; });
    if (o.stat && S[o.stat] !== undefined) yield* change(S, () => { S[o.stat] += o.stat === 'heart' ? [2, 5, 9][S.tier] : gain(S[o.stat], [5, 10, 16][S.tier]); });
    yield* block(S, S.tier === 2 ? n.great : S.tier === 1 ? (n.ok.length ? n.ok : n.great) : n.bad, phone);
  }
  function* round(S, a) {
    const [st, title] = a.split('|').map(x => x.trim()), [s1, s2] = st.split(/\s+/), rows = [];
    const avg = o => (o[s1] + o[s2]) / 2;
    S.others().forEach(k => { const r = S.riv[k]; rows.push({ id: k, pts: Math.round(avg(r) * .5 + (30 + S.rand() * 52) * .5 + (k === 'colin' ? 9 : 0)) }); });
    rows.push({ id: S.me, me: 1, pts: Math.round(avg(S) * .5 + S.last * .5 + (S.me === 'colin' ? 9 : 0) + (S.me === 'justin' ? 8 : 0)) });
    rows.sort((x, y) => y.pts - x.pts || (x.me ? -1 : 1));
    const H = [18, 13, 9, 6, 4, 2]; rows.forEach((r, i) => {
      r.h = H[i]; if (r.id === 'colin') r.h += 2;
      if (r.me && S.me === 'tony' && S.f.dbl) r.h = i < 2 ? r.h * 2 : -7;
      if (r.me) S.heart = Math.max(0, S.heart + r.h); else S.riv[r.id].heart += r.h; r.total = Math.round(r.me ? S.heart : S.riv[r.id].heart);
    });
    S.f.dbl = 0; const pl = rows.findIndex(r => r.me) + 1; S.rounds.push(pl); S.f.pl = pl; S.f.first = rows[0].id;
    yield { t: 'round', title: fill(S, title || 'Round'), rows };
  }
  function* command(S, c, a, phone) {
    if (c === 'scene') yield* run(S, fill(S, a).replace('$me', S.me), phone);
    else if (c === 'goto') S.go = fill(S, a).replace('$me', S.me);
    else if (c === 'round') yield* round(S, a);
    else if (c === 'free') {
      for (let left = +a || 1; left > 0; left--) {
        const spots = Object.keys(G.DATA.spots), at = {}; S.others().forEach(k => { at[k] = spots[Math.floor(S.rand() * spots.length)]; });
        const loc = yield { t: 'plan', left, total: +a, at }; const k = G.DATA.spots[loc] ? loc : 'lab';
        S.visits[k] = (S.visits[k] || 0) + 1; yield* run(S, 'act_' + k);
        const rv = S.others().filter(x => at[x] === k)[0], line = rv && G.DATA.meet[rv];
        if (rv && k !== 'nap') { yield { t: 'cmd', c: 'cast', a: `${S.me} ${rv}:smug` }; const [ex1, t] = line[S.tier === 2 ? 0 : 1]; yield { t: 'say', who: rv, expr: ex1, text: fill(S, t) }; if (S.tier === 2) yield* change(S, () => { S.heart += 2; }); }
        rivalsTrain(S);
      }
    }
    else if (c === 'chaos') { const pool = Object.keys(scenes).filter(k => k.startsWith('chaos_') && !S.seen.includes(k)); if (pool.length) { const k = pool[Math.floor(S.rand() * pool.length)]; S.seen.push(k); yield { t: 'cmd', c: 'chaos', a: k }; yield* run(S, k); } }
    else if (c === 'wear') { const [w, o] = a.split(/\s+/); (w === 'all' ? SIX : [who(S, w)]).forEach(k => { S.wear[k] = o; }); yield { t: 'wear' }; }
    else if (c === 'cast') { const done = {}; yield { t: 'cmd', c, a: a.split(/\s+/).filter(Boolean).map(x => { const [w, e] = x.split(':'), id = who(S, w); if (done[id]) return ''; done[id] = 1; return id + (e ? ':' + e : ''); }).filter(Boolean).join(' ') }; }
    else if (c === 'exit') yield { t: 'cmd', c, a: who(S, a) };
    else if (c === 'place') { S.place_ = fill(S, a); yield { t: 'place', text: S.place_ }; }
    else if (c === 'ending') { S.end = fill(S, a).replace('$me', S.me); yield { t: 'ending', id: S.end }; }
    else yield { t: 'cmd', c, a: fill(S, a) };
  }
  G.Engine = { scenes, parse, newState, load, story, run, ev, STATS, SIX, TRACK };
  G.STORY = src => parse(src);
})(typeof window !== 'undefined' ? window : globalThis);
