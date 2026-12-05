/* Scene 5: Youthful vs ageing futures.
   Same ratio / different problems mystery (Niger ~108 vs Japan ~67), Youthful vs Ageing geoCompare,
   Showpiece Singapore Ageing Dashboard (support ratio >10 -> ~4; retirement age 63 -> 64 -> 65),
   3 limitations card, and animated Demographic Dividend & Future Ageing wave curve. */
scene('ageing', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('atlas'); d.who('mr_lim'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Niger ~108 vs Japan ~67 ('who') ---------- */
  const whoG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, whoG);
  T(whoG, 0, -166, 'DOES A LOWER RATIO MEAN AN EASIER JOB?', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('rect', { x: -312, y: -124, width: 292, height: 196, rx: 16, fill: '#33240F', stroke: GEO.amber, 'stroke-width': 3 }, whoG);
  T(whoG, -166, -80, 'NIGER', { size: 24, weight: 800, anchor: 'middle', fill: GEO.amber });
  T(whoG, -166, -12, '~108', { size: 64, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(whoG, -166, 40, '49% children · 3% elderly', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  E('rect', { x: 20, y: -124, width: 292, height: 196, rx: 16, fill: '#1C1A36', stroke: GEO.violet, 'stroke-width': 3 }, whoG);
  T(whoG, 166, -80, 'JAPAN', { size: 24, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(whoG, 166, -12, '~67', { size: 64, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(whoG, 166, 40, '11% children · 29% elderly', { size: 19, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });
  const whoChip = chip(whoG, 'WHO the dependants are changes everything!', { size: 23, fill: '#0F332B', stroke: GEO.emerald, sw: 3, color: '#56D69B' });
  tr(whoChip, 0, 144);

  /* ---------- 2. Youthful vs Ageing Problems ('diff') ---------- */
  const diffCmp = geoCompare(d.fg,
    { title: 'YOUTHFUL (NIGER)', body: 'Mostly **children (0–14)**\n• Schools, vaccines, maternity\n• Need future jobs\n• **Grow up into workers!**', col: GEO.amber },
    { title: 'AGEING (JAPAN)', body: 'Mostly **elderly (65+)**\n• Pensions, hospitals, care\n• Numbers still rising\n• **Workforce is shrinking!**', col: GEO.violet },
    { w: 710 }
  );

  /* ---------- 3. Showpiece: Singapore Ageing Dashboard ('sg') ---------- */
  const sgG = G(d.fg);
  E('rect', { x: -355, y: -238, width: 710, height: 476, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, sgG);
  T(sgG, 0, -194, 'SINGAPORE PLANS FOR AN AGEING POPULATION', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Top: Old-age support ratio drop
  E('rect', { x: -326, y: -164, width: 652, height: 158, rx: 16, fill: '#0E283D', stroke: GEO.sky, 'stroke-width': 3 }, sgG);
  T(sgG, -300, -128, 'OLD-AGE SUPPORT RATIO (CITIZENS 20–64 PER SENIOR 65+)', { size: 18, weight: 800, fill: GEO.sky });
  // 1970 side (>10)
  T(sgG, -296, -86, '1970:', { size: 22, weight: 800, fill: '#56D69B' });
  for (let k = 0; k < 10; k++) E('circle', { cx: -214 + k * 24, cy: -94, r: 8, fill: '#56D69B' }, sgG);
  T(sgG, 32, -86, 'Well over 10 workers / senior', { size: 19, weight: 700, fill: '#A7F3D0', font: FB });
  // 2020s side (~4)
  const sg20Row = G(sgG);
  T(sg20Row, -296, -34, '2020s:', { size: 22, weight: 800, fill: GEO.amber });
  for (let k = 0; k < 4; k++) E('circle', { cx: -214 + k * 24, cy: -42, r: 8, fill: GEO.amber }, sg20Row);
  T(sg20Row, -108, -34, 'About 4 workers per citizen aged 65+', { size: 20, weight: 800, fill: '#FFE45C', font: FB });
  // Bottom: Stepped retirement age timeline 63 -> 64 -> 65
  const retBox = G(sgG);
  E('rect', { x: -326, y: 12, width: 652, height: 198, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, retBox);
  T(retBox, 0, 50, 'SINGAPORE’S RESPONSES', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const stepsRet = [
    [-205, '63', '2022', GEO.sky],
    [0, '64', '2026', GEO.amber],
    [205, '65', '2030 (plan)', GEO.emerald],
  ];
  stepsRet.forEach(([rx, age, yr, col], idx) => {
    E('rect', { x: rx - 78, y: 68, width: 156, height: 84, rx: 14, fill: '#0A2233', stroke: col, 'stroke-width': 3 }, retBox);
    T(retBox, rx, 110, 'Age ' + age, { size: 28, weight: 800, anchor: 'middle', fill: col });
    T(retBox, rx, 139, yr, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    if (idx < 2) T(retBox, rx + 102, 116, '→', { size: 32, weight: 800, anchor: 'middle', fill: GEO.gold });
  });
  T(retBox, 0, 188, 'Plus **re-employment**, expanded **eldercare** & **working-age immigrants**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* ---------- 4. Three Limitations ('lim') ---------- */
  const limSteps = geoSteps(d.fg, 'LIMITATIONS OF THE DEPENDENCY RATIO', [
    'Not all **15–64s** earn — students, carers & unemployed',
    'Many **over-65s** still work — & some children in poorer countries',
    'Ignores **wealth** — richer countries support more per worker',
  ], { w: 710, stroke: GEO.coral });

  /* ---------- 5 & 6. Showpiece: Demographic Dividend -> Future Ageing Wave ('div' & 'flip') ---------- */
  const divG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, divG);
  T(divG, 0, -190, 'THE DEMOGRAPHIC DIVIDEND  →  AGEING WAVE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Axes: x = -280..+290, y = +80..-120 (Dependency ratio over decades)
  E('path', { d: 'M-275,-135 L-275,85 L295,85', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3 }, divG);
  T(divG, -288, -28, 'Dep.\nratio', { size: 18, weight: 800, anchor: 'end', fill: '#94A3B8', font: FB, lh: 22 });
  T(divG, 10, 118, 'Decades as birth rates fall → population ages', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Highlight window behind dividend dip
  const winBox = E('rect', { x: -95, y: -130, width: 190, height: 213, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: GEO.emerald, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, divG);
  // High-ratio start -> low-ratio dividend trough -> high-ratio ageing rise
  const wave1 = E('path', {
    d: 'M-260,-95 C-190,-90 -130,36 0,40',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, divG);
  const wave2 = E('path', {
    d: 'M0,40 C120,42 195,-40 280,-88',
    fill: 'none', stroke: '#C4B5FD', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1',
  }, divG);
  const lblDiv = chip(divG, 'DEMOGRAPHIC DIVIDEND!', { size: 19, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, color: '#56D69B' }); tr(lblDiv, -10, -24);
  const lblFlip = chip(divG, 'Generation retires → ratio rises!', { size: 18, fill: '#261C47', stroke: GEO.violet, sw: 2.5, color: '#DDD6FE' }); tr(lblFlip, 165, -108);
  const divNote = T(divG, 0, 162, 'Falling births → large working-age group + education & jobs = **fast growth**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const flipNote = T(divG, 0, 198, '(e.g. **East Asia & Singapore**) — then ageing lifts the ratio again!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#C4B5FD', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('diff') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('sg') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('lim') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('div') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('flip') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'happy', rain: 0.4 } } });

  d.pop(whoG, at('who') + 0.05, end('who') + 0.2, 775, 385);
  d.pop(diffCmp, at('diff') + 0.05, end('diff') + 0.2, 775, 375);
  d.pop(sgG, at('sg') + 0.05, end('sg') + 0.2, 775, 385);
  d.pop(limSteps, at('lim') + 0.05, end('lim') + 0.2, 785, 385);
  d.pop(divG, at('div') + 0.05, end('flip') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(whoChip, P(t, mid('who', 0.56), 0.35, pop));
    op(sg20Row, P(t, mid('sg', 0.25), 0.35, pop));
    op(retBox, P(t, mid('sg', 0.45), 0.35, pop));
    const ls = t < at('lim') ? 0 : 1 + clamp((t - at('lim')) / Math.max(0.5, (end('lim') - at('lim')) * 0.72)) * 2.5;
    limSteps.step(ls);
    // Demographic dividend curve (div) then future rise (flip)
    const w1 = P(t, at('div') + 0.15, 1.8, easeOut);
    wave1.setAttribute('stroke-dashoffset', (1 - w1).toFixed(4));
    op(winBox, P(t, mid('div', 0.30), 0.4, linear));
    op(lblDiv, P(t, mid('div', 0.35), 0.35, pop));
    op(divNote, P(t, mid('div', 0.50), 0.35, linear));
    const w2 = P(t, at('flip') + 0.1, 1.6, easeOut);
    wave2.setAttribute('stroke-dashoffset', (1 - w2).toFixed(4));
    op(lblFlip, P(t, mid('flip', 0.30), 0.35, pop));
    op(flipNote, P(t, mid('flip', 0.45), 0.35, linear));
  };
});
