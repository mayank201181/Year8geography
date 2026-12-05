/* Scene 3: The natural-increase gap & Demographic Transition Model (DTM Stages 1–5).
   SHOWPIECE: Full animated 5-stage DTM SVG chart with live-drawing Birth Rate (sky), Death Rate (coral),
   glowing Natural-Increase Gap polygon, dashed Total Population curve (violet), moving stage highlight band,
   example countries per stage, and an IGNORES MIGRATION! stamp on the limitations beat. */
scene('dtm', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('compass');

  /* ---------- SHOWPIECE: Persistent 5-Stage DTM Chart ---------- */
  const dtmG = G(d.fg);
  // panel size 720 x 510 centered at (785, 385) -> x: 425..1145, y: 130..640
  E('rect', { x: -360, y: -255, width: 720, height: 510, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.sky, 'stroke-width': 4 }, dtmG);
  T(dtmG, 0, -214, 'DEMOGRAPHIC TRANSITION MODEL (STAGES 1–5)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  // plot region: x0 = -285 .. +315 (width 600 => 5 stages x 120 px each), y0 = +130 (0/1000) .. -130 (50/1000) (height 260)
  const x0 = -285, sw = 120, y0 = 130, gh = 260;
  const xS = s => x0 + s * sw;          // s in 0..5
  const yR = r => y0 - (r / 50) * gh;   // r in 0..50 per 1,000

  // alternating stage tint bands + active highlight band
  for (let s = 0; s < 5; s++) {
    E('rect', { x: xS(s), y: y0 - gh, width: sw, height: gh, fill: s % 2 === 1 ? 'rgba(56,189,248,0.07)' : 'rgba(255,255,255,0.02)' }, dtmG);
  }
  const hiBand = E('rect', { x: xS(0), y: y0 - gh, width: sw, height: gh, fill: 'rgba(255,228,92,0.16)', stroke: '#FFE45C', 'stroke-width': 2.5 }, dtmG);
  op(hiBand, 0);

  // vertical dashed stage dividers + stage labels
  const stageMeta = [
    ['Stage 1', 'High\nstationary', 'none today'],
    ['Stage 2', 'Early\nexpanding', 'e.g. Niger'],
    ['Stage 3', 'Late\nexpanding', 'India, B’desh'],
    ['Stage 4', 'Low\nstationary', 'UK, USA'],
    ['Stage 5', 'Declining', 'e.g. Japan'],
  ];
  for (let s = 1; s < 5; s++) {
    E('line', { x1: xS(s), y1: y0 - gh, x2: xS(s), y2: y0, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, dtmG);
  }
  stageMeta.forEach(([st, sub, ex], s) => {
    const cx = xS(s) + sw / 2;
    T(dtmG, cx, -182, st, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(dtmG, cx, -162, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 15 });
    T(dtmG, cx, y0 + 24, ex, { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });

  // Y-axis labels
  [0, 25, 50].forEach(r => {
    E('line', { x1: x0, y1: yR(r), x2: x0 + 5 * sw, y2: yR(r), stroke: '#1E3A5F', 'stroke-width': 1.2 }, dtmG);
    T(dtmG, x0 - 10, yR(r) + 6, String(r), { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  const yLbl = T(dtmG, x0 - 46, yR(25), 'per 1,000', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  attr(yLbl, 'transform', `rotate(-90 ${x0 - 46} ${yR(25)})`);
  E('path', { d: `M${x0},${y0 - gh} L${x0},${y0} L${x0 + 5 * sw},${y0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, dtmG);

  // Natural-increase shaded gap polygon (Stages 2 & 3)
  const niPts = [
    [xS(1), yR(40)], [xS(1.5), yR(40)], [xS(2), yR(39)], [xS(2.5), yR(28)], [xS(3), yR(14)],
    [xS(3), yR(10)], [xS(2.5), yR(12)], [xS(2), yR(15)], [xS(1.5), yR(22)], [xS(1), yR(37)],
  ];
  const niPoly = E('polygon', { points: niPts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: '#22C55E', opacity: 0.32 }, dtmG);
  const niLbl = chip(dtmG, 'Natural increase gap!', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2, padX: 10, h: 28 });
  tr(niLbl, xS(2.05), yR(27));

  // Natural-decrease shaded sliver (Stage 5)
  const ndPts = [[xS(4), yR(11)], [xS(4.5), yR(9)], [xS(5), yR(7.5)], [xS(5), yR(12)], [xS(4.5), yR(11)], [xS(4), yR(10.5)]];
  const ndPoly = E('polygon', { points: ndPts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: '#EF4444', opacity: 0.42 }, dtmG);
  const ndLbl = chip(dtmG, 'Decrease', { size: 15, fill: '#7F1D1D', stroke: '#F87171', sw: 2, padX: 8, h: 24 });
  tr(ndLbl, xS(4.5), yR(17));

  // Curves (Birth rate blue, Death rate coral, Total population dashed violet)
  const brData = [[0, 38], [0.25, 42], [0.5, 37], [0.75, 41], [1.0, 40], [1.5, 40], [2.0, 39], [2.5, 28], [3.0, 14], [3.35, 12], [3.7, 13.5], [4.0, 11], [4.5, 9], [5.0, 7.5]];
  const drData = [[0, 36], [0.25, 40], [0.5, 34], [0.75, 39], [1.0, 37], [1.5, 22], [2.0, 15], [2.5, 12], [3.0, 10], [3.35, 11], [3.7, 10], [4.0, 10.5], [4.5, 11], [5.0, 12]];
  const tpData = [[0, 4], [1.0, 5], [1.5, 8], [2.0, 14], [2.5, 24], [3.0, 31], [3.5, 35], [4.0, 36.5], [4.5, 36], [5.0, 34]];

  const mkPath = (pts, stroke, w, dash) => E('path', {
    d: 'M' + pts.map(([s, r]) => `${xS(s).toFixed(1)},${yR(r).toFixed(1)}`).join(' L'),
    fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    'stroke-dasharray': dash || undefined,
  }, dtmG);

  const tpPath = mkPath(tpData, '#A78BFA', 4.5, '9 7');
  const brPath = mkPath(brData, '#38BDF8', 5);
  const drPath = mkPath(drData, '#F87171', 5);

  // Legend row
  const ly = 186;
  E('line', { x1: -285, y1: ly, x2: -245, y2: ly, stroke: '#38BDF8', 'stroke-width': 5 }, dtmG);
  T(dtmG, -236, ly + 6, 'Birth rate', { size: 18, weight: 700, fill: '#38BDF8', font: FB });
  E('line', { x1: -110, y1: ly, x2: -70, y2: ly, stroke: '#F87171', 'stroke-width': 5 }, dtmG);
  T(dtmG, -61, ly + 6, 'Death rate', { size: 18, weight: 700, fill: '#F87171', font: FB });
  E('line', { x1: 72, y1: ly, x2: 112, y2: ly, stroke: '#A78BFA', 'stroke-width': 4.5, 'stroke-dasharray': '8 6' }, dtmG);
  T(dtmG, 121, ly + 6, 'Total population', { size: 18, weight: 700, fill: '#C4B5FD', font: FB });

  // Dynamic bottom caption bar inside DTM panel
  const noteText = T(dtmG, 0, 228, 'Warren Thompson (1929) · Tracks births, deaths & total population', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Limitations card & stamp on 'limits'
  const limCard = geoCard(d.fg, '**DTM Limitations:**\n• Built on **Europe’s** history — poorer countries may differ\n• Speed varies: **UK ~200 yrs** vs **South Korea** in decades\n• **IGNORES MIGRATION** (why Singapore still grows!)', { w: 690, size: 26, tab: 'MODEL LIMITS', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });
  const migStamp = geoStamp(d.fg, 'IGNORES MIGRATION!', '#EF4444');

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 195, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('s1') - 0.05, { set: 'field', cast: { atlas: { x: 195, y: 485, s: 0.94, mood: 'neutral' } } })
    .shot(at('s2') - 0.05, { set: 'field', cast: { maya: { x: 195, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('s3') - 0.05, { set: 'field', cast: { atlas: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('s4') - 0.05, { set: 'field', cast: { compass: { x: 195, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('s5') - 0.05, { set: 'field', cast: { mr_lim: { x: 195, y: 495, s: 0.94, mood: 'deadpan', clip: 1 } } })
    .shot(at('limits') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.04, mood: 'annoyed' } } });

  d.pop(dtmG, at('intro') + 0.05, at('limits') - 0.08, 785, 385);
  d.pop(limCard, at('limits') + 0.06, end('limits') + 0.25, 785, 320);

  // Measure curve lengths once via pathLength=1 trick (set after creation)
  [brPath, drPath].forEach(p => { attr(p, 'pathLength', 1); attr(p, 'stroke-dasharray', '1 1'); });

  return t => {
    d.upd(t);
    // Progressive curve reveal across stages intro -> s5
    let frac = 0.0;
    if (t >= at('s5')) frac = lerp(0.80, 1.0, P(t, at('s5'), 1.6, easeOut));
    else if (t >= at('s4')) frac = lerp(0.60, 0.80, P(t, at('s4'), 1.3, easeOut));
    else if (t >= at('s3')) frac = lerp(0.40, 0.60, P(t, at('s3'), 1.4, easeOut));
    else if (t >= at('s2')) frac = lerp(0.20, 0.40, P(t, at('s2'), 1.4, easeOut));
    else if (t >= at('s1')) frac = lerp(0.02, 0.20, P(t, at('s1'), 1.2, easeOut));
    else frac = lerp(0.0, 0.02, P(t, at('intro'), 0.8, easeOut));

    brPath.setAttribute('stroke-dashoffset', (1 - frac).toFixed(4));
    drPath.setAttribute('stroke-dashoffset', (1 - frac).toFixed(4));
    op(tpPath, P(t, at('s1') + 0.4, 0.8, linear));

    // Shaded gaps
    const niOp = P(t, mid('s2', 0.25), 0.5, easeOut);
    op(niPoly, niOp * 0.36); op(niLbl, niOp);
    const ndOp = P(t, mid('s5', 0.25), 0.5, easeOut);
    op(ndPoly, ndOp * 0.48); op(ndLbl, ndOp);

    // Stage highlight band + dynamic note
    let activeS = -1, note = 'Warren Thompson (1929) · Births, deaths & total population';
    if (t >= at('s5')) { activeS = 4; note = 'Stage 5: Births dip below deaths → natural decrease (Japan)'; }
    else if (t >= at('s4')) { activeS = 3; note = 'Stage 4: Both rates low → high, stable population (UK, USA)'; }
    else if (t >= at('s3')) { activeS = 2; note = 'Stage 3: Birth rate plunges (Girls, Pills, Bills, Cities)'; }
    else if (t >= at('s2')) { activeS = 1; note = 'Stage 2: Death rate plunges first → huge natural-increase gap!'; }
    else if (t >= at('s1')) { activeS = 0; note = 'Stage 1: High fluctuating rates → low, stable population'; }
    if (activeS >= 0) { op(hiBand, 1); attr(hiBand, 'x', xS(activeS)); }
    else op(hiBand, 0);
    setText(noteText, note);

    // Stamp on 'limits'
    const stOn = win(t, mid('limits', 0.55), end('limits') + 0.25, 0.15);
    tr(migStamp, 785, 555);
    migStamp.set(stOn > 0 ? P(t, mid('limits', 0.55), 0.4, linear) : 0);
    if (stOn <= 0.01) op(migStamp, 0);
  };
});
