/* Scene 3: Why reefs matter.
   <1% sea floor -> ~25% marine species split stat, custom animated Coral Reef Food Web SVG,
   Parrotfish seaweed & white-sand comparison, FACTS 5-row mnemonic (~half a billion people),
   Showpiece animated 97% Wave-Breaker Cross-Section (400 units -> 12 units), GBR 64,000 jobs & cone-snail venom,
   and Singapore's Sisters' Islands Marine Park (2014). */
scene('value', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('monsoon');

  /* ---------- Biodiversity Split Stat ('bio') ---------- */
  const bioG = G(d.fg);
  E('rect', { x: -350, y: -220, width: 700, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, bioG);
  T(bioG, 0, -170, '“RAINFORESTS OF THE SEA”', { size: 27, weight: 800, anchor: 'middle', fill: GEO.gold });
  // left stat box
  const bL = G(bioG); tr(bL, -165, -24);
  E('rect', { x: -145, y: -96, width: 290, height: 192, rx: 18, fill: '#0E2D45', stroke: GEO.sky, 'stroke-width': 3.5 }, bL);
  T(bL, 0, -8, '< 1%', { size: 70, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bL, 0, 46, 'of the ocean floor', { size: 23, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  // right stat box
  const bR = G(bioG); tr(bR, 165, -24);
  E('rect', { x: -145, y: -96, width: 290, height: 192, rx: 18, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3.5 }, bR);
  T(bR, 0, -8, '~25%', { size: 70, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bR, 0, 46, 'of all marine species!', { size: 23, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  const bioArr = arrow(bioG, -14, -24, 14, -24, { color: '#FFE45C', width: 5, head: 14 });
  T(bioG, 0, 140, 'Branches, holes & caves form a bustling underwater city!', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- Custom Animated Coral Reef Food Web ('web') ---------- */
  const webG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, webG);
  T(webG, 0, -200, 'CORAL REEF FOOD WEB (ENERGY FLOW)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  const box = (parent, x, y, w, h, fill, stroke, lines) => {
    const g = G(parent); tr(g, x, y);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill, stroke, 'stroke-width': 2.5 }, g);
    lines.forEach((ln, k) => T(g, 0, (lines.length === 1 ? 7 : -4 + k * 21), ln, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  };

  // Tier 1: Producers (green, bottom y = +128)
  const tier1 = G(webG);
  box(tier1, -220, 128, 178, 52, '#14532D', '#4ADE80', ['Phytoplankton']);
  box(tier1, 0, 128, 210, 52, '#14532D', '#4ADE80', ['Zooxanthellae', '(algae in coral)']);
  box(tier1, 224, 128, 184, 52, '#14532D', '#4ADE80', ['Seaweed &', 'turf algae']);

  // Tier 2: Grazers & Coral-eaters (amber, middle y = +6)
  const tier2 = G(webG);
  box(tier2, -236, 6, 150, 50, '#78350F', '#FBBF24', ['Coral polyps']);
  box(tier2, -68, 6, 152, 50, '#78350F', '#FBBF24', ['Butterflyfish']);
  box(tier2, 92, 6, 134, 50, '#78350F', '#FBBF24', ['Sea urchin']);
  box(tier2, 244, 6, 138, 50, '#78350F', '#FBBF24', ['Parrotfish']);

  // Tier 3: Predators (coral-red, top y = -114)
  const tier3 = G(webG);
  box(tier3, -210, -114, 158, 50, '#7F1D1D', '#FB7185', ['Moray eel']);
  box(tier3, 0, -114, 158, 50, '#7F1D1D', '#FB7185', ['Grouper']);
  box(tier3, 210, -114, 158, 50, '#7F1D1D', '#FB7185', ['Reef shark']);

  // Energy flow arrows (food -> eater)
  const arrs12 = [
    arrow(webG, -220, 100, -232, 34, { color: '#4ADE80', width: 3.5, head: 11 }),
    arrow(webG, -40, 100, -196, 34, { color: '#4ADE80', width: 3.5, head: 11 }),
    arrow(webG, 184, 100, 102, 34, { color: '#4ADE80', width: 3.5, head: 11 }),
    arrow(webG, 240, 100, 244, 34, { color: '#4ADE80', width: 3.5, head: 11 }),
    arrow(webG, -158, 6, -146, 6, { color: '#FBBF24', width: 3.5, head: 10 }),
  ];
  const arrs23 = [
    arrow(webG, -215, -22, -210, -86, { color: '#FBBF24', width: 3.5, head: 11 }),
    arrow(webG, -68, -22, -16, -86, { color: '#FBBF24', width: 3.5, head: 11 }),
    arrow(webG, 240, -22, 214, -86, { color: '#FBBF24', width: 3.5, head: 11 }),
    arrow(webG, 88, -22, 178, -86, { color: '#FBBF24', width: 3.5, head: 11 }),
  ];
  T(webG, 0, 206, 'Sun powers producers → arrows point from food to eater (energy flow)', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- Parrotfish Warning & Sand Fact ('parrot') ---------- */
  const parrotComp = geoCompare(d.fg,
    { title: 'IF OVERFISHED…', body: 'Remove **parrotfish** (grazers) → **seaweed** spreads and smothers living coral!', col: GEO.coral },
    { title: 'BEACH BUILDERS!', body: 'Beak-like teeth scrape algae & grind coral into fine **white tropical beach sand**!', col: GEO.gold },
    { w: 670 }
  );

  /* ---------- FACTS 5-Row Mnemonic ('facts') ---------- */
  const factsG = G(d.fg);
  E('rect', { x: -350, y: -245, width: 700, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, factsG);
  T(factsG, 0, -200, 'WHY REEFS MATTER: “FACTS” (~HALF A BILLION PEOPLE)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  const factRows = [
    ['F', '**Food** — reef fish & shellfish protein across SE Asia & Pacific', GEO.coral],
    ['A', '**Animals** — ~25% of marine biodiversity in < 1% of sea floor', GEO.emerald],
    ['C', '**Coastal protection** — natural breakwater absorbing up to 97% of wave energy', GEO.sky],
    ['T', '**Tourism & jobs** — diving, snorkelling, boat guides & hotels', GEO.amber],
    ['S', '**Science & medicine** — unique chemicals, e.g. cone-snail painkiller', GEO.violet],
  ].map(([ltr, txt, col], i) => {
    const r = G(factsG); tr(r, 0, -142 + i * 82);
    E('rect', { x: -326, y: -31, width: 652, height: 64, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 1, r: 19, fill: col }, r);
    T(r, -294, 9, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -262, 8, txt, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* ---------- SHOWPIECE: 97% Wave-Breaker Cross-Section ('waves') ---------- */
  const waveG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, waveG);
  T(waveG, 0, -190, 'NATURAL BREAKWATER: WAVE ENERGY CALCULATION', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  // ocean cross-section box
  E('rect', { x: -326, y: -162, width: 652, height: 274, rx: 14, fill: linGrad('#1E3A5F', '#0C2438', true), stroke: '#38BDF8', 'stroke-width': 2 }, waveG);
  // deep water + calm lagoon water
  E('rect', { x: -326, y: -24, width: 652, height: 136, fill: '#0284C7', opacity: 0.72 }, waveG);
  // seabed + sandy beach / Maldives island on right
  E('path', { d: 'M-326,112 L-326,78 L-100,76 L150,74 L228,-16 L326,-24 L326,112 Z', fill: '#FDE68A', stroke: '#92400E', 'stroke-width': 2 }, waveG);
  // tiny palm tree on beach
  E('path', { d: 'M278,-22 Q284,-62 274,-88', fill: 'none', stroke: '#92400E', 'stroke-width': 6 }, waveG);
  [[-26, -8], [0, -24], [26, -10]].forEach(([dx, dy]) => E('path', { d: `M274,-88 Q${274 + dx * 0.5},${-94 + dy} ${274 + dx},${-82 + dy}`, fill: 'none', stroke: '#22C55E', 'stroke-width': 6, 'stroke-linecap': 'round' }, waveG));
  T(waveG, 276, 26, 'Beach /', { size: 17, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });
  T(waveG, 276, 46, 'Maldives', { size: 17, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // rough coral reef crest breaking the wave (x = -70..+45)
  E('path', { d: 'M-84,76 L-70,12 Q-52,-18 -30,-8 Q-12,-24 8,-10 Q28,-22 44,4 L60,76 Z', fill: '#FB7185', stroke: '#881337', 'stroke-width': 3 }, waveG);
  T(waveG, -12, 54, 'HEALTHY REEF', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // big incoming storm wave on left (animated)
  const bigWave = G(waveG);
  E('path', { d: 'M-312,-24 Q-250,-116 -170,-112 Q-118,-108 -106,-54 Q-132,-64 -152,-38 Q-168,-20 -100,-24 Z', fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3.5 }, bigWave);
  const w400 = chip(bigWave, '400 UNITS', { size: 22, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(w400, -214, -124);

  // 97% absorbed burst badge above reef
  const absBadge = chip(waveG, 'ABSORBS UP TO 97%', { size: 21, fill: '#0F766E', color: '#FFE45C', stroke: '#56D69B', sw: 3 });
  tr(absBadge, -8, -118);

  // tiny ripple reaching beach on right
  const smallWave = G(waveG);
  E('path', { d: 'M74,-24 Q102,-38 130,-24 Q158,-36 186,-24 Q206,-32 222,-24', fill: 'none', stroke: '#E0F2FE', 'stroke-width': 4, 'stroke-linecap': 'round' }, smallWave);
  const w12 = chip(smallWave, '3% = 12 UNITS', { size: 21, fill: '#15803D', color: '#FFE45C', stroke: '#FFFFFF', sw: 2.5 });
  tr(w12, 148, -66);

  // calculation bar at bottom
  E('rect', { x: -326, y: 128, width: 652, height: 76, rx: 14, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, waveG);
  T(waveG, 0, 158, '100% − 97% = **3%** gets through', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(waveG, 0, 188, '3% of 400 = **0.03 × 400 = 12 units** reaching the shore!', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFE45C' });

  /* ---------- GBR Jobs & Cone-Snail Medicine ('jobsmed') ---------- */
  const jmComp = geoCompare(d.fg,
    { title: 'TOURISM & JOBS', body: '**Great Barrier Reef** (2,300 km long; World Heritage since **1981**) supported about **64,000 jobs** (2017 estimate)!', col: GEO.sky },
    { title: 'SCIENCE & MEDICINE', body: 'Reef animals make unusual chemicals — scientists developed a powerful **painkiller** from **cone-snail venom**!', col: GEO.violet },
    { w: 680 }
  );

  /* ---------- Singapore Sisters' Islands Marine Park ('simp') ---------- */
  const simpCard = geoCard(d.fg, '**Sisters’ Islands Marine Park (Singapore · 2014):**\nAbout **40 hectares** protecting coral, giant clams, and young fish — running guided **intertidal walks**, **dive trails**, and **coral nurseries**!', { w: 665, size: 28, tab: 'SINGAPORE MARINE PARK', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('web') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('parrot') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.04, mood: 'shock' } } })
    .shot(at('facts') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('waves') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0.9 } } })
    .shot(at('jobsmed') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('simp') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'happy' } } });

  d.pop(bioG, at('bio') + 0.06, end('bio') + 0.2, 775, 375);
  d.pop(webG, at('web') + 0.06, end('web') + 0.2, 775, 385);
  d.pop(parrotComp, at('parrot') + 0.06, end('parrot') + 0.2, 785, 365);
  d.pop(factsG, at('facts') + 0.06, end('facts') + 0.2, 775, 385);
  d.pop(waveG, at('waves') + 0.06, end('waves') + 0.2, 775, 385);
  d.pop(jmComp, at('jobsmed') + 0.06, end('jobsmed') + 0.2, 775, 365);
  d.pop(simpCard, at('simp') + 0.06, end('simp') + 0.25, 775, 355);

  return t => {
    d.upd(t);
    // bio stat animation
    op(bL, P(t, at('bio') + 0.1, 0.35, pop));
    bioArr.set(P(t, mid('bio', 0.25), 0.35, easeOut));
    op(bR, P(t, mid('bio', 0.32), 0.35, pop));
    // food web tiers bottom-to-top
    op(tier1, P(t, at('web') + 0.08, 0.35, pop));
    arrs12.forEach(a => a.set(P(t, mid('web', 0.30), 0.4, easeOut)));
    op(tier2, P(t, mid('web', 0.36), 0.35, pop));
    arrs23.forEach(a => a.set(P(t, mid('web', 0.62), 0.4, easeOut)));
    op(tier3, P(t, mid('web', 0.68), 0.35, pop));
    // FACTS sequential rows
    factRows.forEach((r, i) => op(r, P(t, mid('facts', 0.14 + i * 0.15), 0.3, pop)));
    // wave surge animation
    const surge = Math.sin(t * 3.2) * 8;
    tr(bigWave, surge, 0);
    op(absBadge, P(t, mid('waves', 0.25), 0.35, pop));
    op(smallWave, P(t, mid('waves', 0.48), 0.35, pop));
  };
});
