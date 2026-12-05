/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Population Change exam traps', { w: 700, size: 30, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 tidy memory hook rows
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -180, 'FOUR POPULATION MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**BIDE** — Births + Immigrants − Deaths − Emigrants', GEO.sky],
    ['2', '**Girls, Pills, Bills, Cities** — why birth rates fall', GEO.emerald],
    ['3', '**SEEP** — Social, Economic, Environmental, Political', GEO.amber],
    ['4', '**PEEL** — Point, Evidence, Explain, Link + Judgement', GEO.rose],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -110 + i * 88);
    E('rect', { x: -326, y: -34, width: 652, height: 68, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 0, r: 19, fill: col }, r);
    T(r, -294, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -264, 8, txt, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Forgetting migration, or writing emigrants − immigrants\n✓  **Population change = (B − D) + (immigrants − emigrants)**'],
    ['t2', 'TRAP 2', '✗  Treating rates “per 1,000” as direct percentages\n✓  **Always divide by 10** to convert per 1,000 into **%**!'],
    ['t3', 'TRAP 3', '✗  Calling TFR the birth rate, or saying TFR 2.0 grows\n✓  **TFR = children/woman** · replacement level is **2.1**!'],
    ['t4', 'TRAP 4', '✗  Assuming top hospitals guarantee a low crude death rate\n✓  **Check age structure:** ageing Japan (~13) > young Niger (<10)'],
    ['t5', 'TRAP 5', '✗  Calling economic migrants or IDPs “refugees”\n✓  **Refugees** fled across a border due to war or persecution'],
    ['t6', 'TRAP 6', '✗  Writing “all factors are equally important” or undated stats\n✓  **Make a clear judgement** + quote **“about” + year** (0.97, 2023)!'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 695, size: 26, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.7 } } })
    .shot(at('t5') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 380);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.20), 0.3, pop)));
  };
});
