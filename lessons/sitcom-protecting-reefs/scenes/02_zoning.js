/* Scene 2: Zoning the Marine Park.
   GBRMPA + town-plan intro, 2004 rezoning bar jump (4.5% -> 33%, 7.3x, ~114,000 km², >150x Singapore),
   Showpiece: Custom animated GBR Schematic Zoning Map (Queensland coast, Light Blue General Use, Dark Blue Habitat Protection,
   Yellow Conservation Park, Green Marine National Park no-take, Orange Scientific Research, Pink Preservation, Olive Buffer note,
   coral reefs, colour legend, and Wei Ling's family boat snorkel/fishing check), plus Parrotfish & Spillover (Apo Island). */
scene('zoning', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas');

  /* ---------- GBRMPA & Zoning intro ('gbrmpa') ---------- */
  const gbrmpaCard = geoCard(d.fg, '**GBRMPA** (Great Barrier Reef Marine Park Authority, **1975**) + **Queensland Government**\n\n**Zoning** = dividing **344,000 km²** of sea into colour-coded zones with different rules — like a **town plan** separating homes from factories!', { w: 675, size: 28, tab: 'HOW ZONING WORKS', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- 2004 Rezoning Jump Visual ('jump') ---------- */
  const jumpG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, jumpG);
  T(jumpG, 0, -182, 'THE 2004 REZONING — GREEN NO-TAKE ZONES', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Bar 1: Before 2004 (4.5%)
  T(jumpG, -295, -108, 'Before 2004:', { size: 23, weight: 800, fill: '#94A3B8' });
  E('rect', { x: -120, y: -134, width: 410, height: 40, rx: 10, fill: '#0F2B3C', stroke: '#334155', 'stroke-width': 2 }, jumpG);
  const barOld = E('rect', { x: -120, y: -134, width: 38, height: 40, rx: 10, fill: '#22C55E' }, jumpG);
  T(jumpG, -70, -106, '~4.5%', { size: 24, weight: 800, fill: '#86EFAC' });
  // Bar 2: After 2004 (33%)
  T(jumpG, -295, -36, 'Since 2004:', { size: 23, weight: 800, fill: '#FFFFFF' });
  E('rect', { x: -120, y: -62, width: 410, height: 40, rx: 10, fill: '#0F2B3C', stroke: '#22C55E', 'stroke-width': 2.5 }, jumpG);
  const barNew = E('rect', { x: -120, y: -62, width: 0, height: 40, rx: 10, fill: '#4ADE80' }, jumpG);
  const pctNew = T(jumpG, 174, -34, '~33%', { size: 26, weight: 800, anchor: 'start', fill: '#FFE45C' });
  // Maths readout boxes
  const math1 = G(jumpG); tr(math1, -162, 74);
  E('rect', { x: -145, y: -62, width: 290, height: 124, rx: 16, fill: 'rgba(15,43,60,0.94)', stroke: GEO.gold, 'stroke-width': 3 }, math1);
  T(math1, 0, -14, '7.3× BIGGER', { size: 32, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(math1, 0, 24, '33 ÷ 4.5 = 7.33… → 7.3', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const math2 = G(jumpG); tr(math2, 162, 74);
  E('rect', { x: -145, y: -62, width: 290, height: 124, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, math2);
  T(math2, 0, -14, '~114,000 km²', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(math2, 0, 20, '344,000 × 0.33 = 113,520', { size: 18, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });
  T(math2, 0, 44, '> 150× Singapore!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  /* ---------- Showpiece: Custom GBR Schematic Zoning Map ('grnpink', 'others', 'weiling') ---------- */
  const zMap = G(d.fg);
  E('rect', { x: -355, y: -248, width: 710, height: 496, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, zMap);
  T(zMap, 0, -206, 'GBR MARINE PARK ZONING MAP (SCHEMATIC)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Schematic map canvas on left: x -330..+20, y -182..+188 (350 × 370)
  const zx = -330, zy = -182, zw = 345, zh = 365;
  // Light Blue General Use base
  const zLightBlue = E('rect', { x: zx + 62, y: zy, width: zw - 62, height: zh, fill: '#BAE6FD', stroke: '#334155', 'stroke-width': 2 }, zMap);
  // Dark Blue Habitat Protection band near coast
  const zDarkBlue = E('rect', { x: zx + 62, y: zy, width: 108, height: zh, fill: '#3B82F6', opacity: 0.62 }, zMap);
  // Two Green Marine National Park (No-take) zones
  const zGreen1 = E('rect', { x: zx + 186, y: zy + 24, width: 92, height: 105, fill: '#4ADE80', stroke: '#0F172A', 'stroke-width': 2.5 }, zMap);
  const zGreen2 = E('rect', { x: zx + 206, y: zy + 210, width: 122, height: 112, fill: '#4ADE80', stroke: '#0F172A', 'stroke-width': 2.5 }, zMap);
  // Yellow Conservation Park zone
  const zYellow = E('rect', { x: zx + 86, y: zy + 178, width: 76, height: 74, fill: '#FDE047', stroke: '#0F172A', 'stroke-width': 2.5 }, zMap);
  // Pink Preservation zone
  const zPink = E('rect', { x: zx + 286, y: zy + 46, width: 48, height: 50, fill: '#F9A8D4', stroke: '#0F172A', 'stroke-width': 2.5 }, zMap);
  // Orange Scientific Research zone
  const zOrange = E('rect', { x: zx + 94, y: zy + 36, width: 58, height: 42, fill: '#FDBA74', stroke: '#0F172A', 'stroke-width': 2.5 }, zMap);
  // Olive Buffer strip beside green2
  const zOlive = E('rect', { x: zx + 180, y: zy + 210, width: 26, height: 112, fill: '#84CC16', stroke: '#0F172A', 'stroke-width': 2 }, zMap);
  // Coral reef ovals inside zones
  [[232, 76, 24, 12], [267, 266, 34, 15], [124, 215, 20, 10], [310, 71, 13, 8], [264, 168, 22, 10], [123, 57, 14, 7]].forEach(([rx, ry, a, b]) => {
    E('ellipse', { cx: zx + rx, cy: zy + ry, rx: a, ry: b, fill: '#FECACA', stroke: '#991B1B', 'stroke-width': 1.8 }, zMap);
  });
  // Queensland coast on left
  E('path', { d: `M${zx},${zy} L${zx + 62},${zy} Q${zx + 82},${zy + 95} ${zx + 66},${zy + 185} Q${zx + 54},${zy + 275} ${zx + 72},${zy + zh} L${zx},${zy + zh} Z`, fill: '#BBF7D0', stroke: '#065F46', 'stroke-width': 2 }, zMap);
  const qLbl = T(zMap, zx + 32, zy + 182, 'Queensland coast', { size: 19, weight: 800, anchor: 'middle', fill: '#064E3B', font: FB });
  qLbl.setAttribute('transform', `rotate(-90 ${zx + 32} ${zy + 182})`);
  T(zMap, zx + zw - 10, zy + zh - 12, 'Open sea →', { size: 16, weight: 800, anchor: 'end', fill: '#0F172A', font: FB });

  // Highlight rings for Green & Pink ('grnpink')
  const hlGreen = E('rect', { x: zx + 182, y: zy + 20, width: 100, height: 113, rx: 6, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, zMap);
  const hlPink = E('rect', { x: zx + 282, y: zy + 42, width: 56, height: 58, rx: 6, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, zMap);

  // Colour-coded Legend on right side of zMap (x +32..+335)
  const lx = 34;
  const legItems = [
    ['#4ADE80', 'Green · Marine Nat. Park', 'No-take (snorkel OK, no fish)'],
    ['#F9A8D4', 'Pink · Preservation', 'No entry without permit'],
    ['#FDBA74', 'Orange · Scientific Res.', 'Mainly for research'],
    ['#84CC16', 'Olive · Buffer', 'Open-water trolling only'],
    ['#FDE047', 'Yellow · Conservation', 'Limited (1 line, 1 hook)'],
    ['#3B82F6', 'Dark blue · Habitat Prot.', 'Fishing OK, NO trawling'],
    ['#BAE6FD', 'Light blue · General Use', 'Trawling & shipping OK'],
  ].map(([col, title, desc], i) => {
    const r = G(zMap); tr(r, lx, -162 + i * 48);
    E('rect', { x: 0, y: -15, width: 22, height: 22, rx: 4, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, r);
    T(r, 32, -2, title, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(r, 32, 18, desc, { size: 15, weight: 700, fill: '#BAE6FD', font: FB });
    return r;
  });

  // Bottom bar inside zMap: switches between mnemonic ('grnpink') and Wei Ling's test ('weiling')
  const mnemBar = chip(zMap, 'Green = Grab nothing   ·   Pink = Please keep out!', { size: 20, fill: '#0F332B', stroke: GEO.emerald, color: '#FFE45C', padX: 20 });
  tr(mnemBar, 0, 212);

  const weiBar = G(zMap); tr(weiBar, 0, 212);
  E('rect', { x: -332, y: -26, width: 664, height: 52, rx: 14, fill: '#1E293B', stroke: GEO.sky, 'stroke-width': 2.5 }, weiBar);
  T(weiBar, 0, 7, '**Snorkel:** Green/Yel/Blue (not Pink) · **1-Line Fish:** Yel/Blue (**NO Green!**)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Wei Ling floating zone badges on map (zero overlap!)
  const badgeG = G(zMap);
  const mkB = (x, y, txt, bg) => { const c = chip(badgeG, txt, { size: 14, fill: bg, stroke: '#FFFFFF', sw: 2, color: '#FFFFFF', padX: 8, h: 26 }); tr(c, zx + x, zy + y); return c; };
  mkB(267, 296, 'Snorkel ✔ No Fish ✗', '#15803D');
  mkB(302, 71, 'NO ENTRY', '#BE185D');
  mkB(124, 215, 'Both ✔', '#A16207');
  mkB(232, 168, 'Both ✔', '#0369A1');

  /* ---------- Spillover & Parrotfish Card ('why') ---------- */
  const whyG = geoSteps(d.fg, 'WHY NO-TAKE ZONES HELP CORAL & FISHERS', [
    '**Parrotfish** graze seaweed off young coral',
    'Protected fish grow **bigger** & lay more **eggs**',
    'Larvae drift out (**spillover**) to fished zones',
    'Proven at **Apo Island, Philippines** (1980s)!',
  ], { w: 700, stroke: GEO.emerald });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('jump') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('grnpink') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.95, mood: 'smug' } } })
    .shot(at('others') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('weiling') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } });

  d.pop(gbrmpaCard, at('gbrmpa') + 0.05, end('gbrmpa') + 0.2, 775, 365);
  d.pop(jumpG, at('jump') + 0.05, end('jump') + 0.2, 775, 380);
  d.pop(whyG, at('why') + 0.05, end('why') + 0.3, 775, 385);

  return t => {
    d.upd(t);
    // 2004 bar animation
    const pBar = P(t, mid('jump', 0.14), 0.7, easeOut);
    attr(barNew, 'width', lerp(38, 280, pBar));
    op(pctNew, pBar);
    op(math1, P(t, mid('jump', 0.40), 0.35, pop));
    op(math2, P(t, mid('jump', 0.62), 0.35, pop));

    // Zoning map across grnpink..weiling
    const mVis = win(t, at('grnpink') - 0.05, end('weiling') + 0.2, 0.22);
    op(zMap, mVis);
    if (mVis > 0) {
      tr(zMap, 775, 385, 0.98);
      const inGP = t >= at('grnpink') - 0.05 && t < at('others') - 0.05;
      const inOth = t >= at('others') - 0.05 && t < at('weiling') - 0.05;
      const inWei = t >= at('weiling') - 0.05;
      op(hlGreen, inGP ? 0.55 + 0.45 * wave(t, 1.0) : 0);
      op(hlPink, inGP && t >= mid('grnpink', 0.45) ? 0.55 + 0.45 * wave(t, 1.0) : 0);
      legItems.forEach((r, i) => {
        const hi = (inGP && i < 2) || (inOth && i >= 2) || inWei;
        op(r, hi ? 1 : 0.38);
      });
      op(mnemBar, inGP ? P(t, mid('grnpink', 0.65), 0.3, pop) : (inOth ? 0.5 : 0));
      op(weiBar, inWei ? P(t, at('weiling') + 0.08, 0.3, pop) : 0);
      op(badgeG, inWei ? P(t, mid('weiling', 0.28), 0.35, pop) : 0);
      // subtle dim of non-highlighted zones during others
      op(zLightBlue, 1); op(zDarkBlue, 0.62); op(zGreen1, 1); op(zGreen2, 1); op(zYellow, 1); op(zPink, 1); op(zOrange, 1); op(zOlive, 1);
    }

    // Spillover steps
    if (t >= at('why') - 0.1) {
      whyG.step(1 + clamp((t - at('why')) / Math.max(1, end('why') - at('why')) * 4.5, 0, 4));
    }
  };
});
