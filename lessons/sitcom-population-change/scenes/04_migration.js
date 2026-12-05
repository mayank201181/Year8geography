/* Scene 4: Migration — push, pull & journeys.
   Definitions card, Full Population Equation worked example (+300 + (-300) = 0),
   SHOWPIECE Push-vs-Pull Migration Arrows & Obstacles SVG, 4-tile SEEP Sorter,
   Arjun's rural-to-urban case card, Voluntary Economic Migrants (Singapore 30% & China 300M),
   Forced Migrants 3-row legal definitions (Refugee / Asylum Seeker / IDP),
   Real forced-migration cases (Rohingya, Syria, Ukraine), UNHCR >100M myth-buster stat. */
scene('migration', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('maya');

  /* Definitions ('defs') */
  const defsCard = geoCard(d.fg, '**Migration:** moving to live elsewhere (usually ≥ 1 year)\n• **Immigrant** = moves **IN**   ·   **Emigrant** = moves **OUT**\n• **Net migration = immigrants − emigrants**\n• **Internal** (one country) vs **International** (crosses a border)', { w: 700, size: 25, tab: 'MIGRATION BASICS', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* Full Equation Worked Example ('eq') */
  const eqSteps = geoSteps(d.fg, 'FULL POPULATION CHANGE EQUATION', [
    'Natural increase: **1,200 − 900 = +300**',
    'Net migration: **700 − 1,000 = −300**',
    'Total change: **+300 + (−300) = 0** (no growth!)',
  ], { w: 710, stroke: GEO.gold });

  /* ---------- SHOWPIECE: Push vs Pull Migration Arrows SVG ('pushpull') ---------- */
  const ppG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.teal, 'stroke-width': 4 }, ppG);
  T(ppG, 0, -184, 'THE PUSH–PULL MODEL OF MIGRATION', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Origin island (left)
  const origG = G(ppG); tr(origG, -215, 2);
  E('rect', { x: -115, y: -146, width: 230, height: 292, rx: 20, fill: 'rgba(127,29,29,0.34)', stroke: GEO.coral, 'stroke-width': 3.5 }, origG);
  T(origG, 0, -108, 'ORIGIN', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(origG, 0, -78, 'PUSH FACTORS ←', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  ['• Few jobs, low pay', '• War or persecution', '• Drought or floods', '• Poor schools &\n  healthcare'].forEach((line, i) => {
    T(origG, -96, -34 + i * 44, line, { size: 18, weight: 700, fill: '#F1F5F9', font: FB, lh: 22 });
  });

  // Destination island (right)
  const destG = G(ppG); tr(destG, 215, 2);
  E('rect', { x: -115, y: -146, width: 230, height: 292, rx: 20, fill: 'rgba(20,83,45,0.38)', stroke: GEO.emerald, 'stroke-width': 3.5 }, destG);
  T(destG, 0, -108, 'DESTINATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(destG, 0, -78, '→ PULL FACTORS', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  ['• Jobs, higher pay', '• Safety & freedom', '• Better services', '• Family already\n  living there'].forEach((line, i) => {
    T(destG, -96, -34 + i * 44, line, { size: 18, weight: 700, fill: '#F1F5F9', font: FB, lh: 22 });
  });

  // Big golden migration arrow between islands
  const migArrow = G(ppG); tr(migArrow, 0, -56);
  E('polygon', { points: '-86,-16 42,-16 42,-34 88,0 42,34 42,16 -86,16', fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 3 }, migArrow);
  T(migArrow, -8, 7, 'MIGRATION', { size: 19, weight: 800, anchor: 'middle', fill: '#0A2233' });

  // Obstacles dashed box below arrow
  const obsG = G(ppG); tr(obsG, 0, 74);
  E('rect', { x: -86, y: -62, width: 172, height: 124, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, obsG);
  T(obsG, 0, -32, 'OBSTACLES', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(obsG, 0, -4, 'Cost · Distance\nBorders & visas\nLanguage', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });

  T(ppG, 0, 196, 'Push drives away · Pull attracts · Obstacles filter who moves', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* 4-Tile SEEP Sorter ('seep') */
  const seepG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, seepG);
  T(seepG, 0, -178, 'SORT PUSH & PULL FACTORS WITH SEEP', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const seepTiles = [
    [-162, -62, 'S · SOCIAL', 'Poor vs good schools,\nhospitals, family ties', GEO.sky],
    [162, -62, 'E · ECONOMIC', 'Low pay & unemployment\nvs jobs & higher wages', GEO.emerald],
    [-162, 108, 'E · ENVIRONMENTAL', 'Drought, floods, pollution\nvs safe, pleasant area', GEO.amber],
    [162, 108, 'P · POLITICAL', 'War & persecution\nvs peace & freedom', GEO.rose],
  ].map(([tx, ty, head, body, col]) => {
    const tg = G(seepG); tr(tg, tx, ty);
    E('rect', { x: -148, y: -74, width: 296, height: 148, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -34, head, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 8, body, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 28 });
    return tg;
  });

  /* Arjun worked classification ('arjun') */
  const arjunCard = geoCard(d.fg, '**Worked Example — Arjun’s Family (India):**\n• **Push (env + econ):** failed monsoon rains killed village crops\n• **Pull (economic):** father’s construction job offer in **Mumbai**\n• **Scale:** **Internal** (rural-to-urban, both inside India)', { w: 700, size: 25, tab: 'CLASSIFYING FACTORS', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* Voluntary Economic Migrants ('vol') */
  const volCmp = geoCompare(d.fg,
    { title: 'SINGAPORE (INT’L)', body: '**~30%** non-residents (**2024**)\nEmployment Pass, S Pass\n& Work Permit holders\n**Voluntary · economic · pull**', col: GEO.sky },
    { title: 'CHINA (INTERNAL)', body: 'Nearly **300 million** rural\nmigrant workers (**2023**)\nEast-coast factories &\nconstruction · **rural–urban**', col: GEO.amber },
    { w: 710 }
  );

  /* Forced Migrants 3 Legal Terms ('forced') */
  const forcedG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, forcedG);
  T(forcedG, 0, -178, 'FORCED MIGRATION: THREE EXACT TERMS', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const fRows = [
    ['REFUGEE', 'Crossed a **border** fleeing war/persecution\nProtected by **1951 UN Refugee Convention**', GEO.coral],
    ['ASYLUM SEEKER', 'Asked for refugee protection and is\n**waiting for a legal decision**', GEO.amber],
    ['IDP', '**Internally Displaced** — forced from home\nbut still **inside their own country**', GEO.violet],
  ].map(([tag, desc, col], i) => {
    const r = G(forcedG); tr(r, 0, -98 + i * 116);
    E('rect', { x: -318, y: -48, width: 636, height: 96, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, r);
    const ch = chip(r, tag, { size: 18, fill: col, color: '#0A2233', stroke: '#FFFFFF', sw: 2, padX: 10, h: 34 });
    tr(ch, -220, 0);
    T(r, -118, -10, desc, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 27 });
    return r;
  });

  /* Forced-migration real cases ('cases') */
  const casesCard = geoCard(d.fg, '**Real-World Forced Migration (Push):**\n• **Rohingya:** nearly **1 million** in Bangladesh camps (fled Myanmar **2017**)\n• **Syria:** civil war (**2011**); **Turkey** hosted the largest number\n• **Ukraine:** full-scale invasion (**2022**); millions fled to Europe', { w: 700, size: 24, tab: 'CASE STUDIES', tabCol: '#B91C1C', stroke: GEO.rose, boldFill: '#FFE45C' });

  /* UNHCR >100M myth buster ('myth') */
  const mythStat = geoStat(d.fg, '> 100 million', 'UNHCR 2023 · most stay home or in neighbours!', { w: 650, size: 54, tab: 'MYTH BUSTED', tabCol: '#DC2626', stroke: GEO.gold });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('eq') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'shock', spin: true } } })
    .shot(at('pushpull') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('seep') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('arjun') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vol') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('forced') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'sad' } } })
    .shot(at('cases') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('myth') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed' } } });

  d.pop(defsCard, at('defs') + 0.06, end('defs') + 0.2, 775, 365);
  d.pop(eqSteps, at('eq') + 0.06, end('eq') + 0.2, 775, 370);
  d.pop(ppG, at('pushpull') + 0.05, end('pushpull') + 0.2, 775, 385);
  d.pop(seepG, at('seep') + 0.06, end('seep') + 0.2, 775, 385);
  d.pop(arjunCard, at('arjun') + 0.06, end('arjun') + 0.2, 775, 365);
  d.pop(volCmp, at('vol') + 0.06, end('vol') + 0.2, 775, 375);
  d.pop(forcedG, at('forced') + 0.06, end('forced') + 0.2, 775, 385);
  d.pop(casesCard, at('cases') + 0.06, end('cases') + 0.2, 775, 365);
  d.pop(mythStat, at('myth') + 0.06, end('myth') + 0.2, 785, 370);

  return t => {
    d.upd(t);
    // eqSteps stagger
    const es = t < at('eq') ? 0 : 1 + clamp((t - at('eq')) / Math.max(0.5, (end('eq') - at('eq')) * 0.68)) * 2.4;
    eqSteps.step(es);
    // Push-Pull slide-in animation
    op(origG, P(t, mid('pushpull', 0.06), 0.35, pop));
    op(destG, P(t, mid('pushpull', 0.28), 0.35, pop));
    const ap = P(t, mid('pushpull', 0.20), 0.5, easeOut);
    op(migArrow, ap);
    tr(migArrow, lerp(-40, 0, ap), -56);
    op(obsG, P(t, mid('pushpull', 0.58), 0.35, pop));
    // SEEP tiles stagger
    seepTiles.forEach((tg, i) => op(tg, P(t, mid('seep', 0.08 + i * 0.20), 0.3, pop)));
    // Forced 3 terms stagger
    fRows.forEach((r, i) => op(r, P(t, mid('forced', 0.12 + i * 0.26), 0.3, pop)));
  };
});
