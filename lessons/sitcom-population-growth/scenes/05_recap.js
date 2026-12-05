/* Scene 5: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 Geography exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 tidy hook rows inside one panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -178, 'FOUR POPULATION MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**1-2-3 billion:** 1804, 1927, 1960  (phone number!)', GEO.sky],
    ['2', '**Births minus Deaths, Drop a zero**  (÷ 10 = RNI %)', GEO.emerald],
    ['3', '**Happy Elephants Love Lazy Days**  (5 DTM stages)', GEO.amber],
    ['4', '**Death Departs first, Births Behind**  (DTM time lag)', GEO.rose],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -110 + i * 94);
    E('rect', { x: -324, y: -34, width: 648, height: 68, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -290, cy: 0, r: 20, fill: col }, r);
    T(r, -290, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -258, 8, txt, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Forgetting ÷ 10 (25% not 2.5%), subtracting backwards, or no units\n✓  **RNI (%) = (BR − DR) ÷ 10** · rates **per 1,000/yr**, RNI in **%**'],
    ['t2', 'TRAP 2', '✗  “People had more babies” or “growing faster than ever”\n✓  **Death rates fell** · rate peaked **>2%** (1960s), now **<1%**'],
    ['t3', 'TRAP 3', '✗  Birth & death fall together, or swapping Stage 2 & Stage 3\n✓  **Stage 2: death falls first** · **Stage 3: birth follows**'],
    ['t4', 'TRAP 4', '✗  Listing “food, medicine” or describing J-curve with zero numbers\n✓  Explain **how** each cuts deaths + quote **years & figures**'],
    ['t5', 'TRAP 5', '✗  Ignoring immigration in Stage 5, or dividing by NEW in % change\n✓  **Singapore** grows via immigration · always **divide by OLD**'],
    ['t6', 'TRAP 6', '✗  Writing “population WILL be 10.3 billion” as certain fact\n✓  Write **“is projected to be about 10.3 billion”** (assumptions!)'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 695, size: 27, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.7 } } })
    .shot(at('t4') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.04 + i * 0.18), 0.3, pop)));
  };
});
