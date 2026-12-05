/* Scene 4: Future population & projections.
   Showpiece: Animated UN WPP 2024 actual-to-projected curve (1960–2100) with widening translucent
   high/low uncertainty fan, 60+ past-peak countries stat, 29% vs 700% percentage increase + DIVIDE BY OLD stamp,
   growing vs shrinking regional panels, UN vs 2020 IHME Lancet comparison, and population momentum finale. */
scene('future', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. What is a Population Projection? ('proj') ---------- */
  const projCard = geoCard(d.fg, '**POPULATION PROJECTION**\nA forecast based on assumptions about:\n• **Fertility**   • **Life expectancy**   • **Migration**\nNot a guaranteed fact — **IF those assumptions hold!**', { w: 690, size: 27, tab: 'FORECAST, NOT FACT', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 2. Animated UN WPP 2024 Projection Graph ('un24' & 'uncert1') ---------- */
  const unG = G(d.fg);
  E('rect', { x: -348, y: -240, width: 696, height: 480, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.teal, 'stroke-width': 4 }, unG);
  const unHead = T(unG, 0, -195, 'UN WORLD POPULATION PROSPECTS (2024)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Plot area: x = -255..+285 (540 px => 1950..2100), y = +135..-135 (270 px => 0..12 bn)
  const ux0 = -255, uw = 540, uy0 = 135, uh = 270;
  const pxU = yr => ux0 + (yr - 1950) / 150 * uw;
  const pyU = bn => uy0 - (bn / 12) * uh;

  for (let b = 0; b <= 12; b += 2) {
    E('line', { x1: ux0, y1: pyU(b), x2: ux0 + uw, y2: pyU(b), stroke: '#1E3A5F', 'stroke-width': 1.4 }, unG);
    T(unG, ux0 - 12, pyU(b) + 6, b + ' bn', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  }
  [1950, 2000, 2050, 2100].forEach(yr => {
    E('line', { x1: pxU(yr), y1: uy0 - uh, x2: pxU(yr), y2: uy0, stroke: '#1E3A5F', 'stroke-width': 1.2 }, unG);
    T(unG, pxU(yr), uy0 + 26, String(yr), { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });

  // Uncertainty fan (revealed on 'uncert1')
  const fan = E('polygon', {
    points: [
      [pxU(2024), pyU(8.2)], [pxU(2050), pyU(10.3)], [pxU(2085), pyU(11.6)], [pxU(2100), pyU(12.0)],
      [pxU(2100), pyU(8.6)], [pxU(2085), pyU(9.1)], [pxU(2050), pyU(9.1)],
    ].map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '),
    fill: '#38BDF8', opacity: 0.30,
  }, unG);
  const fanLbl = chip(unG, '±0.5 child / woman = BILLIONS apart by 2100!', { size: 19, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 2.5, padX: 12, h: 34 }); tr(fanLbl, 45, 76);

  // Actual vs projected divider at 2022
  E('line', { x1: pxU(2022), y1: uy0 - uh, x2: pxU(2022), y2: uy0, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, unG);
  T(unG, pxU(2022) - 8, uy0 - 12, 'actual', { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(unG, pxU(2022) + 8, uy0 - 12, 'projected', { size: 17, weight: 700, anchor: 'start', fill: '#FFE45C', font: FB });

  // Axes
  E('path', { d: `M${ux0},${uy0 - uh} L${ux0},${uy0} L${ux0 + uw},${uy0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, unG);

  // Solid actual curve (1960–2022)
  const actPts = [[1960, 3], [1974, 4], [1987, 5], [1999, 6], [2011, 7], [2022, 8]];
  E('path', {
    d: 'M' + actPts.map(([y, b]) => `${pxU(y).toFixed(1)},${pyU(b).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round',
  }, unG);
  actPts.forEach(([y, b]) => E('circle', { cx: pxU(y), cy: pyU(b), r: 5, fill: '#38BDF8' }, unG));

  // Dashed UN 2024 projection (2022–2100)
  const projPts = [[2022, 8.0], [2024, 8.2], [2050, 9.7], [2085, 10.3], [2100, 10.2]];
  const projPath = E('path', {
    d: 'M' + projPts.map(([y, b]) => `${pxU(y).toFixed(1)},${pyU(b).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '10 6', 'stroke-linecap': 'round',
  }, unG);
  const pDots = [
    [2024, 8.2, '8.2 bn\n(2024)', -46, -38],
    [2050, 9.7, '9.7 bn\n(2050)', 14, 34],
    [2085, 10.3, 'Peak ~10.3 bn\n(mid-2080s)', -36, -42],
    [2100, 10.2, '10.2 bn\n(2100)', -22, 36],
  ].map(([y, b, txt, dx, dy]) => {
    const dg = G(unG);
    E('circle', { cx: pxU(y), cy: pyU(b), r: 6.5, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2.5 }, dg);
    T(dg, pxU(y) + dx, pyU(b) + dy, txt, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });
    return dg;
  });
  const unFoot = T(unG, 0, 206, 'UN medium variant: peaks ~10.3 bn (mid-2080s), then slight fall', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B' });

  /* ---------- 3. 60+ Countries Past Peak ('peak60') ---------- */
  const peakStat = geoStat(d.fg, '60+ COUNTRIES', 'Already past population peak by 2024 (China, Japan, Germany, Russia)', { w: 690, size: 52, tab: 'ALREADY TURNING', tabCol: '#0F766E', stroke: GEO.emerald });

  /* ---------- 4. Percentage Increase + Stamp ('pct') ---------- */
  const pctCard = geoCard(d.fg, '**% CHANGE = (new − old) ÷ old × 100**\n• 8.0 bn (2022) → 10.3 bn peak:\n  **(10.3 − 8) ÷ 8 × 100 = 28.75% ≈ 29%**\n• Compare: 1 bn (1804) → 8 bn (2022) = **700%!**', { w: 700, size: 27, tab: 'PERCENTAGE INCREASE', tabCol: '#0284C7', stroke: GEO.gold, boldFill: '#FFE45C' });
  const oldStamp = geoStamp(d.fg, 'DIVIDE BY OLD!', '#EF4444');

  /* ---------- 5 & 6. Regional Contrasts ('reg1' & 'reg2') ---------- */
  const reg1Cmp = geoCompare(d.fg,
    { title: 'SUB-SAHARAN AFRICA', body: '**Main engine of growth**\nNiger TFR ≈ **6**\nNigeria · DR Congo · Ethiopia\nYoung age structure', col: GEO.emerald },
    { title: 'SOUTH ASIA', body: 'Still growing, **slower**\n**India** overtook **China** in **2023** (UN est.)\nIndia TFR now near **2.1**', col: GEO.sky },
    { w: 700 }
  );
  const reg2Cmp = geoCompare(d.fg,
    { title: 'EAST ASIA (SHRINKING)', body: '**China** fell in **2022** (1st time in ~60 yrs)\n**South Korea** TFR **0.72** (2023)\n**Japan** TFR ≈ **1.2**', col: GEO.rose },
    { title: 'EUROPE & SINGAPORE', body: 'Low fertility across **Europe**\n**Singapore** resident TFR **0.97**\nRelies on **immigration** for stability', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- 7. Rival Forecasts UN vs IHME ('uncert2') ---------- */
  const rivalClean = geoCompare(d.fg,
    { title: 'UN WPP 2024', body: 'Peak **~10.3 billion**\nin the **mid-2080s**\nRevised down from **10.4 bn** (2022)', col: GEO.sky },
    { title: 'IHME 2020 (THE LANCET)', body: 'Peak **~9.7 billion**\nin the **2060s**\nFaster girls’ education & contraception + pandemics/wars', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- 8. Population Momentum Finale ('mom2') ---------- */
  const momCard = geoCard(d.fg, '**WHY GROWTH CONTINUES FOR ~60 MORE YEARS**\n• World TFR (**2.25**) is already close to **2.1**!\n• **Population momentum:** huge young generations still entering parenthood keep total births high until they age.', { w: 690, size: 28, tab: 'POPULATION MOMENTUM', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('un24') - 0.05, { set: 'field', cast: { atlas: { x: 200, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('peak60') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.05, mood: 'happy', hand: 0.7 } } })
    .shot(at('pct') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('reg1') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('reg2') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('uncert1') - 0.05, { set: 'field', cast: { monsoon: { x: 200, y: 465, s: 0.93, mood: 'shock', rain: 0.7 } } })
    .shot(at('uncert2') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('mom2') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.05, mood: 'happy' } } });

  d.pop(projCard, at('proj') + 0.06, end('proj') + 0.2, 775, 365);
  d.pop(unG, at('un24') + 0.05, end('un24') + 0.2, 780, 385);
  d.pop(peakStat, at('peak60') + 0.06, end('peak60') + 0.2, 785, 375);
  d.pop(pctCard, at('pct') + 0.06, end('pct') + 0.2, 775, 325);
  d.pop(reg1Cmp, at('reg1') + 0.06, end('reg1') + 0.2, 775, 375);
  d.pop(reg2Cmp, at('reg2') + 0.06, end('reg2') + 0.2, 775, 375);
  d.pop(rivalClean, at('uncert2') + 0.06, end('uncert2') + 0.2, 775, 375);
  d.pop(momCard, at('mom2') + 0.06, end('mom2') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    // Re-show UN graph with uncertainty fan during 'uncert1'
    const isUncert = t >= at('uncert1') - 0.02 && t <= end('uncert1') + 0.50;
    if (isUncert) geoOut(unG, t, at('uncert1') + 0.05, end('uncert1') + 0.2, 780, 385);

    // Reveal projection dots during 'un24'
    pDots.forEach((dg, i) => op(dg, t >= at('uncert1') ? 1 : P(t, mid('un24', 0.08 + i * 0.17), 0.3, pop)));

    // Uncertainty fan only on during 'uncert1'
    const fOn = t >= at('uncert1') ? P(t, at('uncert1') + 0.2, 0.7, easeOut) : 0;
    op(fan, fOn);
    op(fanLbl, t >= at('uncert1') ? P(t, mid('uncert1', 0.35), 0.35, pop) : 0);
    setText(unHead, t >= at('uncert1') ? 'PROJECTION UNCERTAINTY GROWS OVER TIME' : 'UN WORLD POPULATION PROSPECTS (2024)');
    setText(unFoot, t >= at('uncert1') ? 'UN trimmed peak: 10.4 bn (2022 ed.) → 10.3 bn (2024 ed.)' : 'UN medium variant: peaks ~10.3 bn (mid-2080s), then slight fall');

    // DIVIDE BY OLD stamp during 'pct'
    const stOn = win(t, mid('pct', 0.60), end('pct') + 0.2, 0.15);
    tr(oldStamp, 775, 560);
    oldStamp.set(stOn > 0 ? P(t, mid('pct', 0.60), 0.4, linear) : 0);
    if (stOn <= 0.01) op(oldStamp, 0);
  };
});
