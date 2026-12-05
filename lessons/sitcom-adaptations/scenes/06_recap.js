/* Scene 6: Save yourself some marks (5 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFive memory hooks + six classic Adaptations exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -245, width: 700, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -200, 'FIVE ADAPTATION MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**Has, Does, Inside**  (Structural · Behavioural · Physiological)', GEO.sky],
    ['2', '**Get it, Store it, Save it**  (three desert water jobs)', GEO.amber],
    ['3', 'Camel hump = **lunchbox, not a water bottle**  (stores fat!)', GEO.emerald],
    ['4', '**Climb a kilometre, lose six and a half**  (−6.5 °C / 1,000 m)', GEO.violet],
    ['5', '**Climb high, sleep low**  (acclimatise safely at altitude)', GEO.rose],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -142 + i * 82);
    E('rect', { x: -326, y: -32, width: 652, height: 64, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 0, r: 19, fill: col }, r);
    T(r, -294, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -264, 7, txt, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Naming a feature alone, or writing vague “to keep warm”\n✓  **Feature → how (traps air / surface area) → challenge → survival!**'],
    ['t2', 'TRAP 2', '✗  Saying a camel’s hump stores water, or cacti have no leaves\n✓  **Hump stores FAT** (energy) · **spines ARE modified leaves!**'],
    ['t3', 'TRAP 3', '✗  Mixing up behavioural and physiological adaptations\n✓  **Behavioural = action (DOES)** · **Physiological = INSIDE body**'],
    ['t4', 'TRAP 4', '✗  Writing “the animal adapted itself” during its lifetime\n✓  **Inherited** over generations via natural selection (individuals **acclimatise**)!'],
    ['t5', 'TRAP 5', '✗  Penguins in the Arctic, polar bears in Antarctica, or “all deserts are hot”\n✓  **Bears = North · Penguins = South** · cold **Gobi** & icy **Antarctica**!'],
    ['t6', 'TRAP 6', '✗  Lower O₂ % on Everest, or dropping the minus sign in 25 − 39\n✓  **Still 21% O₂ (lower pressure!)** · **25 − 39 = −14 °C!**'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 695, size: 26, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.5 } } })
    .shot(at('t6') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.18), 0.3, pop)));
  };
});
