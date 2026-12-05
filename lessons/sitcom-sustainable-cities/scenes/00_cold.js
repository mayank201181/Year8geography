/* Scene 0: Cold open (no card). Room G3 on eco-city competition morning — Team Zara's solar-plus-car-park model,
   Monsoon's desert fountain prank, Compass panics over rubric & three pillars, Atlas gets dizzy,
   Maya flashes the 24-mark rubric, Mr Lim sets the roadmap, Title card with full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 17: Sustainable Cities of the Future'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  /* ---------- Team Zara's eco-city model card ('zara') ---------- */
  const modelG = G(d.fg);
  E('rect', { x: -330, y: -205, width: 660, height: 410, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, modelG);
  T(modelG, 0, -158, 'TEAM ZARA’S COMPETITION MODEL', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Sky + 3 buildings with shiny solar panels on top
  E('rect', { x: -295, y: -130, width: 590, height: 182, rx: 12, fill: '#12364E', stroke: '#38BDF8', 'stroke-width': 2 }, modelG);
  const bldgs = [[-210, 95], [-45, 118], [125, 102]].map(([bx, bh]) => {
    const bg = G(modelG);
    E('rect', { x: bx, y: 52 - bh, width: 92, height: bh, rx: 5, fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 2.5 }, bg);
    for (let wy = 52 - bh + 18; wy < 36; wy += 24) {
      for (let wx = bx + 12; wx <= bx + 64; wx += 26) {
        E('rect', { x: wx, y: wy, width: 14, height: 14, rx: 2, fill: '#38BDF8' }, bg);
      }
    }
    // solar roof
    E('polygon', { points: `${bx - 4},${52 - bh} ${bx + 12},${52 - bh - 18} ${bx + 96},${52 - bh - 18} ${bx + 86},${52 - bh}`, fill: '#1D4ED8', stroke: '#FFE45C', 'stroke-width': 2.5 }, bg);
    return bg;
  });
  const solarChip = chip(modelG, '☀ Solar panels on every roof', { size: 20, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, padX: 14, h: 34 });
  tr(solarChip, 0, -104);
  // Giant underground car park below ground line
  E('rect', { x: -295, y: 52, width: 590, height: 126, rx: 12, fill: '#2D2428', stroke: '#EF4444', 'stroke-width': 3 }, modelG);
  T(modelG, 0, 86, 'GIANT UNDERGROUND CAR PARK', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const cars = [-200, -100, 0, 100, 200].map(cx => {
    const cg = G(modelG); tr(cg, cx, 134);
    E('rect', { x: -30, y: -12, width: 60, height: 22, rx: 6, fill: '#EF4444', stroke: '#1E293B', 'stroke-width': 2 }, cg);
    E('rect', { x: -18, y: -22, width: 34, height: 14, rx: 4, fill: '#FCA5A5', stroke: '#1E293B', 'stroke-width': 2 }, cg);
    E('circle', { cx: -16, cy: 12, r: 7, fill: '#0F172A' }, cg);
    E('circle', { cx: 16, cy: 12, r: 7, fill: '#0F172A' }, cg);
    return cg;
  });

  const fountCard = geoCard(d.fg, '**Monsoon’s “Eco” Upgrade:**\nGiant desert fountains + raining directly onto cardboard roofs!', { w: 610, size: 29, tab: 'SOGGY PLAN', tabCol: '#6366F1', stroke: GEO.sky, boldFill: '#FFE45C' });
  const panicCard = geoCard(d.fg, '**NO RUBRIC?!  NO THREE PILLARS?!**\nA giant car park under solar panels is **NOT** sustainable!', { w: 630, size: 29, tab: 'RUBRIC PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });
  const dizzyCmp = geoCompare(d.fg,
    { title: 'MYTH ✗', body: '“Sustainable just means **painting buildings green** and adding solar panels!”', col: GEO.coral },
    { title: 'GEOGRAPHY ✓', body: 'Must work for **people**, **economy** AND **environment** — for **future generations**!', col: GEO.emerald },
    { w: 670 }
  );
  const rubricStat = geoStat(d.fg, '8 Criteria · 24 Marks', 'Linked features always beat one shiny gadget', { w: 600, size: 46, tab: 'ECO-CITY RUBRIC', tabCol: '#0F766E', stroke: GEO.emerald });
  const planCard = geoCard(d.fg, '**Today in Room G3:**\n**1.** Brundtland, SEE pillars & footprint   **2.** Singapore’s model\n**3.** Las Vegas in the desert   **4.** Eco-city case studies & rubric', { w: 670, size: 27, tab: 'EPISODE 17 ROADMAP', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('zara') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('fountain') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 455, s: 0.94, mood: 'happy', rain: 1 }, mr_lim: { x: 1020, y: 505, s: 0.84, mood: 'deadpan', clip: 1 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('dizzy') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('maya') - 0.05, { conf: 'maya', cast: { maya: { x: 265, y: 455, s: 1.08, mood: 'happy', hand: 0.85 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('maya', at('zara') + 0.1, 2.8);
  d.lower('monsoon', at('fountain') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('atlas', at('dizzy') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(modelG, at('zara') + 0.06, end('zara') + 0.2, 775, 360);
  d.pop(fountCard, at('fountain') + 0.08, end('fountain') + 0.2, 650, 290);
  d.pop(panicCard, at('panic') + 0.08, end('panic') + 0.2, 775, 340);
  d.pop(dizzyCmp, at('dizzy') + 0.08, end('dizzy') + 0.2, 785, 355);
  d.pop(rubricStat, at('maya') + 0.08, end('maya') + 0.2, 785, 355);
  d.pop(planCard, at('lim') + 0.08, end('lim') + 0.2, 775, 350);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    cars.forEach((cg, i) => op(cg, P(t, mid('zara', 0.45 + i * 0.08), 0.25, pop)));
  };
});
