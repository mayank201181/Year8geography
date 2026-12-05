/* Scene 6: Save yourself some marks (4 coastal memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour coastal memory hooks + six classic Year 8 exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 tidy memory hook rows
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -180, 'FOUR COASTAL MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**HAAS** — Hydraulic action, Abrasion, Attrition, Solution', GEO.coral],
    ['2', '**Can Cats Always Stay Seated?**  Crack → Cave → Arch → Stack → Stump', GEO.sky],
    ['3', '**Tractor, Skip, Swim, Sugar**  Traction · Saltation · Suspension · Solution', GEO.amber],
    ['4', '**Swash follows wind; backwash follows gravity!**', GEO.emerald],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -328, y: -36, width: 656, height: 74, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -298, cy: 1, r: 19, fill: col }, r);
    T(r, -298, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -268, 7, txt, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Swapping abrasion & attrition, or weathering & erosion\n✓  **Abrasion = cliff · Attrition = each other · Weathering = in place**'],
    ['t2', 'TRAP 2', '✗  Drawing backwash at an angle or forgetting wind arrow\n✓  **Backwash goes straight down (90°) · Drift follows swash!**'],
    ['t3', 'TRAP 3', '✗  Skipping arch stage or saying waves erode roof from top\n✓  **Waves erode base; weathering weakens arch roof from above!**'],
    ['t4', 'TRAP 4', '✗  Saying “the sand stops” or “the river builds the spit”\n✓  **Waves lose energy · Longshore drift builds the spit!**'],
    ['t5', 'TRAP 5', '✗  Calling Chesil Beach a spit, or skipping process names\n✓  **Chesil Beach = TOMBOLO (links Portland)** · name processes!'],
    ['t6', 'TRAP 6', '✗  Calling soft engineering “doing nothing”, or 1-sided eval\n✓  **Soft works WITH nature · Weigh BOTH sides + “roughly” costs!**'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 700, size: 26, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t2') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t3') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.6 } } })
    .shot(at('t5') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.22), 0.3, pop)));
  };
});
