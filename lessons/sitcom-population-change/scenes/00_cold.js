/* Scene 0: Cold open (no card). Room G3 — Niger (6 children) vs Singapore (0.97) paradox,
   Monsoon's overflowing classroom bathtub gag, Compass panics over missing migration taps,
   Atlas's Japan vs Niger death-rate teaser, Mr Lim's BIDE four-tap equation, Maya's roadmap, Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 5: How and Why Do Populations Change?'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  /* Niger vs Singapore TFR paradox visual ('paradox') */
  const paraG = G(d.fg);
  E('rect', { x: -335, y: -195, width: 670, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, paraG);
  T(paraG, 0, -148, 'THE POPULATION PARADOX', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Niger tile
  E('rect', { x: -305, y: -116, width: 285, height: 210, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.amber, 'stroke-width': 3 }, paraG);
  T(paraG, -162, -74, 'NIGER', { size: 26, weight: 800, anchor: 'middle', fill: GEO.amber });
  T(paraG, -162, -4, '≈ 6', { size: 68, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(paraG, -162, 42, 'children per woman', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(paraG, -162, 74, 'Population: GROWING ↑', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  // Singapore tile
  E('rect', { x: 20, y: -116, width: 285, height: 210, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.sky, 'stroke-width': 3 }, paraG);
  T(paraG, 162, -74, 'SINGAPORE (2023)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.sky });
  T(paraG, 162, -4, '0.97', { size: 68, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(paraG, 162, 42, 'resident children/woman', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(paraG, 162, 74, 'Population: GROWING ↑', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(paraG, 0, 152, 'How can BOTH populations keep growing?!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  /* Monsoon's classroom bathtub gag ('tub') */
  const tubG = G(d.fg);
  E('rect', { x: -315, y: -190, width: 630, height: 380, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, tubG);
  T(tubG, 0, -145, 'MONSOON’S “CLASSROOM BATHTUB”', { size: 24, weight: 800, anchor: 'middle', fill: GEO.sky });
  // water fill + tub outline
  const tubWater = E('rect', { x: -165, y: 12, width: 330, height: 94, rx: 12, fill: '#38BDF8', opacity: 0.78 }, tubG);
  E('path', { d: 'M-185,-10 L-168,108 Q-162,126 -140,126 L140,126 Q162,126 168,108 L185,-10 Z', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 7, 'stroke-linejoin': 'round' }, tubG);
  E('line', { x1: -200, y1: -10, x2: 200, y2: -10, stroke: '#F8FAFC', 'stroke-width': 9, 'stroke-linecap': 'round' }, tubG);
  // dripping birth tap on left + Monsoon pouring rain
  E('path', { d: 'M-140,-86 L-140,-42', stroke: '#94A3B8', 'stroke-width': 10, 'stroke-linecap': 'round' }, tubG);
  T(tubG, -140, -98, 'Births tap', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tubDrops = [-55, 0, 55].map(dx => E('circle', { cx: dx, cy: -56, r: 8, fill: '#60A5FA' }, tubG));
  T(tubG, 0, 162, '“Just rain into the tub until it overflows!”', { size: 23, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const panicCard = geoCard(d.fg, '**STOP FLOODING ROOM G3!**\nPopulation change is **NOT** just births − deaths!\nYou completely forgot the **migration** taps!', { w: 630, size: 29, tab: 'FOUR-TAP ALERT', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  const japanCmp = geoCompare(d.fg,
    { title: 'JAPAN', body: 'Life expectancy: **~84 yrs**\nWorld-class hospitals\nCrude death rate: **~13/1,000**', col: GEO.rose },
    { title: 'NIGER', body: 'Very young population\nMedian age: **~15 yrs**\nCrude death rate: **<10/1,000**', col: GEO.amber },
    { w: 660 }
  );

  const bideCard = geoCard(d.fg, '**Population change = (births − deaths) + (immigrants − emigrants)**\n• **B**irths + **I**mmigrants → fill the tub (+)\n• **D**eaths + **E**migrants → drain the tub (−)', { w: 690, size: 27, tab: 'REMEMBER: BIDE', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  const roadCard = geoCard(d.fg, '**Today in Room G3:**\n**1.** Why birth rates rise & fall   **2.** Why death rates rise & fall\n**3.** DTM Stages 1–5   **4.** Migration (push & pull)\n**5.** Weighing factors with **PEEL**', { w: 670, size: 27, tab: 'EPISODE 5 PLAN', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('paradox') - 0.05, { set: 'room', cast: { maya: { x: 210, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('tub') - 0.05, { set: 'room', cast: { monsoon: { x: 210, y: 455, s: 0.94, mood: 'happy', rain: 1 }, mr_lim: { x: 1020, y: 505, s: 0.82, mood: 'deadpan', clip: 1 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('japan') - 0.05, { conf: 'atlas', cast: { atlas: { x: 260, y: 445, s: 1.04, mood: 'shock', sweat: 1 } } })
    .shot(at('bide') - 0.05, { set: 'room', cast: { mr_lim: { x: 210, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('roadmap') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('maya', at('paradox') + 0.1, 2.8);
  d.lower('monsoon', at('tub') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('atlas', at('japan') + 0.1, 2.8);
  d.lower('mr_lim', at('bide') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(paraG, at('paradox') + 0.06, end('paradox') + 0.2, 775, 365);
  d.pop(tubG, at('tub') + 0.06, end('tub') + 0.2, 650, 320);
  d.pop(panicCard, at('panic') + 0.06, end('panic') + 0.2, 780, 345);
  d.pop(japanCmp, at('japan') + 0.06, end('japan') + 0.2, 785, 365);
  d.pop(bideCard, at('bide') + 0.06, end('bide') + 0.2, 775, 355);
  d.pop(roadCard, at('roadmap') + 0.06, end('roadmap') + 0.2, 785, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // animate bathtub filling & raindrops during 'tub'
    const fillP = P(t, at('tub') + 0.2, Math.max(1, end('tub') - at('tub') - 0.3), easeOut);
    const wh = lerp(38, 108, fillP);
    attr(tubWater, 'y', 110 - wh);
    attr(tubWater, 'height', wh);
    tubDrops.forEach((dr, i) => {
      const f = ((t * 2.4 + i * 0.31) % 1);
      attr(dr, 'cy', -76 + f * 96);
      op(dr, 1 - f * 0.7);
    });
  };
});
