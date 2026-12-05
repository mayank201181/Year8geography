/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six classic exam traps for Protecting Coral Reefs', { w: 700, size: 30, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 3 memory hooks panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -186, 'THREE REEF-MANAGEMENT MEMORY HOOKS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**Zara Cleans Water To Restore Reefs**', 'Zoning · COTS · Water rules · Tourism · Restoration · Reef 2050', GEO.emerald],
    ['2', '**Green = Grab nothing · Pink = Please keep out**', 'Green = no-take (visit OK) · Pink = no entry without permit', GEO.rose],
    ['3', '**Park, Heritage, Zones, Plan: 75 – 81 – 04 – 15**', '1975 Park Act · 1981 UNESCO · 2004 ~33% green · 2015 Reef 2050', GEO.sky],
  ];
  const hookRows = hookData.map(([num, head, sub, col], i) => {
    const r = G(hooksG); tr(r, 0, -96 + i * 124);
    E('rect', { x: -326, y: -50, width: 652, height: 100, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, r);
    E('circle', { cx: -292, cy: 0, r: 21, fill: col }, r);
    T(r, -292, 8, num, { size: 23, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -258, -10, head, { size: 21, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -258, 24, sub, { size: 17, weight: 700, fill: '#BAE6FD', font: FB });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying “in Australia” or calling it one single giant reef\n✓  **CLOCC: Coral Sea, NE Queensland · ~2,300 km · ~2,900 reefs**'],
    ['t2', 'TRAP 2', '✗  Unhedged figures, or naming “zoning” without HOW\n✓  **About A$6.4B/yr (2017 est.)** + explain grazers & spillover!'],
    ['t3', 'TRAP 3', '✗  Confusing green & pink zones, or claiming zero fishing\n✓  **Green = no-take (~33%, visit OK) · Pink = no entry!**'],
    ['t4', 'TRAP 4', '✗  Mixing local & global threats, or saying bleached = dead\n✓  **Bleaching = global (alive!) · Fishing/run-off/COTS = local**'],
    ['t5', 'TRAP 5', '✗  Writing a one-sided “to what extent” exam answer\n✓  Weigh **local success + global limits** → **qualified verdict!**'],
    ['t6', 'TRAP 6', '✗  Blaming tourists alone, or putting Sisters’ Islands on GBR\n✓  Include **climate & farms** · Sisters’ Islands = **Singapore (40 ha)**'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 695, size: 27, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'annoyed', sweat: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'shock', spin: true } } })
    .shot(at('t4') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.5 } } })
    .shot(at('t5') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy', hand: 0.7 } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'happy', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.04 + i * 0.30), 0.3, pop)));
  };
});
