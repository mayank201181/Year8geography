/* Scene 5: Save yourself some marks (3 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six classic Sustainable Cities exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 3 compact hook rows in one tidy panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -182, 'THREE MEMORY HOOKS', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**SEE** — Three Pillars', 'Social · Economic · Environmental (all three at once!)', GEO.emerald],
    ['2', '**Lovely Ice-cold New Drinks**', 'Local catchment · Imported · NEWater · Desalination', GEO.sky],
    ['3', '**The Eagle Watches Wild Herons…**', 'Transport, Energy, Water, Waste, Housing, Green, Comm., Econ.', GEO.amber],
  ];
  const hookRows = hookData.map(([num, head, sub, col], i) => {
    const r = G(hooksG); tr(r, 0, -96 + i * 116);
    E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, r);
    E('circle', { cx: -286, cy: 0, r: 22, fill: col }, r);
    T(r, -286, 8, num, { size: 24, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -248, -8, head, { size: 23, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -248, 22, sub, { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Dropping “future generations” or writing only about nature\n✓  **Present + future needs (Brundtland, 1987) · all 3 SEE pillars!**'],
    ['t2', 'TRAP 2', '✗  “Rainy cities can’t run dry” or “NEWater supplies 40%”\n✓  **NEWater can meet up to ~40%** (desalination up to ~25%)'],
    ['t3', 'TRAP 3', '✗  Mixing up ERP and COE in Singapore\n✓  **ERP** = peak road charge · **COE** = 10-yr right to **own** a car'],
    ['t4', 'TRAP 4', '✗  “Shorter showers save the most water in Las Vegas”\n✓  **Indoor returns (credits)** · **outdoor evaporates** → cut lawns!'],
    ['t5', 'TRAP 5', '✗  Dividing by NEW in % increase, or one-sided “evaluate”\n✓  **Divide by OLD** · weigh **both sides** then judge!'],
    ['t6', 'TRAP 6', '✗  Solar panels alone win, or calling Masdar finished\n✓  **Masdar scaled back (2008)** · cite **Curitiba, Copenhagen, Vauban**'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 695, size: 27, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.8 } } })
    .shot(at('t3') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t4') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.28), 0.32, pop)));
  };
});
