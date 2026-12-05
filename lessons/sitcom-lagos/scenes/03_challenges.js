/* Scene 3: Housing, traffic & waste (Challenges & informal life).
   Every Wet Week Traffic Hurts Families 6-badge panel, 2/3 of 18M = 12M informal-housing stat,
   custom animated Makoko Lagoon stilt-settlement cross-section (canoes, planks, flood line, 2012 demolition),
   3-Bridge Go-Slow diagram (Third Mainland Bridge), Olusosun 40 ha dump (2018 fire),
   Waste -> Drains -> Floods 3-mark chain, Water/Power card, and Informal Economy Balance Board. */
scene('challenges', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Root Cause & 6 Linked Challenges ('root') ---------- */
  const sixG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, sixG);
  T(sixG, 0, -190, 'RAPID GROWTH OUTPACES INFRASTRUCTURE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(sixG, 0, -152, '“Every Wet Week, Traffic Hurts Families”', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const sixItems = [
    [-212, -52, '**E**lectricity', 'Power cuts & generators', GEO.gold],
    [0, -52, '**W**ater', 'Few piped homes', GEO.sky],
    [212, -52, '**W**aste', 'Olusosun & blocked drains', GEO.amber],
    [-212, 102, '**T**raffic', 'Hours in the go-slow', GEO.coral],
    [0, 102, '**H**ousing', 'Informal homes (Makoko)', GEO.violet],
    [212, 102, '**F**looding', 'Low coast + heavy rain', GEO.teal],
  ].map(([bx, by, h, sub, col]) => {
    const bg = G(sixG); tr(bg, bx, by);
    E('rect', { x: -96, y: -58, width: 192, height: 116, rx: 14, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -12, h, { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: col });
    T(bg, 0, 26, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return bg;
  });

  /* ---------- 2. Informal Settlements Calc ('informal') ---------- */
  const infCard = geoCard(d.fg, '**Informal settlements:** unplanned homes without secure land rights, water, or sewers.\nIf **two-thirds** of **18 million** live in informal homes:\n**18,000,000 ÷ 3 × 2  =  about 12 million people!**', { w: 670, size: 27, tab: 'HOUSING SHORTAGE', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- 3. Custom Makoko Lagoon Cross-Section ('makoko' + 'makokorisk') ---------- */
  const makG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, makG);
  T(makG, 0, -190, 'MAKOKO: STILT COMMUNITY ON LAGOS LAGOON', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // sky + water + mud canvas
  const kx = -328, ky = -164, kw = 656, kh = 300;
  E('rect', { x: kx, y: ky, width: kw, height: kh, rx: 12, fill: '#102A3D', stroke: '#38BDF8', 'stroke-width': 2 }, makG);
  // Lagoon water & mud bed
  E('rect', { x: kx + 140, y: ky + 178, width: kw - 140, height: 74, fill: '#0284C7', opacity: 0.78 }, makG);
  E('rect', { x: kx + 140, y: ky + 252, width: kw - 140, height: 48, fill: '#57534E' }, makG);
  // Mainland slope + formal buildings on left
  E('polygon', { points: `${kx},${ky + 132} ${kx + 128},${ky + 132} ${kx + 185},${ky + 230} ${kx + 185},${ky + 300} ${kx},${ky + 300}`, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, makG);
  E('rect', { x: kx + 18, y: ky + 76, width: 42, height: 56, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, makG);
  E('rect', { x: kx + 70, y: ky + 94, width: 44, height: 38, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, makG);
  T(makG, kx + 66, ky + 48, 'Mainland:', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(makG, kx + 66, ky + 68, 'roads & pipes', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Wooden stilts & houses linked by planks
  [235, 355, 475].forEach(hx => {
    const x = kx + hx;
    [x - 30, x, x + 30].forEach(sx => E('line', { x1: sx, y1: ky + 136, x2: sx, y2: ky + 272, stroke: '#B45309', 'stroke-width': 5 }, makG));
    E('rect', { x: x - 38, y: ky + 88, width: 76, height: 48, fill: '#FDE68A', stroke: '#78350F', 'stroke-width': 2.5 }, makG);
    E('polygon', { points: `${x - 44},${ky + 88} ${x},${ky + 58} ${x + 44},${ky + 88}`, fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 2.5 }, makG);
    E('rect', { x: x - 10, y: ky + 108, width: 20, height: 28, fill: '#78350F' }, makG);
  });
  // connecting wooden planks
  E('line', { x1: kx + 273, y1: ky + 136, x2: kx + 317, y2: ky + 136, stroke: '#F59E0B', 'stroke-width': 5 }, makG);
  E('line', { x1: kx + 393, y1: ky + 136, x2: kx + 437, y2: ky + 136, stroke: '#F59E0B', 'stroke-width': 5 }, makG);
  T(makG, kx + 355, ky + 36, 'Wooden homes on stilts · linked by planks', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(makG, kx + 380, ky + 280, 'Lagoon mud (stilts driven into seabed)', { size: 18, weight: 700, anchor: 'middle', fill: '#E7E5E4', font: FB });

  // Animated paddling canoe
  const canoe = G(makG);
  E('path', { d: 'M-28,0 Q0,18 28,0 Z', fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2 }, canoe);
  E('circle', { cx: -4, cy: -8, r: 6, fill: '#FFE45C' }, canoe);
  E('line', { x1: 6, y1: -4, x2: 18, y2: 14, stroke: '#FEF3C7', 'stroke-width': 3 }, canoe);

  // Risk overlays ('makokorisk')
  const floodLine = G(makG);
  E('line', { x1: kx + 180, y1: ky + 150, x2: kx + kw - 6, y2: ky + 150, stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, floodLine);
  T(floodLine, kx + kw - 12, ky + 142, 'FLOOD LEVEL!', { size: 19, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  E('rect', { x: kx + 216, y: ky + 196, width: 356, height: 34, rx: 10, fill: 'rgba(10,28,44,0.88)', stroke: '#FACC15', 'stroke-width': 2 }, floodLine);
  T(floodLine, kx + 394, ky + 219, 'No mains sewer → waste enters water', { size: 18, weight: 800, anchor: 'middle', fill: '#FEF08A', font: FB });

  // Bottom caption strip inside makG switches between makoko & makokorisk
  const makLiveChip = chip(makG, '>100 yrs old · Canoes to school · Fishing & timber livelihoods', { size: 18, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, color: '#BBF7D0' });
  tr(makLiveChip, 0, 184);
  const makDemChip = chip(makG, 'July 2012: partly demolished · Otodo-Gbame cleared 2016–17', { size: 18, fill: '#7F1D1D', stroke: GEO.coral, sw: 2.5, color: '#FFE45C' });
  tr(makDemChip, 0, 184);

  /* ---------- 4. Go-Slow & 3-Bridge Bottleneck ('goslow') ---------- */
  const jamG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, jamG);
  T(jamG, 0, -180, 'THE “GO-SLOW”: LAGOS TRAFFIC BOTTLENECK', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Mainland left, Lagoon middle, Lagos Island right
  E('rect', { x: -315, y: -145, width: 170, height: 225, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, jamG);
  T(jamG, -230, -28, 'MAINLAND', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(jamG, -230, 8, 'Millions of\ncommuters', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 24 });
  E('rect', { x: -145, y: -145, width: 290, height: 225, fill: '#0369A1', opacity: 0.78 }, jamG);
  T(jamG, 0, -112, 'Lagos Lagoon', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: 145, y: -145, width: 170, height: 225, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, jamG);
  T(jamG, 230, -28, 'LAGOS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jamG, 230, 4, 'ISLAND', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(jamG, 230, 38, 'Offices & banks', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Only 3 main bridges with tiny stuck traffic blocks
  const bridgeYs = [-66, -4, 48];
  const cars = [];
  bridgeYs.forEach((by, bi) => {
    E('rect', { x: -152, y: by - 11, width: 304, height: 22, rx: 4, fill: '#475569', stroke: '#FFE45C', 'stroke-width': 2 }, jamG);
    for (let k = 0; k < 5; k++) {
      const cCol = k % 3 === 0 ? '#FACC15' : (k % 3 === 1 ? '#EF4444' : '#38BDF8');
      cars.push({ el: E('rect', { x: -130 + k * 54, y: by - 6, width: 32, height: 12, rx: 3, fill: cCol }, jamG), baseX: -130 + k * 54, bi });
    }
  });
  T(jamG, 0, -82, 'Third Mainland Bridge', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(jamG, 0, 126, 'Only **3 main bridges** link mainland to Lagos Island!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5' });
  T(jamG, 0, 166, 'Cars, minibuses & **okadas** (motorbike taxis) → hours lost daily', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* ---------- 5. Olusosun Dumpsite ('olusosun') ---------- */
  const oluCard = geoCard(d.fg, '**Olusosun Dumpsite (Ojota) — ~40 hectares**\nOne of Africa’s largest dumps.\n• **Livelihoods:** thousands of waste pickers sort recyclables\n• **Hazards:** methane gas, toxic **leachate** (polluted liquid) & a major **2018 fire**!', { w: 660, size: 25, tab: 'WASTE CHALLENGE', tabCol: '#B45309', stroke: GEO.amber, boldFill: '#FFE45C' });

  /* ---------- 6. Waste -> Drains -> Floods 3-Mark Chain ('flood') ---------- */
  const floodSteps = geoSteps(d.fg, '3-MARK LINK: WASTE MAKES FLOODING WORSE', [
    '**Cause:** uncollected rubbish dumped in drains',
    '**Process:** drains block; heavy rain is trapped',
    '**Effect:** low streets & wetlands flood + disease',
  ], { w: 700, stroke: GEO.sky });

  /* ---------- 7. Water & Power ('util') ---------- */
  const utilCard = geoCard(d.fg, '**Water & Electricity Shortages**\n• Few homes get **piped water** → rely on boreholes & water sellers\n• Frequent **power cuts** → millions run noisy, polluting **generators**', { w: 660, size: 27, tab: 'UTILITIES GAP', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 8. Informal Economy Balance Board ('econ') ---------- */
  const econComp = geoCompare(d.fg,
    { title: 'INFORMAL: PROS', body: 'Mostly **legal** work (trading, repairs, tailoring, recycling)\n• Flexible jobs for millions\n• Little start-up money needed', col: GEO.emerald },
    { title: 'INFORMAL: CONS', body: 'Not officially registered or taxed:\n• Low, unreliable pay\n• No sick pay or safety rules\n• **Zero tax** to fund services', col: GEO.coral },
    { w: 700 }
  );

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'neutral', clip: 1 } } })
    .shot(at('informal') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'neutral' } } })
    .shot(at('makoko') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('makokorisk') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'shock', sweat: 0.8 } } })
    .shot(at('goslow') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'annoyed', rain: 0.3 } } })
    .shot(at('olusosun') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'sad' } } })
    .shot(at('flood') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'shock', rain: 1 } } })
    .shot(at('util') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed' } } })
    .shot(at('econ') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } });

  d.pop(sixG, at('root') + 0.06, end('root') + 0.2, 775, 385);
  d.pop(infCard, at('informal') + 0.06, end('informal') + 0.2, 775, 365);
  d.pop(jamG, at('goslow') + 0.06, end('goslow') + 0.2, 775, 380);
  d.pop(oluCard, at('olusosun') + 0.06, end('olusosun') + 0.2, 775, 365);
  d.pop(floodSteps, at('flood') + 0.06, end('flood') + 0.2, 775, 375);
  d.pop(utilCard, at('util') + 0.06, end('util') + 0.2, 785, 365);
  d.pop(econComp, at('econ') + 0.06, end('econ') + 0.25, 780, 370);

  return t => {
    d.upd(t);
    sixItems.forEach((bg, i) => op(bg, P(t, mid('root', 0.22 + i * 0.11), 0.3, pop)));
    // Makoko visible across makoko..makokorisk
    const mv = win(t, at('makoko') - 0.05, end('makokorisk') + 0.2, 0.22);
    op(makG, mv);
    if (mv > 0) {
      tr(makG, 775, 385);
      // gentle paddling canoe along lagoon
      const cx = kx + 295 + Math.sin(t * 0.9) * 32;
      tr(canoe, cx, ky + 186);
      const isRisk = t >= at('makokorisk') - 0.05;
      op(floodLine, isRisk ? P(t, at('makokorisk') + 0.12, 0.4, linear) : 0);
      op(makLiveChip, isRisk ? 0 : 1);
      op(makDemChip, isRisk ? P(t, mid('makokorisk', 0.45), 0.35, pop) : 0);
    }
    // Slight crawling cars in go-slow
    cars.forEach(c => {
      const creep = Math.sin(t * 2 + c.bi) * 4;
      attr(c.el, 'x', c.baseX + creep);
    });
    // 3-mark flood steps
    floodSteps.step(1 + 2.5 * P(t, at('flood') + 0.15, 2.8, linear));
  };
});
