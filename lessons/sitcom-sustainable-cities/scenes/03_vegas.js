/* Scene 3: A city in the desert: Las Vegas.
   Mojave Desert climate card, animated Clark County population growth bar chart (1970-2020),
   percentage increase calculation + DIVIDE BY OLD stamp, Lake Mead 90% & Hoover Dam supply card,
   July 2022 bathtub-ring drought cutaway, SHOWPIECE custom animated Las Vegas Water Loop
   (indoor return-flow credits via Las Vegas Wash vs outdoor evaporation heat waves),
   turf-removal rebates / xeriscaping / 2021 Nevada law card, and balanced evaluation compare. */
scene('vegas', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Mojave Desert climate stats ('desert') ---------- */
  const desG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, desG);
  T(desG, 0, -166, 'LAS VEGAS · MOJAVE DESERT, NEVADA', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const desTiles = [
    [-212, '~100 mm', 'rain per year\n(hot desert <250 mm)', GEO.sky],
    [0, '>40 °C', 'July summer days\n→ fast evaporation', GEO.coral],
    [212, '~40 m', 'visitors every year\n+ pools & fountains', GEO.amber],
  ].map(([tx, big, sub, col]) => {
    const g = G(desG); tr(g, tx, 8);
    E('rect', { x: -96, y: -118, width: 192, height: 236, rx: 18, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -24, big, { size: 42, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 36, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 27 });
    return g;
  });
  T(desG, 0, 176, 'Less rain in a whole year than Singapore gets in one wet month!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* ---------- 2. Clark County population growth bar chart ('growth') ---------- */
  const popG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, popG);
  T(popG, 0, -178, 'CLARK COUNTY (LAS VEGAS) POPULATION', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const bx0 = -260, by0 = 128, bw = 540, bh = 250;
  E('path', { d: `M${bx0},${by0 - bh} L${bx0},${by0} L${bx0 + bw},${by0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, popG);
  [0, 1, 2].forEach(m => {
    const yy = by0 - (m / 2.5) * bh;
    E('line', { x1: bx0, y1: yy, x2: bx0 + bw, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, popG);
    T(popG, bx0 - 12, yy + 6, m + 'm', { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  const popData = [
    ['1970', 0.27, '270k', '#38BDF8'],
    ['1990', 0.74, '740k', '#38BDF8'],
    ['2000', 1.38, '1.38m', '#FBBF24'],
    ['2010', 1.95, '1.95m', '#FB923C'],
    ['2020', 2.27, '2.27m', '#EF4444'],
  ];
  const popBars = popData.map(([yr, val, lbl, col], i) => {
    const cx = bx0 + 54 + i * 106;
    const targetH = (val / 2.5) * bh;
    const rect = E('rect', { x: cx - 32, y: by0, width: 64, height: 0, rx: 6, fill: col }, popG);
    const valT = T(popG, cx, by0 - targetH - 10, lbl, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(popG, cx, by0 + 28, yr, { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { rect, valT, targetH };
  });
  T(popG, 0, 194, 'Mostly low-density **urban sprawl** — lawns, pools & cars', { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });

  /* ---------- 3. Percentage increase calc ('pct') ---------- */
  const pctCard = geoCard(d.fg, '**% increase = (new − old) ÷ old × 100**\n• **1990 → 2020:** (2,270,000 − 740,000) = **1,530,000**\n• Divide by **OLD** (740,000): 1,530,000 ÷ 740,000 × 100 ≈ **207%**\n• Population roughly **tripled** in 30 years!', { w: 710, size: 26, tab: 'PERCENTAGE INCREASE', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });
  const oldStamp = geoStamp(d.fg, 'DIVIDE BY OLD!', '#EF4444');

  /* ---------- 4. Lake Mead & Colorado River supply ('mead') ---------- */
  const meadCard = geoCard(d.fg, '**Where Las Vegas’s Water Comes From:**\n• **~90% from Lake Mead**, behind the **Hoover Dam (1936)** on the **Colorado River** (fed by Rocky Mountain snowmelt)\n• Shared by **7 US states & Mexico** — Nevada’s share is smallest (**300,000 acre-feet/yr**)\n• Remaining **~10%** is groundwater', { w: 700, size: 25, tab: 'ONE SHRINKING RIVER', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 5. Drought & July 2022 'bathtub ring' ('drought') ---------- */
  const drtG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, drtG);
  T(drtG, 0, -178, 'LAKE MEAD DROUGHT CRISIS', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Canyon cutaway showing white mineral 'bathtub ring' + dropping water level + third intake pipe
  E('rect', { x: -300, y: -142, width: 600, height: 244, rx: 14, fill: '#1C1917', stroke: '#475569', 'stroke-width': 2.5 }, drtG);
  // Canyon walls (brown rock)
  E('polygon', { points: '-300,-142 -210,-142 -150,102 -300,102', fill: '#9A3412' }, drtG);
  E('polygon', { points: '300,-142 210,-142 150,102 300,102', fill: '#9A3412' }, drtG);
  // White mineral bathtub ring (former high-water mark)
  E('polygon', { points: '-200,-98 -178,-10 -150,102 -174,102 -214,-98', fill: '#F1F5F9', opacity: 0.92 }, drtG);
  E('polygon', { points: '200,-98 178,-10 150,102 174,102 214,-98', fill: '#F1F5F9', opacity: 0.92 }, drtG);
  // Dashed old high water line
  E('line', { x1: -206, y1: -98, x2: 206, y2: -98, stroke: '#E2E8F0', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, drtG);
  T(drtG, 0, -108, 'Former high-water level', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Animated dropping water body (starts near -80, drops to +34 for ~quarter full)
  const lakeWater = E('rect', { x: -178, y: 30, width: 356, height: 72, fill: '#0284C7', opacity: 0.9 }, drtG);
  T(drtG, 0, -34, 'White mineral “bathtub ring”', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(drtG, 0, 74, 'July 2022 record low (~¼ full)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Deep third intake pipe ("third straw", 2015)
  const straw = G(drtG);
  E('path', { d: 'M120,86 L246,86 L246,42', fill: 'none', stroke: '#38BDF8', 'stroke-width': 8, 'stroke-linecap': 'round' }, straw);
  E('circle', { cx: 120, cy: 86, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, straw);
  T(straw, 246, 28, '3rd intake', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(drtG, 0, 144, '• **2021:** First-ever official Colorado River shortage declared', { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FCA5A5', font: FB });
  T(drtG, 0, 178, '• **2015** deep “third intake” + **2020** low-lake pumping station', { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#7DD3FC', font: FB });

  /* ---------- 6. SHOWPIECE: Custom Animated Las Vegas Water Loop ('loop') ---------- */
  const loopG = G(d.fg);
  E('rect', { x: -348, y: -242, width: 696, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, loopG);
  T(loopG, 0, -198, 'LAS VEGAS WATER LOOP: INDOOR vs OUTDOOR', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  const boxNode = (x, y, w, h, fill, stroke, title, sub) => {
    const g = G(loopG); tr(g, x, y);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill, stroke, 'stroke-width': 3 }, g);
    T(g, 0, sub ? -10 : 7, title, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (sub) T(g, 0, 18, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });
    return g;
  };
  boxNode(-215, -108, 200, 88, '#0C4A6E', '#38BDF8', 'LAKE MEAD (~90%)', '+ ~10% groundwater');
  boxNode(0, -108, 152, 74, '#1E3A5F', '#7DD3FC', 'TREATMENT', 'cleaned supply');
  boxNode(215, -108, 198, 88, '#1E293B', '#CBD5E1', 'CITY USE', 'homes, hotels, casinos');

  const indoorNode = boxNode(-10, 72, 212, 114, '#14532D', '#4ADE80', 'INDOOR WATER', 'showers, sinks, toilets\n→ sewers & treated');
  const outdoorNode = boxNode(215, 72, 200, 114, '#7F1D1D', '#EF4444', 'OUTDOOR WATER', 'lawns, pools, cooling\nLOST: EVAPORATES!');
  const evapWaves = heatWaves(loopG, { n: 4, h: 36, spacing: 26, color: '#FB923C', width: 4.5 });
  tr(evapWaves, 215, 8);

  // Flow arrows
  const a1 = arrow(loopG, -112, -108, -78, -108, { color: '#38BDF8', width: 4.5, head: 13 });
  const a2 = arrow(loopG, 78, -108, 114, -108, { color: '#38BDF8', width: 4.5, head: 13 });
  const aIn = arrow(loopG, 165, -62, 48, 12, { color: '#4ADE80', width: 4.5, head: 13 });
  const aOut = arrow(loopG, 215, -62, 215, 12, { color: '#EF4444', width: 4.5, head: 13 });
  // Return-flow loop path from indoor back to Lake Mead via Las Vegas Wash
  const retPath = E('path', {
    d: 'M-118,72 L-238,72 L-238,-56',
    fill: 'none', stroke: '#4ADE80', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, loopG);
  const retHead = E('polygon', { points: '-238,-64 -247,-48 -229,-48', fill: '#4ADE80' }, loopG);
  const retTag = G(loopG); tr(retTag, -234, 146);
  E('rect', { x: -102, y: -32, width: 204, height: 64, rx: 12, fill: '#064E3B', stroke: '#4ADE80', 'stroke-width': 2.5 }, retTag);
  T(retTag, 0, -4, 'Las Vegas Wash', { size: 18, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(retTag, 0, 20, 'RETURN-FLOW CREDITS', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(loopG, 0, 214, 'Indoor water is recycled — cutting **outdoor lawns** saves water for good!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* ---------- 7. Water-saving rules ('save') ---------- */
  const saveSteps = geoSteps(d.fg, 'HOW LAS VEGAS CUTS OUTDOOR WATER USE', [
    '**Turf rebates:** swap lawns → **xeriscaping**',
    '**2021 Nevada law:** bans **non-functional turf**',
    'Deadline: **end of 2026** for Colorado River water',
    '**Schedules, fines**, tiered prices & pool limits',
  ], { w: 720, stroke: GEO.emerald });

  /* ---------- 8. Balanced evaluation ('verdict') ---------- */
  const verdCmp = geoCompare(d.fg,
    { title: 'PROGRESS ✓', body: '• Uses **less** Colorado River water than early 2000s despite growth\n• Indoor recycling + turf ban\n• Strong **tourism economy**', col: GEO.emerald },
    { title: 'SERIOUS RISKS ✗', body: '• Relies on **one shrinking river**\n• Car-heavy **urban sprawl**\n• Intense **urban heat island**\n**Verdict:** better, still at risk!', col: GEO.coral },
    { w: 710 }
  );

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'shock' } } })
    .shot(at('growth') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('pct') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('mead') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('drought') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0 } } })
    .shot(at('loop') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('save') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('verdict') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.96, mood: 'neutral' } } });

  d.pop(desG, at('desert') + 0.06, end('desert') + 0.2, 775, 385);
  d.pop(popG, at('growth') + 0.06, end('growth') + 0.2, 775, 385);
  d.pop(pctCard, at('pct') + 0.06, end('pct') + 0.2, 775, 325);
  d.pop(meadCard, at('mead') + 0.06, end('mead') + 0.2, 775, 370);
  d.pop(drtG, at('drought') + 0.06, end('drought') + 0.2, 775, 385);
  d.pop(loopG, at('loop') + 0.05, end('loop') + 0.2, 775, 388);
  d.pop(saveSteps, at('save') + 0.06, end('save') + 0.2, 775, 380);
  d.pop(verdCmp, at('verdict') + 0.06, end('verdict') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    desTiles.forEach((g, i) => op(g, P(t, mid('desert', 0.08 + i * 0.24), 0.35, pop)));
    // Bar chart grow
    popBars.forEach(({ rect, valT, targetH }, i) => {
      const p = P(t, mid('growth', 0.20 + i * 0.12), 0.55, easeOut);
      const h = targetH * p;
      attr(rect, 'y', by0 - h); attr(rect, 'height', h);
      op(valT, P(t, mid('growth', 0.26 + i * 0.12), 0.25, linear));
    });
    // DIVIDE BY OLD stamp during 'pct'
    const stOn = win(t, mid('pct', 0.55), end('pct') + 0.2, 0.15);
    tr(oldStamp, 775, 565);
    oldStamp.set(stOn > 0 ? P(t, mid('pct', 0.55), 0.4, linear) : 0);
    if (stOn <= 0.01) op(oldStamp, 0);
    // Drought lake drop animation
    const dropP = P(t, mid('drought', 0.18), 1.4, easeOut);
    const wy = lerp(-76, 32, dropP);
    attr(lakeWater, 'y', wy); attr(lakeWater, 'height', 102 - wy);
    op(straw, P(t, mid('drought', 0.65), 0.35, pop));
    // Water loop animation
    a1.set(P(t, at('loop') + 0.1, 0.4, easeOut));
    a2.set(P(t, at('loop') + 0.3, 0.4, easeOut));
    const pIn = P(t, mid('loop', 0.12), 0.5, easeOut);
    aIn.set(pIn); op(indoorNode, pIn);
    const pRet = P(t, mid('loop', 0.34), 0.9, easeOut);
    retPath.setAttribute('stroke-dashoffset', (1 - pRet).toFixed(4));
    op(retHead, pRet > 0.88 ? 1 : 0);
    op(retTag, P(t, mid('loop', 0.46), 0.35, pop));
    const pOut = P(t, mid('loop', 0.68), 0.5, easeOut);
    aOut.set(pOut); op(outdoorNode, pOut);
    op(evapWaves, pOut); evapWaves.upd(t);
    // Save steps reveal
    const sp = t < at('save') ? 0 : 1 + clamp((t - at('save')) / Math.max(0.5, (end('save') - at('save')) * 0.78)) * 3.5;
    saveSteps.step(sp);
  };
});
