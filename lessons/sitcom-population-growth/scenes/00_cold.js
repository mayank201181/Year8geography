/* Scene 0: Cold open (no card). Room G3 decorating for the UN's 'Day of Eight Billion' (15 Nov 2022).
   Monsoon lines up 8 straight-line balloons, Atlas gets dizzy (123 yrs vs 11 yrs), Compass panics over
   missing y-axis units & "more babies" myth, Maya explains falling death rates & the J-curve,
   Mr Lim introduces the episode roadmap, Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, "Episode 3: How Has the World's Population Grown?"), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* ---------- Props ---------- */
  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });
  const day8 = geoStat(d.fg, '8 BILLION', "UN 'Day of Eight Billion' · 15 Nov 2022", { w: 540, size: 54, tab: 'MILESTONE', tabCol: '#0F766E', stroke: GEO.teal });

  // Monsoon's naive straight-line balloon chart
  const balG = G(d.fg);
  E('rect', { x: -335, y: -200, width: 670, height: 400, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, balG);
  T(balG, 0, -154, "MONSOON'S 'STRAIGHT-LINE' BALLOONS", { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('line', { x1: -270, y1: 112, x2: 275, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, balG);
  E('line', { x1: -270, y1: 112, x2: -270, y2: -108, stroke: '#94A3B8', 'stroke-width': 3 }, balG);
  E('line', { x1: -240, y1: 88, x2: 245, y2: -86, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, balG);
  const balloons = [];
  const bCols = ['#38BDF8', '#22C55E', '#FACC15', '#FB923C', '#F472B6', '#A78BFA', '#2DD4BF', '#F87171'];
  for (let i = 0; i < 8; i++) {
    const bx = -238 + i * 68, by = 86 - i * 24;
    const bg = G(balG); tr(bg, bx, by);
    E('line', { x1: 0, y1: 18, x2: 0, y2: 40, stroke: '#CBD5E1', 'stroke-width': 2 }, bg);
    E('ellipse', { cx: 0, cy: 0, rx: 19, ry: 23, fill: bCols[i], stroke: '#0A2233', 'stroke-width': 2.5 }, bg);
    T(bg, 0, 7, String(i + 1), { size: 19, weight: 800, anchor: 'middle', fill: '#0A2233' });
    balloons.push(bg);
  }
  T(balG, 0, 156, '+1 billion every 100 years?  NOPE!', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Atlas dizzy contrast card
  const dizzyCard = geoCompare(d.fg,
    { title: '1 bn → 2 bn', body: '**1804 → 1927**\nTook **123 years**\nto add 1 billion!', col: GEO.sky },
    { title: '7 bn → 8 bn', body: '**2011 → 2022**\nTook only **11 years**\nto add 1 billion!', col: GEO.coral },
    { w: 660 }
  );

  // Compass panic card
  const panicCard = geoCard(d.fg, '**NO Y-AXIS UNITS?!**\nAnd blaming growth on bigger families?!\nCheck the real demographic evidence!', { w: 630, size: 29, tab: 'DATA PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  // Maya mini J-curve preview
  const miniJG = G(d.fg);
  E('rect', { x: -335, y: -200, width: 670, height: 400, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, miniJG);
  T(miniJG, 0, -154, 'WHY IT BENDS INTO A J-CURVE', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('path', { d: 'M-240,-100 L-240,80 L250,80', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 3 }, miniJG);
  T(miniJG, -252, -78, '8 bn', { size: 20, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(miniJG, -252, 84, '0', { size: 20, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(miniJG, -220, 108, '1800', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(miniJG, 220, 108, '2022', { size: 20, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const jLine = E('path', {
    d: 'M-225,58 L-40,36 L80,10 L145,-25 L195,-62 L222,-92',
    fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, miniJG);
  T(miniJG, 0, 155, '**Death rates fell** (food · clean water · medicine)', { size: 24, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // Mr Lim roadmap card
  const planCard = geoCard(d.fg, '**Today in Room G3:**\n**1.** The J-curve, milestones & causes\n**2.** Birth rates, death rates & RNI (%)\n**3.** The 5-stage Demographic Transition Model\n**4.** UN population projections to 2100', { w: 660, size: 27, tab: 'EPISODE 3 ROADMAP', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'room', cam: [1, 1.04, 600, 350] })
    .shot(at('balloon') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 460, s: 0.96, mood: 'happy', rain: 0.5 } } })
    .shot(at('dizzy') - 0.05, { conf: 'atlas', cast: { atlas: { x: 260, y: 445, s: 1.05, mood: 'shock', sweat: 1 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 475, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('maya') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.4 },
    } });

  d.lower('monsoon', at('balloon') + 0.1, 2.8);
  d.lower('atlas', at('dizzy') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('maya', at('maya') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(day8, at('open') + 0.35, end('open') + 0.25, 600, 310);
  d.pop(balG, at('balloon') + 0.06, end('balloon') + 0.2, 775, 365);
  d.pop(dizzyCard, at('dizzy') + 0.06, end('dizzy') + 0.2, 785, 365);
  d.pop(panicCard, at('panic') + 0.06, end('panic') + 0.2, 775, 345);
  d.pop(miniJG, at('maya') + 0.06, end('maya') + 0.2, 785, 370);
  d.pop(planCard, at('lim') + 0.06, end('lim') + 0.2, 775, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    balloons.forEach((bg, i) => {
      const p = P(t, at('balloon') + 0.15 + i * 0.22, 0.3, pop);
      op(bg, clamp(p * 2));
    });
    const jp = P(t, at('maya') + 0.2, 1.4, easeOut);
    jLine.setAttribute('stroke-dashoffset', (1 - jp).toFixed(4));
  };
});
