/* Scene 1: What is an adaptation?
   Custom SVG Surface-Area-to-Volume Ear-Size Comparison (Fennec fox 15 cm blood-vessel radiator ears vs Arctic fox
   small rounded ears inside thick fur), Natural Selection definition, Has/Does/Inside 3-type matrix, Worked sorting
   check, 4 Extreme Challenges grid, Singapore Sungei Buloh mangroves, and 4-step exam survival chain. */
scene('basics', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('monsoon'); d.who('atlas');

  /* ---------- 1. Custom SVG: Surface-Area-to-Volume Ear-Size Comparison ('ears') ---------- */
  const earG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, earG);
  T(earG, 0, -200, 'SURFACE AREA MATTERS: EARS AS RADIATORS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Left box: Fennec fox (Sahara)
  const fxL = G(earG); tr(fxL, -168, 12);
  E('rect', { x: -162, y: -186, width: 324, height: 400, rx: 16, fill: 'rgba(245,158,11,0.16)', stroke: GEO.amber, 'stroke-width': 3 }, fxL);
  T(fxL, 0, -152, 'FENNEC FOX (Sahara)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Huge ears with red blood vessels
  E('polygon', { points: '-32,-12 -96,-132 -4,-28', fill: '#F5DEB3', stroke: '#1E293B', 'stroke-width': 3 }, fxL);
  E('polygon', { points: '32,-12 96,-132 4,-28', fill: '#F5DEB3', stroke: '#1E293B', 'stroke-width': 3 }, fxL);
  E('polygon', { points: '-28,-18 -80,-108 -10,-28', fill: '#FECACA' }, fxL);
  E('polygon', { points: '28,-18 80,-108 10,-28', fill: '#FECACA' }, fxL);
  // Blood vessel branching lines inside ears
  const vessels = E('path', { d: 'M-30,-28 L-66,-94 M-46,-56 L-34,-76 M30,-28 L66,-94 M46,-56 L34,-76', fill: 'none', stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, fxL);
  // Head
  E('ellipse', { cx: 0, cy: 14, rx: 44, ry: 36, fill: '#F5DEB3', stroke: '#1E293B', 'stroke-width': 3 }, fxL);
  E('circle', { cx: -16, cy: 6, r: 4.5, fill: '#1E293B' }, fxL);
  E('circle', { cx: 16, cy: 6, r: 4.5, fill: '#1E293B' }, fxL);
  E('ellipse', { cx: 0, cy: 32, rx: 16, ry: 10, fill: '#FFF7ED', stroke: '#1E293B', 'stroke-width': 2 }, fxL);
  E('circle', { cx: 0, cy: 27, r: 4.5, fill: '#1E293B' }, fxL);
  // Animated heat arrows radiating outward
  const heatL = heatWaves(fxL, { n: 2, h: 42, spacing: 14, color: '#EF4444', width: 4 }); tr(heatL, -112, -52, 0.9, -48);
  const heatR = heatWaves(fxL, { n: 2, h: 42, spacing: 14, color: '#EF4444', width: 4 }); tr(heatR, 112, -52, 0.9, 48);
  T(fxL, -116, -98, 'HEAT', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fxL, 116, -98, 'HEAT', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Annotation lines
  T(fxL, 0, 82, 'Huge thin ears (~15 cm)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fxL, 0, 110, 'Many blood vessels near skin', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(fxL, 0, 138, '+ hears prey under sand', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  E('rect', { x: -144, y: 154, width: 288, height: 42, rx: 10, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 2 }, fxL);
  T(fxL, 0, 181, 'BIG surface area → LOSES heat', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right box: Arctic fox (Tundra)
  const fxR = G(earG); tr(fxR, 168, 12);
  E('rect', { x: -162, y: -186, width: 324, height: 400, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: GEO.sky, 'stroke-width': 3 }, fxR);
  T(fxR, 0, -152, 'ARCTIC FOX (Tundra)', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Dashed thick fur insulating halo
  const furHalo = E('circle', { cx: 0, cy: -8, r: 64, fill: 'rgba(224,242,254,0.18)', stroke: '#7DD3FC', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, fxR);
  // Small rounded ears
  E('ellipse', { cx: -28, cy: -58, rx: 13, ry: 15, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 3 }, fxR);
  E('ellipse', { cx: 28, cy: -58, rx: 13, ry: 15, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 3 }, fxR);
  E('circle', { cx: 0, cy: -8, r: 46, fill: '#F8FAFC', stroke: '#1E293B', 'stroke-width': 3 }, fxR);
  E('circle', { cx: -15, cy: -14, r: 4.5, fill: '#1E293B' }, fxR);
  E('circle', { cx: 15, cy: -14, r: 4.5, fill: '#1E293B' }, fxR);
  E('ellipse', { cx: 0, cy: 10, rx: 14, ry: 9, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 2 }, fxR);
  E('circle', { cx: 0, cy: 6, r: 4.5, fill: '#1E293B' }, fxR);
  T(fxR, 0, 82, 'Small, rounded ears', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fxR, 0, 110, 'Compact head + short muzzle', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(fxR, 0, 138, 'Thick fur traps warm air', { size: 19, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });
  E('rect', { x: -144, y: 154, width: 288, height: 42, rx: 10, fill: 'rgba(14,165,233,0.28)', stroke: '#38BDF8', 'stroke-width': 2 }, fxR);
  T(fxR, 0, 181, 'SMALL surface area → KEEPS heat', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  /* ---------- 2. Definition + Natural Selection ('def') ---------- */
  const defCard = geoCard(d.fg, '**ADAPTATION:** an **inherited** feature that helps a living thing survive and reproduce in its environment.\n\nBuilt over **many generations** by **natural selection** — helpful traits survive and get passed on.\n**An individual animal CANNOT decide to adapt!**', { w: 680, size: 28, tab: 'KEY DEFINITION', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- 3. Three Types: Has, Does, Inside ('types') ---------- */
  const typesG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, typesG);
  T(typesG, 0, -176, 'THREE TYPES: HAS · DOES · INSIDE', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const typeRows = [
    ['STRUCTURAL', 'What it HAS (body part)', 'Cactus spines · polar bear blubber · big ears', GEO.sky],
    ['BEHAVIOURAL', 'What it DOES (action)', 'Nocturnal hunting · emperor penguins huddling', GEO.amber],
    ['PHYSIOLOGICAL', 'What happens INSIDE', 'Concentrated urine · night-opening pores', GEO.emerald],
  ].map(([name, rule, ex, col], i) => {
    const r = G(typesG); tr(r, 0, -96 + i * 124);
    E('rect', { x: -322, y: -48, width: 644, height: 104, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, r);
    const badge = chip(r, name, { size: 21, fill: col, color: '#0A2233', w: 205, h: 42 });
    tr(badge, -206, -12);
    T(r, -86, -5, rule, { size: 24, weight: 800, fill: '#FFFFFF' });
    T(r, -304, 34, 'Examples: ' + ex, { size: 20, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* ---------- 4. Worked Sorting Check ('sort') ---------- */
  const sortG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.violet, 'stroke-width': 4 }, sortG);
  T(sortG, 0, -172, 'WORKED EXAMPLE: SORT THE TYPE!', { size: 26, weight: 800, anchor: 'middle', fill: GEO.violet });
  const sortRows = [
    ['Polar bear’s thick blubber', 'STRUCTURAL', GEO.sky],
    ['Emperor penguins huddling', 'BEHAVIOURAL', GEO.amber],
    ['Camel making very dry dung', 'PHYSIOLOGICAL', GEO.emerald],
    ['Cactus opening stomata at night', 'PHYSIOLOGICAL', GEO.emerald],
  ].map(([q, a, col], i) => {
    const r = G(sortG); tr(r, 0, -104 + i * 86);
    E('rect', { x: -318, y: -32, width: 636, height: 68, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -296, 9, q, { size: 22, weight: 700, fill: '#FFFFFF', font: FB });
    const ans = chip(r, a, { size: 19, fill: col, color: '#0A2233', w: 184, h: 40 });
    tr(ans, 214, 2);
    r.ans = ans;
    return r;
  });

  /* ---------- 5. Big Four Extreme Challenges ('chal') ---------- */
  const chalG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, chalG);
  T(chalG, 0, -178, 'THE BIG FOUR EXTREME CHALLENGES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chalTiles = [
    [-162, -72, 'HEAT', '> 40 °C', 'Hot desert days', '#EF4444'],
    [162, -72, 'COLD', '< −30 °C', 'Arctic & Antarctica', '#38BDF8'],
    [-162, 86, 'DROUGHT', '< 250 mm/yr', 'Rare desert rainfall', '#F59E0B'],
    [162, 86, 'LOW OXYGEN', 'Thin air', 'High mountain peaks', '#A78BFA'],
  ].map(([cx, cy, title, stat, sub, col]) => {
    const tG = G(chalG); tr(tG, cx, cy);
    E('rect', { x: -146, y: -64, width: 292, height: 132, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, tG);
    T(tG, 0, -24, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(tG, 0, 18, stat, { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tG, 0, 48, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return tG;
  });
  T(chalG, 0, 196, '+ strong wind · scarce food · short summer · fierce UV sun', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* ---------- 6. Singapore Sungei Buloh Mangroves ('sg') ---------- */
  const sgCard = geoCard(d.fg, '**SUNGEI BULOH MANGROVES (Singapore)**\nWaterlogged mud is short of oxygen!\n• Mangrove trees grow **pneumatophores** — pencil-like breathing roots poking up for air.\n• **Mudskippers** take in oxygen through their skin and mouth lining!', { w: 680, size: 26, tab: 'CLOSER TO HOME', tabCol: '#DC2626', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 7. 4-Step Exam Survival Chain ('chain') ---------- */
  const chainSteps = geoSteps(d.fg, 'THE 4-STEP EXAM CHAIN (MODEL ANSWER)', [
    '**Feature:** Fennec fox has huge, thin ears (~15 cm)',
    '**How:** Large surface area loses heat from blood',
    '**Challenge:** Sahara daytime heat exceeds 40 °C',
    '**Survival:** Stops the fox overheating → full marks!',
  ], { w: 700, stroke: GEO.emerald });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.6 } } })
    .shot(at('def') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('types') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sort') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('chal') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0.7 } } })
    .shot(at('sg') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } });

  d.pop(earG, at('ears') + 0.04, end('ears') + 0.2, 775, 385);
  d.pop(defCard, at('def') + 0.06, end('def') + 0.2, 775, 370);
  d.pop(typesG, at('types') + 0.06, end('types') + 0.2, 775, 385);
  d.pop(sortG, at('sort') + 0.06, end('sort') + 0.2, 775, 385);
  d.pop(chalG, at('chal') + 0.06, end('chal') + 0.2, 775, 385);
  d.pop(sgCard, at('sg') + 0.06, end('sg') + 0.2, 775, 365);
  d.pop(chainSteps, at('chain') + 0.06, end('chain') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    heatL.upd(t);
    heatR.upd(t);
    op(vessels, 0.6 + 0.4 * wave(t, 1.4));
    op(furHalo, 0.55 + 0.45 * wave(t, 2.0));
    typeRows.forEach((r, i) => op(r, P(t, mid('types', 0.12 + i * 0.24), 0.3, pop)));
    sortRows.forEach((r, i) => {
      op(r, P(t, mid('sort', 0.06 + i * 0.18), 0.25, linear));
      op(r.ans, P(t, mid('sort', 0.14 + i * 0.20), 0.28, pop));
    });
    chalTiles.forEach((tile, i) => op(tile, P(t, mid('chal', 0.10 + i * 0.18), 0.3, pop)));
    chainSteps.step(1 + P(t, mid('chain', 0.22), 0.35, linear) + P(t, mid('chain', 0.45), 0.35, linear) + P(t, mid('chain', 0.68), 0.35, linear));
  };
});
