/* Scene 0: Cold open (no card). Room G3 — Monsoon sticks Nigeria's capital star on Lagos,
   Atlas corrects it to Abuja (1991), Compass panics over the 15M–20M+ (~5M Singapore-sized) gap,
   Maya explains why counts differ, Mr Lim frames the episode, Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 26, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 16: Lagos: A Growing Megacity'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  /* ---------- Mini Nigeria Map (wrong star on Lagos -> jumps to Abuja 1991) ---------- */
  const mapCard = G(d.fg);
  E('rect', { x: -325, y: -215, width: 650, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, mapCard);
  T(mapCard, 0, -172, 'NIGERIA: CAPITAL CITY CHECK', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // ocean + simplified Nigeria polygon
  E('rect', { x: -290, y: -146, width: 580, height: 332, rx: 14, fill: '#0D3B59', stroke: '#38BDF8', 'stroke-width': 2.5 }, mapCard);
  // surrounding land tint
  E('path', { d: 'M-290,-146 L290,-146 L290,145 L110,145 L88,92 L24,84 L-62,64 L-152,66 L-290,82 Z', fill: '#1E3A4C' }, mapCard);
  // Nigeria shape
  E('path', { d: 'M-156,64 L-154,-22 L-120,-108 L-28,-116 L76,-98 L164,-104 L204,-72 L162,14 L106,68 L48,108 L-12,102 L-72,68 L-122,64 Z', fill: '#3B6E5C', stroke: '#A7F3D0', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, mapCard);
  T(mapCard, 18, -56, 'NIGERIA', { size: 28, weight: 800, anchor: 'middle', fill: '#D1FAE5', ls: 3 });
  T(mapCard, -138, 152, 'Gulf of Guinea (Atlantic)', { size: 20, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Lagos dot (SW coast)
  const lagX = -114, lagY = 60;
  E('circle', { cx: lagX, cy: lagY, r: 10, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, mapCard);
  T(mapCard, lagX - 8, lagY + 34, 'Lagos', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const wrongStar = G(mapCard); tr(wrongStar, lagX, lagY);
  E('polygon', { points: '0,-24 7,-7 24,-7 10,4 15,21 0,11 -15,21 -10,4 -24,-7 -7,-7', fill: '#FACC15', stroke: '#1E293B', 'stroke-width': 2.5 }, wrongStar);
  const redX = cross(mapCard, 22, '#EF4444'); tr(redX, lagX, lagY);

  // Abuja star (centre)
  const abjX = 12, abjY = -6;
  const abjG = G(mapCard); tr(abjG, abjX, abjY);
  E('circle', { r: 30, fill: 'rgba(250,204,21,0.22)', stroke: '#FACC15', 'stroke-width': 2.5 }, abjG);
  E('polygon', { points: '0,-22 6,-6 22,-6 9,4 14,20 0,10 -14,20 -9,4 -22,-6 -6,-6', fill: '#FACC15', stroke: '#0A2233', 'stroke-width': 2.5 }, abjG);
  T(abjG, 32, -2, 'Abuja', { size: 25, weight: 800, fill: '#FFE45C' });
  T(abjG, 32, 24, 'Capital since 1991', { size: 20, weight: 700, fill: '#86EFAC', font: FB });

  // Monsoon rain badge
  const rainCard = geoCard(d.fg, '**Lagos = Business Engine!**\nBiggest city in Nigeria — **commercial & financial hub**, NOT the political capital!', { w: 600, size: 28, tab: 'COMMON MIX-UP', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  // Compass population gap panic
  const gapStat = geoStat(d.fg, '15M to 20M+', 'Uncertain by ~5 million — almost all of Singapore!', { w: 620, size: 56, tab: 'POPULATION MYSTERY', tabCol: '#DC2626', stroke: GEO.coral });

  // Maya 3 reasons card
  const whyCard = geoCard(d.fg, '**Why nobody agrees on one exact number:**\n• No full census since **2006**\n• Different **boundaries** (city, state, Ogun sprawl)\n• Millions in hard-to-count **informal settlements**', { w: 640, size: 27, tab: 'ALWAYS GIVE A RANGE', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  // Mr Lim roadmap
  const roadCard = geoCard(d.fg, '**Today in Room G3 — Lagos: A Growing Megacity**\n**1.** Location & rapid growth   **2.** Push, pull & natural increase\n**3.** Housing, traffic & waste   **4.** Mass transit & Eko Atlantic', { w: 670, size: 26, tab: 'EPISODE 16', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('wrong') - 0.05, { set: 'room', cast: { maya: { x: 210, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('rain') - 0.05, { set: 'room', cast: { monsoon: { x: 210, y: 450, s: 0.94, mood: 'annoyed', rain: 1 }, mr_lim: { x: 1020, y: 505, s: 0.82, mood: 'deadpan', clip: 1 } } })
    .shot(at('abuja') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'annoyed' } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 220, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('maya') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 210, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('maya', at('wrong') + 0.1, 2.8);
  d.lower('monsoon', at('rain') + 0.1, 2.8);
  d.lower('atlas', at('abuja') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(rainCard, at('rain') + 0.08, end('rain') + 0.2, 650, 295);
  d.pop(gapStat, at('panic') + 0.08, end('panic') + 0.2, 785, 345);
  d.pop(whyCard, at('maya') + 0.08, end('maya') + 0.2, 785, 360);
  d.pop(roadCard, at('lim') + 0.08, end('lim') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // mapCard visible during wrong and abuja
    const mv1 = win(t, at('wrong') - 0.05, end('wrong') + 0.2, 0.22);
    const mv2 = win(t, at('abuja') - 0.05, end('abuja') + 0.2, 0.22);
    const mv = Math.max(mv1, mv2);
    op(mapCard, mv);
    if (mv > 0) {
      tr(mapCard, 780, 360);
      const isAbj = t >= at('abuja') - 0.05;
      op(wrongStar, isAbj ? 0.25 : 1);
      op(redX, isAbj ? 1 : P(t, mid('wrong', 0.5), 0.3, pop));
      op(abjG, isAbj ? P(t, at('abuja') + 0.12, 0.45, pop) : 0);
    }
  };
});
