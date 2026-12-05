/* Scene 2: Population density & choropleth maps.
   Bangladesh vs Canada 1 km² dot-grid visual, formula card, Distribution vs Density compare,
   Singapore myth-buster (~8,160/km²), 8-country density chart, averages-hide card,
   custom Imaginary Island Choropleth Map (A–F), and Choropleth vs Dot Map split. */
scene('density', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas');

  /* ---------- Hook: Bangladesh vs Canada mystery ('hook') ---------- */
  const hookCard = geoCompare(d.fg,
    { title: 'BANGLADESH', body: '**~173 million** people\nArea: **148,000 km²**\nSmall land → packed!', col: GEO.coral },
    { title: 'CANADA', body: '**~41 million** people\nArea: **9,980,000 km²**\nHuge land → spread out!', col: GEO.sky },
    { w: 690 }
  );

  /* ---------- Formula ('formula') ---------- */
  const formG = G(d.fg);
  E('rect', { x: -340, y: -175, width: 680, height: 350, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, formG);
  T(formG, 0, -124, 'POPULATION DENSITY FORMULA', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('rect', { x: -298, y: -76, width: 596, height: 112, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3.5 }, formG);
  T(formG, 0, -6, 'Density = Total Population ÷ Area (km²)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -250, y: 62, width: 500, height: 74, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: GEO.coral, 'stroke-width': 3 }, formG);
  T(formG, 0, 108, 'UNITS: always write  people per km²', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* ---------- Distribution vs Density ('diff') ---------- */
  const diffCard = geoCompare(d.fg,
    { title: 'DISTRIBUTION', body: '**WHERE** people live\nThe pattern on a map\n(uneven, clustered, sparse)', col: GEO.sky },
    { title: 'DENSITY', body: '**HOW MANY** per km²\nA calculated number\n(population ÷ area)', col: GEO.amber },
    { w: 690 }
  );

  /* ---------- 1 km² Density Grid Visual: Bangladesh vs Canada ('bang') ---------- */
  const gridG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -180, 'ONE SQUARE KILOMETRE (1 km × 1 km)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Left 1 km² box: Bangladesh packed with dots
  const bBox = G(gridG); tr(bBox, -168, -6);
  E('rect', { x: -120, y: -120, width: 240, height: 240, rx: 12, fill: '#1E1B2E', stroke: GEO.coral, 'stroke-width': 4 }, bBox);
  const rBang = rng(101);
  const bDots = [];
  for (let i = 0; i < 110; i++) {
    const dx = -106 + rBang() * 212, dy = -106 + rBang() * 212;
    bDots.push(E('circle', { cx: dx, cy: dy, r: 4.5, fill: '#F87171', opacity: 0.92 }, bBox));
  }
  T(bBox, 0, 152, '**Bangladesh: ~1,169 / km²**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5' });
  T(bBox, 0, 180, '173,000,000 ÷ 148,000', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right 1 km² box: Canada with 4 lone dots
  const cBox = G(gridG); tr(cBox, 168, -6);
  E('rect', { x: -120, y: -120, width: 240, height: 240, rx: 12, fill: '#0D2235', stroke: GEO.sky, 'stroke-width': 4 }, cBox);
  const cDots = [[-54, -48], [46, -24], [-22, 54], [62, 66]].map(([dx, dy]) =>
    E('circle', { cx: dx, cy: dy, r: 6.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, cBox)
  );
  T(cBox, 0, 152, '**Canada: ~4.1 / km²**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });
  T(cBox, 0, 180, '41,000,000 ÷ 9,980,000', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* ---------- Singapore Myth-Buster ('sg') ---------- */
  const sgStat = geoStat(d.fg, '~8,160 / km²', 'Singapore: 6.0M ÷ 735 km² · Dense ≠ poor or over-populated!', { w: 690, size: 58, tab: 'MYTH BUSTER', tabCol: '#0F766E', stroke: GEO.emerald });

  /* ---------- 8-Country Density Scale Chart ('world') ---------- */
  const compG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, compG);
  T(compG, 0, -192, 'POPULATION DENSITY COMPARISON (PEOPLE PER km²)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Log-like visual bar lengths so both 8,160 and 2.2 read clearly!
  const rows = [
    ['Singapore', '~8,160', 330, '#EF4444'],
    ['Bangladesh', '~1,170', 252, '#F97316'],
    ['United Kingdom', '~280', 186, '#F59E0B'],
    ['Egypt (average)', '~110', 142, '#EAB308'],
    ['World avg (ex-Ant.)', '~60', 112, '#22C55E'],
    ['Canada', '~4.1', 42, '#38BDF8'],
    ['Australia', '~3.5', 36, '#60A5FA'],
    ['Mongolia (sparsest)', '~2.2', 26, '#A78BFA'],
  ];
  const compBars = rows.map(([name, val, bw, col], i) => {
    const yy = -140 + i * 44;
    T(compG, -92, yy + 7, name, { size: 19, weight: 700, anchor: 'end', fill: '#F1F5F9', font: FB });
    E('rect', { x: -78, y: yy - 13, width: 336, height: 24, rx: 7, fill: '#12314A' }, compG);
    const br = E('rect', { x: -78, y: yy - 13, width: 0, height: 24, rx: 7, fill: col }, compG);
    const vt = T(compG, -68 + bw, yy + 7, val, { size: 19, weight: 800, fill: col });
    return { br, vt, bw };
  });
  T(compG, 0, 214, 'Mongolia: 3.5M ÷ 1,564,000 km² ≈ 2.2 · nearly half live in Ulaanbaatar!', { size: 19, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  /* ---------- Averages Hide Extremes ('hide') ---------- */
  const hideCard = geoCard(d.fg, '**A NATIONAL AVERAGE HIDES EXTREMES!**\n• **Canada** averages **4.1 / km²** — hiding packed Toronto beside empty Arctic islands.\n• **Egypt** averages **110 / km²** — hiding a packed Nile valley beside empty Sahara desert!', { w: 690, size: 27, tab: 'AVERAGE TRAP', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* ---------- Custom Imaginary Island Choropleth Map ('choro') ---------- */
  const choroG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, choroG);
  T(choroG, 0, -198, 'CHOROPLETH MAP: IMAGINARY ISLAND', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Sea canvas on left inside choroG
  const ox = -326, oy = -168;
  E('rect', { x: ox, y: oy, width: 376, height: 288, rx: 12, fill: '#BAE6FD', stroke: '#38BDF8', 'stroke-width': 2 }, choroG);
  // 6 Districts A–F (matching guide.ts layout & exact densities)
  const distPolys = [
    ['F', '5', '#FEF9C3', `${ox + 42},${oy + 66} ${ox + 96},${oy + 38} ${ox + 150},${oy + 40} ${ox + 144},${oy + 100} ${ox + 156},${oy + 154} ${ox + 32},${oy + 152} ${ox + 30},${oy + 110}`, ox + 92, oy + 124, '#1E293B'],
    ['C', '30', '#FEF9C3', `${ox + 150},${oy + 40} ${ox + 214},${oy + 30} ${ox + 262},${oy + 48} ${ox + 250},${oy + 104} ${ox + 266},${oy + 154} ${ox + 156},${oy + 154} ${ox + 144},${oy + 100}`, ox + 204, oy + 102, '#1E293B'],
    ['B', '300', '#FDE047', `${ox + 262},${oy + 48} ${ox + 320},${oy + 44} ${ox + 356},${oy + 82} ${ox + 360},${oy + 132} ${ox + 346},${oy + 158} ${ox + 266},${oy + 154} ${ox + 250},${oy + 104}`, ox + 308, oy + 106, '#1E293B'],
    ['E', '1,200', '#F59E0B', `${ox + 32},${oy + 152} ${ox + 156},${oy + 154} ${ox + 148},${oy + 206} ${ox + 160},${oy + 262} ${ox + 84},${oy + 258} ${ox + 38},${oy + 214}`, ox + 92, oy + 212, '#1E293B'],
    ['D', '12,000', '#B45309', `${ox + 156},${oy + 154} ${ox + 266},${oy + 154} ${ox + 256},${oy + 212} ${ox + 268},${oy + 258} ${ox + 160},${oy + 262} ${ox + 148},${oy + 206}`, ox + 208, oy + 206, '#FFFFFF'],
    ['A', '3,000', '#F59E0B', `${ox + 266},${oy + 154} ${ox + 346},${oy + 158} ${ox + 356},${oy + 208} ${ox + 332},${oy + 252} ${ox + 268},${oy + 258} ${ox + 256},${oy + 212}`, ox + 308, oy + 212, '#1E293B'],
  ];
  const distEls = {};
  distPolys.forEach(([id, dens, col, pts, tx, ty, tcol]) => {
    const pg = G(choroG);
    E('polygon', { points: pts, fill: col, stroke: '#1E293B', 'stroke-width': 2.2 }, pg);
    T(pg, tx, ty, id, { size: 24, weight: 800, anchor: 'middle', fill: tcol });
    distEls[id] = pg;
  });
  // Mountains icon in F, port dot in D
  E('polygon', { points: `${ox + 56},${oy + 88} ${ox + 68},${oy + 64} ${ox + 80},${oy + 88}`, fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 1.5 }, choroG);
  E('polygon', { points: `${ox + 76},${oy + 84} ${ox + 88},${oy + 60} ${ox + 100},${oy + 84}`, fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 1.5 }, choroG);
  E('circle', { cx: ox + 208, cy: oy + 244, r: 6, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 2 }, choroG);
  T(choroG, ox + 220, oy + 249, 'port', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });

  // Choropleth Key on right
  const kx = 76;
  T(choroG, kx, -148, 'KEY (people / km²)', { size: 21, weight: 800, fill: GEO.gold });
  [
    ['#B45309', '5,000 and over'],
    ['#F59E0B', '1,000 – 4,999'],
    ['#FDE047', '100 – 999'],
    ['#FEF9C3', 'under 100'],
  ].forEach(([col, lbl], i) => {
    const yy = -124 + i * 34;
    E('rect', { x: kx, y: yy, width: 30, height: 20, rx: 4, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, choroG);
    T(choroG, kx + 42, yy + 16, lbl, { size: 19, weight: 700, fill: '#F1F5F9', font: FB });
  });
  T(choroG, kx, 36, 'Rules:', { size: 19, weight: 800, fill: '#56D69B' });
  T(choroG, kx, 60, '• Darker = denser', { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
  T(choroG, kx, 84, '• One colour family', { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
  T(choroG, kx, 108, '• Classes never overlap', { size: 18, weight: 700, fill: '#CBD5E1', font: FB });

  // Bottom math bar spanning full width inside choroG (plenty of breathing room!)
  E('rect', { x: -326, y: 138, width: 652, height: 78, rx: 12, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 2.5 }, choroG);
  T(choroG, 0, 168, '**D (port):** 600,000 ÷ 50 = **12,000 / km²** (darkest class)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(choroG, 0, 198, '**B:** 45,000 ÷ 150 = **300 / km²**  ·  **F (mountains):** 2,000 ÷ 400 = **5 / km²** (palest)', { size: 17, weight: 700, anchor: 'middle', fill: '#CCFBF1', boldFill: '#56D69B', font: FB });

  /* ---------- Choropleth vs Dot Map Split ('dot') ---------- */
  const dotG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, dotG);
  T(dotG, 0, -162, 'CHOROPLETH MAP vs DOT MAP', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left: Choropleth flat shade
  const chS = G(dotG); tr(chS, -160, 10);
  E('rect', { x: -140, y: -120, width: 280, height: 190, rx: 14, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 3 }, chS);
  E('line', { x1: 0, y1: -120, x2: 0, y2: 70, stroke: '#1E293B', 'stroke-width': 3 }, chS);
  E('rect', { x: 0, y: -120, width: 140, height: 190, rx: 10, fill: '#FEF9C3', stroke: '#1E293B', 'stroke-width': 2 }, chS);
  T(chS, 0, 108, '**Choropleth Map**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chS, 0, 138, 'Quick to read, but flat shade', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(chS, 0, 164, 'hides clusters & jumps at borders', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Dot map showing actual river/coast clustering
  const dtS = G(dotG); tr(dtS, 160, 10);
  E('rect', { x: -140, y: -120, width: 280, height: 190, rx: 14, fill: '#0F2B3C', stroke: '#38BDF8', 'stroke-width': 3 }, dtS);
  E('path', { d: 'M-82,-120 Q-58,-25 -88,70', fill: 'none', stroke: '#38BDF8', 'stroke-width': 10, opacity: 0.45 }, dtS);
  const rDot = rng(202);
  for (let i = 0; i < 42; i++) {
    const yy = -108 + rDot() * 165;
    const xx = -76 + (rDot() - 0.5) * 44;
    E('circle', { cx: xx, cy: yy, r: 4, fill: '#FFE45C' }, dtS);
  }
  for (let i = 0; i < 6; i++) {
    E('circle', { cx: 20 + rDot() * 100, cy: -95 + rDot() * 140, r: 4, fill: '#FFE45C' }, dtS);
  }
  T(dtS, 0, 108, '**Dot Map** (1 dot = fixed #)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dtS, 0, 138, 'Shows exact clusters inside', { size: 19, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });
  T(dtS, 0, 164, 'each border (e.g. along river)', { size: 19, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('formula') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('diff') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('bang') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('sg') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('world') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hide') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'shock' } } })
    .shot(at('choro') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('dot') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } });

  d.pop(hookCard, at('hook') + 0.06, end('hook') + 0.2, 775, 365);
  d.pop(formG, at('formula') + 0.06, end('formula') + 0.2, 775, 365);
  d.pop(diffCard, at('diff') + 0.06, end('diff') + 0.2, 785, 365);
  d.pop(gridG, at('bang') + 0.06, end('bang') + 0.2, 775, 385);
  d.pop(sgStat, at('sg') + 0.06, end('sg') + 0.2, 775, 365);
  d.pop(compG, at('world') + 0.06, end('world') + 0.2, 775, 385);
  d.pop(hideCard, at('hide') + 0.06, end('hide') + 0.2, 785, 365);
  d.pop(choroG, at('choro') + 0.06, end('choro') + 0.2, 775, 385);
  d.pop(dotG, at('dot') + 0.06, end('dot') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    // Dot fill animation on Bangladesh vs Canada grid
    const pB = P(t, mid('bang', 0.14), 0.7, easeOut);
    bDots.forEach((dot, i) => op(dot, clamp(pB * 1.4 - (i / bDots.length) * 0.4)));
    const pC = P(t, mid('bang', 0.62), 0.4, pop);
    cDots.forEach(dot => op(dot, pC));
    // Country comparison bars
    compBars.forEach(({ br, vt, bw }, i) => {
      const p = P(t, mid('world', 0.05 + i * 0.08), 0.4, easeOut);
      attr(br, 'width', bw * p);
      op(vt, clamp(p * 2));
    });
  };
});
