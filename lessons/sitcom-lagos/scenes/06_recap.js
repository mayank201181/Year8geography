/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Lagos exam traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('atlas'); d.who('compass'); d.who('monsoon');

  const banner = geoCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six classic Lagos exam traps', { w: 700, size: 31, stroke: GEO.gold, boldFill: '#FFE45C' });

  // 3 spacious memory hook rows inside a clean panel
  const hooksG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hooksG);
  T(hooksG, 0, -178, 'THREE LAGOS MEMORY HOOKS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hookData = [
    ['1', '**PUSH** (Rural push factors)', 'Poverty · Unrest · Services lacking · Harsh climate', GEO.coral],
    ['2', '**Every Wet Week, Traffic Hurts Families**', 'Electricity · Water · Waste · Traffic · Housing · Flooding', GEO.sky],
    ['3', '**SEE + WHO** (Evaluate every project)', 'Social · Economic · Environmental + WHO benefits?', GEO.emerald],
  ];
  const hookRows = hookData.map(([num, title, sub, col], i) => {
    const r = G(hooksG); tr(r, 0, -92 + i * 118);
    E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, r);
    E('circle', { cx: -290, cy: 0, r: 22, fill: col }, r);
    T(r, -290, 8, num, { size: 24, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -252, -8, title, { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    T(r, -252, 26, sub, { size: 19, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling Lagos the capital, or giving one exact population\n✓  **Abuja (since 1991)** · quote a **range (~15 to 20M+)** + source!'],
    ['t2', 'TRAP 2', '✗  Forgetting natural increase, or writing 24/1,000 as 24%\n✓  Young migrants start families · **24 ÷ 10 = 2.4%**, NOT 24%!'],
    ['t3', 'TRAP 3', '✗  Swapping push/pull, or listing factors with no link\n✓  **Push** = leave; **Pull** = go to · explain with **so / which means**!'],
    ['t4', 'TRAP 4', '✗  Calling informal work criminal or Makoko residents idle\n✓  **Mostly legal** (just untaxed) · busy fishing & timber jobs!'],
    ['t5', 'TRAP 5', '✗  Generic lines (“there is traffic”) with no dates or places\n✓  Cause → effect + **Makoko 2012, Olusosun 2018, BRT 2008, Blue 2023, Red 2024**!'],
    ['t6', 'TRAP 6', '✗  One-sided “To what extent…?” essay on Eko Atlantic\n✓  Weigh **both sides** (SEE + WHO) + finish with a **justified judgement**!'],
  ].map(([id, tab, text]) => [id, geoCard(d.fg, text, { w: 690, size: 26, tab, tabCol: '#C62828', stroke: GEO.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('t1') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('t2') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'deadpan', clip: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'annoyed', spin: true } } })
    .shot(at('t4') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('t5') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.7 } } })
    .shot(at('t6') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'happy', clip: 1 } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hooksG, at('hooks') + 0.05, end('hooks') + 0.2, 775, 380);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    hookRows.forEach((r, i) => op(r, P(t, mid('hooks', 0.05 + i * 0.26), 0.35, pop)));
  };
});
