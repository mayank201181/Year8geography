/* Scene 0: Cold open (no card). Room G3 Extreme Environments Exhibition — Monsoon places a warm toy cabin
   straight onto ice cubes (it melts, tilts & cracks!), wears a cotton T-shirt with no map or risk assessment,
   Atlas gets dizzy over Antarctica vs Arctic, Maya fixes it with piles & 3 layers, Mr Lim previews Ep 10. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 10: Living & Travelling in Extreme Environments'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* props */
  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  /* Custom prop: Monsoon's warm toy cabin sinking on an ice-cube tray */
  const iceG = G(d.fg);
  E('rect', { x: -325, y: -205, width: 650, height: 410, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, iceG);
  T(iceG, 0, -160, 'MONSOON’S “PERMAFROST” MODEL', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // tray base + puddle
  const puddle = E('ellipse', { cx: 0, cy: 112, rx: 215, ry: 26, fill: '#38BDF8', opacity: 0.45 }, iceG);
  E('rect', { x: -230, y: 88, width: 460, height: 40, rx: 10, fill: '#1E3A5F', stroke: '#7DD3FC', 'stroke-width': 3 }, iceG);
  // 4 ice cubes that melt downward
  const cubes = [-145, -48, 48, 145].map(cx => {
    const cg = G(iceG); tr(cg, cx, 58);
    E('rect', { x: -38, y: -30, width: 76, height: 60, rx: 10, fill: '#BAE6FD', stroke: '#38BDF8', 'stroke-width': 3 }, cg);
    E('path', { d: 'M-24,-18 L-10,-18 M-24,-8 L-16,-8', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, cg);
    return cg;
  });
  // warm toy cabin (tilts + sinks + cracks)
  const cabin = G(iceG); tr(cabin, 0, -34);
  E('rect', { x: 46, y: -88, width: 22, height: 46, fill: '#991B1B', stroke: SC_INK, 'stroke-width': 3 }, cabin);
  E('polygon', { points: '-115,-20 0,-84 115,-20', fill: '#EF4444', stroke: SC_INK, 'stroke-width': 3.5 }, cabin);
  E('rect', { x: -95, y: -20, width: 190, height: 86, rx: 4, fill: '#FDE68A', stroke: SC_INK, 'stroke-width': 3.5 }, cabin);
  E('rect', { x: -68, y: 2, width: 42, height: 34, rx: 4, fill: '#FF8A3D', stroke: SC_INK, 'stroke-width': 2.5 }, cabin);
  E('rect', { x: 26, y: 2, width: 42, height: 34, rx: 4, fill: '#FF8A3D', stroke: SC_INK, 'stroke-width': 2.5 }, cabin);
  T(cabin, 0, -34, '20 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const crack = E('polyline', { points: '-8,-20 4,6 -10,30 6,66', fill: 'none', stroke: '#1E293B', 'stroke-width': 5, 'stroke-linecap': 'round' }, cabin);
  const hw = heatWaves(iceG, { n: 4, h: 48, spacing: 38, color: '#FF8A3D', width: 4 });
  tr(hw, 0, 56, 1, 180);
  const sinkLbl = chip(iceG, 'MELTS → SINKS & CRACKS!', { size: 22, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFE45C', sw: 2.5 });
  tr(sinkLbl, 0, 162);

  /* Compass panic card */
  const cottonCard = geoCard(d.fg, '**SWEATY COTTON?! NO MAP?! NO COMPASS?!**\nAnd ZERO **risk assessment** for a polar trek?!', { w: 630, size: 29, tab: 'EXPEDITION PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* Atlas Arctic vs Antarctica comparison */
  const dizzyCard = geoCompare(d.fg,
    { title: 'ARCTIC (North)', body: 'Frozen ocean + land\n**Inuit** communities\nPolar bears live here', col: GEO.sky },
    { title: 'ANTARCTICA (South)', body: 'Ice-covered continent\n**NO** permanent towns\nEarth’s largest **desert**!', col: GEO.amber },
    { w: 660 }
  );

  /* Maya fix stat */
  const mayaStat = geoStat(d.fg, 'PILES + 3 LAYERS', 'Keep permafrost frozen · Stay warm & dry', { w: 610, size: 46, tab: 'SMART SURVIVAL', tabCol: '#0F766E', stroke: GEO.emerald });

  /* Mr Lim roadmap */
  const planCard = geoCard(d.fg, '**Living & Travelling in Extreme Environments:**\n**1.** Permafrost & extremes   **2.** Indigenous & modern life\n**3.** Everest tourism   **4.** Antarctica   **5.** Expedition plan', { w: 660, size: 27, tab: 'TODAY IN G3', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('ice') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 455, s: 0.94, mood: 'shock', rain: 0.5, sweat: 1 } } })
    .shot(at('cotton') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.96, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('dizzy') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.05, mood: 'annoyed', sweat: 1 } } })
    .shot(at('maya') - 0.05, { conf: 'maya', cast: { maya: { x: 265, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('monsoon', at('ice') + 0.1, 2.8);
  d.lower('compass', at('cotton') + 0.1, 2.8);
  d.lower('atlas', at('dizzy') + 0.1, 2.8);
  d.lower('maya', at('maya') + 0.1, 2.6);
  d.lower('mr_lim', at('lim') + 0.1, 2.8);
  d.shake(at('cotton') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(iceG, at('ice') + 0.06, end('ice') + 0.2, 775, 360);
  d.pop(cottonCard, at('cotton') + 0.08, end('cotton') + 0.2, 775, 340);
  d.pop(dizzyCard, at('dizzy') + 0.08, end('dizzy') + 0.2, 785, 350);
  d.pop(mayaStat, at('maya') + 0.08, end('maya') + 0.2, 785, 355);
  d.pop(planCard, at('lim') + 0.08, end('lim') + 0.2, 775, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    hw.upd(t);
    const melt = P(t, mid('ice', 0.45), 1.4, ease);
    cubes.forEach((cg, i) => {
      const s = 1 - melt * (i === 1 || i === 2 ? 0.55 : 0.25);
      tr(cg, [-145, -48, 48, 145][i], 58 + (1 - s) * 28, s);
    });
    tr(cabin, 0, -34 + melt * 24, 1, -melt * 10);
    op(crack, P(t, mid('ice', 0.65), 0.35, linear));
    op(sinkLbl, P(t, mid('ice', 0.72), 0.35, pop));
    attr(puddle, 'rx', lerp(120, 235, melt));
  };
});
