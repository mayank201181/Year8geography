/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Cities & Megacities exam traps', { w: 700, size: 30, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 tidy hook rows in one compact panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -188, 'FOUR MEMORY HOOKS TO LOCK IN', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**Happy Villagers Take City Coaches Mostly**\nHamlet → Village → Town → City → Conurbation → Megacity', GEO.sky],
    ['2', '**Cats In Smart Raincoats**\nCBD → Inner city → Suburbs → Rural–urban fringe', GEO.amber],
    ['3', '**PUSH** = Problems where you are\n**PULL** = Promises of where you’re going', GEO.emerald],
    ['4', '**SEE** — Sort every city impact clearly\nSocial · Economic · Environmental', GEO.violet],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -118 + i * 96);
    E('rect', { x: -326, y: -38, width: 652, height: 78, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 1, r: 20, fill: col }, r);
    T(r, -294, 9, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -262, -6, txt, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', lh: 26 });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Writing “27%” for 30% → 57%, or flipping total ÷ urban\n✓  **27 percentage points!** And **% urban = urban ÷ total × 100**'],
    ['t2', 'TRAP 2', '✗  Dividing by the NEW value in percentage change\n✓  **% change = (new − old) ÷ old × 100** (always divide by OLD!)'],
    ['t3', 'TRAP 3', '✗  Quoting exact city sizes, or calling London (~9m) a megacity\n✓  Quote **about + year + source** · Megacity = **10 million+**!'],
    ['t4', 'TRAP 4', '✗  Saying most people live in the CBD, or Burgess = exact map\n✓  **CBD has very few homes** · Burgess is a **simplified model**!'],
    ['t5', 'TRAP 5', '✗  Putting push in the city / pull in rural areas, with no “why”\n✓  **Push = place left · Pull = city** — explain **why** they move!'],
    ['t6', 'TRAP 6', '✗  Forgetting natural increase, or “urbanisation = bigger city”\n✓  **Migration + natural increase** · Urbanisation = **rising %**!'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 690, size: 26, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'shock', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'annoyed', sweat: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.7 } } })
    .shot(at('t6') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy', hand: 0.7 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.04 + i * 0.22), 0.3, pop)));
  };
});
