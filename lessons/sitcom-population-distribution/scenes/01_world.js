/* Scene 1: How people are spread out (World population distribution).
   Custom schematic World Population Distribution Map (dense 1-8 coral clusters, Equator/Tropics,
   sparse cool labels), animated 2024 World Population Share bar chart + worked sums (27%, 41%),
   Three Big Patterns (Asia 59% India/China, Northern Hemisphere ~90%, coasts/rivers ~40%),
   and CLOCC + Describe strong-vs-weak exam card. */
scene('world', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('monsoon'); d.who('maya'); d.who('compass');

  /* ---------- Definition card ('def') ---------- */
  const defCard = geoCard(d.fg, '**Population distribution** = the way people are spread out across an area.\nGlobally, that pattern is strikingly **uneven**: dense clusters beside huge empty spaces.', { w: 670, size: 29, tab: 'KEY DEFINITION', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- Custom Schematic World Population Map ('dense' .. 'sparse') ---------- */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -206, 'WORLD POPULATION DISTRIBUTION (SCHEMATIC)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Ocean box: 660 x 300 centred at (0, -25) => x: -330..330, y: -175..125
  const mx = -330, my = -175, mw = 660, mh = 290;
  E('rect', { x: mx, y: my, width: mw, height: mh, rx: 10, fill: '#0C3554', stroke: '#38BDF8', 'stroke-width': 2 }, mapG);
  // Antarctica strip
  E('rect', { x: mx, y: my + mh - 24, width: mw, height: 24, rx: 4, fill: '#E0F2FE', stroke: '#94A3B8', 'stroke-width': 1 }, mapG);

  // Simplified continents inside ocean box
  const landStyle = { fill: '#4ADE80', opacity: 0.72, stroke: '#15803D', 'stroke-width': 1.5 };
  // North America
  E('polygon', { points: `${mx + 42},${my + 45} ${mx + 145},${my + 32} ${mx + 225},${my + 58} ${mx + 195},${my + 112} ${mx + 165},${my + 135} ${mx + 120},${my + 108} ${mx + 75},${my + 72}`, ...landStyle }, mapG);
  // Greenland
  E('polygon', { points: `${mx + 235},${my + 18} ${mx + 286},${my + 20} ${mx + 266},${my + 52} ${mx + 230},${my + 40}`, fill: '#CBD5E1', stroke: '#64748B', 'stroke-width': 1.2 }, mapG);
  // South America
  E('polygon', { points: `${mx + 192},${my + 140} ${mx + 258},${my + 162} ${mx + 242},${my + 205} ${mx + 214},${my + 250} ${mx + 195},${my + 220} ${mx + 184},${my + 168}`, ...landStyle }, mapG);
  // Europe + Asia
  E('polygon', { points: `${mx + 312},${my + 95} ${mx + 332},${my + 52} ${mx + 390},${my + 36} ${mx + 565},${my + 32} ${mx + 632},${my + 48} ${mx + 568},${my + 98} ${mx + 536},${my + 146} ${mx + 494},${my + 124} ${mx + 462},${my + 144} ${mx + 432},${my + 115} ${mx + 390},${my + 126} ${mx + 356},${my + 96}`, ...landStyle }, mapG);
  // Africa
  E('polygon', { points: `${mx + 305},${my + 114} ${mx + 382},${my + 112} ${mx + 414},${my + 150} ${mx + 392},${my + 216} ${mx + 358},${my + 230} ${mx + 340},${my + 178} ${mx + 302},${my + 152}`, ...landStyle }, mapG);
  // Japan & Java & Australia
  E('ellipse', { cx: mx + 572, cy: my + 98, rx: 6, ry: 15, transform: `rotate(24 ${mx + 572} ${my + 98})`, ...landStyle }, mapG);
  E('ellipse', { cx: mx + 520, cy: my + 176, rx: 16, ry: 4.5, ...landStyle }, mapG);
  E('polygon', { points: `${mx + 528},${my + 204} ${mx + 586},${my + 194} ${mx + 602},${my + 230} ${mx + 572},${my + 244} ${mx + 524},${my + 230}`, ...landStyle }, mapG);

  // Equator & Tropics dashed lines
  const eqY = my + 162, tCanY = my + 124, tCapY = my + 200;
  [tCanY, eqY, tCapY].forEach((yy, idx) => {
    E('line', { x1: mx, y1: yy, x2: mx + mw, y2: yy, stroke: idx === 1 ? '#FFE45C' : '#94A3B8', 'stroke-width': idx === 1 ? 1.8 : 1.2, 'stroke-dasharray': '6 4', opacity: 0.75 }, mapG);
  });
  T(mapG, mx + 8, eqY - 5, 'Equator 0°', { size: 15, weight: 700, fill: '#FFE45C', font: FB });

  // Major dense clusters 1-4
  const majorDense = [
    [mx + 536, my + 108, 22, 20, '1', 'East Asia'],
    [mx + 474, my + 124, 24, 15, '2', 'South Asia'],
    [mx + 348, my + 74, 24, 15, '3', 'Europe'],
    [mx + 194, my + 90, 15, 11, '4', 'NE USA'],
  ].map(([cx, cy, rx, ry, num]) => {
    const g = G(mapG);
    E('ellipse', { cx, cy, rx, ry, fill: 'rgba(239,68,68,0.84)', stroke: '#FFE45C', 'stroke-width': 2 }, g);
    T(g, cx, cy + 6, num, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });

  // Smaller dense clusters 5-8
  const minorDense = [
    [mx + 382, my + 126, 6, 14, '5'],   // Nile
    [mx + 338, my + 154, 12, 8, '6'],   // West Africa
    [mx + 520, my + 176, 14, 5.5, '7'], // Java
    [mx + 246, my + 206, 11, 8, '8'],   // SE Brazil
  ].map(([cx, cy, rx, ry, num]) => {
    const g = G(mapG);
    E('ellipse', { cx, cy, rx, ry, fill: 'rgba(251,146,60,0.9)', stroke: '#FFFFFF', 'stroke-width': 1.8 }, g);
    T(g, cx + (num === '5' ? 14 : 0), cy + (num === '7' ? 18 : 5), num, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  });

  // Sparse labels (shown on 'sparse')
  const sparseG = G(mapG);
  [
    [mx + 128, my + 56, 'N Canada'],
    [mx + 506, my + 56, 'Siberia'],
    [mx + 508, my + 78, 'Mongolia'],
    [mx + 464, my + 98, 'Himalayas'],
    [mx + 342, my + 132, 'Sahara'],
    [mx + 220, my + 174, 'Amazon'],
    [mx + 564, my + 224, 'Outback'],
    [mx + 330, my + mh - 6, 'Antarctica (0 permanent)'],
  ].forEach(([lx, ly, txt]) => {
    const bgW = textWidth(txt, 15, FB, 700) + 12;
    E('rect', { x: lx - bgW / 2, y: ly - 14, width: bgW, height: 18, rx: 5, fill: 'rgba(10,28,44,0.86)' }, sparseG);
    T(sparseG, lx, ly, txt, { size: 15, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  });

  // Legend rows at bottom of mapG
  const leg1 = T(mapG, -322, 154, 'Dense (1–4): **1** East Asia · **2** South Asia · **3** Europe · **4** NE USA', { size: 19, weight: 700, fill: '#FECACA', boldFill: '#FFE45C', font: FB });
  const leg2 = T(mapG, -322, 184, 'Clusters (5–8): **5** Nile · **6** West Africa · **7** Java · **8** SE Brazil', { size: 19, weight: 700, fill: '#FED7AA', boldFill: '#FFE45C', font: FB });
  const leg3 = T(mapG, -322, 214, 'Sparse (blue): deserts, cold lands, high mountains, rainforest, Antarctica', { size: 19, weight: 700, fill: '#7DD3FC', font: FB });

  /* ---------- 2024 World Population Shares Bar Chart ('table') ---------- */
  const barG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -190, 'WORLD POPULATION SHARES (APPROX., 2024)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const shares = [
    ['Asia', 59, '#EF4444'],
    ['Africa', 18, '#F59E0B'],
    ['Europe', 9, '#38BDF8'],
    ['Latin America & Carib.', 8, '#22C55E'],
    ['Northern America', 5, '#A78BFA'],
    ['Oceania', 1, '#94A3B8'],
  ];
  const barRects = shares.map(([lbl, pct, col], i) => {
    const yy = -134 + i * 48;
    T(barG, -108, yy + 8, lbl, { size: 20, weight: 700, anchor: 'end', fill: '#F1F5F9', font: FB });
    E('rect', { x: -94, y: yy - 14, width: 354, height: 28, rx: 8, fill: '#12314A' }, barG);
    const fillR = E('rect', { x: -94, y: yy - 14, width: 0, height: 28, rx: 8, fill: col }, barG);
    const valT = T(barG, 274, yy + 8, pct + '%', { size: 22, weight: 800, fill: col });
    return { fillR, valT, maxW: Math.max(10, pct * 5.8) };
  });
  const sumStrip = G(barG); tr(sumStrip, 0, 178);
  E('rect', { x: -320, y: -34, width: 640, height: 68, rx: 14, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, sumStrip);
  T(sumStrip, 0, -4, 'Africa (18%) + Europe (9%) = **27%**', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sumStrip, 0, 24, 'Outside Asia = 100% − 59% = **41%**', { size: 22, weight: 700, anchor: 'middle', fill: '#CCFBF1', boldFill: '#56D69B' });

  /* ---------- Pattern 1: Asia Dominates ('asia') ---------- */
  const asiaG = G(d.fg);
  E('rect', { x: -340, y: -200, width: 680, height: 400, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, asiaG);
  T(asiaG, 0, -150, 'PATTERN 1: ASIA DOMINATES (59% OF 8.1B)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const cInd = geoStat(asiaG, '~1.44B', 'India · passed China (2023)', { w: 290, size: 46, stroke: GEO.amber }); tr(cInd, -162, -26);
  const cChi = geoStat(asiaG, '~1.41B', 'China · 2nd most populous', { w: 290, size: 46, stroke: GEO.coral }); tr(cChi, 162, -26);
  E('rect', { x: -306, y: 88, width: 612, height: 80, rx: 16, fill: 'rgba(239,68,68,0.18)', stroke: GEO.coral, 'stroke-width': 3 }, asiaG);
  T(asiaG, 0, 122, 'India + China together hold **over 1/3 of humanity**!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(asiaG, 0, 152, '1.44B + 1.41B = 2.85B out of ~8.1 billion (2024)', { size: 20, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  /* ---------- Pattern 2: Northern Hemisphere ~90% ('north') ---------- */
  const hemiG = G(d.fg);
  E('rect', { x: -335, y: -205, width: 670, height: 410, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, hemiG);
  T(hemiG, 0, -156, 'PATTERN 2: NORTH BEATS SOUTH', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Split globe on left
  const gl = G(hemiG); tr(gl, -145, 22);
  E('path', { d: 'M-125,0 A125,125 0 0,1 125,0 Z', fill: '#EF4444', opacity: 0.85, stroke: '#FFFFFF', 'stroke-width': 3 }, gl);
  E('path', { d: 'M-125,0 A125,125 0 0,0 125,0 Z', fill: '#0284C7', opacity: 0.55, stroke: '#FFFFFF', 'stroke-width': 3 }, gl);
  E('line', { x1: -140, y1: 0, x2: 140, y2: 0, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, gl);
  T(gl, 0, -42, '~90%', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gl, 0, 62, '~10%', { size: 32, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(gl, 0, -138, 'NORTH', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gl, 0, 152, 'SOUTH', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Explanation on right
  T(hemiG, 15, -52, '**Northern Hemisphere**', { size: 27, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(hemiG, 15, -12, 'holds roughly **90%**', { size: 26, weight: 700, fill: '#E2E8F0', boldFill: '#FCA5A5' });
  T(hemiG, 15, 24, 'of the world’s people!', { size: 26, weight: 700, fill: '#E2E8F0' });
  T(hemiG, 15, 76, 'Why? Most of Earth’s', { size: 22, weight: 700, fill: '#BAE6FD', font: FB });
  T(hemiG, 15, 108, 'land sits north of the', { size: 22, weight: 700, fill: '#BAE6FD', font: FB });
  T(hemiG, 15, 140, 'Equator (0°)!', { size: 22, weight: 700, fill: '#FFE45C', font: FB });

  /* ---------- Pattern 3: Coasts & Rivers ('coast') ---------- */
  const coastCard = geoCard(d.fg, '**PATTERN 3: PEOPLE HUG COASTS & RIVERS**\n• Roughly **40%** of people live within **100 km** of the sea.\n• Huge dense clusters follow great rivers: the **Nile**, **Ganges**, and **Yangtze**.', { w: 680, size: 28, tab: 'COASTS & RIVERS', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- CLOCC & Describe Exam Skill ('clocc') ---------- */
  const cloccCard = geoCard(d.fg, '**DESCRIBE = SAY WHERE (NO REASONS YET!)**\nUse **CLOCC**: **C**ontinents · **L**atitude · **O**ceans · **C**ountries · **C**ompass\n✗ Weak: “Lots of people in some places.”\n✓ Strong: Name **East/South Asia**, sparse **Sahara**, + anomaly (**Nile**)!', { w: 690, size: 26, tab: 'EXAM SKILL: CLOCC', tabCol: '#D97706', stroke: GEO.gold, boldFill: '#56D69B' });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('dense') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('sparse') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'shock', rain: 0.6 } } })
    .shot(at('table') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('asia') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('north') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('coast') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('clocc') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } });

  d.pop(defCard, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(barG, at('table') + 0.06, end('table') + 0.2, 775, 385);
  d.pop(asiaG, at('asia') + 0.06, end('asia') + 0.2, 775, 380);
  d.pop(hemiG, at('north') + 0.06, end('north') + 0.2, 775, 380);
  d.pop(coastCard, at('coast') + 0.06, end('coast') + 0.2, 775, 360);
  d.pop(cloccCard, at('clocc') + 0.06, end('clocc') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    // World map visible across dense..sparse
    const mVis = win(t, at('dense') - 0.05, end('sparse') + 0.2, 0.22);
    op(mapG, mVis);
    if (mVis > 0) {
      tr(mapG, 775, 385);
      majorDense.forEach((g, i) => op(g, P(t, mid('dense', 0.14 + i * 0.18), 0.3, pop)));
      minorDense.forEach((g, i) => op(g, P(t, mid('small', 0.12 + i * 0.20), 0.3, pop)));
      op(sparseG, P(t, at('sparse') + 0.15, 0.45, linear));
      op(leg1, P(t, at('dense') + 0.1, 0.3, linear));
      op(leg2, P(t, at('small') + 0.1, 0.3, linear));
      op(leg3, P(t, at('sparse') + 0.1, 0.3, linear));
    }
    // Bar chart animation ('table')
    barRects.forEach(({ fillR, valT, maxW }, i) => {
      const p = P(t, mid('table', 0.08 + i * 0.08), 0.45, easeOut);
      attr(fillR, 'width', maxW * p);
      op(valT, clamp(p * 2));
    });
    op(sumStrip, P(t, mid('table', 0.58), 0.35, pop));
  };
});
