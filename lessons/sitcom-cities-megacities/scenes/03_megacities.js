/* Scene 3: Megacities around the world.
   Megacity ≥10m stat + UN 1990/2018/2030 count chips, % increase worked example + DIVIDE BY OLD stamp,
   SHOWPIECE Custom Animated Horizontal Megacity Population Bar Chart (9 largest UN 2018 urban agglomerations + 10m dashed line
   + Tokyo 37.5 − Cairo 20.1 = 17.4m callout), Asia regional breakdown, HIC vs LIC/NEE geoCompare, 3 growth engines geoSteps,
   Tokyo vs Jakarta boundary debate confessional, and World Cities (London ~9m, Singapore ~6m) card. */
scene('megacities', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('compass');

  /* ---------- 'def': Megacity >= 10 million + UN counts ---------- */
  const defG = G(d.fg);
  const megaStat = geoStat(defG, '10 MILLION +', 'Megacity = an urban area of 10 million or more people', { w: 670, size: 58, tab: 'DEFINITION', tabCol: '#0F766E', stroke: GEO.gold });
  tr(megaStat, 0, -82);
  const cntChips = [
    ['1990: ~10', '#1E3A5F', GEO.sky, -210],
    ['2018: ~33', '#0F332B', GEO.emerald, 0],
    ['2030 proj: ~43', '#4C1D95', GEO.violet, 210],
  ].map(([txt, fill, stroke, cx]) => {
    const ch = chip(defG, txt, { size: 24, fill, stroke, sw: 3, color: '#FFE45C', padX: 18, h: 52 });
    tr(ch, cx, 88);
    return ch;
  });
  T(defG, 0, 152, 'UN World Urbanization Prospects (2018 method)', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* ---------- 'pct': % Increase worked example ---------- */
  const pctCard = geoCard(d.fg, '**% change = (new − old) ÷ old × 100**\n• **1990 → 2018** (10 → 33):  23 ÷ 10 × 100 = **230%**\n• **2018 → 2030** (33 → 43):  10 ÷ 33 × 100 ≈ **30%**\n  (Dividing by 43 gives 23% — wrong!)', { w: 690, size: 26, tab: 'PERCENTAGE INCREASE', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });
  const oldStamp = geoStamp(d.fg, 'DIVIDE BY OLD!', '#EF4444');

  /* ---------- SHOWPIECE Custom SVG: Horizontal Megacity Population Bar Chart ('chart' & 'diff') ---------- */
  const barG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, barG);
  T(barG, 0, -202, '9 LARGEST URBAN AGGLOMERATIONS (UN 2018, millions)', { size: 21, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Plot geometry: x = -170 .. +290 (460 px => 0..40 million => 11.5 px/million)
  const bx0 = -170, bw = 460, topY = -172, rowH = 39;
  const pxM = m => bx0 + (m / 40) * bw;
  const botY = topY + 9 * rowH;

  // Grid lines & x-axis ticks
  [0, 10, 20, 30, 40].forEach(m => {
    const xx = pxM(m);
    E('line', { x1: xx, y1: topY - 4, x2: xx, y2: botY, stroke: m === 10 ? '#F5B731' : '#1E3A5F', 'stroke-width': m === 10 ? 3 : 1.5, 'stroke-dasharray': m === 10 ? '6 4' : null }, barG);
    T(barG, xx, botY + 24, String(m), { size: 18, weight: 800, anchor: 'middle', fill: m === 10 ? '#FFE45C' : '#94A3B8', font: FB });
  });
  E('path', { d: `M${bx0},${topY - 4} L${bx0},${botY} L${bx0 + bw},${botY}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2.5 }, barG);
  T(barG, pxM(10) + 6, botY + 46, 'Dashed line = 10 million (megacity threshold)', { size: 17, weight: 700, anchor: 'start', fill: '#FFE45C', font: FB });

  const cities = [
    ['Tokyo', 37.5, '#F87171'],
    ['Delhi', 28.5, '#38BDF8'],
    ['Shanghai', 25.6, '#38BDF8'],
    ['São Paulo', 21.7, '#60A5FA'],
    ['Mexico City', 21.6, '#60A5FA'],
    ['Cairo', 20.1, '#FBBF24'],
    ['Mumbai', 20.0, '#38BDF8'],
    ['Beijing', 19.6, '#38BDF8'],
    ['Dhaka', 19.6, '#38BDF8'],
  ];
  const barRows = cities.map(([name, val, col], i) => {
    const yy = topY + i * rowH + 6;
    const rg = G(barG);
    T(rg, bx0 - 12, yy + 19, name, { size: 19, weight: 800, anchor: 'end', fill: '#F1F5F9', font: FB });
    const rect = E('rect', { x: bx0 + 1, y: yy, width: 0, height: 26, rx: 5, fill: col, stroke: '#0F172A', 'stroke-width': 1.5 }, rg);
    const numT = T(rg, bx0 + (val / 40) * bw + 8, yy + 19, val.toFixed(1), { size: 18, weight: 800, anchor: 'start', fill: '#FFE45C', font: FB });
    return { rg, rect, numT, w: (val / 40) * bw, isHi: i === 0 || i === 5 };
  });

  // Subtraction callout badge shown during 'diff'
  const diffBox = G(barG); tr(diffBox, 162, 118);
  E('rect', { x: -168, y: -52, width: 336, height: 104, rx: 14, fill: 'rgba(10,24,38,0.96)', stroke: GEO.gold, 'stroke-width': 3.5 }, diffBox);
  T(diffBox, 0, -18, 'TOKYO vs CAIRO (2018)', { size: 18, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(diffBox, 0, 14, '37.5 − 20.1 = **17.4 million**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(diffBox, 0, 38, 'Always keep the unit: million!', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 'where': Most megacities in Asia ---------- */
  const whereCard = geoCard(d.fg, '**Asia leads: roughly 20 of 33 megacities (2018)!**\n• **Asia:** Tokyo, Delhi, Shanghai, Mumbai, Beijing, Dhaka, Osaka, Karachi, Manila, Jakarta\n• **Latin America:** São Paulo, Mexico City, Buenos Aires\n• **Africa:** Cairo, Lagos, Kinshasa\n• **N. America & Europe:** New York, Los Angeles, Moscow, Paris', { w: 710, size: 24, tab: 'GLOBAL DISTRIBUTION', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 'types': HIC vs LIC/NEE Megacities ---------- */
  const cmpTypes = geoCompare(d.fg,
    { title: 'SLOW (HICs)', body: '**Tokyo, Osaka, New York**\nGrew in the 20th century\nAgeing populations → Tokyo barely growing / may shrink slightly', col: GEO.sky },
    { title: 'FAST (LICs & NEEs)', body: '**Delhi, Dhaka, Lagos, Kinshasa**\nNEE = newly emerging economy\nUN 2018: Delhi projected to pass Tokyo around **2028**', col: GEO.amber },
    { w: 710 }
  );

  /* ---------- 'why_fast': 3 engines of fast growth ---------- */
  const fastSteps = geoSteps(d.fg, '3 ENGINES OF FAST MEGACITY GROWTH', [
    '**Large rural population** (many migrants)',
    '**Young population** (many babies born)',
    '**Cumulative causation:** jobs → migrants → jobs!',
  ], { w: 710, stroke: GEO.gold });

  /* ---------- 'bounds': Boundary debate (Tokyo vs Jakarta) ---------- */
  const boundCard = geoCard(d.fg, '**Which city is “biggest”? Boundaries decide!**\n• Official city boundary vs **urban agglomeration** (built-up area).\n• **UN 2018:** Tokyo #1 (~37.5m).\n• **UN 2025 (new boundary method):** **Jakarta** #1 (~40m), **Dhaka** #2, **Tokyo** #3!\n• Exam rule: quote **“about” + year + source**!', { w: 690, size: 24, tab: 'BOUNDARY DEBATE', tabCol: '#D97706', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 'worldcity': Big != most important ---------- */
  const wcCard = geoCard(d.fg, '**Big is NOT the same as important!**\n• **London** (~**9 million**) — NOT a megacity, yet a top global **world city** for finance.\n• **Singapore** (~**6 million**) — NOT a megacity, yet a major **world city**, port & financial hub!', { w: 690, size: 26, tab: 'WORLD CITIES', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('pct') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('chart') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('diff') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('where') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('types') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('why_fast') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bounds') - 0.05, { conf: 'compass', cast: { compass: { x: 260, y: 445, s: 1.06, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('worldcity') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.96, mood: 'happy' } } });

  d.pop(defG, at('def') + 0.05, end('def') + 0.2, 775, 380);
  d.pop(pctCard, at('pct') + 0.06, end('pct') + 0.2, 775, 325);
  d.pop(barG, at('chart') + 0.05, end('diff') + 0.2, 775, 385);
  d.pop(whereCard, at('where') + 0.06, end('where') + 0.2, 775, 375);
  d.pop(cmpTypes, at('types') + 0.06, end('types') + 0.2, 775, 375);
  d.pop(fastSteps, at('why_fast') + 0.06, end('why_fast') + 0.2, 775, 375);
  d.pop(boundCard, at('bounds') + 0.06, end('bounds') + 0.2, 785, 375);
  d.pop(wcCard, at('worldcity') + 0.06, end('worldcity') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    // UN count chips stagger during 'def'
    cntChips.forEach((ch, i) => op(ch, P(t, mid('def', 0.30 + i * 0.20), 0.35, pop)));
    // DIVIDE BY OLD stamp during 'pct'
    const stOn = win(t, mid('pct', 0.62), end('pct') + 0.2, 0.15);
    tr(oldStamp, 775, 565);
    oldStamp.set(stOn > 0 ? P(t, mid('pct', 0.62), 0.4, linear) : 0);
    if (stOn <= 0.01) op(oldStamp, 0);
    // Horizontal bars sweep rightwards during 'chart', highlight Tokyo & Cairo during 'diff'
    const inDiff = t >= at('diff') - 0.05;
    barRows.forEach(({ rg, rect, numT, w, isHi }, i) => {
      const p = P(t, at('chart') + 0.15 + i * 0.22, 0.55, easeOut);
      attr(rect, 'width', w * p);
      op(numT, p);
      op(rg, inDiff ? (isHi ? 1 : 0.32) : 1);
    });
    op(diffBox, inDiff ? P(t, mid('diff', 0.28), 0.35, pop) : 0);
    // 3 growth engines reveal
    const fs = t < at('why_fast') ? 0 : 1 + clamp((t - at('why_fast')) / Math.max(0.5, (end('why_fast') - at('why_fast')) * 0.72)) * 2.5;
    fastSteps.step(fs);
  };
});
