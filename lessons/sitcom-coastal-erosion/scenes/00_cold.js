/* Scene 0: Cold open (no card). Room G3 before coastal fieldwork — Maya's Singapore land-growth puzzle
   (580 km² -> 735 km² with no volcano), Monsoon splashes the lab wave tank, Compass panics over fetch & wind,
   Atlas introduces reclaimed land, Maya flags weathering vs erosion, Mr Lim sets the roadmap, Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 11: Waves, Weathering & Erosion'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* ---------- Props ---------- */
  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  // Singapore land-growth puzzle visual (580 km² -> 735 km²)
  const puzG = G(d.fg);
  E('rect', { x: -330, y: -195, width: 660, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, puzG);
  T(puzG, 0, -148, 'SINGAPORE LAND AREA PUZZLE', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // 1960s bar vs Today bar
  E('rect', { x: -270, y: -96, width: 220, height: 158, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: '#38BDF8', 'stroke-width': 3 }, puzG);
  T(puzG, -160, -56, '1960s', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(puzG, -160, 4, '~580', { size: 54, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(puzG, -160, 40, 'km²', { size: 24, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const pArr = arrow(puzG, -34, -18, 34, -18, { color: GEO.gold, width: 6, head: 18 });

  E('rect', { x: 50, y: -96, width: 220, height: 158, rx: 14, fill: 'rgba(15,62,48,0.9)', stroke: GEO.emerald, 'stroke-width': 3 }, puzG);
  T(puzG, 160, -56, 'TODAY', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(puzG, 160, 4, '~735', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(puzG, 160, 40, 'km² (+¼ more!)', { size: 22, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  const noVolc = chip(puzG, 'NO VOLCANO ERUPTED — WHERE DID IT COME FROM?', { size: 21, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(noVolc, 0, 124);

  // Monsoon's splashing lab wave tank
  const tankG = G(d.fg);
  E('rect', { x: -300, y: -175, width: 600, height: 350, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, tankG);
  T(tankG, 0, -128, 'ROOM G3 WAVE TANK (OVERFLOWING!)', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -240, y: -90, width: 480, height: 195, rx: 10, fill: '#0C2B42', stroke: '#94A3B8', 'stroke-width': 4 }, tankG);
  const tankWave = E('path', { d: '', fill: '#0EA5E9', opacity: 0.85 }, tankG);
  const splashes = [];
  for (let i = 0; i < 6; i++) {
    splashes.push(E('circle', { cx: -160 + i * 64, cy: -88, r: 9 + (i % 2) * 4, fill: '#BAE6FD' }, tankG));
  }
  T(tankG, 0, 144, 'Monsoon: “Atlantic-sized destructive waves!”', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const panicCard = geoCard(d.fg, '**STOP SPLASHING MY BRASS DIAL!**\nNo **fetch** check! No **prevailing wind** direction! Who let a storm cloud near a water tank?!', { w: 640, size: 28, tab: 'COASTAL PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  const reclaimCard = geoCard(d.fg, '**Reclaimed land:** sand & rock piled into shallow sea!\nSheltered **20 km** strait = small waves — yet **low-lying coasts** still face rising seas.', { w: 660, size: 28, tab: 'ATLAS FACT CHECK', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  const trapCard = geoCompare(d.fg,
    { title: 'WEATHERING', body: 'Breaks rock down\n**IN PLACE** (in situ)\nNothing carries it away', col: GEO.amber },
    { title: 'EROSION', body: 'Wears rock away\n**AND REMOVES IT**\nby moving waves', col: GEO.coral },
    { w: 660 }
  );

  const planCard = geoCard(d.fg, '**Cause → Process → Effect:**\n**1.** Coast as a system   **2.** Waves, swash & backwash\n**3.** Weathering in place   **4.** 4 erosion types   **5.** Mass movement', { w: 680, size: 26, tab: 'TODAY IN G3', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('puzzle') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('splash') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 445, s: 0.92, mood: 'happy', rain: 1 }, mr_lim: { x: 1035, y: 505, s: 0.82, mood: 'deadpan', clip: 1 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.96, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('reclaim') - 0.05, { conf: 'atlas', cast: { atlas: { x: 260, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.06, mood: 'smug', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 210, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.6 },
    } });

  d.lower('maya', at('puzzle') + 0.1, 2.8);
  d.lower('monsoon', at('splash') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('atlas', at('reclaim') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('splash') + 0.2, 10);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(puzG, at('puzzle') + 0.06, end('puzzle') + 0.2, 775, 355);
  d.pop(tankG, at('splash') + 0.06, end('splash') + 0.2, 635, 315);
  d.pop(panicCard, at('panic') + 0.06, end('panic') + 0.2, 780, 355);
  d.pop(reclaimCard, at('reclaim') + 0.06, end('reclaim') + 0.2, 785, 360);
  d.pop(trapCard, at('trap') + 0.06, end('trap') + 0.2, 785, 360);
  d.pop(planCard, at('lim') + 0.06, end('lim') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    pArr.set(P(t, mid('puzzle', 0.25), 0.5, easeOut));
    op(noVolc, P(t, mid('puzzle', 0.65), 0.35, pop));
    // Animated sloshing wave inside lab tank
    let wd = 'M-240,105 L-240,-10 ';
    for (let x = -240; x <= 240; x += 24) {
      const y = -12 + Math.sin(x * 0.032 - t * 9) * 32;
      wd += `L${x},${y.toFixed(1)} `;
    }
    wd += 'L240,105 Z';
    attr(tankWave, 'd', wd);
    splashes.forEach((s, i) => {
      const ph = (t * 2.2 + i * 0.23) % 1;
      attr(s, 'cy', -55 - Math.sin(ph * Math.PI) * 58);
      op(s, Math.sin(ph * Math.PI));
    });
  };
});
