/* Scene 4: Surviving the cold.
   Arctic vs Antarctica comparison, custom SVG Polar Bear Skin Cross-Section (translucent hollow guard hairs, dense
   underfur, BLACK skin, ~10 cm blubber, muscle + fibre-optic myth bust), Polar Bear body callouts (small ears,
   short tail, 30 cm ice-spreading paws + 1979 sea-ice note), Arctic fox & seals card, custom animated Emperor
   Penguin Huddle heatmap from above (−40 °C wind vs >20 °C centre; 21 − (−24) = 45 °C), Counter-Current Heat
   Exchange diagram, Tundra Permafrost cross-section, and Antarctic Krill Food Chain. */
scene('polar', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Arctic vs Antarctica ('poles') ---------- */
  const polesCard = geoCompare(d.fg,
    { title: 'ARCTIC (NORTH)', body: 'Frozen ocean ringed by land\nWinters **< −30 °C**\nHome of **polar bears**', col: GEO.sky },
    { title: 'ANTARCTICA (SOUTH)', body: 'Continent under an ice sheet\nRecord **−89.2 °C** (Vostok, 1983)\nHome of **emperor penguins**', col: GEO.violet },
    { w: 700 }
  );

  /* ---------- 2. Custom SVG: Polar Bear Skin Cross-Section ('bearskin') ---------- */
  const skinG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, skinG);
  T(skinG, 0, -200, 'POLAR BEAR: SECTION THROUGH SKIN & FUR', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Cross-section stack on left (x = -315..-115)
  const sx = -310, sw = 195;
  // Translucent hollow guard hairs
  for (let i = 0; i < 9; i++) {
    const hx = sx + 12 + i * 21;
    E('line', { x1: hx, y1: -50, x2: hx + 12, y2: -146, stroke: '#94A3B8', 'stroke-width': 8, 'stroke-linecap': 'round' }, skinG);
    E('line', { x1: hx, y1: -50, x2: hx + 12, y2: -146, stroke: '#F8FAFC', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.9 }, skinG);
  }
  // Layers stacked top to bottom
  E('rect', { x: sx, y: -52, width: sw, height: 46, fill: '#E2E8F0', stroke: '#334155', 'stroke-width': 2.5 }, skinG); // Dense underfur
  E('rect', { x: sx, y: -6, width: sw, height: 22, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 2 }, skinG);   // BLACK skin
  E('rect', { x: sx, y: 16, width: sw, height: 112, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 2.5 }, skinG); // Blubber ~10 cm
  E('rect', { x: sx, y: 128, width: sw, height: 52, fill: '#FCA5A5', stroke: '#DC2626', 'stroke-width': 2.5 }, skinG); // Muscle
  T(skinG, sx + sw / 2, 78, '~10 cm FAT', { size: 22, weight: 800, anchor: 'middle', fill: '#92400E' });

  // Right-side layered annotations (evenly spaced to prevent overlap, with clean angled leader lines)
  const skinLabels = [
    [-108, -134, 'Guard hairs: TRANSLUCENT + hollow core', 'Scatter light like snow → white camouflage!', '#FFFFFF'],
    [-28,  -66,  'Dense underfur traps still warm air', 'Insulation slows heat escaping!', '#BAE6FD'],
    [5,    2,    'BLACK SKIN underneath!', 'Not white skin — NOT fibre-optic cables!', '#FFE45C'],
    [72,   72,   'Blubber (fat) up to ~10 cm thick', 'Insulates body + stores energy for lean months', '#FDE68A'],
    [152,  142,  'Muscle layer below', 'Protected inside warm insulating blanket', '#FCA5A5'],
  ].map(([srcY, dstY, h, sub, col]) => {
    const r = G(skinG);
    E('path', { d: `M${sx + sw + 4},${srcY} L-104,${srcY} L-94,${dstY}`, fill: 'none', stroke: col, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, r);
    T(r, -84, dstY - 4, h, { size: 19, weight: 800, fill: col });
    T(r, -84, dstY + 20, sub, { size: 16.5, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });
  const fibreNote = chip(skinG, '✗ NOT fibre-optic cables! Real warmth = fur + blubber', { size: 19, fill: 'rgba(220,38,38,0.28)', stroke: '#EF4444', sw: 2.5, color: '#FCA5A5' });
  tr(fibreNote, 0, 212);

  /* ---------- 3. Custom SVG: Polar Bear Body Callouts & Shrinking Ice ('bearbody') ---------- */
  const bearG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, bearG);
  T(bearG, 0, -200, 'POLAR BEAR BODY ADAPTATIONS & SEA ICE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Sea ice floe + cold water
  E('rect', { x: -330, y: 78, width: 660, height: 144, rx: 12, fill: '#0C4A6E' }, bearG);
  E('polygon', { points: '-290,82 220,82 255,112 -255,112', fill: '#E0F2FE', stroke: '#7DD3FC', 'stroke-width': 3 }, bearG);
  // Seal breathing hole
  E('ellipse', { cx: 266, cy: 102, rx: 32, ry: 11, fill: '#082F49', stroke: '#38BDF8', 'stroke-width': 2.5 }, bearG);
  T(bearG, 260, 134, 'Breathing hole', { size: 16, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Polar bear silhouette on ice
  const pb = G(bearG); tr(pb, -46, 12);
  // Legs + huge 30 cm paws
  [[-92, 18], [-54, 20], [34, 20], [72, 18]].forEach(([lx, ly]) => {
    E('rect', { x: lx, y: ly, width: 28, height: 54, rx: 10, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, pb);
    E('ellipse', { cx: lx + 14, cy: ly + 52, rx: 22, ry: 9, fill: '#E2E8F0', stroke: '#334155', 'stroke-width': 2.5 }, pb);
  });
  // Short tail
  E('circle', { cx: -112, cy: -8, r: 11, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3 }, pb);
  // Heavy insulated torso
  E('ellipse', { cx: -8, cy: -6, rx: 108, ry: 54, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3.5 }, pb);
  // Neck & head + small rounded ear
  E('ellipse', { cx: 110, cy: -34, rx: 40, ry: 28, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3.5 }, pb);
  E('circle', { cx: 92, cy: -58, r: 10, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 2.5 }, pb);
  E('circle', { cx: 122, cy: -40, r: 4, fill: '#0F172A' }, pb);
  E('circle', { cx: 146, cy: -30, r: 5.5, fill: '#0F172A' }, pb);

  // Callout chips on bearG
  E('rect', { x: -330, y: -164, width: 286, height: 84, rx: 12, fill: 'rgba(10,28,44,0.92)', stroke: GEO.sky, 'stroke-width': 2.5 }, bearG);
  T(bearG, -187, -132, 'Small ears & short tail', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bearG, -187, -104, 'Less surface area → less heat lost', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 44, y: -164, width: 286, height: 84, rx: 12, fill: 'rgba(10,28,44,0.92)', stroke: GEO.gold, 'stroke-width': 2.5 }, bearG);
  T(bearG, 187, -132, 'Huge paws (~30 cm wide)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bearG, 187, -104, 'Spread weight, grip ice & paddle', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -316, y: 156, width: 632, height: 54, rx: 12, fill: 'rgba(220,38,38,0.28)', stroke: '#EF4444', 'stroke-width': 2.5 }, bearG);
  T(bearG, 0, 190, 'Climate threat: shrinking sea ice since 1979 → longer fasts on land!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* ---------- 4. Arctic Fox & Seals ('arcticfox') ---------- */
  const foxSealCard = geoCompare(d.fg,
    { title: 'ARCTIC FOX', body: 'Thick coat: **white** in winter,\n**brown-grey** in summer\nSmall ears & muzzle\nWraps bushy tail over face!', col: GEO.sky },
    { title: 'POLAR SEALS', body: 'Thick **blubber** insulates\nand stores energy\nCuts **blood flow** to skin\nin freezing ocean water!', col: GEO.teal },
    { w: 700 }
  );

  /* ---------- 5. Custom Animated SVG: Emperor Penguin Huddle ('huddle') ---------- */
  const hudG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, hudG);
  T(hudG, 0, -200, 'EMPEROR PENGUIN HUDDLE (VIEW FROM ABOVE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: rotating huddle rings
  const ringG = G(hudG); tr(ringG, -124, 26);
  const hudRot = G(ringG);
  // Outer blue cold ring (18 penguins)
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU;
    E('ellipse', { cx: Math.cos(a) * 116, cy: Math.sin(a) * 116, rx: 14, ry: 12, fill: '#93C5FD', stroke: '#1E293B', 'stroke-width': 2.5 }, hudRot);
  }
  // Middle amber sheltered ring (12 penguins)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + 0.2;
    E('ellipse', { cx: Math.cos(a) * 76, cy: Math.sin(a) * 76, rx: 14, ry: 12, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2.5 }, hudRot);
  }
  // Inner red warm core (7 penguins)
  E('circle', { r: 46, fill: glow('#EF4444'), opacity: 0.7 }, hudRot);
  E('ellipse', { cx: 0, cy: 0, rx: 14, ry: 12, fill: '#FCA5A5', stroke: '#1E293B', 'stroke-width': 2.5 }, hudRot);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    E('ellipse', { cx: Math.cos(a) * 34, cy: Math.sin(a) * 34, rx: 14, ry: 12, fill: '#FCA5A5', stroke: '#1E293B', 'stroke-width': 2.5 }, hudRot);
  }
  // Rotation curved arrow around top
  E('path', { d: 'M-112,-104 A146,146 0 0,1 112,-104', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, ringG);
  E('polygon', { points: '122,-95 104,-100 116,-116', fill: '#FFE45C' }, ringG);
  T(ringG, 0, -166, 'Birds slowly rotate turns!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Icy wind arrow from left
  arrow(hudG, -338, 18, -264, 18, { color: '#38BDF8', width: 5, head: 15 });
  T(hudG, -304, -10, 'Icy wind', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hudG, -304, 52, '−24 °C', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Right-side legend + temperature difference worked math
  const hR = G(hudG); tr(hR, 190, 12);
  E('rect', { x: -138, y: -158, width: 276, height: 332, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hR);
  T(hR, 0, -124, 'BEHAVIOURAL HEAT-SAVER', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [[-82, '#FCA5A5', 'Centre: > 20 °C (warmest)'], [-48, '#FDE68A', 'Middle: sheltered'], [-14, '#93C5FD', 'Edge: takes icy wind']].forEach(([y, col, txt]) => {
    E('circle', { cx: -112, cy: y - 5, r: 9, fill: col, stroke: '#1E293B', 'stroke-width': 2 }, hR);
    T(hR, -94, y + 1, txt, { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
  });
  E('line', { x1: -116, y1: 18, x2: 116, y2: 18, stroke: '#334155', 'stroke-width': 2 }, hR);
  T(hR, 0, 50, 'TEMP DIFFERENCE:', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hR, 0, 86, '21 − (−24) = 45 °C!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hR, 0, 122, 'Male guards 1 egg on feet', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(hR, 0, 148, '~2 months without eating!', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* ---------- 6. Counter-Current Heat Exchange ('counter') ---------- */
  const ccG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, ccG);
  T(ccG, 0, -168, 'COUNTER-CURRENT HEAT EXCHANGE (PHYSIOLOGICAL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Warm body left -> Cold feet right
  E('rect', { x: -312, y: -118, width: 140, height: 226, rx: 16, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, ccG);
  T(ccG, -242, -16, 'WARM', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ccG, -242, 18, 'BODY', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 172, y: -118, width: 140, height: 226, rx: 16, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, ccG);
  T(ccG, 242, -16, 'ICY', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(ccG, 242, 18, 'FEET', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Outgoing red artery (top) & returning blue vein (bottom)
  E('rect', { x: -172, y: -72, width: 344, height: 34, rx: 17, fill: linGrad('#EF4444', '#F59E0B', false), stroke: '#FFFFFF', 'stroke-width': 2 }, ccG);
  T(ccG, 0, -48, 'Warm blood out →', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -172, y: 26, width: 344, height: 34, rx: 17, fill: linGrad('#F59E0B', '#38BDF8', false), stroke: '#FFFFFF', 'stroke-width': 2 }, ccG);
  T(ccG, 0, 50, '← Cold blood warmed back up!', { size: 19, weight: 800, anchor: 'middle', fill: '#0A2233' });
  // Heat transfer downward arrows between the vessels
  [-100, 0, 100].forEach(hx => arrow(ccG, hx, -36, hx, 24, { color: '#FFE45C', width: 4, head: 12 }));
  T(ccG, 0, 148, 'Outgoing warm blood warms returning cold blood →', { size: 21, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ccG, 0, 182, 'heat stays in core (+ dense overlapping feathers & fat)!', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  /* ---------- 7. Tundra Plants & Permafrost ('tundra') ---------- */
  const tunG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, tunG);
  T(tunG, 0, -178, 'TUNDRA PLANTS & PERMAFROST', { size: 25, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  // Windy sky + thin active soil + frozen permafrost layer
  E('rect', { x: -320, y: -150, width: 640, height: 155, rx: 10, fill: '#12314A' }, tunG);
  E('rect', { x: -320, y: 5, width: 640, height: 52, fill: '#785A3A', stroke: '#A16207', 'stroke-width': 2 }, tunG);
  E('rect', { x: -320, y: 57, width: 640, height: 138, rx: 10, fill: '#0E4466', stroke: '#38BDF8', 'stroke-width': 3 }, tunG);
  // Wind lines overhead
  E('path', { d: 'M-290,-102 Q-120,-122 80,-102 T290,-102', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, tunG);
  T(tunG, 0, -124, 'Strong icy wind overhead →', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Low tundra plants (Arctic willow & poppy) + shallow roots
  [[-165, '#FACC15', 'Arctic poppy'], [125, '#86EFAC', 'Arctic willow']].forEach(([px, col, name]) => {
    E('path', { d: `M${px - 58},5 Q${px},-48 ${px + 58},5 Z`, fill: '#22C55E', stroke: '#14532D', 'stroke-width': 2.5 }, tunG);
    [-26, 0, 26].forEach(dx => E('circle', { cx: px + dx, cy: -16 - (dx === 0 ? 12 : 0), r: 7, fill: col, stroke: '#14532D', 'stroke-width': 1.5 }, tunG));
    // Shallow horizontal roots stopped above permafrost
    E('path', { d: `M${px},5 Q${px - 36},32 ${px - 95},38 M${px},5 Q${px + 36},32 ${px + 95},38 M${px},5 L${px},44`, fill: 'none', stroke: '#FDE68A', 'stroke-width': 3.5 }, tunG);
    T(tunG, px, -56, name, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(tunG, -18, 40, 'Shallow roots', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tunG, 0, 108, 'PERMAFROST (frozen for 2+ years straight)', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(tunG, 0, 144, 'Blocks deep roots → low plants flower fast in 50–60 day summer!', { size: 18, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  /* ---------- 8. Antarctic Krill Food Chain ('krill') ---------- */
  const krillG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, krillG);
  T(krillG, 0, -166, 'ANTARCTIC FOOD CHAIN: ALL EYES ON KRILL', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chainItems = [
    ['Phyto-\nplankton', 'Tiny algae', '#22C55E'],
    ['KRILL', '5–6 cm\ncrustacean', '#F59E0B'],
    ['Adélie\npenguin', 'Eats krill', '#38BDF8'],
    ['Leopard\nseal', 'Eats penguins\n& krill', '#A78BFA'],
    ['Orca', 'Top\npredator', '#F06A8A'],
  ].map(([name, sub, col], i) => {
    const cx = -272 + i * 136;
    const g = G(krillG); tr(g, cx, -26);
    E('rect', { x: -58, y: -74, width: 116, height: 148, rx: 14, fill: i === 1 ? 'rgba(245,158,11,0.28)' : 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': i === 1 ? 4 : 2.5 }, g);
    name.split('\n').forEach((ln, k) => T(g, 0, -34 + k * 24, ln, { size: 18, weight: 800, anchor: 'middle', fill: col }));
    sub.split('\n').forEach((ln, k) => T(g, 0, 30 + k * 20, ln, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    if (i < 4) arrow(krillG, cx + 60, -26, cx + 76, -26, { color: '#FFE45C', width: 3.5, head: 10 });
    return g;
  });
  E('rect', { x: -322, y: 84, width: 644, height: 96, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2.5 }, krillG);
  T(krillG, 0, 120, 'Loss of sea ice harms young krill → ripples UP the whole chain!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(krillG, 0, 154, 'Whales, penguins, leopard seals & crabeater seals (eat krill!) all suffer.', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('bearskin') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('bearbody') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('arcticfox') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('huddle') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0 } } })
    .shot(at('counter') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('tundra') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('krill') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(polesCard, at('poles') + 0.06, end('poles') + 0.2, 775, 365);
  d.pop(skinG, at('bearskin') + 0.05, end('bearskin') + 0.2, 775, 385);
  d.pop(bearG, at('bearbody') + 0.05, end('bearbody') + 0.2, 775, 385);
  d.pop(foxSealCard, at('arcticfox') + 0.06, end('arcticfox') + 0.2, 775, 370);
  d.pop(hudG, at('huddle') + 0.05, end('huddle') + 0.2, 775, 385);
  d.pop(ccG, at('counter') + 0.05, end('counter') + 0.2, 775, 385);
  d.pop(tunG, at('tundra') + 0.05, end('tundra') + 0.2, 775, 385);
  d.pop(krillG, at('krill') + 0.05, end('krill') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    skinLabels.forEach((r, i) => op(r, P(t, mid('bearskin', 0.08 + i * 0.14), 0.28, linear)));
    op(fibreNote, P(t, mid('bearskin', 0.58), 0.3, pop));
    tr(hudRot, 0, 0, 1, S.reduce ? 0 : (t * 14) % 360);
    chainItems.forEach((c, i) => op(c, P(t, mid('krill', 0.08 + i * 0.13), 0.28, pop)));
  };
});
