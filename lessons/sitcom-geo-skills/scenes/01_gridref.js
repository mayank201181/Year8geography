/* Scene 1: Grid references & compass directions.
   Custom animated OS-style 1 km grid map (45–49 × 20–24) with OS symbol key (church 463217, school 475224,
   campsite 482236, woodland 4520, river & bridge 4822), 10×10 tenths zoom box for 463217, 8-point compass rose,
   NE/SW direction arrows, and Singapore OneMap SVY21 callout. */
scene('gridref', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('maya');

  /* ---------- Custom OS Map Extract (eastings 45..49, northings 20..24) ---------- */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, mapG);
  // map canvas: 4×4 squares of 88 px -> 352 × 352 px; x0 = -280, y0 = -196 (bottom y = +156)
  const x0 = -280, y0 = -196, sq = 88, gW = sq * 4, gH = sq * 4;
  E('rect', { x: x0, y: y0, width: gW, height: gH, fill: '#F8FAFC', stroke: '#1E293B', 'stroke-width': 2.5 }, mapG);

  // woodland in 4520 (col 0, row 0 from bottom => x0..x0+88, y0+264..y0+352)
  E('path', { d: `M${x0 + 10},${y0 + 280} Q${x0 + 36},${y0 + 266} ${x0 + 68},${y0 + 276} Q${x0 + 82},${y0 + 310} ${x0 + 66},${y0 + 340} Q${x0 + 30},${y0 + 348} ${x0 + 10},${y0 + 324} Z`, fill: '#BBF7D0', stroke: '#15803D', 'stroke-width': 2 }, mapG);
  T(mapG, x0 + 44, y0 + 316, 'Wood', { size: 17, weight: 700, anchor: 'middle', fill: '#14532D', font: FB });

  // river + road + bridge in 4822
  E('path', { d: `M${x0 + 322},${y0} C${x0 + 312},${y0 + 55} ${x0 + 304},${y0 + 95} ${x0 + 308},${y0 + 132} C${x0 + 312},${y0 + 185} ${x0 + 266},${y0 + 250} ${x0 + 242},${y0 + 352}`, fill: 'none', stroke: '#0284C7', 'stroke-width': 6 }, mapG);
  E('path', { d: `M${x0},${y0 + 226} L${x0 + 105},${y0 + 224} C${x0 + 160},${y0 + 222} ${x0 + 188},${y0 + 160} ${x0 + 216},${y0 + 156} L${x0 + 308},${y0 + 132} L${x0 + 352},${y0 + 120}`, fill: 'none', stroke: '#B45309', 'stroke-width': 4.5 }, mapG);
  E('path', { d: `M${x0 + 297},${y0 + 126} L${x0 + 319},${y0 + 120} M${x0 + 297},${y0 + 141} L${x0 + 319},${y0 + 135}`, stroke: '#1E293B', 'stroke-width': 3 }, mapG);

  // square highlights (for 4-fig and school beats)
  const sqRect = (col, row, fill, stroke) => E('rect', { x: x0 + col * sq, y: y0 + (3 - row) * sq, width: sq, height: sq, fill, stroke, 'stroke-width': 4 }, mapG);
  const hl4621 = sqRect(1, 1, 'rgba(250,204,21,0.28)', '#EAB308');
  const hl4823 = sqRect(3, 3, 'rgba(56,189,248,0.28)', '#0284C7');
  const hl4520 = sqRect(0, 0, 'rgba(34,197,94,0.28)', '#16A34A');
  const hl4722 = sqRect(2, 2, 'rgba(167,139,250,0.32)', '#7C3AED');
  const blDot = E('circle', { cx: x0 + sq, cy: y0 + 3 * sq, r: 9, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, mapG);

  // grid lines
  const eastLines = [], northLines = [];
  for (let i = 0; i <= 4; i++) {
    eastLines.push(E('line', { x1: x0 + i * sq, y1: y0, x2: x0 + i * sq, y2: y0 + gH, stroke: '#3B82F6', 'stroke-width': i === 0 || i === 4 ? 2 : 1.5, opacity: 0.75 }, mapG));
    northLines.push(E('line', { x1: x0, y1: y0 + i * sq, x2: x0 + gW, y2: y0 + i * sq, stroke: '#3B82F6', 'stroke-width': i === 0 || i === 4 ? 2 : 1.5, opacity: 0.75 }, mapG));
  }
  // axis numbers
  for (let i = 0; i <= 4; i++) {
    T(mapG, x0 + i * sq, y0 + gH + 26, String(45 + i), { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(mapG, x0 - 16, y0 + (4 - i) * sq + 7, String(20 + i), { size: 22, weight: 800, anchor: 'end', fill: '#FDE68A' });
  }
  T(mapG, x0 + gW / 2, y0 + gH + 56, 'Eastings (across first) →', { size: 20, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  const nLbl = T(mapG, x0 - 52, y0 + gH / 2, 'Northings ↑', { size: 20, weight: 700, anchor: 'middle', fill: '#FBBF24', font: FB });
  nLbl.setAttribute('transform', `rotate(-90 ${x0 - 52} ${y0 + gH / 2})`);

  // Exact feature coordinates on 88 px/sq grid:
  // Church 463217 -> (46.3, 21.7)
  const chX = x0 + 1.3 * sq, chY = y0 + (4 - 1.7) * sq;
  E('circle', { cx: chX, cy: chY, r: 6.5, fill: '#1E293B' }, mapG);
  E('path', { d: `M${chX},${chY - 17} V${chY - 6} M${chX - 5.5},${chY - 12} H${chX + 5.5}`, stroke: '#1E293B', 'stroke-width': 2.5 }, mapG);
  T(mapG, chX + 12, chY + 7, 'Church', { size: 17, weight: 800, fill: '#0F172A', font: FB });

  // School 475224 -> (47.5, 22.4)
  const scX = x0 + 2.5 * sq, scY = y0 + (4 - 2.4) * sq;
  E('rect', { x: scX - 6, y: scY - 6, width: 12, height: 12, fill: '#1E293B' }, mapG);
  T(mapG, scX, scY - 12, 'Sch', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });

  // Campsite 482236 -> (48.2, 23.6)
  const cpX = x0 + 3.2 * sq, cpY = y0 + (4 - 3.6) * sq;
  E('polygon', { points: `${cpX},${cpY - 11} ${cpX - 9},${cpY + 7} ${cpX + 9},${cpY + 7}`, fill: '#FDE047', stroke: '#1E293B', 'stroke-width': 2 }, mapG);
  T(mapG, cpX - 10, cpY + 23, 'Camp', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });

  // Directional arrows (NE & SW) for 'from' beat
  const arrNE = arrow(mapG, chX + 8, chY - 8, cpX - 8, cpY + 8, { color: '#EF4444', width: 5, head: 16 });
  const lblNE = chip(mapG, 'NE →', { size: 20, fill: '#DC2626', color: '#FFFFFF', padX: 12 }); tr(lblNE, (chX + cpX) / 2 - 44, (chY + cpY) / 2 - 22);
  const arrSW = arrow(mapG, cpX - 12, cpY + 12, chX + 12, chY - 4, { color: '#0284C7', width: 5, head: 16, bend: 36 });
  const lblSW = chip(mapG, '← SW', { size: 20, fill: '#0284C7', color: '#FFFFFF', padX: 12 }); tr(lblSW, (chX + cpX) / 2 + 52, (chY + cpY) / 2 + 32);

  // OS Symbol Key on right inside mapG
  const kx = 104;
  T(mapG, kx, -196, 'OS MAP KEY', { size: 23, weight: 800, fill: GEO.gold });
  const keyItems = [
    ['Church', g => { E('circle', { cx: 12, cy: 0, r: 6, fill: '#FFFFFF' }, g); E('path', { d: 'M12,-13 V-5 M8,-9 H16', stroke: '#FFFFFF', 'stroke-width': 2.2 }, g); }],
    ['School (Sch)', g => E('rect', { x: 6, y: -6, width: 12, height: 12, fill: '#FFFFFF' }, g)],
    ['Campsite', g => E('polygon', { points: '12,-9 4,7 20,7', fill: '#FDE047', stroke: '#FFFFFF', 'stroke-width': 1.5 }, g)],
    ['Woodland', g => E('rect', { x: 2, y: -7, width: 20, height: 14, rx: 3, fill: '#86EFAC', stroke: '#22C55E', 'stroke-width': 1.5 }, g)],
    ['River', g => E('line', { x1: 2, y1: 0, x2: 24, y2: 0, stroke: '#38BDF8', 'stroke-width': 5 }, g)],
    ['Road', g => E('line', { x1: 2, y1: 0, x2: 24, y2: 0, stroke: '#F59E0B', 'stroke-width': 4 }, g)],
    ['Bridge', g => E('path', { d: 'M2,-5 H24 M2,5 H24', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g)],
  ];
  keyItems.forEach(([lbl, draw], idx) => {
    const row = G(mapG); tr(row, kx, -152 + idx * 38);
    draw(row);
    T(row, 36, 7, lbl, { size: 21, weight: 700, fill: '#E2E8F0', font: FB });
  });
  E('rect', { x: kx - 4, y: 124, width: 224, height: 68, rx: 12, fill: 'rgba(20,184,166,0.18)', stroke: GEO.teal, 'stroke-width': 2 }, mapG);
  T(mapG, kx + 108, 152, 'Each grid square:', { size: 19, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });
  T(mapG, kx + 108, 180, '1 km × 1 km', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* ---------- Rule Card ('rule') ---------- */
  const ruleCard = geoCard(d.fg, '**ALONG THE CORRIDOR, THEN UP THE STAIRS**\nGive the **easting** (across) first, then the **northing** (up) — just like **(x, y)** coordinates in maths!', { w: 660, size: 30, tab: 'GOLDEN RULE', tabCol: '#D97706', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 10×10 Tenths Zoom Box ('six') ---------- */
  const zoomG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, zoomG);
  T(zoomG, 0, -186, '6-FIGURE ZOOM: SQUARE 4621 (each tenth = 100 m)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const zx = -280, zy = -142, zs = 270, stp = zs / 10;
  E('rect', { x: zx, y: zy, width: zs, height: zs, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 3 }, zoomG);
  for (let i = 1; i < 10; i++) {
    E('line', { x1: zx + i * stp, y1: zy, x2: zx + i * stp, y2: zy + zs, stroke: '#CBD5E1', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, zoomG);
    E('line', { x1: zx, y1: zy + i * stp, x2: zx + zs, y2: zy + i * stp, stroke: '#CBD5E1', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, zoomG);
  }
  T(zoomG, zx, zy + zs + 28, '46', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(zoomG, zx + zs, zy + zs + 28, '47', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(zoomG, zx - 16, zy + zs + 6, '21', { size: 22, weight: 800, anchor: 'end', fill: '#FBBF24' });
  T(zoomG, zx - 16, zy + 8, '22', { size: 22, weight: 800, anchor: 'end', fill: '#FBBF24' });
  for (let i = 1; i <= 9; i++) {
    if (i === 3 || i === 5 || i === 7) T(zoomG, zx + i * stp, zy + zs + 22, String(i), { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    if (i === 3 || i === 5 || i === 7) T(zoomG, zx - 14, zy + zs - i * stp + 5, String(i), { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8' });
  }
  const zChX = zx + 3 * stp, zChY = zy + zs - 7 * stp;
  const gLineX = E('line', { x1: zChX, y1: zy + zs, x2: zChX, y2: zChY, stroke: '#0284C7', 'stroke-width': 5 }, zoomG);
  const gLineY = E('line', { x1: zx, y1: zChY, x2: zChX, y2: zChY, stroke: '#D97706', 'stroke-width': 5 }, zoomG);
  const zPulse = E('circle', { cx: zChX, cy: zChY, r: 22, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, zoomG);
  E('circle', { cx: zChX, cy: zChY, r: 8, fill: '#1E293B' }, zoomG);
  E('path', { d: `M${zChX},${zChY - 22} V${zChY - 8} M${zChX - 7},${zChY - 15} H${zChX + 7}`, stroke: '#1E293B', 'stroke-width': 3 }, zoomG);

  // Right-side readout in zoomG
  const zStep1 = T(zoomG, 24, -82, 'Across: 46 + 3 = **463**', { size: 26, weight: 700, fill: '#7DD3FC', boldFill: '#38BDF8' });
  const zStep2 = T(zoomG, 24, -26, 'Up: 21 + 7 = **217**', { size: 26, weight: 700, fill: '#FDE68A', boldFill: '#FBBF24' });
  const zBox = G(zoomG); tr(zBox, 168, 72);
  E('rect', { x: -140, y: -56, width: 280, height: 112, rx: 18, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 4 }, zBox);
  T(zBox, 0, 8, '463217', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zBox, 0, 40, 'within ~100 m', { size: 21, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* ---------- School + 4-fig vs 6-fig summary ('school') ---------- */
  const schChip = geoCard(d.fg, '**School (Sch):** square **4722** → **5** across, **4** up → **475224**\n**4-figure** = area (wood, lake)  ·  **6-figure** = point (~100 m box)', { w: 710, size: 25, tab: 'AREA vs POINT', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- 8-Point Compass Rose ('comp') ---------- */
  const roseG = G(d.fg);
  E('rect', { x: -335, y: -235, width: 670, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, roseG);
  const rc = G(roseG); tr(rc, -105, -6);
  E('circle', { r: 150, fill: '#0A2233', stroke: GEO.gold, 'stroke-width': 4 }, rc);
  E('circle', { r: 118, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '6 4', opacity: 0.5 }, rc);
  // intercardinal points
  for (let a = 45; a < 360; a += 90) {
    const rad = (a - 90) * Math.PI / 180;
    E('polygon', { points: `0,-116 14,-22 0,0 -14,-22`, fill: '#38BDF8', stroke: '#0A2233', 'stroke-width': 2, transform: `rotate(${a})` }, rc);
    const lbls = { 45: 'NE', 135: 'SE', 225: 'SW', 315: 'NW' };
    T(rc, Math.cos(rad) * 134, Math.sin(rad) * 134 + 7, lbls[a], { size: 21, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  }
  // cardinal points
  const cardGlow = [];
  [[0, 'N', '#EF4444'], [90, 'E', '#FFE45C'], [180, 'S', '#FFE45C'], [270, 'W', '#FFE45C']].forEach(([a, lbl, col]) => {
    const rad = (a - 90) * Math.PI / 180;
    E('polygon', { points: `0,-142 20,-24 0,0 -20,-24`, fill: col, stroke: '#0A2233', 'stroke-width': 2.5, transform: `rotate(${a})` }, rc);
    const halo = E('circle', { cx: Math.cos(rad) * 172, cy: Math.sin(rad) * 172, r: 22, fill: 'rgba(255,228,92,0.28)', stroke: col, 'stroke-width': 2.5 }, rc);
    T(rc, Math.cos(rad) * 172, Math.sin(rad) * 172 + 9, lbl, { size: 28, weight: 800, anchor: 'middle', fill: col });
    cardGlow.push(halo);
  });
  E('circle', { r: 16, fill: '#F59E0B', stroke: '#0A2233', 'stroke-width': 3 }, rc);
  // mnemonic stack on right inside roseG
  T(roseG, 188, -126, 'CLOCKWISE:', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const nesw = [
    ['**N**aughty', '#EF4444'],
    ['**E**lephants', '#FFE45C'],
    ['**S**quirt', '#56D69B'],
    ['**W**ater', '#38BDF8'],
  ].map(([txt, col], i) => {
    const r = G(roseG); tr(r, 188, -66 + i * 54);
    E('rect', { x: -115, y: -22, width: 230, height: 44, rx: 12, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 0, 9, txt, { size: 26, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: col });
    return r;
  });
  T(roseG, 188, 178, 'Top of map = North', { size: 21, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* ---------- Singapore OneMap SVY21 ('sg') ---------- */
  const sgCard = geoCard(d.fg, '**Singapore’s OneMap (SLA):**\nUses the **SVY21** national grid — **eastings** and **northings** measured in **metres**, built on the exact same principle!', { w: 660, size: 30, tab: 'SINGAPORE LINK', tabCol: '#DC2626', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('axes') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('rule') - 0.05, { conf: 'compass', cast: { compass: { x: 265, y: 445, s: 1.06, mood: 'happy' } } })
    .shot(at('four') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('six') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('school') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('comp') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('from') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sg') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } });

  d.pop(ruleCard, at('rule') + 0.06, end('rule') + 0.2, 785, 360);
  d.pop(zoomG, at('six') + 0.06, end('six') + 0.2, 775, 385);
  d.pop(schChip, at('school') + 0.08, end('school') + 0.2, 775, 610);
  d.pop(roseG, at('comp') + 0.06, end('comp') + 0.2, 775, 385);
  d.pop(sgCard, at('sg') + 0.06, end('sg') + 0.25, 775, 355);

  return t => {
    d.upd(t);
    // OS map visible during os..axes, four, school (shifted up slightly), and from
    const m1 = win(t, at('os') - 0.05, end('axes') + 0.2, 0.22);
    const m2 = win(t, at('four') - 0.05, end('four') + 0.2, 0.22);
    const m3 = win(t, at('school') - 0.05, end('school') + 0.2, 0.22);
    const m4 = win(t, at('from') - 0.05, end('from') + 0.2, 0.22);
    const mVis = Math.max(m1, m2, m3, m4);
    op(mapG, mVis);
    if (mVis > 0) {
      const inSch = m3 > 0.5;
      tr(mapG, 775, inSch ? 295 : 385, inSch ? 0.78 : 0.97);
      // axes glow
      const isEast = t >= at('axes') && t < mid('axes', 0.5);
      const isNorth = t >= mid('axes', 0.5) && t <= end('axes') + 0.2;
      eastLines.forEach(l => { attr(l, 'stroke', isEast ? '#38BDF8' : '#3B82F6'); attr(l, 'stroke-width', isEast ? 3.5 : 1.5); });
      northLines.forEach(l => { attr(l, 'stroke', isNorth ? '#FBBF24' : '#3B82F6'); attr(l, 'stroke-width', isNorth ? 3.5 : 1.5); });
      // 4-fig highlights
      op(hl4621, m2 > 0 ? P(t, mid('four', 0.35), 0.3, linear) : 0);
      op(blDot, m2 > 0 ? P(t, mid('four', 0.18), 0.3, linear) : 0);
      op(hl4823, m2 > 0 ? P(t, mid('four', 0.62), 0.3, linear) : 0);
      op(hl4520, m2 > 0 ? P(t, mid('four', 0.80), 0.3, linear) : 0);
      op(hl4722, m3 > 0 ? P(t, at('school') + 0.1, 0.3, linear) : 0);
      // NE/SW arrows
      const pNE = m4 > 0 ? P(t, mid('from', 0.28), 0.7, easeOut) : 0;
      const pSW = m4 > 0 ? P(t, mid('from', 0.65), 0.7, easeOut) : 0;
      op(arrNE, pNE > 0.01 ? 1 : 0); arrNE.set(pNE); op(lblNE, pNE);
      op(arrSW, pSW > 0.01 ? 1 : 0); arrSW.set(pSW); op(lblSW, pSW);
    }
    // zoom box animations ('six')
    const pX = P(t, mid('six', 0.36), 0.5, easeOut);
    const pY = P(t, mid('six', 0.60), 0.5, easeOut);
    attr(gLineX, 'y2', lerp(zy + zs, zChY, pX)); op(gLineX, pX > 0.01 ? 1 : 0);
    attr(gLineY, 'x2', lerp(zx, zChX, pY)); op(gLineY, pY > 0.01 ? 1 : 0);
    op(zStep1, P(t, mid('six', 0.40), 0.3, linear));
    op(zStep2, P(t, mid('six', 0.64), 0.3, linear));
    op(zBox, P(t, mid('six', 0.78), 0.35, pop));
    op(zPulse, 0.45 + 0.55 * wave(t, 1.1));
    // compass rose animations ('comp')
    nesw.forEach((r, i) => {
      const p = P(t, mid('comp', 0.32 + i * 0.11), 0.3, pop);
      op(r, p); op(cardGlow[i], p);
    });
  };
});
