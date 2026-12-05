/* Scene 2: Where coral reefs grow.
   Wear Clean Swim Suits 6-condition checklist, 3-site survey table (Sites A, B, C),
   custom animated 30°N-30°S World Reef Distribution Map (Coral Triangle, GBR, Caribbean, Red Sea, Singapore,
   cold Humboldt & Benguela currents, Amazon/Ganges river gaps, warm Gulf Stream -> Bermuda 32°N anomaly),
   and Singapore's >250 hard coral species spotlight. */
scene('where', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* ---------- 6 Growth Conditions: WEAR CLEAN SWIM SUITS ('cond1'..'cond2') ---------- */
  const condG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, condG);
  T(condG, 0, -200, 'CORAL CONDITIONS: “WEAR CLEAN SWIM SUITS”', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const condData = [
    ['W', '**Warm water** — 18–29 °C (best **23–29 °C**)', GEO.coral],
    ['C', '**Clear water** — little **sediment** (mud blocks light)', GEO.sky],
    ['S', '**Shallow & sunlit** — top **25 m** (algae photosynthesise)', GEO.gold],
    ['S', '**Salty water** — normal sea (**32–42 parts per thousand**)', GEO.teal],
    ['+', '**Clean (low nutrients)** — stops seaweed smothering coral', GEO.emerald],
    ['+', '**Hard surface** — rock or old reef for polyps to attach', GEO.violet],
  ];
  const condRows = condData.map(([ltr, txt, col], i) => {
    const r = G(condG); tr(r, 0, -148 + i * 68);
    E('rect', { x: -328, y: -27, width: 656, height: 56, rx: 13, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -298, cy: 1, r: 18, fill: col }, r);
    T(r, -298, 9, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -268, 8, txt, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* ---------- 3-Site Survey Table ('sites') ---------- */
  const sitesG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, sitesG);
  T(sitesG, 0, -178, 'SURVEY CHECKLIST: WHICH SITE SUITS CORAL?', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // column headers
  const cols = [[-320, 'SITE'], [-225, 'TEMP (°C)'], [-76, 'WATER'], [86, 'DEPTH'], [172, 'VERDICT']];
  E('rect', { x: -332, y: -152, width: 664, height: 42, rx: 8, fill: '#123650' }, sitesG);
  cols.forEach(([cx, lbl]) => T(sitesG, cx, -124, lbl, { size: 19, weight: 800, fill: '#7DD3FC', font: FB }));

  const siteData = [
    ['Site A', '24–29 °C', 'Clear', '10 m', '✓ IDEAL!', '#0F332B', GEO.emerald, '#56D69B', 'Every condition met (18–29 °C, clear, sunlit)'],
    ['Site B', '14–22 °C', 'Clear', '8 m', '✗ TOO COLD', '#3B151B', GEO.coral, '#FF808B', '14 °C winter is below the 18 °C minimum'],
    ['Site C', '26–29 °C', 'Muddy river', '5 m', '✗ MUD/FRESH', '#3B151B', GEO.amber, '#FBBF24', 'Mud blocks light + fresh water lowers salinity'],
  ];
  const siteRows = siteData.map(([nm, tmp, wat, dep, verd, bg, st, vc, why], i) => {
    const r = G(sitesG); tr(r, 0, -68 + i * 102);
    E('rect', { x: -332, y: -38, width: 664, height: 88, rx: 14, fill: bg, stroke: st, 'stroke-width': 3 }, r);
    T(r, -320, -4, nm, { size: 23, weight: 800, fill: '#FFE45C' });
    T(r, -225, -4, tmp, { size: 22, weight: 700, fill: '#FFFFFF', font: FB });
    T(r, -76, -4, wat, { size: 21, weight: 700, fill: '#FFFFFF', font: FB });
    T(r, 86, -4, dep, { size: 22, weight: 700, fill: '#FFFFFF', font: FB });
    T(r, 172, -4, verd, { size: 20, weight: 800, fill: vc });
    T(r, -320, 30, why, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* ---------- SHOWPIECE: World Reef Map 30°N–30°S ('clocc'..'triangle') ---------- */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -204, 'GLOBAL REEF DISTRIBUTION (CLOCC · 30°N–30°S)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });

  // map box: x -330..+330 (660w), y -182..+158 (340h); Equator at y = -12
  const mx = -330, my = -182, mw = 660, mh = 340, eqY = -12;
  E('rect', { x: mx, y: my, width: mw, height: mh, rx: 12, fill: '#0C3452', stroke: '#38BDF8', 'stroke-width': 2 }, mapG);
  // 30°N..30°S warm belt highlight (1 deg ~ 2.4 px => 30 deg = 72 px)
  const belt = E('rect', { x: mx, y: eqY - 74, width: mw, height: 148, fill: '#0EA5E9', opacity: 0.25 }, mapG);
  // latitude lines
  E('line', { x1: mx, y1: eqY - 74, x2: mx + mw, y2: eqY - 74, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '7 4' }, mapG);
  E('line', { x1: mx, y1: eqY, x2: mx + mw, y2: eqY, stroke: '#FFFFFF', 'stroke-width': 1.5, opacity: 0.8 }, mapG);
  E('line', { x1: mx, y1: eqY + 74, x2: mx + mw, y2: eqY + 74, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '7 4' }, mapG);
  T(mapG, mx + 8, eqY - 78, '30°N', { size: 16, weight: 800, fill: '#FFE45C', font: FB });
  T(mapG, mx + 8, eqY - 5, 'Equator 0°', { size: 15, weight: 700, fill: '#E0F2FE', font: FB });
  T(mapG, mx + 8, eqY + 68, '30°S', { size: 16, weight: 800, fill: '#FFE45C', font: FB });

  // simplified continents (clean vector silhouettes matching 660x340 map)
  const land = (dStr) => E('path', { d: dStr, fill: '#4ADE80', opacity: 0.62, stroke: '#15803D', 'stroke-width': 1.5 }, mapG);
  // North America
  land('M-300,-168 L-160,-168 L-145,-120 L-188,-68 L-214,-54 L-232,-78 L-275,-118 Z');
  // South America
  land('M-212,-48 L-166,-42 L-136,-6 L-152,66 L-176,128 L-194,122 L-204,54 L-220,-8 Z');
  // Europe & Asia
  land('M-40,-168 L280,-168 L272,-90 L215,-64 L168,-44 L142,-58 L112,-34 L82,-64 L36,-76 L10,-94 L-36,-98 Z');
  // Africa
  land('M-42,-92 L24,-88 L56,-46 L46,16 L18,86 L-6,84 L-24,22 L-48,-28 Z');
  // Australia
  land('M186,28 L256,22 L272,72 L242,96 L192,82 Z');
  // SE Asia islands
  land('M152,-18 L182,-12 L198,2 L176,8 L152,-6 Z');
  land('M205,-4 L244,4 L250,14 L212,10 Z');

  // Red coral reef clusters inside 30N-30S
  const reefPts = [
    [-196, -54], [-182, -52], [-168, -42], [-174, -34], [-194, -36], // Caribbean
    [34, -56], [42, -44], [52, -32], // Red Sea
    [52, 8], [62, 22], [108, -16], [116, 4], // Indian Ocean / Maldives
    [164, -14], [176, -8], [188, -22], [198, -8], [214, 2], [234, 8], [252, 6], // Coral Triangle + Singapore
    [256, 30], [264, 42], [270, 56], // Great Barrier Reef
    [296, 18], [312, 28], [-290, -18], // Pacific
  ];
  const reefDots = reefPts.map(([rx, ry]) => E('circle', { cx: rx, cy: ry, r: 4.5, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 1 }, mapG));

  // Ocean labels
  T(mapG, -158, -46, 'Caribbean', { size: 15, weight: 700, fill: '#BAE6FD', font: FB });
  T(mapG, 98, 44, 'Indian Ocean', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(mapG, 294, -46, 'W. Pacific', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(mapG, 274, 78, 'GBR', { size: 16, weight: 800, fill: '#FFE45C', font: FB });

  // Cold ocean currents & river gaps ('gaps')
  const gapsG = G(mapG);
  const coldH = arrow(gapsG, -214, 96, -226, 2, { color: '#38BDF8', width: 5, head: 14, bend: -14 });
  T(gapsG, -242, 76, 'Humboldt', { size: 15, weight: 800, anchor: 'end', fill: '#7DD3FC', font: FB });
  T(gapsG, -242, 95, '(cold)', { size: 14, weight: 700, anchor: 'end', fill: '#BAE6FD', font: FB });
  const coldB = arrow(gapsG, -22, 92, -34, 22, { color: '#38BDF8', width: 5, head: 14, bend: -12 });
  T(gapsG, -46, 76, 'Benguela', { size: 15, weight: 800, anchor: 'end', fill: '#7DD3FC', font: FB });
  T(gapsG, -46, 95, '(cold)', { size: 14, weight: 700, anchor: 'end', fill: '#BAE6FD', font: FB });
  // muddy river mouth plumes
  E('circle', { cx: -146, cy: -8, r: 11, fill: '#B45309', opacity: 0.85, stroke: '#FDE68A', 'stroke-width': 2 }, gapsG);
  T(gapsG, -128, 6, 'Amazon', { size: 15, weight: 800, fill: '#FDE68A', font: FB });
  E('circle', { cx: 122, cy: -52, r: 10, fill: '#B45309', opacity: 0.85, stroke: '#FDE68A', 'stroke-width': 2 }, gapsG);
  T(gapsG, 122, -68, 'Ganges', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Bermuda anomaly + warm Gulf Stream ('bermuda')
  const bermG = G(mapG);
  const gulfArr = arrow(bermG, -184, -64, -142, -96, { color: '#EF4444', width: 5, head: 14, bend: -14 });
  E('circle', { cx: -152, cy: -90, r: 16, fill: 'rgba(250,204,21,0.28)', stroke: '#FFE45C', 'stroke-width': 3 }, bermG);
  E('circle', { cx: -152, cy: -90, r: 5, fill: '#FB7185', stroke: '#FFFFFF', 'stroke-width': 1.5 }, bermG);
  T(bermG, -130, -96, 'Bermuda (32°N)', { size: 18, weight: 800, fill: '#FFE45C', font: FB });
  T(bermG, -130, -76, 'Warm Gulf Stream > 18 °C!', { size: 16, weight: 700, fill: '#FCA5A5', font: FB });

  // Coral Triangle highlight ('triangle')
  const triG = G(mapG);
  E('polygon', { points: '176,-34 268,20 156,14', fill: 'rgba(244,63,94,0.34)', stroke: '#FB7185', 'stroke-width': 3.5, 'stroke-dasharray': '6 3' }, triG);
  const triChip = chip(triG, 'CORAL TRIANGLE · ~600 species (~3/4 of all!)', { size: 18, fill: '#881337', color: '#FFE45C', stroke: '#FB7185', sw: 2.5 });
  tr(triChip, 108, -118);
  E('line', { x1: 168, y1: -98, x2: 188, y2: -34, stroke: '#FB7185', 'stroke-width': 2.5 }, triG);

  // bottom caption strip inside mapG (changes per beat)
  const mapFootClocc = T(mapG, 0, 206, 'Most reefs: 30°N–30°S · Indian Ocean, Western Pacific & Caribbean', { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const mapFootGaps = T(mapG, 0, 206, 'Gaps: Cold Humboldt & Benguela currents + muddy Amazon & Ganges', { size: 20, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const mapFootBerm = T(mapG, 0, 206, 'Anomaly: Bermuda at 32°N — water temperature beats latitude!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const mapFootTri = T(mapG, 0, 206, 'Indonesia, Malaysia, Philippines, PNG, Timor-Leste, Solomon Islands', { size: 19, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  /* ---------- Singapore Reefs Spotlight ('sg') ---------- */
  const sgCard = geoCard(d.fg, '**Singapore (1°N · edge of Coral Triangle):**\nLand reclamation buried roughly **60%** of original reef — yet **more than 250 hard coral species** still thrive on fringing reefs around **Pulau Hantu**, **Kusu Island**, and the **Sisters’ Islands**!', { w: 675, size: 28, tab: 'SINGAPORE REEFS', tabCol: '#DC2626', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cond2') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('sites') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('clocc') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('gaps') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'shock', rain: 0.8 } } })
    .shot(at('bermuda') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('triangle') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('sg') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } });

  d.pop(sitesG, at('sites') + 0.06, end('sites') + 0.2, 775, 380);
  d.pop(sgCard, at('sg') + 0.06, end('sg') + 0.25, 775, 355);

  return t => {
    d.upd(t);
    // Conditions panel ('cond1'..'cond2')
    const cVis = win(t, at('cond1') - 0.05, end('cond2') + 0.2, 0.22);
    op(condG, cVis);
    if (cVis > 0) {
      tr(condG, 775, 385, 0.97);
      for (let i = 0; i < 4; i++) op(condRows[i], P(t, mid('cond1', 0.14 + i * 0.20), 0.3, pop));
      op(condRows[4], P(t, mid('cond2', 0.12), 0.3, pop));
      op(condRows[5], P(t, mid('cond2', 0.56), 0.3, pop));
    }
    // 3-site survey table rows
    siteRows.forEach((r, i) => op(r, P(t, mid('sites', 0.10 + i * 0.29), 0.3, pop)));

    // World map ('clocc'..'triangle')
    const mVis = win(t, at('clocc') - 0.05, end('triangle') + 0.2, 0.22);
    op(mapG, mVis);
    if (mVis > 0) {
      tr(mapG, 775, 385, 0.97);
      const inClocc = t < at('gaps') - 0.05;
      const inGaps = t >= at('gaps') - 0.05 && t < at('bermuda') - 0.05;
      const inBerm = t >= at('bermuda') - 0.05 && t < at('triangle') - 0.05;
      const inTri = t >= at('triangle') - 0.05;
      op(belt, inClocc ? 0.34 : 0.20);
      reefDots.forEach((dot, i) => op(dot, P(t, mid('clocc', 0.10 + (i % 6) * 0.12), 0.3, pop)));
      op(gapsG, inGaps ? P(t, at('gaps') + 0.1, 0.35, linear) : 0);
      coldH.set(inGaps ? P(t, mid('gaps', 0.15), 0.5, easeOut) : 0);
      coldB.set(inGaps ? P(t, mid('gaps', 0.35), 0.5, easeOut) : 0);
      op(bermG, inBerm ? P(t, at('bermuda') + 0.08, 0.35, linear) : 0);
      gulfArr.set(inBerm ? P(t, mid('bermuda', 0.25), 0.55, easeOut) : 0);
      op(triG, inTri ? P(t, at('triangle') + 0.08, 0.35, pop) : 0);

      op(mapFootClocc, inClocc ? 1 : 0);
      op(mapFootGaps, inGaps ? 1 : 0);
      op(mapFootBerm, inBerm ? 1 : 0);
      op(mapFootTri, inTri ? 1 : 0);
    }
  };
});
