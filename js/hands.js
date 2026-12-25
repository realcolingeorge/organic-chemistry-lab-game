/* Hands, arms, poses and hand-held props.
   R = the character's right hand, which is on the LEFT side of the screen. */
(function (G) {
  'use strict';
  const LINE = '#53302a';
  const n = v => (Math.round(v * 10) / 10);
  const poly = p => 'M' + p.map(a => n(a[0]) + ' ' + n(a[1])).join('L');

  /* ---------- handshapes ---------- */
  // index, middle, ring, pinky: base x, base y, length, width (palm view, thumb on +x)
  const FB = [[19, -56, 47, 14], [6.5, -60, 52, 14], [-6.5, -59, 48, 14], [-19, -53, 38, 12.5]];
  const ext = (i, a, l) => { // extended finger
    const f = FB[i], r = a * Math.PI / 180, L = f[2] * (l || 1);
    return [[[f[0] - Math.sin(r) * 6, f[1] + 8], [f[0] + Math.sin(r) * L, f[1] - Math.cos(r) * L]], f[3]];
  };
  const claw = (i, a) => {
    const f = FB[i], r = a * Math.PI / 180, L = f[2] * .62, x = f[0] + Math.sin(r) * L, y = f[1] - Math.cos(r) * L;
    return [[[f[0], f[1] + 8], [x, y], [x - Math.sin(r) * 4 + 2, y + 13]], f[3]];
  };
  const fold = i => [[[FB[i][0], FB[i][1] - 1], [FB[i][0] - .5, FB[i][1] + 20]], FB[i][3]];
  const TH = {
    side: [[[17, -14], [30, -32], [31, -54]], 14],
    out: [[[17, -14], [37, -30], [52, -48]], 14],
    perp: [[[15, -20], [36, -34], [58, -38]], 15],
    perpB: [[[15, -20], [36, -34], [50, -26]], 15],
    across: [[[20, -16], [16, -30], [-6, -33]], 14],
    up: [[[20, -16], [30, -36], [30, -60]], 14]
  };
  const PALM = 'M-17 18C-17 6 -27 -8 -28 -30C-28 -45 -27 -55 -24 -62C-10 -70 12 -70 25 -62C28 -52 30 -34 27 -20C25 -8 17 4 17 18Z';
  const SIDE = 'M-14 18C-16 0 -20 -20 -15 -50C-4 -58 8 -58 16 -50C23 -36 24 -16 15 18Z';
  const E = (...l) => l;
  const SHAPES = {
    flat: { u: [ext(0, 2), ext(1, 0), ext(2, -1), ext(3, -4), TH.side], sep: [[0, 1], [1, 2], [2, 3]] },
    five: { u: [ext(0, 13), ext(1, 3), ext(2, -9), ext(3, -24), TH.out] },
    rest: { u: [ext(0, 4, .82), ext(1, 0, .82), ext(2, -2, .8), ext(3, -7, .8), TH.side], sep: [[0, 1], [1, 2], [2, 3]] },
    claw: { u: [claw(0, 16), claw(1, 4), claw(2, -10), claw(3, -26), [[[17, -14], [40, -28], [46, -46]], 14]] },
    S: { o: [fold(0), fold(1), fold(2), fold(3), TH.across], fist: 1 },
    A: { o: [fold(0), fold(1), fold(2), fold(3), TH.up], fist: 1, bt: TH.up },
    ten: { u: [TH.perp], o: [fold(0), fold(1), fold(2), fold(3)], fist: 1 },
    tenb: { u: [TH.perpB], o: [fold(0), fold(1), fold(2), fold(3)], fist: 1 },
    one: { u: [ext(0, 0)], o: [fold(1), fold(2), fold(3), TH.across], fist: 1 },
    X: { u: [[[[19, -50], [20, -80], [32, -84], [34, -72]], 13]], o: [fold(1), fold(2), fold(3), TH.across], fist: 1 },
    I: { u: [ext(3, -6, 1.1)], o: [fold(0), fold(1), fold(2), TH.across], fist: 1 },
    V: { u: [ext(0, 12), ext(1, -8)], o: [fold(2), fold(3), TH.across], fist: 1 },
    H: { u: [ext(0, 1), ext(1, 0)], sep: [[0, 1]], o: [fold(2), fold(3), TH.across], fist: 1 },
    H3: { u: [ext(0, 1), ext(1, 0), TH.out], sep: [[0, 1]], o: [fold(2), fold(3)], fist: 1 },
    H3b: { u: [claw(0, 3), claw(1, 0), TH.out], o: [fold(2), fold(3)], fist: 1 },
    three: { u: [ext(0, 9), ext(1, -8), TH.out], o: [fold(2), fold(3)], fist: 1 },
    Y: { u: [TH.out, ext(3, -24, 1.15)], o: [fold(0), fold(1), fold(2)], fist: 1 },
    ILY: { u: [ext(0, 5), ext(3, -16, 1.12), TH.out], o: [fold(1), fold(2)], fist: 1 },
    G: { side: 1, u: [[[[10, -46], [12, -100]], 14], [[[18, -16], [32, -40], [33, -74]], 14]], o: [[[[-6, -50], [-5, -28]], 13]] },
    pinch: { side: 1, u: [[[[8, -46], [14, -78], [30, -90]], 14], [[[18, -16], [32, -44], [32, -82]], 14]], o: [[[[-6, -50], [-5, -28]], 13]] },
    C: { side: 1, u: [[[[-2, -44], [4, -80], [30, -96], [50, -90]], 23], [[[14, -14], [36, -26], [52, -38]], 16]] },
    O: { side: 1, u: [[[[-1, -44], [6, -76], [30, -92]], 23], [[[14, -14], [32, -40], [33, -80]], 16]] },
    duck: { side: 1, u: [[[[4, -46], [10, -80], [36, -104]], 19], [[[16, -14], [38, -32], [54, -48]], 15]] },
    duckb: { side: 1, u: [[[[4, -46], [12, -76], [40, -86]], 19], [[[16, -14], [32, -44], [42, -74]], 15]] },
    grip: { side: 1, o: [[[[-6, -55], [27, -56]], 13], [[[-6, -43], [31, -43]], 13], [[[-6, -31], [29, -30]], 13], [[[-4, -19], [23, -18]], 12]] },
    edge: { side: 1, u: [[[[0, -40], [0, -106]], 19]], o: [[[[9, -22], [15, -58]], 13]] }
  };

  function handSVG(shape, view, skin, nails) {
    const h = SHAPES[shape] || SHAPES.rest, back = view === 'back' && !h.side;
    let u = (h.u || []).slice(), o = (h.o || []).slice(), s = '';
    if (back && h.fist) { // seen from behind: folded fingers become knuckles
      const used = o.filter(f => f[1] < 14 || f[0][0][1] < -50).map(f => f[0]);
      used.forEach(p => { if (p[0][1] < -45) u.push([[[p[0][0], -57], [p[0][0], -61]], 14]); });
      o = h.bt ? [h.bt] : [];
    }
    const palm = h.side ? SIDE : PALM, W = 5.4;
    s += `<path d="${palm}" fill="none" stroke="${LINE}" stroke-width="${W}"/>`;
    u.forEach(f => s += `<path d="${poly(f[0])}" stroke="${LINE}" stroke-width="${f[1] + W}"/>`);
    s += `<path d="${palm}" fill="${skin.base}"/>`;
    u.forEach(f => s += `<path d="${poly(f[0])}" stroke="${skin.base}" stroke-width="${f[1]}"/>`);
    // soft shading at the wrist and heel
    s += `<path d="M-17 18C-17 6 -24 -4 -26 -18C-14 -2 6 0 17 2L17 18Z" fill="${skin.shade}" opacity=".55"/>`;
    (h.sep || []).forEach(p => {
      const a = FB[p[0]], b = FB[p[1]], x = (a[0] + b[0]) / 2, top = Math.max(a[1] - a[2], b[1] - b[2]) + 6;
      s += `<path d="M${x} ${-54}L${x} ${top}" stroke="${LINE}" stroke-width="1.8" opacity=".75"/>`;
    });
    if (!h.side && !h.fist && !back) s += `<path d="M20 -42C6 -34 -4 -24 -6 -8M-22 -44C-10 -38 4 -44 16 -52" stroke="${skin.deep}" stroke-width="1.8" opacity=".6"/>`;
    if (back) s += `<path d="M19 -54q-3 4 -6 1M6 -58q-3 4 -6 1M-7 -57q-3 4 -6 1" stroke="${skin.deep}" stroke-width="1.8" opacity=".6"/>`;
    o.forEach(f => {
      s += `<path d="${poly(f[0])}" stroke="${LINE}" stroke-width="${f[1] + 4}"/><path d="${poly(f[0])}" stroke="${skin.base}" stroke-width="${f[1]}"/>`;
    });
    if (nails) u.concat(o).forEach(f => { // long nails poke past the fingertip
      const p = f[0], a = p[p.length - 2], b = p[p.length - 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      if (d < 8) return;
      const x = (b[0] - a[0]) / d, y = (b[1] - a[1]) / d;
      s += `<path d="M${n(b[0] + x * 1)} ${n(b[1] + y * 1)}L${n(b[0] + x * 14)} ${n(b[1] + y * 14)}" stroke="${LINE}" stroke-width="10"/><path d="M${n(b[0])} ${n(b[1])}L${n(b[0] + x * 13)} ${n(b[1] + y * 13)}" stroke="${nails}" stroke-width="7"/>`;
    });
    return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${s}</g>`;
  }

  /* ---------- props that can be held ---------- */
  const PROPS = {
    flask: `<g transform="translate(16 -34)"><circle cx="0" cy="-26" r="78" fill="#49d6ff" opacity=".16"/><path d="M-11 -74L-11 -40L-40 14Q-44 28 -30 28H30Q44 28 40 14L11 -40L11 -74Z" fill="#f4fcff" opacity=".9" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-25 -12L-39 14Q-42 25 -30 25H30Q42 25 39 14L25 -12Q12 -20 0 -12T-25 -12Z" fill="#35bff0"/><circle cx="-10" cy="6" r="5" fill="#d9f7ff"/><circle cx="12" cy="13" r="4" fill="#d9f7ff"/><circle cx="4" cy="-4" r="3" fill="#d9f7ff"/><path d="M-15 -76H15" stroke="${LINE}" stroke-width="7" stroke-linecap="round"/></g>`,
    dumbbell: `<g transform="translate(16 -44)"><path d="M-46 0H46" stroke="#8b93a5" stroke-width="13"/><g fill="#2a2d38" stroke="${LINE}" stroke-width="3"><rect x="-78" y="-38" width="30" height="76" rx="8"/><rect x="48" y="-38" width="30" height="76" rx="8"/><rect x="-94" y="-24" width="18" height="48" rx="6"/><rect x="76" y="-24" width="18" height="48" rx="6"/></g></g>`,
    rose: `<g transform="translate(16 -44)"><path d="M0 62L0 -40" stroke="#3f8a4a" stroke-width="7" stroke-linecap="round"/><path d="M0 0Q26 -20 32 4Q14 14 0 0Z" fill="#57a55c" stroke="${LINE}" stroke-width="2.5"/><circle cy="-62" r="27" fill="#d92b4b" stroke="${LINE}" stroke-width="3.5"/><path d="M-14 -62a14 14 0 1 1 14 14M-6 -62a7 7 0 1 1 7 8M-25 -54Q-6 -34 22 -48" fill="none" stroke="#ff93a5" stroke-width="3.5" stroke-linecap="round"/></g>`,
    papers: `<g transform="translate(6 -56)"><rect x="-38" y="-52" width="76" height="98" rx="3" fill="#fff" stroke="${LINE}" stroke-width="3" transform="rotate(-7)"/><rect x="-36" y="-52" width="76" height="98" rx="3" fill="#fffdf4" stroke="${LINE}" stroke-width="3" transform="rotate(4)"/><path d="M-22 -30h44M-22 -14h44M-22 2h30M-22 18h38" stroke="#9aa2b4" stroke-width="4"/><path d="M8 -38l22 6" stroke="#d92b4b" stroke-width="6"/></g>`,
    shake: `<g transform="translate(17 -44)"><path d="M-24 -44L24 -44L18 40L-18 40Z" fill="#dff3e6" stroke="${LINE}" stroke-width="3"/><path d="M-22 -18L22 -18L17 38L-17 38Z" fill="#8bdc5a"/><path d="M-26 -60h52v18h-52z" fill="#23262e" stroke="${LINE}" stroke-width="3"/><path d="M-6 -60v-14h14v14" fill="#23262e"/><path d="M-12 -4h24M0 -14v22" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`,
    gavel: `<g transform="translate(16 -44)"><path d="M0 50L0 -60" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/><rect x="-46" y="-94" width="92" height="44" rx="8" fill="#6b4023" stroke="${LINE}" stroke-width="3.5"/><path d="M-28 -94V-50M28 -94V-50" stroke="#d9a44a" stroke-width="7"/></g>`,
    fan: `<g transform="translate(16 -40)"><path d="M0 20L-84 -44A106 106 0 0 1 84 -44Z" fill="#ff8fc0" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 20L-52 -74M0 20L-18 -88M0 20L18 -88M0 20L52 -74" stroke="#fff" stroke-width="4"/><path d="M-84 -44A106 106 0 0 1 84 -44" fill="none" stroke="#ffd9ea" stroke-width="9"/></g>`,
    book: `<g transform="translate(6 -50)"><rect x="-44" y="-56" width="88" height="106" rx="6" fill="#24527a" stroke="${LINE}" stroke-width="3.5"/><path d="M-34 -56V50" stroke="#173a59" stroke-width="7"/><path d="M8 -34l20 12v23l-20 12l-20 -12v-23z" fill="none" stroke="#ffd45c" stroke-width="5"/><path d="M-16 30H34" stroke="#fff" stroke-width="6"/></g>`,
    candle: `<g transform="translate(16 -44)"><circle cy="-66" r="52" fill="#ffd36b" opacity=".28"/><rect x="-13" y="-40" width="26" height="84" rx="5" fill="#f6ecd4" stroke="${LINE}" stroke-width="3"/><path d="M0 -42C-16 -58 -6 -74 0 -92C6 -74 16 -58 0 -42Z" fill="#ffb52e" stroke="#d3701c" stroke-width="3"/></g>`,
    nuggets: `<g transform="translate(20 -22)"><ellipse rx="66" ry="17" fill="#f6f4ee" stroke="${LINE}" stroke-width="3.5"/><g fill="#d99a3e" stroke="${LINE}" stroke-width="3"><path d="M-44 -6q-6 -22 14 -22q18 0 14 20z"/><path d="M-12 -8q-8 -24 12 -26q22 0 16 24z"/><path d="M18 -6q-4 -22 14 -22q18 2 12 22z"/><path d="M-26 -24q-4 -22 14 -22q20 2 12 22z"/><path d="M4 -28q-2 -20 14 -20q16 2 12 22z"/></g></g>`,
    coffee: `<g transform="translate(17 -40)"><path d="M-22 -48L22 -48L17 34L-17 34Z" fill="#fff" stroke="${LINE}" stroke-width="3"/><path d="M-20.500 -22L20.500 -22L18 14L-18 14Z" fill="#b8763f"/><path d="M-25 -58h50v11h-50z" fill="#4b2f23" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/><path d="M-7 -8c5 -6 9 -2 7 3c5 -5 10 0 5 5l-9 7l-7 -9c-2 -3 0 -7 4 -6z" fill="#fff" opacity=".85"/></g>`,
    matcha: `<g transform="translate(17 -40)"><path d="M-20 -40L20 -40L15 34L-15 34Z" fill="#a8cf7a" stroke="${LINE}" stroke-width="3"/><path d="M-20 -40L20 -40L18 -14L-18 -14Z" fill="#f4f6ea"/><path d="M6 -40L14 -82" stroke="#3f7d3b" stroke-width="5" stroke-linecap="round"/><path d="M-23 -48h46v9h-46z" fill="#fff" opacity=".9" stroke="${LINE}" stroke-width="2.5"/></g>`,
    phone: `<g transform="translate(6 -48) rotate(-8)"><rect x="-23" y="-46" width="46" height="88" rx="9" fill="#23262e" stroke="${LINE}" stroke-width="3"/><circle cx="-11" cy="-33" r="6" fill="#4b5163"/><circle cx="4" cy="-33" r="6" fill="#4b5163"/></g>`,
    racket: `<g transform="translate(16 -44)"><path d="M0 40L0 -76" stroke="#23262e" stroke-width="12" stroke-linecap="round"/><ellipse cx="0" cy="-134" rx="40" ry="58" fill="rgba(255,255,255,.35)" stroke="#c43a3a" stroke-width="9"/><path d="M-20 -180V-88M0 -190V-78M20 -180V-88M-36 -156H36M-38 -134H38M-36 -112H36" stroke="#fff" stroke-width="2.200"/></g>`,
    oar: `<g transform="translate(16 -36)"><path d="M0 320L0 -320" stroke="#d9b27a" stroke-width="13" stroke-linecap="round"/><path d="M-18 -470C-22 -400 -16 -340 -6 -312L6 -312C18 -340 22 -410 18 -470Z" fill="#1d3f86" stroke="${LINE}" stroke-width="3"/><path d="M-19 -440L19 -440L19 -414L-20 -414Z" fill="#fff"/></g>`,
    mic: `<g transform="translate(16 -48)"><path d="M0 44L0 -20" stroke="#2b2d36" stroke-width="15" stroke-linecap="round"/><circle cx="0" cy="-36" r="19" fill="#8a90a2" stroke="${LINE}" stroke-width="3"/><path d="M-16 -42h32M-18 -34h36M-14 -26h28" stroke="#565c6d" stroke-width="2"/></g>`,
    fries: `<g transform="translate(17 -40)"><path d="M-16 -20L-20 -58M-6 -20L-7 -68M4 -20L6 -62M13 -20L20 -56" stroke="#f3c84a" stroke-width="9" stroke-linecap="round"/><path d="M-26 -32L26 -32L18 30L-18 30Z" fill="#d6392f" stroke="${LINE}" stroke-width="3"/><path d="M-10 -8h20" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`,
    ball: `<g transform="translate(6 -76)"><circle r="46" fill="#2f55b8" stroke="${LINE}" stroke-width="3.500"/><path d="M-34 -28C-12 -12 -12 14 -34 30M34 -28C12 -12 12 14 34 30" stroke="#6f90e4" stroke-width="3" fill="none"/><ellipse cx="-12" cy="-22" rx="12" ry="7" fill="#fff" opacity=".45"/></g>`,
    ring: `<g transform="translate(18 -62)"><path d="M-26 0h52v26a6 6 0 0 1 -6 6h-40a6 6 0 0 1 -6 -6z" fill="#7c2740" stroke="${LINE}" stroke-width="3"/><path d="M-26 0C-26 -34 26 -34 26 0Z" fill="#94334f" stroke="${LINE}" stroke-width="3"/><path d="M0 -26l10 8l-10 14l-10 -14z" fill="#bff1ff" stroke="#5bb3d6" stroke-width="2"/></g>`,
    flowers: `<g transform="translate(16 -44)"><path d="M0 60L-14 -20M0 60L14 -20M0 60L0 -30" stroke="#4d8a4a" stroke-width="6"/><path d="M-30 -10L30 -10L8 54L-8 54Z" fill="#f6e4ef" stroke="${LINE}" stroke-width="3"/>${[[-24, -26], [0, -40], [24, -26], [-10, -16], [13, -14]].map((p, i) => `<g transform="translate(${p})"><circle r="15" fill="${['#e8456f', '#ff7fa3', '#e8456f', '#ffb3c8', '#ff7fa3'][i]}" stroke="${LINE}" stroke-width="2.5"/><path d="M-6 0a6 6 0 1 1 6 6" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/></g>`).join('')}</g>`,
    clipboard: `<g transform="translate(6 -58)"><rect x="-38" y="-52" width="76" height="98" rx="6" fill="#a8703d" stroke="${LINE}" stroke-width="3"/><rect x="-31" y="-42" width="62" height="82" fill="#fff"/><path d="M-22 -26h44M-22 -10h44M-22 6h30M-22 22h38" stroke="#9aa2b4" stroke-width="4"/><rect x="-14" y="-60" width="28" height="14" rx="4" fill="#c7ccd8" stroke="${LINE}" stroke-width="2.5"/></g>`
  };

  /* ---------- arms ---------- */
  function ik(S, W, L1, L2, dir) {
    let dx = W[0] - S[0], dy = W[1] - S[1], d = Math.hypot(dx, dy) || 1;
    const max = L1 + L2 - 2, min = Math.abs(L1 - L2) + 30;
    let w = W;
    if (d > max) { w = [S[0] + dx / d * max, S[1] + dy / d * max]; d = max; dx = w[0] - S[0]; dy = w[1] - S[1]; }
    const dd = Math.max(d, min), a = (L1 * L1 - L2 * L2 + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const mx = S[0] + dx / d * a, my = S[1] + dy / d * a, px = -dy / d * h, py = dx / d * h;
    const c1 = [mx + px, my + py], c2 = [mx - px, my - py];
    const sc = c => c[1] * 1 + (c[0] - S[0]) * dir * 1.1; // elbows drop and point outward
    return { e: sc(c1) > sc(c2) ? c1 : c2, w };
  }
  function taper(a, b, wa, wb) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
    return [[a[0] + nx * wa, a[1] + ny * wa], [b[0] + nx * wb, b[1] + ny * wb], [b[0] - nx * wb, b[1] - ny * wb], [a[0] - nx * wa, a[1] - ny * wa]];
  }
  const closed = p => poly(p) + 'Z';
  /* Returns {low, high}: upper arm (behind the hair) and forearm + hand (in front of everything). */
  function arm(o) { // o: {S, dir, h:{x,y,rot,s,shape,view,sx,item}, L1, L2, w:[shoulder,elbow,wrist], look:{base,shade,cuff,pat}, skin, nails}
    const h = o.h, s = (h.s || 1) * (o.hs || 1.12), r = (h.rot || 0) * Math.PI / 180;
    const off = 34 * s, W = [h.x - Math.sin(r) * off, h.y + Math.cos(r) * off];
    const k = ik(o.S, W, o.L1, o.L2, o.dir), e = k.e, w = o.w, c = o.look;
    const wr = [k.w[0], k.w[1]];
    const up = taper(o.S, e, w[0], w[1]), fo = taper(e, wr, w[1], w[2]);
    const dl = Math.hypot(wr[0] - e[0], wr[1] - e[1]) || 1, ux = (wr[0] - e[0]) / dl, uy = (wr[1] - e[1]) / dl;
    const cuffA = [wr[0] - ux * 20, wr[1] - uy * 20], cuffB = [wr[0] + ux * 2, wr[1] + uy * 2];
    const L = `stroke="${LINE}" stroke-width="6" stroke-linejoin="round"`;
    const shadeSide = (p, f) => { // strip along the lower edge
      const mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], low = (p[0][1] + p[1][1]) > (p[2][1] + p[3][1]) || (Math.abs((p[0][1] + p[1][1]) - (p[2][1] + p[3][1])) < 12 && o.dir * (p[0][0] - p[3][0]) < 0);
      const A = low ? p[0] : p[3], B = low ? p[1] : p[2], C = low ? p[2] : p[1], D = low ? p[3] : p[0];
      return closed([A, B, mid(B, C, f), mid(A, D, f)]);
    };
    const pat = q => c.pat ? `<path d="${q}" fill="url(#${c.pat})"/>` : '';
    let low = `<path d="${closed(up)}" ${L} fill="${c.base}"/><circle cx="${n(o.S[0])}" cy="${n(o.S[1])}" r="${w[0]}" ${L} fill="${c.base}"/><circle cx="${n(e[0])}" cy="${n(e[1])}" r="${w[1]}" ${L} fill="${c.base}"/>`
      + `<path d="${closed(up)}" fill="${c.base}"/><circle cx="${n(o.S[0])}" cy="${n(o.S[1])}" r="${w[0]}" fill="${c.base}"/><circle cx="${n(o.S[0] - o.dir * 16)}" cy="${n(o.S[1] - 1)}" r="${w[0] - 5}" fill="${c.base}"/>${pat(closed(up))}<path d="${shadeSide(up, .24)}" fill="${c.shade}" opacity=".6"/>`;
    const eb = [e[0] - (e[0] - o.S[0]) / o.L1 * 26, e[1] - (e[1] - o.S[1]) / o.L1 * 26];
    let high = `<path d="${closed(fo)}" ${L} fill="${c.base}"/><circle cx="${n(e[0])}" cy="${n(e[1])}" r="${w[1] - 1}" fill="${c.base}"/><path d="${closed(taper(e, eb, w[1] - 2, w[1] - 2))}" fill="${c.base}"/><path d="${closed(fo)}" fill="${c.base}"/>${pat(closed(fo))}`
      + `<path d="${shadeSide(fo, .24)}" fill="${c.shade}" opacity=".6"/><path d="M${n(e[0] - w[1] * .5)} ${n(e[1] - 6)}q${n(w[1] * .5)} 9 ${n(w[1])} 1" stroke="${LINE}" stroke-width="2.5" opacity=".35" fill="none"/>`;
    const hand = `<g transform="translate(${n(wr[0])} ${n(wr[1])}) rotate(${n(h.rot || 0)}) scale(${n(s * 100) / 100 * (h.sx || 1) * (((h.view === 'back') !== (o.dir > 0)) ? -1 : 1)} ${n(s * 100) / 100})">`;
    const item = h.item ? `<g transform="translate(${n(wr[0])} ${n(wr[1])}) rotate(${n((h.rot || 0) + (h.ir || 0))}) scale(${n(s * 100) / 100})">${PROPS[h.item] || ''}</g>` : '';
    const cuffW = w[2] + 2;
    const cuff = c.cuff === 'none' ? '' : `<path d="${closed(taper(cuffA, cuffB, cuffW, cuffW - 2))}" ${L} stroke-width="4" fill="${c.cuff || c.shade}"/>`;
    high = (h.behind ? high : '') + (h.item && !h.front ? item : '') + hand + handSVG(h.shape || 'rest', h.view, o.skin, o.nails) + '</g>' + (h.behind ? '' : high) + cuff + (h.item && h.front ? item : '');
    if (h.hide) high = `<path d="${closed(fo)}" ${L} fill="${c.base}"/><circle cx="${n(e[0])}" cy="${n(e[1])}" r="${w[1] - 1}" fill="${c.base}"/><path d="${closed(taper(e, eb, w[1] - 2, w[1] - 2))}" fill="${c.base}"/><path d="${closed(fo)}" fill="${c.base}"/>${pat(closed(fo))}<path d="${shadeSide(fo, .24)}" fill="${c.shade}" opacity=".6"/>`;
    return { low, high };
  }

  const M = f => { const r = Object.assign({}, f); r.x = 600 - f.x; r.rot = -(f.rot || 0); return r; }; // mirror for the other hand

  /* ---------- everyday poses ---------- */
  const down = { x: 166, y: 776, rot: 182, shape: 'rest', view: 'back' };
  const POSES = {
    idle: { R: down, L: M(down) },
    flask: { R: { x: 232, y: 500, rot: 6, shape: 'grip', item: 'flask' }, L: M(down) },
    dumbbell: { R: { x: 150, y: 330, rot: 4, shape: 'grip', item: 'dumbbell' }, L: M(down) },
    rose: { R: { x: 236, y: 520, rot: 8, shape: 'grip', item: 'rose' }, L: M(down) },
    papers: { R: { x: 246, y: 580, rot: 8, shape: 'S', view: 'back', item: 'papers' }, L: M(down) },
    shake: { R: { x: 226, y: 500, rot: 6, shape: 'grip', item: 'shake' }, L: M(down) },
    gavel: { R: { x: 190, y: 430, rot: -14, shape: 'grip', item: 'gavel' }, L: M(down) },
    fan: { R: { x: 226, y: 400, rot: -8, shape: 'grip', item: 'fan' }, L: M(down) },
    book: { R: { x: 250, y: 590, rot: 8, shape: 'S', view: 'back', item: 'book' }, L: M(down) },
    candle: { R: { x: 250, y: 540, rot: 0, shape: 'grip', item: 'candle' }, L: M(down) },
    nuggets: { R: { x: 214, y: 520, rot: 0, shape: 'grip', item: 'nuggets' }, L: M(down) },
    flex: { R: { x: 138, y: 270, rot: 24, shape: 'S', view: 'back', s: 1.1 }, L: { x: 462, y: 270, rot: -24, shape: 'S', view: 'back', s: 1.1 } },
    cheer: { R: { x: 142, y: 190, rot: -8, shape: 'five', s: 1.1 }, L: { x: 458, y: 190, rot: 8, shape: 'five', s: 1.1 } },
    peace: { R: { x: 158, y: 330, rot: -6, shape: 'V', s: 1.15 }, L: M(down) },
    pocket: { R: down, L: { x: 388, y: 742, rot: 214, shape: 'S', view: 'back', hide: 1 } },
    pockets: { R: { x: 212, y: 742, rot: 146, shape: 'S', hide: 1 }, L: { x: 388, y: 742, rot: 214, shape: 'S', hide: 1 } },
    hip: { R: { x: 196, y: 640, rot: 128, shape: 'S', view: 'back' }, L: M(down) },
    think: { R: { x: 262, y: 366, rot: 18, shape: 'one', view: 'back' }, L: { x: 330, y: 596, rot: -74, shape: 'S', view: 'back' } },
    wave: { R: { x: 150, y: 306, rot: -10, shape: 'five', s: 1.1 }, L: M(down) },
    shrug: { R: { x: 122, y: 548, rot: -34, shape: 'five' }, L: { x: 478, y: 548, rot: 34, shape: 'five' } },
    open: { R: { x: 176, y: 640, rot: -78, shape: 'five' }, L: { x: 372, y: 560, rot: 28, shape: 'five', view: 'palm' } },
    cup: { R: { x: 232, y: 508, rot: 6, shape: 'grip', item: 'coffee' }, L: M(down) },
    phone: { R: { x: 238, y: 500, rot: 12, shape: 'S', view: 'back', item: 'phone' }, L: M(down) },
    fist: { R: { x: 170, y: 372, rot: 4, shape: 'S', s: 1.1 }, L: M(down) },
    point: { R: { x: 168, y: 356, rot: -6, shape: 'one', s: 1.1 }, L: M(down) },
    heart: { R: { x: 284, y: 510, rot: 62, shape: 'flat', view: 'back' }, L: M(down) },
    face: { R: { x: 250, y: 288, rot: 24, shape: 'five', view: 'back' }, L: M(down) },
    panic: { R: { x: 186, y: 196, rot: 24, shape: 'claw', view: 'back' }, L: { x: 414, y: 196, rot: -24, shape: 'claw', view: 'back' } },
    hold: { R: { x: 262, y: 566, rot: 34, shape: 'S', view: 'back' }, L: { x: 338, y: 566, rot: -34, shape: 'S', view: 'back' } },
    crossed: { R: { x: 372, y: 566, rot: 78, shape: 'flat', view: 'back' }, L: { x: 226, y: 590, rot: -82, shape: 'flat', view: 'back', hide: 1 } },
    racket: { R: { x: 152, y: 560, rot: -16, shape: 'grip', item: 'racket' }, L: M(down) },
    oar: { R: { x: 122, y: 590, rot: 4, shape: 'grip', item: 'oar' }, L: M(down) },
    mic: { R: { x: 252, y: 424, rot: 16, shape: 'grip', item: 'mic' }, L: { x: 462, y: 520, rot: 30, shape: 'five' } },
    matcha: { R: { x: 232, y: 508, rot: 6, shape: 'grip', item: 'matcha' }, L: M(down) },
    fries: { R: { x: 236, y: 512, rot: 8, shape: 'grip', item: 'fries' }, L: M(down) },
    ball: { R: { x: 176, y: 560, rot: -10, shape: 'claw', item: 'ball' }, L: M(down) },
    ring: { R: { x: 262, y: 520, rot: 14, shape: 'grip', item: 'ring' }, L: M(down) },
    flowers: { R: { x: 238, y: 540, rot: 6, shape: 'grip', item: 'flowers' }, L: M(down) },
    clipboard: { R: { x: 250, y: 590, rot: 10, shape: 'S', view: 'back', item: 'clipboard' }, L: M(down) },
    ily: { R: { x: 176, y: 330, rot: -4, shape: 'ILY', s: 1.15 }, L: M(down) }
  };
  const DOWN = { R: down, L: M(down) };

  G.Hands = { handSVG, arm, POSES, SHAPES, LINE };
})(typeof window !== 'undefined' ? window : globalThis);
