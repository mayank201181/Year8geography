/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six classic Year 8 Geography exam traps!', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 4 colour-coded memory hooks in one tidy panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -184, 'FOUR POPULATION MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**CLOCC** — Continents, Latitude, Oceans, Countries, Compass', GEO.sky],
    ['2', '**Really Cold Weather Stops Rice Harvests** (Physical 6)', GEO.amber],
    ['3', '**Jolly Trains Stop People Heading Places** (Human 6)', GEO.emerald],
    ['4', '**PEEL + Judgement** — Point, Evidence, Explain, Link + Judge', GEO.violet],
  ];
  const hookRows = hookData.map(([num, txt, col], i) => {
    const r = G(hooksG); tr(r, 0, -114 + i * 94);
    E('rect', { x: -326, y: -36, width: 652, height: 72, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -294, cy: 0, r: 20, fill: col }, r);
    T(r, -294, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -262, 8, txt, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Dividing area ÷ population, or forgetting units\n✓  **Population ÷ area** · ALWAYS write **people per km²**!'],
    ['t2', 'TRAP 2', '✗  Mixing distribution & density, or saying dense = poor\n✓  **Distribution = where** · **Density = / km²** · Singapore (~8,160) is wealthy!'],
    ['t3', 'TRAP 3', '✗  Trusting a national average across the whole country\n✓  **Egypt averages 110 / km²**, yet the Nile strip is **2,090 / km²**!'],
    ['t4', 'TRAP 4', '✗  Explaining WHY for “describe”, or writing vague lines\n✓  **Describe = WHERE** + named places, figures & **CLOCC**!'],
    ['t5', 'TRAP 5', '✗  Giving only physical factors, or listing with no “so…”\n✓  Mix **physical + human**, explain **how**, end with a **judgement**!'],
    ['t6', 'TRAP 6', '✗  Dividing by the NEW value in percentage change\n✓  Always divide change by the **ORIGINAL** value × 100!'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 690, size: 27, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t2') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.7 } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.20), 0.3, pop)));
  };
});
