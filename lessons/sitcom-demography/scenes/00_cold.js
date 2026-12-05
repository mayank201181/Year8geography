/* Scene 0: Cold open (no card). Room G3 — Maya's Census 2020 mystery (~4M residents counted, zero forms at her door),
   Compass panics over Room G3, Monsoon proposes a rainy headcount, Atlas mocks Monsoon's Egypt pyramid confusion,
   Maya cracks the register-based census, Mr Lim previews Demography, Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 4: Studying Demography'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* props */
  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  // Census 2020 mystery card ('mystery')
  const mystG = G(d.fg);
  E('rect', { x: -325, y: -195, width: 650, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, mystG);
  T(mystG, 0, -148, 'SINGAPORE CENSUS 2020 MYSTERY', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left stat: 4M counted
  E('rect', { x: -295, y: -115, width: 275, height: 220, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, mystG);
  T(mystG, -157, -50, '~4M', { size: 60, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mystG, -157, -4, 'Residents counted', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  T(mystG, -157, 34, '(4.04M detailed results)', { size: 19, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  // Right stat: empty mailbox
  const boxR = G(mystG);
  E('rect', { x: 20, y: -115, width: 275, height: 220, rx: 16, fill: '#2B1520', stroke: GEO.coral, 'stroke-width': 3 }, boxR);
  E('rect', { x: 102, y: -86, width: 110, height: 74, rx: 10, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3 }, boxR);
  E('rect', { x: 118, y: -66, width: 78, height: 14, rx: 4, fill: '#0F172A' }, boxR);
  T(boxR, 157, 24, '0 FORMS!', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(boxR, 157, 62, 'No visit at Maya’s door', { size: 20, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  const qBadge = chip(mystG, 'HOW DID SINGSTAT COUNT EVERYONE?!', { size: 22, fill: '#1E3A5F', stroke: GEO.gold, sw: 2.5, color: '#FFE45C' });
  tr(qBadge, 0, 146);

  const panicCard = geoCard(d.fg, '**NO FORM?! DID THEY SKIP G3?!**\nWithout headcounts, how can planners build schools or MRT lines?!', { w: 620, size: 29, tab: 'CENSUS PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });
  const rainCard = geoCard(d.fg, '**Monsoon’s “Headcount Plan”:**\nPour rain on the playground so everyone dashes indoors!', { w: 560, size: 28, tab: 'BAD PLAN', tabCol: '#6366F1', stroke: GEO.sky, boldFill: '#FFE45C' });

  // Egypt pyramid vs Population pyramid ('atlas')
  const pyrCmp = G(d.fg);
  E('rect', { x: -330, y: -195, width: 660, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, pyrCmp);
  T(pyrCmp, 0, -146, 'NOT THAT KIND OF PYRAMID, MONSOON!', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left: Giza pyramid crossed out
  E('rect', { x: -302, y: -112, width: 284, height: 270, rx: 16, fill: '#1F1B14', stroke: GEO.coral, 'stroke-width': 3 }, pyrCmp);
  E('polygon', { points: '-160,-68 -248,68 -72,68', fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 3 }, pyrCmp);
  E('polygon', { points: '-160,-68 -118,68 -72,68', fill: '#B45309' }, pyrCmp);
  tr(cross(pyrCmp, 32, '#EF4444'), -160, 8);
  T(pyrCmp, -160, 114, 'Tomb in Egypt', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Right: Real age-sex pyramid ticked
  E('rect', { x: 18, y: -112, width: 284, height: 270, rx: 16, fill: '#0F2A3A', stroke: GEO.emerald, 'stroke-width': 3 }, pyrCmp);
  [92, 74, 58, 42, 28, 16].forEach((bw, idx) => {
    const yy = 46 - idx * 20;
    E('rect', { x: 158 - bw, y: yy, width: bw - 2, height: 15, rx: 3, fill: '#38BDF8' }, pyrCmp);
    E('rect', { x: 162, y: yy, width: bw - 2, height: 15, rx: 3, fill: '#F06A8A' }, pyrCmp);
  });
  tr(tick(pyrCmp, 22, '#56D69B'), 264, -76);
  T(pyrCmp, 160, 114, 'Population pyramid!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Register-based census equation ('crack')
  const regG = G(d.fg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, regG);
  T(regG, 0, -134, 'SINGAPORE’S REGISTER-BASED CENSUS', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const r1 = G(regG);
  E('rect', { x: -312, y: -88, width: 210, height: 165, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, r1);
  T(r1, -207, -44, 'GOV RECORDS', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(r1, -207, -6, 'Births & deaths\nIDs & addresses', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 30 });
  T(regG, -78, 8, '+', { size: 48, weight: 800, anchor: 'middle', fill: GEO.gold });
  const r2 = G(regG);
  E('rect', { x: -54, y: -88, width: 206, height: 165, rx: 16, fill: '#122E4A', stroke: GEO.sky, 'stroke-width': 3 }, r2);
  T(r2, 49, -44, 'SAMPLE SURVEY', { size: 21, weight: 800, anchor: 'middle', fill: GEO.sky });
  T(r2, 49, -6, 'Language, travel,\neducation & jobs', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 30 });
  const rArr = arrow(regG, 158, -5, 198, -5, { color: GEO.gold, width: 5 });
  const r3 = G(regG);
  E('rect', { x: 204, y: -88, width: 112, height: 165, rx: 16, fill: '#33240F', stroke: GEO.gold, 'stroke-width': 3 }, r3);
  T(r3, 260, -14, 'CENSUS\n2020', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 32 });
  T(regG, 0, 128, 'Counts **4.04M residents** without knocking on every door!', { size: 23, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C' });

  const planCard = geoCard(d.fg, '**Studying Demography — Today in G3:**\n**1.** Censuses & sampling   **2.** Running a class census\n**3.** Population pyramids   **4.** Dependency ratios & futures', { w: 670, size: 27, tab: 'EPISODE 4 ROADMAP', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('mystery') - 0.05, { set: 'room', cast: { maya: { x: 220, y: 495, s: 0.98, mood: 'shock' } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 230, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('rain') - 0.05, { set: 'room', cast: { monsoon: { x: 210, y: 455, s: 0.92, mood: 'happy', rain: 1 }, mr_lim: { x: 1020, y: 505, s: 0.84, mood: 'deadpan', clip: 1 } } })
    .shot(at('atlas') - 0.05, { conf: 'atlas', cast: { atlas: { x: 260, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('crack') - 0.05, { conf: 'maya', cast: { maya: { x: 260, y: 455, s: 1.06, mood: 'happy', hand: 0.85 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('maya', at('mystery') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('monsoon', at('rain') + 0.1, 2.8);
  d.lower('atlas', at('atlas') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(mystG, at('mystery') + 0.06, end('mystery') + 0.2, 775, 360);
  d.pop(panicCard, at('panic') + 0.08, end('panic') + 0.2, 775, 350);
  d.pop(rainCard, at('rain') + 0.08, end('rain') + 0.2, 635, 295);
  d.pop(pyrCmp, at('atlas') + 0.06, end('atlas') + 0.2, 785, 365);
  d.pop(regG, at('crack') + 0.06, end('crack') + 0.2, 785, 365);
  d.pop(planCard, at('lim') + 0.08, end('lim') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    op(boxR, P(t, mid('mystery', 0.35), 0.35, pop));
    op(qBadge, P(t, mid('mystery', 0.72), 0.35, pop));
    op(r1, P(t, mid('crack', 0.15), 0.3, pop));
    op(r2, P(t, mid('crack', 0.45), 0.3, pop));
    rArr.set(P(t, mid('crack', 0.62), 0.35, easeOut));
    op(r3, P(t, mid('crack', 0.72), 0.3, pop));
  };
});
