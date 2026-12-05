/* Scene 3: The rest of the management toolkit.
   6-tile 'Zara Cleans Water To Restore Reefs' grid, animated Crown-of-Thorns starfish injection diagram,
   Catchment Farm Run-off -> Plankton -> Starfish Larvae chain + 2019 farm rules, Tourism Permits & Moorings,
   Reef 2050 Long-Term Sustainability Plan (2015, 2021, dredge-spoil ban, A$443M), and Coral Restoration ('coral IVF'). */
scene('toolkit', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('monsoon'); d.who('mr_lim'); d.who('compass'); d.who('atlas');

  /* ---------- 6-Tile Mnemonic Grid ('zara') ---------- */
  const zaraG = G(d.fg);
  E('rect', { x: -348, y: -235, width: 696, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, zaraG);
  T(zaraG, 0, -188, 'ZARA CLEANS WATER TO RESTORE REEFS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const zData = [
    ['Z', 'Zoning', 'Colour-coded rules (33% green)', GEO.emerald],
    ['C', 'Crown-of-thorns', 'Diver bile-salt / vinegar cull', GEO.coral],
    ['W', 'Water-quality', '2019 farm run-off rules', GEO.sky],
    ['T', 'Tourism permits', 'Charge, moorings, Eye on Reef', GEO.amber],
    ['R', 'Restoration', 'Nurseries, coral IVF & research', GEO.violet],
    ['R', 'Reef 2050 Plan', 'Joint targets + dredge ban (2015)', GEO.teal],
  ];
  const zTiles = zData.map(([ltr, name, sub, col], i) => {
    const c = i % 2, r = Math.floor(i / 2);
    const tg = G(zaraG); tr(tg, c === 0 ? -166 : 166, -104 + r * 116);
    E('rect', { x: -154, y: -48, width: 308, height: 96, rx: 16, fill: 'rgba(15,43,60,0.94)', stroke: col, 'stroke-width': 3 }, tg);
    E('circle', { cx: -116, cy: 0, r: 24, fill: col }, tg);
    T(tg, -116, 9, ltr, { size: 28, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(tg, -78, -6, name, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(tg, -78, 20, sub, { size: 15, weight: 700, fill: '#BAE6FD', font: FB });
    return tg;
  });

  /* ---------- Crown-of-Thorns Starfish Control ('cots') ---------- */
  const cotsG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, cotsG);
  T(cotsG, 0, -176, 'STRATEGY 2: CROWN-OF-THORNS STARFISH (COTS)', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Spiny starfish icon on left
  const star = G(cotsG); tr(star, -185, -18);
  let spD = '';
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU, rr = i % 2 === 0 ? 86 : 42;
    spD += (i === 0 ? 'M' : 'L') + (Math.cos(a) * rr).toFixed(1) + ',' + (Math.sin(a) * rr).toFixed(1);
  }
  E('path', { d: spD + 'Z', fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 3 }, star);
  E('circle', { r: 32, fill: '#7F1D1D', stroke: '#FDE047', 'stroke-width': 2.5 }, star);
  T(star, 0, 8, 'COTS', { size: 20, weight: 800, anchor: 'middle', fill: '#FEF08A' });
  // Syringe / injection beam
  const inj = arrow(cotsG, -52, -88, -118, -42, { color: '#56D69B', width: 6, head: 16 });
  const injChip = chip(cotsG, '1× Bile salts or vinegar', { size: 20, fill: '#0F332B', stroke: GEO.emerald, color: '#56D69B', padX: 16 });
  tr(injChip, 132, -84);
  // Info bullets on right
  const cotsCard = G(cotsG); tr(cotsCard, 132, 34);
  E('rect', { x: -182, y: -74, width: 364, height: 158, rx: 16, fill: 'rgba(15,43,60,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cotsCard);
  T(cotsCard, -162, -36, '• Outbreaks **strip living coral**', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(cotsCard, -162, 4, '• Single diver injection kills', { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
  T(cotsCard, -148, 30, 'starfish **without harming coral**', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(cotsCard, -162, 68, '• Targets key tourism & larvae reefs', { size: 19, weight: 700, fill: '#BAE6FD', font: FB });
  T(cotsG, 0, 178, 'Trained dive teams protect high-value reefs!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* ---------- Farm Water-Quality Cause -> Effect Chain ('farms') ---------- */
  const farmG = G(d.fg);
  E('rect', { x: -348, y: -235, width: 696, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, farmG);
  T(farmG, 0, -188, 'STRATEGY 3: FARM RUN-OFF & WATER QUALITY', { size: 23, weight: 800, anchor: 'middle', fill: GEO.sky });
  T(farmG, 0, -156, 'Catchment = land drained by a river · Run-off = water carrying soil & chemicals', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const chainBoxes = [
    [-228, '1. CATCHMENT FARMS', 'Sugar cane, banana,\ncattle fertiliser & soil', '#F59E0B'],
    [0, '2. RIVER RUN-OFF', 'Murky sea + plankton\nblooms on reef', '#38BDF8'],
    [228, '3. COTS OUTBREAK', 'More starfish larvae\nsurvive → eat coral!', '#EF4444'],
  ].map(([cx, head, body, col]) => {
    const bg = G(farmG); tr(bg, cx, -54);
    E('rect', { x: -100, y: -68, width: 200, height: 136, rx: 14, fill: 'rgba(15,43,60,0.94)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -34, head, { size: 17, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => T(bg, 0, 6 + k * 24, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return bg;
  });
  const fa1 = arrow(farmG, -124, -54, -104, -54, { color: '#FFE45C', width: 5, head: 13 });
  const fa2 = arrow(farmG, 104, -54, 124, -54, { color: '#FFE45C', width: 5, head: 13 });
  // Bottom fix box: 2019 Queensland rules
  const fixBox = G(farmG); tr(fixBox, 0, 118);
  E('rect', { x: -322, y: -74, width: 644, height: 148, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, fixBox);
  T(fixBox, 0, -36, 'QUEENSLAND REEF PROTECTION RULES (STRENGTHENED 2019)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fixBox, 0, 4, '✓ Cut excess **fertiliser & pesticides**   ✓ Keep **soil covered**', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(fixBox, 0, 44, '✓ Restore coastal **wetlands** that naturally filter river water!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* ---------- Tourism Permits ('tour') ---------- */
  const tourG = geoSteps(d.fg, 'STRATEGY 4: TOURISM PERMITS (VISITORS AS ALLIES)', [
    'Operators hold a **GBRMPA permit** for reef trips',
    '**Environmental Management Charge** funds the park',
    'Public **moorings** stop anchors smashing coral!',
    'Crews log coral health via **Eye on the Reef**',
  ], { w: 700, stroke: GEO.amber });

  /* ---------- Reef 2050 Plan ('plan') ---------- */
  const planG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, planG);
  T(planG, 0, -176, 'STRATEGY 5: REEF 2050 LONG-TERM SUSTAINABILITY PLAN', { size: 22, weight: 800, anchor: 'middle', fill: GEO.teal });
  const pRows = [
    ['2015 (updated 2021)', 'Joint Australian & Queensland targets for water, wildlife & jobs', GEO.sky],
    ['2015 Dredge-Spoil Ban', 'Banned dumping dug-up port sea-bed mud inside the Marine Park', GEO.emerald],
    ['2018: ~A$443 Million', 'Australian government grant to the Great Barrier Reef Foundation', GEO.gold],
  ].map(([head, sub, col], i) => {
    const r = G(planG); tr(r, 0, -84 + i * 116);
    E('rect', { x: -316, y: -44, width: 632, height: 92, rx: 16, fill: 'rgba(15,43,60,0.94)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -290, -10, head, { size: 24, weight: 800, fill: col });
    T(r, -290, 26, sub, { size: 18, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* ---------- Coral Restoration ('restore') ---------- */
  const restCard = geoCard(d.fg, '**STRATEGY 6: CORAL RESTORATION & RESEARCH**\n• Growing coral in **sea nurseries** and replanting damaged patches\n• **“Coral IVF”**: collecting coral spawn and releasing larvae onto reefs\n• Researching **heat-tolerant corals** for warmer seas\n\n**Reality check:** promising, yet tiny next to **344,000 km²**!', { w: 690, size: 26, tab: 'SMALL-SCALE HELP', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('cots') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'shock', rain: 0.4 } } })
    .shot(at('farms') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('tour') - 0.05, { set: 'room', cast: { compass: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('plan') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 470, s: 0.94, mood: 'happy' } } })
    .shot(at('restore') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.04, mood: 'happy' } } });

  d.pop(zaraG, at('zara') + 0.05, end('zara') + 0.2, 775, 385);
  d.pop(cotsG, at('cots') + 0.05, end('cots') + 0.2, 775, 380);
  d.pop(farmG, at('farms') + 0.05, end('farms') + 0.2, 775, 385);
  d.pop(tourG, at('tour') + 0.05, end('tour') + 0.2, 775, 385);
  d.pop(planG, at('plan') + 0.05, end('plan') + 0.2, 775, 380);
  d.pop(restCard, at('restore') + 0.06, end('restore') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    zTiles.forEach((tg, i) => op(tg, P(t, mid('zara', 0.06 + i * 0.10), 0.3, pop)));
    const pInj = P(t, mid('cots', 0.35), 0.45, easeOut);
    op(inj, pInj > 0.01 ? 1 : 0); inj.set(pInj); op(injChip, pInj);
    tr(star, -185, -18, 1, Math.sin(t * 2) * 5);

    chainBoxes.forEach((bg, i) => op(bg, P(t, mid('farms', 0.06 + i * 0.16), 0.3, pop)));
    const pf1 = P(t, mid('farms', 0.22), 0.3, easeOut), pf2 = P(t, mid('farms', 0.38), 0.3, easeOut);
    op(fa1, pf1 > 0.01 ? 1 : 0); fa1.set(pf1);
    op(fa2, pf2 > 0.01 ? 1 : 0); fa2.set(pf2);
    op(fixBox, P(t, mid('farms', 0.56), 0.35, pop));

    if (t >= at('tour') - 0.1) tourG.step(1 + clamp((t - at('tour')) / Math.max(1, end('tour') - at('tour')) * 4.5, 0, 4));
    pRows.forEach((r, i) => op(r, P(t, mid('plan', 0.1 + i * 0.28), 0.3, pop)));
  };
});
