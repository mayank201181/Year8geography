/* Scene 1: From 1 billion to 8 billion.
   Showpiece: Animated scaled J-curve graph (1804–2022), 1-2-3 billion milestone timeline strip,
   full 8-milestone table, doubling-time comparison bars (123 vs 47 vs 48 yrs), 91m/yr stat callout,
   4 causes why death rates fell (farming, sanitation/1858 Great Stink, medicine/1796 Jenner & 1928 penicillin,
   living standards), and compound interest / population momentum visual. */
scene('jcurve', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Scaled Animated J-Curve Graph ('shape') ---------- */
  const jcG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, jcG);
  T(jcG, 0, -188, 'WORLD POPULATION: THE J-CURVE (1800–2022)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const gx0 = -245, gw = 520, gy0 = 148, gh = 292;
  const pxYr = yr => gx0 + (yr - 1800) / 235 * gw;
  const pyBn = bn => gy0 - (bn / 9) * gh;
  for (let b = 0; b <= 8; b += 2) {
    E('line', { x1: gx0, y1: pyBn(b), x2: gx0 + gw, y2: pyBn(b), stroke: '#1E3A5F', 'stroke-width': 1.5 }, jcG);
    T(jcG, gx0 - 14, pyBn(b) + 7, b + ' bn', { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  }
  [1800, 1850, 1900, 1950, 2000].forEach(yr => {
    E('line', { x1: pxYr(yr), y1: gy0 - gh, x2: pxYr(yr), y2: gy0, stroke: '#1E3A5F', 'stroke-width': 1.2 }, jcG);
    T(jcG, pxYr(yr), gy0 + 28, String(yr), { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  E('path', { d: `M${gx0},${gy0 - gh} L${gx0},${gy0} L${gx0 + gw},${gy0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, jcG);
  const pts = [[1804, 1], [1927, 2], [1960, 3], [1974, 4], [1987, 5], [1999, 6], [2011, 7], [2022, 8]];
  const jPath = E('path', {
    d: 'M' + pts.map(([y, b]) => `${pxYr(y).toFixed(1)},${pyBn(b).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, jcG);
  const jDots = pts.map(([y, b]) => E('circle', { cx: pxYr(y), cy: pyBn(b), r: 6.5, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2.5 }, jcG));
  const jNote1 = chip(jcG, 'Slow before 1900 (famine · disease · war)', { size: 18, fill: '#1E3A5F', stroke: '#38BDF8', sw: 2, padX: 12, h: 32 }); tr(jNote1, -55, 62);
  const jNote2 = chip(jcG, 'Shoots up after 1950 → J-curve!', { size: 19, fill: '#0F3D36', stroke: '#56D69B', sw: 2.5, padX: 12, h: 34 }); tr(jNote2, 30, -96);

  /* ---------- 2. 1-2-3 Billion Phone-Number Timeline ('miles') ---------- */
  const milesG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, milesG);
  T(milesG, 0, -168, 'CHANT IT LIKE A PHONE NUMBER!', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('line', { x1: -270, y1: -10, x2: 270, y2: -10, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, milesG);
  const mNodes = [
    [-215, '1 bn', '1804', 'All human\nhistory', GEO.sky],
    [0, '2 bn', '1927', '123 years\nlater', GEO.amber],
    [215, '3 bn', '1960', '33 years\nlater', GEO.emerald],
  ].map(([mx, bn, yr, sub, col]) => {
    const ng = G(milesG); tr(ng, mx, -10);
    E('circle', { r: 44, fill: '#0E283D', stroke: col, 'stroke-width': 4.5 }, ng);
    T(ng, 0, 10, bn, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ng, 0, -64, yr, { size: 30, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 74, sub, { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });
    return ng;
  });
  const afterChip = chip(milesG, 'After 3 bn → a new billion every 11–14 years!', { size: 22, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, padX: 16, h: 42 }); tr(afterChip, 0, 158);

  /* ---------- 3. Full 4–8 Billion Milestone Table ('list') ---------- */
  const tblG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -188, 'MILESTONES FROM 4 BILLION TO 8 BILLION', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const rows = [
    ['4 billion', '1974', '14 years', GEO.sky],
    ['5 billion', '1987', '13 years', GEO.teal],
    ['6 billion', '1999', '12 years', GEO.emerald],
    ['7 billion', '2011', '12 years', GEO.amber],
    ['8 billion', '15 Nov 2022', '11 years!', GEO.coral],
  ].map(([popTxt, yrTxt, gapTxt, col], i) => {
    const rg = G(tblG); tr(rg, 0, -124 + i * 76);
    E('rect', { x: -315, y: -28, width: 630, height: 60, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -288, 9, popTxt, { size: 25, weight: 800, fill: '#FFE45C' });
    T(rg, -35, 9, yrTxt, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(rg, 288, 9, gapTxt, { size: 24, weight: 800, anchor: 'end', fill: col });
    return rg;
  });

  /* ---------- 4 & 5. Doubling Time Bars ('double' + 'double2') ---------- */
  const dblG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, dblG);
  T(dblG, 0, -178, 'DOUBLING TIME: YEARS TO DOUBLE', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const drawBar = (y, lbl, yrs, maxW, col, sub) => {
    const bg = G(dblG); tr(bg, 0, y);
    T(bg, -310, -20, lbl, { size: 23, weight: 800, fill: '#FFFFFF' });
    E('rect', { x: -310, y: -6, width: 620, height: 44, rx: 10, fill: '#0C2434', stroke: '#334155', 'stroke-width': 2 }, bg);
    const barW = Math.round((yrs / 123) * maxW);
    E('rect', { x: -310, y: -6, width: barW, height: 44, rx: 10, fill: col }, bg);
    T(bg, -310 + barW + 14, 24, `${yrs} yrs  (${sub})`, { size: 22, weight: 800, fill: '#FFE45C', font: FB });
    return bg;
  };
  const b1 = drawBar(-104, '1 bn → 2 bn', 123, 355, GEO.sky, '1804–1927');
  const b2 = drawBar(-6, '2 bn → 4 bn', 47, 355, GEO.emerald, '1927–1974');
  const b3 = drawBar(92, '4 bn → 8 bn', 48, 355, GEO.amber, '1974–2022');
  const clueBadge = chip(dblG, '47 yrs ≈ 48 yrs → Growth RATE stopped speeding up!', { size: 20, fill: '#0F332B', stroke: '#56D69B', sw: 2.5, padX: 14, h: 38 }); tr(clueBadge, 0, 180);

  /* ---------- 6. Average Annual Addition ('avg') ---------- */
  const avgStat = geoStat(d.fg, '≈ 91 MILLION / YR', '1,000,000,000 ÷ 11 yrs (2011–2022) · ≈ 15× Singapore!', { w: 660, size: 50, tab: 'AVERAGE GROWTH PER YEAR', tabCol: '#0F766E', stroke: GEO.emerald });

  /* ---------- 7, 8, 9. Why Death Rates Fell ('causes1', 'causes2', 'causes3') ---------- */
  const c1Card = geoCard(d.fg, '**1. FARMING IMPROVEMENTS**\n• 18th-century **Agricultural Revolution** (Britain)\n• 1960s **Green Revolution** (high-yield rice & wheat)\n→ More reliable food supply & fewer **famines**!', { w: 670, size: 27, tab: 'DEATH RATES FELL (1/3)', tabCol: '#15803D', stroke: GEO.emerald, boldFill: '#FFE45C' });
  const c2Card = geoCard(d.fg, '**2. CLEAN WATER & SANITATION**\n• Sewers and piped clean drinking water\n• Slashed deadly waterborne diseases like **cholera**\n• London built great sewers after the **1858 Great Stink**!', { w: 670, size: 27, tab: 'DEATH RATES FELL (2/3)', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });
  const c3Card = geoCard(d.fg, '**3. MEDICINE & LIVING STANDARDS**\n• Edward Jenner’s **smallpox vaccine** (1796)\n• **Penicillin** discovered 1928, mass-produced **1940s**\n• Better **housing, nutrition, and hygiene** education!', { w: 670, size: 27, tab: 'DEATH RATES FELL (3/3)', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- 10. Compound Interest & Population Momentum ('momentum') ---------- */
  const momG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, momG);
  T(momG, 0, -178, 'COMPOUNDING & POPULATION MOMENTUM', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Two comparison boxes
  const mkBox = (ox, head, big, sub, col) => {
    const bg = G(momG); tr(bg, ox, -68);
    E('rect', { x: -148, y: -68, width: 296, height: 136, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -34, head, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 12, big, { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(bg, 0, 46, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  };
  mkBox(-162, '2% of 1 BILLION', '+20 million/yr', 'Smaller starting base', GEO.sky);
  mkBox(162, '2% of 8 BILLION', '+160 million/yr', 'Huge base = huge jump!', GEO.coral);
  E('rect', { x: -310, y: 26, width: 620, height: 170, rx: 16, fill: '#0C2434', stroke: GEO.emerald, 'stroke-width': 3 }, momG);
  T(momG, 0, 68, 'Growth rate peaked **>2%/yr** (1960s) → now **<1%/yr**!', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(momG, 0, 114, '**Population momentum:** huge young generations', { size: 23, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C' });
  T(momG, 0, 152, 'reaching parenthood keep totals rising!', { size: 23, weight: 700, anchor: 'middle', fill: '#E2E8F0' });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('miles') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('list') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('double') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('double2') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('avg') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 260, y: 455, s: 1.05, mood: 'happy', clip: 1 } } })
    .shot(at('causes1') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 465, s: 0.94, mood: 'happy', rain: 0.6 } } })
    .shot(at('causes2') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('causes3') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('momentum') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.6 } } });

  d.pop(jcG, at('shape') + 0.05, end('shape') + 0.2, 775, 385);
  d.pop(milesG, at('miles') + 0.06, end('miles') + 0.2, 775, 385);
  d.pop(tblG, at('list') + 0.06, end('list') + 0.2, 775, 385);
  d.pop(dblG, at('double') + 0.06, end('double2') + 0.2, 775, 385);
  d.pop(avgStat, at('avg') + 0.06, end('avg') + 0.2, 785, 375);
  d.pop(c1Card, at('causes1') + 0.06, end('causes1') + 0.2, 775, 370);
  d.pop(c2Card, at('causes2') + 0.06, end('causes2') + 0.2, 775, 370);
  d.pop(c3Card, at('causes3') + 0.06, end('causes3') + 0.2, 775, 370);
  d.pop(momG, at('momentum') + 0.06, end('momentum') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const jp = P(t, at('shape') + 0.15, 2.4, easeOut);
    jPath.setAttribute('stroke-dashoffset', (1 - jp).toFixed(4));
    jDots.forEach((dt, i) => op(dt, P(t, at('shape') + 0.15 + i * 0.24, 0.25, pop)));
    op(jNote1, P(t, mid('shape', 0.15), 0.35, pop));
    op(jNote2, P(t, mid('shape', 0.62), 0.35, pop));

    mNodes.forEach((ng, i) => op(ng, P(t, mid('miles', 0.08 + i * 0.18), 0.3, pop)));
    op(afterChip, P(t, mid('miles', 0.60), 0.35, pop));

    rows.forEach((rg, i) => op(rg, P(t, mid('list', 0.04 + i * 0.18), 0.28, pop)));

    op(b1, P(t, mid('double', 0.15), 0.35, pop));
    op(b2, P(t, mid('double', 0.55), 0.35, pop));
    op(b3, P(t, at('double2') + 0.12, 0.35, pop));
    op(clueBadge, P(t, mid('double2', 0.55), 0.35, pop));
  };
});
