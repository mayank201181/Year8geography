/* Scene 1: Demography & the census.
   Population change formula, COUNT acronym panel, 4-tile why-run-a-census grid, 3-source visual comparison
   (Full census vs Sample survey vs Admin records), Sampling methods + 1-in-8 of 48,000 worked example,
   Biased sample confessional + stamp, Singapore Census 2020 dashboard (median age 37 -> 41.5), and data limits + Nigeria 2006. */
scene('census', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('atlas');

  /* ---------- 1. Population change ('def') ---------- */
  const defG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, defG);
  T(defG, 0, -166, 'DEMOGRAPHY: STUDY OF HUMAN POPULATIONS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(defG, 0, -124, 'Size · Structure (age & sex) · Distribution · Change', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const ncBox = G(defG);
  E('rect', { x: -322, y: -84, width: 292, height: 184, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, ncBox);
  T(ncBox, -176, -42, 'NATURAL CHANGE', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ncBox, -176, 12, 'Births − Deaths', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ncBox, -176, 62, 'People born minus\npeople who die', { size: 20, weight: 600, anchor: 'middle', fill: '#A7F3D0', font: FB, lh: 26 });
  T(defG, 0, 22, '+', { size: 52, weight: 800, anchor: 'middle', fill: GEO.gold });
  const nmBox = G(defG);
  E('rect', { x: 30, y: -84, width: 292, height: 184, rx: 16, fill: '#122E4A', stroke: GEO.sky, 'stroke-width': 3 }, nmBox);
  T(nmBox, 176, -42, 'NET MIGRATION', { size: 21, weight: 800, anchor: 'middle', fill: GEO.sky });
  T(nmBox, 176, 12, 'Immigrants − Emigrants', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(nmBox, 176, 62, 'People moving in minus\npeople moving out', { size: 20, weight: 600, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 26 });
  const eqStrip = chip(defG, 'Population change = (Births − Deaths) + (Immigrants − Emigrants)', { size: 20, fill: '#1E293B', stroke: GEO.gold, sw: 2.5, color: '#FFE45C' });
  tr(eqStrip, 0, 152);

  /* ---------- 2. COUNT mnemonic ('count') ---------- */
  const cntG = G(d.fg);
  E('rect', { x: -345, y: -242, width: 690, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -198, 'WHAT MAKES A CENSUS A CENSUS?', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const countRows = [
    ['C', '**Compulsory** — required by law', GEO.sky],
    ['O', '**Official** — run by the government', GEO.emerald],
    ['U', '**Universal** — counts every person', GEO.amber],
    ['N', '**Nationwide** — covers the whole country', GEO.violet],
    ['T', '**Timed** — fixed date, usually every **10 years**', GEO.rose],
  ].map(([ltr, txt, col], i) => {
    const r = G(cntG); tr(r, 0, -142 + i * 68);
    E('rect', { x: -318, y: -26, width: 636, height: 54, rx: 13, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -286, cy: 1, r: 19, fill: col }, r);
    T(r, -286, 9, ltr, { size: 24, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -252, 9, txt, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });
  T(cntG, 0, 206, 'Records **age, sex, language, education, job & housing** — not just heads!', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  /* ---------- 3. Why run a census ('why') ---------- */
  const whyG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -174, 'WHY DO GOVERNMENTS RUN A CENSUS?', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const whyTiles = [
    [-164, -56, 'PLAN SERVICES', 'Primary schools, hospitals,\nHDB flats & eldercare', GEO.sky],
    [164, -56, 'SHARE FUNDS FAIRLY', 'Allocate money & staff\nbetween regions', GEO.emerald],
    [-164, 112, 'SPOT TRENDS', 'Ageing population or\nfalling household size', GEO.amber],
    [164, 112, 'SET A BASELINE', 'Anchor estimates in the\nyears between censuses', GEO.violet],
  ].map(([tx, ty, title, desc, col]) => {
    const tg = G(whyG); tr(tg, tx, ty);
    E('rect', { x: -150, y: -72, width: 300, height: 144, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -32, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 8, desc, { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 29 });
    return tg;
  });

  /* ---------- 4. Three data sources ('three') ---------- */
  const threeG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, threeG);
  T(threeG, 0, -186, 'THREE WAYS TO COLLECT POPULATION DATA', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const srcCols = [
    [-228, 'FULL CENSUS', 'Everyone asked', '✓ Complete even for\n   small areas', '✗ Very costly; every\n   10 yrs so it dates', GEO.sky, 'all'],
    [0, 'SAMPLE SURVEY', 'Chosen group', '✓ Cheaper, quicker;\n   repeated often', '✗ Might not mirror\n   everyone fairly', GEO.amber, 'part'],
    [228, 'ADMIN RECORDS', 'Nobody asked', '✓ Up to date &\n   cheap to run', '✗ Only holds what\n   forms recorded', GEO.emerald, 'rec'],
  ].map(([cx, title, who, pro, con, col, kind]) => {
    const cg = G(threeG); tr(cg, cx, 18);
    E('rect', { x: -106, y: -176, width: 212, height: 358, rx: 16, fill: 'rgba(18,46,68,0.9)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -140, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -110, who, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    // mini graphic
    if (kind === 'all' || kind === 'part') {
      const picked = new Set([2, 7, 11, 16]);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
        const idx = r * 5 + c, on = kind === 'all' || picked.has(idx);
        E('circle', { cx: -52 + c * 26, cy: -80 + r * 20, r: 6.5, fill: on ? col : 'none', stroke: on ? '#FFFFFF' : '#64748B', 'stroke-width': 1.8 }, cg);
      }
    } else {
      E('rect', { x: -46, y: -90, width: 92, height: 74, rx: 10, fill: '#0F332B', stroke: col, 'stroke-width': 2.5 }, cg);
      for (let k = 0; k < 4; k++) E('line', { x1: -32, y1: -72 + k * 14, x2: 32, y2: -72 + k * 14, stroke: '#A7F3D0', 'stroke-width': 3 }, cg);
    }
    T(cg, -92, 34, pro, { size: 18, weight: 700, fill: '#56D69B', font: FB, lh: 24 });
    T(cg, -92, 108, con, { size: 18, weight: 700, fill: '#FCA5A5', font: FB, lh: 24 });
    return cg;
  });

  /* ---------- 5. Fair sampling + 1-in-8 worked example ('sample') ---------- */
  const sampG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, sampG);
  T(sampG, 0, -186, 'THREE FAIR SAMPLING METHODS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const sMethods = [
    [-222, 'RANDOM', 'Equal chance\nfor everyone', GEO.sky],
    [0, 'SYSTEMATIC', 'Every nth person\n(e.g. 1 in 8)', GEO.amber],
    [222, 'STRATIFIED', 'Matches age or\nregion shares', GEO.emerald],
  ].map(([mx, title, desc, col]) => {
    const mg = G(sampG); tr(mg, mx, -86);
    E('rect', { x: -104, y: -66, width: 208, height: 132, rx: 15, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, mg);
    T(mg, 0, -28, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(mg, 0, 12, desc, { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 27 });
    return mg;
  });
  const exBox = G(sampG);
  E('rect', { x: -322, y: 8, width: 644, height: 196, rx: 16, fill: '#0E283D', stroke: GEO.gold, 'stroke-width': 3 }, exBox);
  T(exBox, -296, 48, 'WORKED EXAMPLE — SYSTEMATIC SAMPLE (1 IN 8)', { size: 21, weight: 800, fill: GEO.gold });
  T(exBox, -296, 94, 'New town = **48,000 households**', { size: 24, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(exBox, -296, 136, '(a) Surveyed: **48,000 ÷ 8 = 6,000 households**', { size: 24, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B' });
  T(exBox, -296, 178, '(b) Percentage: **6,000 ÷ 48,000 × 100 = 12.5%**', { size: 24, weight: 700, fill: '#E2E8F0', boldFill: '#38BDF8' });

  /* ---------- 6. Biased sample trap ('bias') ---------- */
  const biasCard = geoCard(d.fg, '**MISCONCEPTION:** “A bigger sample is always better!”\nAsking **thousands** at **one MRT station at rush hour** is huge — yet misses children, retirees & non-commuters!', { w: 660, size: 28, tab: 'SAMPLE BIAS TRAP', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });
  const biasStamp = geoStamp(d.fg, 'STILL BIASED!', '#EF4444');

  /* ---------- 7. Singapore Census 2020 dashboard ('sg2020') ---------- */
  const sgG = G(d.fg);
  E('rect', { x: -350, y: -238, width: 700, height: 476, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, sgG);
  T(sgG, 0, -194, 'SINGAPORE’S CENSUS 2020  (SINGSTAT)', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(sgG, 0, -158, 'Every 10 years since 1970 · Register-based since 2000', { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Two stat cards
  E('rect', { x: -322, y: -132, width: 310, height: 152, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, sgG);
  T(sgG, -167, -64, '4.04M', { size: 54, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sgG, -167, -14, 'Residents (citizens & PRs)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 12, y: -132, width: 310, height: 152, rx: 16, fill: '#122E4A', stroke: GEO.sky, 'stroke-width': 3 }, sgG);
  T(sgG, 167, -64, '~150,000', { size: 48, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sgG, 167, -14, 'Households sampled (~1 in 10)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Median age animated gauge: 37 (2010) -> 41.5 (2020)
  E('rect', { x: -322, y: 40, width: 644, height: 174, rx: 16, fill: '#0E2233', stroke: GEO.amber, 'stroke-width': 3 }, sgG);
  T(sgG, -296, 80, 'MEDIAN AGE (exact middle age splitting population in half)', { size: 20, weight: 800, fill: GEO.amber });
  // track x: -270..+270 represents age 30..45
  E('rect', { x: -270, y: 118, width: 540, height: 22, rx: 11, fill: '#1E3A5F' }, sgG);
  const ageFill = E('rect', { x: -270, y: 118, width: 252, height: 22, rx: 11, fill: GEO.amber }, sgG);
  const ageDot = E('circle', { cx: -18, cy: 129, r: 16, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 4 }, sgG);
  const ageLbl = T(sgG, 0, 186, '2010: ~37 yrs   →   2020: ~41.5 yrs  (clear evidence of ageing!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* ---------- 8. Data limits + Nigeria ('limits') ---------- */
  const limG = G(d.fg);
  E('rect', { x: -345, y: -232, width: 690, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, limG);
  T(limG, 0, -186, 'LIMITATIONS OF POPULATION DATA', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const limRows = [
    '1. **Undercounting** — homeless, undocumented, remote/conflict zones',
    '2. **Wrong answers** — misunderstood, forgotten or untruthful replies',
    '3. **Out of date** — a 10-year gap drifts behind fast-changing cities',
    '4. **Cost & politics** — censuses are hugely expensive and disputed',
  ].map((txt, i) => {
    const r = G(limG); tr(r, 0, -128 + i * 64);
    E('rect', { x: -322, y: -24, width: 644, height: 50, rx: 12, fill: 'rgba(20,44,64,0.9)', stroke: '#475569', 'stroke-width': 2 }, r);
    T(r, -304, 7, txt, { size: 17.5, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
    return r;
  });
  const ngBox = G(limG);
  E('rect', { x: -322, y: 118, width: 644, height: 92, rx: 14, fill: '#3B1D1D', stroke: GEO.gold, 'stroke-width': 3 }, ngBox);
  T(ngBox, 0, 154, 'REAL WORLD: NIGERIA — NO FULL CENSUS SINCE 2006', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ngBox, 0, 188, '2023 population estimates (~220–230M) remain uncertain!', { size: 20, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('count') - 0.05, { set: 'field', cast: { compass: { x: 210, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.6 } } })
    .shot(at('three') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('sample') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('bias') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.05, mood: 'annoyed' } } })
    .shot(at('sg2020') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.04, mood: 'shock', spin: true, sweat: 1 } } });

  d.pop(defG, at('def') + 0.05, end('def') + 0.2, 775, 385);
  d.pop(cntG, at('count') + 0.05, end('count') + 0.2, 775, 385);
  d.pop(whyG, at('why') + 0.05, end('why') + 0.2, 775, 385);
  d.pop(threeG, at('three') + 0.05, end('three') + 0.2, 775, 385);
  d.pop(sampG, at('sample') + 0.05, end('sample') + 0.2, 775, 385);
  d.pop(biasCard, at('bias') + 0.05, end('bias') + 0.2, 785, 330);
  d.pop(sgG, at('sg2020') + 0.05, end('sg2020') + 0.2, 775, 385);
  d.pop(limG, at('limits') + 0.05, end('limits') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    op(ncBox, P(t, mid('def', 0.28), 0.35, pop));
    op(nmBox, P(t, mid('def', 0.56), 0.35, pop));
    op(eqStrip, P(t, mid('def', 0.72), 0.35, pop));
    countRows.forEach((r, i) => op(r, P(t, mid('count', 0.16 + i * 0.12), 0.28, pop)));
    whyTiles.forEach((tg, i) => op(tg, P(t, mid('why', 0.08 + i * 0.18), 0.3, pop)));
    srcCols.forEach((cg, i) => op(cg, P(t, mid('three', 0.08 + i * 0.26), 0.3, pop)));
    sMethods.forEach((mg, i) => op(mg, P(t, mid('sample', 0.06 + i * 0.22), 0.3, pop)));
    op(exBox, P(t, mid('sample', 0.38), 0.35, pop));
    // bias stamp
    const bsOn = win(t, mid('bias', 0.58), end('bias') + 0.2, 0.15);
    tr(biasStamp, 785, 530);
    biasStamp.set(bsOn > 0 ? P(t, mid('bias', 0.58), 0.38, linear) : 0);
    if (bsOn <= 0.01) op(biasStamp, 0);
    // median age slider 37 -> 41.5 on scale 30..45
    const ap = P(t, mid('sg2020', 0.55), 1.4, easeOut);
    const age = lerp(37, 41.5, ap);
    const fw = ((age - 30) / 15) * 540;
    attr(ageFill, 'width', fw);
    attr(ageDot, 'cx', -270 + fw);
    limRows.forEach((r, i) => op(r, P(t, mid('limits', 0.05 + i * 0.13), 0.28, pop)));
    op(ngBox, P(t, mid('limits', 0.54), 0.35, pop));
  };
});
