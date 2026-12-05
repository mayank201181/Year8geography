/* Scene 5: Managing the coast — hard vs soft engineering, cost-benefit analysis, Mappleton (Holderness),
   and Singapore's coastal defences (70%+ defended, East Coast Park breakwaters, +1 m by 2100, S$100 bn+, PUB,
   Pulau Tekong polder, Long Island study, Sungei Buloh & Pulau Ubin mangroves) + 6-mark evaluation blueprint. */
scene('manage', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('monsoon');

  /* ---------- 1. Why Manage + 4 Broad Options ('why') ---------- */
  const whyG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -190, 'WHY MANAGE? GLOBAL SEA-LEVEL RISE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('rect', { x: -322, y: -162, width: 644, height: 86, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: GEO.coral, 'stroke-width': 3 }, whyG);
  T(whyG, 0, -124, 'Global sea level rose roughly **20 cm** (1901–2018)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(whyG, 0, -92, '…and the rise is speeding up! Planners pick 4 options:', { size: 20, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  const optCards = [
    ['1. HOLD THE LINE', 'Keep coast where it is', GEO.sky, -162, -4],
    ['2. ADVANCE THE LINE', 'Reclaim land into sea', GEO.emerald, 162, -4],
    ['3. MANAGED RETREAT', 'Let low-value land flood', GEO.amber, -162, 134],
    ['4. DO NOTHING', 'No active intervention', GEO.rose, 162, 134],
  ].map(([ttl, sub, col, ox, oy]) => {
    const c = G(whyG); tr(c, ox, oy);
    E('rect', { x: -152, y: -56, width: 304, height: 112, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -14, ttl, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(c, 0, 24, sub, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return c;
  });

  /* ---------- 2. Hard Engineering 1: Recurved Sea Wall & Rock Armour SVG ('hard1') ---------- */
  const wallG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, wallG);
  T(wallG, 0, -190, 'HARD ENGINEERING: SEA WALL & ROCK ARMOUR', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const wx = -326, wy = -160, ww = 356, wh = 348;
  E('rect', { x: wx, y: wy, width: ww, height: wh, rx: 12, fill: '#0C2C44', stroke: '#334155', 'stroke-width': 2.5 }, wallG);
  // Sea right side
  E('rect', { x: wx + 188, y: wy + 184, width: ww - 188, height: wh - 184, fill: '#0284C7', opacity: 0.78 }, wallG);
  // Land + house left side
  E('rect', { x: wx, y: wy + 106, width: 170, height: wh - 106, fill: '#86EFAC', stroke: '#166534', 'stroke-width': 2 }, wallG);
  E('rect', { x: wx + 28, y: wy + 52, width: 52, height: 54, fill: '#F1F5F9', stroke: '#1E293B', 'stroke-width': 2.5 }, wallG);
  E('polygon', { points: `${wx + 20},${wy + 52} ${wx + 54},${wy + 24} ${wx + 88},${wy + 52}`, fill: '#EF4444', stroke: '#1E293B', 'stroke-width': 2.5 }, wallG);
  // Recurved concrete sea wall
  E('path', { d: `M${wx + 170},${wy + 106} L${wx + 216},${wy + 106} Q${wx + 230},${wy + 110} ${wx + 232},${wy + 124} Q${wx + 198},${wy + 136} ${wx + 198},${wy + 184} L${wx + 206},${wy + 286} L${wx + 170},${wy + 286} Z`, fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 3 }, wallG);
  // Beach slope
  E('polygon', { points: `${wx + 170},${wy + 286} ${wx + ww},${wy + 314} ${wx + ww},${wy + wh} ${wx + 170},${wy + wh}`, fill: '#FDE68A' }, wallG);
  // Rock armour boulders
  [[230, 268, 13], [218, 286, 14], [244, 290, 14], [268, 298, 12]].forEach(([bx, by, br]) =>
    E('circle', { cx: wx + bx, cy: wy + by, r: br, fill: '#94A3B8', stroke: '#1E293B', 'stroke-width': 2.5 }, wallG)
  );
  // Incoming wave + reflected wave arrows
  const inW = arrow(wallG, wx + 332, wy + 168, wx + 218, wy + 168, { color: '#38BDF8', width: 5.5, head: 14 });
  const refW = arrow(wallG, wx + 224, wy + 132, wx + 324, wy + 96, { color: '#EF4444', width: 5.5, head: 14, bend: -32 });
  T(wallG, wx + 284, wy + 78, 'Reflected!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wallG, wx + 86, wy + 212, 'Concrete\nsea wall', { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A', lh: 23 });
  T(wallG, wx + 266, wy + 336, 'Rock armour', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F' });
  // Info cards on right inside wallG
  E('rect', { x: 46, y: -158, width: 288, height: 162, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.coral, 'stroke-width': 2.5 }, wallG);
  T(wallG, 190, -124, 'SEA WALL', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wallG, 190, -86, 'Roughly **£5,000–£10,000/m**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(wallG, 190, -52, 'Reflects waves back out', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(wallG, 190, -22, 'Drawback: scours beach!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 46, y: 24, width: 288, height: 162, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.sky, 'stroke-width': 2.5 }, wallG);
  T(wallG, 190, 58, 'ROCK ARMOUR (Rip-rap)', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(wallG, 190, 96, 'Roughly **£1,000–£3,000/m**', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(wallG, 190, 130, 'Large boulders absorb energy', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(wallG, 190, 160, 'Drawback: imported rock', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 3. Hard Engineering 2: Groynes & Gabions ('hard2') ---------- */
  const hard2Cmp = geoCompare(d.fg,
    { title: 'GROYNES (Barriers)', body: 'Roughly **£5,000–£10,000 each** (timber)\n\nTrap drift sand to widen one beach — but **starve beaches further along**!', col: GEO.amber },
    { title: 'GABIONS (Wire Cages)', body: 'Cheap: **a few hundred £/m**\n\nWire cages filled with rocks absorb wave energy — but **wire rusts**, short life.', col: GEO.sky },
    { w: 700 }
  );

  /* ---------- 4. Soft Engineering ('soft') ---------- */
  const softG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, softG);
  T(softG, 0, -190, 'SOFT ENGINEERING — WORKING WITH NATURE', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const notDo = chip(softG, 'Soft engineering ≠ doing nothing!', { size: 20, fill: '#DC2626', color: '#FFFFFF', padX: 16 }); tr(notDo, 0, -142);
  const softRows = [
    ['BEACH NOURISHMENT', 'Add dredged sand (~**£2,000–£5,000/m**, repeated) · Dutch **Sand Motor** (2011)', GEO.amber],
    ['DUNE REGENERATION', 'Plant **marram grass** & fencing (~**£200–£2,000 / 100 m**) to trap sand', GEO.emerald],
    ['MANAGED RETREAT', 'Let low-value land flood → wave-absorbing **salt marsh** (land lost)', GEO.sky],
  ].map(([ttl, desc, col], i) => {
    const r = G(softG); tr(r, 0, -52 + i * 116);
    E('rect', { x: -328, y: -46, width: 656, height: 96, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -304, -10, ttl, { size: 21, weight: 800, fill: col });
    T(r, -304, 24, desc, { size: 16.5, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* ---------- 5. Cost-Benefit Analysis ('cba') ---------- */
  const cbaG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, cbaG);
  T(cbaG, 0, -168, 'COST–BENEFIT ANALYSIS', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('rect', { x: -318, y: -136, width: 636, height: 68, rx: 14, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, cbaG);
  T(cbaG, 0, -94, 'Benefit–cost ratio = Value protected ÷ Cost  (**> 1 = worth it**)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(cbaG, -310, -24, '1. Cost:  500 m × £6,000/m = **£3 million**', { size: 25, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C' });
  T(cbaG, -310, 26, '2. Property protected = **£12 million**', { size: 25, weight: 700, fill: '#E2E8F0', boldFill: '#7DD3FC' });
  const cbaRes = G(cbaG); tr(cbaRes, 0, 126);
  E('rect', { x: -318, y: -56, width: 636, height: 112, rx: 16, fill: 'rgba(20,52,74,0.95)', stroke: GEO.gold, 'stroke-width': 3.5 }, cbaRes);
  T(cbaRes, 0, -10, 'Ratio:  £12m ÷ £3m = **4**  (£4 saved per £1 spent)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(cbaRes, 0, 30, 'Still weigh maintenance, scoured beaches & downdrift erosion!', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 6. Mappleton, Holderness Case Study ('mapp') ---------- */
  const mappCard = geoCard(d.fg, '**MAPPLETON, HOLDERNESS (1991)**\n• About **£2 million** spent on **two rock groynes & rock armour**\n• Protected the village & main coastal road ✓\n• **Knock-on cost:** trapped southward drift → **cliff erosion increased just south** of the scheme!', { w: 700, size: 26, tab: 'UNINTENDED IMPACT', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* ---------- 7. Singapore Coastal Defences 1 ('sg1') ---------- */
  const sg1G = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, sg1G);
  T(sg1G, 0, -190, 'SINGAPORE: ALMOST ALL DEFENDED', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Top stat pills
  E('rect', { x: -326, y: -158, width: 310, height: 116, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, sg1G);
  T(sg1G, -171, -102, '70%+', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sg1G, -171, -60, 'Sea walls & rock revetments', { size: 19, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  E('rect', { x: 16, y: -158, width: 310, height: 116, rx: 16, fill: '#0F2B3C', stroke: GEO.sky, 'stroke-width': 3 }, sg1G);
  T(sg1G, 171, -102, '~25% · ≥ 4 m', { size: 40, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sg1G, 171, -60, 'Reclaimed since 1960s · min height', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Mini East Coast Park breakwaters diagram
  E('rect', { x: -326, y: -18, width: 652, height: 222, rx: 14, fill: '#0EA5E9', stroke: '#334155', 'stroke-width': 2.5 }, sg1G);
  E('path', { d: 'M-326,-18 L326,-18 L326,56 Q245,92 165,58 Q85,92 0,58 Q-85,92 -165,58 Q-245,92 -326,56 Z', fill: '#86EFAC', stroke: '#166534', 'stroke-width': 2 }, sg1G);
  E('path', { d: 'M-326,56 Q-245,92 -165,58 Q-85,92 0,58 Q85,92 165,58 Q245,92 326,56 L326,74 Q245,108 165,74 Q85,108 0,74 Q-85,108 -165,74 Q-245,108 -326,74 Z', fill: '#FDE68A' }, sg1G);
  [-165, 0, 165].forEach(bx => E('rect', { x: bx - 36, y: 112, width: 72, height: 16, rx: 6, fill: '#475569', stroke: '#FFFFFF', 'stroke-width': 2 }, sg1G));
  T(sg1G, 0, 26, 'EAST COAST PARK (Reclaimed Land)', { size: 22, weight: 800, anchor: 'middle', fill: '#14532D' });
  T(sg1G, 0, 164, 'Offshore rock breakwaters shelter artificial sandy bays!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* ---------- 8. Singapore 2100 Future Plan ('sg2') ---------- */
  const sg2G = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, sg2G);
  T(sg2G, 0, -190, 'SINGAPORE PLANNING FOR 2100', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('rect', { x: -326, y: -158, width: 652, height: 92, rx: 14, fill: 'rgba(2,132,199,0.22)', stroke: GEO.sky, 'stroke-width': 3 }, sg2G);
  T(sg2G, 0, -118, 'Up to **~1 m** sea-level rise by **2100**  ·  **S$100 billion+**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sg2G, 0, -84, 'PUB has led national coastal protection since 2020', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const sgPlans = [
    ['PULAU TEKONG POLDER', 'Low-lying land protected by a dyke (Dutch style)', GEO.sky],
    ['LONG ISLAND STUDY', 'Reclaimed land off East Coast Park + new reservoir', GEO.amber],
    ['SOFT MANGROVES', 'Sungei Buloh & Pulau Ubin trap silt & absorb waves', GEO.emerald],
  ].map(([ttl, desc, col], i) => {
    const r = G(sg2G); tr(r, 0, -2 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 76, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, -4, ttl, { size: 20, weight: 800, fill: col });
    T(r, -304, 24, desc, { size: 19, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* ---------- 9. 6-Mark Evaluation Blueprint ('eval') ---------- */
  const evalSteps = geoSteps(d.fg, '6-MARK EVALUATE: HARD vs SOFT', [
    'Case for **hard** (reliable for towns) + drawback (**cost, Mappleton**)',
    'Case for **soft** (cheaper, natural) + drawback (**repeats, land lost**)',
    'Quote **rough** figures & named examples (**Mappleton, Singapore**)',
    '**Justified judgement:** best choice depends on what’s protected!',
  ], { w: 710, stroke: GEO.gold });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'shock' } } })
    .shot(at('hard1') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('hard2') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'annoyed' } } })
    .shot(at('soft') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('cba') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('mapp') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'shock', rain: 0.7 } } })
    .shot(at('sg1') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('sg2') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('eval') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'happy', hand: 0.7 } } });

  d.pop(whyG, at('why') + 0.05, end('why') + 0.2, 775, 385);
  d.pop(wallG, at('hard1') + 0.05, end('hard1') + 0.2, 775, 385);
  d.pop(hard2Cmp, at('hard2') + 0.06, end('hard2') + 0.2, 775, 375);
  d.pop(softG, at('soft') + 0.05, end('soft') + 0.2, 775, 385);
  d.pop(cbaG, at('cba') + 0.05, end('cba') + 0.2, 775, 380);
  d.pop(mappCard, at('mapp') + 0.06, end('mapp') + 0.2, 775, 365);
  d.pop(sg1G, at('sg1') + 0.05, end('sg1') + 0.2, 775, 385);
  d.pop(sg2G, at('sg2') + 0.05, end('sg2') + 0.2, 775, 385);
  d.pop(evalSteps, at('eval') + 0.06, end('eval') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    optCards.forEach((c, i) => op(c, P(t, mid('why', 0.35 + i * 0.14), 0.3, pop)));
    inW.set(0.35 + 0.65 * wave(t, 1.4));
    refW.set(0.35 + 0.65 * wave(t, 1.4, 0.35));
    softRows.forEach((r, i) => op(r, P(t, mid('soft', 0.22 + i * 0.24), 0.3, pop)));
    op(cbaRes, P(t, mid('cba', 0.62), 0.35, pop));
    sgPlans.forEach((r, i) => op(r, P(t, mid('sg2', 0.42 + i * 0.18), 0.3, pop)));
    evalSteps.step(4 * P(t, at('eval') + 0.1, end('eval') - at('eval') - 0.3, linear) + 0.4);
  };
});
