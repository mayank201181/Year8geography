/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Coral Reefs exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 crisp memory hook rows inside one tidy panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -182, 'FOUR CORAL REEF MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**F → B → A**  (Fringing → Barrier → Atoll, backwards!)', GEO.rose],
    ['2', '**Wear Clean Swim Suits**  (Warm · Clear · Shallow/sunlit · Salty)', GEO.sky],
    ['3', '**FACTS**  (Food · Animals · Coastal protection · Tourism · Science)', GEO.emerald],
    ['4', '**HEAT**  (Hotter sea → Expel algae → Algae gone → Time decides)', GEO.amber],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -110 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 72, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 0, r: 20, fill: col }, r);
    T(r, -294, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -264, 7, txt, { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling coral a plant or a rock\n✓  **Coral is an ANIMAL** (polyp colony) with algae inside!'],
    ['t2', 'TRAP 2', '✗  Mixing up fringing & barrier, or putting an island inside an atoll\n✓  **Barrier = wide lagoon · Atoll = NO central island!**'],
    ['t3', 'TRAP 3', '✗  Writing “on the Equator” or dropping °C units\n✓  Use **CLOCC (30°N–30°S, named oceans)** and **18–29 °C**!'],
    ['t4', 'TRAP 4', '✗  Saying bleached coral is dead, or caused by chemical bleach\n✓  **Heat-stressed & still ALIVE** — cool fast = can recover!'],
    ['t5', 'TRAP 5', '✗  Mixing % points & % change, or calling acidified seas acidic\n✓  **40% → 26% = 14 pts (35% drop)** · **pH 8.1 is still alkaline!**'],
    ['t6', 'TRAP 6', '✗  Writing vague “pollution” with no process\n✓  Name **sediment, fertiliser, or sewage** + **cause → effect**!'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 690, size: 27, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t3') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'happy', rain: 0.6 } } })
    .shot(at('t5') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.06 + i * 0.22), 0.3, pop)));
  };
});
