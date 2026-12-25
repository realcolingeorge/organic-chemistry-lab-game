/* Testing helper. In the browser console:  import('/tools/bot.js').then(() => Bot.run('colin'))
   Bot.run(me) plays one whole game by itself (skipping minigames) and returns the ending. Bot.to(fn) stops when fn(GAME.G) is true. */
window.Bot = {
  errors: [], fast: false, async to(cond, pick, max) {
    const w = ms => new Promise(r => setTimeout(r, ms)), vis = s => { const e = document.querySelector(s); return e && !e.hidden; };
    for (let i = 0; i < (max || 6000); i++) {
      if (cond && GAME.G && cond(GAME.G)) return 'reached after ' + i;
      if (vis('#over')) { if (document.querySelector('#ending')) return 'ending: ' + document.querySelector('#ending h1').textContent; const b = document.querySelector('#over .round .go'); if (b) b.click(); }
      else if (vis('#mini')) { const s = document.querySelector('#mini [data-skip]'); if (s) s.click(); }
      else if (vis('#choices')) { const o = [...document.querySelectorAll('#choices [data-i]:not(:disabled), #choices .pin')]; if (o.length) { const k = pick ? pick(o) : Math.floor(Math.random() * o.length); (o[k] || o[0]).click(); } }
      else { const k = document.querySelector('[data-b=skip]'); if (this.fast && !k.classList.contains('on') && vis('#bar')) k.click(); else GAME.advance(); }
      await w(4);
    }
    return 'gave up at ' + (GAME.G && GAME.G.scene);
  },
  run(me, pick) { GAME.start(me); return this.to(null, pick); }
};
addEventListener('error', e => Bot.errors.push(e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno)); addEventListener('unhandledrejection', e => Bot.errors.push('promise: ' + (e.reason && e.reason.stack || e.reason)));
