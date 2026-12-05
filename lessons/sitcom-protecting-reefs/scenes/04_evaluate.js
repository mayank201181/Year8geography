/* Scene 4: Is management working? (Local vs global evaluation & 'To what extent').
   Evidence FOR panel, Showpiece 1: 1970–2025 Management Milestones vs Mass Bleaching Timeline (plus UNESCO 2021 badge
   & mean-gap maths 9 yrs vs 2 yrs vs ~10 yrs recovery), Showpiece 2: Local vs Global Management Action Cards,
   Bleaching mechanism (>=1 °C -> zooxanthellae -> white & alive), Resilience / 'buying time', and 6-mark 'To what extent' scaffold. */
scene('evaluate', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('compass'); d.who('maya'); d.who('monsoon');

  /* ---------- Evidence FOR management ('for') ---------- */
  const forG = G(d.fg);
  E('rect', { x: -348, y: -235, width: 696, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, forG);
  T(forG, 0, -188, 'EVIDENCE MANAGEMENT IS WORKING', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const forRows = [
    ['Green zones work:', 'More & larger fish (e.g. **coral trout**) inside no-take zones'],
    ['Starfish culling:', 'Protects coral cover on the high-value reefs divers treat'],
    ['2022 AIMS surveys:', 'High coral cover recorded in much of north & central reef'],
    ['Economy & laws:', 'Tourism jobs continue + **2015** dredge-spoil ban stopped dumping'],
  ].map(([head, txt], i) => {
    const r = G(forG); tr(r, 0, -112 + i * 86);
    E('rect', { x: -322, y: -34, width: 644, height: 68, rx: 14, fill: 'rgba(15,51,43,0.9)', stroke: GEO.emerald, 'stroke-width': 2.5 }, r);
    tr(tick(r, 13, '#56D69B'), -294, 0);
    T(r, -266, -6, head, { size: 20, weight: 800, fill: '#56D69B' });
    T(r, -266, 20, txt, { size: 18, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* ---------- Showpiece 1: 1970–2025 Management vs Mass Bleaching Timeline ('against', 'unesco', 'gaps') ---------- */
  const tlG = G(d.fg);
  E('rect', { x: -355, y: -248, width: 710, height: 496, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -206, 'MANAGEMENT MILESTONES vs MASS BLEACHING (1970–2025)', { size: 21, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Time axis: 1970 -> x = -310, 2025 -> x = +310 (scale = 620 / 55 = 11.27 px/yr)
  const tx = yr => -310 + (yr - 1970) * (620 / 55);
  const ay = 10;
  E('line', { x1: -320, y1: ay, x2: 326, y2: ay, stroke: '#94A3B8', 'stroke-width': 3 }, tlG);
  [1970, 1980, 1990, 2000, 2010, 2020].forEach(yr => {
    const x = tx(yr);
    E('line', { x1: x, y1: ay - 6, x2: x, y2: ay + 6, stroke: '#CBD5E1', 'stroke-width': 2 }, tlG);
    T(tlG, x, ay + 24, String(yr), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });

  // Green management milestones above axis
  [
    [1975, -108, '1975 Park Act', 'start', 6],
    [1981, -68, '1981 World Heritage', 'start', 6],
    [2004, -142, '2004 ~33% Green', 'end', -6],
    [2015, -72, '2015 Reef 2050', 'end', -6],
  ].forEach(([yr, yTop, lbl, anc, dx]) => {
    const x = tx(yr);
    E('line', { x1: x, y1: ay, x2: x, y2: yTop, stroke: '#22C55E', 'stroke-width': 2.5 }, tlG);
    E('circle', { cx: x, cy: ay, r: 6.5, fill: '#4ADE80', stroke: '#0A2233', 'stroke-width': 2 }, tlG);
    T(tlG, x + dx, yTop + 5, lbl, { size: 16, weight: 800, anchor: anc, fill: '#86EFAC', font: FB });
  });

  // Red mass bleaching dots below axis
  const bleachYrs = [1998, 2002, 2016, 2017, 2020, 2022, 2024, 2025];
  const bDots = bleachYrs.map((yr, i) => {
    const x = tx(yr);
    const bg = G(tlG);
    const yDot = ay + 48;
    E('circle', { cx: x, cy: yDot, r: 6.5, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 1.5 }, bg);
    const low = yr === 2017 || yr === 2022 || yr === 2025;
    if (low) E('line', { x1: x, y1: yDot + 7, x2: x, y2: yDot + 32, stroke: '#FCA5A5', 'stroke-width': 1.5 }, bg);
    const lx = yr === 2016 ? x - 16 : (yr === 2025 ? x + 12 : x);
    T(bg, lx, low ? yDot + 48 : yDot + 24, String(yr).slice(yr >= 2016 ? 2 : 0), { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
    return bg;
  });
  T(tlG, -295, ay + 62, 'Mass bleaching:', { size: 16, weight: 800, fill: '#FCA5A5', font: FB });

  // Sub-box 1 ('against'): 2016 ~30%, 2024 drops, farm targets lag
  const agBox = G(tlG); tr(agBox, 0, 174);
  E('rect', { x: -328, y: -48, width: 656, height: 96, rx: 14, fill: 'rgba(127,29,29,0.85)', stroke: '#EF4444', 'stroke-width': 2.5 }, agBox);
  T(agBox, 0, -14, '**2016:** ~30% shallow coral killed  ·  **2024:** huge 1-year cover drops', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(agBox, 0, 22, 'Farm water-quality targets missed / slow  ·  Bleaching now every 1–2 yrs!', { size: 18, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Sub-box 2 ('unesco'): 2021 UNESCO World Heritage in Danger
  const unBox = G(tlG); tr(unBox, 0, 174);
  E('rect', { x: -328, y: -48, width: 656, height: 96, rx: 14, fill: '#1E293B', stroke: GEO.gold, 'stroke-width': 3 }, unBox);
  T(unBox, 0, -12, '**UNESCO (2021):** Considered **“World Heritage in Danger”**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(unBox, 0, 24, 'Australia lobbied against it → **NOT listed so far!**', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Sub-box 3 ('gaps'): Gap maths comparison
  const gapBox = G(tlG); tr(gapBox, 0, 174);
  E('rect', { x: -328, y: -52, width: 656, height: 104, rx: 14, fill: '#0F2B3C', stroke: GEO.sky, 'stroke-width': 3 }, gapBox);
  T(gapBox, -162, -16, '1998 → 2002 → 2016', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gapBox, -162, 12, '(4 + 14) ÷ 2 gaps = **9 yrs**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gapBox, -162, 38, '(Divide by gaps, NOT events!)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('line', { x1: 0, y1: -40, x2: 0, y2: 40, stroke: '#334155', 'stroke-width': 2 }, gapBox);
  T(gapBox, 162, -16, '2016 → 2024 (5 events)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gapBox, 162, 12, '(1+3+2+2) ÷ 4 = **2 yrs** (>4×!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#EF4444', font: FB });
  T(gapBox, 162, 38, 'Corals need **~10 yrs** to recover!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* ---------- Showpiece 2: Local vs Global Management Action Cards ('locglob') ---------- */
  const lgG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, lgG);
  T(lgG, 0, -190, 'LOCAL vs GLOBAL THREATS & ACTION', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left column: LOCAL
  const locCol = G(lgG); tr(locCol, -166, 22);
  E('rect', { x: -158, y: -175, width: 316, height: 350, rx: 18, fill: 'rgba(15,51,43,0.9)', stroke: GEO.emerald, 'stroke-width': 3.5 }, locCol);
  T(locCol, 0, -134, 'LOCAL THREATS', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(locCol, 0, -106, '(Manageable in Australia ✔)', { size: 17, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });
  ['• Overfishing', '• Farm fertiliser & soil run-off', '• Crown-of-thorns outbreaks', '• Boat anchors & diver kicks', '• Port dredging & spoil'].forEach((ln, k) => {
    T(locCol, -138, -62 + k * 37, ln, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
  });
  const locAct = chip(locCol, 'Action: Zoning, Culling, Rules', { size: 17, fill: '#15803D', stroke: '#86EFAC', color: '#FFFFFF', padX: 12 }); tr(locAct, 0, 142);

  // Right column: GLOBAL
  const globCol = G(lgG); tr(globCol, 166, 22);
  E('rect', { x: -158, y: -175, width: 316, height: 350, rx: 18, fill: 'rgba(127,29,29,0.75)', stroke: GEO.coral, 'stroke-width': 3.5 }, globCol);
  T(globCol, 0, -134, 'GLOBAL THREATS', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(globCol, 0, -106, '(Need WORLD action!)', { size: 17, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  ['• Rising sea temperatures', '  → marine heatwaves / bleaching', '• Ocean acidification', '  (sea absorbs CO₂)', '• Stronger tropical cyclones'].forEach((ln, k) => {
    T(globCol, -138, -62 + k * 37, ln, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
  });
  const globAct = chip(globCol, 'Action: Cut Global Emissions!', { size: 17, fill: '#B91C1C', stroke: '#FCA5A5', color: '#FFFFFF', padX: 12 }); tr(globAct, 0, 142);

  /* ---------- Bleaching Mechanism Card ('bleach') ---------- */
  const blCard = geoCard(d.fg, '**WHY CAN’T ZONING STOP BLEACHING?**\n• Water stays **≥ 1 °C** above summer max for weeks\n• Polyps expel microscopic algae (**zooxanthellae**) → coral turns **white** and starts to starve\n• **NOT dead yet!** Cool water lets it recover — yet heat flows right across green-zone lines!', { w: 685, size: 26, tab: 'BLEACHING MECHANISM', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* ---------- Resilience & Sustainable Management ('resil') ---------- */
  const resCard = geoCard(d.fg, '**RESILIENCE = “BUYING TIME”**\n• Clean water, grazing fish & fewer starfish help bleached reefs **recover faster**\n• **Sustainable management** = meeting today’s needs without destroying the reef for future generations\n• Long-term survival depends on cutting global emissions — including **coal & gas** Australia exports!', { w: 690, size: 26, tab: 'RESILIENCE', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- 6-Mark 'To What Extent' Scaffold ('verdict') ---------- */
  const verdG = geoSteps(d.fg, '6-MARK “TO WHAT EXTENT” EXAM FORMULA', [
    '**Local success:** 33% green, coral trout, COTS cull',
    '**Global limits:** 6 bleachings (2016–2025, warming)',
    '**Verdict:** Strong locally, **partly** overall!',
  ], { w: 700, stroke: GEO.gold });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('against') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 470, s: 0.94, mood: 'sad', sweat: 1 } } })
    .shot(at('unesco') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.94, mood: 'shock' } } })
    .shot(at('gaps') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('locglob') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.94, mood: 'smug' } } })
    .shot(at('bleach') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.2 } } })
    .shot(at('resil') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('verdict') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.04, mood: 'happy', hand: 0.8 } } });

  d.pop(forG, at('for') + 0.05, end('for') + 0.2, 775, 385);
  d.pop(lgG, at('locglob') + 0.05, end('locglob') + 0.2, 775, 385);
  d.pop(blCard, at('bleach') + 0.05, end('bleach') + 0.2, 780, 380);
  d.pop(resCard, at('resil') + 0.05, end('resil') + 0.2, 775, 380);
  d.pop(verdG, at('verdict') + 0.05, end('verdict') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    forRows.forEach((r, i) => op(r, P(t, mid('for', 0.08 + i * 0.2), 0.3, pop)));

    // Timeline across against..gaps
    const tlVis = win(t, at('against') - 0.05, end('gaps') + 0.2, 0.22);
    op(tlG, tlVis);
    if (tlVis > 0) {
      tr(tlG, 775, 385, 0.98);
      bDots.forEach((bg, i) => op(bg, P(t, mid('against', 0.06 + i * 0.06), 0.25, pop)));
      op(agBox, win(t, at('against') - 0.05, end('against') + 0.12, 0.18));
      op(unBox, win(t, at('unesco') - 0.05, end('unesco') + 0.12, 0.18));
      op(gapBox, win(t, at('gaps') - 0.05, end('gaps') + 0.22, 0.18));
    }

    op(locCol, P(t, mid('locglob', 0.1), 0.35, pop));
    op(globCol, P(t, mid('locglob', 0.45), 0.35, pop));
    if (t >= at('verdict') - 0.1) verdG.step(1 + clamp((t - at('verdict')) / Math.max(1, end('verdict') - at('verdict')) * 3.5, 0, 3));
  };
});
