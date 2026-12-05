/* Scene 0: Cold open (no card). Room G3 before East Coast Park fieldwork — Monsoon brings a desk fan and
   bucket of seawater, Compass panics over Monsoon's backwards longshore-drift sketch, Atlas previews Swanage,
   Maya introduces the 3-process coastal engine, Mr Lim sets out the 5 coastal topics, Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 12: Coastal Processes & Landforms'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* props */
  const loc = pill('Room G3 · Before East Coast Park Fieldwork', { stroke: GEO.sky });

  // Monsoon's desk fan + seawater bucket chaos panel
  const splashG = G(d.fg);
  E('rect', { x: -305, y: -175, width: 610, height: 350, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, splashG);
  T(splashG, 0, -130, 'MONSOON’S CLASSROOM WAVE LAB', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Desk fan on left
  const fanG = G(splashG); tr(fanG, -175, 10);
  E('rect', { x: -34, y: 78, width: 68, height: 18, rx: 6, fill: '#64748B', stroke: SC_INK, 'stroke-width': 3 }, fanG);
  E('rect', { x: -8, y: 42, width: 16, height: 38, fill: '#94A3B8', stroke: SC_INK, 'stroke-width': 3 }, fanG);
  E('circle', { r: 54, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 5 }, fanG);
  const blades = G(fanG);
  for (let a = 0; a < 360; a += 90) E('ellipse', { cx: 0, cy: -26, rx: 12, ry: 24, fill: '#38BDF8', transform: `rotate(${a})` }, blades);
  E('circle', { r: 10, fill: '#FFE45C' }, fanG);
  // Wind lines
  for (let i = -1; i <= 1; i++) E('path', { d: `M-105,${i * 28} Q-55,${i * 28 - 10} -15,${i * 28}`, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '14 8' }, splashG);
  // Seawater bucket on right
  E('path', { d: 'M30,-20 L52,102 L196,102 L218,-20 Z', fill: '#0284C7', stroke: '#E0F2FE', 'stroke-width': 4 }, splashG);
  E('ellipse', { cx: 124, cy: -20, rx: 94, ry: 18, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, splashG);
  T(splashG, 124, 52, 'SEAWATER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const splashes = [[75, -55], [124, -76], [176, -52], [225, -30]].map(([sx, sy]) =>
    E('path', { d: `M${sx},${sy} Q${sx + 10},${sy - 20} ${sx + 20},${sy} Q${sx + 10},${sy + 14} ${sx},${sy} Z`, fill: '#7DD3FC', stroke: '#FFFFFF', 'stroke-width': 2 }, splashG)
  );
  T(splashG, 0, 145, 'Desk fan + seawater bucket = soggy Room G3!', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Compass panic: botched longshore drift sketch
  const panicG = G(d.fg);
  E('rect', { x: -330, y: -190, width: 660, height: 380, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, panicG);
  T(panicG, 0, -145, 'MONSOON’S BROKEN BEACH SKETCH', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -290, y: -116, width: 580, height: 95, fill: '#FDE68A', stroke: '#475569', 'stroke-width': 2 }, panicG);
  E('rect', { x: -290, y: -21, width: 580, height: 112, fill: '#BAE6FD', stroke: '#475569', 'stroke-width': 2 }, panicG);
  T(panicG, -270, -86, 'BEACH', { size: 20, weight: 800, fill: '#78350F', font: FB });
  T(panicG, -270, 74, 'SEA', { size: 20, weight: 800, fill: '#0369A1', font: FB });
  // Wrong sideways backwash arrow
  arrow(panicG, -160, -35, -75, -95, { color: '#1D4ED8', width: 5, head: 14 });
  arrow(panicG, -75, -95, 25, -32, { color: '#DC2626', width: 5, head: 14 });
  T(panicG, 44, -68, 'Backwash sideways?!', { size: 22, weight: 800, fill: '#991B1B' });
  T(panicG, 44, 42, 'Prevailing wind: ???', { size: 22, weight: 800, fill: '#991B1B' });
  const badStamp = geoStamp(panicG, 'WRONG SKETCH!', '#EF4444');
  tr(badStamp, 0, 132, 0.72);

  // Atlas preview card (Dorset to Singapore)
  const atlasCard = geoCard(d.fg, '**LAND vs SEA — COASTAL BATTLEGROUND**\nFrom **Swanage Bay**, **Durdle Door** & **Old Harry Rocks** in Dorset to **East Coast Park** in Singapore!', { w: 650, size: 28, tab: 'FIELDWORK BRIEF', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  // Maya 3-process engine
  const engineG = G(d.fg);
  E('rect', { x: -335, y: -175, width: 670, height: 350, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, engineG);
  T(engineG, 0, -124, 'THREE LINKED COASTAL PROCESSES', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const pillars = [
    ['1. EROSION', 'Wears rock away\n& removes it', GEO.coral, -210],
    ['2. TRANSPORT', 'Moves sand &\npebbles along', GEO.sky, 0],
    ['3. DEPOSITION', 'Drops load when\nwaves lose energy', GEO.emerald, 210],
  ].map(([ttl, sub, col, px]) => {
    const p = G(engineG); tr(p, px, 22);
    E('rect', { x: -94, y: -102, width: 188, height: 204, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3.5 }, p);
    T(p, 0, -56, ttl, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(p, 0, 8, sub, { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 29 });
    return p;
  });

  // Mr Lim roadmap
  const planCard = geoCard(d.fg, '**TODAY IN ROOM G3:**\n**1.** Headlands & bays   **2.** Caves, arches, stacks & stumps\n**3.** Longshore drift   **4.** Spits, bars & tombolos\n**5.** Holding the line — Dorset to Singapore!', { w: 670, size: 27, tab: 'EPISODE 12 PLAN', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('splash') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 455, s: 0.94, mood: 'happy', rain: 1 }, mr_lim: { x: 1020, y: 505, s: 0.84, mood: 'deadpan', clip: 1 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.96, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('atlas') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('maya') - 0.05, { conf: 'maya', cast: { maya: { x: 265, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('monsoon', at('splash') + 0.1, 2.7);
  d.lower('compass', at('panic') + 0.1, 2.7);
  d.lower('atlas', at('atlas') + 0.1, 2.7);
  d.lower('maya', at('maya') + 0.1, 2.7);
  d.lower('mr_lim', at('lim') + 0.1, 2.8);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(splashG, at('splash') + 0.06, end('splash') + 0.2, 650, 315);
  d.pop(panicG, at('panic') + 0.06, end('panic') + 0.2, 780, 365);
  d.pop(atlasCard, at('atlas') + 0.06, end('atlas') + 0.2, 785, 360);
  d.pop(engineG, at('maya') + 0.06, end('maya') + 0.2, 785, 365);
  d.pop(planCard, at('lim') + 0.06, end('lim') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    tr(blades, 0, 0, 1, (t * 480) % 360);
    splashes.forEach((sp, i) => {
      const f = wave(t, 0.55, i * 0.25);
      tr(sp, 0, -f * 16);
    });
    badStamp.set(P(t, mid('panic', 0.45), 0.35, linear));
    pillars.forEach((p, i) => op(p, P(t, mid('maya', 0.18 + i * 0.25), 0.35, pop)));
  };
});
