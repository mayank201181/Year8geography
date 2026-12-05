/* Scene 4: Designing an eco-city.
   Team Zara vs Team Ravi compact-city compare, 8 criteria + Eagle mnemonic panel,
   SHOWPIECE 1: Custom animated Eco-City Green-Roof & Transit Cutaway (solar/green roofs, rainwater tanks,
   car-free centre, tram/BRT loop, cycle lanes, wildlife green corridor, wind turbines, waste-to-energy, wetland park),
   SHOWPIECE 2: Case-Study Comparison Dashboard (Curitiba, Copenhagen, Vauban in Freiburg, Masdar City),
   0-3 scoring rubric (24 marks), and Team Mei's 8-bar scorecard (18/24 = 75%, Waste 1 spotlight). */
scene('ecocity', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('compass'); d.who('mr_lim'); d.who('atlas');

  /* ---------- 1. Team Zara vs Team Ravi ('zara') ---------- */
  const zvCmp = geoCompare(d.fg,
    { title: 'TEAM ZARA ✗', body: '• Solar panels on every roof\n• Giant **car park** under every block\n• Still encourages everyone to **drive**!', col: GEO.coral },
    { title: 'TEAM RAVI ✓', body: '• **Tram loop** + cycle lanes\n• Shops within **10-min walk**\n• **Compact city**: linked features multiply benefits!', col: GEO.emerald },
    { w: 710 }
  );

  /* ---------- 2. Eight Eco-City Criteria + Eagle Mnemonic ('criteria') ---------- */
  const critG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, critG);
  T(critG, 0, -182, 'EIGHT ECO-CITY JUDGING CRITERIA', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const cList = [
    ['T', 'Transport', 'The', GEO.sky],
    ['E', 'Energy', 'Eagle', GEO.amber],
    ['W', 'Water', 'Watches', GEO.teal],
    ['W', 'Waste', 'Wild', GEO.rose],
    ['H', 'Housing', 'Herons', GEO.violet],
    ['G', 'Green space', 'Grow', GEO.emerald],
    ['C', 'Community', 'Calm', GEO.sky],
    ['E', 'Economy', 'Everywhere', GEO.gold],
  ];
  const cChips = cList.map(([ltr, name, mn, col], i) => {
    const colIdx = i % 2, rowIdx = Math.floor(i / 2);
    const gx = colIdx === 0 ? -162 : 162, gy = -112 + rowIdx * 76;
    const g = G(critG); tr(g, gx, gy);
    E('rect', { x: -148, y: -28, width: 296, height: 56, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, g);
    E('circle', { cx: -116, cy: 0, r: 19, fill: col }, g);
    T(g, -116, 7, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(g, -86, -2, name, { size: 21, weight: 800, fill: '#FFFFFF' });
    T(g, -86, 19, '(' + mn + ')', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
    return g;
  });
  T(critG, 0, 198, '“The Eagle Watches Wild Herons Grow Calm Everywhere”', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* ---------- 3. SHOWPIECE 1: Custom Eco-City Green-Roof & Transit Cutaway ('cutaway') ---------- */
  const cutG = G(d.fg);
  E('rect', { x: -348, y: -242, width: 696, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, cutG);
  T(cutG, 0, -198, 'MODEL ECO-CITY: LINKED FEATURES', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Inner map frame: x = -316..+316 (632), y = -168..+214 (382)
  E('rect', { x: -316, y: -168, width: 632, height: 378, rx: 14, fill: '#0C2B3B', stroke: '#38BDF8', 'stroke-width': 2.5 }, cutG);
  // Green wildlife corridor N-S
  E('rect', { x: -36, y: -166, width: 72, height: 316, fill: 'rgba(34,197,94,0.28)' }, cutG);
  [-136, -98, 96, 128].forEach(ty => {
    E('circle', { cx: -14, cy: ty, r: 12, fill: '#22C55E', opacity: 0.9 }, cutG);
    E('circle', { cx: 14, cy: ty + 6, r: 10, fill: '#4ADE80', opacity: 0.9 }, cutG);
  });
  // River + Wetland park along bottom
  E('rect', { x: -314, y: 148, width: 628, height: 60, rx: 10, fill: '#0369A1', opacity: 0.85 }, cutG);
  E('rect', { x: -314, y: 148, width: 628, height: 14, fill: '#15803D', opacity: 0.85 }, cutG);
  T(cutG, 0, 186, 'River + Wetland Park: soaks up floods & cleans water', { size: 19, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });

  // Tram / BRT dashed loop around centre
  E('ellipse', { cx: 0, cy: -8, rx: 206, ry: 112, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '12 7' }, cutG);
  // Moving tram dot animated on ellipse!
  const tramDot = G(cutG);
  E('rect', { x: -16, y: -10, width: 32, height: 20, rx: 6, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2.5 }, tramDot);
  // 4 tram stations
  [[-206, -8], [206, -8], [0, -120], [0, 104]].forEach(([sx, sy]) => E('circle', { cx: sx, cy: sy, r: 8, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 3 }, cutG));

  // East-west separated cycle lane
  E('line', { x1: -310, y1: -8, x2: -62, y2: -8, stroke: '#4ADE80', 'stroke-width': 4, 'stroke-dasharray': '5 5' }, cutG);
  E('line', { x1: 62, y1: -8, x2: 310, y2: -8, stroke: '#4ADE80', 'stroke-width': 4, 'stroke-dasharray': '5 5' }, cutG);

  // Car-free centre circle
  E('circle', { cx: 0, cy: -8, r: 54, fill: '#064E3B', stroke: '#4ADE80', 'stroke-width': 3.5 }, cutG);
  T(cutG, 0, -13, 'CAR-FREE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cutG, 0, 10, 'CENTRE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Mid-rise eco-homes with solar panels + green roof strips + rainwater tanks
  const homeBlocks = [[-136, -78], [-82, -78], [82, -78], [136, -78], [-136, 48], [-82, 48], [82, 48], [136, 48]];
  homeBlocks.forEach(([hx, hy]) => {
    const hg = G(cutG); tr(hg, hx, hy);
    E('rect', { x: -20, y: -18, width: 40, height: 36, rx: 4, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 2 }, hg);
    E('rect', { x: -16, y: -14, width: 15, height: 10, rx: 1, fill: '#1D4ED8' }, hg); // solar panel
    E('rect', { x: 2, y: -14, width: 14, height: 10, rx: 1, fill: '#22C55E' }, hg);   // green roof
    E('circle', { cx: 14, cy: 10, r: 5, fill: '#38BDF8' }, hg);                       // rainwater tank
  });

  // Recycling & Waste-to-Energy (SW)
  E('rect', { x: -304, y: 66, width: 128, height: 68, rx: 10, fill: '#334155', stroke: '#F472B6', 'stroke-width': 2.5 }, cutG);
  T(cutG, -240, 94, 'Recycling +', { size: 16, weight: 800, anchor: 'middle', fill: '#FBCFE8', font: FB });
  T(cutG, -240, 116, 'Waste-to-Energy', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Spinning Wind Turbines (SE)
  const blades = [242, 286].map(wx => {
    E('line', { x1: wx, y1: 132, x2: wx, y2: 78, stroke: '#E2E8F0', 'stroke-width': 4 }, cutG);
    const rot = G(cutG); tr(rot, wx, 78);
    for (let a = 0; a < 360; a += 120) {
      E('line', { x1: 0, y1: 0, x2: 0, y2: -24, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round', transform: `rotate(${a})` }, rot);
    }
    E('circle', { r: 4, fill: '#FFE45C' }, rot);
    return { rot, wx };
  });

  // Clean labels inside cutaway
  T(cutG, -298, -142, 'Mid-rise homes: solar +', { size: 16, weight: 800, fill: '#BAE6FD', font: FB });
  T(cutG, -298, -122, 'green roofs & rain tanks', { size: 16, weight: 800, fill: '#86EFAC', font: FB });
  T(cutG, 50, -142, 'Green corridor (wildlife)', { size: 16, weight: 800, fill: '#86EFAC', font: FB });
  T(cutG, 216, -98, 'Tram / BRT', { size: 16, weight: 800, fill: '#FFE45C', font: FB });
  T(cutG, 216, -78, 'loop', { size: 16, weight: 800, fill: '#FFE45C', font: FB });
  T(cutG, -298, -20, 'Cycle lane', { size: 16, weight: 800, fill: '#4ADE80', font: FB });
  T(cutG, 264, 42, 'Wind', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  /* ---------- 4–7. SHOWPIECE 2: Case-Study Comparison Dashboard ('curitiba' .. 'masdar') ---------- */
  const dashG = G(d.fg);
  E('rect', { x: -348, y: -242, width: 696, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, dashG);
  T(dashG, 0, -198, 'REAL ECO-CITY CASE STUDIES', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });

  const cases = [
    {
      id: 'curitiba', x: -166, y: -62, col: '#4ADE80',
      city: 'CURITIBA, BRAZIL', tag: '1970s · ~1.8m people',
      lines: ['• **BRT** lanes + tube stations', '• Copied by **Bogotá** & others', '• **Green Exchange** + flood parks'],
    },
    {
      id: 'copenhagen', x: 166, y: -62, col: '#38BDF8',
      city: 'COPENHAGEN, DENMARK', tag: 'Cycling + district heat',
      lines: ['• **~Half** of commutes by bike', '• **CopenHill** ski waste plant', '• Missed **2025** net-zero goal'],
    },
    {
      id: 'vauban', x: -166, y: 122, col: '#FBBF24',
      city: 'VAUBAN, FREIBURG', tag: 'Late 1990s · ~5,000 people',
      lines: ['• **Brownfield** army barracks', '• **Passivhaus** & surplus solar', '• Edge parking + tram to town'],
    },
    {
      id: 'masdar', x: 166, y: 122, col: '#F87171',
      city: 'MASDAR, ABU DHABI', tag: '2006 · planned 50,000',
      lines: ['• Shaded streets + **wind tower**', '• **Scaled back** (2008 crisis)', '• Fix existing cities instead!'],
    },
  ].map(c => {
    const cg = G(dashG); tr(cg, c.x, c.y);
    const bg = E('rect', { x: -154, y: -82, width: 308, height: 164, rx: 16, fill: 'rgba(16,44,64,0.92)', stroke: c.col, 'stroke-width': 3 }, cg);
    T(cg, 0, -50, c.city, { size: 20, weight: 800, anchor: 'middle', fill: c.col });
    T(cg, 0, -26, c.tag, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    c.lines.forEach((ln, k) => T(cg, -138, 6 + k * 28, ln, { size: 17, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB }));
    return { id: c.id, cg, bg, col: c.col };
  });

  /* ---------- 8. Competition Rubric 0-3 ('rubric') ---------- */
  const rubSteps = geoSteps(d.fg, 'ECO-CITY RUBRIC: 8 × 0–3 = 24 MARKS', [
    '**0:** Not addressed at all',
    '**1:** Vague mention (“will have solar panels”)',
    '**2:** Clear feature — **how** & **why** it helps',
    '**3:** Detailed, **linked**, **real example** + trade-off',
  ], { w: 720, stroke: GEO.gold });

  /* ---------- 9. Team Mei 8-Bar Scorecard ('scorecalc') ---------- */
  const scG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, scG);
  T(scG, 0, -184, 'TEAM MEI’S SCORECARD: 18 / 24 = 75%', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const meiData = [
    ['Transp.', 3, '#4ADE80'],
    ['Energy', 2, '#38BDF8'],
    ['Water', 3, '#4ADE80'],
    ['Waste', 1, '#EF4444'],
    ['Housing', 2, '#38BDF8'],
    ['Green', 3, '#4ADE80'],
    ['Comm.', 2, '#38BDF8'],
    ['Econ.', 2, '#38BDF8'],
  ];
  const sbY0 = 88, sbH = 195;
  E('line', { x1: -295, y1: sbY0, x2: 295, y2: sbY0, stroke: '#CBD5E1', 'stroke-width': 3 }, scG);
  const meiBars = meiData.map(([lbl, sc, col], i) => {
    const cx = -258 + i * 74;
    const h = (sc / 3) * sbH;
    const r = E('rect', { x: cx - 22, y: sbY0, width: 44, height: 0, rx: 6, fill: col }, scG);
    const nT = T(scG, cx, sbY0 - h - 10, String(sc), { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(scG, cx, sbY0 + 26, lbl, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { r, nT, h };
  });
  const wasteBox = G(scG); tr(wasteBox, 0, 168);
  E('rect', { x: -310, y: -32, width: 620, height: 64, rx: 14, fill: '#7F1D1D', stroke: '#F87171', 'stroke-width': 3 }, wasteBox);
  T(wasteBox, 0, 8, '**18 ÷ 24 = 75%** · Fix **Waste (1)** first (recycle + compost)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('criteria') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('cutaway') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('curitiba') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('copenhagen') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vauban') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('masdar') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'deadpan', clip: 1 } } })
    .shot(at('rubric') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('scorecalc') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'happy', hand: 0.75 } } });

  d.pop(zvCmp, at('zara') + 0.06, end('zara') + 0.2, 775, 375);
  d.pop(critG, at('criteria') + 0.06, end('criteria') + 0.2, 775, 385);
  d.pop(cutG, at('cutaway') + 0.05, end('cutaway') + 0.2, 775, 388);
  d.pop(dashG, at('curitiba') + 0.05, end('masdar') + 0.2, 775, 388);
  d.pop(rubSteps, at('rubric') + 0.06, end('rubric') + 0.2, 775, 380);
  d.pop(scG, at('scorecalc') + 0.06, end('scorecalc') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    cChips.forEach((g, i) => op(g, P(t, mid('criteria', 0.06 + i * 0.08), 0.28, pop)));
    // Cutaway animations: orbiting tram + spinning wind turbines
    const ang = (t * 0.85) % TAU;
    tr(tramDot, Math.cos(ang) * 206, -8 + Math.sin(ang) * 112);
    blades.forEach(({ rot, wx }, i) => tr(rot, wx, 78, 1, (t * 140 + i * 50) % 360));
    // Case-study dashboard highlight active tile while keeping revealed tiles visible
    const activeId = t >= at('masdar') - 0.05 ? 'masdar'
      : t >= at('vauban') - 0.05 ? 'vauban'
      : t >= at('copenhagen') - 0.05 ? 'copenhagen' : 'curitiba';
    cases.forEach(({ id, cg, bg, col }) => {
      const shown = P(t, at(id) + 0.04, 0.35, pop);
      const isAct = id === activeId;
      op(cg, shown * (isAct ? 1 : 0.48));
      attr(bg, 'stroke-width', isAct ? 4.5 : 2);
      attr(bg, 'fill', isAct ? 'rgba(20,58,82,0.98)' : 'rgba(12,32,48,0.82)');
      attr(bg, 'stroke', isAct ? '#FFE45C' : col);
    });
    // Rubric steps
    const rp = t < at('rubric') ? 0 : 1 + clamp((t - at('rubric')) / Math.max(0.5, (end('rubric') - at('rubric')) * 0.78)) * 3.5;
    rubSteps.step(rp);
    // Team Mei bars
    meiBars.forEach(({ r, nT, h }, i) => {
      const p = P(t, at('scorecalc') + 0.1 + i * 0.09, 0.45, easeOut);
      attr(r, 'y', sbY0 - h * p); attr(r, 'height', h * p);
      op(nT, p);
    });
    op(wasteBox, P(t, mid('scorecalc', 0.55), 0.35, pop));
  };
});
