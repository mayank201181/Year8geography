/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Extreme Environments exam traps', { w: 700, size: 30, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 glowing memory hook rows
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -186, 'FOUR EXTREME-ENVIRONMENTS MEMORY HOOKS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**COLD** — Clean, no Overheating, Loose & Layers, Dry', GEO.sky],
    ['2', '**Wick, Warm, Weather** — Base, Mid, Outer shell', GEO.emerald],
    ['3', '**SEE** — Social, Economic, Environmental (+ and −)', GEO.amber],
    ['4', '**100 – 500 – 20 – 5** — IAATO Antarctic rules', GEO.violet],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -112 + i * 96);
    E('rect', { x: -326, y: -36, width: 652, height: 72, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -292, cy: 0, r: 20, fill: col }, r);
    T(r, -292, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -258, 8, txt, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Mixing up the Arctic and Antarctica\n✓  **Arctic** = frozen ocean + Inuit · **Antarctica** = continent, NO residents, desert!'],
    ['t2', 'TRAP 2', '✗  Getting Antarctic treaty dates wrong\n✓  **Antarctic Treaty**: signed **1959**, in force **1961** · **Madrid**: **1991 / 1998**'],
    ['t3', 'TRAP 3', '✗  Writing vague “tourism brings money”\n✓  Label **SEE (+/−)**, name **who** earns it (Sherpa jobs), & add **leakage**!'],
    ['t4', 'TRAP 4', '✗  Botching negative ranges (43 °C) or dropping units\n✓  **−12 − (−31) = 19 °C** · ALWAYS write **°C, kg, litres, or %**!'],
    ['t5', 'TRAP 5', '✗  Not rounding UP landing groups, or “higher = warmer”\n✓  **380 ÷ 100 = 3.8 → 4 groups!** · Falls **6.5 °C per 1,000 m**'],
    ['t6', 'TRAP 6', '✗  Giving only ONE side on “evaluate / to what extent”\n✓  Weigh **BOTH sides** (+ and −), then give a **justified judgement**!'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 700, size: 26, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'neutral', clip: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.6 } } })
    .shot(at('t5') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'happy', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.04 + i * 0.17), 0.3, pop)));
  };
});
