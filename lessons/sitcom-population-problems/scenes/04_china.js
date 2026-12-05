/* Scene 4: China's One-Child Policy.
   Custom animated SVGs: (1) Sex Ratio at Birth bar comparison (Natural 105 vs China 2010 Census 118, ~35m more males),
   (2) 4-2-1 Family Tree (4 grandparents -> 2 parents -> 1 child supporting 6 older relatives),
   (3) Scaled Policy U-Turn Timeline (1980 One-Child -> 2016 Two-Child -> 2021 Three-Child -> 2025 3,600 yuan subsidy),
   plus 'Later, Longer, Fewer' clue, Incentives vs Penalties compare, Exceptions steps, and 2022–24 shrinking / reverse momentum. */
scene('china', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('monsoon');

  /* ---------- 'start': ~1 Billion in 1980 ---------- */
  const startStat = geoStat(d.fg, '~1 Billion', 'China in 1980 · Announced 1979, nationwide 1980–2015', { w: 680, size: 70, tab: 'CHINA’S ONE-CHILD POLICY', tabCol: '#DC2626', stroke: GEO.coral });

  /* ---------- 'before': 'Later, Longer, Fewer' clue ---------- */
  const befCard = geoCard(d.fg, '**Fertility was ALREADY plunging before 1980!**\n• Around 1970: ~**6 children** per woman\n• By 1979: **under 3** — through the voluntary **“Later, Longer, Fewer”** campaign!', { w: 690, size: 27, tab: 'KEY HISTORICAL CLUE', tabCol: '#0284C7', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 'rules': Incentives vs Penalties ---------- */
  const rulCmp = geoCompare(d.fg,
    { title: 'INCENTIVES (1 Child)', body: '“One-child certificate”\nCash bonuses & **better housing**\nPriority for **school & healthcare**', col: GEO.emerald },
    { title: 'PENALTIES (Extra)', body: 'Large **fines** & lost benefits\nJob loss for some state workers\n**Forced abortions & sterilisations**', col: GEO.coral },
    { w: 710 }
  );

  /* ---------- 'except': Exceptions myth-buster ---------- */
  const excSteps = geoSteps(d.fg, 'MYTH-BUSTER: MAJOR EXCEPTIONS', [
    '**Rural areas:** 2nd child if 1st was a girl',
    '**Ethnic minorities:** many could have more',
    '**Later:** couples of two only-children → 2',
  ], { w: 700, stroke: GEO.sky });

  /* ---------- 'gender': Custom SVG Sex Ratio at Birth ---------- */
  const genG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, genG);
  T(genG, 0, -178, 'SEX RATIO AT BIRTH  (boys per 100 girls)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const srChip = chip(genG, '11,800 ÷ 10,000 × 100 = 118 boys / 100 girls', { size: 22, fill: '#122E44', stroke: '#38BDF8', sw: 2.5, color: '#FFE45C', h: 44 });
  tr(srChip, 0, -118);
  // Natural bar (105)
  T(genG, -290, -52, 'Natural level', { size: 22, weight: 800, fill: '#86EFAC' });
  E('rect', { x: -290, y: -38, width: 580, height: 46, rx: 10, fill: '#122E44', stroke: '#334155', 'stroke-width': 2 }, genG);
  const bNat = E('rect', { x: -290, y: -38, width: 410, height: 46, rx: 10, fill: '#22C55E' }, genG);
  T(genG, -272, -7, '~105 boys per 100 girls', { size: 22, weight: 800, fill: '#0A2233' });
  // China 2010 bar (118)
  T(genG, -290, 48, 'China (2010 census)', { size: 22, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -290, y: 62, width: 580, height: 46, rx: 10, fill: '#122E44', stroke: '#334155', 'stroke-width': 2 }, genG);
  const bChn = E('rect', { x: -290, y: 62, width: 520, height: 46, rx: 10, fill: '#EF4444' }, genG);
  T(genG, -272, 93, '~118 boys per 100 girls  (2000s highs ~120)', { size: 21, weight: 800, fill: '#FFFFFF' });
  const mChip = chip(genG, '~35 million more males (2020) · unregistered children', { size: 20, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF', h: 42 });
  tr(mChip, 0, 162);

  /* ---------- 'f421': Custom SVG 4-2-1 Family Tree ---------- */
  const fG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, fG);
  T(fG, 0, -178, 'THE 4-2-1 FAMILY PROBLEM', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Connectors
  const fLines = G(fG);
  [[-220, -96, -135, -8], [-50, -96, -135, -8], [50, -96, 135, -8], [220, -96, 135, -8],
   [-135, 18, 0, 92], [135, 18, 0, 92]].forEach(([x1, y1, x2, y2]) =>
    E('line', { x1, y1, x2, y2, stroke: '#94A3B8', 'stroke-width': 4 }, fLines)
  );
  // Row 1: 4 Grandparents
  const rowGP = G(fG);
  [-220, -50, 50, 220].forEach(gx => {
    E('circle', { cx: gx, cy: -102, r: 24, fill: '#A78BFA', stroke: '#EDE9FE', 'stroke-width': 3 }, rowGP);
    T(rowGP, gx, -95, 'GP', { size: 18, weight: 800, anchor: 'middle', fill: '#0A2233' });
  });
  T(rowGP, 0, -142, '4 GRANDPARENTS', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Row 2: 2 Parents
  const rowP = G(fG);
  [-135, 135].forEach(px => {
    E('circle', { cx: px, cy: 6, r: 24, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, rowP);
    T(rowP, px, 13, 'P', { size: 19, weight: 800, anchor: 'middle', fill: '#0A2233' });
  });
  T(rowP, 0, 12, '2 PARENTS', { size: 21, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Row 3: 1 Child
  const rowC = G(fG);
  E('circle', { cx: 0, cy: 102, r: 26, fill: '#EF4444', stroke: '#FECACA', 'stroke-width': 3.5 }, rowC);
  T(rowC, 0, 109, '1', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rowC, 42, 109, 'ONLY CHILD', { size: 22, weight: 800, fill: '#FCA5A5' });
  const fNote = chip(fG, '1 adult may support 6 older relatives — no siblings!', { size: 21, fill: '#7F1D1D', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C', h: 42 });
  tr(fNote, 0, 174);

  /* ---------- 'uturn': Custom SVG China Policy Timeline (1980–2025) ---------- */
  const tlG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -172, 'CHINA’S RAPID POLICY U-TURN (1980–2025)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Horizontal track x = -280..+280 at y = -10
  E('line', { x1: -280, y1: -10, x2: 280, y2: -10, stroke: '#475569', 'stroke-width': 6, 'stroke-linecap': 'round' }, tlG);
  const tlBar = E('line', { x1: -280, y1: -10, x2: 280, y2: -10, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, tlG);
  const nodes = [
    [-260, '1980', 'One-Child\nnationwide', -78, '#F87171'],
    [-85, '2016', 'Two-Child\npolicy', 48, '#FBBF24'],
    [90, '2021', 'Three-Child\npolicy', -78, '#4ADE80'],
    [255, '2025', '~3,600 yuan/yr\nsubsidy (<3)', 48, '#38BDF8'],
  ].map(([nx, yr, lbl, dy, col]) => {
    const ng = G(tlG); tr(ng, nx, -10);
    E('circle', { r: 13, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, ng);
    E('line', { x1: 0, y1: dy > 0 ? 14 : -14, x2: 0, y2: dy > 0 ? 32 : -32, stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, dy > 0 ? dy + 6 : dy - 20, yr, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, dy > 0 ? dy + 32 : dy + 6, lbl, { size: 18, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 22 });
    return ng;
  });
  const ageChip = chip(tlG, '15% aged 65+ (2024)  ·  TFR still ~1.0–1.2!', { size: 22, fill: '#0F332B', stroke: GEO.gold, sw: 2.5, color: '#FFE45C', h: 44 });
  tr(ageChip, 0, 162);

  /* ---------- 'shrink': 2022–2024 shrinking + reverse population momentum ---------- */
  const shrCard = geoCard(d.fg, '**Population fell in 2022, 2023 & 2024!**\n• First fall in six decades; **India** overtook China in **2023**\n• **Reverse population momentum:** smaller generations mean fewer future parents, so births stay low!', { w: 700, size: 27, tab: 'SHRINKING CHINA', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'neutral' } } })
    .shot(at('before') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'shock', hand: 0.8 } } })
    .shot(at('rules') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'neutral', clip: 1 } } })
    .shot(at('except') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gender') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'annoyed', spin: true } } })
    .shot(at('f421') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0.5 } } })
    .shot(at('uturn') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('shrink') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'neutral', clip: 1 } } });

  d.pop(startStat, at('start') + 0.06, end('start') + 0.2, 775, 365);
  d.pop(befCard, at('before') + 0.06, end('before') + 0.2, 785, 365);
  d.pop(rulCmp, at('rules') + 0.06, end('rules') + 0.2, 775, 370);
  d.pop(excSteps, at('except') + 0.06, end('except') + 0.2, 775, 375);
  d.pop(genG, at('gender') + 0.06, end('gender') + 0.2, 775, 385);
  d.pop(fG, at('f421') + 0.06, end('f421') + 0.2, 775, 385);
  d.pop(tlG, at('uturn') + 0.06, end('uturn') + 0.2, 775, 380);
  d.pop(shrCard, at('shrink') + 0.06, end('shrink') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    const es = t < at('except') ? 0 : 1 + clamp((t - at('except')) / Math.max(0.5, (end('except') - at('except')) * 0.68)) * 2.5;
    excSteps.step(es);

    const gp = P(t, at('gender') + 0.15, 1.0, easeOut);
    attr(bNat, 'width', Math.max(20, 410 * gp));
    attr(bChn, 'width', Math.max(20, 520 * gp));
    op(mChip, P(t, mid('gender', 0.62), 0.35, pop));

    // 4-2-1 tree staggered reveal
    op(rowGP, P(t, mid('f421', 0.08), 0.3, pop));
    op(rowP, P(t, mid('f421', 0.24), 0.3, pop));
    op(rowC, P(t, mid('f421', 0.4), 0.3, pop));
    op(fLines, P(t, mid('f421', 0.35), 0.35, linear));
    op(fNote, P(t, mid('f421', 0.62), 0.35, pop));

    // Timeline sweep
    const tp = P(t, at('uturn') + 0.15, 2.0, easeOut);
    tlBar.setAttribute('stroke-dashoffset', (1 - tp).toFixed(4));
    nodes.forEach((ng, i) => op(ng, P(t, at('uturn') + 0.15 + i * 0.48, 0.28, pop)));
    op(ageChip, P(t, mid('uturn', 0.72), 0.35, pop));
  };
});
