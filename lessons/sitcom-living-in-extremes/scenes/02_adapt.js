/* Scene 2: Indigenous & modern adaptations.
   Busting the "primitive" myth, custom illustrated Inuit / Bedouin & Tuareg (air buffer + tagelmust) / Sherpa
   adaptation cards, Desalination reverse-osmosis diagram linking Gulf states & Singapore's Four National Taps,
   Modern Tech grid, and Indigenous vs Modern Technology trade-off comparison. */
scene('adapt', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('compass');

  /* ---------- 1. Busting the Myth ('myth') ---------- */
  const mythCard = geoCard(d.fg, '**INDIGENOUS KNOWLEDGE IS NOT PRIMITIVE!**\nHighly skilled, **low-energy** adaptations built over generations — working **with** the environment.', { w: 660, size: 30, tab: 'MYTH BUSTED', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 2. Inuit Adaptation Card ('inuit') ---------- */
  const inuitG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, inuitG);
  T(inuitG, 0, -182, 'INUIT · ARCTIC CANADA, GREENLAND, ALASKA', { size: 23, weight: 800, anchor: 'middle', fill: GEO.sky });
  // Custom snow-block igloo illustration on left
  const igloo = G(inuitG); tr(igloo, -195, -20);
  E('rect', { x: -118, y: 58, width: 236, height: 22, rx: 8, fill: '#E0F2FE' }, igloo);
  E('path', { d: 'M-96,58 A96,92 0 0,1 96,58 Z', fill: '#BAE6FD', stroke: '#0284C7', 'stroke-width': 3.5 }, igloo);
  // snow block lines
  E('path', { d: 'M-82,24 H82 M-64,-12 H64 M-36,-46 H36', stroke: '#0284C7', 'stroke-width': 2, opacity: 0.7 }, igloo);
  E('path', { d: 'M-26,58 A26,34 0 0,1 26,58 Z', fill: '#0C4A6E', stroke: '#0284C7', 'stroke-width': 3 }, igloo);
  T(igloo, 0, 112, 'Temporary snow-block', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(igloo, 0, 136, 'hunting shelter', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // 3 adaptation bullets on right
  const inuitRows = [
    ['FOOD', 'Hunted **seals, caribou & fish**\n(too cold for crops)', '#38BDF8', -96],
    ['CLOTHING', 'Layered **caribou-skin**\nand **sealskin** trap warm air', '#FFE45C', 14],
    ['TODAY', 'Permanent towns & **snowmobiles**\n— hunting skills still valued', '#56D69B', 124],
  ].map(([k, txt, col, cy]) => {
    const r = G(inuitG); tr(r, 140, cy);
    E('rect', { x: -176, y: -44, width: 352, height: 88, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -158, -16, k, { size: 18, weight: 800, fill: col });
    T(r, -158, 12, txt, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB, lh: 24 });
    return r;
  });

  /* ---------- 3. Bedouin & Tuareg Card ('desert') ---------- */
  const desG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, desG);
  T(desG, 0, -182, 'BEDOUIN & TUAREG · ARABIAN DESERTS & SAHARA', { size: 22, weight: 800, anchor: 'middle', fill: GEO.amber });
  // Custom desert robe air-buffer diagram on left
  const robe = G(desG); tr(robe, -195, -10);
  E('circle', { cx: 0, cy: -86, r: 28, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 3 }, robe);
  // tagelmust head-wrap
  E('rect', { x: -30, y: -96, width: 60, height: 22, rx: 8, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 2.5 }, robe);
  E('path', { d: 'M-58,-48 L58,-48 L74,72 L-74,72 Z', fill: '#1E40AF', stroke: '#93C5FD', 'stroke-width': 3 }, robe);
  // insulating air buffer inside robe
  E('rect', { x: -34, y: -34, width: 68, height: 92, rx: 12, fill: 'rgba(186,230,253,0.22)', stroke: '#7DD3FC', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, robe);
  T(robe, 0, 14, 'COOL AIR\nBUFFER', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', lh: 22 });
  T(robe, 0, 108, 'Tuareg veil: **tagelmust**', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C', font: FB });
  T(robe, 0, 134, 'blocks sun & blowing sand', { size: 18, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const desRows = [
    ['NOMADIC', 'Move **camels & goats** between\nwells and desert oases', '#F59E0B', -86],
    ['ROBES', 'Long, loose robes **shade skin**\nand cut sweat loss', '#38BDF8', 26],
    ['VEIL', 'Head-wraps & **tagelmust** shield\nface from fierce sun & sand', '#56D69B', 138],
  ].map(([k, txt, col, cy]) => {
    const r = G(desG); tr(r, 140, cy);
    E('rect', { x: -176, y: -44, width: 352, height: 88, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -158, -16, k, { size: 18, weight: 800, fill: col });
    T(r, -158, 12, txt, { size: 19, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB, lh: 24 });
    return r;
  });

  /* ---------- 4. Sherpa Card ('sherpa') ---------- */
  const shG = G(d.fg);
  E('rect', { x: -340, y: -220, width: 680, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.violet, 'stroke-width': 4 }, shG);
  T(shG, 0, -172, 'SHERPA · KHUMBU VALLEY, NEPAL (HIMALAYAS)', { size: 23, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Himalayan peaks art across top
  E('polygon', { points: '-290,10 -170,-118 -50,10', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, shG);
  E('polygon', { points: '-170,-118 -204,-78 -170,-92 -136,-78', fill: '#F8FAFC' }, shG);
  E('polygon', { points: '-80,10 60,-138 200,10', fill: '#1E293B', stroke: '#C4B5FD', 'stroke-width': 2.5 }, shG);
  E('polygon', { points: '60,-138 18,-90 60,-106 102,-90', fill: '#F8FAFC' }, shG);
  E('polygon', { points: '120,10 220,-96 310,10', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, shG);
  // 3 feature pills below peaks
  [
    ['THIN AIR', 'Bodies adapted over\ngenerations at altitude', '#A78BFA', -208],
    ['FARMING', 'Grow **potatoes & barley**;\nherd hardy **yaks**', '#56D69B', 0],
    ['GUIDES', 'Skilled high-altitude\n**mountain guides**', '#FFE45C', 208],
  ].forEach(([hdr, txt, col, cx]) => {
    const b = G(shG); tr(b, cx, 108);
    E('rect', { x: -96, y: -66, width: 192, height: 132, rx: 14, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 2.5 }, b);
    T(b, 0, -34, hdr, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 4, txt, { size: 18, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: col, font: FB, lh: 24 });
  });

  /* ---------- 5. Desalination Reverse Osmosis ('desal') ---------- */
  const desRO = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, desRO);
  T(desRO, 0, -176, 'MODERN TECH: DESALINATION (REVERSE OSMOSIS)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.sky });
  // Chamber: Seawater -> Membrane -> Fresh water
  E('rect', { x: -295, y: -124, width: 230, height: 168, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, desRO);
  T(desRO, -180, -88, 'SEAWATER', { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(desRO, -180, 26, 'High pressure →', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  // salt specks blocked on left
  [[-240, -44], [-210, -18], [-175, -52], [-145, -14], [-110, -40], [-115, -6]].forEach(([sx, sy]) => {
    E('circle', { cx: sx, cy: sy, r: 7, fill: '#FDE047', stroke: '#92400E', 'stroke-width': 1.5 }, desRO);
  });
  // Fine membrane in middle
  E('rect', { x: -58, y: -132, width: 116, height: 184, rx: 12, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, desRO);
  T(desRO, 0, -52, 'FINE\nMEMBRANE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 26 });
  T(desRO, 0, 24, 'Blocks salt!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  // Fresh drinking water right
  E('rect', { x: 65, y: -124, width: 230, height: 168, rx: 14, fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 3 }, desRO);
  T(desRO, 180, -88, 'FRESH WATER', { size: 22, weight: 800, anchor: 'middle', fill: '#CCFBF1' });
  const freshDrops = [[120, -34], [180, -16], [240, -38], [150, 12], [218, 10]].map(([fx, fy]) =>
    E('circle', { cx: fx, cy: fy, r: 9, fill: '#7DD3FC', stroke: '#FFFFFF', 'stroke-width': 2 }, desRO)
  );
  // Bottom badges: Gulf + Singapore Four National Taps!
  const sgChip = chip(desRO, 'Saudi Arabia · UAE · Singapore’s Four National Taps!', { size: 22, fill: '#0F332B', stroke: GEO.emerald, sw: 3, color: '#86EFAC' });
  tr(sgChip, 0, 114);
  T(desRO, 0, 178, 'Vital in dry coasts — but expensive & energy-hungry!', { size: 22, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* ---------- 6. Modern Tech 2x2 Grid ('tech') ---------- */
  const techG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, techG);
  T(techG, 0, -172, 'MORE MODERN ADAPTATIONS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const techItems = [
    ['AIR-CONDITIONING', 'Keeps desert cities like **Dubai**\nliveable when highs top **40 °C**', '#F59E0B', -160, -64],
    ['INSULATION & PILES', '**Triple glazing**, thick walls &\nraised piles in Arctic towns', '#38BDF8', 160, -64],
    ['SATELLITE PHONES', 'Emergency contact far from\nany mobile mast', '#A78BFA', -160, 96],
    ['AIR AMBULANCES', 'Fast rescue + **imported food**\ncut remote isolation', '#56D69B', 160, 96],
  ].map(([ttl, txt, col, cx, cy]) => {
    const b = G(techG); tr(b, cx, cy);
    E('rect', { x: -148, y: -62, width: 296, height: 124, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, b);
    T(b, -130, -24, ttl, { size: 20, weight: 800, fill: col });
    T(b, -130, 10, txt, { size: 19, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 26 });
    return b;
  });

  /* ---------- 7. Trade-off Comparison ('trade') ---------- */
  const tradeComp = geoCompare(d.fg,
    { title: 'INDIGENOUS KNOWLEDGE', body: 'Works **with** nature\n**Low energy** & low cost\nTested over generations', col: GEO.emerald },
    { title: 'MODERN TECHNOLOGY', body: 'Supports **large cities**\nNeeds huge **energy & money**\nRisky if power or kit **fails**!', col: GEO.amber },
    { w: 680 }
  );

  /* shots */
  d.shot(0, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'happy' } } })
    .shot(at('inuit') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('desert') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sherpa') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 480, s: 0.94, mood: 'happy' } } })
    .shot(at('desal') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('tech') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('trade') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'neutral' } } });

  d.pop(mythCard, at('myth') + 0.05, end('myth') + 0.2, 785, 365);
  d.pop(inuitG, at('inuit') + 0.05, end('inuit') + 0.2, 775, 385);
  d.pop(desG, at('desert') + 0.05, end('desert') + 0.2, 775, 385);
  d.pop(shG, at('sherpa') + 0.05, end('sherpa') + 0.2, 775, 385);
  d.pop(desRO, at('desal') + 0.05, end('desal') + 0.2, 775, 385);
  d.pop(techG, at('tech') + 0.05, end('tech') + 0.2, 775, 385);
  d.pop(tradeComp, at('trade') + 0.05, end('trade') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    inuitRows.forEach((r, i) => op(r, P(t, mid('inuit', 0.1 + i * 0.24), 0.3, pop)));
    desRows.forEach((r, i) => op(r, P(t, mid('desert', 0.1 + i * 0.24), 0.3, pop)));
    freshDrops.forEach((el, i) => attr(el, 'cy', [-34, -16, -38, 12, 10][i] + Math.sin(t * 3.5 + i) * 5));
    techItems.forEach((b, i) => op(b, P(t, mid('tech', 0.08 + i * 0.2), 0.3, pop)));
  };
});
