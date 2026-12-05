/* Scene 1: What is a coral reef?
   Showpiece 1: Custom animated SVG coral polyp + zooxanthellae symbiosis cutaway (tentacles, stinging cells,
   mouth, gut, drifting zooplankton, calcium carbonate limestone cup on older reef skeletons, sun rays & sugar transfer).
   Showpiece 2: Custom animated SVG Darwin's subsidence sequence (Fringing -> Barrier -> Atoll, F -> B -> A)
   plus 4 mm/yr -> 250 yrs calculation and 1950s Enewetak Atoll >1,000 m limestone drill proof. */
scene('polyps', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas');

  /* ---------- SHOWPIECE 1: Coral Polyp + Zooxanthellae Symbiosis Cutaway ---------- */
  const polypG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, polypG);
  T(polypG, 0, -200, 'CORAL POLYP & ZOOXANTHELLAE (CUT-AWAY · ~FEW MM)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });

  // sunlit ocean window behind polyp
  E('rect', { x: -325, y: -178, width: 650, height: 344, rx: 14, fill: linGrad('#075985', '#0B2F4A', true), stroke: '#1E4A66', 'stroke-width': 2 }, polypG);

  // sun rays for zooxanthellae beat
  const sunRays = G(polypG);
  [[-120, -178, -60, -25], [-40, -178, -10, -20], [40, -178, 15, -20], [120, -178, 65, -25]].forEach(([x1, y1, x2, y2]) => {
    E('polygon', { points: `${x1 - 14},${y1} ${x1 + 14},${y1} ${x2 + 24},${y2} ${x2 - 24},${y2}`, fill: '#FFE45C', opacity: 0.16 }, sunRays);
  });

  // older reef limestone base
  E('rect', { x: -200, y: 120, width: 400, height: 34, rx: 6, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 2.5 }, polypG);
  T(polypG, 0, 143, 'Older limestone skeletons build up the reef', { size: 17, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });

  // calcium carbonate limestone cup (glows during 'cup')
  const cupEl = E('path', { d: 'M-82,36 L-82,120 L82,120 L82,36 L62,36 L62,102 L-62,102 L-62,36 Z', fill: '#E2E8F0', stroke: '#334155', 'stroke-width': 3 }, polypG);
  const cupGlow = E('path', { d: 'M-82,36 L-82,120 L82,120 L82,36 L62,36 L62,102 L-62,102 L-62,36 Z', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6 }, polypG);

  // waving tentacles (6)
  const tentPaths = [
    [-46, -42, -88, -80, -106, -124],
    [-28, -48, -54, -92, -62, -138],
    [-10, -50, -18, -98, -18, -142],
    [10, -50, 18, -98, 18, -142],
    [28, -48, 54, -92, 62, -138],
    [46, -42, 88, -80, 106, -124],
  ];
  const tents = tentPaths.map(([x0, y0, cx, cy, x1, y1]) =>
    E('path', { d: `M${x0},${y0} Q${cx},${cy} ${x1},${y1}`, fill: 'none', stroke: '#F59E0B', 'stroke-width': 11, 'stroke-linecap': 'round' }, polypG)
  );
  // drifting zooplankton dots near tentacles
  const plankton = [[-132, -105], [-90, -144], [92, -142], [136, -98]].map(([px, py]) => {
    const pg = G(polypG); tr(pg, px, py);
    E('circle', { r: 6, fill: '#BAE6FD', stroke: '#FFFFFF', 'stroke-width': 1.5 }, pg);
    E('path', { d: 'M-6,0 L-12,-4 M-6,0 L-12,4', stroke: '#BAE6FD', 'stroke-width': 1.5 }, pg);
    return { pg, px, py };
  });

  // soft polyp tissue body + gut + mouth
  E('path', { d: 'M-58,100 L-58,-34 Q-58,-52 -38,-52 L38,-52 Q58,-52 58,-34 L58,100 Z', fill: '#FDE68A', stroke: '#92400E', 'stroke-width': 3 }, polypG);
  E('ellipse', { cx: 0, cy: 36, rx: 28, ry: 48, fill: '#FFF7ED', stroke: '#B45309', 'stroke-width': 2 }, polypG);
  E('rect', { x: -7, y: -52, width: 14, height: 24, rx: 4, fill: '#92400E' }, polypG);

  // microscopic zooxanthellae algae inside tissue walls
  const algaeCoords = [
    [-46, -24], [-44, 0], [-46, 26], [-44, 52], [-44, 78], [-24, -36],
    [46, -24], [44, 0], [46, 26], [44, 52], [44, 78], [24, -36],
  ];
  const algae = algaeCoords.map(([ax, ay]) =>
    E('circle', { cx: ax, cy: ay, r: 6.5, fill: '#84CC16', stroke: '#365314', 'stroke-width': 2 }, polypG)
  );
  const algaeHalo = E('ellipse', { cx: 0, cy: 20, rx: 72, ry: 72, fill: glow('#A3E635'), opacity: 0.45 }, polypG);

  // clean left & right callout labels inside ocean window
  const lblPoly = G(polypG);
  E('line', { x1: -102, y1: -116, x2: -158, y2: -124, stroke: '#FFE45C', 'stroke-width': 2 }, lblPoly);
  T(lblPoly, -166, -128, 'Tentacles +', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
  T(lblPoly, -166, -106, 'stinging cells', { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });

  E('line', { x1: -26, y1: 30, x2: -158, y2: 30, stroke: '#BAE6FD', 'stroke-width': 2 }, lblPoly);
  T(lblPoly, -166, 26, 'Gut (stomach)', { size: 18, weight: 800, anchor: 'end', fill: '#BAE6FD', font: FB });
  T(lblPoly, -166, 48, 'digests plankton', { size: 17, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });

  E('line', { x1: 8, y1: -44, x2: 150, y2: -124, stroke: '#FFE45C', 'stroke-width': 2 }, lblPoly);
  T(lblPoly, 158, -118, 'Central mouth', { size: 18, weight: 800, fill: '#FFE45C', font: FB });

  const lblCup = G(polypG);
  E('line', { x1: 84, y1: 86, x2: 150, y2: 86, stroke: '#E2E8F0', 'stroke-width': 2 }, lblCup);
  T(lblCup, 158, 80, 'Limestone cup', { size: 18, weight: 800, fill: '#FFFFFF', font: FB });
  T(lblCup, 158, 102, '(calcium carbonate)', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });

  const lblZoox = G(polypG);
  E('line', { x1: 52, y1: 0, x2: 150, y2: -14, stroke: '#A3E635', 'stroke-width': 2.5 }, lblZoox);
  T(lblZoox, 158, -20, 'Zooxanthellae', { size: 19, weight: 800, fill: '#A3E635', font: FB });
  T(lblZoox, 158, 2, 'algae in tissue', { size: 17, weight: 700, fill: '#ECFCCB', font: FB });
  T(lblZoox, 158, 24, '→ up to 90% food!', { size: 17, weight: 800, fill: '#FFE45C', font: FB });

  // bottom footer strip inside polypG (switches message by beat)
  const footPolyp = T(polypG, 0, 212, 'Soft animal (polyp) — catches tiny zooplankton at night', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const footCup = T(polypG, 0, 212, 'Dissolved calcium + carbonate → hard limestone colony', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const footSym = T(polypG, 0, 212, 'SYMBIOSIS: Algae give food & colour ↔ Coral gives shelter & CO₂', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  /* ---------- Growth Rate Worked Example ('slow') ---------- */
  const slowG = G(d.fg);
  E('rect', { x: -335, y: -205, width: 670, height: 410, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, slowG);
  T(slowG, 0, -152, 'HOW SLOWLY DO CORAL REEFS GROW?', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const sRow1 = G(slowG); tr(sRow1, 0, -78);
  E('rect', { x: -295, y: -30, width: 590, height: 58, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.sky, 'stroke-width': 2.5 }, sRow1);
  T(sRow1, 0, 8, 'Growth rate ≈ **4 mm/year**   ·   Convert: **1 m = 1,000 mm**', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  const sRow2 = G(slowG); tr(sRow2, 0, 2);
  E('rect', { x: -295, y: -30, width: 590, height: 58, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.teal, 'stroke-width': 2.5 }, sRow2);
  T(sRow2, 0, 8, 'Years = **1,000 mm ÷ 4 mm/year**', { size: 26, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  const sAns = G(slowG); tr(sAns, 0, 108);
  E('rect', { x: -290, y: -56, width: 580, height: 112, rx: 18, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 4 }, sAns);
  T(sAns, 0, 6, '250 YEARS', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sAns, 0, 40, 'to build just 1 metre — damage takes ages to repair!', { size: 19, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* ---------- Three Reef Types ('types') ---------- */
  const typesG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, typesG);
  T(typesG, 0, -188, 'THREE TYPES OF CORAL REEF', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const typeRows = [
    ['FRINGING REEF', 'Hugs the shore (little or no lagoon)', 'Red Sea coast · Singapore’s Southern Islands', GEO.rose],
    ['BARRIER REEF', 'Offshore behind a wide, deep **lagoon**', 'Great Barrier Reef (Australia) · Belize Barrier Reef', GEO.sky],
    ['ATOLL', 'Ring of reef around a lagoon · **NO central island**', 'The Maldives · Bikini Atoll', GEO.emerald],
  ].map(([name, desc, ex, col], i) => {
    const r = G(typesG); tr(r, 0, -104 + i * 130);
    E('rect', { x: -322, y: -52, width: 644, height: 108, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, -16, name, { size: 24, weight: 800, fill: col });
    T(r, -298, 16, desc, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(r, -298, 44, 'Examples: ' + ex, { size: 19, weight: 600, fill: '#BAE6FD', font: FB });
    return r;
  });

  /* ---------- SHOWPIECE 2: Darwin's Subsidence Theory (1842) — F -> B -> A ---------- */
  const darwinG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, darwinG);
  T(darwinG, 0, -198, 'DARWIN’S SUBSIDENCE THEORY (1842) · F → B → A', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  const drawStage = (cx, stageTitle, tagCol, volTopY, hasLand, reefShape, subLabel) => {
    const sg = G(darwinG); tr(sg, cx, 10);
    // panel card
    E('rect', { x: -102, y: -175, width: 204, height: 345, rx: 14, fill: '#0C2438', stroke: tagCol, 'stroke-width': 3 }, sg);
    T(sg, 0, -142, stageTitle, { size: 21, weight: 800, anchor: 'middle', fill: tagCol });
    // sky & ocean box
    E('rect', { x: -92, y: -120, width: 184, height: 84, fill: '#1E3A5F' }, sg);
    E('rect', { x: -92, y: -36, width: 184, height: 140, fill: '#0284C7' }, sg);
    // submerged volcanic cone
    E('path', { d: `M-86,104 L-26,${volTopY} L0,${volTopY - 12} L26,${volTopY} L86,104 Z`, fill: '#64748B', stroke: '#1E293B', 'stroke-width': 2 }, sg);
    if (hasLand) {
      // green island cap above sea level (y = -36)
      const ratio = (-36 - (volTopY - 12)) / (104 - (volTopY - 12));
      const halfW = Math.max(18, 86 * ratio);
      E('path', { d: `M${-halfW.toFixed(1)},-36 L-26,${volTopY} L0,${volTopY - 12} L26,${volTopY} L${halfW.toFixed(1)},-36 Z`, fill: '#22C55E', stroke: '#14532D', 'stroke-width': 2 }, sg);
    }
    // coral reef pillars
    reefShape(sg);
    // sea level line
    E('line', { x1: -92, y1: -36, x2: 92, y2: -36, stroke: '#E0F2FE', 'stroke-width': 2.5 }, sg);
    // caption lines at bottom
    subLabel.forEach((ln, k) => T(sg, 0, 128 + k * 24, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return sg;
  };

  const st1 = drawStage(-228, '1. FRINGING', GEO.rose, -74, true, g => {
    E('path', { d: 'M-56,-38 L-34,-38 L-42,-14 L-60,-18 Z', fill: '#FB7185', stroke: '#881337', 'stroke-width': 1.5 }, g);
    E('path', { d: 'M34,-38 L56,-38 L60,-18 L42,-14 Z', fill: '#FB7185', stroke: '#881337', 'stroke-width': 1.5 }, g);
    T(g, 0, -56, 'island', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, 0, 44, 'volcano', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  }, ['Reef grows right', 'at the shore']);

  const st2 = drawStage(0, '2. BARRIER', GEO.sky, -50, true, g => {
    E('path', { d: 'M-82,-38 L-64,-38 L-64,66 L-82,92 Z', fill: '#FB7185', stroke: '#881337', 'stroke-width': 1.5 }, g);
    E('path', { d: 'M64,-38 L82,-38 L82,92 L64,66 Z', fill: '#FB7185', stroke: '#881337', 'stroke-width': 1.5 }, g);
    T(g, -42, -52, 'lagoon', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    E('line', { x1: -44, y1: -46, x2: -48, y2: -22, stroke: '#FFE45C', 'stroke-width': 2 }, g);
    T(g, 0, 48, 'sinking', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  }, ['Island subsides;', 'lagoon opens up']);

  const st3 = drawStage(228, '3. ATOLL', GEO.emerald, 14, false, g => {
    E('path', { d: 'M-80,-38 L-62,-38 L-62,68 L-80,92 Z', fill: '#FB7185', stroke: '#881337', 'stroke-width': 1.5 }, g);
    E('path', { d: 'M62,-38 L80,-38 L80,92 L62,68 Z', fill: '#FB7185', stroke: '#881337', 'stroke-width': 1.5 }, g);
    T(g, 0, -10, 'lagoon', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(g, 0, 56, 'sunken', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(g, 0, 74, 'volcano', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  }, ['Island vanishes;', 'ring of reef left']);

  const darArr1 = arrow(darwinG, -124, 10, -104, 10, { color: '#FFE45C', width: 4, head: 13 });
  const darArr2 = arrow(darwinG, 104, 10, 124, 10, { color: '#FFE45C', width: 4, head: 13 });
  T(darwinG, 0, 214, 'Coral grows upwards towards sunlight as the volcano slowly sinks!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 1950s Enewetak Atoll Drill Proof ('drill') ---------- */
  const drillStat = geoStat(d.fg, '> 1,000 m', '1950s Enewetak Atoll drill holes: reef limestone above volcanic rock!', { w: 660, size: 60, tab: 'PROOF FOR DARWIN', tabCol: '#0F766E', stroke: GEO.emerald });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('cup') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('slow') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.04, mood: 'shock' } } })
    .shot(at('zoox') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('types') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('darwin') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('drill') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.04, mood: 'smug' } } });

  d.pop(slowG, at('slow') + 0.06, end('slow') + 0.2, 785, 375);
  d.pop(typesG, at('types') + 0.06, end('types') + 0.2, 775, 385);
  d.pop(darwinG, at('darwin') + 0.06, end('darwin') + 0.2, 775, 385);
  d.pop(drillStat, at('drill') + 0.06, end('drill') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    // polyp cutaway visible during polyp..cup and zoox
    const p1 = win(t, at('polyp') - 0.05, end('cup') + 0.2, 0.22);
    const p2 = win(t, at('zoox') - 0.05, end('zoox') + 0.2, 0.22);
    const pVis = Math.max(p1, p2);
    op(polypG, pVis);
    if (pVis > 0) {
      tr(polypG, 775, 385, 0.97);
      const inPolyp = t < at('cup') - 0.05;
      const inCup = t >= at('cup') - 0.05 && t <= end('cup') + 0.2;
      const inZoox = p2 > 0.2;
      // gentle tentacle sway
      tents.forEach((el, i) => {
        const [x0, y0, cx, cy, x1, y1] = tentPaths[i];
        const sw = Math.sin(t * 2.4 + i * 0.9) * 8;
        attr(el, 'd', `M${x0},${y0} Q${(cx + sw * 0.5).toFixed(1)},${cy} ${(x1 + sw).toFixed(1)},${y1}`);
      });
      // plankton drift during polyp
      plankton.forEach(({ pg, px, py }, i) => {
        op(pg, inPolyp ? 0.95 : 0.25);
        tr(pg, px + Math.sin(t * 1.8 + i) * 10, py + Math.cos(t * 1.5 + i) * 7);
      });
      // limestone cup glow during cup
      op(cupGlow, inCup ? 0.55 + 0.45 * wave(t, 0.9) : 0);
      op(lblCup, inCup || inZoox ? 1 : 0.45);
      op(lblPoly, inPolyp ? 1 : 0.45);
      // zooxanthellae glow + sun rays during zoox
      op(sunRays, inZoox ? P(t, at('zoox') + 0.1, 0.4, linear) : 0);
      op(algaeHalo, inZoox ? 0.45 + 0.35 * wave(t, 1.1) : 0);
      op(lblZoox, inZoox ? P(t, mid('zoox', 0.15), 0.3, linear) : 0.2);
      algae.forEach((a, i) => {
        attr(a, 'r', inZoox ? 7 + 1.5 * wave(t, 0.9, i * 0.15) : 5.5);
        attr(a, 'fill', inZoox ? '#BEF264' : '#84CC16');
      });
      op(footPolyp, inPolyp ? 1 : 0);
      op(footCup, inCup ? 1 : 0);
      op(footSym, inZoox ? 1 : 0);
    }
    // growth calculation steps
    op(sRow1, P(t, at('slow') + 0.12, 0.3, pop));
    op(sRow2, P(t, mid('slow', 0.35), 0.3, pop));
    op(sAns, P(t, mid('slow', 0.58), 0.35, pop));
    // 3 reef types sequential reveal
    typeRows.forEach((r, i) => op(r, P(t, mid('types', 0.05 + i * 0.28), 0.3, pop)));
    // Darwin 3 stages sequential reveal
    op(st1, P(t, mid('darwin', 0.28), 0.35, pop));
    op(darArr1, P(t, mid('darwin', 0.48), 0.25, linear));
    op(st2, P(t, mid('darwin', 0.52), 0.35, pop));
    op(darArr2, P(t, mid('darwin', 0.72), 0.25, linear));
    op(st3, P(t, mid('darwin', 0.76), 0.35, pop));
  };
});
