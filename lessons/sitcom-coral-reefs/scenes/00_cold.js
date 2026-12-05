/* Scene 0: Cold open (no card). Room G3 before boat fieldwork to Singapore's Southern Islands —
   Monsoon packs a watering can for the "coral plants", Maya reveals coral is an animal powered by sunlight,
   Atlas warns about fresh muddy water, Compass panics for the checklist, Mr Lim introduces Ep 13, Title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 13: Coral Reefs & Their Threats'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* props */
  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  // Monsoon's watering-can mishap panel ('water')
  const waterG = G(d.fg);
  E('rect', { x: -330, y: -210, width: 660, height: 420, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, waterG);
  T(waterG, 0, -162, 'MONSOON’S FIELDWORK PLAN', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 1 });
  // underwater reef box
  E('rect', { x: -290, y: -136, width: 580, height: 242, rx: 14, fill: linGrad('#075985', '#0C4A6E', true), stroke: '#38BDF8', 'stroke-width': 2.5 }, waterG);
  // seabed + coral branches
  E('path', { d: 'M-290,72 Q-140,56 0,68 Q150,80 290,62 L290,106 L-290,106 Z', fill: '#D6D3D1' }, waterG);
  // pink branching coral
  E('path', { d: 'M-145,68 L-145,10 M-145,36 L-176,4 M-145,28 L-114,-4 M-145,10 L-160,-22 M-145,10 L-130,-20', fill: 'none', stroke: '#FB7185', 'stroke-width': 14, 'stroke-linecap': 'round' }, waterG);
  // amber brain coral
  E('ellipse', { cx: 10, cy: 52, rx: 56, ry: 34, fill: '#F59E0B', stroke: '#92400E', 'stroke-width': 3 }, waterG);
  E('path', { d: 'M-26,48 Q-10,36 4,48 Q20,60 36,46 M-20,64 Q0,54 24,62', fill: 'none', stroke: '#FEF3C7', 'stroke-width': 3, 'stroke-linecap': 'round' }, waterG);
  // teal staghorn coral
  E('path', { d: 'M158,68 L158,12 M158,42 L128,12 M158,34 L188,6 M158,12 L144,-18 M158,12 L176,-16', fill: 'none', stroke: '#2DD4BF', 'stroke-width': 13, 'stroke-linecap': 'round' }, waterG);
  // watering can tilted from top-left
  const canG = G(waterG); tr(canG, -140, -74, 1, 24);
  E('rect', { x: -46, y: -28, width: 76, height: 56, rx: 8, fill: '#22C55E', stroke: SC_INK, 'stroke-width': 3.5 }, canG);
  E('path', { d: 'M30,-8 L88,-30 L96,-14 L30,10 Z', fill: '#16A34A', stroke: SC_INK, 'stroke-width': 3 }, canG);
  E('ellipse', { cx: 92, cy: -22, rx: 7, ry: 14, fill: '#86EFAC', stroke: SC_INK, 'stroke-width': 2.5, transform: 'rotate(-20 92 -22)' }, canG);
  E('path', { d: 'M-46,-16 Q-76,-16 -76,8 Q-76,26 -46,24', fill: 'none', stroke: '#15803D', 'stroke-width': 8 }, canG);
  // fresh water drops falling
  const drops = [];
  for (let i = 0; i < 6; i++) {
    drops.push(E('circle', { cx: -35 + i * 16, cy: -34 + (i % 2) * 18, r: 5, fill: '#BAE6FD' }, waterG));
  }
  // bottom label + red strike over PLANTS
  T(waterG, 0, 150, '“Water the coral PLANTS!”', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const strikePlants = strike(waterG, 66, 141, 184, '#EF4444');
  const nopeChip = chip(waterG, 'NOT A PLANT!', { size: 22, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(nopeChip, 195, -96, 1, 8);

  const animalCard = geoCard(d.fg, '**CORAL IS AN ANIMAL!**\nIt looks like colourful rocks and plants — yet tiny **polyps** build it, and somehow get most of their food from **sunlight**!', { w: 650, size: 29, tab: 'THE MYSTERY', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  const mudComp = geoCompare(d.fg,
    { title: 'FRESH, MUDDY WATER', body: 'Lowers **salinity** (saltiness)\nMud blocks **sunlight** and smothers coral!', col: GEO.coral },
    { title: 'WHAT CORAL NEEDS', body: '**Warm, clear, shallow, sunlit, salty** sea water!', col: GEO.emerald },
    { w: 660 }
  );

  const panicCard = geoCard(d.fg, '**A ROCK-BUILDING ANIMAL THAT NEEDS SUNSHINE?!**\nDid anyone pack the **reef types** and **growth-conditions** checklist?!', { w: 640, size: 29, tab: 'FIELD TRIP PANIC', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  const planCard = geoCard(d.fg, '**Today in Room G3:**\n**1.** Polyps, algae & reef types   **2.** Where reefs grow\n**3.** Why reefs matter   **4.** Bleaching & acidification\n**5.** Local threats & combined stresses', { w: 660, size: 27, tab: 'EPISODE 13 PLAN', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('water') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 455, s: 0.94, mood: 'happy', rain: 0.9 } } })
    .shot(at('animal') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'shock', hand: 0.8 } } })
    .shot(at('mud') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.04, mood: 'annoyed', sweat: 1 } } })
    .shot(at('panic') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.96, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.5 },
    } });

  d.lower('monsoon', at('water') + 0.1, 2.8);
  d.lower('maya', at('animal') + 0.1, 2.8);
  d.lower('atlas', at('mud') + 0.1, 2.8);
  d.lower('compass', at('panic') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('panic') + 0.06, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(waterG, at('water') + 0.06, end('water') + 0.2, 775, 360);
  d.pop(animalCard, at('animal') + 0.06, end('animal') + 0.2, 775, 345);
  d.pop(mudComp, at('mud') + 0.06, end('mud') + 0.2, 785, 355);
  d.pop(panicCard, at('panic') + 0.06, end('panic') + 0.2, 775, 345);
  d.pop(planCard, at('lim') + 0.06, end('lim') + 0.2, 775, 350);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    // animate watering drops + red cross on PLANTS
    drops.forEach((dr, i) => {
      const f = ((t * 1.4 + i * 0.17) % 1);
      attr(dr, 'cy', -40 + f * 96);
      op(dr, Math.sin(f * Math.PI));
    });
    const pStrike = P(t, mid('water', 0.45), 0.35, easeOut);
    strikePlants.set(pStrike);
    op(nopeChip, P(t, mid('water', 0.52), 0.3, pop));
  };
});
