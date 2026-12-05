/* Scene 1: What is a city? & Urbanisation.
   Custom animated Settlement Hierarchy Pyramid (6 levels + side arrows for threshold population, sphere of influence & count),
   Urban vs Rural geoCompare, % urban worked example (Country A 28m/50m = 56%), Singapore 100% urban city-state card,
   Global Urbanisation Trend Line (1950 30% -> 2007-08 50% -> 2023 57% -> 2050 68%), and Percentage Points trap + stamp. */
scene('hierarchy', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas');

  /* ---------- 'def': Settlement definition ---------- */
  const defCard = geoCard(d.fg, '**Settlement:** any place where people live — from a cluster of farmhouses to a city of **30 million+**.\n\nBecause every country sets its own rules, always ask: **which definition is being used?**', { w: 690, size: 28, tab: 'SETTLEMENTS', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- Custom SVG: 6-tier Settlement Hierarchy Pyramid ('pyramid' & 'why_pyr') ---------- */
  const pyrG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, pyrG);
  T(pyrG, 0, -192, 'THE SETTLEMENT HIERARCHY PYRAMID', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // 6 tiers from bottom (i=0: Hamlet) to top (i=5: Megacity)
  const tiers = [
    ['Hamlet', 'a few houses', '#FDE68A', 476, 422],
    ['Village', 'hundreds · small shop', '#BBF7D0', 422, 368],
    ['Town', 'thousands · supermarket', '#BAE6FD', 368, 314],
    ['City', '100,000s · hospital, uni', '#E2E8F0', 314, 260],
    ['Conurbation', 'millions · merged cities', '#C7D2FE', 260, 206],
    ['Megacity', '10 million+ · global HQ', '#FECACA', 206, 154],
  ];
  const tierEls = tiers.map(([name, sub, fill, wBot, wTop], i) => {
    const tg = G(pyrG);
    const yBot = 152 - i * 52, yTop = yBot - 50;
    E('polygon', {
      points: `${-wBot / 2},${yBot} ${wBot / 2},${yBot} ${wTop / 2},${yTop} ${-wTop / 2},${yTop}`,
      fill, stroke: '#1E293B', 'stroke-width': 2.5,
    }, tg);
    T(tg, 0, yTop + 22, name, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(tg, 0, yTop + 41, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#334155', font: FB });
    return tg;
  });

  // Mnemonic strip at bottom of pyramid during 'pyramid'
  const mnemChip = chip(pyrG, 'Happy Villagers Take City Coaches Mostly', { size: 21, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, color: '#FFE45C', padX: 18, h: 38 });
  tr(mnemChip, 0, 196);

  // Side arrows + labels for 'why_pyr'
  const arrowsG = G(pyrG);
  // Left arrow UP: population, high-order services, sphere of influence
  E('line', { x1: -288, y1: 144, x2: -288, y2: -136, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, arrowsG);
  E('polygon', { points: '-288,-154 -300,-130 -276,-130', fill: '#56D69B' }, arrowsG);
  const lLbl = G(arrowsG); tr(lLbl, -318, -4, 1, -90);
  T(lLbl, 0, -6, 'More people & services ↑', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Right arrow DOWN: more settlements at each level
  E('line', { x1: 288, y1: -144, x2: 288, y2: 136, stroke: '#F5B731', 'stroke-width': 5, 'stroke-linecap': 'round' }, arrowsG);
  E('polygon', { points: '288,154 276,130 300,130', fill: '#F5B731' }, arrowsG);
  const rLbl = G(arrowsG); tr(rLbl, 318, -4, 1, 90);
  T(rLbl, 0, -6, 'More settlements at base ↓', { size: 18, weight: 800, anchor: 'middle', fill: '#F5B731', font: FB });
  // Bottom explanation bar swapping in during 'why_pyr'
  const whyChip = chip(arrowsG, 'Higher threshold population → wider sphere of influence!', { size: 19, fill: '#1E293B', stroke: GEO.gold, sw: 2.5, color: '#FFE45C', padX: 16, h: 38 });
  tr(whyChip, 0, 196);

  /* ---------- 'urban': Urban vs Rural + Urbanisation ---------- */
  const urbG = G(d.fg);
  const cmpUR = geoCompare(urbG,
    { title: 'URBAN AREAS', body: 'Built-up **towns & cities**\nMost jobs in **industry & services**\nHigh population density', col: GEO.sky },
    { title: 'RURAL AREAS', body: '**Countryside**\nLower density, more **farming**\nFewer high-order services', col: GEO.emerald },
    { w: 700 }
  );
  tr(cmpUR, 0, -56);
  const urbDef = geoCard(urbG, '**Urbanisation** = rising **PROPORTION (%)** of people in urban areas — NOT just cities getting bigger!', { w: 700, size: 24, stroke: GEO.gold, boldFill: '#FFE45C' });
  tr(urbDef, 0, 146);

  /* ---------- 'calc': % urban worked example ---------- */
  const calcSteps = geoSteps(d.fg, 'CALCULATING % URBAN — COUNTRY A', [
    '**% urban = urban ÷ total × 100**',
    'Urban on top: **28m ÷ 50m = 0.56**',
    'Times 100: **0.56 × 100 = 56% urban**',
    'Check: 28 is just over half of 50 ✓',
  ], { w: 710, stroke: GEO.emerald });

  /* ---------- 'sg': Singapore 100% urban city-state ---------- */
  const sgG = G(d.fg);
  const sgStat = geoStat(sgG, '100% URBAN', 'Singapore city-state · ~6 million (2024) · ~735 km²', { w: 660, size: 58, tab: 'SINGAPORE CASE', tabCol: '#DC2626', stroke: GEO.gold });
  tr(sgStat, 0, -76);
  const sgNote = geoCard(sgG, 'One city is the whole country — yet still includes **reservoirs, nature reserves, Pulau Ubin**, and **Lim Chu Kang** farms!', { w: 660, size: 25, stroke: GEO.emerald, boldFill: '#56D69B' });
  tr(sgNote, 0, 110);

  /* ---------- 'world': Global Urbanisation Trend Graph ---------- */
  const wG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, wG);
  T(wG, 0, -180, 'WORLD POPULATION LIVING IN URBAN AREAS (%)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  const gx0 = -245, gw = 510, gy0 = 135, gh = 260;
  const pxY = yr => gx0 + ((yr - 1950) / 100) * gw;
  const pyP = pct => gy0 - (pct / 80) * gh;
  [0, 20, 40, 60, 80].forEach(p => {
    E('line', { x1: gx0, y1: pyP(p), x2: gx0 + gw, y2: pyP(p), stroke: '#1E3A5F', 'stroke-width': 1.5 }, wG);
    T(wG, gx0 - 14, pyP(p) + 6, p + '%', { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  // Dashed 50% milestone line
  E('line', { x1: gx0, y1: pyP(50), x2: gx0 + gw, y2: pyP(50), stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, wG);
  T(wG, gx0 + 10, pyP(50) - 10, '50% turning point', { size: 17, weight: 800, anchor: 'start', fill: '#FFE45C', font: FB });
  [1950, 1975, 2000, 2025, 2050].forEach(yr => {
    T(wG, pxY(yr), gy0 + 28, String(yr), { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  E('path', { d: `M${gx0},${gy0 - gh} L${gx0},${gy0} L${gx0 + gw},${gy0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, wG);

  const wPts = [[1950, 30], [2007.5, 50], [2023, 57], [2050, 68]];
  const wPath = E('path', {
    d: 'M' + wPts.map(([y, p]) => `${pxY(y).toFixed(1)},${pyP(p).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, wG);
  const wDots = [
    [1950, 30, '1950: ~30%', 60, 26],
    [2007.5, 50, '2007–08: 50%', -28, -22],
    [2023, 57, '2023: ~57%', 34, 48],
    [2050, 68, '2050 UN: ~68%', -52, -22],
  ].map(([y, p, lbl, dx, dy]) => {
    const dg = G(wG);
    E('circle', { cx: pxY(y), cy: pyP(p), r: 8, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 3 }, dg);
    T(dg, pxY(y) + dx, pyP(p) + dy, lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return dg;
  });
  T(wG, 0, 192, '2050 figure is a **UN projection** (not a guarantee!)', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  /* ---------- 'pp': Percentage points vs percent ---------- */
  const ppCard = geoCard(d.fg, '**30% (1950) → 57% (2023):**\n• Subtract: **57 − 30 = 27 percentage points** ✓\n• Saying “rose by 27%” is **WRONG** (27% of 30 ≈ 8!)\n• As a % change: **27 ÷ 30 × 100 = 90%** (nearly doubled!)', { w: 690, size: 26, tab: 'PERCENTAGE POINTS TRAP', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });
  const ppStamp = geoStamp(d.fg, 'PERCENTAGE POINTS!', '#EF4444');

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('pyramid') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('why_pyr') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('urban') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('calc') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('sg') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('world') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('pp') - 0.05, { conf: 'compass', cast: { compass: { x: 260, y: 445, s: 1.06, mood: 'shock', spin: true, sweat: 1 } } });

  d.pop(defCard, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(pyrG, at('pyramid') + 0.05, end('why_pyr') + 0.2, 775, 385);
  d.pop(urbG, at('urban') + 0.06, end('urban') + 0.2, 775, 385);
  d.pop(calcSteps, at('calc') + 0.06, end('calc') + 0.2, 775, 375);
  d.pop(sgG, at('sg') + 0.06, end('sg') + 0.2, 775, 375);
  d.pop(wG, at('world') + 0.06, end('world') + 0.2, 775, 385);
  d.pop(ppCard, at('pp') + 0.06, end('pp') + 0.25, 785, 330);

  return t => {
    d.upd(t);
    // Pyramid tiers build bottom to top during 'pyramid'
    tierEls.forEach((tg, i) => op(tg, P(t, at('pyramid') + 0.1 + i * 0.42, 0.35, pop)));
    const inWhy = t >= at('why_pyr') - 0.05;
    op(mnemChip, inWhy ? 0 : P(t, mid('pyramid', 0.72), 0.35, pop));
    op(arrowsG, inWhy ? P(t, at('why_pyr') + 0.1, 0.4, pop) : 0);
    // calcSteps reveal
    const cs = t < at('calc') ? 0 : 1 + clamp((t - at('calc')) / Math.max(0.5, (end('calc') - at('calc')) * 0.75)) * 3.4;
    calcSteps.step(cs);
    // World urbanisation line draws during 'world'
    const wp = P(t, at('world') + 0.15, 2.4, easeOut);
    wPath.setAttribute('stroke-dashoffset', (1 - wp).toFixed(4));
    wDots.forEach((dg, i) => op(dg, P(t, at('world') + 0.25 + i * 0.65, 0.3, pop)));
    // Percentage points stamp during 'pp'
    const stOn = win(t, mid('pp', 0.48), end('pp') + 0.25, 0.15);
    tr(ppStamp, 785, 575);
    ppStamp.set(stOn > 0 ? P(t, mid('pp', 0.48), 0.4, linear) : 0);
    if (stOn <= 0.01) op(ppStamp, 0);
  };
});
