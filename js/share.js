/* Ending artwork, the final report, and the picture you can share. */
(function (G) {
  'use strict';
  const SIX = Engine.SIX;
  const look = (e, left) => /^adore/.test(e || '') ? (left ? 'adorel' : 'adorer') : e;

  /* the ending as one big SVG: background plus everybody in it */
  function art(id, S, h) {
    const E = DATA.endings[id], who = w => w === 'me' ? S.me : w === 'partner' ? (S.partner || S.rival || 'colin') : w;
    const list = E.cast.split(/\s+/).filter(Boolean).map(x => { const [w, e] = x.split(':'); return [who(w), e]; }), n = list.length, H = h || 900;
    const close = n === 2 && list.every(l => /adore|love|happy|blush|laugh|smirk|wink|sparkle|soft|smug/.test(l[1])), step = n > 5 ? 205 : n > 3 ? 270 : close ? 330 : 430, sz = n > 5 ? .8 : .94;
    const figs = list.map(([w, e], i) => {
      const c = Cast.CAST[w], s = (c.scale || 1) * sz, wd = 600 * s, hh = 1000 * s, x = 800 + (i - (n - 1) / 2) * step - wd / 2, fit = (E.wear && (E.wear[w] || (SIX.includes(w) && E.wear.six))) || (E.who === 'chris' && SIX.includes(w) ? 'home' : undefined);
      return `<svg x="${x}" y="${H - hh * .84}" width="${wd}" height="${hh}" viewBox="0 0 600 1000" overflow="visible">${Cast.svg(w, { expr: look(e, i < n / 2), outfit: fit, pose: /adore/.test(e) ? (i ? 'open' : 'pockets') : undefined })}</svg>`;
    }).join('');
    const bg = Backgrounds.svg(E.bg).replace('<svg ', `<svg width="1600" height="900" `);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 ${H}" preserveAspectRatio="xMidYMid slice">${bg}${figs}</svg>`;
  }
  const sub = (id, S) => DATA.endings[id].sub.replace(/\{nm\(partner\)\}/g, S.nm(S.partner || S.rival));

  const PATHS = { science: 'The Science Path', love: 'The Love Path', society: 'The Society Path', batch: 'The Batch Two Path' };
  const medal = p => ['', '🥇', '🥈', '🥉'][p] || p + 'th';
  function report(S) {
    const L = SIX.includes(S.me);
    if (L) return [['Hearts from Chris', `${Math.round(S.heart)} (${S.ord(S.place())} of 6)`], ['Final GPA', S.gpt(S.gpa)], ['Rounds', S.rounds.map(medal).join(' ') || 'none yet'], ['Path taken', PATHS[S.path] || 'Did not get that far'], ['Chaos caused', S.chaos >= 70 ? S.chaos + '% (federal)' : S.chaos >= 35 ? S.chaos + '% (noticeable)' : S.chaos + '% (suspiciously calm)'], S.me === 'colin' ? ['Saved by luck', (S.f.lucky || 0) + ' times'] : ['Visits to Flexner', S.went('office') + '. He was out.']];
    if (S.me === 'sterling') return [['Order', S.order + '%'], ['Incidents', S.incident + '%'], ['Drawer full of plaid', S.sparkle >= 40 ? 'Open' : 'Locked'], ['Awesome', '100%']];
    if (S.me === 'flexner') return [['Final mass', S.n(S.buff * (S.end === 'buff' ? 4e6 : 2)) + ' kg'], ['Neck', 'None'], ['Office hours attended', S.end === 'office' ? '1 (one)' : '0'], ['Lamp', S.end === 'office' ? 'Still on' : 'Do not ask']];
    if (S.me === 'gary') return [['Custody', S.custody + '%'], ['Sparkle', S.sparkle + '%'], ['Lectures prepared', '0'], ['People who already knew', 'Everyone']];
    return [['Nerve', S.nerve + '%'], ['Nuggets', '14'], ['Office hours with Flexner', '0 of 104'], ['The other chair', S.partner ? S.nm(S.partner) : 'Your feet']];
  }
  function radar(S, size, dark) { // seven-sided stat chart
    const K = Engine.STATS, c = size / 2, r = size * .3, pt = (i, v) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 7; return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v]; }, poly = v => K.map((k, i) => pt(i, typeof v === 'number' ? v : Math.max(.04, S[k] / 100)).map(n => n.toFixed(1)).join()).join(' ');
    const ink = dark ? '#fff' : '#22304f';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" font-family="R, 'Arial Rounded MT Bold', sans-serif" font-weight="800">${[1, .75, .5, .25].map(v => `<polygon points="${poly(v)}" fill="${v === 1 ? (dark ? 'rgba(255,255,255,.12)' : '#e9f5fb') : 'none'}" stroke="${dark ? 'rgba(255,255,255,.4)' : '#b9d6e6'}" stroke-width="1.5"/>`).join('')}<polygon points="${poly('s')}" fill="#ef4f86" fill-opacity=".5" stroke="#ef4f86" stroke-width="4" stroke-linejoin="round"/>${K.map((k, i) => { const p = pt(i, 1.3); return `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" text-anchor="middle" font-size="${size * .042}" fill="${ink}">${DATA.statNames[k]}</text><text x="${p[0].toFixed(1)}" y="${(p[1] + size * .052).toFixed(1)}" text-anchor="middle" font-size="${size * .05}" fill="#d6336c">${k === 'gpa' ? S.gpt(S[k]) : Math.round(S[k])}</text>`; }).join('')}</svg>`;
  }

  const load = svg => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = Mini.xml(svg); });
  function wrap(g, t, x, y, w, lh, max) { let line = '', n = 0; for (const word of t.split(' ')) { const q = line ? line + ' ' + word : word; if (g.measureText(q).width > w && line) { g.fillText(line, x, y); y += lh; line = word; if (++n >= max) return y; } else line = q; } g.fillText(line, x, y); return y + lh; }

  async function picture(id, S, pct) { // 1080 x 1350, the size every app likes
    const E = DATA.endings[id], W = 1080, H = 1350, cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = W; cv.height = H;
    try { await Promise.all(['900 60px R', '800 30px R', '500 30px R'].map(f => document.fonts.load(f, 'Aa'))); } catch (e) { }
    const F = (w, s) => { g.font = `${w} ${s}px R, "Arial Rounded MT Bold", system-ui, sans-serif`; };
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, E.dead ? '#1b1430' : '#143a63'); bg.addColorStop(1, E.dead ? '#4a1c3e' : E.star ? '#a83270' : '#5b3a8a'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const pic = await load(art(id, S).replace('<svg ', '<svg width="1600" height="900" ')); g.save(); g.beginPath(); g.roundRect ? g.roundRect(36, 36, W - 72, 567, 34) : g.rect(36, 36, W - 72, 567); g.clip(); g.drawImage(pic, 36, 36, W - 72, 567); g.restore(); g.lineWidth = 7; g.strokeStyle = E.star ? '#ffd45c' : '#fff'; g.beginPath(); g.roundRect ? g.roundRect(36, 36, W - 72, 567, 34) : g.rect(36, 36, W - 72, 567); g.stroke();
    const ids = Object.keys(DATA.endings); g.textAlign = 'center'; F(900, 25); const tagT = `${E.star ? '★ ' : ''}ENDING ${ids.indexOf(id) + 1} OF ${ids.length}${id === 'true' ? ' · THE TRUE ENDING' : E.dead ? (id === 'buff' ? ' · DEATH BY BUFF' : ' · EVERYONE DIES') : ''}`, tw = g.measureText(tagT).width + 54; g.fillStyle = E.star ? '#ffd45c' : '#fff'; g.beginPath(); g.roundRect ? g.roundRect(W / 2 - tw / 2, 578, tw, 50, 25) : g.rect(W / 2 - tw / 2, 578, tw, 50); g.fill(); g.fillStyle = '#5b2a4a'; g.fillText(tagT, W / 2, 612);
    let fs = 82; F(900, fs); while (g.measureText(E.title).width > W - 110) F(900, fs -= 4); g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = 'rgba(20,10,40,.55)'; g.strokeText(E.title, W / 2, 712); g.fillStyle = '#fff'; g.fillText(E.title, W / 2, 712);
    F(500, 28); g.fillStyle = 'rgba(255,255,255,.95)'; wrap(g, sub(id, S), W / 2, 762, W - 130, 38, 4);
    g.fillStyle = 'rgba(255,255,255,.96)'; g.beginPath(); g.roundRect ? g.roundRect(36, 900, W - 72, 352, 30) : g.rect(36, 900, W - 72, 352); g.fill();
    const love = SIX.includes(S.me), rx = love ? 430 : 260; if (love) g.drawImage(await load(radar(S, 760)), 36, 890, 372, 372); else { const h = await load(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="430" viewBox="140 6 320 345">${Cast.svg(S.me, { expr: 'smirk', pose: 'idle' })}</svg>`); g.save(); g.beginPath(); g.arc(150, 1076, 92, 0, 7); g.fillStyle = '#dff1fb'; g.fill(); g.clip(); g.drawImage(h, 50, 976, 200, 215); g.restore(); }
    g.textAlign = 'left'; F(900, 32); g.fillStyle = '#d6336c'; g.fillText(`Played as ${S.nm(S.me)}`, rx, 952); F(500, 22); g.fillStyle = '#5f6b85'; g.fillText(DATA.chars[S.me].from, rx, 982);
    report(S).slice(0, 6).forEach((r, i) => { const y = 1022 + i * 38; F(500, 24); g.fillStyle = '#5f6b85'; g.textAlign = 'left'; g.fillText(r[0], rx, y); let z = 24; F(900, z); while (g.measureText(r[1]).width > W - 62 - rx - 245 && z > 15) F(900, --z); g.textAlign = 'right'; g.fillStyle = '#22304f'; g.fillText(r[1], W - 66, y); g.fillStyle = '#e6edf4'; g.fillRect(rx, y + 11, W - 66 - rx, 2); });
    g.textAlign = 'center'; F(900, 34); g.fillStyle = '#fff'; g.fillText('💎 CHRIS-TALLIZATION 💎', W / 2, 1300); F(500, 21); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText(`An Organic Chemistry Love Story  ·  ${pct}% of the story found`, W / 2, 1330);
    return cv;
  }
  G.Share = { art, sub, report, radar, picture, look, medal };
})(window);
