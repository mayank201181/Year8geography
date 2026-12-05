/* Scene 0: Cold open (no card). Room G3 — Monsoon calls Singapore over-populated (8,000 vs Niger 20/km²),
   Compass panics over missing Resources & Technology columns, Maya contrasts NEWater/imports vs droughts/soils,
   Atlas reveals the Shared Pizza & Bigger Oven visual, Monsoon reacts to Japan's nappies headline,
   Mr Lim outlines Episode 6, Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 6: Over-population, Under-population & Policies'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  /* Monsoon's flawed density placard ('claim') */
  const claimG = G(d.fg);
  E('rect', { x: -335, y: -200, width: 670, height: 400, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, claimG);
  T(claimG, 0, -152, 'MONSOON’S QUICK VERDICT', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Left box: Singapore
  E('rect', { x: -305, y: -120, width: 285, height: 215, rx: 16, fill: '#122E44', stroke: GEO.coral, 'stroke-width': 3 }, claimG);
  T(claimG, -162, -78, 'SINGAPORE', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(claimG, -162, -16, '~8,000', { size: 54, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(claimG, -162, 26, 'people per km²', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(claimG, -162, 68, 'Very high density', { size: 21, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Right box: Niger
  E('rect', { x: 20, y: -120, width: 285, height: 215, rx: 16, fill: '#122E44', stroke: GEO.teal, 'stroke-width': 3 }, claimG);
  T(claimG, 162, -78, 'NIGER', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(claimG, 162, -16, '~20', { size: 54, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(claimG, 162, 26, 'people per km²', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(claimG, 162, 68, 'Low density', { size: 21, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  const claimStamp = geoStamp(claimG, 'OVER-POPULATED?!', '#EF4444');
  tr(claimStamp, 0, 140, 0.72);

  /* Compass panic card ('panic') */
  const panicCard = geoCard(d.fg, '**MISSING COLUMNS: RESOURCES & TECHNOLOGY!**\nHigh density **never** proves over-population on its own — check the key!', { w: 650, size: 29, tab: 'GEOGRAPHER ALERT', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* Maya Singapore vs Niger reality ('maya') */
  const mayaCmp = geoCompare(d.fg,
    { title: 'SINGAPORE', body: 'Dense, yet rich in skills & tech\nMakes **NEWater** & trades for food\nHigh standard of living', col: GEO.emerald },
    { title: 'NIGER', body: 'Huge land, low density (~20/km²)\n**Droughts, poor soils**, limited tech\nMany struggle to grow enough food', col: GEO.amber },
    { w: 690 }
  );

  /* Atlas's Shared Pizza & Bigger Oven ('pizza') */
  const pizzaG = G(d.fg);
  E('rect', { x: -340, y: -215, width: 680, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, pizzaG);
  T(pizzaG, 0, -168, 'THE SHARED PIZZA ANALOGY', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Draw pizza pie centre-left
  const pie = G(pizzaG); tr(pie, -155, 6);
  E('circle', { r: 112, fill: '#D97706', stroke: '#78350F', 'stroke-width': 6 }, pie);
  E('circle', { r: 94, fill: '#FACC15', stroke: '#B45309', 'stroke-width': 3 }, pie);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    E('line', { x1: 0, y1: 0, x2: Math.cos(a) * 94, y2: Math.sin(a) * 94, stroke: '#92400E', 'stroke-width': 3 }, pie);
  }
  [[-42, -32], [35, -45], [52, 16], [-18, 48], [-54, 24], [14, -10], [28, 46]].forEach(([px, py]) =>
    E('circle', { cx: px, cy: py, r: 10, fill: '#DC2626', stroke: '#7F1D1D', 'stroke-width': 2 }, pie)
  );
  // Three explanation rows on the right
  const pRows = [
    [-82, 'Too few people', 'Slices go to waste (**Under**)', GEO.emerald],
    [2, 'Just right', 'Fair, full meal (**Optimum**)', GEO.gold],
    [86, 'Too many people', 'Everyone hungry (**Over**)', GEO.coral],
  ].map(([ry, head, sub, col]) => {
    const rg = G(pizzaG); tr(rg, 130, ry);
    E('rect', { x: -175, y: -32, width: 350, height: 64, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -156, -6, head, { size: 22, weight: 800, fill: col });
    T(rg, -156, 20, sub, { size: 20, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
    return rg;
  });
  const ovenChip = chip(pizzaG, 'Better technology = a BIGGER OVEN!', { size: 22, fill: '#0F766E', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(ovenChip, 0, 166);

  /* Monsoon's mind-blown headline card ('mon2') */
  const mon2Card = geoCard(d.fg, '**Population puzzles today:**\n• Sparse countries can still run **short of food**!\n• In **Japan**, adult nappies have been reported to **outsell baby nappies**!', { w: 575, size: 26, tab: 'CLOUD SPINNING!', tabCol: '#6366F1', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* Mr Lim's roadmap ('lim') */
  const limCard = geoCard(d.fg, '**Think like a geographer and a judge:**\n**1.** Over-, under- & optimum population\n**2.** Ageing vs youthful populations\n**3.** Pro- & anti-natalist policies   **4.** China’s One-Child debate', { w: 680, size: 27, tab: 'TODAY IN ROOM G3', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('claim') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 465, s: 0.95, mood: 'smug', rain: 0.7 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('maya') - 0.05, { conf: 'maya', cast: { maya: { x: 265, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('pizza') - 0.05, { conf: 'atlas', cast: { atlas: { x: 260, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('mon2') - 0.05, { set: 'room', cast: { monsoon: { x: 210, y: 460, s: 0.92, mood: 'shock', rain: 1, sweat: 1 }, mr_lim: { x: 1025, y: 505, s: 0.82, mood: 'deadpan', clip: 1 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('monsoon', at('claim') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('maya', at('maya') + 0.1, 2.8);
  d.lower('atlas', at('pizza') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(claimG, at('claim') + 0.06, end('claim') + 0.2, 775, 360);
  d.pop(panicCard, at('panic') + 0.08, end('panic') + 0.2, 780, 350);
  d.pop(mayaCmp, at('maya') + 0.08, end('maya') + 0.2, 785, 365);
  d.pop(pizzaG, at('pizza') + 0.06, end('pizza') + 0.2, 780, 370);
  d.pop(mon2Card, at('mon2') + 0.08, end('mon2') + 0.2, 625, 290);
  d.pop(limCard, at('lim') + 0.08, end('lim') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    claimStamp.set(P(t, mid('claim', 0.62), 0.35, linear));
    pRows.forEach((rg, i) => op(rg, P(t, mid('pizza', 0.12 + i * 0.2), 0.3, pop)));
    const ov = P(t, mid('pizza', 0.66), 0.35, pop);
    op(ovenChip, clamp(ov * 2));
    tr(pie, -155, 6, 0.94 + 0.12 * clamp(ov));
  };
});
