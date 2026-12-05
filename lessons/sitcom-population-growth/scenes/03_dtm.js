/* Scene 3: The Demographic Transition Model (DTM).
   Showpiece: Full 5-stage animated SVG DTM (blue birth rate, red death rate, shaded natural increase gap,
   dashed purple total population curve, sliding stage spotlight), plus England 1750 discovery, Warren Thompson 1929,
   Happy Elephants Love Lazy Days mnemonic, 3-mark Stage 2 exam answer, Country P worked example, and 5 DTM limitations. */
scene('dtm', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('monsoon'); d.who('atlas'); d.who('compass');

  /* ---------- 1. England 1750 vs Today ('eng') ---------- */
  const engClean = geoCompare(d.fg,
    { title: 'ENGLAND 1750', body: '**High** birth rate\n**High** death rate\n→ Slow growth', col: GEO.amber },
    { title: 'ENGLAND TODAY', body: '**Low** birth rate\n**Low** death rate\n→ Slow growth again!\n**Boomed in between!**', col: GEO.sky },
    { w: 690 }
  );

  /* ---------- 2. Death Rate Fell First ('idea') ---------- */
  const ideaCard = geoCard(d.fg, '**THE DEATH RATE FELL FIRST!**\nClean water & medicine save lives **straight away**.\nBirth rates drop a generation later.\n→ **Demographic Transition Model (DTM)** · Warren Thompson, **1929**', { w: 690, size: 27, tab: 'THE BIG IDEA', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 3. Five-Stage Mnemonic ('mnem') ---------- */
  const mnemG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, mnemG);
  T(mnemG, 0, -190, 'HAPPY ELEPHANTS LOVE LAZY DAYS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const mnemRows = [
    ['1', 'H', '**High stationary**  (high BR, high DR)', GEO.sky],
    ['2', 'E', '**Early expanding**  (DR falls fast!)', GEO.emerald],
    ['3', 'L', '**Late expanding**  (BR falls fast!)', GEO.amber],
    ['4', 'L', '**Low stationary**  (low BR, low DR)', GEO.violet],
    ['5', 'D', '**Declining**  (BR drops below DR!)', GEO.rose],
  ].map(([num, ch, txt, col], i) => {
    const rg = G(mnemG); tr(rg, 0, -130 + i * 78);
    E('rect', { x: -318, y: -28, width: 636, height: 60, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('circle', { cx: -282, cy: 2, r: 21, fill: col }, rg);
    T(rg, -282, 10, ch, { size: 24, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(rg, -245, 9, `Stage ${num}: ` + txt, { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return rg;
  });

  /* ---------- 4. Full Animated 5-Stage DTM SVG ('st12', 'st3', 'gap', 'st45') ---------- */
  const dtmG = G(d.fg);
  E('rect', { x: -348, y: -242, width: 696, height: 484, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.sky, 'stroke-width': 4 }, dtmG);
  T(dtmG, 0, -200, 'THE DEMOGRAPHIC TRANSITION MODEL (5 STAGES)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Plot region: x = -265..+285 (5 stages × 110 px), y = +112..-118 (230 px => 0..50 per 1,000)
  const dx0 = -265, sw = 110, dy0 = 112, dh = 230;
  const pxS = s => dx0 + s * sw;          // s in [0..5]
  const pyR = r => dy0 - (r / 50) * dh;   // r in [0..50]

  // Sliding stage spotlight rectangle
  const spot = E('rect', { x: dx0, y: dy0 - dh - 44, width: sw * 2, height: dh + 78, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: '#FFE45C', 'stroke-width': 2.5 }, dtmG);

  // Stage dividers & headers
  const stNames = [
    ['Stage 1', 'High stat.', 'none today'],
    ['Stage 2', 'Early exp.', 'Niger'],
    ['Stage 3', 'Late exp.', 'India'],
    ['Stage 4', 'Low stat.', 'UK, USA'],
    ['Stage 5', 'Declining', 'Japan'],
  ];
  for (let i = 1; i < 5; i++) {
    E('line', { x1: pxS(i), y1: dy0 - dh - 36, x2: pxS(i), y2: dy0, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, dtmG);
  }
  stNames.forEach(([sTop, sSub, ex], i) => {
    const cx = pxS(i + 0.5);
    T(dtmG, cx, dy0 - dh - 26, sTop, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(dtmG, cx, dy0 - dh - 6, sSub, { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    T(dtmG, cx, dy0 + 26, ex, { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });

  // Shaded natural increase polygon across Stages 2 & 3
  const niPoly = E('polygon', {
    points: [
      [pxS(1), pyR(40)], [pxS(1.5), pyR(40)], [pxS(2), pyR(39)], [pxS(2.5), pyR(30)], [pxS(3), pyR(15)],
      [pxS(3), pyR(10)], [pxS(2.5), pyR(12)], [pxS(2), pyR(15)], [pxS(1.5), pyR(22)], [pxS(1), pyR(37)],
    ].map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '),
    fill: '#F43F5E', opacity: 0.42,
  }, dtmG);
  const niLbl = T(dtmG, pxS(2.0), pyR(26), 'Natural\nincrease', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 21 });

  // Axes
  E('path', { d: `M${dx0},${dy0 - dh} L${dx0},${dy0} L${pxS(5)},${dy0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, dtmG);
  [[0, '0'], [25, '25'], [50, '50']].forEach(([v, l]) => T(dtmG, dx0 - 10, pyR(v) + 6, l, { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
  T(dtmG, dx0 - 38, dy0 - dh / 2, 'Rate / 1,000', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB }).setAttribute('transform', `rotate(-90 ${dx0 - 38} ${dy0 - dh / 2})`);

  // Birth rate (blue), Death rate (red), Total population (dashed violet)
  const brPts = [[0, 38], [0.25, 42], [0.5, 37], [0.75, 41], [1, 40], [1.5, 40], [2, 39], [2.5, 30], [3, 15], [3.35, 13], [3.65, 15], [4, 13], [4.5, 9], [5, 7]];
  const drPts = [[0, 36], [0.25, 40], [0.5, 34], [0.75, 39], [1, 37], [1.5, 22], [2, 15], [2.5, 12], [3, 10], [3.5, 10], [4, 10], [4.5, 12], [5, 13]];
  const tpPts = [[0, 4], [1, 5], [1.5, 8], [2, 15], [2.5, 25], [3, 34], [3.5, 40], [4, 42], [4.5, 41], [5, 39]];
  const toD = arr => 'M' + arr.map(([s, r]) => `${pxS(s).toFixed(1)},${pyR(r).toFixed(1)}`).join(' L');

  E('path', { d: toD(brPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, dtmG);
  E('path', { d: toD(drPts), fill: 'none', stroke: '#F87171', 'stroke-width': 4.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, dtmG);
  E('path', { d: toD(tpPts), fill: 'none', stroke: '#C084FC', 'stroke-width': 4, 'stroke-dasharray': '9 6', 'stroke-linecap': 'round' }, dtmG);

  // Legend row
  E('line', { x1: -260, y1: 170, x2: -228, y2: 170, stroke: '#38BDF8', 'stroke-width': 4.5 }, dtmG);
  T(dtmG, -220, 176, 'Birth rate', { size: 19, weight: 700, fill: '#BAE6FD', font: FB });
  E('line', { x1: -80, y1: 170, x2: -48, y2: 170, stroke: '#F87171', 'stroke-width': 4.5 }, dtmG);
  T(dtmG, -40, 176, 'Death rate', { size: 19, weight: 700, fill: '#FECACA', font: FB });
  E('line', { x1: 100, y1: 170, x2: 132, y2: 170, stroke: '#C084FC', 'stroke-width': 4, 'stroke-dasharray': '7 4' }, dtmG);
  T(dtmG, 140, 176, 'Total pop.', { size: 19, weight: 700, fill: '#E9D5FF', font: FB });

  // Dynamic note banner at bottom of DTM card
  const dtmNote = T(dtmG, 0, 214, '', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* ---------- 5. Stage 2 3-Mark Exam Answer ('why2') ---------- */
  const why2Steps = geoSteps(d.fg, 'STAGE 2: EXPLAIN FALLING DEATHS [3 MARKS]', [
    '**Clean water & sanitation** → cuts **cholera** deaths',
    '**Vaccines & clinics** → lower **infant mortality**',
    '**Better farming** → fewer **famines** & better nutrition',
  ], { w: 710, stroke: GEO.emerald });

  /* ---------- 6. Country P Worked Example ('exP') ---------- */
  const exPCard = geoCard(d.fg, '**SPOT THE STAGE: COUNTRY P**\n• Birth rate = **41** per 1,000 (high & steady)\n• Death rate = **11** (halved from **22** twenty years ago!)\n• RNI = (41 − 11) ÷ 10 = **+3.0%/yr**\n→ **STAGE 2 (Early expanding)**!', { w: 690, size: 27, tab: 'WORKED EXAMPLE', tabCol: '#0284C7', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 7. Five DTM Limitations ('limit') ---------- */
  const limG = G(d.fg);
  E('rect', { x: -348, y: -242, width: 696, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, limG);
  T(limG, 0, -198, 'FIVE LIMITATIONS OF THE DTM', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const limRows = [
    ['1', 'Based on **Europe** — poorer nations may differ', GEO.sky],
    ['2', 'Ignores **migration** (e.g. **Singapore** keeps growing!)', GEO.teal],
    ['3', '**Speed varies:** UK ~200 yrs vs **South Korea / SG** decades', GEO.amber],
    ['4', '**Policy & disease:** China One-Child (1980–2015), **HIV/AIDS**', GEO.rose],
    ['5', '**Stage 5** was added later — is there a Stage 6?', GEO.violet],
  ].map(([n, txt, col], i) => {
    const rg = G(limG); tr(rg, 0, -138 + i * 78);
    E('rect', { x: -322, y: -28, width: 644, height: 60, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('circle', { cx: -290, cy: 2, r: 19, fill: col }, rg);
    T(rg, -290, 9, n, { size: 21, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(rg, -258, 9, txt, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return rg;
  });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('idea') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.05, mood: 'happy', hand: 0.7 } } })
    .shot(at('mnem') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 465, s: 0.95, mood: 'happy', rain: 0.4 } } })
    .shot(at('st12') - 0.05, { set: 'field', cast: { atlas: { x: 200, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('why2') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('st3') - 0.05, { set: 'field', cast: { mr_lim: { x: 200, y: 495, s: 0.93, mood: 'happy', clip: 1 } } })
    .shot(at('gap') - 0.05, { set: 'field', cast: { compass: { x: 200, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('st45') - 0.05, { set: 'field', cast: { atlas: { x: 200, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('exP') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.05, mood: 'happy', hand: 0.8 } } })
    .shot(at('limit') - 0.05, { set: 'field', cast: { mr_lim: { x: 200, y: 495, s: 0.94, mood: 'deadpan', clip: 1 } } });

  d.pop(engClean, at('eng') + 0.06, end('eng') + 0.2, 775, 375);
  d.pop(ideaCard, at('idea') + 0.06, end('idea') + 0.2, 785, 365);
  d.pop(mnemG, at('mnem') + 0.06, end('mnem') + 0.2, 775, 385);
  d.pop(dtmG, at('st12') + 0.05, end('st12') + 0.2, 780, 385);
  d.pop(why2Steps, at('why2') + 0.06, end('why2') + 0.2, 785, 375);
  d.pop(exPCard, at('exP') + 0.06, end('exP') + 0.2, 785, 375);
  d.pop(limG, at('limit') + 0.06, end('limit') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    mnemRows.forEach((rg, i) => op(rg, P(t, mid('mnem', 0.14 + i * 0.16), 0.28, pop)));

    const w2 = t < at('why2') ? 0 : 1 + clamp((t - at('why2')) / Math.max(0.5, (end('why2') - at('why2')) * 0.72)) * 2.5;
    why2Steps.step(w2);

    // Re-show dtmG smoothly across st3, gap, st45!
    const dtm2On = t >= at('st3') - 0.02 && t <= end('st45') + 0.50;
    if (dtm2On) {
      geoOut(dtmG, t, at('st3') + 0.05, end('st45') + 0.2, 780, 385);
    }

    // Update spotlight & note on DTM graph
    if (t < at('why2')) {
      const s2 = P(t, mid('st12', 0.52), 0.45, ease);
      attr(spot, 'x', lerp(pxS(0), pxS(1), s2));
      attr(spot, 'width', sw);
      attr(niPoly, 'opacity', 0.35);
      setText(dtmNote, s2 < 0.5 ? 'Stage 1: High births & deaths → low, stable' : 'Stage 2: Death rate plummets! (e.g. Niger)');
    } else if (t < at('gap')) {
      attr(spot, 'x', pxS(2)); attr(spot, 'width', sw);
      attr(niPoly, 'opacity', 0.45);
      setText(dtmNote, 'Stage 3: Birth rate falls fast (schools, cities, contraception)');
    } else if (t < at('st45')) {
      attr(spot, 'x', pxS(1)); attr(spot, 'width', sw * 2);
      attr(niPoly, 'opacity', 0.48 + 0.25 * wave(t, 0.9));
      setText(dtmNote, 'Death Departs first, Births Behind → Natural Increase Boom!');
    } else {
      const s5 = P(t, mid('st45', 0.48), 0.45, ease);
      attr(spot, 'x', lerp(pxS(3), pxS(4), s5));
      attr(spot, 'width', sw);
      attr(niPoly, 'opacity', 0.25);
      setText(dtmNote, s5 < 0.5 ? 'Stage 4: Both low → high, stable (UK, USA)' : 'Stage 5: Births < Deaths → natural decrease (Japan)');
    }
    op(niLbl, t >= at('gap') - 0.1 || t < at('why2') ? 1 : 0.85);

    limRows.forEach((rg, i) => op(rg, P(t, mid('limit', 0.04 + i * 0.15), 0.28, pop)));
  };
});
