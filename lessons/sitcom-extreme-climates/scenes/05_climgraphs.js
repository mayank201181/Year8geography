/* Scene 5: Reading & comparing climate graphs.
   Showpiece Custom Animated Side-by-Side Climate Graphs SVG (exact guide.ts data for Singapore 0–350 mm
   and Central Sahara 0–10 mm, with flashing 35x scale alert and per-graph stat pills),
   TEA breakdown geoSteps, 4-mark comparison card, 3-climate summary table (Singapore / Sahara / Antarctic),
   and golden climate-graph rhyme banner. */
scene('climgraphs', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('atlas'); d.who('monsoon');

  /* ---------- 1–4. Showpiece: Exact Side-by-Side Climate Graphs ('intro'..'sahcalc') ---------- */
  const climG = G(d.fg);
  E('rect', { x: -352, y: -240, width: 704, height: 480, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, climG);
  T(climG, 0, -196, 'CLIMATE GRAPHS: SINGAPORE vs CENTRAL SAHARA', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });

  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const sgRain = [240, 115, 175, 165, 170, 155, 155, 170, 145, 170, 255, 320];
  const sgTemp = [26.5, 27.0, 27.5, 28.0, 28.5, 28.5, 28.0, 28.0, 27.5, 27.5, 27.0, 26.5];
  const saRain = [3, 2, 2, 1, 1, 0, 0, 1, 1, 2, 3, 4];
  const saTemp = [12, 15, 19, 24, 29, 33, 36, 35, 32, 26, 18, 13];

  const buildGraph = (ox, title, rainArr, tempArr, rainMax, rainTicks) => {
    const gg = G(climG); tr(gg, ox, 10);
    // Plot box: x = -114..+114 (228 wide, 12 cols * 19px), y = -135..+85 (220 tall)
    const x0 = -114, yTop = -135, yBot = 85, pw = 228, ph = 220;
    E('rect', { x: x0, y: yTop, width: pw, height: ph, fill: 'rgba(12,36,52,0.85)', stroke: '#475569', 'stroke-width': 2 }, gg);
    T(gg, 0, -156, title, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Horizontal grid & right temp axis (0..40 °C)
    [0, 10, 20, 30, 40].forEach(c => {
      const yy = yBot - (c / 40) * ph;
      E('line', { x1: x0, y1: yy, x2: x0 + pw, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.2 }, gg);
      T(gg, x0 + pw + 7, yy + 5, String(c), { size: 15, weight: 700, fill: '#FCA5A5', font: FB });
    });
    T(gg, x0 + pw + 6, yTop - 12, '°C', { size: 16, weight: 800, fill: '#F87171', font: FB });
    // Left rain axis
    rainTicks.forEach(mm => {
      const yy = yBot - (mm / rainMax) * ph;
      T(gg, x0 - 7, yy + 5, String(mm), { size: 15, weight: 700, anchor: 'end', fill: '#7DD3FC', font: FB });
    });
    T(gg, x0 - 6, yTop - 12, 'mm', { size: 16, weight: 800, anchor: 'end', fill: '#38BDF8', font: FB });
    // 12 rainfall bars
    const bars = rainArr.map((mm, i) => {
      const h = (mm / rainMax) * ph;
      const bx = x0 + 3 + i * 19;
      const r = E('rect', { x: bx, y: yBot - h, width: 13, height: h, rx: 2, fill: '#38BDF8', stroke: '#0284C7', 'stroke-width': 1 }, gg);
      T(gg, bx + 6.5, yBot + 19, months[i], { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
      return { r, h };
    });
    // Temperature line plotted in middle of each month
    const tCoords = tempArr.map((c, i) => [x0 + 9.5 + i * 19, yBot - (c / 40) * ph]);
    const tPath = E('path', {
      d: 'M' + tCoords.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L'),
      fill: 'none', stroke: '#F87171', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      pathLength: 1, 'stroke-dasharray': '1 1',
    }, gg);
    const tDots = tCoords.map(([px, py]) => E('circle', { cx: px, cy: py, r: 4, fill: '#FFE45C', stroke: '#DC2626', 'stroke-width': 2 }, gg));
    return { gg, bars, tPath, tDots, yBot };
  };

  const sgG = buildGraph(-170, 'SINGAPORE', sgRain, sgTemp, 350, [0, 100, 200, 300, 350]);
  const saG = buildGraph(170, 'CENTRAL SAHARA', saRain, saTemp, 10, [0, 2, 4, 6, 8, 10]);

  // Scale-check alert boxes around the two left rainfall axes
  const scaleAlert = G(climG);
  E('rect', { x: -332, y: -146, width: 52, height: 244, rx: 8, fill: 'none', stroke: '#EF4444', 'stroke-width': 4 }, scaleAlert);
  E('rect', { x: 16, y: -146, width: 42, height: 244, rx: 8, fill: 'none', stroke: '#EF4444', 'stroke-width': 4 }, scaleAlert);
  const scChip = chip(scaleAlert, 'SCALE CHECK: 0–350 mm vs 0–10 mm (35× zoom!)', { size: 20, fill: '#991B1B', stroke: '#FCA5A5', sw: 3, color: '#FFFFFF', h: 42 }); tr(scChip, 0, 172);

  // Per-graph highlight pills
  const introLeg = T(climG, 0, 178, '**Blue bars** = rainfall (mm)   ·   **Red line** = temp (°C, plotted mid-month)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  const sgPill = chip(climG, 'Singapore: 2,235 mm · Dec 320 / Feb 115 (gap 205) · Range 2.0 °C', { size: 19, fill: '#0F332B', stroke: '#56D69B', sw: 3, color: '#FFFFFF', h: 44 }); tr(sgPill, 0, 174);
  const saPill = chip(climG, 'Sahara: 20 mm (Jun–Jul 0) · Range 24 °C · Mean 292 ÷ 12 ≈ 24.3 °C', { size: 19, fill: '#3B2308', stroke: '#F59E0B', sw: 3, color: '#FFE45C', h: 44 }); tr(saPill, 0, 174);

  /* ---------- 5. TEA Breakdown ('tea') ---------- */
  const teaSteps = geoSteps(d.fg, 'DESCRIBING SINGAPORE WITH  T E A', [
    '**Trend:** hot all year; wettest Nov–Jan (NE Monsoon)',
    '**Evidence:** 28.5 °C (May–Jun), 320 mm (Dec)',
    '**Anomaly:** much drier dip to **115 mm** in Feb',
  ], { w: 710, stroke: GEO.emerald });

  /* ---------- 6. Comparing Two Climates ('cmp') ---------- */
  const cmpCard = geoCard(d.fg, '**4-Mark Comparison — Mention BOTH Places!**\n• Singapore gets **2,235 mm** & **2.0 °C** range, **whereas** the Sahara gets **20 mm** & **24 °C** range!\n• **Similarity:** both are wettest in **December** (**320 mm** vs **4 mm**)!', { w: 690, size: 26, tab: 'COMPARE & CONTRAST', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 7. Range Catch: 3-Climate Table ('catch') ---------- */
  const catG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, catG);
  T(catG, 0, -172, 'RANGE ALONE ISN’T ENOUGH — CHECK ACTUAL TEMPS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const cX = [-215, -45, 115, 255];
  ['Station', 'Total rain', 'Annual range', 'Warmest'].forEach((h, i) => T(catG, cX[i], -120, h, { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB }));
  E('line', { x1: -320, y1: -104, x2: 320, y2: -104, stroke: '#334155', 'stroke-width': 2 }, catG);
  [['Singapore', '2,235 mm', '2.0 °C', '28.5 °C (May)', GEO.emerald],
   ['Central Sahara', '20 mm', '24 °C', '36 °C (Jul)', GEO.amber],
   ['Coastal Antarctic', '170 mm', '23 °C', '−3 °C (Jan!)', GEO.sky]].forEach((row, idx) => {
    const yy = -52 + idx * 82;
    E('rect', { x: -320, y: yy - 30, width: 640, height: 64, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: row[4], 'stroke-width': 2.5 }, catG);
    row.slice(0, 4).forEach((v, i) => T(catG, cX[i], yy + 7, v, { size: 19, weight: i === 0 || i === 3 ? 800 : 700, anchor: 'middle', fill: i === 0 ? row[4] : '#FFFFFF', font: FB }));
  });
  T(catG, 0, 178, '**Clue:** Antarctica stays **< 0 °C** & peaks in **Dec–Jan** (**Southern Hemisphere**)!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* ---------- 8. Golden Rhyme ('hook') ---------- */
  const hookCard = geoCard(d.fg, '**CLIMATE GRAPH GOLDEN RHYME:**\n“**Bars** for the rain that falls,\na **line** for the heat that rolls!”', { w: 660, size: 33, tab: 'LOCK IT IN', tabCol: '#0F766E', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 200, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('scale') - 0.05, { set: 'field', cast: { compass: { x: 200, y: 480, s: 0.96, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('sgcalc') - 0.05, { set: 'field', cast: { maya: { x: 200, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('sahcalc') - 0.05, { set: 'field', cast: { atlas: { x: 200, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('tea') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('cmp') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('catch') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.3 } } })
    .shot(at('hook') - 0.05, { set: 'room', cast: { maya: { x: 210, y: 495, s: 0.96, mood: 'happy', hand: 0.8 } } });

  d.shake(at('scale') + 0.08, 8);
  d.pop(climG, at('intro') + 0.05, end('sahcalc') + 0.2, 775, 385);
  d.pop(teaSteps, at('tea') + 0.05, end('tea') + 0.2, 775, 375);
  d.pop(cmpCard, at('cmp') + 0.05, end('cmp') + 0.2, 775, 370);
  d.pop(catG, at('catch') + 0.05, end('catch') + 0.2, 785, 380);
  d.pop(hookCard, at('hook') + 0.05, end('hook') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Animate bars growing during 'intro'
    const bp = P(t, at('intro') + 0.15, 1.1, easeOut);
    [sgG, saG].forEach(GObj => {
      GObj.bars.forEach(({ r, h }) => {
        const ch = h * bp;
        attr(r, 'y', GObj.yBot - ch);
        attr(r, 'height', ch);
      });
      const tp = P(t, mid('intro', 0.45), 1.0, easeOut);
      GObj.tPath.setAttribute('stroke-dashoffset', (1 - tp).toFixed(4));
      GObj.tDots.forEach((dt, i) => op(dt, P(t, mid('intro', 0.48 + i * 0.03), 0.2, pop)));
    });
    // Switch bottom callout & highlight per beat
    op(introLeg, t < at('scale') - 0.05 ? 1 : 0);
    op(scaleAlert, win(t, at('scale') + 0.05, end('scale') + 0.15, 0.15));
    op(sgPill, win(t, at('sgcalc') + 0.05, end('sgcalc') + 0.15, 0.15));
    op(saPill, win(t, at('sahcalc') + 0.05, end('sahcalc') + 0.2, 0.15));
    // TEA steps
    const ts = t < at('tea') ? 0 : 1 + clamp((t - at('tea')) / Math.max(0.5, (end('tea') - at('tea')) * 0.72)) * 2.4;
    teaSteps.step(ts);
  };
});
