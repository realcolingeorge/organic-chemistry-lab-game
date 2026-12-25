/* Plays the whole story thousands of times and checks that nothing is broken.
   Run:  node tools/test.mjs [games per character]   */
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import os from 'node:os'; import { spawn } from 'node:child_process';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = ['js/hands.js', 'js/cast.js', 'js/backgrounds.js', 'js/data.js', 'js/engine.js', ...fs.readdirSync(root + '/js/story').sort().map(f => 'js/story/' + f)];
for (const f of files) vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
const { Engine, Cast, Hands, Backgrounds, DATA } = globalThis, bad = new Set();
const MUSIC = ['title', 'class', 'romance', 'chaos', 'fancy', 'night', 'tense', 'ending'], FX = ['shake', 'flash', 'hearts', 'money', 'confetti', 'crystals', 'papers', 'nuggets'], SFX = ['boom', 'win'];
const GAMES = ['titrate', 'quiz', 'poem', 'lift', 'simon', 'dance', 'fall', 'stare', 'whack', 'sort', 'sneak', 'mash', 'push', 'mix'];
const SKINS = { fall: ['charleston', 'brooklyn', 'philly', 'cdmx', 'okc', 'miami', 'nuggets', 'notes', 'gary', 'chris'], simon: ['ritual', 'mob', 'skincare', 'pose'], push: ['cook', 'gear'], whack: ['sleep', undefined], sort: Object.keys(DATA.sorts), quiz: Object.keys(DATA.quiz) };
const ALIAS = ['me', 'rival', 'partner'], SIX = Engine.SIX, ok = w => Cast.CAST[w] || ALIAS.includes(w);
let choices = 0, options = 0, words = 0, games = 0; const wc = t => t.split(/\s+/).filter(Boolean).length, refs = new Set(['p_lab', 'st1', 'fl1', 'ga1', 'ch1']);
const ref = (a, sc) => { (a.includes('$me') ? SIX.map(k => a.replace('$me', k)) : [a]).forEach(x => { if (x === 'e_colin' && a !== x) return; refs.add(x); if (!Engine.scenes[x]) bad.add(`${sc}: missing scene ${x}`); }); };
const text = (t, sc) => { words += wc(t); if ((t.replace(/\*\*[^*]+\*\*/g, '').match(/\*/g) || []).length % 2) bad.add(`${sc}: odd number of * in "${t}"`); };
function walk(ns, sc) {
  for (const n of ns) {
    if (n.t === 'say') { text(n.text, sc); if (n.who && !ok(n.who)) bad.add(`${sc}: unknown speaker ${n.who}`); if (n.expr && !Cast.EXPR[n.expr]) bad.add(`${sc}: unknown expression ${n.expr}`); if (n.pose && !Hands.POSES[n.pose]) bad.add(`${sc}: unknown pose ${n.pose}`); }
    if (n.t === 'if') n.br.forEach(b => walk(b[1], sc));
    if (n.kids) walk(n.kids, sc);
    if (n.t === 'by') { const w = new Set(n.kids.map(k => k.who)); if (SIX.some(k => !w.has(k)) && !(w.size === 5 && !w.has('colin'))) bad.add(`${sc}: @by block is missing someone (${[...w]})`); n.kids.forEach(k => { if (k.t !== 'say') bad.add(`${sc}: @by only takes spoken lines`); }); }
    if (n.t === 'game') { games++; if (!GAMES.includes(n.game)) bad.add(`${sc}: unknown game ${n.game}`); if (SKINS[n.game] && !SKINS[n.game].includes(n.o.skin) && n.game !== 'quiz') bad.add(`${sc}: ${n.game} has no skin ${n.o.skin}`); if (!n.great.length || !n.bad.length) bad.add(`${sc}: ${n.title} needs @great and @bad`); text(n.how, sc); walk(n.great, sc); walk(n.ok, sc); walk(n.bad, sc); }
    if (n.t === 'choice') { choices++; options += n.opts.length; text(n.prompt, sc); if (n.opts.length < 2) bad.add(`${sc}: only one option for "${n.prompt}"`); n.opts.forEach(o => { text(o.text + ' ' + o.hint, sc); walk(o.kids, sc); }); }
    if (n.t === 'cmd') {
      const a = n.a.split(/\s+/);
      if (n.c === 'scene' || n.c === 'goto') ref(n.a, sc);
      if (n.c === 'bg' && !Backgrounds.BG[n.a.split('.')[0]]) bad.add(`${sc}: unknown background ${n.a}`); if (n.c === 'music' && !MUSIC.includes(n.a)) bad.add('unknown music ' + n.a); if (n.c === 'fx' && !FX.includes(n.a)) bad.add('unknown fx ' + n.a); if (n.c === 'sfx' && !SFX.includes(n.a)) bad.add('unknown sfx ' + n.a);
      if (n.c === 'cast') a.filter(Boolean).forEach(x => { const [w, e] = x.split(':'); if (!ok(w)) bad.add(`${sc}: cast ${w}`); if (e && !Cast.EXPR[e]) bad.add(`${sc}: cast expr ${x}`); });
      if (n.c === 'wear' && a[0] !== 'all' && a[0] !== 'me' && !(Cast.CAST[a[0]] && Cast.CAST[a[0]].outfits[a[1]])) bad.add(`${sc}: outfit ${n.a}`); if (n.c === 'wear' && /all|me/.test(a[0])) SIX.forEach(k => { if (!Cast.CAST[k].outfits[a[1]] && !(a[1] === 'cook')) bad.add(`${sc}: ${k} has no outfit ${a[1]}`); });
      if (n.c === 'ending' && !DATA.endings[n.a]) bad.add('unknown ending ' + n.a);
      if (!/^(scene|goto|bg|music|fx|sfx|cast|wear|ending|card|place|later|round|free|chaos|exit|toast)$/.test(n.c)) bad.add(`${sc}: unknown command @${n.c}`);
    }
  }
}
for (const k in Engine.scenes) walk(Engine.scenes[k], k);
for (const k in Engine.scenes) if (!refs.has(k) && !/^(chaos|act)_/.test(k)) bad.add('scene never used: ' + k);
for (const k in Engine.scenes) if (k.startsWith('chaos_') && !DATA.chaos[k]) bad.add('no wheel name for ' + k); for (const k in DATA.chaos) if (!Engine.scenes[k]) bad.add('no scene for ' + k);
for (const k in DATA.spots) if (!Engine.scenes['act_' + k]) bad.add('no scene for spot ' + k);
for (const m in DATA.map) for (const n of DATA.map[m]) { if (!Engine.scenes[n.id]) bad.add(`map: ${m} points at missing scene ${n.id}`); n.from.forEach(f => { if (!DATA.map[m].find(x => x.id === f)) bad.add(`map: ${m}/${n.id} comes from unknown ${f}`); }); if (n.end && !DATA.endings[n.end]) bad.add('map: no ending ' + n.end); }
for (const k in DATA.endings) { const E = DATA.endings[k]; E.cast.split(/\s+/).filter(Boolean).forEach(x => { const [w, e] = x.split(':'); if (!ok(w) || (e && !Cast.EXPR[e])) bad.add(`ending ${k}: cast ${x}`); }); if (!Backgrounds.BG[E.bg.split('.')[0]]) bad.add(`ending ${k}: bg`); }
for (const k in DATA.sorts) { const c = DATA.sorts[k].cards, r = c.filter(x => x[1] === 'R').length; if (Math.abs(r - c.length / 2) > 2) bad.add(`sort ${k} is lopsided`); }
console.log(`${Object.keys(Engine.scenes).length} scenes, ${words} words, ${choices} choices, ${options} options, ${games} minigame spots`);

