/* The cast. Every character is drawn in code: face rig, hair, outfits, arms.
   Cast.svg(id, {expr, outfit, pose, sign, ms, mouth, blink}) returns the inside of an <svg viewBox="0 0 600 1000">. */
(function (G) {
  'use strict';
  const H = G.Hands, LINE = H.LINE;
  let uid = 0;
  const st = (w, c) => `stroke="${c || LINE}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const pth = (d, f, w, c, x) => `<path d="${d}" fill="${f || 'none'}" ${w ? st(w, c) : ''} ${x || ''}/>`;

  const SKIN = {
    warm: { base: '#f6cda9', shade: '#e2a680', deep: '#b8735a', blush: '#ef8f7c' },
    colton: { base: '#f2c9a4', shade: '#d9a077', deep: '#a9694c', blush: '#ee8274' },
    colin: { base: '#fbdcc6', shade: '#eab497', deep: '#c07c66', blush: '#f58f86' },
    alyssa: { base: '#fbdfc6', shade: '#ecb898', deep: '#c17e66', blush: '#f7909a' },
    tan: { base: '#dda878', shade: '#bd8255', deep: '#8a5636', blush: '#d9735e' },
    deep: { base: '#9a6443', shade: '#7b4a2f', deep: '#532d1c', blush: '#b85a4c' },
    fair: { base: '#fde3d0', shade: '#eebba0', deep: '#c28470', blush: '#f89a94' }
  };

  const FACE_M = 'M224 188C221 236 226 262 238 283C252 306 280 325 300 325C320 325 348 306 362 283C374 262 379 236 376 188C376 128 342 104 300 104C258 104 224 128 224 188Z';
  const FACE_F = 'M228 192C225 236 230 260 243 281C258 303 284 320 300 320C316 320 342 303 357 281C370 260 375 236 372 192C372 132 340 106 300 106C260 106 228 132 228 192Z';

  /* ---------- expressions ---------- */
  // eye style, brow [lift, angle], mouth, talk mouth, blush 0-2, extras, head tilt, gaze
  const X = {
    neutral: ['open', [0, 0], 'soft', 'ah', 0, '', 0, 0],
    smile: ['open', [-3, -2], 'smile', 'open', 0, '', 1, 0],
    happy: ['happy', [-6, -3], 'grin', 'open', 1, '', 2, 0],
    laugh: ['squee', [-7, -4], 'big', 'grin', 1, 'laugh', -3, 0],
    smirk: ['half', [-2, 5], 'smirk', 'ah', 0, '', 3, 2],
    smug: ['half', [-6, 7], 'cat', 'ah', 1, 'spark', 4, 2],
    shock: ['wide', [-13, -4], 'gasp', 'gasp', 0, 'bang', 0, 0],
    panic: ['wide', [-11, -12], 'wave', 'gasp', 1, 'sweat', -2, 0],
    sad: ['open', [-3, -14], 'frown', 'small', 0, '', -4, 0],
    cry: ['tearful', [-4, -16], 'wave', 'gasp', 1, 'tears', -4, 0],
    angry: ['open', [6, 17], 'grit', 'grit', 0, 'vein', 1, 0],
    think: ['side', [-5, 4], 'flat', 'small', 0, 'dots', 4, 7],
    blush: ['away', [-4, -8], 'tiny', 'small', 2, 'heart', -3, -7],
    love: ['heart', [-8, -5], 'grin', 'open', 2, 'hearts', 3, 0],
    flustered: ['wide', [-8, -14], 'wave', 'small', 2, 'steam', -2, 0],
    deadpan: ['half', [2, 0], 'flat', 'small', 0, 'dots', 0, 0],
    tired: ['tired', [0, -8], 'frown', 'small', 0, 'gloom', -3, 0],
    sparkle: ['star', [-9, -4], 'big', 'open', 1, 'spark', 2, 0],
    wink: ['wink', [-6, 3], 'smile', 'open', 1, 'spark', 4, 0],
    cringe: ['squee', [2, -10], 'grit', 'grit', 0, 'sweat', -4, 0],
    worried: ['open', [-5, -15], 'wave', 'small', 0, 'sweat', -2, 0],
    soft: ['soft', [-4, -6], 'smile', 'small', 1, '', 3, 0],
    dead: ['dead', [2, 0], 'flat', 'flat', 0, 'gloom', 0, 0],
    adorel: ['soft', [-6, -6], 'grin', 'open', 2, 'heart', 6, 8],
    adorer: ['soft', [-6, -6], 'grin', 'open', 2, 'heart', -6, -8],
    proud: ['open', [-7, 2], 'grin', 'open', 1, 'spark', 3, 0],
    obsessed: ['heart', [-9, -6], 'big', 'open', 2, 'hearts', -4, 0],
    ghostly: ['half', [-6, 6], 'cat', 'gasp', 0, 'spark', 3, 0],
    concerned: ['half', [-1, -10], 'pout', 'small', 0, '', -2, 0]
  };

  function eye(c, side, mode, blink, gaze, id) {
    const f = c.sex === 'f', x = 300 + side * (f ? 39 : 38), y = f ? 234 : 231, lash = c.lash || '#2a1a1a';
    let m = mode; if (mode === 'wink') m = side < 0 ? 'open' : 'happy';
    if (blink && !/happy|squee|dead|heart|star/.test(m)) m = 'shut';
    const ez = c.ez || (f ? 1.22 : 1.12), g = s => `<g transform="translate(${x} ${y}) scale(${side * ez} ${ez * (f ? 1.08 : 1.06)})">${s}</g>`;
    const wing = f ? pth('M18 -5L30 -9M21 0L31 -1', '', 3, lash) : '';
    if (m === 'happy') return g(pth(f ? 'M-20 6C-12 -12 12 -14 23 4' : 'M-18 5C-10 -10 10 -11 20 3', '', f ? 5.5 : 4.5, lash) + (f ? pth('M19 -1L29 -5', '', 3.5, lash) : ''));
    if (m === 'squee') return g(pth('M20 -11L-13 0L20 11', '', f ? 5.5 : 4.8, lash));
    if (m === 'shut') return g(pth(f ? 'M-20 3C-10 13 12 13 23 2' : 'M-18 2C-10 9 10 9 20 1', '', f ? 5 : 4.2, lash) + (f ? pth('M19 6L28 9M12 9L18 14', '', 3, lash) : ''));
    if (m === 'dead') return g(pth('M-20 -4L22 -4', '', 5, lash) + `<path d="M-12 -2A14 14 0 0 0 16 -2Z" fill="#3b3440"/>`);
    let wide = m === 'wide', sy = wide ? 1.16 : 1, top = 1, irisS = wide ? .72 : 1, big = /soft|tearful|star/.test(m) ? 1.08 : 1;
    const sc = f ? 'M-20 6C-18 -10 -7 -19 4 -19C15 -19 22 -9 23 2C21 12 13 18 2 18C-8 18 -17 14 -20 6Z' : 'M-19 4C-16 -9 -5 -14 5 -14C15 -14 21 -6 22 2C19 10 11 13 2 13C-8 13 -15 11 -19 4Z';
    const rx = (f ? 14 : 11.5) * irisS * big, ry = (f ? 18 : 13.5) * irisS * big;
    const up = f ? 'M-22 7C-20 -12 -8 -22 4 -22C17 -22 25 -11 27 -3L33 -8C31 0 27 4 23 5C22 -5 15 -15 4 -15.500C-7 -15.500 -16 -7 -22 7Z' : 'M-21 5C-18 -11 -6 -17.500 5 -17.500C17 -17.500 23 -9 25 0L22 3C20 -5 14 -11.500 5 -11.500C-5 -11.500 -14 -6 -21 5Z';
    const gx = side * gaze + (m === 'away' ? side * gaze * .3 : 0), gy = m === 'away' ? 3 : m === 'side' ? -4 : 0;
    let iris = `<ellipse cx="${1 + gx}" cy="${gy}" rx="${rx}" ry="${ry}" fill="url(#${id}i)" stroke="${c.eye[2]}" stroke-width="1.6"/><ellipse cx="${1 + gx}" cy="${gy - 1}" rx="${rx * .45}" ry="${ry * .48}" fill="#1a1014"/><ellipse cx="${1 + gx}" cy="${gy + ry * .62}" rx="${rx * .62}" ry="${ry * .26}" fill="#fff" opacity=".32"/>`;
    if (m === 'heart') iris = `<path d="M1 16C-16 2 -15 -13 -6 -13C-1 -13 1 -8 1 -6C1 -8 3 -13 8 -13C17 -13 18 2 1 16Z" fill="#ff3f74" stroke="#b81d4b" stroke-width="1.500"/>`;
    if (m === 'star') iris = `<ellipse cx="1" cy="0" rx="${rx * 1.1}" ry="${ry * 1.08}" fill="url(#${id}i)"/><path d="M1 -13L5 -4L15 -3L7 4L10 14L1 8L-8 14L-5 4L-13 -3L-3 -4Z" fill="#fff6b8"/>`;
    const lid = /half|tired|soft/.test(m) ? (m === 'soft' ? -9 : m === 'tired' ? -2 : -5) : null;
    let body = `<g transform="scale(1 ${sy})"><path d="${sc}" fill="#fff"/><g clip-path="url(#${id}${side > 0 ? 'l' : 'r'})">${iris}<path d="${sc}" fill="#6b5570" opacity=".2" transform="translate(0 -${f ? 29 : 22})"/>${lid !== null ? `<rect x="-30" y="-40" width="64" height="${40 + lid}" fill="${c.skin.base}"/>` : ''}</g>`;
    if (lid !== null) body += pth(`M-20 ${lid + 5}C-10 ${lid - 3} 12 ${lid - 4} 25 ${lid}`, '', f ? 5 : 4.4, lash) + (f ? pth(`M22 ${lid}L31 ${lid - 4}`, '', 3.5, lash) : '') + (m === 'tired' ? pth('M-12 21C-4 26 8 26 16 20', '', 2, c.skin.deep, 'opacity=".6"') : '');
    else body += pth(up, lash);
    body += pth(f ? 'M-6 19.500C4 21.500 15 17 20 9' : 'M-6 14C3 15.500 12 13 17 8', '', 2, lash, 'opacity=".75"');
    body += pth(f ? 'M-13 -24C-4 -30 12 -30 22 -21' : 'M-13 -20C-4 -25 10 -25 20 -17', '', 1.8, c.skin.deep, 'opacity=".7"') + '</g>';
    let hi = '';
    if (!/heart/.test(m)) {
      const hx = x + gaze * ez - 5, hy = y + gy * sy - 1;
      hi = `<ellipse cx="${hx - 1}" cy="${hy - (lid !== null ? -1 : (f ? 8 : 5.5))}" rx="${f ? 5.6 : 4.4}" ry="${f ? 6.8 : 5}" fill="#fff"/><circle cx="${hx + 9}" cy="${hy + (f ? 7 : 5)}" r="${f ? 3 : 2.3}" fill="#fff" opacity=".9"/>`;
      if (m === 'tearful') hi += `<path d="M${x - 17} ${y + 13}q17 10 34 0q-4 12 -17 12t-17 -12z" fill="#bfe8ff" opacity=".9"/><circle cx="${x + 6}" cy="${y + 11}" r="3.500" fill="#fff"/>`;
    }
    return g(body) + hi;
  }

  function mouth(c, kind) {
    const f = c.sex === 'f', L = '#7a3030', lip = c.lip, y = f ? 284 : 288, w = f ? 1 : 1.06;
    const t = s => `<g transform="translate(300 ${y}) scale(${w})">${s}</g>`;
    const open = (d, teeth, tong) => pth(d, '#8a2b38', 3, L) + (tong ? `<ellipse cx="0" cy="${tong}" rx="9" ry="5" fill="#ef7f86"/>` : '') + (teeth ? pth(teeth, '#fff') : '') + (lip ? pth(d, 'none', 3.4, lip, 'opacity=".85"') : '');
    const under = lip ? pth('M-8 11Q0 15 8 11', '', 3.5, lip, 'opacity=".65"') : pth('M-6 11Q0 13 6 11', '', 1.8, c.skin.deep, 'opacity=".5"');
    switch (kind) {
      case 'smile': return t(pth('M-19 -4Q0 13 19 -4', '', 3.4, lip ? '#a8404c' : L) + pth('M-22 -6l3 2M22 -6l-3 2', '', 2.4, L) + (lip ? pth('M-8 11Q0 15 8 11', '', 3.500, lip, 'opacity=".7"') : ''));
      case 'grin': return t(open('M-25 -7Q0 0 25 -7C22 14 10 20 0 20C-10 20 -22 14 -25 -7Z', 'M-22 -5Q0 2 22 -5L19 4Q0 10 -19 4Z', 0));
      case 'big': return t(open('M-27 -9Q0 -3 27 -9C26 18 12 29 0 29C-12 29 -26 18 -27 -9Z', 'M-24 -7Q0 -1 24 -7L21 2Q0 7 -21 2Z', 20));
      case 'open': return t(open('M-16 -5Q0 0 16 -5C15 11 7 15 0 15C-7 15 -15 11 -16 -5Z', 'M-14 -3Q0 1 14 -3L12 2Q0 5 -12 2Z', 0));
      case 'ah': return t(open('M-11 -3Q0 -6 11 -3C11 7 5 11 0 11C-5 11 -11 7 -11 -3Z', '', 0));
      case 'small': return t(open('M-7 -2Q0 -5 7 -2C7 5 3 8 0 8C-3 8 -7 5 -7 -2Z', '', 0));
      case 'gasp': return t(open('M-13 -4C-12 -14 12 -14 13 -4C16 14 8 24 0 24C-8 24 -16 14 -13 -4Z', '', 17));
      case 'soft': return t(pth('M-14 0Q0 6 14 0', '', 3.2, lip ? '#a8404c' : L) + under);
      case 'smirk': return t(pth('M-14 4Q4 8 21 -7M21 -7l4 -1', '', 3.4, lip ? '#a8404c' : L) + under);
      case 'cat': return t(pth('M-18 -3Q-10 8 0 -1Q10 8 18 -3', '', 3.4, L));
      case 'flat': return t(pth('M-13 1L13 1', '', 3.2, L) + under);
      case 'frown': return t(pth('M-14 6Q0 -5 14 6', '', 3.2, L));
      case 'pout': return t(pth('M-11 3Q-2 -3 12 5', '', 3.4, L) + under);
      case 'tiny': return t(pth('M-6 0Q0 4 6 0', '', 3.2, L));
      case 'wave': return t(pth('M-18 2Q-12 -6 -6 2T6 2T18 2', '', 3.2, L));
      case 'grit': return t(pth('M-21 -5Q0 -9 21 -5Q23 9 17 11Q0 14 -17 11Q-23 9 -21 -5Z', '#fff', 3, L) + pth('M-20 3H20M-10 -7V12M0 -8V13M10 -7V12', '', 1.8, L));
    }
    return '';
  }

  const HEART = 'M0 12C-18 -2 -14 -16 -6 -16C-1 -16 0 -11 0 -9C0 -11 1 -16 6 -16C14 -16 18 -2 0 12Z';
  function extras(c, ex) {
    let s = '';
    if (ex === 'sweat') s += `<path d="M392 150C404 172 408 184 398 190C386 195 380 182 392 150Z" fill="#a9defc" stroke="#4c93c4" stroke-width="2.500"/>`;
    if (ex === 'tears') s += [1, -1].map(k => `<path d="M${300 + k * 44} 252C${300 + k * 56} 280 ${300 + k * 54} 300 ${300 + k * 48} 312C${300 + k * 38} 300 ${300 + k * 38} 276 ${300 + k * 40} 252Z" fill="#bfe8ff" stroke="#6fb4dd" stroke-width="2"/>`).join('');
    if (ex === 'vein') s += `<g transform="translate(372 134)" fill="none" stroke="#e23b3b" stroke-width="6" stroke-linecap="round"><path d="M-4 -16Q-4 -4 -16 -4M4 -16Q4 -4 16 -4M-4 16Q-4 4 -16 4M4 16Q4 4 16 4"/></g>`;
    if (ex === 'gloom') s += `<g stroke="#4d4a78" stroke-width="3" opacity=".45" stroke-linecap="round"><path d="M236 150V196M252 142V184M268 138V176M332 138V176M348 142V184M364 150V196"/></g>`;
    if (ex === 'steam') s += `<g fill="#fff" stroke="#d98a8a" stroke-width="2.500"><path d="M386 120c-14 -8 -4 -24 8 -20c4 -14 26 -8 22 6c12 4 8 20 -4 18c-8 8 -22 6 -26 -4z"/><path d="M214 120c14 -8 4 -24 -8 -20c-4 -14 -26 -8 -22 6c-12 4 -8 20 4 18c8 8 22 6 26 -4z"/></g>`;
    if (ex === 'spark') s += [[404, 140, 1], [424, 176, .55], [190, 158, .6]].map(p => `<path transform="translate(${p[0]} ${p[1]}) scale(${p[2]})" d="M0 -20Q3 -3 20 0Q3 3 0 20Q-3 3 -20 0Q-3 -3 0 -20Z" fill="#ffe27a" stroke="#d59a28" stroke-width="2"/>`).join('');
    if (ex === 'hearts') s += [[410, 118, 1.2], [440, 160, .7], [184, 130, .9]].map(p => `<path transform="translate(${p[0]} ${p[1]}) scale(${p[2]})" d="${HEART}" fill="#ff5c8d" stroke="#c22357" stroke-width="2.500"/>`).join('');
    return s;
  }

  function face(c, exName, talk, blink, id) {
    const e = X[exName] || X.neutral, f = c.sex === 'f', S = c.skin, bl = Math.max(e[4], c.rosy ? .55 : 0);
    let s = '';
    if (bl) s += [-1, 1].map(k => `<ellipse cx="${300 + k * 50}" cy="${f ? 266 : 264}" rx="21" ry="11" fill="${S.blush}" opacity="${bl >= 2 ? .62 : bl >= 1 ? .4 : .22}"/>` + (bl >= 1 ? pth(`M${300 + k * 50 - 9} 270l5 -9M${300 + k * 50} 271l5 -9M${300 + k * 50 + 9} 270l5 -9`, '', 2, S.deep, `opacity="${bl >= 2 ? .6 : .32}"`) : '')).join('');
    if (bl >= 2) s += `<ellipse cx="300" cy="262" rx="30" ry="8" fill="${S.blush}" opacity=".35"/>`;
    if (c.freckles) s += [[-52, 254], [-42, 262], [-60, 264], [-34, 255], [-24, 262], [-48, 272], [52, 254], [42, 262], [60, 264], [34, 255], [24, 262], [48, 272], [-8, 246], [9, 249], [0, 240], [-14, 256], [14, 257]].map(p => `<circle cx="${300 + p[0]}" cy="${p[1]}" r="1.900" fill="${S.deep}" opacity=".5"/>`).join('');
    // nose
    s += f ? pth('M297 262q5 4 9 -1', '', 2.4, S.deep) + pth('M302 244q3 8 3 12', '', 1.8, S.shade) : pth('M296 268q7 5 13 -2', '', 2.8, S.deep) + pth(`M304 ${c.nose ? 214 : 226}C305 240 ${c.nose ? 313 : 309} 252 310 262`, '', 2.4, S.shade);
    if (c.noseRing) s += pth('M287 260a5 5 0 1 0 6 5', '', 2.6, '#e3ad3c');
    if (c.noseStud) s += `<circle cx="289" cy="259" r="2.800" fill="#fff4cf" stroke="#cf9a36" stroke-width="1.300"/>`;
    s += eye(c, -1, e[0], blink, e[7], id) + eye(c, 1, e[0], blink, e[7], id);
    // brows
    const bw = c.brow[1];
    s += [-1, 1].map(k => { const lift = e[1][0] + (exName === 'smug' && k > 0 ? -5 : 0); return `<g transform="translate(${300 + k * 37} ${(f ? 193 : 196) + lift}) scale(${k} 1) rotate(${-e[1][1]})"><path d="M-21 3C-10 ${-3 - bw} 8 ${-5 - bw} 25 0C10 ${-1} -6 ${1} -20 ${3 + bw * .75}Z" fill="${c.brow[0]}" stroke="${c.brow[0]}" stroke-width="1.500" stroke-linejoin="round"/></g>`; }).join('');
    s += mouth(c, talk ? e[3] : e[2]);
    if (c.stache === 2) s += pth('M300 270C286 262 262 268 250 284C242 294 226 292 222 280C216 300 236 314 256 304C274 296 290 288 300 284C310 288 326 296 344 304C364 314 384 300 378 280C374 292 358 294 350 284C338 268 314 262 300 270Z', c.brow[0], 2.5);
    else if (c.stache) s += pth('M300 274C290 268 276 272 268 281C282 284 292 283 300 279C308 283 318 284 332 281C324 272 310 268 300 274Z', c.brow[0]);
    if (c.stubble) s += `<path d="M240 262C246 296 276 322 300 322C324 322 354 296 360 262C352 288 326 304 300 304C274 304 248 288 240 262Z" fill="${c.brow[0]}" opacity=".13"/>`;
    if (c.glasses) s += `<g fill="rgba(225,240,255,.1)" stroke="${c.glasses}" stroke-width="${c.thin ? 3.4 : 5.5}"><rect x="232" y="206" width="58" height="46" rx="${c.glassR || 12}"/><rect x="310" y="206" width="58" height="46" rx="${c.glassR || 12}"/><path d="M290 224Q300 217 310 224M232 222L222 218M368 222L378 218" fill="none"/></g>` + pth('M242 240L258 214M320 240L336 214', '', 3, '#fff', 'opacity=".6"');
    if (c.rimless) s += `<g fill="rgba(235,230,255,.16)" stroke="#cdbfd6" stroke-width="1.8"><ellipse cx="261" cy="232" rx="35" ry="27"/><ellipse cx="339" cy="232" rx="35" ry="27"/></g>` + pth('M296 226Q300 222 304 226M226 226L212 222M374 226L388 222', '', 3.4, '#d3a53f') + pth('M242 246L262 214M322 246L342 214', '', 4, '#fff', 'opacity=".55"');
    if (c.shades) s += `<g fill="#17181f" stroke="#0b0b10" stroke-width="4" stroke-linejoin="round"><path d="M226 210H294C294 244 280 256 260 256C238 256 228 240 226 210Z"/><path d="M306 210H374C372 240 362 256 340 256C320 256 306 244 306 210Z"/><path d="M294 214H306" fill="none"/></g>` + pth('M238 218L252 218M318 218L332 218', '', 4, '#fff', 'opacity=".5"');
    return s;
  }

  /* ---------- hair ---------- */
  const strands = (d, col, w, o) => pth(d, '', w || 2.4, col, `opacity="${o || .8}"`);
  const HAIR = {
    quiff(h) { // Colin: short sides, swept-up textured front
      return {
        back: pth('M220 236C204 184 206 112 250 88C300 62 362 72 384 118C398 152 392 204 380 236Z', h.dark, 3),
        front: 'M226 214C214 176 214 138 230 118C230 92 254 70 280 72C286 54 318 48 334 62C356 56 382 76 382 100C396 122 390 178 374 214C374 190 372 172 364 158C354 156 348 150 344 142C332 154 312 152 304 142C292 154 270 152 262 146C250 152 240 162 236 178C233 190 230 202 226 214Z',
        deco: strands('M262 146C250 122 258 98 280 86M304 142C288 118 296 88 324 74M344 142C334 118 342 92 362 82M236 176C226 150 232 124 246 108M364 158C374 138 374 120 368 104', h.dark, 3, .75) + strands('M272 138C264 116 274 98 292 88M316 140C306 114 316 94 338 82M352 144C348 122 354 106 366 98', h.light, 5, .75)
      };
    },
    crop(h) { // Colton without the hat
      return {
        back: pth('M220 236C206 186 208 114 252 92C300 72 356 78 380 118C394 152 392 204 380 236Z', h.dark, 3),
        front: 'M226 216C214 180 216 138 232 118C236 98 258 80 282 82C300 68 334 68 350 84C376 90 390 122 386 150C388 176 382 198 374 216C374 192 370 176 362 160C352 148 340 146 330 150C314 142 296 144 284 152C268 148 250 154 240 166C234 184 231 200 226 216Z',
        deco: strands('M284 152C276 130 282 106 298 94M330 150C322 130 328 108 344 96M240 166C234 146 240 122 254 108M362 160C366 142 364 124 358 112', h.dark, 3, .7) + strands('M262 146C258 126 266 108 278 100M308 144C304 124 312 106 326 98', h.light, 4.5, .55)
      };
    },
    longs(h) { // Alyssa: long, black, side part
      return {
        back: pth('M214 204C188 108 240 62 302 62C368 62 412 110 392 208C398 300 428 392 430 500C432 560 408 590 384 578C360 602 246 602 216 578C190 590 168 560 170 500C172 392 204 300 214 204Z', h.dark, 3) + strands('M196 330C186 400 180 470 192 556M404 330C414 400 420 470 408 556M222 520C222 550 228 570 236 584M378 520C378 550 372 570 364 584', h.light, 4, .3),
        front: 'M336 114C316 146 274 166 240 182C230 198 228 222 228 248C228 280 232 310 230 340C232 390 236 430 222 470C216 500 204 524 190 544C174 500 184 440 194 390C204 338 204 300 206 258C194 166 206 60 302 57C398 60 410 166 394 258C396 300 400 338 408 392C418 440 426 498 412 544C396 524 384 494 380 460C370 410 372 364 366 318C370 288 372 262 372 236C374 208 378 188 370 166C358 150 344 138 336 114Z',
        deco: strands('M336 118C330 96 318 78 306 66M330 126C306 152 262 160 234 196C222 250 222 320 214 372M318 116C290 132 252 142 224 178M340 116C362 134 376 166 380 206C384 262 382 320 390 372M212 420C206 456 202 480 194 506M390 420C396 456 400 480 406 506', h.dark, 2.6, .85) + strands('M224 150C234 128 252 114 276 106', h.shine, 11, .5) + strands('M222 168l2 -5M286 103l6 -2', h.shine, 8, .4) + strands('M352 106C366 114 376 126 382 142', h.shine, 9, .45) + strands('M216 300C214 340 212 370 206 404M386 300C388 340 390 370 396 404', h.shine, 4, .35)
      };
    },
    waves(h) { // Mia: centre part, long loose waves
      return {
        back: pth('M216 200C190 108 244 64 300 64C358 64 410 108 386 200C392 270 420 330 436 400C452 460 438 520 452 580C430 610 400 606 384 590C350 612 250 612 216 590C200 606 170 610 148 580C162 520 148 460 164 400C180 330 208 270 216 200Z', h.fill2 || h.dark, 4),
        front: 'M300 114C286 142 252 160 232 188C224 222 230 254 224 296C216 340 236 372 222 420C210 462 232 494 214 536C206 566 184 584 160 588C172 560 152 540 160 502C168 466 150 440 164 402C178 364 176 330 194 290C206 258 200 226 206 190C204 104 252 62 300 62C348 62 398 104 394 190C400 226 394 258 406 290C424 330 422 364 436 402C450 440 432 466 440 502C448 540 428 560 440 588C416 584 394 566 386 536C368 494 390 462 378 420C364 372 384 340 372 296C370 254 376 222 368 188C348 160 314 142 300 114Z',
        deco: strands('M300 116C300 100 300 84 300 66M296 116C262 136 228 160 220 212C218 258 200 300 194 340C188 384 204 410 192 456C184 492 198 520 188 556M304 116C338 136 372 160 380 212C382 258 400 300 406 340C412 384 396 410 408 456C416 492 402 520 412 556', h.dark, 3, .5) + strands('M262 112C236 134 220 172 218 218C216 262 206 296 202 340M338 112C364 134 380 172 382 218C384 262 394 296 398 340M240 106C222 122 210 150 208 184M360 106C378 122 390 150 392 184', h.light, 3.5, .5) + strands('M176 420C170 460 184 490 174 540M424 420C430 460 416 490 426 540M212 440C206 480 220 500 206 530M388 440C394 480 380 500 394 530', h.light, 6, .75)
      };
    },
    swoop(h) { // crew guy
      return {
        back: pth('M216 262C196 196 200 108 250 84C304 58 366 70 390 118C408 160 402 220 386 262Z', h.dark, 3),
        front: 'M222 252C206 200 206 136 234 108C252 72 314 54 354 74C396 88 412 150 396 206C394 226 388 242 380 254C382 222 380 190 366 160C340 172 288 166 262 136C258 164 240 184 234 208C230 226 228 240 222 252Z',
        deco: strands('M262 136C276 112 304 96 340 96M366 160C370 134 360 112 340 96M234 208C222 176 230 142 246 120', h.dark, 3, .6) + strands('M272 144C292 156 324 158 350 150M290 118C312 108 336 108 352 118M246 158C240 172 234 186 232 200', h.light, 6, .8)
      };
    },
    curly(h) { // MIT man
      const b = [[232, 190, 26], [222, 152, 28], [240, 112, 30], [276, 88, 32], [318, 84, 33], [354, 104, 31], [378, 142, 29], [372, 186, 26], [262, 140, 25], [300, 128, 27], [338, 138, 25]];
      return {
        back: pth('M218 240C198 180 206 104 252 84C300 60 364 72 386 120C404 160 396 206 382 240Z', h.dark, 3),
        frontRaw: b.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${h.base}" ${st(3)}/>`).join('') + b.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2] - 1}" fill="${h.base}"/><path d="M${p[0] - p[2] * .5} ${p[1] + 3}a${p[2] * .5} ${p[2] * .5} 0 1 1 ${p[2] * .7} ${p[2] * .4}" fill="none" stroke="${h.dark}" stroke-width="3" opacity=".6"/><path d="M${p[0] - p[2] * .4} ${p[1] - p[2] * .55}q8 -6 16 -2" fill="none" stroke="${h.light}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join(''),
        front: 'M224 200C216 150 230 100 300 90C370 100 384 150 376 200C360 170 340 160 300 156C260 160 240 170 224 200Z'
      };
    },
    curtain(h) { // matcha guy: middle part
      return {
        back: pth('M214 270C194 196 200 108 250 84C304 60 364 70 388 118C408 160 402 226 388 270Z', h.dark, 3),
        front: 'M300 118C290 148 262 164 246 192C240 220 234 246 214 268C196 200 198 118 236 92C262 66 338 66 364 92C402 118 404 200 386 268C366 246 360 220 354 192C338 164 310 148 300 118Z',
        deco: strands('M298 118C262 132 232 160 224 226M302 118C338 132 368 160 376 226M300 116V84', h.dark, 3, .6) + strands('M270 104C244 120 226 148 220 190M330 104C356 120 374 148 380 190', h.light, 5, .6)
      };
    },
    slick(h) { // a cappella guy
      return {
        back: pth('M220 232C204 180 208 110 252 88C300 66 360 74 382 118C396 152 390 200 380 232Z', h.dark, 3),
        front: 'M226 212C214 170 216 130 238 112C244 78 290 52 332 60C378 62 398 104 388 150C388 176 382 196 374 212C372 186 368 166 354 150C326 154 280 152 250 138C240 154 234 184 226 212Z',
        deco: strands('M250 138C258 108 292 84 336 82M274 146C286 118 316 100 356 104M312 150C324 130 346 120 372 126', h.dark, 3, .6) + strands('M262 124C276 100 306 86 340 90', h.light, 7, .7)
      };
    },
    bob(h) {
      return {
        back: pth('M208 330C184 250 188 108 250 78C304 52 366 64 394 112C416 170 414 260 392 330C360 346 240 346 208 330Z', h.dark, 3),
        front: 'M226 318C204 330 196 300 200 262C192 180 200 66 302 64C404 66 408 180 400 262C404 300 396 330 374 318C376 270 378 222 366 184C340 194 324 176 316 156C300 186 262 196 238 182C224 222 224 270 226 318Z',
        deco: strands('M316 156C312 126 304 100 296 84M238 182C234 150 244 118 264 98M366 184C366 150 356 118 340 100', h.dark, 3, .6) + `<path d="M222 146C236 118 262 102 296 98L296 114C268 118 246 132 234 156ZM336 102C362 114 376 134 380 154L368 160C360 140 350 126 334 118Z" fill="${h.shine || h.light}" opacity=".6"/>`
      };
    },
    pony(h) {
      return {
        back: pth('M380 120C440 100 476 160 466 250C462 330 486 390 452 452C426 420 428 370 416 320C404 270 420 200 372 170Z', h.base, 3) + strands('M400 140C440 180 440 260 442 330M430 150C456 220 450 320 458 400', h.dark, 3, .5) + pth('M214 260C196 190 200 108 250 82C304 56 366 70 390 118C408 160 402 214 386 260Z', h.dark, 3),
        front: 'M226 262C206 212 204 66 302 64C398 66 396 212 374 262C376 226 374 198 362 172C346 184 330 172 326 154C306 180 262 186 240 170C230 198 226 226 226 262Z',
        deco: strands('M326 154C322 124 314 102 304 86M240 170C238 140 250 114 268 98M362 172C364 142 356 116 342 100', h.dark, 3, .6) + `<path d="M228 142C242 116 264 102 294 98L294 112C270 118 250 130 240 150Z" fill="${h.shine || h.light}" opacity=".6"/>`
      };
    },
    twin(h) {
      const t = 'M222 130C160 120 120 180 138 270C146 340 120 400 150 470C186 430 176 360 184 300C190 240 188 190 236 170Z';
      return {
        back: pth(t, h.base, 3) + `<g transform="translate(600 0) scale(-1 1)">${pth(t, h.base, 3)}</g>` + pth('M214 250C196 190 200 108 250 82C304 56 366 70 390 118C408 160 402 214 386 250Z', h.dark, 3) + `<circle cx="222" cy="140" r="13" fill="#ff6f9f" ${st(3)}/><circle cx="378" cy="140" r="13" fill="#ff6f9f" ${st(3)}/>`,
        front: 'M228 250C208 206 206 66 300 64C394 66 392 206 372 250C374 218 370 194 360 176C344 188 330 178 322 164L310 184L296 162L282 186L270 164C262 180 250 184 240 176C230 194 226 218 228 250Z',
        deco: strands('M270 164C266 134 274 106 288 90M322 164C324 134 318 106 308 90', h.dark, 3, .6) + `<path d="M228 142C246 114 274 102 304 100C334 102 358 116 372 142L362 150C348 128 326 116 302 116C276 116 254 128 240 150Z" fill="${h.shine || h.light}" opacity=".55"/>`
      };
    },
    bun(h) {
      return {
        back: `<circle cx="300" cy="62" r="40" fill="${h.base}" ${st(3)}/>` + pth('M218 240C200 186 204 110 250 86C304 62 362 74 384 118C400 158 394 204 382 240Z', h.dark, 3),
        front: 'M228 226C210 170 220 72 300 70C380 72 390 170 372 226C372 190 362 160 340 140C318 128 282 128 260 140C238 160 228 190 228 226Z',
        deco: strands('M262 140C262 116 276 96 296 86M338 140C338 116 324 96 304 86M282 132C284 112 290 98 300 88', h.dark, 3, .6) + strands('M276 48C290 36 314 38 326 52', h.light, 5, .7)
      };
    }
  };

  /* ---------- hats and accessories ---------- */
  const HATS = {
    santa: `<path d="M226 150C232 84 300 34 372 58C418 74 428 120 424 158C404 132 384 124 370 126C376 140 378 150 376 160C330 128 270 128 226 150Z" fill="#d9282f" ${st(3)}/><path d="M250 92C290 66 340 62 380 84" stroke="#f26a63" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/><path d="M210 168C204 140 226 128 250 128C284 112 330 114 356 130C384 130 396 152 388 172C372 188 350 170 336 176C318 160 284 160 266 174C246 168 222 190 210 168Z" fill="#fff" ${st(3)}/><circle cx="426" cy="172" r="21" fill="#fff" ${st(3)}/>`,
    sweatband: `<path d="M222 176C218 156 220 146 224 140C268 118 332 118 376 140C380 146 382 156 378 176C334 154 266 154 222 176Z" fill="#fff" ${st(3)}/><path d="M222 160C266 138 334 138 378 160" stroke="#c43a3a" stroke-width="6" fill="none"/>`,
    beanie: `<path d="M216 176C206 100 246 56 300 56C354 56 394 100 384 176Z" fill="#6b7d4b" ${st(3)}/><path d="M212 178C210 156 214 148 220 146C264 126 336 126 380 146C386 148 390 156 388 178C340 156 260 156 212 178Z" fill="#7f925b" ${st(3)}/>`,
    crown: `<path d="M236 112L226 40L262 78L300 24L338 78L374 40L364 112C326 98 274 98 236 112Z" fill="#ffd24d" ${st(3)}/><circle cx="300" cy="80" r="8" fill="#ff4f7d" ${st(2)}/><circle cx="262" cy="92" r="5" fill="#59c8f2"/><circle cx="338" cy="92" r="5" fill="#59c8f2"/>`,
    veil: `<path d="M220 150C150 260 140 460 120 640C190 600 210 420 224 250ZM380 150C450 260 460 460 480 640C410 600 390 420 376 250Z" fill="#fff" opacity=".6"/><path d="M226 134C260 96 340 96 374 134C340 116 260 116 226 134Z" fill="#fff" ${st(3)}/>${[238, 262, 286, 312, 338, 362].map((x, i) => `<circle cx="${x}" cy="${[128, 114, 108, 108, 114, 128][i]}" r="11" fill="${i % 2 ? '#ffd5e2' : '#fff'}" ${st(2.500)}/>`).join('')}`,
    helmet: `<circle cx="300" cy="210" r="168" fill="rgba(190,226,255,.22)" stroke="#eef3f8" stroke-width="14"/><circle cx="300" cy="210" r="176" fill="none" ${st(3)}/><path d="M196 130C222 90 262 72 304 70" stroke="#fff" stroke-width="14" stroke-linecap="round" fill="none" opacity=".8"/>`
  };

  /* ---------- outfits ---------- */
  const MT = 'M258 372C240 394 214 404 194 414C166 428 160 460 164 500L180 660C184 740 178 820 174 1010L426 1010C422 820 416 740 420 660L436 500C440 460 434 428 406 414C386 404 360 394 342 372Z';
  const FT = 'M266 366C252 388 232 398 216 408C194 420 188 446 194 486L212 600C218 660 204 740 196 1010L404 1010C396 740 382 660 388 600L406 486C412 446 406 420 384 408C368 398 348 388 334 366Z';
  const FTS = 'M266 366C252 388 232 398 216 408C194 420 188 446 196 486L220 590C226 640 206 700 194 760C186 840 184 920 182 1010L418 1010C416 920 414 840 406 760C394 700 374 640 380 590L404 486C412 446 406 420 384 408C368 398 348 388 334 366Z';
  const tors = (c, f) => c.sex === 'f' ? (f ? FTS : FT) : MT;
  const sideShade = (d, id) => `<path d="${d}" fill="url(#${id}b)"/>`;
  const folds = (col) => strands('M214 610C240 628 262 632 284 628M388 580C366 600 346 606 330 604M210 700C232 716 250 720 268 716M392 690C370 706 352 710 336 706', col, 3, .5);
  const hoodStrings = (a, b) => pth('M272 432C268 470 270 500 266 536M328 432C332 470 330 496 336 526', '', 7, LINE) + pth('M272 432C268 470 270 500 266 536M328 432C332 470 330 496 336 526', '', 4.5, a) + (b ? pth('M271 446l-1 10M270 474v10M268 502l-1 10M329 446l1 10M331 474v10M332 500l1 8', '', 4.5, b) : '');
  const hood = (c, dark, f) => pth(f ? 'M252 356C226 380 224 414 246 436C264 452 286 456 300 474C314 456 336 452 354 436C376 414 374 380 348 356C352 392 330 420 300 434C270 420 248 392 252 356Z' : 'M246 360C216 384 214 420 238 444C260 460 284 462 300 482C316 462 340 460 362 444C386 420 384 384 354 360C358 398 334 426 300 442C266 426 242 398 246 360Z', c, 4) + strands(f ? 'M240 396C246 414 262 426 280 434M360 396C354 414 338 426 320 434' : 'M232 400C238 420 256 434 276 442M368 400C362 420 344 434 324 442', dark, 3, .7);
  const hoodBack = (c, f) => pth(f ? 'M236 380C230 340 254 322 300 322C346 322 370 340 364 380Z' : 'M230 388C222 344 250 324 300 324C350 324 378 344 370 388Z', c, 4);
  const pocket = (dark) => pth('M232 760L368 760L392 872L208 872Z', 'none', 3.5, LINE, 'opacity=".55"') + strands('M240 772L360 772', dark, 2.5, .6);
  const slab = `font-family="Rockwell, 'Roboto Slab', 'Bookman Old Style', Georgia, serif" font-weight="900" text-anchor="middle"`;

  const OUT = {
    hoodie(o) {
      return {
        back: c => hoodBack(o.d, c.sex === 'f'), sleeve: { base: o.c, shade: o.d, cuff: o.d },
        body: (c, id) => pth(tors(c), o.c, 3.6) + sideShade(tors(c), id) + folds(o.d) + pocket(o.d) + (o.text ? `<text x="300" y="${o.ty || 590}" ${slab} font-size="${o.fs || 72}" fill="${o.tc || '#fff'}" ${o.tl ? `textLength="${o.tl}" lengthAdjust="spacingAndGlyphs"` : ''}>${o.text}</text>` : '') + (o.sub ? `<text x="300" y="${(o.ty || 590) + (o.sy || 62)}" ${slab} font-size="${o.sfs || 62}" fill="${o.tc || '#fff'}">${o.sub}</text>` : '') + (o.crest || ''),
        collar: c => hood(o.c, o.d, c.sex === 'f') + hoodStrings(o.s || '#fff', o.s2)
      };
    },
    blazer(o) {
      return {
        sleeve: { base: o.c, shade: o.d, cuff: o.d },
        body: (c, id) => pth(tors(c, 1), o.i || '#fbfaf8', 3.6) + (o.i ? '' : strands('M262 560C280 574 320 574 338 560M270 640C290 650 310 650 330 640', '#cfc8c4', 3, .8)) + pth(c.sex === 'f' ? 'M266 366C252 388 232 398 216 408C194 420 188 446 196 486L220 590C226 640 206 700 194 760C186 840 184 920 182 1010L276 1010C286 860 274 700 262 600C250 520 252 440 266 366Z' : 'M258 372C240 394 214 404 194 414C166 428 160 460 164 500L180 660C184 740 178 820 174 1010L280 1010C288 860 286 760 284 660C262 560 252 460 258 372Z', o.c, 3.6) + pth(c.sex === 'f' ? 'M334 366C348 388 368 398 384 408C406 420 412 446 404 486L380 590C374 640 394 700 406 760C414 840 416 920 418 1010L324 1010C314 860 326 700 338 600C350 520 348 440 334 366Z' : 'M342 372C360 394 386 404 406 414C434 428 440 460 436 500L420 660C416 740 422 820 426 1010L320 1010C312 860 314 760 316 660C338 560 348 460 342 372Z', o.c, 3.6) + sideShade(tors(c, 1), id) + pth('M262 380C240 420 238 470 246 500L232 508L262 620C254 540 254 460 266 390ZM338 380C360 420 362 470 354 500L368 508L338 620C346 540 346 460 334 390Z', o.l || o.d, 3.500) + (o.x || ''),
        collar: () => o.neck || ''
      };
    },
    shirt(o) { // button-up, polo
      return {
        sleeve: { base: o.c, shade: o.d, cuff: o.c, pat: o.dots ? 'dots' : 0 },
        body: (c, id) => pth(tors(c), o.c, 3.6) + (o.dots ? `<path d="${tors(c)}" fill="url(#${id}d)"/>` : '') + sideShade(tors(c), id) + folds(o.d) + (o.polo ? pth('M300 430V540', '', 3, o.d) : pth('M306 440L304 880', '', 3, o.d)) + (o.polo ? [470, 510] : [500, 570, 640, 710, 780]).map(y => `<circle cx="301" cy="${y}" r="5" fill="#fff" ${st(1.800)}/>`).join('') + pth('M180 884C240 898 360 898 420 884L424 1010H176Z', o.p || '#2e2f38', 4) + (o.belt ? pth('M180 884C240 898 360 898 420 884L421 908C360 922 240 922 179 908Z', '#1a1a20', 3) + `<rect x="284" y="892" width="32" height="24" rx="4" fill="none" stroke="#c9ccd4" stroke-width="4"/>` : '') + (o.x || ''),
        collar: c => pth('M264 376L300 440L336 376L330 366L300 396L270 366Z', c.skin.shade) + pth('M260 362L250 398L276 444L302 430L268 380ZM340 362L350 398L324 444L300 430L332 380Z', o.cc || o.c, 4)
      };
    },
    turtle(o) {
      return { sleeve: { base: o.c, shade: o.d, cuff: o.c }, body: (c, id) => pth(tors(c, 1), o.c, 3.6) + sideShade(tors(c, 1), id) + folds(o.d) + (o.x || ''), collar: () => pth('M262 338C258 360 256 378 254 394C280 412 320 412 346 394C344 378 342 360 338 338C320 350 280 350 262 338Z', o.c, 4) + strands('M264 356C284 366 316 366 336 356', o.d, 3, .8) };
    },
    vest(o) { // puffer or fleece vest over a shirt
      return {
        sleeve: { base: o.sc || '#fff', shade: o.sd || '#cfd6e4', cuff: o.sc || '#fff' },
        body: (c, id) => pth(tors(c), o.c, 3.6) + sideShade(tors(c), id) + (o.quilt ? [480, 560, 640, 720, 800, 880].map(y => pth(c.sex === 'f' ? `M${y < 560 ? 200 : 210} ${y}C240 ${y + 12} 360 ${y + 12} ${y < 560 ? 400 : 390} ${y}` : `M176 ${y}C230 ${y + 16} 370 ${y + 16} 424 ${y}`, '', 3.5, o.d)).join('') : '') + pth('M300 440V1010', '', 5, o.d) + (o.x || ''),
        collar: c => pth('M264 376L300 430L336 376L330 366L300 390L270 366Z', c.skin.shade) + pth('M262 360L248 396L282 432L300 416L270 376ZM338 360L352 396L318 432L300 416L330 376Z', o.sc || '#fff', 3.500)
      };
    },
    dress(o) {
      return {
        sleeve: { base: o.c, shade: o.d, cuff: o.d },
        body: (c, id) => pth(FTS, o.c, 3.6) + sideShade(FTS, id) + strands('M236 640C260 700 246 860 236 1000M364 640C340 700 354 860 364 1000M300 660C304 760 298 880 300 1000', o.d, 4, .6) + pth('M218 588C250 606 350 606 382 588L386 616C350 634 250 634 222 616Z', o.b || o.d, 3.500) + (o.x || ''),
        collar: c => pth('M262 372C254 420 280 452 300 456C320 452 346 420 338 372Z', c.skin.base) + pth('M262 372C254 420 280 452 300 456C320 452 346 420 338 372', '', 4)
      };
    },
    jumpsuit(o) {
      return { sleeve: { base: o.c, shade: o.d, cuff: o.d }, body: (c, id) => pth(tors(c), o.c, 3.6) + sideShade(tors(c), id) + folds(o.d) + pth('M300 440V880', '', 4, o.d) + (o.x || ''), collar: c => pth('M262 370L300 430L338 370Z', c.skin.shade) + pth('M260 362L246 396L280 438L300 424L268 378ZM340 362L354 396L320 438L300 424L332 378Z', o.c, 4) };
    }
  };
  const bow = (col) => pth('M300 428L262 410L262 450ZM300 428L338 410L338 450Z', col, 3) + `<circle cx="300" cy="429" r="8" fill="${col}" ${st(2.500)}/>`;
  const tie = (col) => pth('M290 420H310L306 440L318 600L300 624L282 600L294 440Z', col, 3);
  const tux = (x) => OUT.blazer({ c: '#1b1c26', d: '#0f1017', l: '#2c2e3c', i: '#fbfaf8', neck: pth('M264 366L252 398L280 430L300 414L270 378ZM336 366L348 398L320 430L300 414L330 378Z', '#fff', 3) + bow('#14151d') + (x || '') });
  const NECKLACE = pth('M264 380C270 430 290 448 300 452C310 448 330 430 336 380', '', 2.6, '#d9a437') + pth('M260 384C268 416 288 428 300 430C312 428 332 416 340 384', '', 2, '#e8bf62') + pth('M300 452V472M294 459H306', '', 3.4, '#d9a437');

  /* ---------- new hair for this game ---------- */
  Object.assign(HAIR, {
    mop(h) { // Chris: big, wavy, slightly out of control
      return {
        back: pth('M210 250C186 200 184 100 244 66C302 40 366 52 396 106C420 160 412 220 390 250Z', h.dark, 3),
        front: 'M222 238C204 216 194 200 199 184C185 176 182 158 193 146C180 132 187 107 206 103C203 80 226 60 247 65C255 44 285 36 301 49C321 34 351 41 359 60C382 57 402 78 397 99C416 109 419 135 405 149C416 163 409 183 396 189C399 206 391 226 379 238C383 216 380 200 372 185C366 199 352 206 338 200C346 192 348 183 346 174C334 197 309 208 289 198C299 191 304 182 304 171C290 193 265 204 245 194C255 187 260 178 260 169C243 183 230 206 222 238Z',
        deco: strands('M247 65C234 84 239 105 256 113C243 128 245 150 260 169M301 49C287 70 291 93 310 103C297 121 296 149 304 171M359 60C345 79 349 101 365 111C351 127 343 151 346 174M206 103C216 115 214 133 203 143M397 99C386 111 388 131 399 143M334 72C324 89 327 106 340 116M276 78C266 95 270 110 283 119M199 184C209 180 217 170 219 158M396 189C388 184 381 174 380 160', h.dark, 3.2, .7) + strands('M222 124C222 104 234 90 250 86M268 146C263 130 269 117 281 111M316 143C312 127 319 114 332 109M372 96C385 103 390 116 387 130M306 72C314 62 328 58 340 61M228 172C226 158 230 146 238 138', h.light, 6, .62)
      };
    },
    chop(h) { // Justin
      return {
        back: pth('M218 232C202 180 206 108 252 84C302 60 362 72 384 116C398 152 394 204 382 232Z', h.dark, 3),
        front: 'M224 214C212 168 214 110 250 86C288 60 348 64 372 96C394 124 392 178 376 214C376 198 373 186 367 174L354 190L341 164L324 196L306 162L288 192L272 164L255 190L243 170C234 184 228 198 224 214Z',
        deco: strands('M306 162C300 136 304 112 320 96M341 164C338 140 344 118 358 106M272 164C264 138 268 114 284 98M243 170C236 148 240 126 252 112', h.dark, 3, .7) + strands('M232 140C236 116 252 98 274 90M296 118C304 102 320 92 340 92', h.light, 7, .55)
      };
    },
    fringe(h) { // Graydon
      return {
        back: pth('M214 244C196 188 200 104 250 78C304 52 368 66 392 114C408 160 402 216 386 244Z', h.dark, 3),
        front: 'M220 232C204 180 206 106 250 80C292 54 356 60 382 98C402 134 396 196 380 232C380 208 376 192 369 178C362 190 353 188 348 174L340 200L325 172L314 204L298 170L284 202L270 172L258 198L246 176C234 192 225 210 220 232Z',
        deco: strands('M298 170C292 140 298 108 316 88M325 172C320 142 328 112 346 94M270 172C262 142 268 110 286 90M246 176C238 150 242 122 258 102M348 174C348 148 354 126 368 114M369 178C376 158 378 140 374 122', h.dark, 3, .65) + strands('M228 150C230 122 246 98 270 86M336 82C354 88 368 100 374 116', h.light, 7, .5)
      };
    },
    tied(h) { // Vicky: centre part, tied back, loose strands
      const L = 'M228 186C212 224 222 262 206 306M222 200C202 240 212 280 224 316M372 186C388 224 380 264 396 308M380 202C398 240 386 282 374 318';
      return {
        back: `<ellipse cx="300" cy="330" rx="58" ry="40" fill="${h.dark}" ${st(3)}/>` + pth('M216 262C190 190 198 104 248 78C304 50 368 68 392 116C410 162 404 224 384 262Z', h.dark, 3),
        front: 'M301 132C280 132 250 150 236 186C230 198 226 212 224 230C204 180 206 100 250 76C276 60 326 60 352 76C394 100 396 180 376 230C374 212 370 198 364 186C350 150 322 132 301 132Z',
        deco: strands('M301 132C299 110 300 90 302 66M294 132C264 128 238 146 226 184M308 132C336 128 362 146 374 184M284 78C254 88 230 118 220 160M320 78C348 88 372 118 382 160', h.dark, 2.8, .65) + strands('M270 88C250 98 236 116 228 140M334 88C354 98 366 116 374 140', h.light, 7, .55) + strands(L, LINE, 5.4, 1) + strands(L, h.base, 3.2, 1)
      };
    },
    tufts(h) { // Gary: a brave hairline
      return {
        back: pth('M210 244C192 214 194 168 216 150C240 120 360 120 384 150C406 168 408 214 390 244Z', h.dark, 3),
        front: 'M222 230C196 218 192 176 214 156C222 150 230 152 234 160C230 180 226 204 222 230Z',
        deco: pth('M378 230C404 218 408 176 386 156C378 150 370 152 366 160C370 180 374 204 378 230Z', h.base, 3) + pth('M246 126C262 96 320 88 352 112C330 106 306 110 290 122C276 116 260 118 246 126Z', h.base, 3) + strands('M260 116C284 100 312 98 334 106', h.light, 4, .8)
      };
    }
  });

  /* ---------- hats, coats and costumes for this game ---------- */
  Object.assign(HATS, {
    headband: `<path d="M216 200C206 170 210 144 220 134C268 106 332 106 380 134C390 144 394 170 384 200C340 170 260 170 216 200Z" fill="#1c2420" ${st(3)}/><path d="M222 178L238 152L254 170L270 142L286 164L300 136L314 164L330 142L346 170L362 152L378 178" fill="none" stroke="#8a9a72" stroke-width="6" stroke-linejoin="round"/><path d="M234 142L246 134M282 126H300M340 132L356 140" stroke="#56654a" stroke-width="6" stroke-linecap="round"/>`,
    hood: `<path fill-rule="evenodd" d="M300 34C204 34 168 118 174 232C178 316 196 366 230 400L370 400C404 366 422 316 426 232C432 118 396 34 300 34ZM300 98C250 98 226 142 226 210C226 272 248 316 300 332C352 316 374 272 374 210C374 142 350 98 300 98Z" fill="#3b2359" ${st(4)}/><path d="M226 214C222 140 252 94 300 94C348 94 378 140 374 214" fill="none" stroke="#1d0f30" stroke-width="12" opacity=".55"/><path d="M212 120C226 84 256 62 290 58" stroke="#7a55a8" stroke-width="8" stroke-linecap="round" fill="none" opacity=".7"/>`,
    goggles: `<path d="M214 226C240 214 360 214 386 226" fill="none" ${st(12, '#23262e')}/><path d="M236 200H290Q300 208 310 200H364Q374 206 370 238Q364 258 338 258Q312 258 302 240H298Q288 258 262 258Q236 258 230 238Q226 206 236 200Z" fill="#bfeaff" opacity=".5" ${st(5, '#e9762c')}/><path d="M246 244L262 210M322 244L338 210" stroke="#fff" stroke-width="4" opacity=".8"/>`,
    halo: `<ellipse cx="300" cy="34" rx="76" ry="17" fill="none" stroke="#ffe27a" stroke-width="11"/><ellipse cx="300" cy="34" rx="76" ry="17" fill="none" stroke="#fff8d8" stroke-width="4"/>`,
    straw: `<path d="M150 150C200 112 400 112 450 150C470 176 390 186 300 186C210 186 130 176 150 150Z" fill="#ecd08a" ${st(3.5)}/><path d="M222 146C222 84 250 52 300 52C350 52 378 84 378 146C340 160 260 160 222 146Z" fill="#f4dfa4" ${st(3.5)}/><path d="M222 146C260 160 340 160 378 146L377 124C340 138 260 138 223 124Z" fill="#24355f"/>`
  });
  const crew = (c, a, b) => pth('M263 366L262 378C264 402 284 418 300 418C316 418 336 402 338 378L337 366Z', c.skin.base) + strands('M280 398Q300 408 320 398', c.skin.deep, 2, .3) + pth('M258 364C258 400 284 418 300 418C316 418 342 400 342 364L352 380C350 418 322 436 300 436C278 436 250 418 248 380Z', a, 3) + strands('M256 392C264 416 284 428 300 428C316 428 336 416 344 392', b, 2.5, .8);
  const LAP_M = 'M262 378C240 418 232 474 244 520L228 530L268 640C258 560 256 470 268 390ZM338 378C360 418 368 474 356 520L372 530L332 640C342 560 344 470 332 390Z';
  const tag = (t) => `<g transform="translate(362 566) rotate(-3)"><rect x="-35" y="-20" width="70" height="42" rx="4" fill="#fff" ${st(2)}/><path d="M-34 -19H34V-8H-34Z" fill="#2b56b8"/><path d="M-34 15H34V21H-34Z" fill="#2b56b8"/><text y="11" text-anchor="middle" font-family="'Marker Felt','Comic Sans MS',cursive" font-size="${t.length > 7 ? 13 : t.length > 5 ? 16 : 19}" font-weight="700" fill="#1c1c24">${t}</text></g>`;
  const PENS = `<path d="M206 560H262V640Q234 652 206 640Z" fill="#f2f5fa" ${st(2.5, '#9aa7bd')}/><path d="M218 566V528" stroke="#2b56b8" stroke-width="7" stroke-linecap="round"/><path d="M232 566V534" stroke="#d3364a" stroke-width="7" stroke-linecap="round"/><path d="M206 562H262" stroke="#9aa7bd" stroke-width="3"/>`;
  const GLOVE = { base: '#8465e0', shade: '#6547bf', deep: '#3f2b86', blush: '#8465e0' };
  Object.assign(OUT, {
    coat(o) { // the lab coat. o.i shirt colour, o.d shirt shade, o.n name tag, o.x extra shirt art
      const L = c => c.sex === 'f' ? 'M266 366C252 388 232 398 216 408C194 420 188 446 194 486L206 600C206 700 190 860 184 1010L286 1010C290 860 282 740 268 640C250 540 250 450 266 366Z' : 'M258 372C240 394 214 404 194 414C166 428 160 460 164 500L172 660C172 740 166 860 160 1010L284 1010C290 860 286 760 276 650C254 560 250 460 258 372Z';
      const R = c => c.sex === 'f' ? 'M334 366C348 388 368 398 384 408C406 420 412 446 406 486L394 600C394 700 410 860 416 1010L314 1010C310 860 318 740 332 640C350 540 350 450 334 366Z' : 'M342 372C360 394 386 404 406 414C434 428 440 460 436 500L428 660C428 740 434 860 440 1010L316 1010C310 860 314 760 324 650C346 560 350 460 342 372Z';
      return {
        glove: o.g === undefined ? 1 : o.g, sleeve: { base: '#f7f9fd', shade: '#c3cddf', cuff: '#e6ebf4' },
        body: (c, id) => pth(tors(c, 1), o.i, 3.6) + (o.dots ? `<path d="${tors(c, 1)}" fill="url(#${id}d)"/>` : '') + folds(o.d) + (o.x || '') + pth(L(c), '#f9fbfe', 3.6) + pth(R(c), '#f9fbfe', 3.6) + sideShade(tors(c, 1), id) + strands('M220 700C236 760 232 860 226 960M382 700C366 760 370 860 376 960M250 720C258 800 256 900 250 980', '#b9c5d9', 3.5, .7) + pth(LAP_M, '#fff', 3.4) + strands('M262 400C250 440 250 480 256 512M338 400C350 440 350 480 344 512', '#c3cddf', 3, .8) + PENS + tag(o.n) + [690, 780, 870].map(y => `<circle cx="336" cy="${y}" r="6.5" fill="#e6ebf4" ${st(2, '#8d9ab2')}/>`).join('') + (o.stain || ''),
        collar: c => (o.k === 'collar' ? pth('M264 376L300 436L336 376L330 366L300 394L270 366Z', c.skin.shade) + pth('M260 364L252 398L280 440L302 426L268 380ZM340 364L348 398L320 440L298 426L332 380Z', o.i, 3.4)
          : o.k === 'turtle' ? pth('M262 340C258 362 256 380 254 396C280 412 320 412 346 396C344 380 342 362 338 340C320 352 280 352 262 340Z', o.i, 3.6)
          : crew(c, o.i, o.d))
      };
    },
    flannel(o) { // open plaid shirt over a navy crewneck
      const plaid = [470, 560, 650, 740, 830, 920].map(y => `<path d="M150 ${y}H284M316 ${y}H450" stroke="${o.p1}" stroke-width="20" opacity=".55"/><path d="M150 ${y + 34}H284M316 ${y + 34}H450" stroke="${o.p2}" stroke-width="7" opacity=".7"/>`).join('') + [196, 250, 350, 404].map(x => `<path d="M${x} 400V1010" stroke="${o.p1}" stroke-width="18" opacity=".5"/><path d="M${x + 24} 400V1010" stroke="${o.p2}" stroke-width="6" opacity=".7"/>`).join('');
      const L = 'M258 372C240 394 214 404 194 414C166 428 160 460 164 500L180 660C184 740 178 820 170 1010L262 1010C268 860 262 760 256 650C246 560 246 460 258 372Z', R = 'M342 372C360 394 386 404 406 414C434 428 440 460 436 500L420 660C416 740 422 820 430 1010L338 1010C332 860 338 760 344 650C354 560 354 460 342 372Z';
      return {
        sleeve: { base: o.c, shade: o.d, cuff: o.p1, pat: 'plaid' },
        body: (c, id) => pth(tors(c), o.i, 3.6) + folds(o.id) + pth('M236 806H364V836H236Z', o.id, 0, '', 'opacity=".5"') + pth('M184 842H416L424 1010H176Z', '#8d8a84', 3.6) + `<clipPath id="${id}pl"><path d="${L}${R}"/></clipPath>` + pth(L, o.c, 3.6) + pth(R, o.c, 3.6) + `<g clip-path="url(#${id}pl)">${plaid}</g>` + pth(L, 'none', 3.6) + pth(R, 'none', 3.6) + sideShade(tors(c), id),
        collar: c => crew(c, o.i, o.id) + pth('M288 440H312L300 462Z', o.id, 0) + pth('M256 362C238 380 226 402 224 424L252 440C252 414 256 392 264 378ZM344 362C362 380 374 402 376 424L348 440C348 414 344 392 336 378Z', o.c, 3.4)
      };
    },
    barn() { // Colin's navy barn jacket, cord collar, sherpa lining, black puffer
      return {
        sleeve: { base: '#24355c', shade: '#162241', cuff: '#1b2949' },
        body: (c, id) => pth(tors(c), '#1d2029', 3.6) + [470, 540, 610, 680, 750, 820].map(y => strands(`M250 ${y}C280 ${y + 10} 320 ${y + 10} 350 ${y}`, '#3b404f', 4, .9)).join('') + pth('M300 440V880', '', 5, '#0e1016') + pth('M184 880H416L424 1010H176Z', '#3f618f', 3.6) + pth('M258 380C236 398 214 404 194 414C166 428 160 460 164 500L180 660C184 740 178 820 174 1010L240 1010C250 800 240 600 258 380Z', '#24355c', 3.6) + pth('M342 380C364 398 386 404 406 414C434 428 440 460 436 500L420 660C416 740 422 820 426 1010L360 1010C350 800 360 600 342 380Z', '#24355c', 3.6) + pth('M250 384C226 470 238 700 234 1010L258 1010C264 800 250 600 268 400Z', '#f3ead2', 3.4) + pth('M350 384C374 470 362 700 366 1010L342 1010C336 800 350 600 332 400Z', '#f3ead2', 3.4) + [450, 520, 590, 660, 730, 800, 870, 940].map(y => strands(`M242 ${y}q6 -8 12 0M346 ${y + 8}q6 -8 12 0`, '#cfc2a0', 3, .9)).join('') + pth('M176 640H228V730Q202 742 178 730Z', '#1d2c50', 3) + pth('M424 640H372V730Q398 742 422 730Z', '#1d2c50', 3) + sideShade(tors(c), id),
        collar: () => pth('M262 372L300 432L338 372L330 364L300 398L270 364Z', '#1d2029', 3) + pth('M256 352C232 366 214 392 212 424L252 450C250 414 256 390 268 374ZM344 352C368 366 386 392 388 424L348 450C350 414 344 390 332 374Z', '#8a6038', 3.6) + strands('M236 384L230 428M246 376L242 438M364 384L370 428M354 376L358 438', '#6a4726', 3, .8)
      };
    },
    seer() { // seersucker. Charleston regulation dress
      const o = OUT.blazer({ c: '#dfeaf8', d: '#a9c3e4', l: '#eef4fc', i: '#fffdf8', neck: pth('M264 366L252 398L280 430L300 414L270 378ZM336 366L348 398L320 430L300 414L330 378Z', '#fff', 3) + bow('#e8667f') + `<g transform="translate(236 520)"><circle r="15" fill="#fff" ${st(2.5)}/><circle r="6" fill="#ffd24d"/></g>` });
      const b = o.body; o.body = (c, id) => b(c, id) + [180, 196, 212, 228, 244, 356, 372, 388, 404, 420].map(x => `<path d="M${x} 440V1010" stroke="#8fb4e0" stroke-width="5" opacity=".55"/>`).join(''); return o;
    },
    denim(o) { // Justin's festival look
      return {
        sleeve: { base: '#36588f', shade: '#223c68', cuff: '#4a70ad' },
        body: (c, id) => pth(tors(c), '#f3f1ea', 3.6) + `<g opacity=".95"><path d="M254 520q46 -30 92 0v24q-46 -30 -92 0z" fill="#e8c53f"/><path d="M250 552q50 -26 100 0v14q-50 -26 -100 0z" fill="#f08fb4"/><path d="M250 580C270 560 330 620 350 580V760C330 720 280 790 250 750Z" fill="#7cc9a4"/><path d="M258 640c20 -24 40 20 60 -6s30 10 32 4v70c-20 20 -60 -20 -92 6z" fill="#f3a9c6"/><path d="M276 610l10 14l16 2l-12 12l4 16l-18 -8" fill="#3f6fc0"/><text x="300" y="506" text-anchor="middle" font-family="'Marker Felt',cursive" font-size="30" font-weight="700" fill="#3a4d8a">PHILLY</text></g>` + pth('M184 880H416L424 1010H176Z', '#23262e', 3.6) + pth('M258 372C240 394 214 404 194 414C166 428 160 460 164 500L180 660C184 740 180 820 176 900L250 900C256 760 246 560 258 372Z', '#36588f', 3.6) + pth('M342 372C360 394 386 404 406 414C434 428 440 460 436 500L420 660C416 740 420 820 424 900L350 900C344 760 354 560 342 372Z', '#36588f', 3.6) + strands('M186 520H246M188 520V580H244M354 520H414M356 580H412V520M178 870H250M350 870H422M240 400C236 560 244 720 240 890M360 400C364 560 356 720 360 890', '#8fb0dd', 3, .8) + [470, 560, 650, 740, 830].map(y => `<circle cx="248" cy="${y}" r="5.5" fill="#d8b46a" ${st(1.8)}/>`).join('') + sideShade(tors(c), id),
        collar: c => crew(c, '#8f949e', '#6f747e') + pth('M256 358C236 374 224 398 222 420L254 442C252 414 256 392 266 376ZM344 358C364 374 376 398 378 420L346 442C348 414 344 392 334 376Z', '#4a70ad', 3.4)
      };
    },
    tiedye(o) { const b = OUT.turtle({ c: '#1f2a24', d: '#121915', x: `<g opacity=".85" fill="none" stroke-linecap="round"><path d="M230 520Q300 480 370 540M226 580Q290 640 376 600M232 680Q310 640 372 700M236 780Q300 740 366 800" stroke="#6fae3e" stroke-width="16"/><path d="M240 550Q300 520 360 570M238 640Q310 600 366 650M242 740Q300 710 360 750" stroke="#2f6b3c" stroke-width="12"/></g>` }); b.collar = c => pth('M260 372C264 410 286 424 300 424C314 424 336 410 340 372', c.skin.base) + pth('M256 372C260 414 284 430 300 430C316 430 340 414 344 372', '', 7, '#1f2a24') + PEARLS; return b; },
    robe() { return { sleeve: { base: '#3b2359', shade: '#241338', cuff: '#d8a63c' }, body: (c, id) => pth(tors(c), '#3b2359', 3.6) + strands('M236 480C230 640 224 820 214 1000M364 480C370 640 376 820 386 1000M300 470V1000', '#241338', 6, .8) + pth('M206 700C250 720 350 720 394 700L396 724C350 744 250 744 204 724Z', '#d8a63c', 3) + `<g transform="translate(300 560)"><path d="M0 -44L38 -22V22L0 44L-38 22V-22Z" fill="none" stroke="#d8a63c" stroke-width="8"/><circle r="13" fill="#d8a63c"/></g>` + sideShade(tors(c), id), collar: () => pth('M236 372C250 410 280 430 300 436C320 430 350 410 364 372L376 396C356 436 322 456 300 460C278 456 244 436 224 396Z', '#4c2f72', 3.4) }; },
    suit(o) { return OUT.blazer({ c: o.c, d: o.d, l: o.l, i: o.i || '#fbfaf8', neck: pth('M264 366L252 398L280 430L300 414L270 378ZM336 366L348 398L320 430L300 414L330 378Z', o.i || '#fff', 3) + (o.bow ? bow(o.bow) : tie(o.tie || '#8c1f3a')) + (o.x || '') }); }
  });
  const PEARLS = [-34, -26, -16, -5, 6, 17, 27, 35].map((x, i) => `<circle cx="${300 + x}" cy="${[396, 412, 424, 431, 431, 424, 412, 396][i]}" r="6" fill="#fffaf0" ${st(1.6)}/>`).join('');

  /* Ludo Flexner is drawn from scratch, because no shirt in this file could survive him. k = 0 (scholar) to 6 (geological). */
  function buff(k, o) {
    o = o || {}; const sh = 122 + 25 * k, wa = 86 + 9 * k, n = 34 + 9 * k, m = x => 600 - x, S = o.skin, L = 300 - sh;
    const T = `M${300 - n} 350C${300 - n - 8} 388 ${L + 40} 384 ${L + 4} 420C${L - 14} 470 ${L + 10} 570 ${300 - wa - 12} 650C${300 - wa} 730 ${300 - wa - 4} 860 ${300 - wa - 16} 1010H${m(300 - wa - 16)}C${m(300 - wa - 4)} 860 ${m(300 - wa)} 730 ${m(300 - wa - 12)} 650C${m(L + 10)} 570 ${m(L - 14)} 470 ${m(L + 4)} 420C${m(L + 40)} 384 ${300 + n + 8} 388 ${300 + n} 350Z`;
    const a = sh * .44, tank = `M${300 - a} 392L${300 - a * .8} 470Q300 ${560 + k * 6} ${300 + a * .8} 470L${300 + a} 392L${300 + a * 1.35} 396C${300 + sh * .7} 500 ${300 + wa + 26} 560 ${300 + wa + 11} 650C${300 + wa} 730 ${300 + wa + 4} 860 ${300 + wa + 16} 1010H${300 - wa - 16}C${300 - wa - 4} 860 ${300 - wa} 730 ${300 - wa - 11} 650C${300 - wa - 26} 560 ${300 - sh * .7} 500 ${300 - a * 1.35} 396Z`;
    return {
      sleeve: { base: S.base, shade: S.shade, cuff: 'none' }, rig: { S: 300 - sh + 16, sy: 446, L1: 156 + k * 2, L2: 146, w: [40 + 10 * k, 34 + 9 * k, 25 + 4 * k], hs: 1.2 + .03 * k },
      body: (c, id) => pth(T, S.base, 3.6) + (k > 0 ? strands(`M${300 - sh * .62} 430Q300 ${470 + k * 4} ${300 + sh * .62} 430`, S.deep, 3, .5) : '') + `<clipPath id="${id}tk"><path d="${tank}"/></clipPath>` + pth(tank, o.c || '#b5303f', 3.6) + `<g clip-path="url(#${id}tk)">${Array.from({ length: 9 }, (_, i) => `<rect x="60" y="${400 + i * 76}" width="480" height="34" fill="${o.s || '#f6efe2'}"/>`).join('')}</g>` + pth(tank, 'none', 3.6)
        + (k > 1 ? strands(`M300 ${500 + k * 6}V700M${300 - wa * .6} 590Q300 606 ${300 + wa * .6} 590M${300 - wa * .6} 650Q300 666 ${300 + wa * .6} 650`, '#5b1a24', 4, .4) : '') + (k > 3 ? strands(`M${300 - n - 20} 392q-10 18 -30 20q-14 10 -12 26M${300 + n + 20} 392q10 18 30 20q14 10 12 26`, '#4a86b8', 4, .7) : '') + pth(`M${300 - wa - 6} 740C240 758 360 758 ${300 + wa + 6} 740L${300 + wa + 8} 806C360 822 240 822 ${300 - wa - 8} 806Z`, '#3a2a22', 3.6) + `<rect x="270" y="752" width="60" height="58" rx="6" fill="none" stroke="#d8b46a" stroke-width="8"/>` + (o.x || ''),
      collar: () => ''
    };
  }

  /* ---------- who's who ---------- */
  const bodyM = { S: 184, sy: 452, L1: 156, L2: 148, w: [37, 33, 27], hs: 1.2 };
  const bodyF = { S: 212, sy: 442, L1: 146, L2: 140, w: [30, 28, 23], hs: 1.06 };
  const mk = o => Object.assign({ body: o.sex === 'f' ? bodyF : bodyM, scale: 1, lash: '#2a1a1c' }, o);
  const EYE = { brown: ['#2e1710', '#9a5b34', '#2a130d'], dark: ['#1c0f0d', '#6b3d2b', '#180b0a'], hazel: ['#2f2a18', '#9d9150', '#231d10'], blue: ['#1f3c66', '#7fc0ea', '#182c4c'], green: ['#1c4433', '#7ccf9d', '#153324'], grayblue: ['#2c4053', '#9ab9c9', '#1f2e3d'], violet: ['#3b2260', '#b18be6', '#2a1746'], pink: ['#6b1f45', '#ff9cc6', '#4c1531'], gold: ['#5c3a0c', '#f3c04b', '#43290a'], ghost: ['#2f7fa0', '#b9f2ff', '#22607a'] };
  const ROBE = Object.assign(OUT.robe(), { hat: 'hood' });
  const SOAK = strands('M250 470q-6 40 4 60M330 520q8 40 -2 70M210 760q-4 30 4 50', '#35bff0', 9, .8);

  const CAST = {
    chris: mk({
      name: 'Chris', sex: 'm', color: '#c2417a', skin: SKIN.colin, eye: EYE.brown, brow: ['#3c281f', 7], scale: 1.07, rosy: 1, glasses: '#17181d', glassR: 15, idle: 'pockets',
      hair: { style: 'mop', base: '#5c3d2e', dark: '#38241b', light: '#94694c' },
      outfits: { base: OUT.flannel({ c: '#f4efe4', d: '#cfc6b4', i: '#26324f', id: '#18213a', p1: '#4a6288', p2: '#6d4c48' }), coat: OUT.coat({ i: '#26324f', d: '#18213a', n: 'CHRIS' }), tux: tux(), cardigan: OUT.suit({ c: '#5b7a68', d: '#3f5a4b', l: '#6d8f7b', tie: '#26324f' }), veil: Object.assign(tux(), { hat: 'veil' }) }
    }),
    colin: mk({
      name: 'Colin', sex: 'm', color: '#1f8f7a', skin: SKIN.colin, eye: EYE.grayblue, brow: ['#7a5236', 6.5], scale: 1.05, rosy: 1, idle: 'idle',
      hair: { style: 'quiff', base: '#a87a4f', dark: '#6d4a30', light: '#ecc48e' },
      outfits: { base: OUT.coat({ i: '#2c3f66', d: '#1c2a48', n: 'COLIN' }), mountain: Object.assign(OUT.vest({ c: '#23252c', d: '#101116', quilt: 1, sc: '#6b6d33', sd: '#4a4b20', x: '<rect x="330" y="560" width="46" height="18" rx="3" fill="#4b4fa8" stroke="#53302a" stroke-width="2"/><path d="M334 574l9 -9l8 6l9 -8l12 11z" fill="#f08a4c"/>' }), { hat: 'headband' }), barn: OUT.barn(), seer: OUT.seer(), tux: tux(), cook: Object.assign(OUT.jumpsuit({ c: '#f3c93b', d: '#c49716', x: '<rect x="330" y="540" width="54" height="34" rx="4" fill="#fff" stroke="#53302a" stroke-width="2.5"/><text x="357" y="563" font-size="17" font-weight="800" font-family="sans-serif" text-anchor="middle" fill="#b5303f">CG</text>' }), { hat: 'goggles', glove: 1 }), robe: ROBE, gold: OUT.suit({ c: '#e0ae3a', d: '#b07f1c', l: '#f6d27a', i: '#1d1d26', bow: '#1d1d26' }) }
    }),
    graydon: mk({
      name: 'Graydon', sex: 'm', color: '#5f6f86', skin: SKIN.fair, eye: EYE.hazel, brow: ['#241a1a', 7], scale: 1.07, idle: 'pockets',
      hair: { style: 'fringe', base: '#2c2223', dark: '#171012', light: '#5d4a4c' },
      outfits: { base: OUT.coat({ i: '#d9d7d2', d: '#b2afa9', n: 'GRAYDON' }), home: OUT.turtle({ c: '#1d1e24', d: '#0f1014' }), formal: OUT.suit({ c: '#1b1c22', d: '#0e0f13', l: '#2c2e37', i: '#23252d', tie: '#0e0f13' }), robe: ROBE }
    }),
    justin: mk({
      name: 'Justin', sex: 'm', color: '#3b6fc4', skin: { base: '#f0c79c', shade: '#d39f70', deep: '#9c6644', blush: '#ea7f6b' }, eye: EYE.dark, brow: ['#1c1416', 6], scale: 1.02, idle: 'peace', glasses: '#5b6472', glassR: 9, thin: 1,
      hair: { style: 'chop', base: '#231c20', dark: '#100c0f', light: '#5a4b55' },
      outfits: { base: OUT.coat({ i: '#8fc7a8', d: '#5f9a7b', n: 'JUSTIN' }), home: OUT.denim({}), formal: OUT.suit({ c: '#f4f1ea', d: '#cdc7b8', l: '#fff', i: '#26324f', bow: '#e8667f' }), robe: ROBE }
    }),
    vicky: mk({
      name: 'Vicky', sex: 'f', color: '#3f8f3f', skin: SKIN.alyssa, eye: EYE.brown, brow: ['#2a1c18', 6.5], lip: '#d9606c', scale: .97, idle: 'idle', hoops: 'd12', rimless: 1,
      hair: { style: 'tied', base: '#4a342b', dark: '#2c1d18', light: '#86624e' },
      outfits: { base: OUT.coat({ i: '#2f4a2c', d: '#1c2e1a', n: 'VICKY', x: '<path d="M250 480q50 30 100 0M246 560q54 34 108 0M250 640q50 30 100 0" stroke="#7fbf3f" stroke-width="13" fill="none" opacity=".7"/>' }), home: OUT.tiedye({}), formal: OUT.suit({ c: '#1f6b4a', d: '#124430', l: '#2b8660', i: '#f7f2e6', tie: '#d8a63c' }), robe: ROBE }
    }),
    walker: mk({
      name: 'Walker', sex: 'm', color: '#c47a2c', skin: SKIN.fair, eye: EYE.blue, brow: ['#6b4a30', 7], scale: 1.04, rosy: 1, idle: 'hip',
      hair: { style: 'swoop', base: '#8a6242', dark: '#5b3d28', light: '#c0946c' },
      outfits: { base: OUT.coat({ i: '#efe7d2', d: '#c4b894', n: 'WALKER', k: 'collar' }), home: OUT.shirt({ c: '#7d9cc4', d: '#58779f', p: '#3b4a66', belt: 1, x: '<path d="M196 470C230 500 262 500 276 480M404 470C370 500 338 500 324 480" stroke="#4c6a94" stroke-width="5" fill="none"/>' }), formal: OUT.suit({ c: '#2b3f66', d: '#1a2947', l: '#3c5588', tie: '#c47a2c' }), robe: ROBE }
    }),
    tony: mk({
      name: 'Tony', sex: 'm', color: '#c23a3f', skin: SKIN.alyssa, eye: EYE.dark, brow: ['#1f1412', 6.5], scale: 1.03, idle: 'idle',
      hair: { style: 'curly', base: '#33231f', dark: '#180f0d', light: '#6e5046' },
      outfits: { base: OUT.coat({ i: '#7c2234', d: '#551322', n: 'TONY' }), home: OUT.shirt({ c: '#f7a6b8', d: '#d97a92', p: '#f4efe2', x: [[214, 520], [376, 480], [250, 700], [370, 660], [210, 830], [340, 800], [262, 590]].map(p => `<g transform="translate(${p}) scale(1.1)"><path d="M0 0C-18 -14 -8 -28 0 -14C8 -28 18 -14 0 0ZM0 0C-18 14 -8 28 0 14C8 28 18 14 0 0Z" fill="#fff"/><path d="M0 0Q18 -6 30 -20Q24 6 0 0ZM0 0Q-18 6 -30 20Q-24 -6 0 0Z" fill="#2f8f7a"/><circle r="4" fill="#ffd24d"/></g>`).join('') }), formal: OUT.suit({ c: '#7c2234', d: '#551322', l: '#1b1c26', bow: '#14151d' }), robe: ROBE }
    }),
    /* ---- the faculty. Invented names, invented faces, very real problems ---- */
    sterling: mk({
      name: 'Prof. Sterling', sex: 'f', color: '#b3262f', skin: SKIN.deep, eye: EYE.gold, brow: ['#4d4a55', 5], lip: '#b8323f', hoops: 'small', idle: 'clipboard', glasses: '#c9a24a', glassR: 22,
      hair: { style: 'bob', base: '#c9ccd6', dark: '#8f94a3', light: '#ffffff', shine: '#ffffff' },
      outfits: { base: OUT.blazer({ c: '#b3262f', d: '#7f141d', l: '#cc3b44', i: '#fbf7f0', neck: pth('M264 376C262 440 280 520 300 560C320 520 338 440 336 376', '', 5, '#22242c') + `<g transform="translate(300 574)"><rect x="-24" y="-12" width="38" height="24" rx="10" fill="#d9dde6" ${st(3)}/><circle cx="14" cy="2" r="17" fill="#d9dde6" ${st(3)}/><circle cx="14" cy="2" r="6" fill="#22242c"/></g>` }), riot: OUT.vest({ c: '#2a2f3a', d: '#12151b', quilt: 1, sc: '#b3262f', sd: '#7f141d', x: '<rect x="226" y="560" width="148" height="66" rx="8" fill="#fff" stroke="#53302a" stroke-width="4"/><text x="300" y="611" font-family="Impact, sans-serif" font-size="54" text-anchor="middle" fill="#b3262f">NO.</text>' }), leather: OUT.blazer({ c: '#1d1d24', d: '#0c0c10', l: '#33333e', i: '#b3262f' }) }
    }),
    flexner: mk({
      name: 'Prof. Flexner', sex: 'm', color: '#7a4bb0', skin: SKIN.fair, eye: EYE.blue, brow: ['#8a5a2a', 10], stache: 2, scale: 1.02, idle: 'hip',
      hair: { style: 'quiff', base: '#c8843a', dark: '#8a5320', light: '#f0b970' }, outfits: {}
    }),
    ghost: mk({
      name: "Flexner's Ghost", sex: 'm', color: '#4aa6c9', skin: { base: '#d3f1fb', shade: '#9fd3e6', deep: '#5fa3bd', blush: '#a8e4f5' }, eye: EYE.ghost, brow: ['#7fc0d6', 10], stache: 2, ghost: 1, scale: 1.04, idle: 'hip', lash: '#3b86a0',
      hair: { style: 'quiff', base: '#bfe9f6', dark: '#8accdf', light: '#fff' }, outfits: {}
    }),
    gary: mk({
      name: 'Prof. Gary', sex: 'm', color: '#b0702c', skin: SKIN.colin, eye: EYE.green, brow: ['#8d8a92', 8], stache: 1, idle: 'papers', glasses: '#7a4f2c', glassR: 23,
      hair: { style: 'tufts', base: '#a9a6ae', dark: '#77747e', light: '#e3e1e8' },
      outfits: { base: OUT.vest({ c: '#c98a2f', d: '#99651b', sc: '#e9edf5', sd: '#bcc6d8', x: '<path d="M214 520l22 22l-22 22l-22 -22zM386 520l22 22l-22 22l-22 -22zM230 660l22 22l-22 22l-22 -22zM370 660l22 22l-22 22l-22 -22z" fill="#7c2234" opacity=".75"/><ellipse cx="346" cy="620" rx="22" ry="15" fill="#6b3f1e" opacity=".6"/><ellipse cx="362" cy="646" rx="8" ry="6" fill="#6b3f1e" opacity=".6"/>' + `<path d="M292 424L280 440L264 560L282 590L302 566L306 442Z" fill="#3b6fc4" ${st(3)}/>` }), court: OUT.suit({ c: '#6b6455', d: '#4a4539', l: '#7d7564', tie: '#3b6fc4' }), silk: OUT.shirt({ c: '#e85f9c', d: '#b53a72', p: '#23262e', x: '<path d="M230 480q30 40 0 80t0 80M370 500q-30 40 0 80t0 80" stroke="#ffd24d" stroke-width="7" fill="none" opacity=".8"/>' }) }
    }),
    /* ---- the wider ecosystem ---- */
    lysander: mk({ name: 'Lysander', sex: 'f', color: '#d08a2c', skin: SKIN.fair, eye: EYE.blue, brow: ['#a87d3f', 4], lip: '#e8798a', hair: { style: 'waves', grad: ['#d9a94e', '#edc873', '#f8e3a6', '#fff2cc'], dark: '#b98f42', light: '#fff6d8', fill2: '#d9b25c' }, idle: 'rose', outfits: { base: OUT.blazer({ c: '#f4d9e4', d: '#d3a6b9', l: '#fff', i: '#fffaf4' }) } }),
    dominic: mk({ name: 'Dominic', sex: 'f', color: '#e0568f', skin: SKIN.tan, eye: EYE.violet, brow: ['#7a2f56', 4], lip: '#d1376f', hoops: 'big', hair: { style: 'bob', base: '#ff7fb2', dark: '#c94a80', light: '#ffc4dc', shine: '#ffe3ee' }, idle: 'fan', outfits: { base: OUT.dress({ c: '#5a2f8a', d: '#3b1c5e', b: '#ffd24d' }) } }),
    auguste: mk({ name: 'Auguste', sex: 'f', color: '#4b9ac7', skin: SKIN.alyssa, eye: EYE.grayblue, brow: ['#5b4b6b', 4], lip: '#c9667f', noseStud: 1, hair: { style: 'bun', base: '#b9a3e0', dark: '#8a72b8', light: '#e6dbfa' }, idle: 'hip', outfits: { base: OUT.turtle({ c: '#cfe9f5', d: '#8fbdd3', x: [[230, 520], [360, 500], [300, 600], [240, 700], [350, 720]].map(p => `<path transform="translate(${p}) scale(.9)" d="M0 -20Q3 -3 20 0Q3 3 0 20Q-3 3 -20 0Q-3 -3 0 -20Z" fill="#fff"/>`).join('') }) } }),
    percival: mk({ name: 'Percival', sex: 'f', color: '#c4541d', skin: SKIN.deep, eye: EYE.green, brow: ['#5b2310', 4], lip: '#b8485a', hoops: 'small', hair: { style: 'pony', base: '#b5452a', dark: '#7f2a14', light: '#ec8a63', shine: '#ffc69a' }, idle: 'heart', outfits: { base: OUT.blazer({ c: '#1f6b4a', d: '#124430', l: '#2b8660', i: '#ffe9f2' }) } }),
    diane: mk({ name: 'Diane', sex: 'f', color: '#5b7f3a', skin: SKIN.alyssa, eye: EYE.hazel, brow: ['#5a3a28', 5], lip: '#c9606a', hair: { style: 'waves', grad: ['#6b4430', '#8a5f3c', '#b9805a', '#d9a57d'], dark: '#5b3c2a', light: '#d9a57d', fill2: '#7a5234' }, idle: 'cup', outfits: { base: OUT.turtle({ c: '#7d9c5a', d: '#5a7540' }) } }),
    judge: mk({ name: 'Judge Gravely', sex: 'f', color: '#4a4f63', skin: SKIN.tan, eye: EYE.dark, brow: ['#c9ccd4', 7], lip: '#9c4450', glasses: '#8a6a3a', glassR: 10, hair: { style: 'bun', base: '#d9dce3', dark: '#a8adb8', light: '#fff' }, idle: 'gavel', outfits: { base: OUT.robeJ ? OUT.robeJ() : OUT.jumpsuit({ c: '#23242d', d: '#101118' }) } }),
    otis: mk({ name: 'Otis, 6', sex: 'm', color: '#3f8f6d', skin: SKIN.colin, eye: EYE.green, brow: ['#8a5a30', 5], ez: 1.35, rosy: 1, freckles: 1, scale: .66, hair: { style: 'crop', base: '#c98a4a', dark: '#94602c', light: '#f0c28a' }, idle: 'idle', outfits: { base: OUT.hoodie({ c: '#6fbf73', d: '#46934b', text: 'RAWR', fs: 60, tl: 170, tc: '#fff', ty: 580, s: '#fff' }) } }),
    beatrix: mk({ name: 'Beatrix, 9', sex: 'f', color: '#8a5fc4', skin: SKIN.colin, eye: EYE.green, brow: ['#8a5a30', 4], ez: 1.35, rosy: 1, scale: .72, glasses: '#d3364a', glassR: 20, hair: { style: 'twin', base: '#c98a4a', dark: '#94602c', light: '#f0c28a', shine: '#ffe0b8' }, idle: 'clipboard', outfits: { base: OUT.turtle({ c: '#b79ae6', d: '#8a68c4' }) } }),
    elder: { name: 'The Grand Precipitate', color: '#6b4a9c', animal: 'hooded', scale: 1.12 },
    dan: { name: 'Handsome Dan the First', color: '#4f9c6a', animal: 'dog', scale: 1 },
    gull: { name: 'Gerald', color: '#8a93a5', animal: 'gull', scale: .8 }
  };
  const FX = SKIN.fair;
  for (let k = 0; k <= 6; k++) { CAST.flexner.outfits['b' + k] = buff(k, { skin: FX, c: '#6a3f9c', s: '#f0e6fa' }); }
  CAST.flexner.outfits.base = CAST.flexner.outfits.b0;
  CAST.flexner.outfits.scholar = OUT.suit({ c: '#5a4a3a', d: '#3d3127', l: '#6d5b48', tie: '#6a3f9c' });
  CAST.ghost.outfits.base = buff(4, { skin: CAST.ghost.skin, c: '#8ed2e8', s: '#e2f7fd' });
  CAST.colin.outfits.home = CAST.colin.outfits.barn; CAST.colin.outfits.formal = CAST.colin.outfits.tux;
  const WEARS_COAT = ['chris', 'colin', 'graydon', 'justin', 'vicky', 'walker', 'tony'];

  const ANIMALS = {
    hooded: () => `<path d="M120 1000C130 760 150 560 210 440L390 440C450 560 470 760 480 1000Z" fill="#3b2359" ${st(5)}/><path d="M236 480C226 660 214 840 200 1000M364 480C374 660 386 840 400 1000M300 470V1000" stroke="#241338" stroke-width="8" fill="none"/><path d="M300 40C196 40 158 130 166 250C172 350 200 420 240 470H360C400 420 428 350 434 250C442 130 404 40 300 40Z" fill="#4a2d70" ${st(5)}/><path d="M300 104C240 104 214 160 214 236C214 320 246 390 300 410C354 390 386 320 386 236C386 160 360 104 300 104Z" fill="#0e0718"/><circle cx="262" cy="242" r="30" fill="#49d6ff" opacity=".25"/><circle cx="338" cy="242" r="30" fill="#49d6ff" opacity=".25"/><ellipse cx="262" cy="242" rx="13" ry="9" fill="#bff3ff"/><ellipse cx="338" cy="242" rx="13" ry="9" fill="#bff3ff"/><path d="M232 690H368L376 720H224Z" fill="#d8a63c" ${st(3)}/><g transform="translate(300 570)"><path d="M0 -56L48 -28V28L0 56L-48 28V-28Z" fill="none" stroke="#d8a63c" stroke-width="10"/><circle r="22" fill="none" stroke="#d8a63c" stroke-width="7"/></g>${pth('M150 620C120 560 130 500 160 470L220 560L200 640Z', '#4a2d70', 5)}${pth('M450 620C480 560 470 500 440 470L380 560L400 640Z', '#4a2d70', 5)}<g transform="translate(300 640)"><rect x="-54" y="-16" width="108" height="26" rx="8" fill="#c23a3f" ${st(4)}/><path d="M-54 10H54L44 30H-44Z" fill="#c9ced8" ${st(4)}/></g>`,
    gull: (ex) => `<g transform="translate(0 420)">${pth('M170 420C130 300 170 200 260 170L350 170C440 220 460 320 430 420Z', '#f4f6f9', 5)}${pth('M400 230C480 260 520 340 510 430C460 420 400 380 380 320Z', '#9aa3b5', 5)}${pth('M200 230C120 260 80 340 90 430C140 420 200 380 220 320Z', '#9aa3b5', 5)}<circle cx="300" cy="120" r="86" fill="#fff" ${st(5)}/>${pth('M300 120L400 140L300 172Z', '#f0a42c', 5)}<circle cx="272" cy="100" r="17" fill="#1c1c22"/><circle cx="278" cy="94" r="6" fill="#fff"/><circle cx="330" cy="98" r="15" fill="#1c1c22"/><circle cx="335" cy="92" r="5" fill="#fff"/>${pth(/angry|smug/.test(ex) ? 'M246 78L294 92M352 80L312 90' : 'M250 76L290 74M350 74L316 74', '', 7)}${pth('M250 420V480M350 420V480', '', 11, '#f0a42c')}</g>`,
    dog: (ex) => { const hp = /happy|love|laugh|sparkle/.test(ex), sd = /sad|cry|soft/.test(ex); return `<g transform="translate(0 330)">${pth('M180 670C150 520 170 380 240 340L360 340C430 380 450 520 420 670Z', '#f3e9db', 5)}${pth('M250 420C240 520 246 600 250 670M350 420C360 520 354 600 350 670', '', 4, '#cdb99d')}${pth('M212 360C250 392 350 392 388 360L392 392C350 424 250 424 208 392Z', '#24355f', 4)}<circle cx="300" cy="420" r="20" fill="#ffd24d" ${st(3.500)}/><text x="300" y="429" ${slab} font-size="24" fill="#24355f">Y</text>${pth('M176 130C140 120 118 160 134 206C150 222 176 210 190 190ZM424 130C460 120 482 160 466 206C450 222 424 210 410 190Z', '#c99a6b', 5)}${pth('M160 240C150 130 220 90 300 90C380 90 450 130 440 240C452 330 400 384 300 384C200 384 148 330 160 240Z', '#f7efe3', 5)}${pth('M168 200C176 130 226 100 262 100C280 150 262 220 214 246C190 250 170 236 168 200Z', '#c99a6b')}${pth('M190 280C200 240 260 236 300 262C340 236 400 240 410 280C416 330 376 362 342 344C326 352 274 352 258 344C224 362 184 330 190 280Z', '#fffaf2', 4.500)}${pth('M264 232C280 218 320 218 336 232C340 256 316 268 300 268C284 268 260 256 264 232Z', '#2a2024', 3)}${hp ? pth('M206 206Q226 184 246 206M354 206Q374 184 394 206', '', 7, '#2a2024') : `<circle cx="226" cy="206" r="19" fill="#2a1a18"/><circle cx="374" cy="206" r="19" fill="#2a1a18"/><circle cx="220" cy="199" r="7" fill="#fff"/><circle cx="368" cy="199" r="7" fill="#fff"/>`}${sd ? pth('M200 176L244 166M400 176L356 166', '', 7, '#b48a5e') : ''}${pth('M262 300C276 316 324 316 338 300', '', 5, LINE)}${hp ? pth('M282 312C280 352 320 352 318 312Z', '#f07f8b', 4) : ''}${pth('M256 306l6 14l8 -10M344 306l-6 14l-8 -10', '#fff', 3)}${pth('M236 268l2 1M246 284l2 1M354 284l2 1M364 268l2 1', '', 5, '#cbb79b')}</g>`; },
  };

  function defs(c, id) {
    const h = c.hair, sc = c.sex === 'f' ? 'M-20 6C-18 -10 -7 -19 4 -19C15 -19 22 -9 23 2C21 12 13 18 2 18C-8 18 -17 14 -20 6Z' : 'M-19 4C-16 -9 -5 -14 5 -14C15 -14 21 -6 22 2C19 10 11 13 2 13C-8 13 -15 11 -19 4Z';
    let hg = '';
    if (h.grad) hg = `<linearGradient id="${id}h" gradientUnits="userSpaceOnUse" x1="0" y1="70" x2="0" y2="590"><stop offset="0" stop-color="${h.grad[0]}"/><stop offset=".22" stop-color="${h.grad[1]}"/><stop offset=".55" stop-color="${h.grad[2]}"/><stop offset="1" stop-color="${h.grad[3]}"/></linearGradient>`;
    else hg = `<linearGradient id="${id}h" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="${/longs/.test(h.style) ? 560 : 250}"><stop offset="0" stop-color="${h.light}"/><stop offset=".32" stop-color="${h.base}"/><stop offset="1" stop-color="${h.dark}"/></linearGradient>`;
    return `<defs>${hg}<linearGradient id="${id}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.eye[0]}"/><stop offset=".45" stop-color="${c.eye[0]}"/><stop offset="1" stop-color="${c.eye[1]}"/></linearGradient><linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="170" y1="0" x2="430" y2="0"><stop offset="0" stop-color="#140a1e" stop-opacity=".34"/><stop offset=".2" stop-color="#140a1e" stop-opacity="0"/><stop offset=".62" stop-color="#140a1e" stop-opacity="0"/><stop offset="1" stop-color="#140a1e" stop-opacity=".42"/></linearGradient><clipPath id="${id}l"><path d="${sc}"/></clipPath><clipPath id="${id}r"><path d="${sc}"/></clipPath><clipPath id="${id}f"><path d="${c.sex === 'f' ? FACE_F : FACE_M}"/></clipPath><pattern id="${id}k" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0L8 8L16 0M0 8L8 16L16 8" fill="none" stroke="#1a201d" stroke-width="1.800" opacity=".26"/></pattern><pattern id="${id}d" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.800" fill="#3d5a94" opacity=".55"/><circle cx="8.500" cy="8.500" r="1.800" fill="#3d5a94" opacity=".55"/></pattern><pattern id="${id}plaid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 10H40M10 0V40" stroke="#4a6288" stroke-width="11" opacity=".5"/><path d="M0 30H40M30 0V40" stroke="#6d4c48" stroke-width="4" opacity=".6"/></pattern></defs>`;
  }

  function ears(c) {
    const f = c.sex === 'f', S = c.skin; if (f && /longs|waves|bob/.test(c.hair.style)) return '';
    return [-1, 1].map(k => `<g transform="translate(${300 + k * (f ? 71 : 76)} 232) scale(${k} 1)">${pth('M-4 -22C14 -34 24 -14 18 6C15 20 6 28 -4 26Z', S.base, 3)}${pth('M4 -12C12 -14 13 0 7 10', '', 2.500, S.deep, 'opacity=".7"')}</g>`).join('');
  }
  function jewel(c) {
    if (c.hoops === 'd12') return [-1, 1].map(k => `<g transform="translate(${300 + k * 73} 290)"><path d="M0 -26V-14" stroke="#cdbfd6" stroke-width="3"/><path d="M0 -15L14 -6L10 11L-10 11L-14 -6Z" fill="#22382c" ${st(2.500)}/><path d="M0 -6L6 -1L4 6H-4L-6 -1Z" fill="#5fae7a"/></g>`).join('');
    if (c.hoops === 'big') return [-1, 1].map(k => `<g transform="translate(${300 + k * 71} 270) scale(${k} 1)"><path d="M-4 0a13 15 0 1 0 12 0" fill="none" ${st(8)}/><path d="M-4 0a13 15 0 1 0 12 0" fill="none" stroke="#f0bf4c" stroke-width="5"/><circle cx="4" cy="-14" r="3.500" fill="#fff4cf" stroke="#cf9a36" stroke-width="1.500"/><circle cx="6" cy="-28" r="3" fill="#fff4cf" stroke="#cf9a36" stroke-width="1.500"/></g>`).join('');
    if (c.hoops === 'small') return [-1, 1].map(k => `<circle cx="${300 + k * 70}" cy="276" r="7" fill="none" stroke="#e3ad3c" stroke-width="4"/>`).join('');
    return '';
  }

  /* Split into groups so the UI can refresh only the parts that move. */
  function parts(id, o) {
    const c = CAST[id], u = o.uid || ('u' + (++uid));
    if (c.animal) return { animal: ANIMALS[c.animal](o.expr || 'neutral') };
    const fit = c.outfits[o.outfit] || c.outfits.base, S = c.skin, f = c.sex === 'f', F = f ? FACE_F : FACE_M, b = c.body;
    const hatName = o.hat !== undefined ? o.hat : fit.hat, hr = HAIR[c.hair.style](c.hair), hat = HATS[hatName];
    const cap = /santa|beanie/.test(hatName || '');
    const neck = pth(f ? 'M275 290L274 368C268 384 262 392 254 400L346 400C338 392 332 384 326 368L325 290Z' : 'M265 290L264 372C256 388 248 394 240 404L360 404C352 394 344 388 336 372L335 290Z', S.base, 3) + pth(f ? 'M276 318C290 332 310 332 324 318L325 344C312 366 290 362 275 344Z' : 'M266 316C284 336 316 336 334 316L335 348C318 372 284 366 265 348Z', S.shade, 0, '', 'opacity=".85"');
    // hair is clipped under caps so it does not poke through the crown
    const frontD = `<path d="${hr.front}" fill="url(#${u}h)" ${st(3)}/>`;
    let front = hr.tufts ? frontD + hr.tufts.replace(/HG/g, u + 'h') : hr.frontRaw || (frontD + (hr.deco || ''));
    let shadow = `<g clip-path="url(#${u}f)"><path d="${hr.front}" fill="${S.shade}" transform="translate(4 11)" opacity=".75"/></g>`;
    let back = hr.back;
    if (cap) {
      const long = /longs|waves/.test(c.hair.style);
      if (!long) front = `<g>${pth('M222 172C214 196 218 222 226 238C234 222 236 200 238 178ZM378 172C386 196 382 222 374 238C366 222 364 200 362 178Z', c.hair.base, 3.500)}</g>`;
      shadow = `<g clip-path="url(#${u}f)"><path d="M210 150H390V${hatName === 'santa' ? 186 : 214}C340 192 260 192 210 ${hatName === 'santa' ? 186 : 214}Z" fill="${S.shade}" opacity=".8"/></g>` + (long ? shadow : '');
      if (!long) back = pth('M226 236C218 200 218 160 240 140H360C382 160 382 200 374 236Z', c.hair.dark, 3.5);
    }
    if (hatName === 'helmet') { /* hair stays */ }
    const veil = hatName === 'veil';
    return {
      defs: defs(c, u),
      back: (veil ? '<g opacity=".95">' + HATS.veil.split('<path d="M226 134')[0] + '</g>' : '') + back + (fit.back ? fit.back(c) : ''),
      torso: neck + fit.body(c, u) + (f || fit.collarUnder ? '' : '') + `<g>${fit.collar(c)}</g>`,
      head: ears(c) + pth(F, S.base, 3) + `<g clip-path="url(#${u}f)"><path d="M356 160C372 220 366 280 316 326L390 330V150Z" fill="${S.shade}" opacity=".4"/></g>` + shadow + (c.mole ? `<circle cx="352" cy="262" r="1.800" fill="${S.deep}"/>` : ''),
      face: face(c, o.expr, o.mouth, o.blink, u),
      ex: extras(c, (X[o.expr] || X.neutral)[5]),
      front: front + jewel(c) + (hat ? (veil ? '<path d="M226 134' + HATS.veil.split('<path d="M226 134')[1] : hat) : ''),
      tilt: (X[o.expr] || X.neutral)[6], u, b: fit.rig || b, look: Object.assign({}, fit.sleeve, { pat: fit.sleeve.pat ? u + ({ knit: 'k', dots: 'd' }[fit.sleeve.pat] || fit.sleeve.pat) : 0, rig: fit.rig, glove: fit.glove })
    };
  }
  function handsFor(id, o) {
    const c = CAST[id];
    return H.POSES[o.pose] || H.POSES[c.idle] || H.POSES.idle;
  }
  function arms(id, o, look, freeR) {
    const c = CAST[id]; if (c.animal) return { low: '', high: '' };
    const b = look.rig || c.body, hs = handsFor(id, o), wide = look.rig ? Math.max(0, 184 - b.S) : 0;
    const mk = k => {
      const h = Object.assign({}, hs[k]), dir = k === 'R' ? -1 : 1; if (wide && (h.y > 600 || h.y < 300)) h.x += dir * wide * (h.y > 600 ? 1 : .6);
      return H.arm({ S: [k === 'R' ? b.S : 600 - b.S, b.sy], dir, h: h, L1: b.L1, L2: b.L2, w: b.w, look, skin: look.glove ? GLOVE : c.skin, nails: c.nails, hs: b.hs });
    };
    const R = mk('R'), L = mk('L');
    // arms that just hang stay behind the hair
    const hang = k => hs[k].y > 690 && !hs[k].item;
    return { low: L.low + (hang('L') ? L.high : '') + R.low + (hang('R') ? R.high : ''), high: (hang('L') ? '' : L.high) + (hang('R') ? '' : R.high) };
  }
  /* o.sign animates; o.pose is still. */
  function svg(id, o) {
    o = Object.assign({ expr: 'neutral' }, o);
    const p = parts(id, o);
    if (p.animal) return p.animal;
    const a = arms(id, o, p.look), gh = CAST[id].ghost;
    return (gh ? '<g opacity=".84">' : '') + `${p.defs}<g class="p-back" transform="translate(300 344) scale(1.1) rotate(${p.tilt * .4}) translate(-300 -340)">${p.back}</g><g class="p-torso">${p.torso}</g><g class="p-low">${a.low}</g><g class="p-head" transform="translate(300 344) scale(1.1) rotate(${p.tilt}) translate(-300 -340)"><g class="p-skull">${p.head}</g><g class="p-face">${p.face}</g><g class="p-front">${p.front}</g><g class="p-ex">${p.ex}</g></g><g class="p-high">${a.high}</g>` + (gh ? '</g>' : '');
  }
  G.Cast = { CAST, WEARS_COAT, EXPR: X, svg, parts, arms, extras: (id, ex) => CAST[id].animal ? '' : extras(CAST[id], (X[ex] || X.neutral)[5]), face: (id, ex, m, b, u) => face(CAST[id], ex, m, b, u), HEART };
})(typeof window !== 'undefined' ? window : globalThis);
