/* Scene 1: Over-, under- & optimum population.
   Custom animated SVGs: (1) Resources-vs-People Seesaw tilting across Under / Over / Optimum,
   (2) Optimum-Population Hump Curve with dashed better-technology shift up and right,
   (3) Malthus (1798) geometric vs arithmetic growth graph + Boserup (1965) Green Revolution curve,
   plus carrying capacity steps (900 ÷ 0.25 = 3,600 vs 4,200) and USA vs Niger CO2 consumption bars. */
scene('balance', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('atlas'); d.who('compass');

  /* ---------- 'def': Core definition card ---------- */
  const defCard = geoCard(d.fg, '**Population is weighed against TWO things:**\n• **Resources** — food, water, energy, land, and jobs\n• **Technology** — how effectively we use those resources', { w: 690, size: 28, tab: 'GEOGRAPHER’S RULE', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- 'sgni': Singapore vs Niger + stamp ---------- */
  const sgniCmp = geoCompare(d.fg,
    { title: 'SINGAPORE (~8,000/km²)', body: 'High density, **NOT** over-populated\nImports **>90%** of food; makes **NEWater**\nStrong economy & technology', col: GEO.emerald },
    { title: 'NIGER (~20/km²)', body: 'Low density, yet faces pressure\n**Droughts & poor soils**\nLimited farming technology', col: GEO.amber },
    { w: 710 }
  );
  const densStamp = geoStamp(d.fg, 'DENSITY ≠ OVER-POPULATION', '#EF4444');

  /* ---------- 'seesaw' & 'opt': Custom Animated Resources-vs-People Seesaw ---------- */
  const seeG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, seeG);
  const seeTitle = T(seeG, 0, -182, 'PEOPLE vs RESOURCES & TECHNOLOGY', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Fulcrum triangle at (0, 62)
  E('polygon', { points: '0,10 -44,86 44,86', fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 3 }, seeG);
  E('circle', { cx: 0, cy: 14, r: 9, fill: '#FEF3C7' }, seeG);
  // Rotating beam around (0, 14)
  const beam = G(seeG); tr(beam, 0, 14);
  E('rect', { x: -245, y: -10, width: 490, height: 20, rx: 10, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, beam);
  // Left pan: PEOPLE
  const panL = G(beam); tr(panL, -185, -14);
  E('rect', { x: -86, y: -74, width: 172, height: 74, rx: 14, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 3 }, panL);
  T(panL, 0, -42, 'PEOPLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const peopleSub = T(panL, 0, -14, 'Too many!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Right pan: RESOURCES + TECH
  const panR = G(beam); tr(panR, 185, -14);
  E('rect', { x: -92, y: -74, width: 184, height: 74, rx: 14, fill: '#14532D', stroke: '#86EFAC', 'stroke-width': 3 }, panR);
  T(panR, 0, -42, 'RESOURCES', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const resSub = T(panR, 0, -14, '+ Technology', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Status box at bottom
  const seeStatBox = E('rect', { x: -310, y: 108, width: 620, height: 96, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: GEO.coral, 'stroke-width': 3 }, seeG);
  const seeHead = T(seeG, 0, 144, 'OVER-POPULATION', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const seeDesc = T(seeG, 0, 180, 'Shortages, unemployment, crowded housing', { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB });

  /* ---------- 'curve': Custom Animated Optimum-Population Hump Curve ---------- */
  const curG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, curG);
  T(curG, 0, -184, 'THE OPTIMUM POPULATION CURVE', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Axes: origin (-255, 132), x to +290, y to -138
  E('path', { d: 'M-255,-138 L-255,132 L290,132', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, curG);
  E('polygon', { points: '295,132 282,125 282,139', fill: '#E2E8F0' }, curG);
  E('polygon', { points: '-255,-143 -262,-130 -248,-130', fill: '#E2E8F0' }, curG);
  T(curG, 20, 168, 'Population size (fixed resources) →', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const yLbl = T(curG, -286, 0, 'Standard of living', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  yLbl.setAttribute('transform', 'rotate(-90 -286 0)');
  // Solid curve peaking at (-20, -76)
  const solidC = E('path', {
    d: 'M-235,112 C-145,-125 105,-125 215,104',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, curG);
  // Dashed better-tech curve shifting UP and RIGHT, peaking at (48, -118)
  const techC = E('path', {
    d: 'M-235,108 C-110,-168 180,-168 282,66',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-dasharray': '10 7', 'stroke-linecap': 'round',
  }, curG);
  // Peak vertical line + dot + label
  const peakG = G(curG);
  E('line', { x1: -15, y1: -66, x2: -15, y2: 132, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, peakG);
  E('circle', { cx: -15, cy: -66, r: 8, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2.5 }, peakG);
  E('rect', { x: -102, y: -48, width: 174, height: 30, rx: 8, fill: 'rgba(10,28,44,0.92)', stroke: '#FFE45C', 'stroke-width': 2 }, peakG);
  T(peakG, -15, -26, 'OPTIMUM PEAK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Under & Over shaded labels inside base
  E('rect', { x: -222, y: 74, width: 185, height: 46, rx: 10, fill: 'rgba(34,197,94,0.22)', stroke: '#56D69B', 'stroke-width': 2 }, peakG);
  T(peakG, -130, 104, 'Under-populated', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('rect', { x: 10, y: 74, width: 185, height: 46, rx: 10, fill: 'rgba(239,68,68,0.22)', stroke: '#F87171', 'stroke-width': 2 }, peakG);
  T(peakG, 102, 104, 'Over-populated', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Tech shift badge
  const techLbl = chip(curG, 'Better tech → shifts UP & RIGHT!', { size: 20, fill: '#0F332B', stroke: '#56D69B', sw: 2.5, color: '#86EFAC' });
  tr(techLbl, 128, -136);

  /* ---------- 'valley': Carrying capacity worked example ---------- */
  const valSteps = geoSteps(d.fg, 'CARRYING CAPACITY — VALLEY EXAMPLE', [
    'Formula: **food produced ÷ need per person**',
    '**900 tonnes ÷ 0.25 tonnes = 3,600 people**',
    'Actual: **4,200 − 3,600 = 600 over** (on food)',
    'Fix: **trade for food** or **boost yields**',
  ], { w: 700, stroke: GEO.gold });

  /* ---------- 'malthus' & 'boserup': Custom Animated Growth Graph ---------- */
  const mbG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, mbG);
  const mbTitle = T(mbG, 0, -184, 'MALTHUS (1798) vs BOSERUP (1965)', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Plot: x = -245..+245 (0..100 yrs), y = +118..-122 (0..16 units)
  const mx = yr => -245 + (yr / 100) * 490;
  const my = u => 118 - (u / 16) * 240;
  [0, 4, 8, 12, 16].forEach(u => {
    E('line', { x1: -245, y1: my(u), x2: 245, y2: my(u), stroke: '#1E3A5F', 'stroke-width': 1.2 }, mbG);
    T(mbG, -258, my(u) + 6, String(u), { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  [0, 25, 50, 75, 100].forEach(yr => {
    T(mbG, mx(yr), 144, yr + 'y', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  E('path', { d: 'M-245,-122 L-245,118 L245,118', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, mbG);
  // Population geometric: (0,1),(25,2),(50,4),(75,8),(100,16)
  const popPts = [[0, 1], [25, 2], [50, 4], [75, 8], [100, 16]];
  const popPath = E('path', {
    d: 'M' + popPts.map(([yr, u]) => `${mx(yr).toFixed(1)},${my(u).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#F87171', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, mbG);
  // Food arithmetic: (0,1),(25,2),(50,3),(75,4),(100,5)
  const foodPts = [[0, 1], [25, 2], [50, 3], [75, 4], [100, 5]];
  const foodPath = E('path', {
    d: 'M' + foodPts.map(([yr, u]) => `${mx(yr).toFixed(1)},${my(u).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#FFB547', 'stroke-width': 5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, mbG);
  const popTag = chip(mbG, 'People: 1→16 (doubling)', { size: 19, fill: '#7F1D1D', stroke: '#F87171', sw: 2, color: '#FFFFFF', h: 32 });
  tr(popTag, 76, -104);
  const foodTag = chip(mbG, 'Food: 1→5 (linear)', { size: 19, fill: '#78350F', stroke: '#FFB547', sw: 2, color: '#FFFFFF', h: 32 });
  tr(foodTag, 145, 58);
  const chkChip = chip(mbG, 'Malthus: famine, disease, war “checks”', { size: 20, fill: '#450A0A', stroke: '#EF4444', sw: 2.5, color: '#FCA5A5', h: 36 });
  tr(chkChip, 0, 184);
  // Boserup stepped green invention line jumping up above population!
  const bosPath = E('path', {
    d: `M${mx(0)},${my(1)} L${mx(35)},${my(2.6)} Q${mx(52)},${my(7.5)} ${mx(66)},${my(9.2)} Q${mx(82)},${my(14.5)} ${mx(100)},${my(16.2)}`,
    fill: 'none', stroke: '#56D69B', 'stroke-width': 5.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, mbG);
  const bosTag = chip(mbG, 'Boserup: Green Revolution!', { size: 19, fill: '#0F332B', stroke: '#56D69B', sw: 2.5, color: '#86EFAC', h: 32 });
  tr(bosTag, -60, -56);
  const mnChip = chip(mbG, 'Malthus = Misery  ·  Boserup = Brains', { size: 21, fill: '#0F766E', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C', h: 38 });
  tr(mnChip, 0, 184);

  /* ---------- 'co2': Consumption CO2 comparison ---------- */
  const co2G = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, co2G);
  T(co2G, 0, -168, 'CONSUMPTION MATTERS!  (CO₂ per person, ~2022)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // USA bar
  T(co2G, -290, -92, 'USA', { size: 26, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -290, y: -76, width: 580, height: 50, rx: 12, fill: '#122E44', stroke: '#334155', 'stroke-width': 2 }, co2G);
  const barUSA = E('rect', { x: -290, y: -76, width: 520, height: 50, rx: 12, fill: '#EF4444' }, co2G);
  T(co2G, -270, -43, '~14–15 tonnes CO₂ / year', { size: 23, weight: 800, fill: '#FFFFFF' });
  // Niger bar
  T(co2G, -290, 26, 'NIGER', { size: 26, weight: 800, fill: '#86EFAC' });
  E('rect', { x: -290, y: 42, width: 580, height: 50, rx: 12, fill: '#122E44', stroke: '#334155', 'stroke-width': 2 }, co2G);
  const barNig = E('rect', { x: -290, y: 42, width: 10, height: 50, rx: 5, fill: '#56D69B' }, co2G);
  T(co2G, -264, 75, '~0.1 tonnes CO₂ / year   (over 100× less!)', { size: 23, weight: 800, fill: '#A7F3D0' });
  // Formula footer
  const eqChip = chip(co2G, 'Impact = Numbers × Consumption × Technology', { size: 23, fill: '#0F332B', stroke: GEO.gold, sw: 3, color: '#FFE45C', h: 48 });
  tr(eqChip, 0, 152);

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('sgni') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('seesaw') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('opt') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('curve') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('valley') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.04, mood: 'smug', spin: true } } })
    .shot(at('malthus') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'shock' } } })
    .shot(at('boserup') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.8 } } })
    .shot(at('co2') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'neutral', clip: 1 } } });

  d.pop(defCard, at('def') + 0.05, end('def') + 0.2, 775, 360);
  d.pop(sgniCmp, at('sgni') + 0.06, end('sgni') + 0.2, 775, 315);
  d.pop(seeG, at('seesaw') + 0.06, end('opt') + 0.2, 775, 385);
  d.pop(curG, at('curve') + 0.06, end('curve') + 0.2, 775, 385);
  d.pop(valSteps, at('valley') + 0.06, end('valley') + 0.2, 785, 375);
  d.pop(mbG, at('malthus') + 0.06, end('boserup') + 0.2, 775, 385);
  d.pop(co2G, at('co2') + 0.06, end('co2') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    // Stamp during sgni
    const stOn = win(t, mid('sgni', 0.52), end('sgni') + 0.2, 0.15);
    tr(densStamp, 775, 555, 0.85);
    densStamp.set(stOn > 0 ? P(t, mid('sgni', 0.52), 0.35, linear) : 0);
    if (stOn <= 0.01) op(densStamp, 0);

    // Seesaw animation across 'seesaw' (Over -> Under) and 'opt' (Balanced Optimum!)
    let ang = -14;
    if (t >= mid('seesaw', 0.5) && t < at('opt')) {
      ang = lerp(-14, 14, P(t, mid('seesaw', 0.5), 0.7, ease));
      setText(seeHead, 'UNDER-POPULATION  (e.g. Canada, Australia)');
      setText(seeDesc, 'Too few people to make full use of rich resources');
      setText(peopleSub, 'Too few!');
      setText(resSub, 'Unused wealth');
      attr(seeHead, 'fill', '#86EFAC'); attr(seeStatBox, 'stroke', GEO.emerald);
    } else if (t >= at('opt')) {
      ang = lerp(14, 0, P(t, at('opt'), 0.7, ease));
      setText(seeHead, 'OPTIMUM POPULATION  &  CARRYING CAPACITY');
      setText(seeDesc, 'Highest living standard per person · sustainable limit');
      setText(peopleSub, 'Just right!');
      setText(resSub, 'Well balanced');
      attr(seeHead, 'fill', '#FFE45C'); attr(seeStatBox, 'stroke', GEO.gold);
    } else {
      setText(seeHead, 'OVER-POPULATION');
      setText(seeDesc, 'Too many people → shortages, unemployment, crowding');
      setText(peopleSub, 'Too many!');
      setText(resSub, 'Stretched thin');
      attr(seeHead, 'fill', '#FCA5A5'); attr(seeStatBox, 'stroke', GEO.coral);
    }
    tr(beam, 0, 14, 1, ang);

    // Optimum curve draw + dashed tech shift
    const cp = P(t, at('curve') + 0.1, 1.4, easeOut);
    solidC.setAttribute('stroke-dashoffset', (1 - cp).toFixed(4));
    op(peakG, P(t, mid('curve', 0.22), 0.35, pop));
    const tp = P(t, mid('curve', 0.45), 0.5, linear);
    op(techC, tp); op(techLbl, P(t, mid('curve', 0.5), 0.35, pop));

    // Carrying capacity steps
    const vs = t < at('valley') ? 0 : 1 + clamp((t - at('valley')) / Math.max(0.5, (end('valley') - at('valley')) * 0.7)) * 3.5;
    valSteps.step(vs);

    // Malthus & Boserup graph
    const mp = P(t, at('malthus') + 0.12, 1.8, easeOut);
    popPath.setAttribute('stroke-dashoffset', (1 - mp).toFixed(4));
    foodPath.setAttribute('stroke-dashoffset', (1 - mp).toFixed(4));
    op(popTag, P(t, mid('malthus', 0.28), 0.3, pop));
    op(foodTag, P(t, mid('malthus', 0.52), 0.3, pop));
    const inBos = t >= at('boserup') - 0.05;
    op(chkChip, inBos ? 0 : P(t, mid('malthus', 0.72), 0.3, pop));
    const bp = P(t, at('boserup') + 0.12, 1.5, easeOut);
    bosPath.setAttribute('stroke-dashoffset', (1 - bp).toFixed(4));
    op(bosTag, P(t, mid('boserup', 0.32), 0.3, pop));
    op(mnChip, inBos ? P(t, mid('boserup', 0.65), 0.35, pop) : 0);

    // CO2 bar growth
    const c2p = P(t, at('co2') + 0.15, 0.9, easeOut);
    attr(barUSA, 'width', Math.max(10, 520 * c2p));
    attr(barNig, 'width', Math.max(4, 10 * c2p));
  };
});
