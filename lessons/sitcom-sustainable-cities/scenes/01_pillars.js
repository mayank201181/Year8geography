/* Scene 1: What makes a city sustainable?
   Motorway discovery comparison, verbatim 1987 Brundtland definition, SEE 3-pillar panel,
   SHOWPIECE custom SVG 3-pillar sustainability triangle/Venn diagram (Equitable / Bearable / Viable / Sustainable),
   Urban CO2 stats dashboard (57% / 2-3% / 70%), Ecological footprint vs biocapacity compare,
   1.7 Earths overshoot meter, Country X & Y worked calculation, and 3-mark Solar Farm SEE model answer. */
scene('pillars', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('compass');

  /* ---------- 1. Motorway discovery ('motorway') ---------- */
  const motoCmp = geoCompare(d.fg,
    { title: 'YEARS 1–2 (Short term)', body: '• Traffic jams vanish\n• Businesses love faster roads\n• Helps **economy** briefly', col: GEO.amber },
    { title: 'LATER (Long term)', body: '• Faster roads tempt more cars\n• Jams return **worse** than before\n• More children with **asthma**', col: GEO.coral },
    { w: 700 }
  );

  /* ---------- 2. Verbatim Brundtland 1987 ('brundtland') ---------- */
  const brundCard = geoCard(d.fg, '“Development that **meets the needs of the present** without compromising the ability of **future generations** to meet their own needs.”\n— **Brundtland Report** (Our Common Future, UN, **1987**)', { w: 690, size: 28, tab: 'CLASSIC DEFINITION', tabCol: '#0F766E', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 3. SEE Three Pillars rows ('see') ---------- */
  const seeG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, seeG);
  T(seeG, 0, -176, 'THE THREE PILLARS OF SUSTAINABILITY (SEE)', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const seeRows = [
    ['S', 'SOCIAL (people & fairness)', 'Affordable homes, schools, clinics, safe streets', '#F87171', '#7F1D1D'],
    ['E', 'ECONOMIC (jobs & money)', 'Jobs, efficient transport, low running costs', '#FBBF24', '#78350F'],
    ['E', 'ENVIRONMENTAL (planet)', 'Clean air, low CO₂, parks, recycling, water', '#4ADE80', '#14532D'],
  ].map(([ltr, head, desc, col, bg], i) => {
    const r = G(seeG); tr(r, 0, -96 + i * 114);
    E('rect', { x: -318, y: -44, width: 636, height: 88, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, r);
    E('circle', { cx: -272, cy: 0, r: 28, fill: bg, stroke: col, 'stroke-width': 3 }, r);
    T(r, -272, 11, ltr, { size: 32, weight: 800, anchor: 'middle', fill: col });
    T(r, -228, -8, head, { size: 24, weight: 800, fill: col });
    T(r, -228, 24, desc, { size: 21, weight: 700, fill: '#F1F5F9', font: FB });
    return r;
  });

  /* ---------- 4. SHOWPIECE: Custom SVG 3-Pillar Sustainability Triangle / Venn ('venn') ---------- */
  const vennG = G(d.fg);
  E('rect', { x: -345, y: -245, width: 690, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, vennG);
  T(vennG, 0, -198, 'ALL THREE PILLARS MUST OVERLAP', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Triangle connecting the 3 pillar centres
  E('polygon', { points: '0,-86 -98,74 98,74', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '7 5', opacity: 0.65 }, vennG);
  // Three translucent circles
  const cSoc = G(vennG);
  E('circle', { cx: 0, cy: -74, r: 108, fill: 'rgba(248,113,113,0.30)', stroke: '#F87171', 'stroke-width': 3.5 }, cSoc);
  T(cSoc, 0, -138, 'SOCIAL', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cSoc, 0, -114, 'people, fairness', { size: 18, weight: 700, anchor: 'middle', fill: '#FEE2E2', font: FB });

  const cEco = G(vennG);
  E('circle', { cx: -92, cy: 66, r: 108, fill: 'rgba(251,191,36,0.28)', stroke: '#FBBF24', 'stroke-width': 3.5 }, cEco);
  T(cEco, -142, 86, 'ECONOMIC', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(cEco, -142, 110, 'jobs, money', { size: 18, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  const cEnv = G(vennG);
  E('circle', { cx: 92, cy: 66, r: 108, fill: 'rgba(74,222,128,0.28)', stroke: '#4ADE80', 'stroke-width': 3.5 }, cEnv);
  T(cEnv, 140, 86, 'ENVIRON-', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(cEnv, 140, 108, 'MENTAL', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(cEnv, 140, 130, 'the planet', { size: 17, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  // Overlap labels
  const lblEq = chip(vennG, 'Equitable', { size: 20, fill: '#78350F', stroke: '#FDE68A', sw: 2, padX: 12, h: 32 });
  tr(lblEq, -96, -24);
  const lblBr = chip(vennG, 'Bearable', { size: 20, fill: '#14532D', stroke: '#86EFAC', sw: 2, padX: 12, h: 32 });
  tr(lblBr, 96, -24);
  const lblVb = chip(vennG, 'Viable', { size: 20, fill: '#0F332B', stroke: '#5EEAD4', sw: 2, padX: 12, h: 32 });
  tr(lblVb, 0, 128);

  // Centre glowing SUSTAINABLE badge
  const lblSus = G(vennG); tr(lblSus, 0, 22);
  E('circle', { r: 58, fill: glow('#56D69B'), opacity: 0.7 }, lblSus);
  E('rect', { x: -82, y: -22, width: 164, height: 44, rx: 12, fill: '#064E3B', stroke: '#FFE45C', 'stroke-width': 3.5 }, lblSus);
  T(lblSus, 0, 8, 'SUSTAINABLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vennG, 0, 214, 'Equitable (fair) · Bearable (liveable) · Viable (can last)', { size: 21, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* ---------- 5. Why cities matter ('cities') ---------- */
  const cityG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, cityG);
  T(cityG, 0, -166, 'WHY CITIES MATTER GLOBALLY', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const cStats = [
    [-212, '57%', 'of world population\nlived in cities (2023)', GEO.sky],
    [0, '2–3%', 'of Earth’s land\ncovered by cities', GEO.emerald],
    [212, '~70%', 'of global CO₂\nemissions (UN est.)', GEO.coral],
  ].map(([cx, big, sub, col]) => {
    const cg = G(cityG); tr(cg, cx, 10);
    E('rect', { x: -96, y: -120, width: 192, height: 240, rx: 18, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3.5 }, cg);
    T(cg, 0, -24, big, { size: 54, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 38, sub, { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 28 });
    return cg;
  });
  T(cityG, 0, 178, 'Fixing cities cuts a huge share of global emissions!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* ---------- 6. Ecological footprint vs biocapacity ('footprint') ---------- */
  const footCmp = geoCompare(d.fg,
    { title: 'ECOLOGICAL FOOTPRINT', body: 'Productive **land & sea** needed to supply what you use and absorb waste\nUnit: **global hectares (gha)** / person', col: GEO.amber },
    { title: 'BIOCAPACITY', body: 'What the planet can **renew each year**\nRoughly **1.5–1.6 gha** per person alive today', col: GEO.emerald },
    { w: 700 }
  );

  /* ---------- 7. 1.7 Earths overshoot ('earths') ---------- */
  const earthG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, earthG);
  T(earthG, 0, -166, 'NUMBER OF EARTHS NEEDED', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const eqBox = G(earthG); tr(eqBox, 0, -104);
  E('rect', { x: -295, y: -32, width: 590, height: 64, rx: 14, fill: '#0F332B', stroke: GEO.teal, 'stroke-width': 3 }, eqBox);
  T(eqBox, 0, 9, 'Earths = footprint per person ÷ biocapacity', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Draw 1 full Earth + 0.7 Earth
  const drawMiniEarth = (x, y, frac) => {
    const eg = G(earthG); tr(eg, x, y);
    E('circle', { r: 58, fill: '#0C2434', stroke: '#475569', 'stroke-width': 3, 'stroke-dasharray': frac < 1 ? '6 4' : 'none' }, eg);
    const clipId = 'ec' + Math.round(x + 500);
    const cp = E('clipPath', { id: clipId }, defs());
    E('rect', { x: -60, y: -60, width: 120 * frac, height: 120 }, cp);
    const fillG = G(eg, { 'clip-path': `url(#${clipId})` });
    E('circle', { r: 56, fill: ball('#38BDF8', '#0369A1') }, fillG);
    E('path', { d: 'M-34,-26 Q-10,-42 12,-24 Q20,-8 -6,2 Q-30,6 -36,-14 Z', fill: '#22C55E', opacity: 0.85 }, fillG);
    E('path', { d: 'M8,10 Q32,4 40,28 Q26,46 6,36 Z', fill: '#22C55E', opacity: 0.85 }, fillG);
    return eg;
  };
  const e1 = drawMiniEarth(-170, 22, 1.0);
  const e2 = drawMiniEarth(-32, 22, 0.7);
  T(earthG, 180, 10, '1.7 Earths', { size: 52, weight: 800, anchor: 'middle', fill: '#F87171' });
  T(earthG, 180, 48, 'Humanity’s current use\n(Global Footprint Network)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 26 });
  T(earthG, 0, 152, 'Living on “credit” — and rich nations have far larger footprints!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* ---------- 8. Country X & Y worked calc ('calc') ---------- */
  const calcSteps = geoSteps(d.fg, 'WORKED EXAMPLE: HOW MANY EARTHS?', [
    '**Country X:** footprint **5.4 gha** · biocapacity **1.6 gha**',
    'Substitute: **5.4 ÷ 1.6 = 3.375**',
    'Round sensibly: about **3.4 Earths** needed!',
    '**Country Y** (4.0 gha): **4.0 ÷ 1.6 = 2.5 Earths**',
  ], { w: 710, stroke: GEO.sky });

  /* ---------- 9. 3-mark Solar Farm SEE answer ('solar') ---------- */
  const solarSteps = geoSteps(d.fg, 'SOLAR FARM ON CLOSED TIP [3 MARKS]', [
    '**Environmental:** cuts CO₂; reuses damaged land',
    '**Economic:** free sunlight cuts bills; land earns',
    '**Social:** cleaner air improves health + new jobs',
  ], { w: 720, stroke: GEO.emerald });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'deadpan', clip: 1 } } })
    .shot(at('brundtland') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.06, mood: 'happy' } } })
    .shot(at('see') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('venn') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('cities') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'shock' } } })
    .shot(at('footprint') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('earths') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'annoyed', clip: 1 } } })
    .shot(at('calc') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('solar') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } });

  d.pop(motoCmp, at('motorway') + 0.06, end('motorway') + 0.2, 775, 375);
  d.pop(brundCard, at('brundtland') + 0.06, end('brundtland') + 0.2, 785, 365);
  d.pop(seeG, at('see') + 0.06, end('see') + 0.2, 775, 385);
  d.pop(vennG, at('venn') + 0.06, end('venn') + 0.2, 775, 390);
  d.pop(cityG, at('cities') + 0.06, end('cities') + 0.2, 775, 385);
  d.pop(footCmp, at('footprint') + 0.06, end('footprint') + 0.2, 775, 375);
  d.pop(earthG, at('earths') + 0.06, end('earths') + 0.2, 775, 385);
  d.pop(calcSteps, at('calc') + 0.06, end('calc') + 0.2, 775, 380);
  d.pop(solarSteps, at('solar') + 0.06, end('solar') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    seeRows.forEach((r, i) => op(r, P(t, mid('see', 0.14 + i * 0.26), 0.35, pop)));
    // Venn stagger
    op(cSoc, P(t, at('venn') + 0.05, 0.35, linear));
    op(cEco, P(t, at('venn') + 0.15, 0.35, linear));
    op(cEnv, P(t, at('venn') + 0.25, 0.35, linear));
    op(lblEq, P(t, mid('venn', 0.12), 0.3, pop));
    op(lblBr, P(t, mid('venn', 0.38), 0.3, pop));
    op(lblVb, P(t, mid('venn', 0.62), 0.3, pop));
    op(lblSus, P(t, mid('venn', 0.80), 0.35, pop));
    // Cities stats stagger
    cStats.forEach((cg, i) => op(cg, P(t, mid('cities', 0.10 + i * 0.28), 0.35, pop)));
    // Earths pop
    op(e1, P(t, mid('earths', 0.22), 0.35, pop));
    op(e2, P(t, mid('earths', 0.38), 0.35, pop));
    // Steps
    const cProg = t < at('calc') ? 0 : 1 + clamp((t - at('calc')) / Math.max(0.5, (end('calc') - at('calc')) * 0.78)) * 3.5;
    calcSteps.step(cProg);
    const sProg = t < at('solar') ? 0 : 1 + clamp((t - at('solar')) / Math.max(0.5, (end('solar') - at('solar')) * 0.75)) * 2.5;
    solarSteps.step(sProg);
  };
});
