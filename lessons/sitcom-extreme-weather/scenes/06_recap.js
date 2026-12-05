/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('atlas'); d.who('monsoon'); d.who('compass');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Extreme Weather exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -186, 'FOUR EXTREME WEATHER MEMORY HOOKS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**HELP** — Hot sea ≥26.5 °C, Enough spin, Low shear, Plenty of moist air', GEO.coral],
    ['2', '**Low = Lousy** (rising, wet)  ·  **High = Happy** (sinking, dry)', GEO.sky],
    ['3', '**Close lines, crazy winds; wide lines, weak winds** (isobars)', GEO.amber],
    ['4', '**The vane faces the wind’s birthplace** (points where it comes FROM)', GEO.emerald],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -112 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 74, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 1, r: 20, fill: col }, r);
    T(r, -294, 9, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -262, 8, txt, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Writing “hot sea” or “forms on the Equator”\n✓  **Sea ≥ 26.5 °C** AND **5–30° N/S** (Coriolis = 0 at Equator!)'],
    ['t2', 'TRAP 2', '✗  Calling the eye deadliest, or blaming only wind\n✓  Eye is **calm** · **Eyewall** & **storm surge** cause worst harm!'],
    ['t3', 'TRAP 3', '✗  Mixing primary/secondary impacts, or fake-exact figures\n✓  Hedged figures (**~6,300 deaths** Haiyan) · **Cat 5 ≥ 252 km/h**'],
    ['t4', 'TRAP 4', '✗  Thermometer in direct sun, or reversing a wind vane\n✓  **Stevenson screen (1.25 m)** · vane points where wind comes **FROM**'],
    ['t5', 'TRAP 5', '✗  Dropping 0 mm dry days in a mean, or forgetting units\n✓  Count **every day** · ALWAYS write **mm, hPa, km/h, °C, %**'],
    ['t6', 'TRAP 6', '✗  Calling high pressure always hot, or wide isobars windy\n✓  Highs = **cold/frosty** in winter · **Close isobars** = strong winds!'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 700, size: 26, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.8 } } })
    .shot(at('t3') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'neutral', clip: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug', spin: true } } })
    .shot(at('t5') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.18), 0.3, pop)));
  };
});
