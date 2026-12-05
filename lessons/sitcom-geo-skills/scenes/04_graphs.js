/* Scene 4: Reading graphs & charts.
   Custom animated World Population J-curve (1804–2022, 1 bn to 8 bn), 4-tile graph chooser, mini climate graph,
   Choropleth vs Proportional Symbol geoCompare, ruler/small-square confessional, calculation geoSteps,
   percentage change + DIVIDE BY OLD stamp, and side-by-side 0-baseline vs cut-off y-axis SVG. */
scene('graphs', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('monsoon'); d.who('maya'); d.who('compass');

  /* ---------- Custom SVG: World Population J-Curve ('jcurve') ---------- */
  const jcG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, jcG);
  T(jcG, 0, -184, 'WORLD POPULATION J-CURVE  (UN milestones)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // plot area: x = -255..+285 (540 px => 1800..2040), y = +150..-140 (290 px => 0..9 bn)
  const gx0 = -255, gw = 540, gy0 = 150, gh = 290;
  const pxYr = yr => gx0 + (yr - 1800) / 240 * gw;
  const pyBn = bn => gy0 - (bn / 9) * gh;
  for (let b = 0; b <= 9; b += 3) {
    E('line', { x1: gx0, y1: pyBn(b), x2: gx0 + gw, y2: pyBn(b), stroke: '#1E3A5F', 'stroke-width': 1.5 }, jcG);
    T(jcG, gx0 - 14, pyBn(b) + 7, String(b) + ' bn', { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  }
  [1800, 1850, 1900, 1950, 2000].forEach(yr => {
    E('line', { x1: pxYr(yr), y1: gy0 - gh, x2: pxYr(yr), y2: gy0, stroke: '#1E3A5F', 'stroke-width': 1.2 }, jcG);
    T(jcG, pxYr(yr), gy0 + 28, String(yr), { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  E('path', { d: `M${gx0},${gy0 - gh} L${gx0},${gy0} L${gx0 + gw},${gy0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, jcG);

  const pts = [[1804, 1], [1927, 2], [1960, 3], [1974, 4], [1987, 5], [1999, 6], [2011, 7], [2022, 8]];
  const jPath = E('path', {
    d: 'M' + pts.map(([y, b]) => `${pxYr(y).toFixed(1)},${pyBn(b).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, jcG);
  const jDots = pts.map(([y, b]) => E('circle', { cx: pxYr(y), cy: pyBn(b), r: 6.5, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2.5 }, jcG));
  const jLbl1 = chip(jcG, '1→2 bn: 123 yrs (1804–1927)', { size: 19, fill: '#1E3A5F', stroke: '#38BDF8', sw: 2, padX: 11, h: 32 }); tr(jLbl1, -92, 62);
  const jLbl2 = chip(jcG, '7→8 bn: 11 yrs! (2011–2022)', { size: 19, fill: '#7F1D1D', stroke: '#F87171', sw: 2.5, padX: 11, h: 32 }); tr(jLbl2, 118, -112);

  /* ---------- 4-Tile Graph Chooser ('pick1') ---------- */
  const pickG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, pickG);
  T(pickG, 0, -178, 'MATCH THE GRAPH TO THE DATA', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const tiles = [
    [-162, -62, 'BAR CHART', 'Separate categories\n(rainfall, visitors)', GEO.sky],
    [162, -62, 'LINE GRAPH', 'Continuous change\nover time', GEO.emerald],
    [-162, 108, 'PIE CHART', 'Parts of a whole (%)\n**1% = 3.6°** (360° total)', GEO.amber],
    [162, 108, 'SCATTER GRAPH', 'Relationship of 2 variables\n**Correlation ≠ cause!**', GEO.rose],
  ].map(([tx, ty, title, desc, col]) => {
    const tg = G(pickG); tr(tg, tx, ty);
    E('rect', { x: -148, y: -74, width: 296, height: 148, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -34, title, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 8, desc, { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 29 });
    return tg;
  });

  /* ---------- Mini Climate Graph ('clim') ---------- */
  const climG = G(d.fg);
  E('rect', { x: -335, y: -220, width: 670, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, climG);
  T(climG, 0, -174, 'CLIMATE GRAPH  (TWO AXES!)', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const cx0 = -210, cy0 = 120, cw = 420, ch = 225;
  E('rect', { x: cx0, y: cy0 - ch, width: cw, height: ch, fill: 'rgba(12,36,52,0.75)', stroke: '#334155', 'stroke-width': 2 }, climG);
  // 12 blue rainfall bars
  const rainH = [140, 105, 118, 125, 112, 96, 98, 105, 112, 128, 162, 185];
  rainH.forEach((h, i) => E('rect', { x: cx0 + 10 + i * 34, y: cy0 - h, width: 24, height: h, rx: 3, fill: '#38BDF8', opacity: 0.85 }, climG));
  // red temperature line
  const tempY = [164, 168, 172, 176, 180, 178, 175, 174, 175, 173, 168, 164];
  const tPts = tempY.map((v, i) => `${cx0 + 22 + i * 34},${cy0 - v}`).join(' L');
  E('path', { d: 'M' + tPts, fill: 'none', stroke: '#F87171', 'stroke-width': 5, 'stroke-linecap': 'round' }, climG);
  T(climG, cx0 - 14, cy0 - ch / 2, 'Rain\n(mm)', { size: 22, weight: 800, anchor: 'end', fill: '#38BDF8', lh: 26 });
  T(climG, cx0 + cw + 14, cy0 - ch / 2, 'Temp\n(°C)', { size: 22, weight: 800, anchor: 'start', fill: '#F87171', lh: 26 });
  T(climG, 0, 168, '**Blue bars** = rainfall (mm)   ·   **Red line** = temperature (°C)', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* ---------- Choropleth vs Proportional Symbol ('maps') ---------- */
  const cmpMaps = geoCompare(d.fg,
    { title: 'CHOROPLETH MAP', body: 'Shades **whole areas** (darker = higher)\ne.g. Singapore planning areas\nHides local differences inside areas', col: GEO.sky },
    { title: 'PROPORTIONAL SYMBOL', body: 'Sizes **symbols** by value\ne.g. circles on MRT interchanges\nAlways **read the key first!**', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- Ruler Tip ('ruler') ---------- */
  const rulerCard = geoCard(d.fg, '**Reading values accurately:**\n1. Use a **ruler** — straight up from the x-axis, straight across to the y-axis.\n2. Check what **one small square** is worth before writing!', { w: 660, size: 28, tab: 'PRECISION CHECK', tabCol: '#0284C7', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- Key Calculations ('calc') ---------- */
  const calcSteps = geoSteps(d.fg, 'KEY GRAPH CALCULATIONS', [
    '**Range** = highest − lowest',
    '**Mean** = total ÷ number of values',
    '**Change** = new − old',
    '**Rate** = change ÷ time  (1 bn ÷ 11 ≈ **91m/yr**)',
  ], { w: 720, stroke: GEO.emerald });

  /* ---------- Percentage Change ('pct') ---------- */
  const pctCard = geoCard(d.fg, '**% change = (new − old) ÷ old × 100**\n• 4 bn (1974) → 6 bn (1999):  2 ÷ 4 × 100 = **50%**\n• 3 bn (1960) → 8 bn (2022):  5 ÷ 3 × 100 = **166.7%**', { w: 700, size: 28, tab: 'PERCENTAGE CHANGE', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });
  const oldStamp = geoStamp(d.fg, 'DIVIDE BY OLD!', '#EF4444');

  /* ---------- Cut-off Y-Axis Comparison ('axis') ---------- */
  const axisG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, axisG);
  T(axisG, 0, -168, 'SAME DATA (1999–2022) — SPOT THE CUT-OFF AXIS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Left honest chart (y: 0..9)
  const drawMini = (ox, title, yLbls, ptsRel, strokeCol, badge) => {
    const mg = G(axisG); tr(mg, ox, 16);
    E('rect', { x: -135, y: -130, width: 270, height: 245, rx: 14, fill: '#0C2434', stroke: strokeCol, 'stroke-width': 3 }, mg);
    T(mg, 0, -96, title, { size: 21, weight: 800, anchor: 'middle', fill: strokeCol });
    E('path', { d: 'M-85,-64 L-85,68 L108,68', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2.5 }, mg);
    yLbls.forEach(([yy, txt]) => T(mg, -94, yy + 5, txt, { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB }));
    E('path', { d: 'M' + ptsRel.map(p => p.join(',')).join(' L'), fill: 'none', stroke: strokeCol, 'stroke-width': 5, 'stroke-linecap': 'round' }, mg);
    T(mg, 0, 100, badge, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  };
  drawMini(-165, 'Starts at 0 ✓', [[-60, '9'], [4, '4.5'], [68, '0']], [[-70, -18], [10, -32], [90, -47]], '#56D69B', 'Honest steady rise');
  drawMini(165, 'Cut-off at 6 bn ✗', [[-60, '8'], [4, '7'], [68, '6']], [[-70, 66], [10, 4], [90, -58]], '#F87171', 'Looks like a steep cliff!');

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('pick1') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('clim') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.95, mood: 'happy', rain: 0.8 } } })
    .shot(at('maps') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ruler') - 0.05, { conf: 'compass', cast: { compass: { x: 265, y: 445, s: 1.06, mood: 'smug' } } })
    .shot(at('calc') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('pct') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('axis') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'annoyed' } } });

  d.pop(jcG, at('jcurve') + 0.05, end('jcurve') + 0.2, 775, 385);
  d.pop(pickG, at('pick1') + 0.06, end('pick1') + 0.2, 775, 385);
  d.pop(climG, at('clim') + 0.06, end('clim') + 0.2, 775, 385);
  d.pop(cmpMaps, at('maps') + 0.06, end('maps') + 0.2, 775, 375);
  d.pop(rulerCard, at('ruler') + 0.06, end('ruler') + 0.2, 785, 365);
  d.pop(calcSteps, at('calc') + 0.06, end('calc') + 0.2, 775, 375);
  d.pop(pctCard, at('pct') + 0.06, end('pct') + 0.2, 775, 325);
  d.pop(axisG, at('axis') + 0.06, end('axis') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // J-curve draw animation
    const jp = P(t, at('jcurve') + 0.15, 2.2, easeOut);
    jPath.setAttribute('stroke-dashoffset', (1 - jp).toFixed(4));
    jDots.forEach((dt, i) => op(dt, P(t, at('jcurve') + 0.15 + i * 0.24, 0.25, pop)));
    op(jLbl1, P(t, mid('jcurve', 0.18), 0.35, pop));
    op(jLbl2, P(t, mid('jcurve', 0.56), 0.35, pop));
    // 4-tile chooser stagger
    tiles.forEach((tg, i) => op(tg, P(t, mid('pick1', 0.10 + i * 0.20), 0.3, pop)));
    // calcSteps reveal
    const cs = t < at('calc') ? 0 : 1 + clamp((t - at('calc')) / Math.max(0.5, (end('calc') - at('calc')) * 0.72)) * 3.5;
    calcSteps.step(cs);
    // DIVIDE BY OLD stamp during 'pct'
    const stOn = win(t, mid('pct', 0.65), end('pct') + 0.2, 0.15);
    tr(oldStamp, 775, 560);
    oldStamp.set(stOn > 0 ? P(t, mid('pct', 0.65), 0.4, linear) : 0);
    if (stOn <= 0.01) op(oldStamp, 0);
  };
});
