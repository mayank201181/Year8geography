/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Extreme Climates exam traps', { w: 700, size: 30, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 compact memory hooks in one clean panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -178, 'FOUR EXTREME-CLIMATE MEMORY HOOKS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**The Three As** — Angle, Atmosphere, Albedo (cold poles)', GEO.sky],
    ['2', '**HARC** — High pressure, Away from sea, Rain shadow, Cold', GEO.amber],
    ['3', '**Climb a kilometre, lose six and a half** (−6.5 °C/1,000 m)', GEO.violet],
    ['4', '**Bars for the rain, line for the heat** (climate graphs)', GEO.emerald],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -110 + i * 94);
    E('rect', { x: -326, y: -34, width: 652, height: 68, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 0, r: 19, fill: col }, r);
    T(r, -294, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -264, 7, txt, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Reading bars off the °C axis, ignoring scales, or edge dots\n✓  **Check both axes & scales · plot temp in MIDDLE of month!**'],
    ['t2', 'TRAP 2', '✗  Saying −3 − (−26) = 29 or −29, or “Antarctica isn’t a desert”\n✓  **−3 − (−26) = 23 °C · Under 250 mm/yr = DESERT!**'],
    ['t3', 'TRAP 3', '✗  Writing “air sinks so it is dry” without the process\n✓  **Sinks → warms → no condensation → no clouds → high pressure!**'],
    ['t4', 'TRAP 4', '✗  Blaming poles or mountains on “distance to the Sun”\n✓  **Use Angle, Atmosphere, Albedo & the lapse rate!**'],
    ['t5', 'TRAP 5', '✗  Multiplying 6.5 by metres, or swapping windward & leeward\n✓  **Convert to km first! Windward = wet · Leeward = dry!**'],
    ['t6', 'TRAP 6', '✗  Describing a climate graph without quoting figures\n✓  **Use TEA: exact numbers, mm, °C & named months!**'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 700, size: 27, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'happy', rain: 0.2 } } })
    .shot(at('t4') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.22), 0.3, pop)));
  };
});
