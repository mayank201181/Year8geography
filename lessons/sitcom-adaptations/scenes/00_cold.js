/* Scene 0: Cold open (no card). Room G3 on Extreme Environments week — Monsoon shares camel-water & polar-bear-penguin
   myths, Atlas gets dizzy splitting Arctic vs Antarctica, Compass panics over missing survival chain, Maya reveals the
   two-fox ear puzzle, Mr Lim introduces extreme environments, and Title card displays the full cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 9: Plant & Animal Adaptations'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  /* Monsoon's comic myth card */
  const mythG = G(d.fg);
  E('rect', { x: -330, y: -195, width: 660, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, mythG);
  const mTab = chip(mythG, 'MONSOON’S WILD CLAIMS', { size: 23, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(mTab, -155, -195, 1, -2);
  // Claim 1: Camel hump = 100 L water?
  E('rect', { x: -298, y: -145, width: 596, height: 118, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: GEO.amber, 'stroke-width': 2.5 }, mythG);
  T(mythG, -270, -104, 'Claim 1: “Camel humps store 100 L of water!”', { size: 25, weight: 800, fill: '#FFE45C' });
  T(mythG, -270, -64, 'Water tank on its back… right?!', { size: 22, weight: 700, fill: '#CBD5E1', font: FB });
  // Claim 2: Polar bears chase penguins?
  E('rect', { x: -298, y: 0, width: 596, height: 118, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: GEO.sky, 'stroke-width': 2.5 }, mythG);
  T(mythG, -270, 41, 'Claim 2: “Polar bears chase penguins on ice!”', { size: 25, weight: 800, fill: '#7DD3FC' });
  T(mythG, -270, 81, 'Both live on snow… same neighbourhood?!', { size: 22, weight: 700, fill: '#CBD5E1', font: FB });
  const mythStamp = geoStamp(mythG, 'BOTH MYTHS!', '#EF4444');
  tr(mythStamp, 115, 136, 0.72);

  /* Atlas splits North vs South poles */
  const polesCard = geoCompare(d.fg,
    { title: 'ARCTIC (NORTH)', body: 'Frozen ocean\n**Polar bears** live here\nNo wild penguins!', col: GEO.sky },
    { title: 'ANTARCTICA (SOUTH)', body: 'Ice-covered continent\n**Emperor penguins** live here\nNo polar bears!', col: GEO.amber },
    { w: 660 }
  );

  /* Compass panics over missing chain */
  const chainWarn = geoCard(d.fg, '**WHERE IS THE EXPLANATION CHAIN?!**\nNaming a hump scores almost nothing!\nLink: **Feature → How → Challenge → Survival**', { w: 660, size: 28, tab: 'EXAM PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* Maya's two-fox teaser */
  const foxCard = G(d.fg);
  E('rect', { x: -335, y: -185, width: 670, height: 370, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, foxCard);
  T(foxCard, 0, -138, 'SAME FAMILY · OPPOSITE EARS', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left mini fennec fox head
  const fL = G(foxCard); tr(fL, -162, 16);
  E('rect', { x: -145, y: -125, width: 290, height: 268, rx: 16, fill: 'rgba(245,158,11,0.18)', stroke: GEO.amber, 'stroke-width': 2.5 }, fL);
  E('polygon', { points: '-26,-10 -70,-105 -4,-22', fill: '#F5DEB3', stroke: '#1E293B', 'stroke-width': 2.5 }, fL);
  E('polygon', { points: '26,-10 70,-105 4,-22', fill: '#F5DEB3', stroke: '#1E293B', 'stroke-width': 2.5 }, fL);
  E('polygon', { points: '-22,-16 -56,-84 -10,-24', fill: '#FCA5A5' }, fL);
  E('polygon', { points: '22,-16 56,-84 10,-24', fill: '#FCA5A5' }, fL);
  E('ellipse', { cx: 0, cy: 10, rx: 36, ry: 30, fill: '#F5DEB3', stroke: '#1E293B', 'stroke-width': 2.5 }, fL);
  E('circle', { cx: -12, cy: 4, r: 3.5, fill: '#1E293B' }, fL);
  E('circle', { cx: 12, cy: 4, r: 3.5, fill: '#1E293B' }, fL);
  E('circle', { cx: 0, cy: 18, r: 4, fill: '#1E293B' }, fL);
  T(fL, 0, 74, 'Fennec fox (Sahara)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fL, 0, 106, 'Huge ~15 cm ears', { size: 20, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Right mini Arctic fox head
  const fR = G(foxCard); tr(fR, 162, 16);
  E('rect', { x: -145, y: -125, width: 290, height: 268, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: GEO.sky, 'stroke-width': 2.5 }, fR);
  E('circle', { cx: 0, cy: 6, r: 48, fill: 'rgba(255,255,255,0.16)', stroke: '#BAE6FD', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, fR);
  E('ellipse', { cx: -22, cy: -34, rx: 11, ry: 12, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 2.5 }, fR);
  E('ellipse', { cx: 22, cy: -34, rx: 11, ry: 12, fill: '#FFFFFF', stroke: '#1E293B', 'stroke-width': 2.5 }, fR);
  E('circle', { cx: 0, cy: 6, r: 35, fill: '#F8FAFC', stroke: '#1E293B', 'stroke-width': 2.5 }, fR);
  E('circle', { cx: -12, cy: 0, r: 3.5, fill: '#1E293B' }, fR);
  E('circle', { cx: 12, cy: 0, r: 3.5, fill: '#1E293B' }, fR);
  E('circle', { cx: 0, cy: 15, r: 4, fill: '#1E293B' }, fR);
  T(fR, 0, 74, 'Arctic fox (Tundra)', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(fR, 0, 106, 'Tiny rounded ears', { size: 20, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  /* Mr Lim's roadmap */
  const planCard = geoCard(d.fg, '**EXTREME ENVIRONMENTS TODAY:**\n**1.** What is an adaptation? (3 types & surface area)\n**2.** Hot deserts (cacti, camels & myth-busting)\n**3.** Polar & tundra  ·  **4.** High altitude mountains', { w: 680, size: 27, tab: 'EPISODE 9 ROADMAP', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('myth') - 0.05, { set: 'room', cast: { monsoon: { x: 220, y: 455, s: 0.96, mood: 'smug', rain: 0.5 } } })
    .shot(at('dizzy') - 0.05, { conf: 'atlas', cast: { atlas: { x: 260, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.96, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('foxes') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.06, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.4 },
    } });

  d.lower('monsoon', at('myth') + 0.1, 2.8);
  d.lower('atlas', at('dizzy') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('maya', at('foxes') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(mythG, at('myth') + 0.06, end('myth') + 0.2, 775, 350);
  d.pop(polesCard, at('dizzy') + 0.08, end('dizzy') + 0.2, 785, 355);
  d.pop(chainWarn, at('panic') + 0.08, end('panic') + 0.2, 775, 345);
  d.pop(foxCard, at('foxes') + 0.08, end('foxes') + 0.2, 785, 355);
  d.pop(planCard, at('lim') + 0.08, end('lim') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    mythStamp.set(P(t, mid('myth', 0.65), 0.35, linear));
  };
});
