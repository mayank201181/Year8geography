/* Scene 3: Population pyramids.
   Pyramid anatomy (males left, females right, cohorts, % vs numbers axis), Base-Sides-Top reading rule,
   Exact-scale Niger-type Expansive pyramid, Exact-scale Japan-type Constrictive pyramid (+ SG TFR 0.97 vs 2.1),
   3-Shape Gallery highlighting Stationary, Cohort-addition worked panel (Niger 58.5%, Japan 23%),
   Model Describe card + NO REASONS stamp, Bulges (WWII, Qatar 20-49, SG total vs resident),
   and Notches (China 1959-61, Japan 1966 Fire Horse, ageing != always shrinking). */
scene('pyramids', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.who('atlas'); d.who('compass'); d.who('mr_lim'); d.who('maya'); d.who('monsoon');

  // Exact illustrative table from lib/topics/demography/guide.ts (% of total population)
  const BANDS = ['0–9', '10–19', '20–29', '30–39', '40–49', '50–59', '60–69', '70–79', '80+'];
  const NIGER = [[17.5, 17], [12, 12], [8, 8], [5, 5], [3.5, 3.5], [2, 2], [1, 1.5], [0.5, 0.5], [0.5, 0.5]];
  const JAPAN = [[3.5, 3.5], [4.5, 4.5], [5, 5], [5.5, 5.5], [7, 7], [7, 7], [6, 6], [6, 7], [3.5, 6.5]];

  // Reusable clean back-to-back pyramid builder centred at (cx, bottomY)
  const buildPyramid = (parent, cx, bottomY, data, pxPerPct, barH, gap, showAxis) => {
    const g = G(parent);
    const halfGap = 32; // central age label column width / 2
    T(g, cx - halfGap - 14, bottomY - data.length * (barH + gap) - 10, 'MALE', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8', font: FB });
    T(g, cx + halfGap + 14, bottomY - data.length * (barH + gap) - 10, 'FEMALE', { size: 17, weight: 800, anchor: 'start', fill: '#F06A8A', font: FB });
    const rows = data.map(([m, f], i) => {
      const y = bottomY - (i + 1) * (barH + gap);
      const mw = m * pxPerPct, fw = f * pxPerPct;
      const rg = G(g);
      const mr = E('rect', { x: cx - halfGap - mw, y, width: mw, height: barH, rx: 3, fill: '#38BDF8', stroke: '#0A2233', 'stroke-width': 1.5 }, rg);
      const fr = E('rect', { x: cx + halfGap, y, width: fw, height: barH, rx: 3, fill: '#F06A8A', stroke: '#0A2233', 'stroke-width': 1.5 }, rg);
      T(rg, cx, y + barH * 0.76, BANDS[i], { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
      return { rg, mr, fr, mw, fw, cx, halfGap };
    });
    if (showAxis) {
      const maxPct = 15;
      E('line', { x1: cx - halfGap - maxPct * pxPerPct - 12, y1: bottomY + 4, x2: cx - halfGap, y2: bottomY + 4, stroke: '#94A3B8', 'stroke-width': 2 }, g);
      E('line', { x1: cx + halfGap, y1: bottomY + 4, x2: cx + halfGap + maxPct * pxPerPct + 12, y2: bottomY + 4, stroke: '#94A3B8', 'stroke-width': 2 }, g);
      [0, 5, 10, 15].forEach(v => {
        T(g, cx - halfGap - v * pxPerPct, bottomY + 24, String(v), { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
        T(g, cx + halfGap + v * pxPerPct, bottomY + 24, String(v), { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
      });
      T(g, cx, bottomY + 48, '% of total population (10-year cohorts)', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    }
    return { g, rows };
  };

  /* ---------- 1. Pyramid anatomy ('anat') ---------- */
  const anatG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, anatG);
  T(anatG, 0, -186, 'ANATOMY OF A POPULATION PYRAMID', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  buildPyramid(anatG, 0, 118, [[11, 11], [10, 10], [9, 9], [8, 8], [7, 7], [5.5, 5.5], [4, 4.5], [2.5, 3], [1.5, 2]], 9.5, 22, 4, false);
  const callL = chip(anatG, 'MALES (usually left)', { size: 18, fill: '#0C3B5E', stroke: '#38BDF8', sw: 2.5, color: '#BAE6FD' }); tr(callL, -225, -92);
  const callR = chip(anatG, 'FEMALES (usually right)', { size: 18, fill: '#4A1830', stroke: '#F06A8A', sw: 2.5, color: '#FBCFE8' }); tr(callR, 225, -92);
  const callC = chip(anatG, 'Each bar = COHORT (age band)', { size: 19, fill: '#1E293B', stroke: GEO.amber, sw: 2.5, color: '#FFE45C' }); tr(callC, 0, 152);
  T(anatG, 0, 202, 'Always check **labels** and the horizontal **axis** (% vs actual numbers)!', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  /* ---------- 2. Base-Sides-Top ('read') ---------- */
  const readG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, readG);
  T(readG, 0, -186, 'BASE – SIDES – TOP  =  BIRTHS – DEATHS – LIFESPAN', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Stylized pyramid on left
  E('polygon', { points: '-202,-124 -306,126 -98,126', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 4 }, readG);
  E('line', { x1: -202, y1: -124, x2: -202, y2: 126, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, readG);
  const rTop = G(readG), rMid = G(readG), rBot = G(readG);
  // Top callout
  E('rect', { x: -46, y: -136, width: 374, height: 82, rx: 14, fill: '#261C47', stroke: GEO.violet, 'stroke-width': 3 }, rTop);
  T(rTop, -28, -100, '**TOP** → Life expectancy', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#C4B5FD' });
  T(rTop, -28, -68, 'Wide top = long lives (wider for women)', { size: 17, weight: 700, fill: '#DDD6FE', font: FB });
  // Sides callout
  E('rect', { x: -46, y: -32, width: 374, height: 82, rx: 14, fill: '#33240F', stroke: GEO.amber, 'stroke-width': 3 }, rMid);
  T(rMid, -28, 4, '**SIDES** → Death rate', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(rMid, -28, 36, 'Steep inward slope = more dying young', { size: 17, weight: 700, fill: '#FDE68A', font: FB });
  // Base callout
  E('rect', { x: -46, y: 72, width: 374, height: 82, rx: 14, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, rBot);
  T(rBot, -28, 108, '**BASE** → Birth rate', { size: 22, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(rBot, -28, 140, 'Wide base = high birth rate (many babies)', { size: 17, weight: 700, fill: '#A7F3D0', font: FB });
  T(readG, 0, 198, 'Mnemonic: **Prams at the bottom, pensions at the top!**', { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C' });

  /* ---------- 3. Showpiece: Niger-type Expansive Pyramid ('exp') ---------- */
  const expG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, expG);
  T(expG, 0, -200, 'SHAPE 1: EXPANSIVE (YOUTHFUL) — NIGER-TYPE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.amber });
  const nigerPyr = buildPyramid(expG, -110, 152, NIGER, 9.2, 26, 4, true);
  // Info card right side
  E('rect', { x: 112, y: -154, width: 224, height: 326, rx: 16, fill: '#1A2433', stroke: GEO.amber, 'stroke-width': 3 }, expG);
  T(expG, 224, -114, 'NIGER FACTS', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(expG, 224, -68, '• Wide base,\n  sharp point\n• ~**50% under 15**\n• **6–7 children**\n  per woman\n  (early 2020s)\n• Needs **schools**\n  & **healthcare**', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 27 });

  /* ---------- 4. Showpiece: Japan-type Constrictive Pyramid ('con') ---------- */
  const conG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.violet, 'stroke-width': 4 }, conG);
  T(conG, 0, -200, 'SHAPE 2: CONSTRICTIVE (AGEING) — JAPAN-TYPE', { size: 23, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const japanPyr = buildPyramid(conG, -110, 152, JAPAN, 9.2, 26, 4, true);
  // Info card right side (Japan + Singapore TFR)
  E('rect', { x: 96, y: -158, width: 242, height: 344, rx: 16, fill: '#1C1A36', stroke: GEO.violet, 'stroke-width': 3 }, conG);
  T(conG, 217, -122, 'JAPAN & SINGAPORE', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(conG, 217, -84, 'Japan:\n• ~**29% aged 65+**\n• Falling since ~**2010**\n\nSingapore:\n• Resident **TFR ~0.97**\n  (2023) vs **2.1** replace\n• Needs **care homes**\n  & **pensions**', { size: 18, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 26 });

  /* ---------- 5. 3-Shape Gallery highlighting Stationary ('stat') ---------- */
  const statG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, statG);
  T(statG, 0, -172, 'THREE CLASSIC PYRAMID SHAPES', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const shapes = [
    [-228, 'EXPANSIVE', 'Wide base, pointed\n(Niger)', '#94A3B8', [76, 62, 48, 34, 22, 12, 6], false],
    [0, 'STATIONARY', 'Column-like sides\nLow births & deaths\n(e.g. N. Europe)', GEO.emerald, [48, 49, 50, 50, 48, 44, 28], true],
    [228, 'CONSTRICTIVE', 'Narrow base, wide top\n(Japan, Singapore)', '#94A3B8', [26, 32, 40, 54, 56, 48, 32], false],
  ].map(([sx, title, desc, col, widths, hi]) => {
    const sg = G(statG); tr(sg, sx, 20);
    E('rect', { x: -106, y: -158, width: 212, height: 320, rx: 16, fill: hi ? '#0F332B' : 'rgba(18,46,68,0.75)', stroke: col, 'stroke-width': hi ? 4 : 2.5 }, sg);
    T(sg, 0, -120, title, { size: 21, weight: 800, anchor: 'middle', fill: hi ? '#56D69B' : col });
    widths.forEach((w, k) => {
      const yy = 20 - k * 19;
      E('rect', { x: -w - 2, y: yy, width: w, height: 14, rx: 2, fill: hi ? '#38BDF8' : '#64748B' }, sg);
      E('rect', { x: 2, y: yy, width: w, height: 14, rx: 2, fill: hi ? '#F06A8A' : '#64748B' }, sg);
    });
    T(sg, 0, 74, desc, { size: 18, weight: 700, anchor: 'middle', fill: hi ? '#FFFFFF' : '#CBD5E1', font: FB, lh: 25 });
    return sg;
  });

  /* ---------- 6. Adding cohorts worked panel ('cohorts') ---------- */
  const cohG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, cohG);
  T(cohG, 0, -186, 'ADDING COHORTS — INCLUDE BOTH SEXES!', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const c1 = G(cohG);
  E('rect', { x: -326, y: -154, width: 652, height: 164, rx: 16, fill: '#2B2210', stroke: GEO.amber, 'stroke-width': 3 }, c1);
  T(c1, -300, -116, 'NIGER-TYPE: AGED UNDER 20', { size: 22, weight: 800, fill: GEO.amber });
  T(c1, -300, -76, '0–9:   17.5% (M) + 17% (F) = **34.5%**', { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(c1, -300, -40, '10–19:  12% (M) + 12% (F) = **24.0%**', { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(c1, -300, -4, 'Total under 20 = 34.5 + 24.0 = **58.5%**', { size: 25, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });
  const c2 = G(cohG);
  E('rect', { x: -326, y: 28, width: 652, height: 174, rx: 16, fill: '#1C1A36', stroke: GEO.violet, 'stroke-width': 3 }, c2);
  T(c2, -300, 66, 'JAPAN-TYPE: AGED 70 OR OVER', { size: 22, weight: 800, fill: '#C4B5FD' });
  T(c2, -300, 106, '70–79:  6% (M) + 7% (F) = **13%**', { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(c2, -300, 142, '80+:    3.5% (M) + 6.5% (F) = **10%**', { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(c2, -300, 178, 'Total aged 70+ = 13 + 10 = **23%**', { size: 25, weight: 800, fill: '#56D69B', boldFill: '#56D69B' });

  /* ---------- 7. Model Describe Answer ('desc') ---------- */
  const descCard = geoCard(d.fg, '**DESCRIBE JAPAN-TYPE (3 marks):**\n• **Base:** narrow — **3.5%** of each sex aged 0–9.\n• **Middle:** widest at **40–59** (**7%** each sex per band).\n• **Top:** wide — **6.5%** women vs **3.5%** men aged 80+.', { w: 680, size: 27, tab: 'MODEL ANSWER', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });
  const descStamp = geoStamp(d.fg, 'NO REASONS!', '#EF4444');

  /* ---------- 8. Bulges ('bulge') ---------- */
  const bulgeG = G(d.fg);
  E('rect', { x: -350, y: -228, width: 700, height: 456, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, bulgeG);
  T(bulgeG, 0, -182, 'CLUES ON A PYRAMID: BULGES', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Silhouette on left with exaggerated male bulge at 20-49
  const bWidths = [[34, 34], [38, 38], [108, 44], [116, 46], [96, 42], [44, 42], [32, 34], [18, 22]];
  bWidths.forEach(([mw, fw], idx) => {
    const yy = 128 - idx * 32, isBulge = idx >= 2 && idx <= 4;
    E('rect', { x: -162 - mw, y: yy, width: mw, height: 26, rx: 4, fill: isBulge ? '#FFE45C' : '#38BDF8', stroke: '#0A2233', 'stroke-width': 1.5 }, bulgeG);
    E('rect', { x: -158, y: yy, width: fw, height: 26, rx: 4, fill: '#F06A8A', stroke: '#0A2233', 'stroke-width': 1.5 }, bulgeG);
  });
  T(bulgeG, -214, 178, 'Male bulge (20–49)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const bulgeCards = [
    [-110, '**Baby booms**', 'Post-WWII boom in Japan & Singapore', GEO.emerald],
    [-6, '**Qatar migrant workers**', 'Huge bulge of men aged **20–49**', GEO.gold],
    [98, '**Singapore total vs resident**', 'Foreign workers bulge ages **25–45**', GEO.sky],
  ].map(([by, title, sub, col]) => {
    const bg = G(bulgeG); tr(bg, 140, by);
    E('rect', { x: -188, y: -40, width: 376, height: 84, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, bg);
    T(bg, -170, -6, title, { size: 21, weight: 800, fill: col, boldFill: col });
    T(bg, -170, 26, sub, { size: 17.5, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
    return bg;
  });

  /* ---------- 9. Notches + Ageing != Shrinking ('notch') ---------- */
  const notchG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, notchG);
  T(notchG, 0, -186, 'CLUES ON A PYRAMID: NOTCHES', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const nWidths = [[44, 44], [52, 52], [58, 58], [62, 62], [22, 22], [58, 58], [46, 50], [28, 36]];
  nWidths.forEach(([mw, fw], idx) => {
    const yy = 94 - idx * 30, isNotch = idx === 4;
    E('rect', { x: -182 - mw, y: yy, width: mw, height: 24, rx: 4, fill: isNotch ? '#EF4444' : '#38BDF8', stroke: '#0A2233', 'stroke-width': 1.5 }, notchG);
    E('rect', { x: -178, y: yy, width: fw, height: 24, rx: 4, fill: isNotch ? '#EF4444' : '#F06A8A', stroke: '#0A2233', 'stroke-width': 1.5 }, notchG);
  });
  T(notchG, -180, 144, 'Missing cohort (notch)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('rect', { x: -42, y: -140, width: 368, height: 112, rx: 14, fill: '#3B1D1D', stroke: GEO.coral, 'stroke-width': 2.5 }, notchG);
  T(notchG, -24, -104, '**War, famine & emigration**', { size: 21, weight: 800, fill: '#FCA5A5', boldFill: '#FCA5A5' });
  T(notchG, -24, -68, 'e.g. **China famine (1959–61)**\nleft a deep notch', { size: 19, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 26 });
  E('rect', { x: -42, y: -12, width: 368, height: 112, rx: 14, fill: '#33240F', stroke: GEO.amber, 'stroke-width': 2.5 }, notchG);
  T(notchG, -24, 24, '**Sudden birth dips**', { size: 21, weight: 800, fill: GEO.amber, boldFill: GEO.amber });
  T(notchG, -24, 60, '**Japan 1966 ‘Fire Horse’**:\n~¼ fewer births (superstition)', { size: 19, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 26 });
  const ageMyth = chip(notchG, 'Ageing ≠ always shrinking — Singapore can still grow via immigration!', { size: 19, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, color: '#56D69B' });
  tr(ageMyth, 0, 192);

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('read') - 0.05, { set: 'field', cast: { compass: { x: 210, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('exp') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('con') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('stat') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cohorts') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.8 } } })
    .shot(at('desc') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 260, y: 455, s: 1.05, mood: 'happy', clip: 1 } } })
    .shot(at('bulge') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('notch') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0.4 } } });

  d.pop(anatG, at('anat') + 0.05, end('anat') + 0.2, 775, 385);
  d.pop(readG, at('read') + 0.05, end('read') + 0.2, 775, 385);
  d.pop(expG, at('exp') + 0.05, end('exp') + 0.2, 775, 385);
  d.pop(conG, at('con') + 0.05, end('con') + 0.2, 775, 385);
  d.pop(statG, at('stat') + 0.05, end('stat') + 0.2, 775, 385);
  d.pop(cohG, at('cohorts') + 0.05, end('cohorts') + 0.2, 775, 385);
  d.pop(descCard, at('desc') + 0.05, end('desc') + 0.2, 785, 335);
  d.pop(bulgeG, at('bulge') + 0.05, end('bulge') + 0.2, 775, 385);
  d.pop(notchG, at('notch') + 0.05, end('notch') + 0.25, 775, 385);

  const animPyr = (pyr, t, t0) => {
    pyr.rows.forEach(({ mr, fr, mw, fw, cx, halfGap }, i) => {
      const p = P(t, t0 + i * 0.14, 0.4, easeOut);
      attr(mr, 'width', mw * p); attr(mr, 'x', cx - halfGap - mw * p);
      attr(fr, 'width', fw * p);
    });
  };

  return t => {
    d.upd(t);
    op(rBot, P(t, mid('read', 0.16), 0.3, pop));
    op(rMid, P(t, mid('read', 0.38), 0.3, pop));
    op(rTop, P(t, mid('read', 0.60), 0.3, pop));
    animPyr(nigerPyr, t, at('exp') + 0.12);
    animPyr(japanPyr, t, at('con') + 0.12);
    op(c1, P(t, mid('cohorts', 0.12), 0.3, pop));
    op(c2, P(t, mid('cohorts', 0.56), 0.3, pop));
    const dsOn = win(t, mid('desc', 0.15), end('desc') + 0.2, 0.15);
    tr(descStamp, 785, 560);
    descStamp.set(dsOn > 0 ? P(t, mid('desc', 0.15), 0.38, linear) : 0);
    if (dsOn <= 0.01) op(descStamp, 0);
    bulgeCards.forEach((bg, i) => op(bg, P(t, mid('bulge', 0.08 + i * 0.26), 0.3, pop)));
    op(ageMyth, P(t, mid('notch', 0.58), 0.35, pop));
  };
});
