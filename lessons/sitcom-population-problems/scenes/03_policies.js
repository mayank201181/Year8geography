/* Scene 3: Pro- & anti-natalist policies.
   Custom animated SVGs: (1) Three colour-coded Policy Cards (Anti-natalist, Pro-natalist, Immigration),
   (2) Singapore Resident TFR U-Turn Line Graph (1960–2023, 5.8 down to 0.97, red Stop at Two band,
   green 1987 Have Three or More & 2001 Baby Bonus band, red dashed 2.1 replacement line),
   plus Baby Bonus incentives, Percentage Change + KEEP THE MINUS stamp, Immigration stat, France vs India/Kerala. */
scene('policies', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('atlas'); d.who('compass');

  /* ---------- 'types': Custom 3-Column Policy Cards ---------- */
  const polG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, polG);
  T(polG, 0, -168, 'THREE TYPES OF POPULATION POLICY', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const pCards = [
    [-222, 'ANTI-NATALIST', 'REDUCE births', 'China 1980–2015\nSingapore 1970s\nIndia planning', GEO.coral],
    [0, 'PRO-NATALIST', 'PROMOTE births', 'Singapore 1987+\nFrance\nJapan', GEO.emerald],
    [222, 'IMMIGRATION', 'Control movers', 'Work passes\nPRs & citizens\nFills labour gaps', GEO.sky],
  ].map(([cx, title, sub, ex, col]) => {
    const cg = G(polG); tr(cg, cx, 18);
    E('rect', { x: -102, y: -152, width: 204, height: 304, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -110, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -80, y1: -90, x2: 80, y2: -90, stroke: col, 'stroke-width': 2, opacity: 0.5 }, cg);
    T(cg, 0, -56, sub, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, 0, 8, ex, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 34 });
    return cg;
  });

  /* ---------- 'tfr': Replacement Level 2.1 stat ---------- */
  const tfrStat = geoStat(d.fg, '2.1', 'Replacement level · children per woman (stable long term)', { w: 660, size: 78, tab: 'TOTAL FERTILITY RATE (TFR)', tabCol: '#0284C7', stroke: GEO.sky });

  /* ---------- 'sgstop' & 'sgpro': Custom Animated Singapore TFR U-Turn Line Graph ---------- */
  const sgG = G(d.fg);
  E('rect', { x: -348, y: -232, width: 696, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, sgG);
  T(sgG, 0, -186, 'SINGAPORE RESIDENT TFR U-TURN (1960–2023)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Plot: x = -255..+285 (1960..2025 => 65 yrs, 540 px), y = +134..-136 (0..6 => 270 px, 45 px per unit)
  const sx = yr => -255 + ((yr - 1960) / 65) * 540;
  const sy = tfr => 134 - (tfr / 6) * 270;
  // Shaded policy bands
  const redBand = G(sgG);
  E('rect', { x: sx(1970), y: -136, width: sx(1986) - sx(1970), height: 270, fill: '#EF4444', opacity: 0.22 }, redBand);
  T(redBand, (sx(1970) + sx(1986)) / 2, -110, 'Stop at Two', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(redBand, (sx(1970) + sx(1986)) / 2, -88, '(anti-natalist)', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  const grnBand = G(sgG);
  E('rect', { x: sx(1987), y: -136, width: sx(2025) - sx(1987), height: 270, fill: '#22C55E', opacity: 0.18 }, grnBand);
  E('line', { x1: sx(1987), y1: -136, x2: sx(1987), y2: 134, stroke: '#4ADE80', 'stroke-width': 2.5 }, grnBand);
  T(grnBand, sx(1987) + 8, -110, '1987: Have 3+', { size: 18, weight: 800, fill: '#86EFAC' });
  E('line', { x1: sx(2001), y1: -72, x2: sx(2001), y2: 134, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, grnBand);
  T(grnBand, sx(2001) + 8, -50, '2001: Baby Bonus', { size: 18, weight: 800, fill: '#FFE45C' });

  // Grid & axes
  [0, 1, 2, 3, 4, 5, 6].forEach(v => {
    E('line', { x1: -255, y1: sy(v), x2: 285, y2: sy(v), stroke: '#1E3A5F', 'stroke-width': 1.2 }, sgG);
    T(sgG, -268, sy(v) + 6, String(v), { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  [1960, 1970, 1980, 1990, 2000, 2010, 2020].forEach(yr => {
    T(sgG, sx(yr), 158, String(yr), { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });
  E('path', { d: 'M-255,-136 L-255,134 L285,134', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, sgG);
  // Replacement level dashed line at 2.1
  E('line', { x1: -255, y1: sy(2.1), x2: 285, y2: sy(2.1), stroke: '#F87171', 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, sgG);
  T(sgG, 280, sy(2.1) - 8, 'Replacement 2.1', { size: 18, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Part 1 curve: 1960 -> 1970 -> 1980
  const sgPts1 = [[1960, 5.8], [1970, 3.1], [1980, 1.8]];
  const sgLine1 = E('path', {
    d: 'M' + sgPts1.map(([y, v]) => `${sx(y).toFixed(1)},${sy(v).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, sgG);
  // Part 2 curve: 1980 -> 1990 -> 2000 -> 2010 -> 2020 -> 2023
  const sgPts2 = [[1980, 1.8], [1990, 1.8], [2000, 1.6], [2010, 1.2], [2020, 1.1], [2023, 0.97]];
  const sgLine2 = E('path', {
    d: 'M' + sgPts2.map(([y, v]) => `${sx(y).toFixed(1)},${sy(v).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, sgG);
  const sgDots1 = sgPts1.map(([y, v]) => {
    const dg = G(sgG);
    E('circle', { cx: sx(y), cy: sy(v), r: 6.5, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2 }, dg);
    T(dg, sx(y) + (y === 1960 ? 22 : 0), sy(v) + (y === 1980 ? 26 : -12), String(v), { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return dg;
  });
  const sgDots2 = sgPts2.slice(1).map(([y, v]) => {
    const dg = G(sgG);
    E('circle', { cx: sx(y), cy: sy(v), r: 6.5, fill: y === 2023 ? '#F87171' : '#FFE45C', stroke: '#0A2233', 'stroke-width': 2 }, dg);
    const dy = y === 2020 ? -13 : (y === 2023 ? 27 : 24);
    const dx = y === 2023 ? 6 : 0;
    T(dg, sx(y) + dx, sy(v) + dy, String(v), { size: 17, weight: 800, anchor: 'middle', fill: y === 2023 ? '#FCA5A5' : '#BAE6FD' });
    return dg;
  });
  const sgNote = T(sgG, 0, 198, 'Disincentives: higher delivery fees & lower school priority', { size: 19, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  /* ---------- 'sginc': Baby Bonus incentives ---------- */
  const incSteps = geoSteps(d.fg, 'SINGAPORE PRO-NATALIST INCENTIVES', [
    'Cash gift: **S$11k** (1st/2nd), **S$13k** (3rd+)',
    '**Child Development Account** top-ups',
    '**Childcare subsidies** & paternity leave',
    '**HDB flat priority** for families',
  ], { w: 710, stroke: GEO.emerald });

  /* ---------- 'sgpct': Percentage change + stamp ---------- */
  const pctCard = geoCard(d.fg, '**% change = (new − old) ÷ old × 100**\n• **1970 → 1980:** (1.8 − 3.1) ÷ 3.1 × 100 = **−41.9%**\n• **2000 → 2023:** (0.97 − 1.6) ÷ 1.6 × 100 = **−39.4%**', { w: 700, size: 27, tab: 'PERCENTAGE CHANGE', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });
  const minusStamp = geoStamp(d.fg, 'KEEP THE MINUS!', '#EF4444');

  /* ---------- 'imm': Immigration stat ---------- */
  const immStat = geoStat(d.fg, '3 in 10', 'Non-residents in Singapore (2024) · plus new citizens & PRs', { w: 670, size: 70, tab: 'IMMIGRATION POLICY', tabCol: '#0284C7', stroke: GEO.sky });

  /* ---------- 'frin': France vs India/Kerala ---------- */
  const frinCmp = geoCompare(d.fg,
    { title: 'FRANCE (Pro-natalist)', body: 'Allowances from 2nd child, tax cuts & subsidised **crèches**\nTFR ~**2.0** (2010) → **1.6–1.7** (2023–24)', col: GEO.sky },
    { title: 'INDIA & KERALA', body: '1952 programme; **1975–77** coercion sparked backlash\n**Kerala** hit ~2.1 by **1990** via girls’ education; India now ~**2.0**', col: GEO.amber },
    { w: 720 }
  );

  /* ---------- 'why': Why policies succeed or fail ---------- */
  const whyCard = geoCard(d.fg, '**Why population policies succeed or fail:**\n• Work best **with** girls’ education & healthcare\n• Cash rarely beats **housing, school costs & careers**\n• **Coercion** cuts births fast but damages trust & human rights', { w: 700, size: 27, tab: 'BIG GEOGRAPHY LESSON', tabCol: '#0F766E', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('tfr') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy', hand: 0.7 } } })
    .shot(at('sgstop') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('sgpro') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('sginc') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('sgpct') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.04, mood: 'smug', spin: true } } })
    .shot(at('imm') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('frin') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'neutral', clip: 1 } } });

  d.pop(polG, at('types') + 0.05, end('types') + 0.2, 775, 380);
  d.pop(tfrStat, at('tfr') + 0.06, end('tfr') + 0.2, 785, 365);
  d.pop(sgG, at('sgstop') + 0.06, end('sgpro') + 0.2, 775, 385);
  d.pop(incSteps, at('sginc') + 0.06, end('sginc') + 0.2, 775, 375);
  d.pop(pctCard, at('sgpct') + 0.06, end('sgpct') + 0.2, 785, 325);
  d.pop(immStat, at('imm') + 0.06, end('imm') + 0.2, 775, 365);
  d.pop(frinCmp, at('frin') + 0.06, end('frin') + 0.2, 775, 375);
  d.pop(whyCard, at('why') + 0.06, end('why') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    pCards.forEach((cg, i) => op(cg, P(t, mid('types', 0.12 + i * 0.24), 0.3, pop)));

    // Singapore TFR graph reveal across sgstop -> sgpro
    const p1 = P(t, at('sgstop') + 0.1, 1.8, easeOut);
    sgLine1.setAttribute('stroke-dashoffset', (1 - p1).toFixed(4));
    op(redBand, P(t, mid('sgstop', 0.3), 0.4, linear));
    sgDots1.forEach((dg, i) => op(dg, P(t, at('sgstop') + 0.1 + i * 0.65, 0.25, pop)));

    const inPro = t >= at('sgpro') - 0.05;
    const p2 = P(t, at('sgpro') + 0.15, 1.8, easeOut);
    sgLine2.setAttribute('stroke-dashoffset', (1 - p2).toFixed(4));
    op(grnBand, inPro ? P(t, mid('sgpro', 0.28), 0.4, linear) : 0);
    sgDots2.forEach((dg, i) => op(dg, inPro ? P(t, at('sgpro') + 0.25 + i * 0.3, 0.25, pop) : 0));
    if (inPro) {
      setText(sgNote, '1987 “Have Three or More” + 2001 Baby Bonus → TFR still 0.97 (2023)!');
      attr(sgNote, 'fill', '#86EFAC');
    } else {
      setText(sgNote, '1970s “Stop at Two”: higher delivery fees & lower school priority');
      attr(sgNote, 'fill', '#FECACA');
    }

    // Baby Bonus steps
    const is = t < at('sginc') ? 0 : 1 + clamp((t - at('sginc')) / Math.max(0.5, (end('sginc') - at('sginc')) * 0.72)) * 3.5;
    incSteps.step(is);

    // Minus stamp
    const stOn = win(t, mid('sgpct', 0.52), end('sgpct') + 0.2, 0.15);
    tr(minusStamp, 785, 555);
    minusStamp.set(stOn > 0 ? P(t, mid('sgpct', 0.52), 0.35, linear) : 0);
    if (stOn <= 0.01) op(minusStamp, 0);
  };
});
