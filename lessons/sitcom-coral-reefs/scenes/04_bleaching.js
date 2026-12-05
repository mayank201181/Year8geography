/* Scene 4: Coral bleaching & climate change.
   Showpiece: Custom animated Before-and-After Coral Bleaching comparison & HEAT flow diagram
   (healthy golden coral with zooxanthellae + thermometer climbing >=1°C -> algae expelled -> white limestone skeleton
   + NOT YET DEAD stamp + branching recovery vs starvation), Degree Heating Weeks (DHW) calculator (7 DHW),
   Great Barrier Reef mass bleaching timeline (1998-2025), Fourth Global Bleaching Event (April 2024, >80%),
   Percentage Points vs Percentage Change (40%->26% = 14 pts vs 35% decrease), and Ocean Acidification pH 8.2->8.1 gauge. */
scene('bleaching', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* ---------- SHOWPIECE: Coral Bleaching Before & After Comparison ('what'..'heat') ---------- */
  const bleachG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, bleachG);
  T(bleachG, 0, -200, 'CORAL BLEACHING: BEFORE & AFTER (HEAT)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // LEFT BOX: Healthy Coral
  E('rect', { x: -332, y: -176, width: 252, height: 242, rx: 16, fill: '#0C3452', stroke: GEO.emerald, 'stroke-width': 3 }, bleachG);
  T(bleachG, -206, -144, '1. HEALTHY CORAL', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // healthy polyp + algae
  [[-228, -94, -242, -120], [-214, -96, -218, -124], [-198, -96, -194, -124], [-184, -94, -170, -120]].forEach(([x0, y0, x1, y1]) => {
    E('path', { d: `M${x0},${y0} Q${(x0 + x1) / 2},${y0 - 16} ${x1},${y1}`, fill: 'none', stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, bleachG);
  });
  E('rect', { x: -236, y: -96, width: 60, height: 86, rx: 14, fill: '#F59E0B', stroke: '#92400E', 'stroke-width': 2.5 }, bleachG);
  E('rect', { x: -252, y: -22, width: 92, height: 24, rx: 5, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 2 }, bleachG);
  [[-222, -78], [-190, -76], [-218, -56], [-192, -52], [-220, -34], [-190, -34]].forEach(([cx, cy]) => {
    E('circle', { cx, cy, r: 5.5, fill: '#A3E635', stroke: '#365314', 'stroke-width': 1.5 }, bleachG);
  });
  T(bleachG, -206, 28, 'Algae inside tissue give', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(bleachG, -206, 50, 'colour + up to 90% food', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // CENTER: Thermometer + heatwaves + clean side arrows
  const therm = thermometer(bleachG, 128, '#EF4444');
  tr(therm, -2, -28, 0.82);
  const hw = heatWaves(bleachG, { n: 3, h: 40, spacing: 18, color: '#FF8A3D', width: 4 });
  tr(hw, -2, -138);
  T(bleachG, -2, 22, '≥ +1 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6070' });
  T(bleachG, -2, 44, 'for weeks', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const blArr = arrow(bleachG, 24, -72, 74, -72, { color: '#EF4444', width: 5, head: 13 });
  const blArrL = arrow(bleachG, -76, -72, -30, -72, { color: '#EF4444', width: 5, head: 13 });

  // RIGHT BOX: Bleached Coral
  E('rect', { x: 80, y: -176, width: 252, height: 242, rx: 16, fill: '#0C3452', stroke: '#E2E8F0', 'stroke-width': 3 }, bleachG);
  T(bleachG, 206, -144, '2. BLEACHED CORAL', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [[-22, -94, -36, -120], [-8, -96, -12, -124], [8, -96, 12, -124], [22, -94, 36, -120]].forEach(([x0, y0, x1, y1]) => {
    E('path', { d: `M${206 + x0},${y0} Q${206 + (x0 + x1) / 2},${y0 - 16} ${206 + x1},${y1}`, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 7, 'stroke-linecap': 'round' }, bleachG);
  });
  // clear dashed tissue + white limestone skeleton
  E('rect', { x: 176, y: -96, width: 60, height: 86, rx: 14, fill: '#FFFFFF', 'fill-opacity': 0.92, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, bleachG);
  E('rect', { x: 160, y: -22, width: 92, height: 24, rx: 5, fill: '#FFFFFF', stroke: '#64748B', 'stroke-width': 2 }, bleachG);
  // expelled algae dots drifting outward
  const expDots = [[152, -78, -1], [140, -52, -1], [260, -76, 1], [272, -50, 1]].map(([ex, ey, dir]) => {
    const dot = E('circle', { cx: ex, cy: ey, r: 5.5, fill: '#A3E635', stroke: '#365314', 'stroke-width': 1.5 }, bleachG);
    return { dot, ex, ey, dir };
  });
  T(bleachG, 206, 28, 'Algae expelled → white', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bleachG, 206, 50, 'skeleton shows through!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom region swaps between 'what' banner and 'heat' 2-outcome boxes
  const notDeadG = G(bleachG); tr(notDeadG, 0, 150);
  E('rect', { x: -322, y: -56, width: 644, height: 112, rx: 16, fill: '#0F332B', stroke: GEO.gold, 'stroke-width': 3.5 }, notDeadG);
  T(notDeadG, 0, -10, 'BLEACHED ≠ DEAD  ·  NOT CHEMICAL BLEACH!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(notDeadG, 0, 30, 'Coral is heat-stressed & starving — still alive if cooled in time!', { size: 20, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  const outcomesG = G(bleachG); tr(outcomesG, 0, 152);
  // 3a Cools fast
  E('rect', { x: -332, y: -62, width: 320, height: 124, rx: 14, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, outcomesG);
  T(outcomesG, -172, -26, '3a. WATER COOLS FAST', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(outcomesG, -172, 8, 'Algae move back in over weeks', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(outcomesG, -172, 36, '→ Coral survives & recovers!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // 3b Heat lasts
  E('rect', { x: 12, y: -62, width: 320, height: 124, rx: 14, fill: '#3B151B', stroke: GEO.coral, 'stroke-width': 3 }, outcomesG);
  T(outcomesG, 172, -26, '3b. HEATWAVE LASTS', { size: 20, weight: 800, anchor: 'middle', fill: '#FF808B' });
  T(outcomesG, 172, 8, 'Coral starves & dies (no algae)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(outcomesG, 172, 36, '→ Seaweed overgrows skeleton', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* ---------- Degree Heating Weeks (DHW) Calculator ('dhw') ---------- */
  const dhwG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, dhwG);
  T(dhwG, 0, -184, 'DEGREE HEATING WEEKS (DHW)', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(dhwG, 0, -148, 'Add (°C above summer max × weeks) — count only ≥ 1 °C weeks', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const dStep1 = G(dhwG); tr(dStep1, 0, -88);
  E('rect', { x: -316, y: -28, width: 632, height: 54, rx: 12, fill: 'rgba(20,52,74,0.9)', stroke: GEO.amber, 'stroke-width': 2.5 }, dStep1);
  T(dStep1, 0, 8, 'Summer max 29 °C  →  **30 °C (+1 °C) × 3 wks = 3**', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  const dStep2 = G(dhwG); tr(dStep2, 0, -20);
  E('rect', { x: -316, y: -28, width: 632, height: 54, rx: 12, fill: 'rgba(20,52,74,0.9)', stroke: GEO.coral, 'stroke-width': 2.5 }, dStep2);
  T(dStep2, 0, 8, 'Then **31 °C (+2 °C) × 2 wks = 4**   →   **3 + 4 = 7 DHW**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // DHW threshold scale bar (0..10 DHW)
  const dBar = G(dhwG); tr(dBar, 0, 108);
  E('rect', { x: -300, y: -18, width: 240, height: 36, rx: 8, fill: '#15803D' }, dBar);
  E('rect', { x: -60, y: -18, width: 240, height: 36, fill: '#D97706' }, dBar);
  E('rect', { x: 180, y: -18, width: 120, height: 36, rx: 8, fill: '#DC2626' }, dBar);
  T(dBar, -180, 7, '0–3 Low', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dBar, 60, 7, '4–7 Significant bleaching', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dBar, 240, 7, '8+ Death', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // marker pin at 7 DHW (-300 + 7*60 = +120)
  E('polygon', { points: '120,-22 108,-42 132,-42', fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2 }, dBar);
  T(dBar, 120, -52, '7 DHW!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dBar, 0, 56, '7 DHW: significant bleaching likely; recovery needs cool water fast!', { size: 20, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* ---------- GBR Mass Bleaching Timeline ('gbr') ---------- */
  const gbrG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, gbrG);
  T(gbrG, 0, -176, 'GREAT BARRIER REEF: MASS BLEACHING YEARS', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('line', { x1: -310, y1: -10, x2: 310, y2: -10, stroke: '#64748B', 'stroke-width': 5, 'stroke-linecap': 'round' }, gbrG);
  const gbrYears = [
    [-282, '1998', 'First recorded', false, -66],
    [-214, '2002', '', false, 48],
    [-116, '2016', '~30% shallow died!', true, -78],
    [-36, '2017', 'Back-to-back!', true, 66],
    [44, '2020', 'Hit south too', false, -66],
    [124, '2022', '1st in cooler La Niña!', true, 68],
    [206, '2024', '5th in 8 yrs', true, -66],
    [280, '2025', '6th in 9 yrs', true, 66],
  ].map(([x, yr, note, big, ny]) => {
    const g = G(gbrG);
    E('circle', { cx: x, cy: -10, r: big ? 13 : 9, fill: big ? '#EF4444' : '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, x, ny > 0 ? 30 : -34, yr, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    if (note) T(g, x, ny > 0 ? 58 : -62, note, { size: 15, weight: 800, anchor: 'middle', fill: big ? '#FCA5A5' : '#BAE6FD', font: FB });
    return g;
  });
  T(gbrG, 0, 152, 'Events are striking closer together — leaving too little time to recover!', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* ---------- Fourth Global Bleaching Event ('global') ---------- */
  const globStat = geoStat(d.fg, '> 80%', 'of world reef area hit by bleaching heat by 2025 · NOAA & ICRI', { w: 660, size: 66, tab: '4TH GLOBAL EVENT · APR 2024', tabCol: '#DC2626', stroke: GEO.coral });

  /* ---------- Percentage Points vs Percentage Change ('pct') ---------- */
  const pctG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, pctG);
  T(pctG, 0, -172, 'EXAM MATHS TRAP: POINTS vs PERCENTAGE CHANGE', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  // visual cover bar 40% -> 26%
  E('rect', { x: -290, y: -136, width: 580, height: 64, rx: 12, fill: '#12314A', stroke: '#38BDF8', 'stroke-width': 2 }, pctG);
  E('rect', { x: -278, y: -124, width: 320, height: 40, rx: 8, fill: '#22C55E' }, pctG);
  T(pctG, -118, -97, 'Before: 40% coral cover', { size: 20, weight: 800, anchor: 'middle', fill: '#0A2233', font: FB });
  T(pctG, 168, -97, 'After: 26% cover', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const pLeft = G(pctG); tr(pLeft, -162, 34);
  E('rect', { x: -152, y: -82, width: 304, height: 164, rx: 16, fill: '#102D45', stroke: GEO.sky, 'stroke-width': 3 }, pLeft);
  T(pLeft, 0, -44, 'PERCENTAGE POINTS', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(pLeft, 0, 8, '40 − 26 = 14', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pLeft, 0, 48, '14 percentage points', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const pRight = G(pctG); tr(pRight, 162, 34);
  E('rect', { x: -152, y: -82, width: 304, height: 164, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3.5 }, pRight);
  T(pRight, 0, -44, 'PERCENTAGE DECREASE', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pRight, 0, 6, '14 ÷ 40 × 100', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pRight, 0, 52, '= 35% DECREASE!', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(pctG, 0, 168, 'Never write “14% decrease” — always divide by the ORIGINAL value!', { size: 17, weight: 800, anchor: 'middle', fill: '#FF808B', font: FB });

  /* ---------- Ocean Acidification Gauge ('acid') ---------- */
  const acidG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.violet, 'stroke-width': 4 }, acidG);
  T(acidG, 0, -184, 'OCEAN ACIDIFICATION: CO₂’S SECOND BLOW', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // top chemistry equation strip
  const co2Icon = molCO2(acidG, 11); tr(co2Icon, -288, -118);
  T(acidG, 36, -110, '~1/4 of human CO₂ dissolves → weak **carbonic acid**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // pH gauge bar (pH 7.0 .. 9.0)
  E('rect', { x: -300, y: -56, width: 600, height: 40, rx: 14, fill: linGrad('#EF4444', '#0EA5E9', false), stroke: '#FFFFFF', 'stroke-width': 2 }, acidG);
  T(acidG, -296, 12, '7.0 Neutral', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });
  T(acidG, 0, 12, '8.0 Slightly alkaline', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(acidG, 296, 12, '9.0 Alkaline', { size: 18, weight: 800, anchor: 'end', fill: '#7DD3FC', font: FB });
  // 8.2 marker -> x = -300 + (1.2/2)*600 = +60; 8.1 marker -> x = +30
  E('circle', { cx: 60, cy: -36, r: 9, fill: '#56D69B', stroke: '#0A2233', 'stroke-width': 2.5 }, acidG);
  T(acidG, 118, -68, '8.2 (pre-industrial)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('circle', { cx: 30, cy: -36, r: 10, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2.5 }, acidG);
  T(acidG, -54, -68, '8.1 (today)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // impact callout card inside acidG
  E('rect', { x: -322, y: 46, width: 644, height: 142, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.violet, 'stroke-width': 3 }, acidG);
  T(acidG, 0, 88, 'Still slightly alkaline — yet **~30% more acidity**!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(acidG, 0, 126, 'Leaves less **carbonate** in sea water for coral skeletons', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });
  T(acidG, 0, 160, '→ Corals grow more slowly & reefs become weaker!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('heat') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'neutral', clip: 1 } } })
    .shot(at('dhw') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('gbr') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'sad' } } })
    .shot(at('global') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'neutral', clip: 1 } } })
    .shot(at('pct') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.04, mood: 'happy', hand: 0.8 } } })
    .shot(at('acid') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'shock', rain: 0.7 } } });

  d.pop(dhwG, at('dhw') + 0.06, end('dhw') + 0.2, 775, 380);
  d.pop(gbrG, at('gbr') + 0.06, end('gbr') + 0.2, 775, 375);
  d.pop(globStat, at('global') + 0.06, end('global') + 0.2, 775, 360);
  d.pop(pctG, at('pct') + 0.06, end('pct') + 0.2, 785, 375);
  d.pop(acidG, at('acid') + 0.06, end('acid') + 0.2, 775, 380);

  return t => {
    d.upd(t);
    // Bleaching comparison visible across what..heat
    const bVis = win(t, at('what') - 0.05, end('heat') + 0.2, 0.22);
    op(bleachG, bVis);
    if (bVis > 0) {
      tr(bleachG, 775, 385, 0.97);
      const inHeat = t >= at('heat') - 0.05;
      therm.set(lerp(0.45, 0.92, P(t, at('what') + 0.2, 1.5, easeOut)));
      hw.upd(t);
      blArrL.set(P(t, at('what') + 0.25, 0.5, easeOut));
      blArr.set(P(t, at('what') + 0.4, 0.5, easeOut));
      expDots.forEach(({ dot, ex, ey, dir }, i) => {
        const dr = ((t * 0.9 + i * 0.25) % 1);
        attr(dot, 'cx', ex + dir * dr * 16);
        attr(dot, 'cy', ey - dr * 12);
        op(dot, 0.35 + 0.65 * Math.sin(dr * Math.PI));
      });
      op(notDeadG, inHeat ? 0 : P(t, mid('what', 0.45), 0.3, pop));
      op(outcomesG, inHeat ? P(t, mid('heat', 0.55), 0.35, pop) : 0);
    }
    // DHW steps
    op(dStep1, P(t, mid('dhw', 0.30), 0.3, pop));
    op(dStep2, P(t, mid('dhw', 0.52), 0.3, pop));
    op(dBar, P(t, mid('dhw', 0.68), 0.35, pop));
    // GBR timeline years popping across
    gbrYears.forEach((g, i) => op(g, P(t, mid('gbr', 0.06 + i * 0.11), 0.28, pop)));
    // pct cards
    op(pLeft, P(t, mid('pct', 0.24), 0.3, pop));
    op(pRight, P(t, mid('pct', 0.56), 0.3, pop));
  };
});
