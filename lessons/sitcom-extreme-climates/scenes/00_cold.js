/* Scene 0: Cold open (no card). Room G3 — Monsoon packs an umbrella for Antarctica,
   Atlas compares Antarctica vs Singapore, Maya teases snowy Kilimanjaro near the Equator,
   Compass panics over Singapore vs Sahara rainfall scales, Maya unveils the 4 climate controls,
   Mr Lim introduces Episode 7, and Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 7: Extreme Environments & Their Climates'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  /* Monsoon's chaotic packing kit */
  const packG = G(d.fg);
  E('rect', { x: -315, y: -190, width: 630, height: 380, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, packG);
  T(packG, 0, -142, 'MONSOON’S EXPEDITION KIT', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const items = [
    [-195, 10, '#F59E0B', 'SUNBLOCK', 'Sahara'],
    [0, 10, '#38BDF8', 'SKI GOGGLES', 'Alps'],
    [195, 10, '#EF4444', 'UMBRELLA?!', 'Antarctica'],
  ].map(([ix, iy, col, title, sub], idx) => {
    const ig = G(packG); tr(ig, ix, iy);
    E('rect', { x: -86, y: -102, width: 172, height: 204, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, ig);
    if (idx === 0) {
      // Sunblock bottle
      E('rect', { x: -24, y: -56, width: 48, height: 68, rx: 10, fill: '#FDE047', stroke: '#92400E', 'stroke-width': 3 }, ig);
      E('rect', { x: -12, y: -74, width: 24, height: 20, rx: 4, fill: '#FFFFFF', stroke: '#92400E', 'stroke-width': 2.5 }, ig);
      T(ig, 0, -16, 'SPF', { size: 17, weight: 800, anchor: 'middle', fill: '#92400E' });
    } else if (idx === 1) {
      // Ski goggles
      E('rect', { x: -50, y: -52, width: 100, height: 42, rx: 16, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3.5 }, ig);
      E('path', { d: 'M-12,-10 Q0,-26 12,-10', fill: '#0A2233', stroke: '#FFFFFF', 'stroke-width': 2.5 }, ig);
    } else {
      // Giant umbrella
      E('path', { d: 'M-52,-20 A52,44 0 0,1 52,-20 Z', fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 3 }, ig);
      E('path', { d: 'M0,-20 L0,16 Q0,28 -12,28', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 4, 'stroke-linecap': 'round' }, ig);
    }
    T(ig, 0, 56, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(ig, 0, 84, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ig;
  });
  const umbX = cross(packG, 36, '#EF4444'); tr(umbX, 195, -14);

  /* Antarctica vs Singapore compare */
  const desertCmp = geoCompare(d.fg,
    { title: 'ANTARCTICA', body: '~**14 million km²**\n**0** permanent residents\nIce-cold — yet a **DESERT!**', col: GEO.sky },
    { title: 'SINGAPORE', body: 'Under **750 km²**\n~**6 million** people\nWarm, wet equatorial climate', col: GEO.emerald },
    { w: 680 }
  );

  /* Kilimanjaro card */
  const kiliStat = geoStat(d.fg, '5,900 m', 'Mount Kilimanjaro · snow & ice only ~340 km from Equator!', { w: 660, size: 60, tab: 'HEIGHT BEATS LATITUDE', tabCol: '#0284C7', stroke: GEO.sky });

  /* Scale panic card */
  const scaleCard = geoCard(d.fg, '**CHECK THE RAINFALL SCALE!**\nSingapore axis: **0–350 mm**   vs   Sahara axis: **0–10 mm**\nSame bar height on paper ≠ same amount of rain!', { w: 660, size: 27, tab: 'CLIMATE GRAPH PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* Four climate controls */
  const ctrlCard = geoCard(d.fg, '**Four Big Climate Controls:**\n**1.** Latitude (sun angle)   **2.** Altitude (height)\n**3.** Rising & sinking air   **4.** Distance from the sea', { w: 660, size: 28, tab: 'WHY EXTREMES EXIST', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* Episode roadmap */
  const planCard = geoCard(d.fg, '**Today in Room G3:**\n**1.** What makes a place extreme?   **2.** Hot deserts & Hadley cells\n**3.** Polar ice (the 3 As)   **4.** Mountains   **5.** Climate graphs', { w: 670, size: 26, tab: 'EPISODE 7 MISSION', tabCol: '#0284C7', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('pack') - 0.05, { set: 'room', cast: { monsoon: { x: 210, y: 455, s: 0.94, mood: 'happy', rain: 0.9 }, mr_lim: { x: 1025, y: 505, s: 0.82, mood: 'deadpan', clip: 1 } } })
    .shot(at('desert') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('kili') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('controls') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('monsoon', at('pack') + 0.1, 2.8);
  d.lower('atlas', at('desert') + 0.1, 2.8);
  d.lower('maya', at('kili') + 0.1, 2.6);
  d.lower('compass', at('scale') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 2.8);
  d.shake(at('scale') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(packG, at('pack') + 0.06, end('pack') + 0.2, 650, 325);
  d.pop(desertCmp, at('desert') + 0.08, end('desert') + 0.2, 785, 360);
  d.pop(kiliStat, at('kili') + 0.08, end('kili') + 0.2, 775, 350);
  d.pop(scaleCard, at('scale') + 0.08, end('scale') + 0.2, 775, 345);
  d.pop(ctrlCard, at('controls') + 0.08, end('controls') + 0.2, 785, 355);
  d.pop(planCard, at('lim') + 0.08, end('lim') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    items.forEach((ig, i) => op(ig, P(t, mid('pack', 0.08 + i * 0.22), 0.3, pop)));
    op(umbX, P(t, mid('pack', 0.72), 0.3, pop));
  };
});
