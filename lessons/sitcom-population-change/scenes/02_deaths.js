/* Scene 2: Why death rates rise and fall.
   Japan vs Niger crude death rate paradox, Definitions & world life expectancy jump (46 -> 73),
   SHOWPIECE Cause->Process->Effect water chain SVG, Lowering factors checklist, Raising factors (WHO 15m COVID / Black Death),
   Singapore transformation stat card, Worked calculation (5,000,000 -> 40,000 deaths), World pop boom bridge (2.5 bn -> 8 bn). */
scene('deaths', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('atlas'); d.who('monsoon'); d.who('compass');

  /* Japan vs Niger Paradox ('paradox') */
  const paradoxG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.rose, 'stroke-width': 4 }, paradoxG);
  T(paradoxG, 0, -168, 'THE CRUDE DEATH RATE PARADOX', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Japan
  E('rect', { x: -315, y: -134, width: 295, height: 220, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.rose, 'stroke-width': 3 }, paradoxG);
  T(paradoxG, -168, -94, 'JAPAN (ageing)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.rose });
  T(paradoxG, -168, -32, '≈ 13 / 1,000', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(paradoxG, -168, 18, 'Life expectancy: **~84 yrs**', { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#56D69B', font: FB });
  T(paradoxG, -168, 54, 'Many elderly residents', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Niger
  E('rect', { x: 20, y: -134, width: 295, height: 220, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.amber, 'stroke-width': 3 }, paradoxG);
  T(paradoxG, 168, -94, 'NIGER (youthful)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.amber });
  T(paradoxG, 168, -32, '< 10 / 1,000', { size: 38, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(paradoxG, 168, 18, 'Median age: **~15 yrs**', { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
  T(paradoxG, 168, 54, 'Huge share of young people', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(paradoxG, 0, 146, 'Always ask: **WHO** makes up the population?', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* Definitions ('defs') */
  const defsCard = geoCard(d.fg, '**Death rate:** deaths per **1,000 people** per year\n**Life expectancy:** average years a newborn may live\n  → World jumped from **~46 (1950)** to **~73 (2023)**\n**Infant mortality rate:** deaths under age 1 per **1,000 live births**', { w: 700, size: 26, tab: 'DEATH & HEALTH MEASURES', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- SHOWPIECE: Cause -> Process -> Effect Chain ('chain') ---------- */
  const chainG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, chainG);
  T(chainG, 0, -168, 'CAUSE  →  PROCESS  →  EFFECT', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cBoxes = [
    [-245, -30, 'CLEAN WATER\n& SEWERS', 'Piped water &\nsanitation', GEO.sky],
    [-82, -30, 'FEWER\nDISEASES', 'Stops cholera\n& typhoid', GEO.teal],
    [82, -30, 'FEWER INFANT\nDEATHS', 'Less deadly\ndiarrhoea', GEO.emerald],
    [245, -30, 'HIGHER LIFE\nEXPECTANCY', 'More survive\nto old age', GEO.gold],
  ].map(([bx, by, head, sub, col], i) => {
    const bg = G(chainG); tr(bg, bx, by);
    E('rect', { x: -68, y: -84, width: 136, height: 176, rx: 14, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -40, head, { size: 17, weight: 800, anchor: 'middle', fill: col, lh: 22 });
    E('line', { x1: -48, y1: 6, x2: 48, y2: 6, stroke: col, 'stroke-width': 2, opacity: 0.5 }, bg);
    T(bg, 0, 38, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 23 });
    return bg;
  });
  const cArrows = [-164, 0, 164].map(ax => {
    const ag = G(chainG); tr(ag, ax, -30);
    E('polygon', { points: '-12,-10 4,-10 4,-18 16,0 4,18 4,10 -12,10', fill: '#FFE45C' }, ag);
    return ag;
  });
  T(chainG, 0, 148, 'Exam tip: never just list a factor — explain **HOW** it cuts deaths!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* Lowering factors ('vacc') */
  const vaccCard = geoCard(d.fg, '**More Factors Lowering Death Rates ↓**\n• **Vaccines:** measles, polio, tetanus (**smallpox eradicated 1980**)\n• **Clinics & antibiotics:** treat infections that once killed\n• **Reliable food supply, better housing & handwashing**', { w: 700, size: 26, tab: 'DEATH RATE DOWN ↓', tabCol: '#15803D', stroke: GEO.emerald, boldFill: '#56D69B' });

  /* Raising factors ('up') */
  const upCard = geoCard(d.fg, '**Factors Pushing Death Rates UP ↑**\n• **Conflict** (violence + destroyed clinics & water)\n• **Pandemics:** ~**15 million** WHO excess COVID-19 deaths (**2020–2021**); **1300s Black Death** (~⅓+ of Europe)\n• **Famine, disasters, lifestyle diseases & ageing**', { w: 700, size: 25, tab: 'DEATH RATE UP ↑', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FCA5A5' });

  /* Singapore case study ('sg') */
  const sgStat = geoStat(d.fg, 'IMR ≈ 2 · Age ≈ 83', 'Singapore: HDB, clean water, sewers & vaccines', { w: 650, size: 48, tab: 'CASE STUDY: SINGAPORE', tabCol: '#0F766E', stroke: GEO.teal });

  /* Worked calculation ('calc') */
  const calcSteps = geoSteps(d.fg, 'FROM A RATE TO TOTAL DEATHS', [
    'Pop. **5,000,000** · death rate **8 per 1,000**',
    'Lots of 1,000: **5,000,000 ÷ 1,000 = 5,000**',
    'Multiply: **5,000 × 8 = 40,000 deaths/yr**',
  ], { w: 710, stroke: GEO.gold });

  /* Global boom bridge ('boom') */
  const boomStat = geoStat(d.fg, '2.5 bn  →  8 bn', '1950 → 2022: deaths fell first, births lagged', { w: 640, size: 58, tab: 'THE GLOBAL GAP', tabCol: '#7C3AED', stroke: GEO.violet });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('defs') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('chain') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('vacc') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('up') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0.9 } } })
    .shot(at('sg') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('calc') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('boom') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'shock' } } });

  d.pop(paradoxG, at('paradox') + 0.06, end('paradox') + 0.2, 775, 375);
  d.pop(defsCard, at('defs') + 0.06, end('defs') + 0.2, 775, 365);
  d.pop(chainG, at('chain') + 0.05, end('chain') + 0.2, 775, 380);
  d.pop(vaccCard, at('vacc') + 0.06, end('vacc') + 0.2, 775, 365);
  d.pop(upCard, at('up') + 0.06, end('up') + 0.2, 775, 365);
  d.pop(sgStat, at('sg') + 0.06, end('sg') + 0.2, 775, 370);
  d.pop(calcSteps, at('calc') + 0.06, end('calc') + 0.2, 785, 375);
  d.pop(boomStat, at('boom') + 0.06, end('boom') + 0.2, 775, 370);

  return t => {
    d.upd(t);
    // reveal cause->process->effect chain boxes and arrows sequentially
    cBoxes.forEach((b, i) => op(b, P(t, mid('chain', 0.06 + i * 0.21), 0.32, pop)));
    cArrows.forEach((a, i) => op(a, P(t, mid('chain', 0.22 + i * 0.21), 0.25, pop)));
    // calcSteps stagger
    const cs = t < at('calc') ? 0 : 1 + clamp((t - at('calc')) / Math.max(0.5, (end('calc') - at('calc')) * 0.68)) * 2.4;
    calcSteps.step(cs);
  };
});
