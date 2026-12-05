/* Scene 0: Cold open (no card). Room G3 before fieldwork — Wei Ling's ambiguous church text with 3 churches,
   Compass panics over missing grid/key, Monsoon tries to rain indoors, Atlas gets dizzy, Maya solves it with 463217,
   Mr Lim introduces The Geographer's Toolkit, Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  const room = d.add('room', geoMapRoom(d.bg));
  const title = d.add('title', geoTitle(d.bg, "Episode 1: The Geographer's Toolkit"), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* props */
  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  // Wei Ling's text + mini map showing 3 churches
  const textG = G(d.fg);
  E('rect', { x: -320, y: -195, width: 640, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, textG);
  // phone text bubble
  E('rect', { x: -290, y: -168, width: 580, height: 84, rx: 16, fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 2.5 }, textG);
  T(textG, -268, -135, 'WEI LING → ARJUN', { size: 20, weight: 800, fill: '#CCFBF1', font: FB });
  T(textG, -268, -100, '“Meet me at the church on the map.”', { size: 27, weight: 700, fill: '#FFFFFF' });
  // mini map with 3 identical churches
  E('rect', { x: -290, y: -64, width: 580, height: 234, rx: 14, fill: '#E2F2E9', stroke: '#475569', 'stroke-width': 3 }, textG);
  for (let gx = -174; gx <= 174; gx += 116) E('line', { x1: gx, y1: -64, x2: gx, y2: 170, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, textG);
  for (let gy = 14; gy <= 92; gy += 78) E('line', { x1: -290, y1: gy, x2: 290, y2: gy, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, textG);
  const churches = [[-190, 26, 'Church #1?'], [10, 108, 'Church #2?'], [175, -2, 'Church #3?']].map(([cx, cy, lbl]) => {
    const cg = G(textG); tr(cg, cx, cy);
    E('circle', { r: 24, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, cg);
    E('circle', { r: 9, fill: '#1E293B' }, cg);
    E('path', { d: 'M0,-20 V-8 M-7,-14 H7', stroke: '#1E293B', 'stroke-width': 3 }, cg);
    T(cg, 0, 44, lbl, { size: 22, weight: 800, anchor: 'middle', fill: '#991B1B' });
    return cg;
  });

  const panicCard = geoCard(d.fg, '**NO GRID REF?!  NO NORTH ARROW?!**\nNo key either! We’ll lose Arjun in woodland square **4520**!', { w: 620, size: 29, tab: 'FIELDWORK PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });
  const rainCard = geoCard(d.fg, '**Monsoon’s “Bright Idea”:**\nRain on the paper map indoors until only one church is left!', { w: 610, size: 29, tab: 'BAD PLAN', tabCol: '#6366F1', stroke: GEO.sky, boldFill: '#FFE45C' });
  const dizzyCard = geoCompare(d.fg,
    { title: 'LATITUDE (Parallels)', body: 'Runs **east–west**\nMeasures North or South of Equator', col: GEO.amber },
    { title: 'LONGITUDE (Meridians)', body: 'Runs **north–south**\nMeasures East or West of Greenwich', col: GEO.violet },
    { w: 650 }
  );
  const pinStat = geoStat(d.fg, '463217', 'Exact church · within about 100 m of the door', { w: 580, size: 64, tab: '6-FIGURE GRID REF', tabCol: '#0F766E', stroke: GEO.emerald });
  const planCard = geoCard(d.fg, '**The Geographer’s Toolkit:**\n**1.** Grid references & compass   **2.** Latitude & longitude\n**3.** Scale & distance   **4.** Graphs & charts   **5.** TEA & CLOCC', { w: 660, size: 27, tab: 'TODAY IN G3', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('text') - 0.05, { set: 'room', cast: { maya: { x: 220, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 230, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('rain') - 0.05, { set: 'room', cast: { monsoon: { x: 220, y: 450, s: 0.94, mood: 'happy', rain: 1 }, mr_lim: { x: 1015, y: 505, s: 0.84, mood: 'deadpan', clip: 1 } } })
    .shot(at('dizzy') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('maya') - 0.05, { conf: 'maya', cast: { maya: { x: 265, y: 455, s: 1.08, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('maya', at('text') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('monsoon', at('rain') + 0.1, 2.8);
  d.lower('atlas', at('dizzy') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(textG, at('text') + 0.06, end('text') + 0.2, 775, 345);
  d.pop(panicCard, at('panic') + 0.08, end('panic') + 0.2, 775, 330);
  d.pop(rainCard, at('rain') + 0.08, end('rain') + 0.2, 650, 290);
  d.pop(dizzyCard, at('dizzy') + 0.08, end('dizzy') + 0.2, 785, 345);
  d.pop(pinStat, at('maya') + 0.08, end('maya') + 0.2, 785, 355);
  d.pop(planCard, at('lim') + 0.08, end('lim') + 0.2, 775, 340);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    churches.forEach((cg, i) => {
      const p = P(t, mid('text', 0.3 + i * 0.18), 0.35, pop);
      op(cg, clamp(p * 2));
    });
  };
});
