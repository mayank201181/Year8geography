/* Scene 2: Push, pull & natural increase.
   Amina's 1,000 km journey card, custom animated Push-Pull Migration Bridge (PUSH mnemonic,
   Sahel drought & 2012/2022 floods, Lagos pull factors & remittances, ECOWAS), Chain migration / bright lights / obstacles,
   custom animated Natural Increase equation (35 - 11 = 24 / 1,000 -> 2.4%/yr), and 4-mark Explain checklist. */
scene('pushpull', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('monsoon'); d.who('atlas');

  /* ---------- 1. Amina's Journey ('amina') ---------- */
  const aminaCard = geoCard(d.fg, '**Amina’s Journey (~1,000 km by road)**\nLeaves a northern Nigerian farming village to share a crowded Lagos room and sell snacks in traffic.\n**Why?** Migrants weigh **push** factors against **pull** factors.', { w: 660, size: 27, tab: 'DISCOVERY STORY', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 2. Custom Push-Pull Migration Bridge ('def', 'push', 'climate', 'pull') ---------- */
  const bridgeG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, bridgeG);
  T(bridgeG, 0, -190, 'RURAL–URBAN MIGRATION TO LAGOS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Left: PUSH box
  const pushBox = G(bridgeG);
  E('rect', { x: -332, y: -158, width: 280, height: 318, rx: 16, fill: 'rgba(127,29,29,0.55)', stroke: GEO.coral, 'stroke-width': 3 }, pushBox);
  T(pushBox, -192, -124, 'PUSH (Rural Nigeria)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const pushRows = [
    ['**P**overty', 'Small farms, low pay'],
    ['**U**nrest', 'Boko Haram (~2M displaced)'],
    ['**S**ervices', 'Few schools, clinics, power'],
    ['**H**arsh climate', 'Sahel drought & floods'],
  ].map(([h, sub], i) => {
    const r = G(pushBox); tr(r, -316, -86 + i * 62);
    T(r, 0, 0, h, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 0, 24, sub, { size: 17, weight: 700, fill: '#FECACA', font: FB });
    return r;
  });

  // Middle: migration arrow
  const migArr = arrow(bridgeG, -46, 0, 46, 0, { color: GEO.sky, width: 9, head: 22 });
  T(bridgeG, 0, -28, 'Migrants', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(bridgeG, 0, 38, 'mostly', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(bridgeG, 0, 58, 'young', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right: PULL box
  const pullBox = G(bridgeG);
  E('rect', { x: 52, y: -158, width: 280, height: 318, rx: 16, fill: 'rgba(6,78,59,0.55)', stroke: GEO.emerald, 'stroke-width': 3 }, pullBox);
  T(pullBox, 192, -124, 'PULL (Lagos)', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const pullRows = [
    ['**Jobs**', 'Port, factories, informal'],
    ['**Higher wages**', 'Send remittances home'],
    ['**Education**', 'Schools & Univ. of Lagos'],
    ['**Healthcare**', 'More hospitals & clinics'],
  ].map(([h, sub], i) => {
    const r = G(pullBox); tr(r, 68, -86 + i * 62);
    T(r, 0, 0, h, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, 0, 24, sub, { size: 17, weight: 700, fill: '#BBF7D0', font: FB });
    return r;
  });

  // Bottom dynamic bar inside bridgeG
  const ecoChip = chip(bridgeG, 'Plus regional migrants via ECOWAS free-movement bloc', { size: 20, fill: '#0F2B3C', stroke: GEO.sky, sw: 2.5, color: '#BAE6FD' });
  tr(ecoChip, 0, 196);
  const climChip = chip(bridgeG, 'Sahel desertification (north) + 2012 & 2022 river floods!', { size: 20, fill: '#7F1D1D', stroke: GEO.amber, sw: 2.5, color: '#FFE45C' });
  tr(climChip, 0, 196);

  /* ---------- 3. Chain Migration, Bright Lights & Obstacles ('chain') ---------- */
  const chainCard = geoCard(d.fg, '**Chain migration:** family & friends already in Lagos help newcomers find rooms and jobs.\n**“Bright lights”:** hope of a better life — often **perceived** benefits, harder in reality!\n**Obstacles:** travel cost, distance, leaving family behind.', { w: 660, size: 25, tab: 'NETWORKS & REALITY', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- 4. Natural Increase Equation Board ('natinc') ---------- */
  const natG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, natG);
  T(natG, 0, -190, 'NATURAL INCREASE = BIRTHS − DEATHS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(natG, 0, -152, 'Young migrants start families → Lagos grows even without new arrivals!', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Equation tiles
  const eqTile = (cx, cy, big, lbl, col) => {
    const g = G(natG); tr(g, cx, cy);
    E('rect', { x: -92, y: -56, width: 184, height: 112, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, 2, big, { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 38, lbl, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  const bTile = eqTile(-218, -56, '35', 'Birth rate / 1,000', GEO.emerald);
  T(natG, -108, -44, '−', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const dTile = eqTile(0, -56, '11', 'Death rate / 1,000', GEO.coral);
  T(natG, 110, -44, '=', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const rTile = eqTile(220, -56, '24', 'per 1,000 / year', GEO.sky);

  // Convert to % box
  const pctBox = G(natG); tr(pctBox, 0, 116);
  E('rect', { x: -310, y: -74, width: 620, height: 148, rx: 18, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 4 }, pctBox);
  T(pctBox, 0, -30, 'CONVERT PER 1,000 TO PERCENTAGE (÷ 10)', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(pctBox, 0, 24, '24 ÷ 10  =  2.4% per year', { size: 44, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pctBox, 0, 58, 'Watch out: 2.4%, NOT 24%!', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* ---------- 5. 4-Mark Model Answer ('exam4') ---------- */
  const examSteps = geoSteps(d.fg, 'MODEL 4-MARK ANSWER: EXPLAIN RAPID GROWTH', [
    '**Push:** drought & poverty → leave rural north',
    '**Pull:** port & informal jobs pay higher wages',
    '**Chain:** family already there helps newcomers',
    '**Natural increase:** young adults start families',
  ], { w: 700, stroke: GEO.emerald });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('def') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('push') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'shock', rain: 0.4 } } })
    .shot(at('climate') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'shock', rain: 1 } } })
    .shot(at('pull') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('natinc') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('exam4') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } });

  d.pop(aminaCard, at('amina') + 0.06, end('amina') + 0.2, 775, 360);
  d.pop(chainCard, at('chain') + 0.06, end('chain') + 0.2, 785, 365);
  d.pop(natG, at('natinc') + 0.06, end('natinc') + 0.2, 775, 385);
  d.pop(examSteps, at('exam4') + 0.06, end('exam4') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    const bv = win(t, at('def') - 0.05, end('pull') + 0.2, 0.22);
    op(bridgeG, bv);
    if (bv > 0) {
      tr(bridgeG, 775, 385);
      migArr.set(P(t, at('def') + 0.15, 0.7, easeOut));
      const inClim = t >= at('climate') - 0.05 && t < at('pull') - 0.05;
      op(ecoChip, inClim ? 0 : 1);
      op(climChip, inClim ? P(t, at('climate') + 0.08, 0.3, pop) : 0);
      pushRows.forEach((r, i) => op(r, t >= at('push') - 0.05 ? P(t, mid('push', 0.1 + i * 0.18), 0.3, linear) : 0.45));
      pullRows.forEach((r, i) => op(r, t >= at('pull') - 0.05 ? P(t, mid('pull', 0.1 + i * 0.18), 0.3, linear) : 0.35));
    }
    // Natural increase reveal
    op(bTile, P(t, mid('natinc', 0.2), 0.3, pop));
    op(dTile, P(t, mid('natinc', 0.36), 0.3, pop));
    op(rTile, P(t, mid('natinc', 0.52), 0.3, pop));
    op(pctBox, P(t, mid('natinc', 0.68), 0.35, pop));
    // 4-mark checklist reveal
    examSteps.step(1 + 3.5 * P(t, at('exam4') + 0.15, 3.2, linear));
  };
});
