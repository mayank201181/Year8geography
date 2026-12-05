/* Scene 4: Calculating dependency ratio.
   3 broad age groups (0-14, 15-64, 65+), Visual fraction formula (Y + O over W x 100) + NOT A % stamp,
   Young vs Old-age split geoCompare, Exact-scale stacked 100% balance bars for Niger (~108) and Japan (~67; old-age ~48),
   Worked town calculation geoSteps (5,000 / 10,000 x 100 = 50), and Compass confessional DIVIDE BY 15-64 trap. */
scene('dependency', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('atlas');

  /* ---------- 1. Three broad age groups ('groups') ---------- */
  const grpG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, grpG);
  T(grpG, 0, -172, 'THREE BROAD AGE GROUPS', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const grpCards = [
    [-226, 'YOUNG\nDEPENDANTS', '0–14', 'Need schools &\nchild healthcare', GEO.amber, '#33240F'],
    [0, 'WORKING\nAGE', '15–64', 'Economically active\n(pay taxes)', GEO.emerald, '#0F332B'],
    [226, 'ELDERLY\nDEPENDANTS', '65+', 'Need pensions &\neldercare', GEO.violet, '#1E1A3B'],
  ].map(([gx, title, band, desc, col, fill]) => {
    const cg = G(grpG); tr(cg, gx, 22);
    E('rect', { x: -104, y: -158, width: 208, height: 318, rx: 18, fill, stroke: col, 'stroke-width': 3.5 }, cg);
    T(cg, 0, -114, title, { size: 20, weight: 800, anchor: 'middle', fill: col, lh: 25 });
    T(cg, 0, -20, band, { size: 54, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 52, desc, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 27 });
    return cg;
  });

  /* ---------- 2. Formula + NOT A % stamp ('form') ---------- */
  const formG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 380, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, formG);
  T(formG, 0, -166, 'THE DEPENDENCY RATIO FORMULA', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const mnem = chip(formG, 'Mnemonic: Y + O over W, × 100', { size: 21, fill: '#12314A', stroke: GEO.sky, sw: 2.5, color: '#FFE45C' });
  tr(mnem, 0, -114);
  // Big fraction
  T(formG, -74, -36, '(0–14  +  65+)', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -234, y1: -14, x2: 86, y2: -14, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, formG);
  T(formG, -74, 34, '15–64', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(formG, 188, 2, '×  100', { size: 42, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(formG, 0, 100, '= Dependants per **100** people of working age', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(formG, 0, 138, 'Works with actual numbers OR percentages!', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const notPctStamp = geoStamp(d.fg, 'NOT A % OF TOTAL!', '#EF4444');

  /* ---------- 3. Young vs Old-Age Split ('split') ---------- */
  const splitCmp = geoCompare(d.fg,
    { title: 'YOUNG DEPENDENCY RATIO', body: '**(0–14) ÷ (15–64) × 100**\nChildren per 100 workers\nMeasures pressure on schools', col: GEO.amber },
    { title: 'OLD-AGE DEPENDENCY RATIO', body: '**(65+) ÷ (15–64) × 100**\nSeniors per 100 workers\nMeasures pension & care load', col: GEO.violet },
    { w: 710 }
  );

  // Reusable exact-scale 100% stacked bar builder
  const buildBarCard = (parent, title, col, yPct, wPct, ePct, calc1, calc2, note) => {
    const g = G(parent);
    E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: col, 'stroke-width': 4 }, g);
    T(g, 0, -186, title, { size: 25, weight: 800, anchor: 'middle', fill: col });
    // Legend row
    [[-215, GEO.amber, 'Young 0–14'], [-20, GEO.emerald, 'Working 15–64'], [185, GEO.violet, 'Elderly 65+']].forEach(([lx, lc, lt]) => {
      E('rect', { x: lx - 66, y: -152, width: 18, height: 18, rx: 4, fill: lc }, g);
      T(g, lx - 40, -137, lt, { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
    });
    // Track: x = -300..+300 (600 px = 100%)
    const barW = 600, bx0 = -300, by = -102, bh = 68;
    E('rect', { x: bx0, y: by, width: barW, height: bh, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, g);
    const wY = barW * yPct / 100, wW = barW * wPct / 100, wE = barW * ePct / 100;
    const rY = E('rect', { x: bx0, y: by, width: 0, height: bh, rx: 6, fill: GEO.amber, stroke: '#0A2233', 'stroke-width': 2 }, g);
    const rW = E('rect', { x: bx0 + wY, y: by, width: 0, height: bh, fill: GEO.emerald, stroke: '#0A2233', 'stroke-width': 2 }, g);
    const rE = E('rect', { x: bx0 + wY + wW, y: by, width: 0, height: bh, rx: 6, fill: GEO.violet, stroke: '#0A2233', 'stroke-width': 2 }, g);
    const tY = T(g, bx0 + wY / 2, by + 44, yPct + '%', { size: 24, weight: 800, anchor: 'middle', fill: '#0A2233' });
    const tW = T(g, bx0 + wY + wW / 2, by + 44, wPct + '%', { size: 24, weight: 800, anchor: 'middle', fill: '#0A2233' });
    const tE = T(g, wE >= 44 ? bx0 + wY + wW + wE / 2 : bx0 + barW - 10, wE >= 44 ? by + 44 : by - 12, ePct + '%', { size: 22, weight: 800, anchor: wE >= 44 ? 'middle' : 'end', fill: wE >= 44 ? '#0A2233' : '#C4B5FD' });
    // Axis ticks
    [0, 25, 50, 75, 100].forEach(p => {
      const tx = bx0 + barW * p / 100;
      E('line', { x1: tx, y1: by + bh, x2: tx, y2: by + bh + 8, stroke: '#94A3B8', 'stroke-width': 2 }, g);
      T(g, tx, by + bh + 28, p + '%', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    });
    // Calculation box
    const calcBox = G(g);
    E('rect', { x: -322, y: 18, width: 644, height: 186, rx: 16, fill: '#0E283D', stroke: col, 'stroke-width': 3 }, calcBox);
    T(calcBox, 0, 62, calc1, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(calcBox, 0, 114, calc2, { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C' });
    T(calcBox, 0, 170, note, { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
    return { g, rY, rW, rE, tY, tW, tE, wY, wW, wE, calcBox };
  };

  /* ---------- 4. Niger (~2023) ('niger') ---------- */
  const nigerBar = buildBarCard(d.fg, 'NIGER AGE STRUCTURE (ROUNDED, ABOUT 2023)', GEO.amber, 49, 48, 3,
    'Dependants = **49 + 3 = 52**   ·   Working age = **48**',
    'Dependency ratio = 52 ÷ 48 × 100 ≈ **108.3 (~108)**',
    'Above **100** = more dependants than working-age people!'
  );

  /* ---------- 5. Japan (~2023) ('japan') ---------- */
  const japanBar = buildBarCard(d.fg, 'JAPAN AGE STRUCTURE (ROUNDED, ABOUT 2023)', GEO.violet, 11, 60, 29,
    'Total ratio = (11 + 29) ÷ 60 × 100 = 40 ÷ 60 × 100 ≈ **67**',
    'Old-age ratio alone = 29 ÷ 60 × 100 ≈ **48**',
    'Most of Japan’s dependants are **elderly (65+)**!'
  );

  /* ---------- 6. Worked Town Example ('town') ---------- */
  const townSteps = geoSteps(d.fg, 'WORKED EXAMPLE — ACTUAL NUMBERS', [
    'Town: **3,000** (0–14) · **10,000** (15–64) · **2,000** (65+)',
    'Add dependants: **3,000 + 2,000 = 5,000**',
    'Divide by 15–64 & × 100: **5,000 ÷ 10,000 × 100 = 50**',
    'Meaning: **50** dependants per 100 workers (**1 per 2**)',
  ], { w: 720, stroke: GEO.emerald });

  /* ---------- 7. Common Exam Traps ('trap') ---------- */
  const trapCard = geoCard(d.fg, '**TWO CLASSIC CALCULATION SLIPS:**\n✗ Dividing by **total population** (15,000): 5,000 ÷ 15,000 × 100 = **33.3**!\n✗ Forgetting **× 100**: writing **1.08** instead of **108**!', { w: 680, size: 27, tab: 'EXAM TRAP ALERT', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });
  const trapStamp = geoStamp(d.fg, 'DIVIDE BY 15–64!', '#EF4444');

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('form') - 0.05, { set: 'field', cast: { compass: { x: 210, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('split') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('niger') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('japan') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('town') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('trap') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true, sweat: 1 } } });

  d.pop(grpG, at('groups') + 0.05, end('groups') + 0.2, 775, 385);
  d.pop(formG, at('form') + 0.05, end('form') + 0.2, 775, 345);
  d.pop(splitCmp, at('split') + 0.05, end('split') + 0.2, 775, 375);
  d.pop(nigerBar.g, at('niger') + 0.05, end('niger') + 0.2, 775, 385);
  d.pop(japanBar.g, at('japan') + 0.05, end('japan') + 0.2, 775, 385);
  d.pop(townSteps, at('town') + 0.05, end('town') + 0.2, 775, 385);
  d.pop(trapCard, at('trap') + 0.05, end('trap') + 0.25, 785, 335);

  const animBar = (b, t, t0, tCalc) => {
    const p1 = P(t, t0, 0.5, easeOut), p2 = P(t, t0 + 0.35, 0.5, easeOut), p3 = P(t, t0 + 0.7, 0.4, easeOut);
    attr(b.rY, 'width', b.wY * p1); op(b.tY, p1 > 0.6 ? 1 : 0);
    attr(b.rW, 'width', b.wW * p2); op(b.tW, p2 > 0.6 ? 1 : 0);
    attr(b.rE, 'width', b.wE * p3); op(b.tE, p3 > 0.5 ? 1 : 0);
    op(b.calcBox, P(t, tCalc, 0.35, pop));
  };

  return t => {
    d.upd(t);
    grpCards.forEach((cg, i) => op(cg, P(t, mid('groups', 0.06 + i * 0.28), 0.3, pop)));
    const npOn = win(t, mid('form', 0.66), end('form') + 0.2, 0.15);
    tr(notPctStamp, 775, 575);
    notPctStamp.set(npOn > 0 ? P(t, mid('form', 0.66), 0.38, linear) : 0);
    if (npOn <= 0.01) op(notPctStamp, 0);
    animBar(nigerBar, t, at('niger') + 0.15, mid('niger', 0.42));
    animBar(japanBar, t, at('japan') + 0.15, mid('japan', 0.40));
    const ts = t < at('town') ? 0 : 1 + clamp((t - at('town')) / Math.max(0.5, (end('town') - at('town')) * 0.75)) * 3.5;
    townSteps.step(ts);
    const trOn = win(t, mid('trap', 0.42), end('trap') + 0.25, 0.15);
    tr(trapStamp, 785, 560);
    trapStamp.set(trOn > 0 ? P(t, mid('trap', 0.42), 0.38, linear) : 0);
    if (trOn <= 0.01) op(trapStamp, 0);
  };
});
