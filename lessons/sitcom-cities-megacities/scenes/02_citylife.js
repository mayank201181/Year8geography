/* Scene 2: City life & land-use zones.
   Opportunities vs Challenges geoCompare + SEE chip, Delhi smog / UN-Habitat slums / urban heat island card,
   Custom animated Concentric-Ring Urban Land-Use Model SVG (Burgess 1925: CBD, Inner city, Suburbs, Rural-urban fringe
   with CBD spotlight + outward gradient arrow), Wei Ling's Transect geoSteps, Singapore HDB new towns card, and PEEL tip. */
scene('citylife', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('monsoon'); d.who('mr_lim'); d.who('compass'); d.who('atlas');

  /* ---------- 'why_in': Opportunities vs Challenges + SEE ---------- */
  const seeG = G(d.fg);
  const cmpOC = geoCompare(seeG,
    { title: 'OPPORTUNITIES (+)', body: '• **Jobs & higher wages**\n• Hospitals, universities\n• Culture & connections\n• **Singapore MRT**, Tokyo rail', col: GEO.emerald },
    { title: 'CHALLENGES (−)', body: '• Traffic **congestion**\n• Air pollution & smog\n• High housing costs\n• Rich/poor **inequality**', col: GEO.coral },
    { w: 700 }
  );
  tr(cmpOC, 0, -34);
  const seeChip = chip(seeG, 'Sort impacts with SEE: Social · Economic · Environmental', { size: 22, fill: '#0F332B', stroke: GEO.gold, sw: 3, color: '#FFE45C', padX: 20, h: 46 });
  tr(seeChip, 0, 178);

  /* ---------- 'chal': Major urban challenges showcase ---------- */
  const chalG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, chalG);
  T(chalG, 0, -178, 'THREE MAJOR URBAN CHALLENGES', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const chalItems = [
    ['DELHI’S WINTER SMOG', 'Vehicle exhaust, industry & crop burning → **asthma**', GEO.coral, -96],
    ['INFORMAL SETTLEMENTS (SLUMS)', 'UN-Habitat: over **1 billion** people worldwide live in slums', GEO.amber, 24],
    ['URBAN HEAT ISLAND', 'Concrete, glass & traffic make cities **°C warmer** at night', GEO.rose, 144],
  ].map(([hd, bd, col, yy]) => {
    const cg = G(chalG); tr(cg, 0, yy);
    E('rect', { x: -316, y: -48, width: 632, height: 96, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, -296, -12, hd, { size: 21, weight: 800, fill: col });
    T(cg, -296, 22, bd, { size: 19, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
    return cg;
  });

  /* ---------- Custom SVG: Burgess Concentric-Ring Model ('model', 'cbd', 'out') ---------- */
  const ringG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, ringG);
  T(ringG, 0, -194, 'URBAN LAND-USE MODEL  (Burgess, 1925 — Chicago)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Concentric rings on left side of panel: centre (-165, 16)
  const rx0 = -165, ry0 = 16;
  const rFringe = E('circle', { cx: rx0, cy: ry0, r: 150, fill: '#BBF7D0', stroke: '#1E293B', 'stroke-width': 2.5, 'stroke-dasharray': '7 4' }, ringG);
  const rSub    = E('circle', { cx: rx0, cy: ry0, r: 112, fill: '#C7D2FE', stroke: '#1E293B', 'stroke-width': 2.5 }, ringG);
  const rInner  = E('circle', { cx: rx0, cy: ry0, r: 74,  fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2.5 }, ringG);
  const rCBD    = E('circle', { cx: rx0, cy: ry0, r: 36,  fill: '#FECACA', stroke: '#1E293B', 'stroke-width': 3 }, ringG);
  const ringCircles = [rCBD, rInner, rSub, rFringe];

  const lblCBD    = T(ringG, rx0, ry0 + 6, 'CBD', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const lblInner  = T(ringG, rx0, ry0 - 48, 'Inner city', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const lblSub    = T(ringG, rx0, ry0 - 86, 'Suburbs', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const lblFringe = T(ringG, rx0, ry0 - 124, 'Fringe', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // CBD pulse ring (visible during 'cbd')
  const cbdGlow = E('circle', { cx: rx0, cy: ry0, r: 44, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, ringG);

  // Outward arrow (animates during 'out')
  const outArr = arrow(ringG, rx0, ry0 + 38, rx0, ry0 + 150, { color: '#0F172A', width: 5, head: 14 });

  // Right-side sub-panel 1: during 'model'
  const modSide = G(ringG); tr(modSide, 172, 14);
  E('rect', { x: -162, y: -154, width: 324, height: 308, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: GEO.sky, 'stroke-width': 2.5 }, modSide);
  T(modSide, 0, -118, 'FOUR ZONES (CENTRE OUT)', { size: 19, weight: 800, anchor: 'middle', fill: GEO.sky });
  const zList = [
    ['CBD', 'Offices, shops, banks', '#FECACA', -76],
    ['Inner city', 'Old dense homes, industry', '#FDE68A', -24],
    ['Suburbs', 'Newer homes & gardens', '#C7D2FE', 28],
    ['Rural–urban fringe', 'Retail parks, farms', '#BBF7D0', 80],
  ];
  zList.forEach(([nm, ds, col, yy]) => {
    E('rect', { x: -144, y: yy - 14, width: 16, height: 16, rx: 3, fill: col, stroke: '#0F172A', 'stroke-width': 1.5 }, modSide);
    T(modSide, -118, yy, nm, { size: 19, weight: 800, fill: '#FFFFFF' });
    T(modSide, -118, yy + 20, ds, { size: 16, weight: 600, fill: '#CBD5E1', font: FB });
  });
  T(modSide, 0, 134, 'Cats In Smart Raincoats!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-side sub-panel 2: during 'cbd'
  const cbdSide = G(ringG); tr(cbdSide, 172, 14);
  E('rect', { x: -162, y: -154, width: 324, height: 308, rx: 16, fill: 'rgba(127,29,29,0.34)', stroke: GEO.gold, 'stroke-width': 3 }, cbdSide);
  T(cbdSide, 0, -112, 'CENTRAL BUSINESS DISTRICT', { size: 19, weight: 800, anchor: 'middle', fill: GEO.gold });
  [
    '• **Most accessible** hub\n  (roads & rail meet here)',
    '• **Highest land values**',
    '• Offices & shops build\n  **UPWARDS** (skyscrapers)',
    '• **Very few homes!**',
  ].forEach((txt, i) => {
    T(cbdSide, -142, -62 + i * 56, txt, { size: 20, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });
  });

  // Right-side sub-panel 3: during 'out'
  const outSide = G(ringG); tr(outSide, 172, 14);
  E('rect', { x: -162, y: -154, width: 324, height: 308, rx: 16, fill: 'rgba(6,78,59,0.34)', stroke: GEO.emerald, 'stroke-width': 3 }, outSide);
  T(outSide, 0, -112, 'MOVING OUTWARDS:', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const outPills = [
    ['Land values FALL ↓', '#FCA5A5', -56],
    ['Building density FALLS ↓', '#FDE68A', 2],
    ['Buildings get NEWER', '#BAE6FD', 60],
    ['More GREEN SPACE ↑', '#56D69B', 118],
  ].map(([txt, col, yy]) => {
    const pg = G(outSide); tr(pg, 0, yy);
    E('rect', { x: -140, y: -22, width: 280, height: 44, rx: 12, fill: 'rgba(10,28,44,0.85)', stroke: col, 'stroke-width': 2.5 }, pg);
    T(pg, 0, 7, txt, { size: 20, weight: 800, anchor: 'middle', fill: col });
    return pg;
  });

  T(ringG, 0, 206, 'Remember: a **model** is a simplified guide — NOT a map of every real city!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* ---------- 'transect': Wei Ling's Transect ---------- */
  const tranSteps = geoSteps(d.fg, 'WEI LING’S CITY TRANSECT (0 → 12 km)', [
    '**0 km:** 30-storey towers, shops → **CBD**',
    '**2 km:** Old terraces & old factory → **Inner city**',
    '**6 km:** Houses with gardens → **Suburbs**',
    '**12 km:** Retail park, golf, fields → **Fringe**',
  ], { w: 720, stroke: GEO.sky });

  /* ---------- 'sg_bend': Singapore bends the model ---------- */
  const sgCard = geoCard(d.fg, '**Real cities bend the Burgess rings!**\n• Coasts, rivers, transport routes & planning reshape cities.\n• **Singapore’s CBD:** Raffles Place & Marina Bay.\n• Planned **HDB new towns** (**Tampines, Jurong, Punggol**) each have their own town centre — **many mini-centres**, not neat rings!', { w: 700, size: 25, tab: 'SINGAPORE EXAMPLE', tabCol: '#DC2626', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 'peel': 4-mark PEEL exam tip ---------- */
  const peelCard = geoCard(d.fg, '**4-Mark “EXPLAIN” Answer (PEEL):**\n• **Point + Because/So + Named Example** (2 marks each!)\n• **Advantage:** Clustered businesses → jobs & wages → afford school & healthcare.\n• **Disadvantage:** Congestion → exhaust fumes → asthma (e.g. **Delhi’s winter smog**).', { w: 690, size: 25, tab: 'PEEL EXAM TECHNIQUE', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('chal') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0.5 } } })
    .shot(at('model') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('cbd') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('out') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('transect') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('sg_bend') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('peel') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.06, mood: 'happy' } } });

  d.pop(seeG, at('why_in') + 0.06, end('why_in') + 0.2, 775, 385);
  d.pop(chalG, at('chal') + 0.06, end('chal') + 0.2, 775, 385);
  d.pop(ringG, at('model') + 0.05, end('out') + 0.2, 775, 385);
  d.pop(tranSteps, at('transect') + 0.06, end('transect') + 0.2, 775, 375);
  d.pop(sgCard, at('sg_bend') + 0.06, end('sg_bend') + 0.2, 775, 370);
  d.pop(peelCard, at('peel') + 0.06, end('peel') + 0.25, 785, 370);

  return t => {
    d.upd(t);
    // Challenge items stagger in during 'chal'
    chalItems.forEach((cg, i) => op(cg, P(t, mid('chal', 0.06 + i * 0.28), 0.35, pop)));
    // Concentric rings pop in centre-outwards during 'model'
    ringCircles.forEach((el, i) => op(el, P(t, at('model') + 0.1 + i * 0.35, 0.35, pop)));
    [lblCBD, lblInner, lblSub, lblFringe].forEach((el, i) => op(el, P(t, at('model') + 0.2 + i * 0.35, 0.3, linear)));
    const inCBD = t >= at('cbd') - 0.05 && t < at('out') - 0.05;
    const inOut = t >= at('out') - 0.05;
    op(modSide, (!inCBD && !inOut) ? 1 : 0);
    op(cbdSide, inCBD ? P(t, at('cbd') + 0.06, 0.3, pop) : 0);
    op(cbdGlow, inCBD ? 0.55 + 0.45 * wave(t, 0.8) : 0);
    op(outSide, inOut ? P(t, at('out') + 0.06, 0.3, pop) : 0);
    op(outArr, inOut ? 1 : 0);
    outArr.set(inOut ? P(t, at('out') + 0.15, 1.0, easeOut) : 0);
    outPills.forEach((pg, i) => op(pg, inOut ? P(t, mid('out', 0.10 + i * 0.20), 0.3, pop) : 0));
    // Transect steps reveal
    const ts = t < at('transect') ? 0 : 1 + clamp((t - at('transect')) / Math.max(0.5, (end('transect') - at('transect')) * 0.78)) * 3.5;
    tranSteps.step(ts);
  };
});
