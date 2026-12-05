/* Scene 5: Synoptic charts, forecasts & the 3 Ps.
   Low vs High pressure geoCompare, HERO Animated Synoptic Chart SVG (L with 6 close isobars 988–1008 hPa vs H with 4 wide
   isobars 1024–1012 hPa, pressure-gap 36 hPa badge, Cold/Warm/Occluded fronts), 4-step Forecast Pipeline geoSteps,
   Chaotic Atmosphere / Ensemble Spread fan-out graph SVG, The 3 Ps card, and Bangladesh 1970 Bhola vs 2020 Amphan comparison. */
scene('forecast', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('monsoon'); d.who('atlas');

  /* ---------- Low vs High Pressure ('lh') ---------- */
  const lhCmp = geoCompare(d.fg,
    { title: 'LOW (L) — DEPRESSION', body: 'Air **rises** → cools & condenses\nCloud, rain, strong winds\n**Low = Lousy weather**', col: GEO.coral },
    { title: 'HIGH (H) — ANTICYCLONE', body: 'Air **sinks** → warms & dries\nClear skies, dry, light winds\n**High = Happy** (hot summer,\n**cold & frosty** in winter!)', col: GEO.sky },
    { w: 710 }
  );

  /* ---------- HERO: Animated Synoptic Chart SVG ('isobars', 'readmap', 'fronts') ---------- */
  const synG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, synG);
  T(synG, 0, -200, 'SYNOPTIC CHART (ISOBARS EVERY 4 hPa)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Map frame: x = -325..+325, y = -170..+122
  E('rect', { x: -325, y: -170, width: 650, height: 292, rx: 12, fill: '#F8FAFC', stroke: '#475569', 'stroke-width': 2.5 }, synG);

  // Left: LOW (L) at (-175, -24) with 6 closely spaced concentric ellipses (988..1008 hPa)
  const lCx = -175, lCy = -24;
  const lowRings = [];
  for (let i = 0; i < 6; i++) {
    lowRings.push(E('ellipse', { cx: lCx, cy: lCy, rx: 22 + i * 18, ry: 18 + i * 15, fill: 'none', stroke: '#1E293B', 'stroke-width': 2 }, synG));
  }
  const lowGlow = E('ellipse', { cx: lCx, cy: lCy, rx: 118, ry: 98, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, synG);
  T(synG, lCx, lCy + 10, 'L', { size: 34, weight: 800, anchor: 'middle', fill: '#DC2626' });
  // Pressure labels with crisp white backing
  const pTag = (x, y, txt) => {
    E('rect', { x: x - 24, y: y - 13, width: 48, height: 18, rx: 4, fill: '#F8FAFC' }, synG);
    T(synG, x, y + 1, txt, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  };
  pTag(lCx, lCy - 20, '988');
  pTag(lCx, lCy + 95, '1008');

  // Right: HIGH (H) at (+160, -18) with 4 widely spaced concentric ellipses (1024..1012 hPa)
  const hCx = 160, hCy = -18;
  const highRings = [];
  for (let i = 0; i < 4; i++) {
    highRings.push(E('ellipse', { cx: hCx, cy: hCy, rx: 32 + i * 36, ry: 26 + i * 28, fill: 'none', stroke: '#1E293B', 'stroke-width': 2 }, synG));
  }
  const highGlow = E('ellipse', { cx: hCx, cy: hCy, rx: 145, ry: 115, fill: 'rgba(59,130,246,0.12)', stroke: '#2563EB', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, synG);
  T(synG, hCx, hCy + 10, 'H', { size: 34, weight: 800, anchor: 'middle', fill: '#1D4ED8' });
  pTag(hCx, hCy - 28, '1024');
  pTag(hCx, hCy - 56, '1020');
  pTag(hCx, hCy - 84, '1016');
  pTag(hCx, hCy - 112, '1012');

  // Map callouts below L and H inside map frame
  T(synG, lCx, 108, 'Close isobars → STRONG WINDS', { size: 17, weight: 800, anchor: 'middle', fill: '#B91C1C', font: FB });
  T(synG, hCx, 108, 'Wide isobars → LIGHT WINDS', { size: 17, weight: 800, anchor: 'middle', fill: '#1D4ED8', font: FB });

  // Pressure difference chip revealed on 'readmap'
  const diffChip = chip(synG, 'Gap: 1024 − 988 = 36 hPa!', { size: 20, fill: '#0F332B', stroke: '#56D69B', sw: 2.5, color: '#FFE45C', padX: 14, h: 36 });
  tr(diffChip, 0, -144);

  // Weather Fronts legend bar below map (illuminates on 'fronts')
  const frontBar = G(synG); tr(frontBar, 0, 174);
  E('rect', { x: -325, y: -38, width: 650, height: 82, rx: 14, fill: 'rgba(20,52,74,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, frontBar);
  // Cold front: blue line + triangles
  E('line', { x1: -298, y1: -8, x2: -214, y2: -8, stroke: '#3B82F6', 'stroke-width': 4 }, frontBar);
  [-282, -256, -230].forEach(fx => E('polygon', { points: `${fx - 7},-8 ${fx + 7},-8 ${fx},-20`, fill: '#3B82F6' }, frontBar));
  T(frontBar, -256, 22, 'Cold front', { size: 19, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });
  // Warm front: red line + semicircles
  E('line', { x1: -50, y1: -8, x2: 34, y2: -8, stroke: '#EF4444', 'stroke-width': 4 }, frontBar);
  [-34, -8, 18].forEach(fx => E('path', { d: `M${fx - 7},-8 A7,7 0 0,1 ${fx + 7},-8 Z`, fill: '#EF4444' }, frontBar));
  T(frontBar, -8, 22, 'Warm front', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Occluded front: purple line + alternating triangle & semicircle
  E('line', { x1: 186, y1: -8, x2: 292, y2: -8, stroke: '#A855F7', 'stroke-width': 4 }, frontBar);
  E('polygon', { points: '198,-8 212,-8 205,-20', fill: '#A855F7' }, frontBar);
  E('path', { d: 'M232,-8 A7,7 0 0,1 246,-8 Z', fill: '#A855F7' }, frontBar);
  E('polygon', { points: '264,-8 278,-8 271,-20', fill: '#A855F7' }, frontBar);
  T(frontBar, 239, 22, 'Occluded (merged)', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Slogan banner below map during 'isobars'
  const isoSlogan = chip(synG, 'Close lines, crazy winds · Wide lines, weak winds!', { size: 21, fill: '#7C2D12', stroke: GEO.gold, sw: 2.5, color: '#FFE45C', padX: 16, h: 42 });
  tr(isoSlogan, 0, 174);

  /* ---------- 4 Forecast Steps ('steps') ---------- */
  const fcSteps = geoSteps(d.fg, 'HOW A WEATHER FORECAST IS MADE', [
    '**Observe:** stations, satellites, radar, balloons & buoys',
    '**Model:** supercomputers split sky into a **3-D physics grid**',
    '**Ensemble:** repeat runs with slightly varied starts',
    '**Interpret & warn:** meteorologists issue public alerts',
  ], { w: 720, stroke: GEO.emerald });

  /* ---------- Chaotic Atmosphere & Ensemble Fan-Out ('chaos') ---------- */
  const chaG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.violet, 'stroke-width': 4 }, chaG);
  T(chaG, 0, -172, 'CHAOTIC ATMOSPHERE — THE BUTTERFLY EFFECT', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Ensemble fan-out plot: x = -270..+270, y = -125..+75
  E('rect', { x: -280, y: -130, width: 560, height: 215, rx: 12, fill: 'rgba(12,36,52,0.85)', stroke: '#334155', 'stroke-width': 2 }, chaG);
  ['Today', 'Day 3', 'Day 7', 'Week 2+'].forEach((lbl, i) => {
    const xx = -245 + i * 162;
    E('line', { x1: xx, y1: -120, x2: xx, y2: 80, stroke: '#1E3A5F', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, chaG);
    T(chaG, xx, 108, lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const ensPaths = [
    ['M-245,-12 C-150,-16 -80,-24 80,-64 C160,-76 210,-78 250,-74', '#38BDF8'],
    ['M-245,-12 C-150,-14 -80,-18 80,-34 C160,-44 210,-42 250,-38', '#56D69B'],
    ['M-245,-12 C-150,-12 -80,-10 80,-4 C160,-2 210,-4 250,-6', '#FFE45C'],
    ['M-245,-12 C-150,-10 -80,-2 80,32 C160,44 210,48 250,42', '#FB923C'],
    ['M-245,-12 C-150,-8 -80,4 80,62 C160,72 210,74 250,70', '#F87171'],
  ].map(([dStr, col]) => E('path', { d: dStr, fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, chaG));
  T(chaG, -155, -86, 'Runs agree\n(confident ✓)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 22 });
  T(chaG, 175, -104, 'Runs spread (uncertain!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(chaG, 0, 152, 'Tiny starting errors grow hourly — improved **~1 day per decade**,', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(chaG, 0, 184, 'yet day-by-day detail still fades past **about two weeks**.', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });

  /* ---------- The 3 Ps ('threeps') ---------- */
  const p3G = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, p3G);
  T(p3G, 0, -184, 'WARNINGS THAT SAVE LIVES — THE 3 Ps', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const p3Rows = [
    ['1. PREDICTION', 'Forecasting & tracking: satellites tracking typhoons, heavy-rain warnings', GEO.sky],
    ['2. PROTECTION', 'Building defences: sea walls, raised cyclone shelters, wider drains', GEO.emerald],
    ['3. PREPARATION', 'Planning action: evacuation routes, emergency kits, drills, phone alerts', GEO.amber],
  ].map(([head, body, col], i) => {
    const r = G(p3G); tr(r, 0, -96 + i * 124);
    E('rect', { x: -322, y: -48, width: 644, height: 102, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -296, -12, head, { size: 24, weight: 800, fill: col });
    T(r, -296, 24, body, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* ---------- Bangladesh 1970 Bhola vs 2020 Amphan ('bangladesh') ---------- */
  const bdG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, bdG);
  T(bdG, 0, -178, 'BANGLADESH: PROOF THAT THE 3 Ps SAVE LIVES', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const b1 = G(bdG); tr(b1, -166, -4);
  E('rect', { x: -152, y: -130, width: 304, height: 264, rx: 18, fill: 'rgba(127,29,29,0.52)', stroke: '#EF4444', 'stroke-width': 3.5 }, b1);
  T(b1, 0, -90, 'BHOLA CYCLONE', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(b1, 0, -58, '1970', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(b1, 0, 8, '300k–500k', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(b1, 0, 44, 'estimated deaths', { size: 20, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  T(b1, 0, 96, 'Few shelters or\nearly warnings', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  const b2 = G(bdG); tr(b2, 166, -4);
  E('rect', { x: -152, y: -130, width: 304, height: 264, rx: 18, fill: 'rgba(15,51,43,0.85)', stroke: GEO.emerald, 'stroke-width': 3.5 }, b2);
  T(b2, 0, -90, 'CYCLONE AMPHAN', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(b2, 0, -58, '2020', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(b2, 0, 8, '~130', { size: 54, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(b2, 0, 44, 'reported deaths', { size: 20, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(b2, 0, 96, '**~3 million** evacuated!\nShelters + volunteers', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  T(bdG, 0, 178, 'Thousands of raised shelters + tens of thousands of trained volunteers!', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('isobars') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('readmap') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('fronts') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'happy', rain: 0.8 } } })
    .shot(at('steps') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('chaos') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.06, mood: 'neutral' } } })
    .shot(at('threeps') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('bangladesh') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.95, mood: 'happy' } } });

  d.pop(lhCmp, at('lh') + 0.06, end('lh') + 0.2, 775, 365);
  d.pop(synG, at('isobars') + 0.06, end('fronts') + 0.2, 775, 385);
  d.pop(fcSteps, at('steps') + 0.06, end('steps') + 0.2, 775, 380);
  d.pop(chaG, at('chaos') + 0.06, end('chaos') + 0.2, 780, 375);
  d.pop(p3G, at('threeps') + 0.06, end('threeps') + 0.2, 775, 380);
  d.pop(bdG, at('bangladesh') + 0.06, end('bangladesh') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    // Synoptic chart states across isobars / readmap / fronts
    const inIso = t >= at('isobars') - 0.05 && t < at('readmap');
    const inRead = t >= at('readmap') - 0.05 && t < at('fronts');
    const inFront = t >= at('fronts') - 0.05;
    op(lowGlow, inRead ? P(t, mid('readmap', 0.08), 0.35, linear) : (inIso ? 0.5 : 0));
    op(highGlow, inRead ? P(t, mid('readmap', 0.45), 0.35, linear) : 0);
    op(diffChip, inRead ? P(t, mid('readmap', 0.52), 0.35, pop) : 0);
    op(isoSlogan, inFront ? 0 : 1);
    op(frontBar, inFront ? P(t, at('fronts') + 0.08, 0.35, pop) : 0);

    fcSteps.step(P(t, at('steps') + 0.1, Math.max(2, end('steps') - at('steps') - 0.4), linear) * 4.2);
    const pEns = P(t, at('chaos') + 0.15, 1.8, easeOut);
    ensPaths.forEach(p => attr(p, 'stroke-dashoffset', (1 - pEns).toFixed(4)));
    p3Rows.forEach((r, i) => op(r, P(t, mid('threeps', 0.08 + i * 0.26), 0.35, pop)));
    op(b1, P(t, mid('bangladesh', 0.06), 0.35, pop));
    op(b2, P(t, mid('bangladesh', 0.45), 0.35, pop));
  };
});
