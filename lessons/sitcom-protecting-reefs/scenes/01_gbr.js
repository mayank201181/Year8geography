/* Scene 1: The Great Barrier Reef & stakeholders.
   Showpiece 1: Custom SVG map of Australia / Queensland & Coral Sea showing Cape York to Bundaberg,
   Cairns, Townsville, Brisbane, Tropic of Capricorn (23.4°S), 2,300 km reef dashes, plus size & 1975/1981 badges.
   SEE breakdown, 2017 Deloitte A$6.4B / 64,000 jobs calculation & multiplier, Traditional Owners Sea Country,
   Showpiece 2: Custom SVG Stakeholder Conflict Triangle with animated tension arrows. */
scene('gbr', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('compass'); d.who('mr_lim'); d.who('maya'); d.who('monsoon');

  /* ---------- Showpiece 1: Custom GBR Location & Scale Map ---------- */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -200, 'GREAT BARRIER REEF — LOCATION (CLOCC)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Ocean frame on left half of panel
  const mx = -325, my = -172, mw = 395, mh = 344;
  E('rect', { x: mx, y: my, width: mw, height: mh, rx: 14, fill: '#0284C7', stroke: '#38BDF8', 'stroke-width': 2.5 }, mapG);
  // Simplified Australia outline positioned cleanly inside ocean box
  const au = G(mapG); tr(au, mx - 18, my + 12, 0.86);
  // Papua New Guinea strip at top
  E('polygon', { points: '250,0 415,0 408,16 360,26 328,20 290,22 250,15', fill: '#86EFAC', stroke: '#065F46', 'stroke-width': 1.5 }, au);
  T(au, 336, 15, 'Papua New Guinea', { size: 13, weight: 700, anchor: 'middle', fill: '#064E3B', font: FB });
  // Australia continent
  E('polygon', {
    points: '279,36 302,75 307,87 316,108 336,123 347,142 363,155 369,177 353,232 312,276 300,269 246,241 237,224 207,220 156,213 122,231 70,241 46,236 52,216 34,165 37,131 76,116 107,97 135,67 165,71 180,49 228,46 220,71 258,92 272,50',
    fill: '#86EFAC', stroke: '#065F46', 'stroke-width': 2,
  }, au);
  // Queensland state border
  E('polyline', { points: '241,83 241,165 267,165 267,190 335,190 368,183', fill: 'none', stroke: '#064E3B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, au);
  // Tropic of Capricorn (23.4°S)
  E('line', { x1: 24, y1: 143, x2: 455, y2: 143, stroke: '#FDE047', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, au);
  T(au, 132, 135, 'Tropic of Capricorn (23.4°S)', { size: 15, weight: 800, fill: '#FEF08A', font: FB });
  // Great Barrier Reef dashed red arc (~10°S–24°S, Cape York to Bundaberg)
  const reefGlow = E('polyline', { points: '293,31 306,63 314,84 327,104 348,118 365,129 368,144 367,150', fill: 'none', stroke: '#FFE45C', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0.45 }, au);
  E('polyline', { points: '293,31 306,63 314,84 327,104 348,118 365,129 368,144 367,150', fill: 'none', stroke: '#EF4444', 'stroke-width': 5.5, 'stroke-dasharray': '8 4', 'stroke-linecap': 'round' }, au);
  // Cities & labels
  [[279, 36, 'Cape York', 'end', -8, 4], [307, 87, 'Cairns', 'end', -8, 5], [316, 108, 'Townsville', 'end', -8, 5], [362, 152, 'Bundaberg', 'end', -9, 1], [368, 178, 'Brisbane', 'end', -9, 12]].forEach(([cx, cy, name, anc, dx, dy]) => {
    E('circle', { cx, cy, r: 4, fill: '#0F172A', stroke: '#FFFFFF', 'stroke-width': 1.5 }, au);
    T(au, cx + dx, cy + dy, name, { size: 15, weight: 800, anchor: anc, fill: '#0F172A', font: FB });
  });
  T(au, 286, 166, 'QLD', { size: 18, weight: 800, anchor: 'middle', fill: '#064E3B' });
  T(au, 155, 192, 'AUSTRALIA', { size: 20, weight: 800, anchor: 'middle', fill: '#064E3B' });
  T(au, 422, 84, 'CORAL', { size: 17, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  T(au, 422, 104, 'SEA', { size: 17, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  // North arrow inside map corner
  E('polygon', { points: '435,280 427,304 435,298 443,304', fill: '#FFE45C' }, au);
  T(au, 435, 324, 'N', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Scale bar
  E('line', { x1: 38, y1: 318, x2: 98, y2: 318, stroke: '#FFFFFF', 'stroke-width': 3 }, au);
  T(au, 68, 308, '500 km', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right-side dynamic info stack inside mapG (loc / size / dates)
  const rx = 208;
  const locInfo = G(mapG); tr(locInfo, rx, 0);
  E('rect', { x: -128, y: -158, width: 256, height: 316, rx: 16, fill: 'rgba(15,43,60,0.92)', stroke: GEO.teal, 'stroke-width': 2.5 }, locInfo);
  T(locInfo, 0, -118, 'CLOCC CHECK', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  [
    ['Ocean:', 'Coral Sea', '#38BDF8'],
    ['Coast:', 'NE Queensland', '#56D69B'],
    ['Latitude:', '~10°S to 24°S', '#FDE047'],
    ['Line:', 'N of 23.4°S', '#FDE047'],
    ['Span:', 'Cape York →', '#FFFFFF'],
    ['', 'Bundaberg', '#FFFFFF'],
  ].forEach(([k, v, col], i) => {
    const yy = -74 + i * 38;
    if (k) T(locInfo, -112, yy, k, { size: 18, weight: 700, fill: '#94A3B8', font: FB });
    T(locInfo, k ? -22 : -22, yy, v, { size: 19, weight: 800, fill: col, font: FB });
  });

  const sizeInfo = G(mapG); tr(sizeInfo, rx, 0);
  [
    ['~2,300 km', '46× Singapore (50 km)', GEO.gold, -124],
    ['~2,900 reefs', '+ ~900 islands (NOT 1!)', GEO.coral, -42],
    ['344,000 km²', 'Bigger than Italy!', GEO.sky, 40],
    ['2,300 ÷ 50 = 46', 'Exact scale check ✔', GEO.emerald, 122],
  ].map(([big, sub, col, yy]) => {
    const r = G(sizeInfo); tr(r, 0, yy);
    E('rect', { x: -128, y: -34, width: 256, height: 68, rx: 14, fill: 'rgba(15,43,60,0.94)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 0, -3, big, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(r, 0, 22, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  const dateInfo = G(mapG); tr(dateInfo, rx, 0);
  [
    ['1975', 'Marine Park Act', 'Protected by Australian law', GEO.emerald, -84],
    ['1981', 'UNESCO World Heritage', 'Outstanding value to humanity', GEO.gold, 78],
  ].forEach(([yr, head, sub, col, yy]) => {
    const r = G(dateInfo); tr(r, 0, yy);
    E('rect', { x: -128, y: -66, width: 256, height: 132, rx: 16, fill: 'rgba(15,43,60,0.94)', stroke: col, 'stroke-width': 3 }, r);
    T(r, 0, -24, yr, { size: 42, weight: 800, anchor: 'middle', fill: col });
    T(r, 0, 14, head, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(r, 0, 42, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  });

  /* ---------- SEE: Environmental biodiversity panel ('bio') ---------- */
  const bioG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, bioG);
  T(bioG, 0, -182, 'WHY THE GBR MATTERS — USE S.E.E.!', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  // S-E-E header pills
  [['SOCIAL', '#A78BFA', -210], ['ECONOMIC', '#F5B731', 0], ['ENVIRONMENTAL', '#22C55E', 210]].forEach(([lbl, col, px]) => {
    const c = chip(bioG, lbl, { size: 21, fill: 'rgba(20,52,74,0.92)', stroke: col, color: col, padX: 18 });
    tr(c, px, -132);
  });
  const bioRows = [
    ['< 1% of sea floor', 'yet supports ~25% of marine species!', GEO.sky],
    ['> 1,500 fish species', '+ ~400 hard corals · 6 of 7 marine turtles', GEO.emerald],
    ['Dugongs, sharks & whales', 'Global biodiversity hotspot', GEO.teal],
    ['Coastal wave barrier', 'Breaks storm waves → cuts coastal erosion', GEO.amber],
  ].map(([head, sub, col], i) => {
    const r = G(bioG); tr(r, 0, -56 + i * 74);
    E('rect', { x: -315, y: -28, width: 630, height: 58, rx: 14, fill: 'rgba(15,43,60,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -292, -1, head, { size: 22, weight: 800, fill: col });
    T(r, -292, 22, sub, { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });

  /* ---------- Economic value & calculation ('econ') ---------- */
  const econG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, econG);
  T(econG, 0, -172, 'ECONOMIC VALUE (2017 DELOITTE ESTIMATE)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Two top stats
  [[-165, '~A$6.4 BILLION / yr', 'Added to Australia’s economy', GEO.gold], [165, '~64,000 JOBS', 'Mostly tourism (boats, hotels, guides)', GEO.sky]].forEach(([cx, big, sub, col]) => {
    E('rect', { x: cx - 152, y: -140, width: 304, height: 118, rx: 16, fill: 'rgba(15,43,60,0.94)', stroke: col, 'stroke-width': 3 }, econG);
    T(econG, cx, -82, big, { size: 28, weight: 800, anchor: 'middle', fill: col });
    T(econG, cx, -46, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  // Calculation box
  const calcBox = G(econG); tr(calcBox, 0, 56);
  E('rect', { x: -315, y: -56, width: 630, height: 112, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, calcBox);
  T(calcBox, 0, -16, 'A$6.4B ÷ 64,000 jobs  =  **A$100,000 / job**', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(calcBox, 0, 26, '**Multiplier effect:** tourist spend → wages → **Cairns** thrives', { size: 19, weight: 700, anchor: 'middle', fill: '#CCFBF1', boldFill: '#FFE45C', font: FB });
  T(econG, 0, 176, 'Always hedge in exams: “about A$6.4 billion a year (2017 estimate)”', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* ---------- Cultural / Social card ('culture') ---------- */
  const cultCard = geoCard(d.fg, '**SOCIAL & CULTURAL VALUE — SEA COUNTRY**\nMore than **70 groups** of **Aboriginal and Torres Strait Islander peoples** — the reef’s **Traditional Owners** — have cared for this **Sea Country** for thousands of years.', { w: 660, size: 29, tab: 'TRADITIONAL OWNERS', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- Showpiece 2: Stakeholder Conflict Triangle ('stake' & 'clash') ---------- */
  const triG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, triG);
  T(triG, 0, -200, 'STAKEHOLDER CONFLICT TRIANGLE', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(triG, 0, -170, 'Stakeholder = any person or group with an interest in a place', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Triangle edges + pulsing clash labels
  const clashArr1 = arrow(triG, -150, 74, -22, -62, { color: '#EF4444', width: 5, head: 15 });
  const clashArr2 = arrow(triG, 150, 74, 22, -62, { color: '#EF4444', width: 5, head: 15 });
  const clashArr3 = arrow(triG, -110, 138, 110, 138, { color: '#F59E0B', width: 5, head: 15 });

  // 3 Corner Nodes
  const drawNode = (cx, cy, w, h, title, body, col) => {
    const ng = G(triG); tr(ng, cx, cy);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill: 'rgba(15,43,60,0.96)', stroke: col, 'stroke-width': 3.5 }, ng);
    T(ng, 0, -h / 2 + 30, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    body.forEach((ln, k) => T(ng, 0, -h / 2 + 58 + k * 25, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return ng;
  };
  const nTop = drawNode(0, -104, 340, 108, 'CONSERVATION & LAW', ['Scientists (AIMS) · GBRMPA', 'Governments (balance jobs & reef)'], GEO.emerald);
  const nLeft = drawNode(-205, 128, 260, 126, 'FARMS, FISH & PORTS', ['Sugar-cane & cattle farmers', 'Commercial & rec fishers', 'Coal ports & shipping'], GEO.coral);
  const nRight = drawNode(205, 128, 260, 126, 'TOURISM & CULTURE', ['Tourism operators & guides', '>70 Traditional Owner groups', '(care for Sea Country)'], GEO.sky);

  // Clash tags (appear in 'clash')
  const tag1 = chip(triG, 'Run-off & no-take clash!', { size: 17, fill: '#991B1B', stroke: '#FCA5A5', color: '#FFFFFF', padX: 12 }); tr(tag1, -188, -4);
  const tag2 = chip(triG, 'Anchors vs healthy coral', { size: 17, fill: '#991B1B', stroke: '#FCA5A5', color: '#FFFFFF', padX: 12 }); tr(tag2, 188, -4);
  const tag3 = chip(triG, 'Coal exports vs reef jobs', { size: 16, fill: '#92400E', stroke: '#FDE047', color: '#FEF08A', padX: 12 }); tr(tag3, 0, 214);

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('size') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('dates') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('bio') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('econ') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('culture') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'happy' } } })
    .shot(at('stake') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('clash') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'shock', rain: 0.6 } } });

  d.pop(bioG, at('bio') + 0.05, end('bio') + 0.2, 775, 380);
  d.pop(econG, at('econ') + 0.05, end('econ') + 0.2, 775, 380);
  d.pop(cultCard, at('culture') + 0.06, end('culture') + 0.2, 780, 365);

  return t => {
    d.upd(t);
    // Map visible across loc..dates
    const mVis = win(t, at('loc') - 0.05, end('dates') + 0.2, 0.22);
    op(mapG, mVis);
    if (mVis > 0) {
      tr(mapG, 775, 385, 0.98);
      op(reefGlow, 0.35 + 0.45 * wave(t, 1.3));
      op(locInfo, win(t, at('loc') - 0.05, end('loc') + 0.15, 0.18));
      op(sizeInfo, win(t, at('size') - 0.05, end('size') + 0.15, 0.18));
      op(dateInfo, win(t, at('dates') - 0.05, end('dates') + 0.22, 0.18));
    }
    // Bio rows staggered
    bioRows.forEach((r, i) => op(r, P(t, mid('bio', 0.06 + i * 0.14), 0.3, pop)));
    op(calcBox, P(t, mid('econ', 0.42), 0.35, pop));

    // Stakeholder triangle visible across stake..clash
    const tVis = win(t, at('stake') - 0.05, end('clash') + 0.4, 0.22);
    op(triG, tVis);
    if (tVis > 0) {
      tr(triG, 775, 385, 0.98);
      op(nTop, P(t, mid('stake', 0.12), 0.3, pop));
      op(nLeft, P(t, mid('stake', 0.32), 0.3, pop));
      op(nRight, P(t, mid('stake', 0.52), 0.3, pop));
      const pC1 = P(t, mid('clash', 0.08), 0.45, easeOut);
      const pC2 = P(t, mid('clash', 0.38), 0.45, easeOut);
      const pC3 = P(t, mid('clash', 0.65), 0.45, easeOut);
      op(clashArr1, pC1 > 0.01 ? 1 : 0); clashArr1.set(pC1); op(tag1, pC1);
      op(clashArr2, pC2 > 0.01 ? 1 : 0); clashArr2.set(pC2); op(tag2, pC2);
      op(clashArr3, pC3 > 0.01 ? 1 : 0); clashArr3.set(pC3); op(tag3, pC3);
    }
  };
});
