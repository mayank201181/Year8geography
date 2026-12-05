/* Scene 2: Birth rates, death rates & natural increase.
   Showpiece: Animated Birth-vs-Death balance beam, RNI formula + DROP A ZERO stamp,
   Country A worked steps (32 − 7 = 25 ÷ 10 = 2.5%), scaled 4-country bar chart
   (Niger, World, UK, Japan 2023), migration equation, Singapore policy timeline,
   TFR/2.1 replacement, life expectancy & infant mortality tiles, and Rule of 70 stat. */
scene('rates', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('monsoon');

  /* ---------- 1. Japan vs Niger Comparison ('compare') ---------- */
  const cmpJN = geoCompare(d.fg,
    { title: 'JAPAN (~124 million)', body: 'Huge population,\nyet **SHRINKS** each year!\nCompare **rates per 1,000**', col: GEO.rose },
    { title: 'NIGER (~27 million)', body: 'Much smaller total,\nyet **GROWS >3%** a year!\nFair across any country size', col: GEO.emerald },
    { w: 690 }
  );

  /* ---------- 2. Animated Birth Rate vs Death Rate Balance ('defs') ---------- */
  const balG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, balG);
  T(balG, 0, -172, 'BIRTH RATE vs DEATH RATE  (per 1,000 / year)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Fulcrum
  E('polygon', { points: '0,44 -36,108 36,108', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, balG);
  const beam = G(balG); tr(beam, 0, 40);
  E('line', { x1: -210, y1: 0, x2: 210, y2: 0, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 10, fill: '#FFFFFF', stroke: '#0A2233', 'stroke-width': 3 }, beam);
  // Left pan: Birth rate
  E('rect', { x: -255, y: -74, width: 150, height: 64, rx: 14, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 3 }, beam);
  T(beam, -180, -34, 'BIRTH RATE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Right pan: Death rate
  E('rect', { x: 105, y: -74, width: 150, height: 64, rx: 14, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 3 }, beam);
  T(beam, 180, -34, 'DEATH RATE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const balLbl = T(balG, 0, 166, 'Birth rate > Death rate  →  NATURAL INCREASE', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* ---------- 3. RNI Formula + Stamp ('rni') ---------- */
  const rniCard = geoCard(d.fg, '**RNI (%) = (birth rate − death rate) ÷ 10**\nRates are **per 1,000** · Percentages are **per 100**\nMnemonic: **Births minus Deaths, Drop a zero!**', { w: 690, size: 28, tab: 'RATE OF NATURAL INCREASE', tabCol: '#0284C7', stroke: GEO.gold, boldFill: '#FFE45C' });
  const dropStamp = geoStamp(d.fg, 'DIVIDE BY 10!', '#EF4444');

  /* ---------- 4. Worked Example Country A ('ex1') ---------- */
  const ex1Steps = geoSteps(d.fg, 'WORKED EXAMPLE: COUNTRY A', [
    'Birth rate = **32** · Death rate = **7** (per 1,000)',
    'Subtract: **32 − 7 = 25** per 1,000',
    'Divide by 10: **25 ÷ 10 = 2.5%**',
    'Result: **+2.5%** natural increase!',
  ], { w: 700, stroke: GEO.emerald });

  /* ---------- 5. Scaled 4-Country Bar Chart ('table') ---------- */
  const barG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, barG);
  T(barG, 0, -188, 'EARLY-2020s BIRTH & DEATH RATES (per 1,000)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const bx0 = -255, bw = 540, by0 = 110, bh = 250; // 0..50 => 5 px per unit
  for (let v = 0; v <= 50; v += 10) {
    const yy = by0 - v * 5;
    E('line', { x1: bx0, y1: yy, x2: bx0 + bw, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, barG);
    T(barG, bx0 - 12, yy + 6, String(v), { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  }
  E('path', { d: `M${bx0},${by0 - bh} L${bx0},${by0} L${bx0 + bw},${by0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, barG);
  const countries = [
    ['Niger', 45, 9, '+3.6%', GEO.emerald],
    ['World', 17, 8, '+0.9%', GEO.sky],
    ['UK', 10, 9, '+0.1%', GEO.amber],
    ['Japan 2023', 6, 13, '−0.7%', GEO.coral],
  ];
  const cCols = countries.map(([name, br, dr, rni, col], i) => {
    const cg = G(barG), cx = bx0 + 78 + i * 130;
    const hB = br * 5, hD = dr * 5;
    E('rect', { x: cx - 36, y: by0 - hB, width: 32, height: hB, rx: 4, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 1.5 }, cg);
    T(cg, cx - 20, by0 - hB - 8, String(br), { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
    E('rect', { x: cx + 4, y: by0 - hD, width: 32, height: hD, rx: 4, fill: '#F87171', stroke: '#FEE2E2', 'stroke-width': 1.5 }, cg);
    T(cg, cx + 20, by0 - hD - 8, String(dr), { size: 18, weight: 800, anchor: 'middle', fill: '#FECACA', font: FB });
    T(cg, cx, by0 + 28, name, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, cx, by0 + 56, 'RNI ' + rni, { size: 20, weight: 800, anchor: 'middle', fill: col });
    return cg;
  });
  // Legend top right
  E('rect', { x: 112, y: -156, width: 16, height: 14, rx: 3, fill: '#38BDF8' }, barG);
  T(barG, 136, -143, 'Birth rate', { size: 19, weight: 700, fill: '#BAE6FD', font: FB });
  E('rect', { x: 112, y: -130, width: 16, height: 14, rx: 3, fill: '#F87171' }, barG);
  T(barG, 136, -117, 'Death rate', { size: 19, weight: 700, fill: '#FECACA', font: FB });

  /* ---------- 6. Migration Equation ('mig') ---------- */
  const migCard = geoCard(d.fg, '**NATURAL CHANGE IGNORES MIGRATION!**\n**Population change** =\n**(births − deaths)** + **(immigrants − emigrants)**\n= Natural change + **Net migration**', { w: 690, size: 27, tab: 'TOTAL POPULATION CHANGE', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- 7. Singapore Policy Timeline ('sg') ---------- */
  const sgSteps = geoSteps(d.fg, 'SINGAPORE: POLICY & MIGRATION', [
    '1970s: **"Stop at Two"** → smaller families',
    '1987: **"Have Three or More"** · 2001: **Baby Bonus**',
    '2023 resident TFR: **0.97** (well below 2.1!)',
    'Total pop ≈ **6.0 million** (2024) via **immigration**',
  ], { w: 710, stroke: GEO.sky });

  /* ---------- 8. TFR & Replacement Level 2.1 ('tfr') ---------- */
  const tfrG = G(d.fg);
  E('rect', { x: -340, y: -205, width: 680, height: 410, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, tfrG);
  T(tfrG, 0, -158, 'TOTAL FERTILITY RATE (TFR)', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(tfrG, 0, -114, 'Average children a woman would have in her lifetime', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // 2.0 crossed vs 2.1 ticked
  E('rect', { x: -295, y: -74, width: 260, height: 148, rx: 16, fill: '#2B1419', stroke: '#F87171', 'stroke-width': 3 }, tfrG);
  T(tfrG, -165, -26, 'NOT 2.0 ✗', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tfrG, -165, 36, '2.0', { size: 54, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  E('rect', { x: 35, y: -74, width: 260, height: 148, rx: 16, fill: '#0F332B', stroke: '#56D69B', 'stroke-width': 3.5 }, tfrG);
  T(tfrG, 165, -26, 'REPLACEMENT ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tfrG, 165, 36, '2.1', { size: 56, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tfrG, 0, 128, 'Extra **0.1** allows for child deaths & slightly more boys born', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* ---------- 9. Development Clues: TFR, Life Expectancy, Infant Mortality ('life') ---------- */
  const lifeG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.violet, 'stroke-width': 4 }, lifeG);
  T(lifeG, 0, -178, 'THREE DEVELOPMENT CLUES', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const lRows = [
    ['TFR (children / woman)', 'World **2.25** (2024)  ·  Niger **~6**', GEO.sky],
    ['Life expectancy (years)', 'World **73** (2024)  ·  Japan **~84**', GEO.emerald],
    ['Infant mortality (under 1 yr)', 'Deaths per 1,000 live births · SG **~2**!', GEO.amber],
  ].map(([head, body, col], i) => {
    const rg = G(lifeG); tr(rg, 0, -96 + i * 114);
    E('rect', { x: -315, y: -44, width: 630, height: 92, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, rg);
    T(rg, -288, -8, head, { size: 23, weight: 800, fill: col });
    T(rg, -288, 28, body, { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });

  /* ---------- 10. Rule of 70 ('rule70') ---------- */
  const r70Stat = geoStat(d.fg, '70 ÷ 3.6 ≈ 19 YRS', 'Doubling time ≈ 70 ÷ growth rate (%)  ·  Niger example', { w: 670, size: 50, tab: 'RULE OF 70 SHORTCUT', tabCol: '#D97706', stroke: GEO.gold });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('defs') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('rni') - 0.05, { conf: 'compass', cast: { compass: { x: 260, y: 445, s: 1.06, mood: 'smug' } } })
    .shot(at('ex1') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('table') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('mig') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('sg') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tfr') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('life') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('rule70') - 0.05, { conf: 'compass', cast: { compass: { x: 260, y: 445, s: 1.06, mood: 'happy' } } });

  d.pop(cmpJN, at('compare') + 0.06, end('compare') + 0.2, 775, 375);
  d.pop(balG, at('defs') + 0.06, end('defs') + 0.2, 775, 385);
  d.pop(rniCard, at('rni') + 0.06, end('rni') + 0.2, 785, 330);
  d.pop(ex1Steps, at('ex1') + 0.06, end('ex1') + 0.2, 775, 380);
  d.pop(barG, at('table') + 0.06, end('table') + 0.2, 775, 385);
  d.pop(migCard, at('mig') + 0.06, end('mig') + 0.2, 775, 365);
  d.pop(sgSteps, at('sg') + 0.06, end('sg') + 0.2, 775, 380);
  d.pop(tfrG, at('tfr') + 0.06, end('tfr') + 0.2, 775, 385);
  d.pop(lifeG, at('life') + 0.06, end('life') + 0.2, 775, 385);
  d.pop(r70Stat, at('rule70') + 0.06, end('rule70') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    // Balance beam tips left (Natural Increase) then right (Natural Decrease)
    const flip = P(t, mid('defs', 0.62), 0.55, ease);
    const ang = lerp(-10, 10, flip);
    tr(beam, 0, 40, 1, ang);
    setText(balLbl, flip < 0.5 ? 'Birth rate > Death rate  →  NATURAL INCREASE' : 'Death rate > Birth rate  →  NATURAL DECREASE');
    attr(balLbl, 'fill', flip < 0.5 ? '#56D69B' : '#F87171');

    // DIVIDE BY 10 stamp during 'rni'
    const stOn = win(t, mid('rni', 0.55), end('rni') + 0.2, 0.15);
    tr(dropStamp, 785, 565);
    dropStamp.set(stOn > 0 ? P(t, mid('rni', 0.55), 0.4, linear) : 0);
    if (stOn <= 0.01) op(dropStamp, 0);

    // Worked steps reveal
    const s1 = t < at('ex1') ? 0 : 1 + clamp((t - at('ex1')) / Math.max(0.5, (end('ex1') - at('ex1')) * 0.72)) * 3.5;
    ex1Steps.step(s1);

    // 4-country bars stagger
    cCols.forEach((cg, i) => op(cg, P(t, mid('table', 0.04 + i * 0.19), 0.3, pop)));

    // Singapore steps reveal
    const s2 = t < at('sg') ? 0 : 1 + clamp((t - at('sg')) / Math.max(0.5, (end('sg') - at('sg')) * 0.75)) * 3.5;
    sgSteps.step(s2);

    // 3 clues stagger
    lRows.forEach((rg, i) => op(rg, P(t, mid('life', 0.05 + i * 0.28), 0.3, pop)));
  };
});
