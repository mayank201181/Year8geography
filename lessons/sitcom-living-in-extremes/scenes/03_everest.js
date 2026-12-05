/* Scene 3: Extreme tourism on Everest.
   4 pull reasons, SHOWPIECE 1 animated Everest Altitude Route Profile (Kathmandu -> Lukla -> Namche -> Base Camp -> 8,849 m),
   Trekkers vs Climbers (numbers x behaviour), SHOWPIECE 2 SEE Opportunities vs Challenges Balance Board
   (Social, Economic, Environmental + vs -), Carrying Capacity May 2019 queue, 8 kg Rubbish Rule (420 x 8 = 3,360 kg = 3.36 t)
   & 2024 poo bags, and balanced judgement card. */
scene('everest', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('monsoon'); d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('compass');

  /* ---------- 1. Why Visit Extremes? ('why') ---------- */
  const whyG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -176, 'WHY VISIT EXTREME ENVIRONMENTS?', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const pullCards = [
    ['CHALLENGE', 'Climbing **Everest** (8,849 m)', '#EF4444', -160, -76],
    ['WILDERNESS', 'Sahara dunes: **Erg Chebbi**, Morocco', '#F59E0B', 160, -76],
    ['WILDLIFE', '**Polar bears** in **Svalbard**', '#38BDF8', -160, 62],
    ['WONDERS', '**Northern lights** in **Tromsø** & Lapland', '#22C55E', 160, 62],
  ].map(([ttl, txt, col, cx, cy]) => {
    const b = G(whyG); tr(b, cx, cy);
    E('rect', { x: -148, y: -52, width: 296, height: 104, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, b);
    T(b, -130, -16, ttl, { size: 20, weight: 800, fill: col });
    T(b, -130, 18, txt, { size: 19, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
    return b;
  });
  const easyChip = chip(whyG, 'Easier today: cheaper flights · guided trips · better kit', { size: 21, fill: '#0F332B', stroke: GEO.teal, sw: 2.5, color: '#99F6E4' });
  tr(easyChip, 0, 168);

  /* ---------- 2. SHOWPIECE 1: Everest Altitude Route Profile ('route') ---------- */
  const routeG = G(d.fg);
  E('rect', { x: -350, y: -242, width: 700, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, routeG);
  T(routeG, 0, -198, 'EVEREST ROUTE · SAGARMATHA NATIONAL PARK (UNESCO 1979)', { size: 20, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Axes: x from -248 to +298, y from +138 (0 m) to -142 (9,000 m) => 280 px = 9,000 m
  const axX = -248, axY0 = 138, axH = 280;
  const altY = m => axY0 - (m / 9000) * axH;
  [0, 3000, 6000, 9000].forEach(m => {
    const y = altY(m);
    E('line', { x1: axX, y1: y, x2: 300, y2: y, stroke: '#1E4A66', 'stroke-width': 1.5 }, routeG);
    T(routeG, axX - 10, y + 6, m.toLocaleString(), { size: 17, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  E('line', { x1: axX, y1: altY(9000), x2: axX, y2: axY0, stroke: '#7DD3FC', 'stroke-width': 2.5 }, routeG);
  E('line', { x1: axX, y1: axY0, x2: 300, y2: axY0, stroke: '#7DD3FC', 'stroke-width': 2.5 }, routeG);
  const yLbl = T(routeG, -322, 0, 'Altitude (m)', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  yLbl.setAttribute('transform', 'rotate(-90 -322 0)');

  // Stops: Kathmandu 1400, Lukla 2850, Namche 3440, Base Camp 5360, Summit 8849
  const pts = [
    [-205, altY(1400), 'Kathmandu', '~1,400 m', 12, -32],
    [-95,  altY(2850), 'Lukla', '~2,850 m', -8, -32],
    [15,   altY(3440), 'Namche Bazaar', '~3,440 m', -14, -34],
    [135,  altY(5360), 'Base Camp', '~5,360 m', -26, -32],
    [255,  altY(8849), 'Summit', '8,849 m', -28, -22],
  ];
  // Shaded trekking zone cleanly below the line
  E('rect', { x: -45, y: axY0 - 66, width: 224, height: 58, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2 }, routeG);
  T(routeG, 67, axY0 - 40, 'TREKKING ZONE', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(routeG, 67, axY0 - 18, 'Tens of thousands / yr', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const flyLine = E('line', { x1: pts[0][0], y1: pts[0][1], x2: pts[1][0], y2: pts[1][1], stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, routeG);
  const trekLine = E('polyline', { points: `${pts[1][0]},${pts[1][1]} ${pts[2][0]},${pts[2][1]} ${pts[3][0]},${pts[3][1]}`, fill: 'none', stroke: '#56D69B', 'stroke-width': 5 }, routeG);
  const climbLine = E('line', { x1: pts[3][0], y1: pts[3][1], x2: pts[4][0], y2: pts[4][1], stroke: '#EF4444', 'stroke-width': 4.5, 'stroke-dasharray': '4 5' }, routeG);
  T(routeG, 248, -14, 'Climbers\nonly!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 22 });

  const stopDots = pts.map(([px, py, nm, alt, dx, dy]) => {
    const sg = G(routeG); tr(sg, px, py);
    E('circle', { r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, sg);
    T(sg, dx, dy, nm, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, dx, dy + 18, alt, { size: 15, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
    return sg;
  });
  T(routeG, 0, 196, '2020 survey: 8,849 m · Most visitors trek to Base Camp, NOT the summit!', { size: 18, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* ---------- 3. Numbers x Behaviour ('numbers') ---------- */
  const numComp = geoCompare(d.fg,
    { title: 'TREKKERS (Base Camp)', body: '**Tens of thousands** / yr\nFund most **teahouses**, lodges & porters\nDrive most **trail wear** & fuel demand!', col: GEO.emerald },
    { title: 'CLIMBERS (Summit)', body: 'Record **~480** foreign permits (spring 2023)\nFee: US$11,000 → **US$15,000** (Sep 2025)\nLitter & waste at high camps', col: GEO.amber },
    { w: 690 }
  );

  /* ---------- 4. SHOWPIECE 2: SEE Opportunities vs Challenges Balance Board ('see_se' & 'see_env') ---------- */
  const seeG = G(d.fg);
  E('rect', { x: -355, y: -248, width: 710, height: 496, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.gold, 'stroke-width': 4 }, seeG);
  T(seeG, 0, -206, 'EVEREST IMPACTS — SEE BALANCE BOARD', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Column headers
  E('rect', { x: -232, y: -182, width: 274, height: 36, rx: 10, fill: '#0F332B', stroke: '#22C55E', 'stroke-width': 2 }, seeG);
  T(seeG, -95, -157, '✓ POSITIVE (OPPORTUNITIES)', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('rect', { x: 56, y: -182, width: 278, height: 36, rx: 10, fill: '#3B1117', stroke: '#EF4444', 'stroke-width': 2 }, seeG);
  T(seeG, 195, -157, '✗ NEGATIVE (CHALLENGES)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const seeRows = [
    ['S', 'SOCIAL', '#38BDF8',
      'Sherpa guide & porter jobs;\nschools & clinics (Hillary’s\nHimalayan Trust)',
      'Deadly risk: **16 Nepali guides**\ndied in 2014 Khumbu Icefall\navalanche; culture changes', -74],
    ['E', 'ECON.', '#F59E0B',
      'Permit fees, lodges & teahouses\nbring money to a poor\nmountain region',
      '**Leakage** to outside firms;\nincome collapses (2015\nearthquake & COVID-19)', 56],
    ['E', 'ENVIR.', '#22C55E',
      'Park fees help pay for\nconservation and mountain\nclean-up campaigns',
      'Litter, human waste, eroded\ntrails, fuel demand — cold\nslows bacteria so waste stays!', 186],
  ].map(([ltr, lbl, col, pos, neg, cy]) => {
    const r = G(seeG); tr(r, 0, cy);
    // left badge
    E('rect', { x: -338, y: -56, width: 96, height: 112, rx: 14, fill: 'rgba(20,52,74,0.95)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -290, -2, ltr, { size: 38, weight: 800, anchor: 'middle', fill: col });
    T(r, -290, 32, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    // pos box
    E('rect', { x: -232, y: -56, width: 274, height: 112, rx: 14, fill: 'rgba(15,51,43,0.72)', stroke: '#22C55E', 'stroke-width': 2.5 }, r);
    T(r, -220, -24, pos, { size: 16.5, weight: 700, fill: '#ECFDF5', boldFill: '#FFE45C', font: FB, lh: 24 });
    // neg box
    E('rect', { x: 56, y: -56, width: 278, height: 112, rx: 14, fill: 'rgba(59,17,23,0.72)', stroke: '#EF4444', 'stroke-width': 2.5 }, r);
    T(r, 68, -24, neg, { size: 16.5, weight: 700, fill: '#FEF2F2', boldFill: '#FFE45C', font: FB, lh: 24 });
    return r;
  });

  /* ---------- 5. Carrying Capacity ('cap') ---------- */
  const capG = G(d.fg);
  E('rect', { x: -340, y: -225, width: 680, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, capG);
  T(capG, 0, -176, 'CARRYING CAPACITY — MAY 2019 SUMMIT QUEUE', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Mountain ridge + queue of dots
  E('polygon', { points: '-300,115 -40,-75 180,-115 300,115', fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, capG);
  E('polygon', { points: '180,-115 110,-62 180,-78 228,-46', fill: '#F8FAFC' }, capG);
  const queueDots = [];
  for (let i = 0; i < 12; i++) {
    const f = i / 11;
    const qx = lerp(-180, 168, f), qy = lerp(32, -112, f) - 8;
    queueDots.push(E('circle', { cx: qx, cy: qy, r: 7.5, fill: i % 2 ? '#EF4444' : '#FACC15', stroke: '#0F172A', 'stroke-width': 2 }, capG));
  }
  const capStamp = geoStamp(capG, 'EXCEEDED!', '#EF4444');
  tr(capStamp, -145, -75, 0.72);
  T(capG, 0, 152, 'Max visitors a place can take before environment is damaged', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(capG, 0, 182, 'or the visitor experience is spoiled!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* ---------- 6. 8 kg Rubbish Rule & Poo Bags ('rules') ---------- */
  const rulesG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, rulesG);
  T(rulesG, 0, -182, 'MANAGING EVEREST WASTE', { size: 25, weight: 800, anchor: 'middle', fill: GEO.emerald });
  const r1 = G(rulesG); tr(r1, 0, -104);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, r1);
  T(r1, 0, -8, 'Since **2014**: **US$4,000** deposit — bring down **≥ 8 kg** each!', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(r1, 0, 28, 'Skills maths: **420 climbers × 8 kg = 3,360 kg = 3.36 tonnes**', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B' });

  const r2 = G(rulesG); tr(r2, 0, 16);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: '#F59E0B', 'stroke-width': 2.5 }, r2);
  T(r2, 0, 8, '**2019** clean-up campaign removed about **11 tonnes** of rubbish!', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  const r3 = G(rulesG); tr(r3, 0, 136);
  E('rect', { x: -315, y: -44, width: 630, height: 88, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: '#22C55E', 'stroke-width': 2.5 }, r3);
  T(r3, 0, 8, 'Since **2024**: climbers must carry human waste down in **poo bags**!', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#86EFAC' });

  /* ---------- 7. Balanced Judgement ('weigh') ---------- */
  const weighCard = geoCard(d.fg, '**NOT SIMPLY “GOOD” OR “BAD”!**\nOne visitor can pay a porter’s wages **AND** leave a footprint.\nFull-mark answers always **weigh both sides**!', { w: 660, size: 29, tab: 'EXAM SKILL', tabCol: '#0284C7', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.92, mood: 'happy', rain: 0.3 } } })
    .shot(at('route') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('numbers') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('seese') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('seeenv') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.92, mood: 'shock', rain: 0.8 } } })
    .shot(at('cap') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'shock', spin: true } } })
    .shot(at('rules') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('weigh') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy', hand: 0.7 } } });

  d.pop(whyG, at('why') + 0.05, end('why') + 0.2, 775, 385);
  d.pop(routeG, at('route') + 0.05, end('route') + 0.2, 775, 385);
  d.pop(numComp, at('numbers') + 0.05, end('numbers') + 0.2, 775, 365);
  d.pop(seeG, at('seese') + 0.05, end('seeenv') + 0.2, 775, 385);
  d.pop(capG, at('cap') + 0.05, end('cap') + 0.2, 785, 380);
  d.pop(rulesG, at('rules') + 0.05, end('rules') + 0.2, 775, 385);
  d.pop(weighCard, at('weigh') + 0.05, end('weigh') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    pullCards.forEach((b, i) => op(b, P(t, mid('why', 0.06 + i * 0.14), 0.3, pop)));
    op(easyChip, P(t, mid('why', 0.62), 0.35, pop));

    // Route dots reveal
    stopDots.forEach((sg, i) => op(sg, P(t, mid('route', 0.06 + i * 0.12), 0.3, pop)));
    op(flyLine, P(t, mid('route', 0.16), 0.3, linear));
    op(trekLine, P(t, mid('route', 0.36), 0.4, linear));
    op(climbLine, P(t, mid('route', 0.60), 0.35, linear));

    // SEE rows reveal: Social & Economic in seese, Environmental in seeenv
    op(seeRows[0], P(t, mid('seese', 0.05), 0.35, pop));
    op(seeRows[1], P(t, mid('seese', 0.42), 0.35, pop));
    op(seeRows[2], t >= at('seeenv') - 0.05 ? P(t, at('seeenv') + 0.05, 0.35, pop) : 0.18);

    // Queue dots + stamp
    queueDots.forEach((q, i) => op(q, P(t, mid('cap', 0.08 + i * 0.04), 0.25, pop)));
    capStamp.set(P(t, mid('cap', 0.52), 0.45, linear));

    // Rules rows
    op(r1, P(t, mid('rules', 0.04), 0.35, pop));
    op(r2, P(t, mid('rules', 0.38), 0.35, pop));
    op(r3, P(t, mid('rules', 0.58), 0.35, pop));
  };
});