const N = +(process.argv[2] || 1500), only = process.argv[3], out = {}, seenNode = {}, first = k => SIX.includes(k) ? 'p_lab' : { sterling: 'st1', flexner: 'fl1', gary: 'ga1', chris: 'ch1' }[k];
if (!only) { // split the work: one process per character, using at most half the machine
  const queue = Object.keys(DATA.chars), self = fileURLToPath(import.meta.url);
  const one = me => new Promise(res => { let o = ''; const p = spawn(process.execPath, [self, N, me]); p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', () => { const m = o.match(/@@(.*)/); if (m) { const j = JSON.parse(m[1]); j.bad.forEach(b => bad.add(b)); j.ends.forEach(k => out[k] = 1); seenNode[me] = j.seen; console.log(o.replace(/@@.*/, '').split('\n').filter(l => l.includes(' / ')).join('\n')); } else bad.add(me + ' crashed: ' + o.slice(0, 400)); res(); }); });
  await Promise.all(Array.from({ length: Math.max(2, Math.min(5, os.cpus().length >> 1)) }, async () => { while (queue.length) await one(queue.shift()); }));
}
for (const me of only ? [only] : []) {
  for (const [label, lo, hi, avoid] of SIX.includes(me) ? [['skilled', 60, 100, 1], ['average', 25, 85, 1], ['hopeless', 0, 45, 1], ['any choice', 10, 100, 0]] : [['any choice', 5, 100, 0]]) {
    const ends = {}, len = [], hearts = []; let mg = 0, wins = 0, dec = 0;
    for (let g = 0; g < N; g++) {
      let s = g * 31 + 7 + me.length; const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647, S = Engine.newState(me, 1 + (g * 7919 + me.length * 13) % 2147483000);
      const gen = Engine.story(S, first(me)); let r = gen.next(), w = 0, m = 0, cast = [], steps = 0;
      while (!r.done) {
        const e = r.value; let reply; if (++steps > 4000) { bad.add(me + ': story never ends'); break; }
        if (/undefined|NaN|\[object|\{|\}|\$me/.test((e.text || '') + (e.title || ''))) bad.add('bad text: ' + e.text);
        if (e.t === 'say' || e.t === 'msg') { w += wc(e.text); if (e.who && !Cast.CAST[e.who]) bad.add('speaker ' + e.who); }
        if (e.t === 'cmd' && e.c === 'cast') { cast = e.a.split(/\s+/).filter(Boolean).map(x => x.split(':')[0]); if (cast.length > 7) bad.add('too many on stage: ' + cast); }
        if (e.t === 'cmd' && e.c === 'bg') cast = cast;
        if (e.t === 'say' && e.who && !cast.includes(e.who)) { cast.push(e.who); if (cast.length > 7) bad.add('too many on stage: ' + cast + ' / ' + e.text); }
        if (e.t === 'node') { (seenNode[me] = seenNode[me] || {})[e.id] = 1; const L = Engine.load(JSON.parse(e.snap)); if (L.me !== me) bad.add('snapshot broken'); }
        if (e.t === 'choice') { let o = e.opts.map((o, i) => o.locked ? -1 : i).filter(i => i >= 0); if (!o.length) bad.add('all options locked: ' + e.prompt); if (avoid) { const safe = o.filter(i => !/die|badly|do not\)|ends the contest|dean|lock|antidote\. Use/i.test(e.opts[i].hint + e.opts[i].text)); if (safe.length) o = safe; } reply = o[Math.floor(rnd() * o.length)]; dec++; w += e.opts.reduce((a, x) => a + wc(x.text + ' ' + x.hint), wc(e.prompt)); }
        if (e.t === 'game') { reply = lo + rnd() * (hi - lo); m++; }
        if (e.t === 'plan') { const k = Object.keys(DATA.spots); reply = k[Math.floor(rnd() * k.length)]; dec++; }
        if (e.t === 'ending') { ends[e.id] = (ends[e.id] || 0) + 1; if (e.id === me || e.id === 'true') wins++; if (!DATA.endings[e.id]) bad.add('no ending ' + e.id); }
        r = gen.next(reply); if (r.done && !S.end) bad.add(me + ': story stopped without an ending at ' + S.at);
      }
      len.push(w); mg += m; hearts.push([S.heart, S.riv[S.rival] ? S.riv[S.rival].heart : 0]);
    }
    const W = len.reduce((a, b) => a + b, 0) / N; Object.keys(ends).forEach(k => out[k] = 1); const av = i => Math.round(hearts.reduce((a, b) => a + b[i], 0) / N);
    console.log(`${(me + ' / ' + label).padEnd(22)} ${Math.round(W)} words, ${(mg / N).toFixed(0)} minigames, ~${Math.round(W / 200 + mg / N * .55 + dec / N * .08)} min${SIX.includes(me) ? `, wins ${(wins / N * 100).toFixed(0)}%, hearts ${av(0)} vs ${av(1)}` : ''}  |  ` + Object.entries(ends).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / N * 100).toFixed(1)}%`).join(', '));
  }
}
if (only) { console.log('@@' + JSON.stringify({ bad: [...bad], ends: Object.keys(out), seen: seenNode[only] })); process.exit(0); }
for (const k in DATA.endings) if (!out[k]) bad.add('ending never reached: ' + k);
for (const m in DATA.map) for (const n of DATA.map[m]) if (!seenNode[m][n.id]) bad.add(`map node never visited: ${m}/${n.id}`);
for (const m in seenNode) for (const id in seenNode[m]) if (!DATA.map[m].find(n => n.id === id)) bad.add(`scene missing from the map: ${m}/${id}`);
console.log(bad.size ? `\n${bad.size} PROBLEMS\n - ` + [...bad].join('\n - ') : '\nAll good.'); process.exit(bad.size ? 1 : 0);
