/* Scene 2: How tropical storms form.
   4 Ocean Patches discovery grid, HELP geoSteps, animated Heat Engine chain, Coriolis Spin N/S/Equator visual,
   season & land/cool-water weakening card, Hurricane/Typhoon/Cyclone regional badges, and hero Animated Tropical Cyclone
   Cross-Section SVG (warm >=26.5 °C ocean, inflow, towering cumulonimbus eyewall with rising red arrows, rain bands,
   clear sinking eye 20–60 km, top outflow). */
scene('storms', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('monsoon'); d.who('compass'); d.who('atlas');

  /* ---------- 4 Ocean Patches Challenge ('patches') ---------- */
  const patG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, patG);
  T(patG, 0, -184, 'FOUR OCEAN PATCHES — WHICH GROWS A STORM?', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const patchData = [
    [-164, -62, '1. EQUATOR · 29 °C', 'Calm winds high up', '✗ NO SPIN (Coriolis = 0)', '#EF4444', false],
    [164, -62, '2. 35° N · 20 °C', 'Calm winds high up', '✗ TOO COLD (< 26.5 °C)', '#EF4444', false],
    [-164, 108, '3. 15° N · 29 °C', 'Fierce high cross-winds', '✗ HIGH WIND SHEAR', '#EF4444', false],
    [164, 108, '4. 15° N · 29 °C', 'Calm winds high up', '✓ ALL INGREDIENTS!', '#22C55E', true],
  ];
  const patchVerdicts = [];
  patchData.forEach(([px, py, top, sub, verd, col, ok]) => {
    const pg = G(patG); tr(pg, px, py);
    E('rect', { x: -150, y: -74, width: 300, height: 148, rx: 16, fill: ok ? 'rgba(15,51,43,0.88)' : 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, pg);
    T(pg, 0, -38, top, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(pg, 0, -4, sub, { size: 19, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const vg = T(pg, 0, 44, verd, { size: 20, weight: 800, anchor: 'middle', fill: ok ? '#56D69B' : '#FCA5A5' });
    patchVerdicts.push(vg);
  });

  /* ---------- HELP Formation Conditions ('help') ---------- */
  const helpSteps = geoSteps(d.fg, 'TROPICAL STORM INGREDIENTS — H.E.L.P.', [
    '**H**ot sea — at least **26.5 °C** (~50 m deep fuel)',
    '**E**nough spin — **5–30° N/S** (**Coriolis effect**)',
    '**L**ow **wind shear** — high & surface winds match',
    '**P**lenty of moist rising air + thunderstorm cluster',
  ], { w: 720, stroke: GEO.gold });

  /* ---------- Heat Engine Process Chain ('engine') ---------- */
  const engSteps = geoSteps(d.fg, 'THE TROPICAL STORM HEAT ENGINE', [
    'Warm sea (**≥26.5 °C**) evaporates → warm, moist air rises',
    'Air cools & condenses into towering **cumulonimbus** clouds',
    'Condensation releases hidden **latent heat** → rises faster!',
    'Intense **low pressure** pulls in more warm, moist air',
  ], { w: 720, stroke: GEO.coral });

  /* ---------- Coriolis Spin Visual ('coriolis') ---------- */
  const corG = G(d.fg);
  E('rect', { x: -340, y: -210, width: 680, height: 420, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, corG);
  T(corG, 0, -162, 'CORIOLIS EFFECT — EARTH’S ROTATION SPIN', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // North anticlockwise wheel
  const spinN = G(corG); tr(spinN, -185, -18);
  E('circle', { r: 78, fill: 'rgba(56,189,248,0.14)', stroke: GEO.sky, 'stroke-width': 3 }, spinN);
  E('path', { d: 'M-46,-14 C-46,-54 24,-62 48,-24 M46,14 C46,54 -24,62 -48,24', fill: 'none', stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, spinN);
  E('circle', { r: 14, fill: '#0A2233', stroke: '#FFE45C', 'stroke-width': 3 }, spinN);
  T(corG, -185, 96, 'Northern Hemisphere', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(corG, -185, 126, '**ANTICLOCKWISE**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Equator badge center
  E('rect', { x: -64, y: -58, width: 128, height: 84, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, corG);
  T(corG, 0, -24, 'EQUATOR', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(corG, 0, 10, 'SPIN = 0', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // South clockwise wheel
  const spinS = G(corG); tr(spinS, 185, -18);
  E('circle', { r: 78, fill: 'rgba(167,139,250,0.14)', stroke: GEO.violet, 'stroke-width': 3 }, spinS);
  E('path', { d: 'M46,-14 C46,-54 -24,-62 -48,-24 M-46,14 C-46,54 24,62 48,24', fill: 'none', stroke: '#A78BFA', 'stroke-width': 7, 'stroke-linecap': 'round' }, spinS);
  E('circle', { r: 14, fill: '#0A2233', stroke: '#FFE45C', 'stroke-width': 3 }, spinS);
  T(corG, 185, 96, 'Southern Hemisphere', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(corG, 185, 126, '**CLOCKWISE**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(corG, 0, 174, 'Moving air is deflected by Earth’s rotation (to the right in the North)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* ---------- Season & Weakening ('season') ---------- */
  const seaCard = geoCard(d.fg, '**WHEN THEY FORM & WHY THEY DIE:**\n• About **80–90** tropical storms worldwide each year.\n• Peak in **late summer & autumn** when seas are warmest (North Atlantic season: **1 June–30 November**).\n• Over **land** or **cooler water**, warm-sea fuel cuts off → the storm **weakens**!', { w: 690, size: 26, tab: 'SEASON & FUEL CUT-OFF', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- Same Storm, Three Names ('names') ---------- */
  const nameG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, nameG);
  T(nameG, 0, -162, 'SAME STORM — DIFFERENT REGIONAL NAMES', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const regCols = [
    [-220, 'HURRICANE', 'North Atlantic,\nCaribbean &\nNE Pacific', GEO.coral],
    [0, 'TYPHOON', 'NW Pacific:\nPhilippines, China\n& Japan', GEO.amber],
    [220, 'CYCLONE', 'Indian Ocean &\nSouth Pacific /\nAustralia', GEO.sky],
  ].map(([rx, title, desc, col]) => {
    const rg = G(nameG); tr(rg, rx, 12);
    E('rect', { x: -102, y: -124, width: 204, height: 246, rx: 18, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3.5 }, rg);
    T(rg, 0, -68, title, { size: 25, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -62, y1: -44, x2: 62, y2: -44, stroke: col, 'stroke-width': 2.5, opacity: 0.6 }, rg);
    T(rg, 0, 2, desc, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 29 });
    return rg;
  });
  T(nameG, 0, 174, 'All three are intense spinning tropical low-pressure systems!', { size: 20, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* ---------- HERO: Animated Tropical Cyclone Cross-Section SVG ('eye' & 'eyewall') ---------- */
  const cycG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, cycG);
  T(cycG, 0, -200, 'TROPICAL STORM CROSS-SECTION (NOT TO SCALE)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Sky & warm ocean inside frame: x = -325..+325, y = -175..+185
  E('rect', { x: -325, y: -172, width: 650, height: 294, rx: 10, fill: linGrad('#0C2B42', '#173E5C', true) }, cycG);
  E('rect', { x: -325, y: 122, width: 650, height: 68, rx: 8, fill: linGrad('#0284C7', '#0369A1', true), stroke: '#38BDF8', 'stroke-width': 2 }, cycG);
  T(cycG, 0, 165, 'Warm ocean ≥ 26.5 °C (storm’s heat & moisture fuel)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Cloud structure: top outflow canopies + eyewalls + outer rain bands
  const cloudsG = G(cycG);
  // Outflow caps
  E('path', { d: 'M-255,-118 Q-170,-152 -42,-154 L-42,-130 Q-145,-128 -255,-118 Z', fill: '#CBD5E1', opacity: 0.85 }, cloudsG);
  E('path', { d: 'M255,-118 Q170,-152 42,-154 L42,-130 Q145,-128 255,-118 Z', fill: '#CBD5E1', opacity: 0.85 }, cloudsG);
  // Eyewall left & right (towering cumulonimbus)
  const ewL = E('path', { d: 'M-140,94 C-148,12 -128,-96 -74,-128 C-52,-140 -36,-126 -36,-102 L-36,94 Z', fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2.5 }, cloudsG);
  const ewR = E('path', { d: 'M140,94 C148,12 128,-96 74,-128 C52,-140 36,-126 36,-102 L36,94 Z', fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2.5 }, cloudsG);
  // Outer rain bands
  E('path', { d: 'M-258,94 C-264,40 -244,-14 -212,-18 C-180,-22 -164,26 -170,94 Z', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, cloudsG);
  E('path', { d: 'M258,94 C264,40 244,-14 212,-18 C180,-22 164,26 170,94 Z', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, cloudsG);
  E('path', { d: 'M-312,94 C-316,66 -304,42 -288,40 C-272,38 -264,66 -268,94 Z', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 1.5 }, cloudsG);
  E('path', { d: 'M312,94 C316,66 304,42 288,40 C272,38 264,66 268,94 Z', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 1.5 }, cloudsG);

  // Animated rain streaks under eyewall & rain bands
  const rainDrops = [];
  [-235, -210, -188, -118, -96, -74, -52, 52, 74, 96, 118, 188, 210, 235].forEach((rx, idx) => {
    rainDrops.push({ el: E('line', { x1: rx, y1: 96, x2: rx - 4, y2: 114, stroke: '#38BDF8', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, cycG), ph: (idx * 0.23) % 1 });
  });

  // Rising warm moist air arrows in eyewalls (red)
  const upL = arrow(cycG, -88, 82, -88, -86, { color: '#EF4444', width: 5, head: 15 });
  const upR = arrow(cycG, 88, 82, 88, -86, { color: '#EF4444', width: 5, head: 15 });
  const upOL = arrow(cycG, -214, 82, -214, 14, { color: '#FB923C', width: 4, head: 13 });
  const upOR = arrow(cycG, 214, 82, 214, 14, { color: '#FB923C', width: 4, head: 13 });

  // Sinking clear air in the Eye (dashed yellow arrow)
  const eyeHighlight = E('rect', { x: -34, y: -140, width: 68, height: 256, rx: 10, fill: 'rgba(255,228,92,0.16)', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, cycG);
  const sinkArr = arrow(cycG, 0, -112, 0, 82, { color: '#FFE45C', width: 4.5, head: 14 });
  // Outflow arrows at top & inflow at surface
  const outL = arrow(cycG, -48, -158, -190, -158, { color: '#BAE6FD', width: 4, head: 13 });
  const outR = arrow(cycG, 48, -158, 190, -158, { color: '#BAE6FD', width: 4, head: 13 });
  const inL = arrow(cycG, -295, 114, -148, 114, { color: '#FFE45C', width: 4, head: 13 });
  const inR = arrow(cycG, 295, 114, 148, 114, { color: '#FFE45C', width: 4, head: 13 });

  // Callout labels (carefully positioned so zero overlap!)
  const lblEye = chip(cycG, 'EYE: calm, sinking air (20–60 km)', { size: 18, fill: '#0F2B3C', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C', padX: 12, h: 32 });
  tr(lblEye, 0, -148);
  T(cycG, -250, -152, 'Outflow', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(cycG, 250, -152, 'Outflow', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const lblWall = chip(cycG, 'EYEWALL: strongest winds & rain', { size: 16, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF', padX: 10, h: 30 });
  tr(lblWall, 176, -72);
  const lblBand = T(cycG, -222, -40, 'Spiral rain\nbands', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });
  const lblFlip = T(cycG, 0, 218, '**Warning:** After the eye passes, the eyewall hits again from the opposite side!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('help') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('engine') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'happy', rain: 0.9 } } })
    .shot(at('coriolis') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.06, mood: 'smug', spin: true } } })
    .shot(at('season') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('names') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('eye') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('eyewall') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'shock' } } });

  d.pop(patG, at('patches') + 0.06, end('patches') + 0.2, 775, 380);
  d.pop(helpSteps, at('help') + 0.06, end('help') + 0.2, 775, 380);
  d.pop(engSteps, at('engine') + 0.06, end('engine') + 0.2, 775, 380);
  d.pop(corG, at('coriolis') + 0.06, end('coriolis') + 0.2, 780, 375);
  d.pop(seaCard, at('season') + 0.06, end('season') + 0.2, 775, 355);
  d.pop(nameG, at('names') + 0.06, end('names') + 0.2, 775, 375);
  d.pop(cycG, at('eye') + 0.06, end('eyewall') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    patchVerdicts.forEach((vg, i) => op(vg, P(t, mid('patches', 0.22 + i * 0.18), 0.25, pop)));
    helpSteps.step(P(t, at('help') + 0.1, Math.max(2, end('help') - at('help') - 0.4), linear) * 4.2);
    engSteps.step(P(t, at('engine') + 0.1, Math.max(2, end('engine') - at('engine') - 0.4), linear) * 4.2);
    tr(spinN, -185, -18, 1, (-t * 95) % 360);
    tr(spinS, 185, -18, 1, (t * 95) % 360);
    regCols.forEach((rg, i) => op(rg, P(t, mid('names', 0.18 + i * 0.22), 0.3, pop)));

    // Cross-section animations ('eye' -> 'eyewall')
    const pEye = P(t, at('eye') + 0.15, 0.9, easeOut);
    const pWall = P(t, at('eyewall') + 0.1, 0.9, easeOut);
    op(eyeHighlight, pEye * (t >= at('eyewall') ? 0.45 : 1));
    sinkArr.set(pEye); outL.set(pEye); outR.set(pEye); inL.set(pEye); inR.set(pEye);
    op(lblEye, P(t, mid('eye', 0.15), 0.35, pop));
    upL.set(pWall); upR.set(pWall); upOL.set(pWall); upOR.set(pWall);
    attr(ewL, 'stroke', t >= at('eyewall') ? '#FCA5A5' : '#E2E8F0');
    attr(ewR, 'stroke', t >= at('eyewall') ? '#FCA5A5' : '#E2E8F0');
    op(lblWall, P(t, mid('eyewall', 0.12), 0.35, pop));
    op(lblBand, P(t, mid('eyewall', 0.38), 0.35, linear));
    op(lblFlip, P(t, mid('eyewall', 0.62), 0.35, linear));
    rainDrops.forEach(rd => {
      const f = (t * 1.4 + rd.ph) % 1;
      rd.el.setAttribute('transform', `translate(${(-f * 4).toFixed(1)} ${(f * 10).toFixed(1)})`);
      op(rd.el, Math.sin(f * Math.PI) * (t >= at('eyewall') ? 1 : 0.45));
    });
  };
});
