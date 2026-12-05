/* Scene 3: Scale & distance.
   Ratio scale conversion (1:50 000 vs 1:25 000), larger-scale comparison (Explorer vs Landranger),
   custom animated 1:50 000 line scale bar + cm ruler (Priya's 7 cm hike + photocopy-proof stretch),
   custom animated winding road A to B with paper-edge method (2.0 + 1.5 + 2.5 = 6.0 cm = 3 km vs 4 cm = 2 km),
   and OS 1 km sanity check + Singapore 50 km = 100 cm. */
scene('scale', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('monsoon');

  /* ---------- Ratio conversion card ('ratio') ---------- */
  const ratioCard = geoCard(d.fg, '**100 cm = 1 m   ·   1,000 m = 1 km   ⇒   100,000 cm = 1 km**\n**1:50 000:**  1 cm = 50,000 cm = **0.5 km**  (2 cm = 1 km)\n**1:25 000:**  1 cm = 25,000 cm = **0.25 km**  (4 cm = 1 km)', { w: 710, size: 27, tab: 'RATIO SCALE', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- Larger vs smaller scale ('larger') ---------- */
  const cmpScale = geoCompare(d.fg,
    { title: '1:25 000 (LARGER SCALE)', body: 'OS **Explorer** maps\n**4 cm = 1 km**\nMore detail · smaller area', col: GEO.emerald },
    { title: '1:50 000 (Smaller scale)', body: 'OS **Landranger** maps\n**2 cm = 1 km**\nWider area · less detail', col: GEO.amber },
    { w: 690 }
  );

  /* ---------- Custom SVG: 1:50 000 Line Scale Bar + CM Ruler ('hike' & 'linebar') ---------- */
  const barG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -166, 'LINE SCALE (1:50 000)  &  CENTIMETRE RULER', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const barInner = G(barG); tr(barInner, 0, -32);
  // 0..3 km = 0..6 cm -> 86 px per cm => 516 px wide (-258..+258)
  const bx = -258, cmPx = 86;
  // km labels
  [0, 1, 2, 3].forEach(k => T(barInner, bx + k * 2 * cmPx, -56, k === 0 ? '0 km' : (k === 3 ? '3 km' : String(k)), { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' }));
  // alternating line scale blocks
  for (let k = 0; k < 3; k++) {
    E('rect', { x: bx + k * 2 * cmPx, y: -44, width: 2 * cmPx, height: 22, fill: k % 2 === 0 ? '#FFE45C' : '#0F2B3C', stroke: '#FFE45C', 'stroke-width': 2.5 }, barInner);
  }
  // yellow cm ruler below
  E('rect', { x: bx - 12, y: -6, width: 6 * cmPx + 42, height: 54, rx: 6, fill: '#FDE68A', stroke: '#92400E', 'stroke-width': 3 }, barInner);
  for (let c = 0; c <= 6; c++) {
    const x = bx + c * cmPx;
    E('line', { x1: x, y1: -6, x2: x, y2: 14, stroke: '#1E293B', 'stroke-width': 2.5 }, barInner);
    T(barInner, c === 6 ? x - 4 : x, 38, c === 6 ? '6 cm' : String(c), { size: 20, weight: 800, anchor: 'middle', fill: '#1E293B' });
  }
  // Priya hike callout (shown in 'hike')
  const hikeBox = G(barG); tr(hikeBox, 0, 118);
  E('rect', { x: -305, y: -56, width: 610, height: 112, rx: 16, fill: 'rgba(15,118,110,0.28)', stroke: GEO.teal, 'stroke-width': 3 }, hikeBox);
  T(hikeBox, 0, -14, 'Priya’s 7 cm hike at **1:50 000**:  7 × 0.5 = **3.5 km**', { size: 26, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(hikeBox, 0, 30, 'Same 7 cm at **1:25 000**:  7 × 0.25 = **1.75 km**', { size: 25, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B' });

  // Photocopy-proof callout (shown in 'linebar')
  const copyBox = G(barG); tr(copyBox, 0, 118);
  E('rect', { x: -305, y: -50, width: 610, height: 100, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: GEO.gold, 'stroke-width': 3 }, copyBox);
  T(copyBox, 0, -8, '**Photocopy-proof!** Enlarge or shrink the map,', { size: 26, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(copyBox, 0, 30, 'and the line scale stretches by the exact same factor!', { size: 24, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- Custom SVG: Winding Road A→B & Paper-Edge Strip ('winding' & 'paper') ---------- */
  const roadG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, roadG);
  T(roadG, 0, -186, 'STRAIGHT LINE vs WINDING ROAD  (1:50 000)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.amber });

  // Road coordinates (scaled cleanly: 1 cm = 82 px)
  const pA = [-230, -18], p1 = [-132, -148], p2 = [-9, -148], pB = [95, 29];
  // Straight dashed line A -> B (4 cm = 2 km)
  const strLine = E('line', { x1: pA[0], y1: pA[1], x2: pB[0], y2: pB[1], stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '10 7' }, roadG);
  const strLbl = T(roadG, -80, 42, 'Straight line: 4 cm = **2.0 km**', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#38BDF8' });

  // Winding orange road segments
  const seg1 = E('line', { x1: pA[0], y1: pA[1], x2: p1[0], y2: p1[1], stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, roadG);
  const seg2 = E('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, roadG);
  const seg3 = E('line', { x1: p2[0], y1: p2[1], x2: pB[0], y2: pB[1], stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, roadG);
  T(roadG, -206, -90, '2.0 cm', { size: 21, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(roadG, -70, -160, '1.5 cm', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(roadG, 62, -72, '2.5 cm', { size: 21, weight: 800, fill: '#FFE45C' });

  [pA, p1, p2, pB].forEach(([x, y], idx) => {
    E('circle', { cx: x, cy: y, r: idx === 0 || idx === 3 ? 8 : 5.5, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2.5 }, roadG);
  });
  T(roadG, pA[0] - 24, pA[1] + 8, 'A', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(roadG, pB[0] + 24, pB[1] + 10, 'B', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Paper-edge instructions on upper right
  const pSteps = G(roadG);
  T(pSteps, 146, -126, 'Paper-edge steps:', { size: 21, weight: 800, fill: '#56D69B' });
  T(pSteps, 146, -94, '1. Mark A on paper', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  T(pSteps, 146, -64, '2. Pivot at each bend', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  T(pSteps, 146, -34, '3. Measure & convert', { size: 19, weight: 700, fill: '#E2E8F0', font: FB });

  // Animated paper strip along bottom of roadG
  const stripG = G(roadG); tr(stripG, 0, 128);
  // total 6.0 cm -> 72 px per cm = 432 px (-310 .. +122)
  const sx = -310, sc = 72;
  E('rect', { x: sx, y: -22, width: 6 * sc, height: 42, rx: 4, fill: '#FEF9C3', stroke: '#92400E', 'stroke-width': 2.5 }, stripG);
  const tickPos = [0, 2.0, 3.5, 6.0];
  const stTicks = tickPos.map(v => E('line', { x1: sx + v * sc, y1: -30, x2: sx + v * sc, y2: 28, stroke: '#1E293B', 'stroke-width': 3 }, stripG));
  const stLbls = [
    T(stripG, sx + 1.0 * sc, 7, '2.0', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' }),
    T(stripG, sx + 2.75 * sc, 7, '1.5', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' }),
    T(stripG, sx + 4.75 * sc, 7, '2.5', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' }),
  ];
  T(stripG, sx, 54, 'A', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stripG, sx + 6 * sc, 54, 'B', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stripG, 232, -8, 'Total = **6.0 cm**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(stripG, 232, 24, '6 × 0.5 = **3.0 km**', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(stripG, 232, 56, '(+1.0 km vs straight)', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* ---------- Sanity check & Singapore width ('check') ---------- */
  const checkCard = geoCard(d.fg, '**Quick checks:**\n• Each OS square = **1 km** (3 squares ≈ 3 km)\n• **ALWAYS write units** (km or m)!\n• Singapore ≈ **50 km** wide → **100 cm** (1 m) at 1:50 000!', { w: 690, size: 28, tab: 'SANITY CHECK', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('larger') - 0.05, { conf: 'compass', cast: { compass: { x: 265, y: 445, s: 1.06, mood: 'smug' } } })
    .shot(at('hike') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('linebar') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('winding') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('paper') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('check') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 465, s: 0.94, mood: 'happy', rain: 0.2 } } });

  d.pop(ratioCard, at('ratio') + 0.06, end('ratio') + 0.2, 775, 360);
  d.pop(cmpScale, at('larger') + 0.06, end('larger') + 0.2, 785, 365);
  d.pop(barG, at('hike') + 0.06, end('linebar') + 0.2, 775, 385);
  d.pop(roadG, at('winding') + 0.06, end('paper') + 0.2, 775, 385);
  d.pop(checkCard, at('check') + 0.06, end('check') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // toggle hikeBox vs copyBox inside barG
    const inCopy = t >= at('linebar') - 0.05;
    op(hikeBox, inCopy ? 0 : 1);
    op(copyBox, inCopy ? 1 : 0);
    if (inCopy && !S.reduce) {
      const k = 1 + 0.06 * Math.sin((t - at('linebar')) * 2.8);
      tr(barInner, 0, -32, k);
    } else tr(barInner, 0, -32, 1);

    // winding road progressive reveal
    const inPaper = t >= at('paper') - 0.05;
    op(strLine, 1); op(strLbl, 1);
    op(seg1, inPaper ? 1 : P(t, mid('winding', 0.55), 0.4, linear));
    op(seg2, inPaper ? 1 : P(t, mid('winding', 0.68), 0.4, linear));
    op(seg3, inPaper ? 1 : P(t, mid('winding', 0.80), 0.4, linear));
    op(pSteps, inPaper ? P(t, at('paper') + 0.1, 0.35, linear) : 0);
    op(stripG, inPaper ? P(t, mid('paper', 0.22), 0.4, pop) : 0);
    stLbls.forEach((l, i) => op(l, inPaper ? P(t, mid('paper', 0.35 + i * 0.15), 0.3, linear) : 0));
    stTicks.forEach((tk, i) => op(tk, inPaper ? P(t, mid('paper', 0.28 + i * 0.12), 0.25, linear) : 0));
  };
});
