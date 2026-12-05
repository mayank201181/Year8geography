/* Scene 0: Cold open (no card). Room G3 — Compass brings a giant tape measure over St Davids (<2,000, official city)
   vs Dhaka's huge suburbs, Maya explains rules vary (Denmark 200 vs Japan tens of thousands), Monsoon acts out city heat/smog,
   Atlas shows the 2007–2008 50% urban turning point (~57% in 2023), Mr Lim introduces Cities & Megacities, Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 15: Cities & Megacities'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* props */
  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  // St Davids vs Dhaka suburbs mystery panel
  const mystG = G(d.fg);
  E('rect', { x: -335, y: -205, width: 670, height: 410, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, mystG);
  T(mystG, 0, -162, 'WHAT MAKES SOMEWHERE A CITY?', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Left card: St Davids
  const leftBox = G(mystG); tr(leftBox, -162, 18);
  E('rect', { x: -146, y: -148, width: 292, height: 296, rx: 16, fill: '#12314A', stroke: GEO.emerald, 'stroke-width': 3 }, leftBox);
  T(leftBox, 0, -108, 'ST DAVIDS, WALES', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // tiny cathedral silhouette
  E('path', { d: 'M-56,16 L-56,-28 L-28,-52 L0,-28 L0,-68 L18,-86 L36,-68 L36,-28 L56,-28 L56,16 Z', fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 2.5 }, leftBox);
  T(leftBox, 0, 56, '< 2,000 people', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cTag = chip(leftBox, 'OFFICIAL CITY ✓', { size: 20, fill: '#065F46', stroke: '#56D69B', sw: 2.5, padX: 14, h: 36 }); tr(cTag, 0, 108);

  // Right card: Dhaka edge suburbs
  const rightBox = G(mystG); tr(rightBox, 162, 18);
  E('rect', { x: -146, y: -148, width: 292, height: 296, rx: 16, fill: '#12314A', stroke: GEO.amber, 'stroke-width': 3 }, rightBox);
  T(rightBox, 0, -108, 'DHAKA SUBURBS', { size: 21, weight: 800, anchor: 'middle', fill: GEO.amber });
  // dense multi-block towers silhouette
  [[-66, -42, 26, 58], [-34, -64, 28, 80], [0, -50, 26, 66], [32, -72, 30, 88]].forEach(([bx, by, bw, bh]) => {
    E('rect', { x: bx, y: by, width: bw, height: bh, rx: 2, fill: '#CBD5E1', stroke: '#0F172A', 'stroke-width': 2 }, rightBox);
  });
  T(rightBox, 0, 56, 'Tens of thousands', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const nTag = chip(rightBox, 'NOT A CITY?!', { size: 20, fill: '#7F1D1D', stroke: '#F87171', sw: 2.5, padX: 14, h: 36 }); tr(nTag, 0, 108);

  const rulesCard = geoCard(d.fg, '**No single world-wide rule!**\n• **St Davids:** granted city status by the UK monarch\n• **Denmark:** as few as **200** people = urban\n• **Japan:** needs **tens of thousands** to be a city', { w: 660, size: 27, tab: 'COUNTRY RULES', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  const heatCard = geoCard(d.fg, '**Monsoon’s “City Simulation”:**\nConcrete **heat island** + traffic **winter smog**!\nWait — why do tens of millions still move IN?', { w: 610, size: 28, tab: 'ROOM G3 CHAOS', tabCol: '#6366F1', stroke: GEO.sky, boldFill: '#FFE45C' });

  const halfStat = geoStat(d.fg, '50% → ~57%', 'Passed 50% urban in 2007–2008 · ~57% in 2023', { w: 630, size: 60, tab: 'URBAN TURNING POINT', tabCol: '#0284C7', stroke: GEO.gold });

  const planCard = geoCard(d.fg, '**Today in Room G3 — Cities & Megacities:**\n**1.** Settlement hierarchy & % urban   **2.** City life & land-use zones\n**3.** Megacities (10 million+)   **4.** Push, pull & natural increase\n**5.** HICs vs LICs/NEEs & counter-urbanisation', { w: 690, size: 25, tab: 'EPISODE 15 MAP', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('st_davids') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('dhaka') - 0.05, { set: 'room', cast: { maya: { x: 220, y: 495, s: 0.96, mood: 'happy', hand: 0.7 } } })
    .shot(at('heat') - 0.05, { set: 'room', cast: { monsoon: { x: 220, y: 455, s: 0.94, mood: 'happy', rain: 0.9 }, mr_lim: { x: 1020, y: 505, s: 0.84, mood: 'deadpan', clip: 1 } } })
    .shot(at('half') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.06, mood: 'happy' } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('compass', at('st_davids') + 0.1, 2.8);
  d.lower('maya', at('dhaka') + 0.1, 2.8);
  d.lower('monsoon', at('heat') + 0.1, 2.8);
  d.lower('atlas', at('half') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 2.8);
  d.shake(at('st_davids') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(mystG, at('st_davids') + 0.06, end('st_davids') + 0.2, 775, 370);
  d.pop(rulesCard, at('dhaka') + 0.06, end('dhaka') + 0.2, 775, 360);
  d.pop(heatCard, at('heat') + 0.08, end('heat') + 0.2, 650, 290);
  d.pop(halfStat, at('half') + 0.08, end('half') + 0.2, 785, 365);
  d.pop(planCard, at('lim') + 0.08, end('lim') + 0.2, 775, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    op(leftBox, P(t, mid('st_davids', 0.12), 0.35, pop));
    op(rightBox, P(t, mid('st_davids', 0.52), 0.35, pop));
  };
});
