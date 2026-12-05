/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 Geography exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -178, 'FOUR POPULATION MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**Malthus = Misery  ·  Boserup = Brains**', GEO.amber],
    ['2', '**Ageing 3 Ps:** Pensions, Patients, fewer Producers', GEO.coral],
    ['3', '**Youthful SJF:** Schools, Jobs, Food', GEO.emerald],
    ['4', '**PRO = PROmote births  ·  ANTI = against births**', GEO.sky],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -110 + i * 94);
    E('rect', { x: -324, y: -36, width: 648, height: 72, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -292, cy: 0, r: 20, fill: col }, r);
    T(r, -292, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -258, 8, txt, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying over-population just means “too many people”\n✓  **Compare people with RESOURCES & TECHNOLOGY!**'],
    ['t2', 'TRAP 2', '✗  Flipping dependency ratio upside down or dropping × 100\n✓  **Dependency ratio = (0–14 + 65+) ÷ 15–64 × 100**'],
    ['t3', 'TRAP 3', '✗  Listing ageing problems with “in some countries…”\n✓  **Explain WHY + name places & stats (Japan 29% 65+)**'],
    ['t4', 'TRAP 4', '✗  Swapping pro-/anti-natalist, or dropping minus in % fall\n✓  **Baby Bonus = PRO-natalist · keep the minus (−41.9%)!**'],
    ['t5', 'TRAP 5', '✗  Wrong China dates or claiming zero exceptions existed\n✓  **1980 nationwide → 2016 two-child → 2021 three → 2022 fell**'],
    ['t6', 'TRAP 6', '✗  One-sided “to what extent” essay or no final judgement\n✓  **Weigh BOTH sides with evidence, then judge clearly!**'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 700, size: 27, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.7 } } })
    .shot(at('t5') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'neutral' } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.22), 0.3, pop)));
  };
});
