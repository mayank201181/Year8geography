/* Scene 6: Save yourself some marks (4 coastal memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour coastal memory hooks + six classic Year 8 Geography exam traps', { w: 700, size: 30, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 tidy hook rows inside one panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -188, 'FOUR COASTAL MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**MCB — My Cliff’s Breaking**  (Mech, Chem, Bio)', GEO.sky],
    ['2', '**Constructive = Swash Strong** · **Destructive = Drags back**', GEO.emerald],
    ['3', '**HAAS — Hungry Animals Attack Sandcastles**', GEO.amber],
    ['4', '**aTTrition = Two rocks Touching**  (load, not cliff!)', GEO.rose],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -114 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 72, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 0, r: 20, fill: col }, r);
    T(r, -294, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -262, 7, txt, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling freeze–thaw or carbonation “erosion”\n✓  **Weathering = IN PLACE · Erosion = REMOVES rock!**'],
    ['t2', 'TRAP 2', '✗  Saying attrition wears away the cliff\n✓  **Attrition wears the LOAD (rock hits rock) · Abrasion = cliff!**'],
    ['t3', 'TRAP 3', '✗  Describing hydraulic action as water dissolving rock\n✓  **Solution dissolves · Hydraulic action = force + compressed air!**'],
    ['t4', 'TRAP 4', '✗  Swapping swash/backwash, or saying longer fetch = stronger wind\n✓  **Fetch = DISTANCE of open water · Constructive = strong swash!**'],
    ['t5', 'TRAP 5', '✗  Claiming freeze–thaw works anywhere freezing cold\n✓  **Must swing ABOVE and BELOW 0 °C** (permanent ice never thaws!)'],
    ['t6', 'TRAP 6', '✗  Flipping retreat maths, dropping units, or blaming waves for slumps\n✓  **Distance ÷ time (m per year) · GRAVITY drives mass movement!**'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 700, size: 26, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.7 } } })
    .shot(at('t4') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.04 + i * 0.18), 0.3, pop)));
  };
});
