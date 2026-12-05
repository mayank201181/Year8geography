/* Scene 2: Hot desert climates & Hadley cells.
   Singapore vs Sahara riddle geoCompare, showpiece animated Hadley Cell Cross-Section SVG
   (rising equatorial air -> clouds/rain -> poleward flow -> sinking at 30° N/S -> high pressure & trade winds),
   HARC 4-tile causes grid, Atacama/cold currents confessional, Day vs Night thermometer diurnal range SVG,
   Sahara rock-and-gravel myth card, Sahara worked calculation, and 4-mark PEEL chain. */
scene('deserts', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('monsoon'); d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas');

  /* ---------- 1. Singapore vs Sahara Riddle ('riddle') ---------- */
  const ridCmp = geoCompare(d.fg,
    { title: 'SINGAPORE (~1° N)', body: 'Strong tropical Sun\n**2,200–2,500 mm** rain/yr\nWarm, moist air **RISES**!', col: GEO.sky },
    { title: 'CENTRAL SAHARA (~25° N)', body: 'Strong tropical Sun\nUnder **25 mm** rain/yr\nDry air **SINKS**!', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- 2 & 3. Showpiece: Hadley Cell Cross-Section ('rise' + 'sink') ---------- */
  const hadG = G(d.fg);
  E('rect', { x: -348, y: -235, width: 696, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, hadG);
  T(hadG, 0, -190, 'THE HADLEY CELLS: WHY DESERTS SIT AT 30° N & S', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Troposphere ceiling
  E('line', { x1: -315, y1: -145, x2: 315, y2: -145, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, hadG);
  T(hadG, 0, -154, 'Top of lower atmosphere (troposphere)', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Ground + surface biomes
  E('rect', { x: -315, y: 122, width: 630, height: 14, rx: 4, fill: '#475569' }, hadG);
  E('rect', { x: -290, y: 112, width: 120, height: 16, rx: 4, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 1.5 }, hadG);
  E('rect', { x: 170, y: 112, width: 120, height: 16, rx: 4, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 1.5 }, hadG);
  E('rect', { x: -65, y: 106, width: 130, height: 22, rx: 5, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 1.5 }, hadG);
  // Bottom location labels
  [[-230, '30° S', 'HIGH pressure', 'Kalahari Desert', '#FDE047'],
   [0, 'Equator 0°', 'LOW pressure', 'Rainforest', '#56D69B'],
   [230, '30° N', 'HIGH pressure', 'Sahara Desert', '#FDE047']].forEach(([lx, top, midL, bot, col]) => {
    T(hadG, lx, 162, top, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(hadG, lx, 186, midL, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(hadG, lx, 208, bot, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });

  // Phase A: Rising equatorial air + clouds + rain
  const riseA = arrow(hadG, 0, 96, 0, -120, { color: '#38BDF8', width: 8 });
  const eqCloud = G(hadG);
  E('ellipse', { cx: 0, cy: -66, rx: 56, ry: 24, fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 2 }, eqCloud);
  E('ellipse', { cx: -34, cy: -50, rx: 32, ry: 18, fill: '#CBD5E1', stroke: '#64748B', 'stroke-width': 2 }, eqCloud);
  E('ellipse', { cx: 34, cy: -50, rx: 32, ry: 18, fill: '#CBD5E1', stroke: '#64748B', 'stroke-width': 2 }, eqCloud);
  const eqDrops = [-36, -18, 18, 36].map(dx => E('line', { x1: dx, y1: -26, x2: dx - 6, y2: -4, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, eqCloud));
  const riseLbl = chip(hadG, 'Rises → cools → condenses!', { size: 17, fill: '#0C4A6E', stroke: '#38BDF8', sw: 2, h: 32, padX: 12 }); tr(riseLbl, 0, 26);

  // Phase B: High-level poleward flow + sinking at 30° N/S + suns + trade winds
  const topL = arrow(hadG, -22, -130, -214, -130, { color: '#BAE6FD', width: 5.5 });
  const topR = arrow(hadG, 22, -130, 214, -130, { color: '#BAE6FD', width: 5.5 });
  const sinkL = arrow(hadG, -230, -118, -230, 96, { color: '#F59E0B', width: 8 });
  const sinkR = arrow(hadG, 230, -118, 230, 96, { color: '#F59E0B', width: 8 });
  const trL = arrow(hadG, -198, 98, -76, 98, { color: '#56D69B', width: 5.5 });
  const trR = arrow(hadG, 198, 98, 76, 98, { color: '#56D69B', width: 5.5 });
  const sinkInfo = G(hadG);
  T(sinkInfo, -142, -52, 'Sinks & warms', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB });
  T(sinkInfo, -142, -28, 'NO clouds!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(sinkInfo, 142, -52, 'Sinks & warms', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB });
  T(sinkInfo, 142, -28, 'NO clouds!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(sinkInfo, -138, 84, 'Trade winds', { size: 16, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(sinkInfo, 138, 84, 'Trade winds', { size: 16, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  [-288, 288].forEach(sx => E('circle', { cx: sx, cy: -86, r: 17, fill: '#FACC15', stroke: '#FEF08A', 'stroke-width': 3 }, sinkInfo));

  /* ---------- 4. HARC Mnemonic 4-Tile Deck ('harc') ---------- */
  const harcG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, harcG);
  T(harcG, 0, -178, 'FOUR CAUSES OF HOT DESERTS:  H A R C', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const harcTiles = [
    [-162, -58, 'H · HIGH PRESSURE', 'Hadley cell **sinking air**\nMain cause at **15–30° N/S**', GEO.amber],
    [162, -58, 'A · AWAY FROM SEA', '**Continentality**: inland winds\ndry out (Sahara, Australia)', GEO.sky],
    [-162, 108, 'R · RAIN SHADOW', 'Mountains block moist winds\n(Andes dry the **Atacama**)', GEO.violet],
    [162, 108, 'C · COLD CURRENTS', 'Chill air → fog, no rain\n(**Humboldt**, **Benguela**)', GEO.teal],
  ].map(([tx, ty, title, desc, col]) => {
    const tg = G(harcG); tr(tg, tx, ty);
    E('rect', { x: -148, y: -70, width: 296, height: 140, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -30, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 12, desc, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 28 });
    return tg;
  });

  /* ---------- 5. Atacama Confessional ('atacama') ---------- */
  const ataCard = geoCard(d.fg, '**Atacama Desert, Chile — Driest on Earth**\nCombines **Hadley cell** + **Andes rain shadow** + cold **Humboldt Current** (like Namibia’s **Benguela Current**).\nDriest stations average **< 1 mm/yr** — NASA tests Mars rovers there!', { w: 680, size: 26, tab: 'TRIPLE DRYING', tabCol: '#D97706', stroke: GEO.amber, boldFill: '#FFE45C' });

  /* ---------- 6. Day vs Night Diurnal Range SVG ('diurnal') ---------- */
  const diuG = G(d.fg);
  E('rect', { x: -340, y: -225, width: 680, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, diuG);
  T(diuG, 0, -180, 'DIURNAL (DAILY) TEMPERATURE RANGE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left: Day panel
  E('rect', { x: -308, y: -146, width: 292, height: 274, rx: 16, fill: '#3B1F0B', stroke: '#F59E0B', 'stroke-width': 3 }, diuG);
  E('circle', { cx: -240, cy: -86, r: 28, fill: '#FACC15' }, diuG);
  T(diuG, -140, -96, 'CLEAR DAY', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE047' });
  T(diuG, -140, -64, 'No clouds block Sun', { size: 17, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  const thDay = thermometer(diuG, 130, '#EF4444'); tr(thDay, -240, 86);
  T(diuG, -135, 18, '39 °C', { size: 46, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(diuG, -135, 52, 'at 3 p.m. (oasis)', { size: 18, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });
  T(diuG, -135, 86, 'Summer > 40 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB });
  // Right: Night panel
  E('rect', { x: 16, y: -146, width: 292, height: 274, rx: 16, fill: '#0E1F3A', stroke: '#38BDF8', 'stroke-width': 3 }, diuG);
  E('circle', { cx: 82, cy: -86, r: 22, fill: '#E0F2FE' }, diuG);
  E('circle', { cx: 92, cy: -92, r: 19, fill: '#0E1F3A' }, diuG);
  T(diuG, 184, -96, 'CLEAR NIGHT', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(diuG, 184, -64, 'No cloud blanket!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const thNgt = thermometer(diuG, 130, '#38BDF8'); tr(thNgt, 82, 86);
  T(diuG, 188, 18, '14 °C', { size: 46, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(diuG, 188, 52, 'at 5 a.m. (oasis)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(diuG, 188, 86, 'Winter nears 0 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  // Bottom range formula
  const diuChip = chip(diuG, 'Diurnal range = 39 − 14 = 25 °C in one day!', { size: 23, fill: '#0F332B', stroke: '#56D69B', sw: 3, color: '#FFE45C', h: 48 }); tr(diuChip, 0, 174);

  /* ---------- 7. Sand Myth-Buster ('sand') ---------- */
  const sandCard = geoCard(d.fg, '**The Sahara (~9 million km² — largest hot desert)**\nMost of it is **rock and gravel plains**, NOT endless sand dunes!\nArabia’s **Rub’ al Khali** (Empty Quarter) is one of Earth’s biggest sand seas.', { w: 670, size: 27, tab: 'DESERT MYTH-BUSTER', tabCol: '#B45309', stroke: GEO.gold, boldFill: '#FFE45C' });
  const sandStamp = geoStamp(d.fg, 'MOSTLY ROCK & GRAVEL!', '#F59E0B');

  /* ---------- 8. Sahara Calculation ('sahcalc') ---------- */
  const sahStat = geoCard(d.fg, '**Central Sahara Station (illustrative normals):**\n• Warmest month: **July (36 °C)**  ·  Coldest: **January (12 °C)**\n• Annual temperature range = **36 − 12 = 24 °C**\n• Total annual rainfall (12 months) = **20 mm** (< 250 mm!)', { w: 680, size: 26, tab: 'WORKED CALCULATION', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 9. 4-Mark PEEL Chain ('peel') ---------- */
  const peelSteps = geoSteps(d.fg, '4-MARK EXAM CHAIN: WHY THE SAHARA IS DRY', [
    'Lies at **15–30° N** where **Hadley cell** air sinks',
    'Sinking air is compressed and **warms**',
    'No condensation → **no clouds** → **high pressure**',
    'Plus **continentality**: winds dry far from sea',
  ], { w: 710, stroke: GEO.gold });

  /* shots */
  d.shot(0, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0.9 } } })
    .shot(at('rise') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('sink') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('harc') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('atacama') - 0.05, { conf: 'atlas', cast: { atlas: { x: 260, y: 445, s: 1.05, mood: 'happy' } } })
    .shot(at('diurnal') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0 } } })
    .shot(at('sand') - 0.05, { set: 'room', cast: { atlas: { x: 210, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('sahcalc') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('peel') - 0.05, { set: 'room', cast: { mr_lim: { x: 210, y: 495, s: 0.94, mood: 'happy', clip: 1 } } });

  d.pop(ridCmp, at('riddle') + 0.05, end('riddle') + 0.2, 775, 370);
  d.pop(hadG, at('rise') + 0.05, end('sink') + 0.2, 775, 385);
  d.pop(harcG, at('harc') + 0.05, end('harc') + 0.2, 775, 385);
  d.pop(ataCard, at('atacama') + 0.06, end('atacama') + 0.2, 785, 365);
  d.pop(diuG, at('diurnal') + 0.05, end('diurnal') + 0.2, 775, 385);
  d.pop(sandCard, at('sand') + 0.05, end('sand') + 0.2, 775, 315);
  d.pop(sahStat, at('sahcalc') + 0.05, end('sahcalc') + 0.2, 775, 370);
  d.pop(peelSteps, at('peel') + 0.05, end('peel') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    // Hadley cell animation
    riseA.set(P(t, at('rise') + 0.15, 0.9, easeOut));
    op(eqCloud, P(t, mid('rise', 0.35), 0.45, pop));
    eqDrops.forEach((dr, i) => {
      const dy = ((t * 60 + i * 9) % 24);
      dr.setAttribute('transform', `translate(0 ${dy.toFixed(1)})`);
    });
    op(riseLbl, P(t, mid('rise', 0.45), 0.35, pop));
    const sp = P(t, at('sink') + 0.1, 0.7, easeOut);
    topL.set(sp); topR.set(sp);
    const dp = P(t, mid('sink', 0.22), 0.7, easeOut);
    sinkL.set(dp); sinkR.set(dp);
    op(sinkInfo, P(t, mid('sink', 0.40), 0.4, pop));
    const tp = P(t, mid('sink', 0.65), 0.6, easeOut);
    trL.set(tp); trR.set(tp);
    // HARC stagger
    harcTiles.forEach((tg, i) => op(tg, P(t, mid('harc', 0.08 + i * 0.21), 0.3, pop)));
    // Diurnal thermometers
    thDay.set(0.2 + 0.75 * P(t, at('diurnal') + 0.15, 0.8, easeOut));
    thNgt.set(0.7 - 0.42 * P(t, mid('diurnal', 0.35), 0.8, easeOut));
    op(diuChip, P(t, mid('diurnal', 0.65), 0.35, pop));
    // Sand stamp
    const stOn = win(t, mid('sand', 0.45), end('sand') + 0.2, 0.15);
    tr(sandStamp, 775, 555);
    sandStamp.set(stOn > 0 ? P(t, mid('sand', 0.45), 0.4, linear) : 0);
    if (stOn <= 0.01) op(sandStamp, 0);
    // PEEL steps
    const ps = t < at('peel') ? 0 : 1 + clamp((t - at('peel')) / Math.max(0.5, (end('peel') - at('peel')) * 0.72)) * 3.4;
    peelSteps.step(ps);
  };
});
