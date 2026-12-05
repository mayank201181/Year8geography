/* Scene 0: Cold open (no card). Room G3 mapping 8.1 billion humans — Monsoon's even butter-on-toast idea,
   Atlas's random-land pin (Sahara), Maya's random-person pin (Asia 59%), Compass panicking over a wrong
   Mongolia choropleth shade, Maya's lumpy Earth, Mr Lim's roadmap, and Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 2: Where Do People Live?'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* ---------- Props ---------- */
  const loc = pill('Room G3 · East Coast International School · 8.1 Billion People', { stroke: GEO.sky });

  // Butter-on-toast vs reality panel ('butter')
  const butterG = G(d.fg);
  E('rect', { x: -310, y: -185, width: 620, height: 370, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, butterG);
  T(butterG, 0, -135, 'MONSOON’S THEORY: BUTTER ON TOAST', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left slice: flat even butter
  const slL = G(butterG); tr(slL, -145, 22);
  E('rect', { x: -102, y: -96, width: 204, height: 184, rx: 24, fill: '#B45309', stroke: '#78350F', 'stroke-width': 4 }, slL);
  E('rect', { x: -86, y: -80, width: 172, height: 152, rx: 14, fill: '#FDE047' }, slL);
  T(slL, 0, 8, 'Evenly spread?', { size: 22, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(slL, 0, 122, 'WRONG!', { size: 23, weight: 800, anchor: 'middle', fill: '#EF4444' });
  // Right slice: lumpy real Earth
  const slR = G(butterG); tr(slR, 145, 22);
  E('rect', { x: -102, y: -96, width: 204, height: 184, rx: 24, fill: '#B45309', stroke: '#78350F', 'stroke-width': 4 }, slR);
  E('rect', { x: -86, y: -80, width: 172, height: 152, rx: 14, fill: '#FEF3C7' }, slR);
  E('ellipse', { cx: 34, cy: -16, rx: 46, ry: 42, fill: '#F59E0B', stroke: '#B45309', 'stroke-width': 3 }, slR);
  E('ellipse', { cx: -32, cy: -34, rx: 22, ry: 16, fill: '#F59E0B', stroke: '#B45309', 'stroke-width': 2.5 }, slR);
  E('ellipse', { cx: -12, cy: 26, rx: 10, ry: 28, fill: '#F59E0B', stroke: '#B45309', 'stroke-width': 2.5 }, slR);
  T(slR, 0, 122, 'REAL EARTH = LUMPY!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Dual Pin-Drop Panel ('land' -> 'person')
  const pinG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, pinG);
  T(pinG, 0, -162, 'THE BLINDFOLD PIN TEST', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left box: Random LAND
  const boxL = G(pinG); tr(boxL, -162, 18);
  E('rect', { x: -152, y: -146, width: 304, height: 292, rx: 18, fill: '#172536', stroke: GEO.amber, 'stroke-width': 3.5 }, boxL);
  T(boxL, 0, -106, '1. RANDOM LAND', { size: 23, weight: 800, anchor: 'middle', fill: GEO.amber });
  // Desert dunes icon
  E('rect', { x: -115, y: -82, width: 230, height: 112, rx: 12, fill: '#0C2434', stroke: '#475569', 'stroke-width': 2 }, boxL);
  E('path', { d: 'M-115,30 L-115,-8 Q-55,-42 10,-6 Q65,-34 115,-4 L115,30 Z', fill: '#FBBF24' }, boxL);
  const pinL = G(boxL);
  E('line', { x1: 0, y1: -56, x2: 0, y2: -10, stroke: '#F8FAFC', 'stroke-width': 4 }, pinL);
  E('circle', { cx: 0, cy: -60, r: 13, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, pinL);
  T(boxL, 0, 68, '**Empty Sahara!**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(boxL, 0, 102, 'Desert · ice · mountains', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(boxL, 0, 128, 'forest · tundra', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right box: Random PERSON
  const boxR = G(pinG); tr(boxR, 162, 18);
  E('rect', { x: -152, y: -146, width: 304, height: 292, rx: 18, fill: '#0F2E2A', stroke: GEO.emerald, 'stroke-width': 3.5 }, boxR);
  T(boxR, 0, -106, '2. RANDOM PERSON', { size: 23, weight: 800, anchor: 'middle', fill: GEO.emerald });
  E('rect', { x: -115, y: -82, width: 230, height: 112, rx: 12, fill: '#0A2233', stroke: '#22C55E', 'stroke-width': 2 }, boxR);
  T(boxR, 0, -12, '59%', { size: 64, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pinR = G(boxR);
  E('line', { x1: 78, y1: -62, x2: 78, y2: -22, stroke: '#F8FAFC', 'stroke-width': 4 }, pinR);
  E('circle', { cx: 78, cy: -66, r: 12, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, pinR);
  T(boxR, 0, 68, '**Probably Asia!**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(boxR, 0, 102, 'Nearly 6 in 10 humans', { size: 20, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });
  T(boxR, 0, 128, 'live in Asia (2024)', { size: 20, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  // Compass choropleth key panic card ('panic')
  const panicCard = geoCard(d.fg, '**KEY ALERT! MONGOLIA IS NOT DARK BROWN!**\nMongolia has only **2.2 people per km²** — it needs the **palest** choropleth shade!', { w: 660, size: 29, tab: 'CHECK THE KEY!', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  // Lumpy pattern summary ('lumpy')
  const lumpyCard = geoCompare(d.fg,
    { title: 'PACKED CLUSTERS', body: '**River valleys**\n**Coastal plains**\n**Big cities**', col: GEO.emerald },
    { title: 'ALMOST EMPTY', body: '**Hot deserts**\n**Ice & tundra**\n**High mountains**', col: GEO.sky },
    { w: 660 }
  );

  // Roadmap ('lim')
  const planCard = geoCard(d.fg, '**Today in Room G3:**\n**1.** World distribution & CLOCC   **2.** Density & choropleth maps\n**3.** Physical factors   **4.** Human factors (Singapore HDB)\n**5.** Case studies: Egypt, Australia & Brazil', { w: 680, size: 26, tab: 'EPISODE 2 PLAN', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('butter') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 455, s: 0.94, mood: 'happy', rain: 0.9 }, mr_lim: { x: 1030, y: 505, s: 0.80, mood: 'deadpan', clip: 1 } } })
    .shot(at('land') - 0.05, { conf: 'atlas', cast: { atlas: { x: 245, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('person') - 0.05, { conf: 'maya', cast: { maya: { x: 245, y: 455, s: 1.04, mood: 'happy', hand: 0.8 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 220, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('lumpy') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('monsoon', at('butter') + 0.1, 2.7);
  d.lower('atlas', at('land') + 0.1, 2.7);
  d.lower('maya', at('person') + 0.1, 2.7);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 2.8);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(butterG, at('butter') + 0.06, end('butter') + 0.2, 640, 315);
  d.pop(panicCard, at('panic') + 0.08, end('panic') + 0.2, 775, 345);
  d.pop(lumpyCard, at('lumpy') + 0.08, end('lumpy') + 0.2, 775, 345);
  d.pop(planCard, at('lim') + 0.08, end('lim') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // Pin-drop panel spans land + person
    const pVis = win(t, at('land') - 0.05, end('person') + 0.2, 0.22);
    op(pinG, pVis);
    if (pVis > 0) {
      tr(pinG, 785, 365);
      const pL = P(t, mid('land', 0.22), 0.4, pop);
      tr(pinL, 0, lerp(-32, 0, clamp(pL))); op(pinL, clamp(pL * 2));
      const pR = P(t, at('person') + 0.12, 0.45, pop);
      op(boxR, clamp(pR * 2));
      tr(pinR, 0, lerp(-28, 0, clamp(pR)));
    }
  };
});
