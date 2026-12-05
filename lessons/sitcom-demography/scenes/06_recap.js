/* Scene 6: Save yourself some marks (4 demography memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour demography memory hooks + six classic exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 tidy hook rows inside one panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -232, width: 700, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -184, 'FOUR DEMOGRAPHY MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**COUNT** — Compulsory, Official, Universal, Nationwide, Timed', GEO.sky],
    ['2', '**Base–Sides–Top = Births–Deaths–Lifespan**', GEO.emerald],
    ['3', '**Prams at the bottom, pensions at the top**', GEO.amber],
    ['4', '**Y + O over W, × 100**  — (0–14 + 65+) ÷ (15–64) × 100', GEO.violet],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 1, r: 20, fill: col }, r);
    T(r, -294, 9, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -262, 8, txt, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Dividing by **total population**, or forgetting **× 100** (1.08)\n✓  **Always divide by 15–64, then × 100** (108, not 1.08!)'],
    ['t2', 'TRAP 2', '✗  Adding only **one side** of a pyramid, or swapping left & right\n✓  **Add males AND females** — and check the sex labels first!'],
    ['t3', 'TRAP 3', '✗  Comparing a pyramid in **millions** with one in **percentages**\n✓  **Read the horizontal axis first** before comparing shapes!'],
    ['t4', 'TRAP 4', '✗  Describing a pyramid with **no figures**, or giving **reasons**\n✓  **Describe = shape + figures from the axis** (NO reasons!)'],
    ['t5', 'TRAP 5', '✗  Thinking high ratio = always elderly, or calling it a **%**\n✓  **Niger (~108) is children** · Ratio = dependants per 100 workers!'],
    ['t6', 'TRAP 6', '✗  Claiming 1 class = all of Singapore, or bigger = fairer\n✓  **Use larger, multi-day, fair stratified samples** to generalise!'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 690, size: 27, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.7 } } })
    .shot(at('t6') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.22), 0.3, pop)));
  };
});
