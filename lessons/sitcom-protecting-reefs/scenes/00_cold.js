/* Scene 0: Cold open (no card). Room G3 — Monsoon tries to ban every boat & human from the GBR,
   Atlas warns about 64,000 jobs & A$6.4B/yr, Compass panics over an unlabelled zone map with no key,
   Maya poses the 344,000 km² vs global threat puzzle, Mr Lim introduces the mission, Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 14: Protecting Coral Reefs'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  /* Monsoon's "BAN EVERYONE" poster over a miniature reef */
  const banG = G(d.fg);
  E('rect', { x: -325, y: -195, width: 650, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, banG);
  E('rect', { x: -295, y: -165, width: 590, height: 215, rx: 14, fill: linGrad('#0EA5E9', '#0369A1', true), stroke: '#38BDF8', 'stroke-width': 2.5 }, banG);
  // miniature reef ovals + boat
  [[-160, -25, 65, 22], [10, -45, 78, 25], [165, -18, 60, 20]].forEach(([cx, cy, rx, ry]) => {
    E('ellipse', { cx, cy, rx, ry, fill: '#FDBA74', stroke: '#EA580C', 'stroke-width': 2.5 }, banG);
  });
  // giant red prohibition circle + slash
  const banRing = G(banG); tr(banRing, 0, -58);
  E('circle', { r: 78, fill: 'rgba(220,38,38,0.22)', stroke: '#EF4444', 'stroke-width': 11 }, banRing);
  E('line', { x1: -55, y1: -55, x2: 55, y2: 55, stroke: '#EF4444', 'stroke-width': 11, 'stroke-linecap': 'round' }, banRing);
  T(banG, 0, 96, 'MONSOON’S “SIMPLE” PLAN:', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(banG, 0, 134, '**BAN ALL BOATS, FISHERS & TOURISTS!**', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(banG, 0, 168, '(Zero humans allowed on 344,000 km² of sea!)', { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* Atlas economic warning stat */
  const jobsStat = geoStat(d.fg, '64,000 JOBS', 'About A$6.4 billion a year at risk (2017 estimate)', { w: 630, size: 58, tab: 'ECONOMIC REALITY', tabCol: '#D97706', stroke: GEO.gold });

  /* Compass unlabelled zone panic map */
  const panicG = G(d.fg);
  E('rect', { x: -325, y: -195, width: 650, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, panicG);
  T(panicG, 0, -148, 'MARINE PARK MAP — KEY MISSING?!', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const swatches = [
    [-215, -35, '#4ADE80', 'GREEN ???', 'Fish here?'],
    [-72, -35, '#F9A8D4', 'PINK ???', 'Swim here?'],
    [72, -35, '#FDE047', 'YELLOW ???', '1 hook?'],
    [215, -35, '#60A5FA', 'BLUE ???', 'Ships?'],
  ].map(([x, y, col, top, sub]) => {
    const sg = G(panicG); tr(sg, x, y);
    E('rect', { x: -64, y: -74, width: 128, height: 148, rx: 14, fill: col, stroke: '#0F172A', 'stroke-width': 3.5 }, sg);
    T(sg, 0, -20, '?', { size: 64, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(sg, 0, 32, top, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(sg, 0, 56, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#1E293B', font: FB });
    return sg;
  });
  T(panicG, 0, 128, '**NEVER GUESS ZONE COLOURS — READ THE KEY FIRST!**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* Maya puzzle card & Mr Lim mission card */
  const puzzleCard = geoCard(d.fg, '**THE BIG GEOGRAPHY PUZZLE:**\nHow do you protect a **344,000 km²** coral reef when its biggest threat comes from the **whole planet**?', { w: 640, size: 30, tab: 'LOCAL vs GLOBAL', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });
  const planCard = geoCard(d.fg, '**TODAY’S MISSION IN ROOM G3:**\n**1.** GBR facts & stakeholders   **2.** Marine Park zoning\n**3.** The 6-tool management kit   **4.** Local vs global threats\n**5.** Protecting reefs in **Singapore** (Sisters’ Islands)', { w: 665, size: 26, tab: 'EPISODE 14', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('ban') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 455, s: 0.96, mood: 'smug', rain: 0.5 } } })
    .shot(at('jobs') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 220, y: 480, s: 0.96, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('puzzle') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.4 },
    } });

  d.lower('monsoon', at('ban') + 0.1, 2.8);
  d.lower('atlas', at('jobs') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('maya', at('puzzle') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 2.8);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(banG, at('ban') + 0.06, end('ban') + 0.2, 775, 355);
  d.pop(jobsStat, at('jobs') + 0.06, end('jobs') + 0.2, 780, 360);
  d.pop(panicG, at('panic') + 0.06, end('panic') + 0.2, 775, 355);
  d.pop(puzzleCard, at('puzzle') + 0.06, end('puzzle') + 0.2, 780, 360);
  d.pop(planCard, at('lim') + 0.06, end('lim') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const pBan = P(t, mid('ban', 0.35), 0.35, pop);
    tr(banRing, 0, -58, 0.5 + 0.5 * clamp(pBan));
    op(banRing, clamp(pBan * 2));
    swatches.forEach((sg, i) => {
      const p = P(t, mid('panic', 0.12 + i * 0.14), 0.3, pop);
      op(sg, clamp(p * 2));
    });
  };
});
