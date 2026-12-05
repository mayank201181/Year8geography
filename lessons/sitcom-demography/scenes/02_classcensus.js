/* Scene 2: Running a class census.
   Primary vs Secondary geoCompare, Class 8C open-question chaos + UNCOUNTABLE stamp, Closed question + no leading Q,
   Ethics geoSteps (PDPA 2012), Showpiece Class 8C five-bar-gate tally + animated bar chart, 3-Chart chooser,
   TEA + 8C siblings Mode/Median/Mean panel, and Marcus generalisation confessional + stamp. */
scene('classcensus', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.add('field', geoFieldBg(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Primary vs Secondary ('prim') ---------- */
  const primCmp = geoCompare(d.fg,
    { title: 'PRIMARY DATA', body: 'Collected **yourself**\ne.g. Class 8C travel census\nYou control the questions', col: GEO.emerald },
    { title: 'SECONDARY DATA', body: 'Published by **others**\ne.g. Singapore Census 2020\nHuge scale, ready-made', col: GEO.sky },
    { w: 700 }
  );

  /* ---------- 2. Class 8C open-question chaos ('chaos') ---------- */
  const chaosG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, chaosG);
  T(chaosG, 0, -166, 'OPEN QUESTION IN CLASS 8C (28 STUDENTS)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(chaosG, 0, -126, '“How do you get to school?”', { size: 26, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const bubbles = [
    [-80, 'WEI LING', '“MRT, then I walk.”', GEO.sky],
    [2, 'ARJUN', '“Mostly bus, sometimes Dad drives.”', GEO.amber],
    [84, 'ZARA', '“It depends.”', GEO.rose],
  ].map(([yy, who, quote, col]) => {
    const bg = G(chaosG); tr(bg, 0, yy);
    E('rect', { x: -312, y: -32, width: 624, height: 64, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, bg);
    T(bg, -290, -2, who, { size: 19, weight: 800, fill: col, font: FB });
    T(bg, -168, 6, quote, { size: 24, weight: 700, fill: '#FFFFFF' });
    return bg;
  });
  const uncntStamp = geoStamp(d.fg, 'UNCOUNTABLE!', '#EF4444');

  /* ---------- 3. Closed question fix ('closed') ---------- */
  const closedG = G(d.fg);
  E('rect', { x: -345, y: -232, width: 690, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, closedG);
  T(closedG, 0, -186, 'FIX: CLEAR CLOSED QUESTION (ONE TICK EACH)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(closedG, 0, -142, '“What is your **main** (longest) way to school?”', { size: 25, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  const opts = ['MRT', 'Bus', 'Car', 'School bus', 'Walk / cycle', 'Other'];
  opts.forEach((lbl, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const ox = -298 + col * 206, oy = -98 + row * 72;
    E('rect', { x: ox, y: oy, width: 186, height: 54, rx: 12, fill: '#12314A', stroke: GEO.sky, 'stroke-width': 2.5 }, closedG);
    E('rect', { x: ox + 14, y: oy + 14, width: 26, height: 26, rx: 5, fill: '#0A2233', stroke: '#FFFFFF', 'stroke-width': 2.5 }, closedG);
    if (i === 0) tr(tick(closedG, 9, '#56D69B'), ox + 27, oy + 27);
    T(closedG, ox + 52, oy + 35, lbl, { size: 21, weight: 700, fill: '#FFFFFF', font: FB });
  });
  T(closedG, 0, 74, '✓ Covers everyone   ·   ✓ No overlap   ·   ✓ Totals = 28', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const leadBox = G(closedG);
  E('rect', { x: -312, y: 108, width: 624, height: 94, rx: 14, fill: '#3B1D1D', stroke: GEO.coral, 'stroke-width': 3 }, leadBox);
  T(leadBox, 0, 146, '✗ AVOID LEADING QUESTIONS!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(leadBox, 0, 182, '“Don’t you agree cars are bad?”  →  Biases answers!', { size: 21, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  /* ---------- 4. Ethical data collection ('ethics') ---------- */
  const ethSteps = geoSteps(d.fg, 'COLLECT DATA ETHICALLY (PDPA 2012)', [
    '**Consent** — ask permission & let people skip questions',
    '**Anonymous** — no names on the survey sheet',
    '**No sensitive Qs** — skip exact address, income & health',
    '**Store safely** — follow Singapore’s **PDPA (2012)**',
  ], { w: 710, stroke: GEO.teal });

  /* ---------- 5. Showpiece: Class 8C Five-Bar-Gate Tally + Bar Chart ('tally') ---------- */
  const tallyG = G(d.fg);
  E('rect', { x: -360, y: -242, width: 720, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, tallyG);
  T(tallyG, 0, -198, 'CLASS 8C TRAVEL CENSUS  (28 STUDENTS)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left table: x -340..+28
  E('rect', { x: -340, y: -168, width: 372, height: 318, rx: 12, fill: '#0C2434', stroke: '#38BDF8', 'stroke-width': 2.5 }, tallyG);
  T(tallyG, -326, -138, 'Method', { size: 19, weight: 800, fill: '#BAE6FD', font: FB });
  T(tallyG, -172, -138, 'Tally', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(tallyG, -78, -138, 'No.', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(tallyG, -10, -138, '%', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('line', { x1: -340, y1: -126, x2: 32, y2: -126, stroke: '#334155', 'stroke-width': 2 }, tallyG);

  const data8C = [
    ['MRT', 9, '32.1%', GEO.sky],
    ['Bus', 7, '25.0%', GEO.emerald],
    ['Car', 6, '21.4%', GEO.amber],
    ['Sch. bus', 4, '14.3%', GEO.violet],
    ['Walk/cyc', 2, '7.1%', GEO.rose],
  ];
  const drawTally = (parent, x0, y0, n) => {
    let x = x0;
    for (let k = 0; k < n; k++) {
      const rem = k % 5;
      if (rem < 4) {
        E('line', { x1: x + rem * 7, y1: y0 - 11, x2: x + rem * 7, y2: y0 + 11, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, parent);
      } else {
        E('line', { x1: x - 3, y1: y0 + 9, x2: x + 24, y2: y0 - 9, stroke: '#FFE45C', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, parent);
        x += 34;
      }
    }
  };
  const bars8C = [];
  data8C.forEach(([lbl, cnt, pct, col], i) => {
    const ry = -96 + i * 44;
    E('line', { x1: -340, y1: ry + 18, x2: 32, y2: ry + 18, stroke: '#1E3A5F', 'stroke-width': 1.5 }, tallyG);
    T(tallyG, -326, ry + 6, lbl, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
    drawTally(tallyG, -214, ry - 1, cnt);
    T(tallyG, -78, ry + 6, String(cnt), { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(tallyG, -10, ry + 6, pct, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    // Right bar chart: bx from 66..336, baseline y = 116, max height = 230 (10 students)
    const bx = 78 + i * 52, maxH = (cnt / 10) * 230;
    const rect = E('rect', { x: bx, y: 116, width: 34, height: 0, rx: 5, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, tallyG);
    const valT = T(tallyG, bx + 17, 110 - maxH, String(cnt), { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tallyG, bx + 17, 140, lbl.slice(0, 4), { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    bars8C.push({ rect, valT, maxH });
  });
  E('line', { x1: 66, y1: -120, x2: 66, y2: 116, stroke: '#E2E8F0', 'stroke-width': 2.5 }, tallyG);
  E('line', { x1: 66, y1: 116, x2: 336, y2: 116, stroke: '#E2E8F0', 'stroke-width': 2.5 }, tallyG);
  T(tallyG, -326, 134, 'TOTAL', { size: 20, weight: 800, fill: GEO.gold });
  T(tallyG, -78, 134, '28', { size: 21, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(tallyG, -10, 134, '99.9%', { size: 18, weight: 800, anchor: 'middle', fill: GEO.gold, font: FB });
  const pctPill = chip(tallyG, 'MRT: 9 ÷ 28 × 100 = 32.1%   ·   Bus: 7 ÷ 28 × 100 = 25.0%  (rounding)', { size: 19, fill: '#12314A', stroke: GEO.teal, sw: 2.5, color: '#FFE45C' });
  tr(pctPill, 0, 198);

  /* ---------- 6. 3-Chart Chooser ('charts') ---------- */
  const chG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, chG);
  T(chG, 0, -172, 'CHOOSE THE RIGHT CHART', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const chartCards = [
    [-228, 'BAR CHART', 'Categories\nGaps between bars', GEO.sky, 'bar'],
    [0, 'PIE CHART', 'Parts of a whole\nfreq ÷ total × 360°', GEO.amber, 'pie'],
    [228, 'HISTOGRAM', 'Continuous (height)\nNO gaps!', GEO.emerald, 'hist'],
  ].map(([cx, title, desc, col, kind]) => {
    const cg = G(chG); tr(cg, cx, 24);
    E('rect', { x: -106, y: -156, width: 212, height: 312, rx: 16, fill: 'rgba(18,46,68,0.9)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -118, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    if (kind === 'bar') {
      E('path', { d: 'M-72,-78 V24 H76', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2.5 }, cg);
      [[ -58, 84], [-14, 62], [30, 44]].forEach(([bx, bh]) => E('rect', { x: bx, y: 24 - bh, width: 28, height: bh, rx: 3, fill: col }, cg));
    } else if (kind === 'pie') {
      E('circle', { cx: 0, cy: -26, r: 52, fill: '#38BDF8', stroke: '#0A2233', 'stroke-width': 2.5 }, cg);
      E('path', { d: 'M0,-26 L0,-78 A52,52 0 0,1 48,-6 Z', fill: GEO.amber, stroke: '#0A2233', 'stroke-width': 2.5 }, cg);
      E('path', { d: 'M0,-26 L48,-6 A52,52 0 0,1 -28,18 Z', fill: GEO.emerald, stroke: '#0A2233', 'stroke-width': 2.5 }, cg);
    } else {
      E('path', { d: 'M-72,-78 V24 H76', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2.5 }, cg);
      [[-64, 42], [-32, 78], [0, 92], [32, 54]].forEach(([bx, bh]) => E('rect', { x: bx, y: 24 - bh, width: 32, height: bh, fill: col, stroke: '#0A2233', 'stroke-width': 2 }, cg));
    }
    T(cg, 0, 74, desc, { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 28 });
    return cg;
  });

  /* ---------- 7. TEA + 8C Siblings Averages ('analyse') ---------- */
  const anaG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, anaG);
  T(anaG, 0, -190, 'ANALYSE & CONCLUDE  (CLASS 8C)', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Top TEA box
  const teaBox = G(anaG);
  E('rect', { x: -326, y: -162, width: 652, height: 132, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, teaBox);
  T(teaBox, -300, -122, 'TEA CONCLUSION — PUBLIC TRANSPORT HYPOTHESIS', { size: 21, weight: 800, fill: '#56D69B' });
  T(teaBox, -300, -82, 'MRT (9) + Bus (7) = **16 of 28 students (57%)**', { size: 24, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(teaBox, -300, -46, '✓ Hypothesis **supported** for Class 8C!', { size: 22, weight: 700, fill: '#A7F3D0', boldFill: '#56D69B', font: FB });
  // Bottom Siblings averages box
  const sibBox = G(anaG);
  E('rect', { x: -326, y: -8, width: 652, height: 218, rx: 16, fill: '#0E283D', stroke: GEO.sky, 'stroke-width': 3 }, sibBox);
  T(sibBox, -300, 30, '8C SIBLINGS DATA  (6+12+7+3 = 28 STUDENTS)', { size: 21, weight: 800, fill: GEO.sky });
  T(sibBox, -300, 68, '0 siblings: 6   ·   1 sibling: 12   ·   2 siblings: 7   ·   3 siblings: 3', { size: 20, weight: 700, fill: '#CBD5E1', font: FB });
  T(sibBox, -300, 114, '**Mode** (most common) = **1**   ·   **Median** (middle) = **1**', { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sibBox, -300, 156, 'Total = (0×6)+(1×12)+(2×7)+(3×3) = **35**', { size: 22, weight: 700, fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(sibBox, -300, 192, '**Mean** = 35 ÷ 28 = **1.25 siblings per student**', { size: 24, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });

  /* ---------- 8. Evaluate Marcus's claim ('eval') ---------- */
  const evalG = G(d.fg);
  E('rect', { x: -340, y: -215, width: 680, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, evalG);
  T(evalG, 0, -166, 'EVALUATE: CAN WE GENERALISE?', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -308, y: -132, width: 616, height: 84, rx: 14, fill: '#3B1D1D', stroke: GEO.coral, 'stroke-width': 2.5 }, evalG);
  T(evalG, 0, -82, 'Marcus: “32% of Singapore’s students take the MRT!”', { size: 23, weight: 800, anchor: 'middle', fill: '#FECACA' });
  T(evalG, 0, -8, 'One class of **28** on **one day** (maybe rainy!)\ncannot represent the whole school or Singapore.', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', lh: 32 });
  T(evalG, 0, 86, 'IMPROVE RELIABILITY:', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(evalG, 0, 124, '✓ Survey more classes   ·   ✓ Repeat on different days   ·   ✓ Stratified sample', { size: 19, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  const evalStamp = geoStamp(d.fg, '1 CLASS ≠ SINGAPORE!', '#EF4444');

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('chaos') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('closed') - 0.05, { set: 'room', cast: { compass: { x: 210, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('ethics') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('tally') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('charts') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'happy', rain: 0.5 } } })
    .shot(at('analyse') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('eval') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.05, mood: 'annoyed' } } });

  d.pop(primCmp, at('prim') + 0.05, end('prim') + 0.2, 775, 370);
  d.pop(chaosG, at('chaos') + 0.05, end('chaos') + 0.2, 775, 345);
  d.pop(closedG, at('closed') + 0.05, end('closed') + 0.2, 775, 385);
  d.pop(ethSteps, at('ethics') + 0.05, end('ethics') + 0.2, 775, 375);
  d.pop(tallyG, at('tally') + 0.05, end('tally') + 0.2, 775, 385);
  d.pop(chG, at('charts') + 0.05, end('charts') + 0.2, 775, 385);
  d.pop(anaG, at('analyse') + 0.05, end('analyse') + 0.2, 775, 385);
  d.pop(evalG, at('eval') + 0.05, end('eval') + 0.25, 785, 345);

  return t => {
    d.upd(t);
    bubbles.forEach((bg, i) => op(bg, P(t, mid('chaos', 0.24 + i * 0.20), 0.3, pop)));
    const usOn = win(t, mid('chaos', 0.78), end('chaos') + 0.2, 0.15);
    tr(uncntStamp, 775, 575);
    uncntStamp.set(usOn > 0 ? P(t, mid('chaos', 0.78), 0.35, linear) : 0);
    if (usOn <= 0.01) op(uncntStamp, 0);
    op(leadBox, P(t, mid('closed', 0.62), 0.35, pop));
    const es = t < at('ethics') ? 0 : 1 + clamp((t - at('ethics')) / Math.max(0.5, (end('ethics') - at('ethics')) * 0.75)) * 3.5;
    ethSteps.step(es);
    // 8C bar growth
    bars8C.forEach(({ rect, valT, maxH }, i) => {
      const bp = P(t, mid('tally', 0.14 + i * 0.14), 0.45, easeOut);
      const hh = maxH * bp;
      attr(rect, 'y', 116 - hh);
      attr(rect, 'height', hh);
      op(valT, bp > 0.6 ? 1 : 0);
    });
    chartCards.forEach((cg, i) => op(cg, P(t, mid('charts', 0.10 + i * 0.26), 0.3, pop)));
    op(teaBox, P(t, mid('analyse', 0.05), 0.3, pop));
    op(sibBox, P(t, mid('analyse', 0.46), 0.35, pop));
    const evOn = win(t, mid('eval', 0.38), end('eval') + 0.25, 0.15);
    tr(evalStamp, 785, 575);
    evalStamp.set(evOn > 0 ? P(t, mid('eval', 0.38), 0.35, linear) : 0);
    if (evOn <= 0.01) op(evalStamp, 0);
  };
});
