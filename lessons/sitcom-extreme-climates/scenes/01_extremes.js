/* Scene 1: What makes an environment extreme?
   Definition & adaptations card, 3-type summary panel, custom animated World Map of Extreme Environments
   (15-30° deserts, >66.5° polar ice, plate-boundary mountains, Singapore pin), Antarctica desert stamp,
   P/Q/R anomaly table, 1° = 111 km latitude calculation, and 4-tile "Why extremes matter" panel. */
scene('extremes', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('atlas'); d.who('compass');

  /* ---------- 1. Definition ('def') ---------- */
  const defCard = geoCard(d.fg, '**Extreme environment:** temperature, rainfall, altitude, wind, or daylight sit at the **limits of what life can cope with**.\nSurvival needs special **adaptations** (helpful traits or habits) or technology.', { w: 680, size: 28, tab: 'KEY DEFINITION', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- 2. Three Main Types ('types') ---------- */
  const typesG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, typesG);
  T(typesG, 0, -184, 'MAIN TYPES OF EXTREME ENVIRONMENTS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const tCols = [
    [-218, 'HOT DESERTS', '#F59E0B', '< 250 mm rain/yr\nSummer > 40 °C\nCool nights\nSahara, Atacama'],
    [0, 'POLAR ZONES', '#38BDF8', 'Far below −20 °C\nInterior < 50 mm\nDark winters\nAntarctica, Arctic'],
    [218, 'HIGH MOUNTAINS', '#A78BFA', '−6.5 °C / 1,000 m\nHalf air at 5,500 m\nHigh UV & wind\nHimalayas, Andes'],
  ].map(([cx, title, col, body]) => {
    const cg = G(typesG); tr(cg, cx, -8);
    E('rect', { x: -100, y: -145, width: 200, height: 290, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -104, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => T(cg, 0, -56 + k * 46, ln, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return cg;
  });
  T(typesG, 0, 188, 'Also sometimes counted: **tropical rainforests**, **volcanoes** & **deep ocean**', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  /* ---------- 3. Custom Animated World Map ('map') ---------- */
  const mapG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -190, 'WHERE ARE EXTREME ENVIRONMENTS?  (CLOCC)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Map frame: x = -270..+320 (590 wide), y = -155..+145 (300 tall)
  const mx0 = -265, my0 = -155, mw = 585, mh = 290;
  E('rect', { x: mx0, y: my0, width: mw, height: mh, rx: 8, fill: '#0E3A5C', stroke: '#38BDF8', 'stroke-width': 2 }, mapG);
  // Simplified continents
  const land = (dStr) => E('path', { d: dStr, fill: '#1E6B52', stroke: '#56D69B', 'stroke-width': 1.5 }, mapG);
  land('M-240,-105 L-130,-118 L-115,-55 L-155,-15 L-215,-50 Z'); // N America
  land('M-155,-10 L-100,-5 L-90,75 L-122,102 L-145,45 Z');     // S America
  land('M-30,-112 L205,-122 L255,-75 L205,-18 L120,-28 L45,-62 L-25,-65 Z'); // Eurasia
  land('M-35,-55 L45,-50 L62,15 L20,82 L-15,72 L-45,5 Z');     // Africa
  land('M175,28 L255,22 L268,78 L190,85 Z');                   // Australia
  // Latitude lines: 66.5°N (-112), 23.5°N (-45), 0° (-10), 23.5°S (+26), 66.5°S (+92)
  [[-112, '66.5°N', true], [-45, '23.5°N', true], [-10, '0° Eq', false], [26, '23.5°S', true], [92, '66.5°S', true]].forEach(([yy, lbl, dash]) => {
    E('line', { x1: mx0, y1: yy, x2: mx0 + mw, y2: yy, stroke: dash ? '#94A3B8' : '#FFE45C', 'stroke-width': dash ? 1.4 : 2.2, 'stroke-dasharray': dash ? '6 4' : null }, mapG);
    T(mapG, mx0 - 8, yy + 5, lbl, { size: 15, weight: 700, anchor: 'end', fill: dash ? '#CBD5E1' : '#FFE45C', font: FB });
  });
  // Group 1: Hot deserts (15-30° N & S)
  const desG = G(mapG);
  [[-6, -46, 36, 15, 'Sahara'], [82, -42, 18, 12, 'Arabian'], [-134, 34, 9, 18, 'Atacama'], [12, 42, 16, 12, 'Kalahari'], [220, 52, 28, 13, 'Australian']].forEach(([cx, cy, rx, ry, name]) => {
    E('ellipse', { cx, cy, rx, ry, fill: '#F59E0B', stroke: '#FEF08A', 'stroke-width': 2, opacity: 0.9 }, desG);
    T(desG, cx, cy + ry + 15, name, { size: 15, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB });
  });
  // Group 2: Polar ice (> 66.5°)
  const polG = G(mapG);
  E('rect', { x: mx0 + 4, y: my0 + 4, width: mw - 8, height: 22, rx: 4, fill: '#BAE6FD', opacity: 0.85 }, polG);
  T(polG, 25, my0 + 20, 'Arctic Ocean Sea Ice & Greenland', { size: 15, weight: 800, anchor: 'middle', fill: '#0C4A6E', font: FB });
  E('rect', { x: mx0 + 4, y: my0 + mh - 32, width: mw - 8, height: 28, rx: 4, fill: '#BAE6FD', opacity: 0.92 }, polG);
  T(polG, 25, my0 + mh - 12, 'ANTARCTICA  (Ice Sheet)', { size: 17, weight: 800, anchor: 'middle', fill: '#0C4A6E', font: FB });
  // Group 3: High mountains
  const mtnG = G(mapG);
  [[-188, -72, 'Rockies', 0, -16], [-124, 10, 'Andes', 0, -16], [8, -88, 'Alps', 36, 4], [142, -56, 'Himalayas', 0, -16]].forEach(([mx, my, name, dx, dy]) => {
    E('polygon', { points: `${mx - 12},${my + 10} ${mx},${my - 12} ${mx + 12},${my + 10}`, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 2 }, mtnG);
    T(mtnG, mx + dx, my + dy, name, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });
  // Singapore red dot
  E('circle', { cx: 172, cy: -12, r: 6.5, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, mapG);
  T(mapG, 184, -7, 'Singapore', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });
  // Legend strip at bottom
  T(mapG, -210, 184, '**Amber** = Hot deserts (15–30°)', { size: 17, weight: 700, fill: '#FDE047', boldFill: '#FDE047', font: FB });
  T(mapG, 75, 184, '**Ice blue** = Polar (>66.5°)', { size: 17, weight: 700, fill: '#BAE6FD', boldFill: '#BAE6FD', font: FB });
  T(mapG, 0, 212, '**Triangles** = High mountains (plate boundaries, not latitude)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFFFFF', font: FB });

  /* ---------- 4. Desert Definition Myth-Buster ('myth') ---------- */
  const mythCard = geoCard(d.fg, '**A DESERT = LOW PRECIPITATION (< 250 mm/yr)**\nNOT heat! **Antarctica** is Earth’s largest desert.\nHot & cold deserts together cover **~1/3 of Earth’s land**.', { w: 670, size: 28, tab: 'MISCONCEPTION BUSTED', tabCol: '#0F766E', stroke: GEO.gold, boldFill: '#FFE45C' });
  const desStamp = geoStamp(d.fg, 'LOW RAIN = DESERT!', '#56D69B');

  /* ---------- 5 & 6. P / Q / R Data Anomaly Table ('pqr1' + 'pqr2') ---------- */
  const pqrG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, pqrG);
  T(pqrG, 0, -180, 'SPOT THE ANOMALY: WHICH EXTREME IS IT?', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const colsX = [-295, -215, -110, -5, 115, 245];
  ['Place', 'Lat', 'Height', 'Rain/yr', 'Warm / Cold', 'Type'].forEach((h, i) => T(pqrG, colsX[i], -126, h, { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB }));
  E('line', { x1: -322, y1: -110, x2: 322, y2: -110, stroke: '#334155', 'stroke-width': 2 }, pqrG);
  const pqrData = [
    ['P', '23° N', '300 m', '20 mm', '36 / 12 °C', 'Hot desert', GEO.amber],
    ['Q', '78° S', '3,500 m', '25 mm', '−32 / −68 °C', 'Polar desert', GEO.sky],
    ['R', '30° N', '4,500 m', '400 mm', '8 / −10 °C', 'High mountain', GEO.violet],
  ];
  const pqrRows = pqrData.map((row, idx) => {
    const rg = G(pqrG); tr(rg, 0, -52 + idx * 96);
    const bg = E('rect', { x: -322, y: -36, width: 644, height: 74, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: row[6], 'stroke-width': 3 }, rg);
    row.slice(0, 6).forEach((val, i) => T(rg, colsX[i], 8, val, { size: i === 0 ? 25 : 19, weight: i === 0 || i === 5 ? 800 : 700, anchor: 'middle', fill: i === 5 ? row[6] : '#FFFFFF', font: i === 0 ? FD : FB }));
    rg.bg = bg;
    return rg;
  });
  const rRing = E('rect', { x: -162, y: 113, width: 104, height: 54, rx: 12, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, pqrG);
  const rNote = T(pqrG, 0, 198, '**Clue for R:** 30° N is desert latitude, yet **4,500 m** height makes it cold!', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* ---------- 7. Latitude Distance Skill ('latdist') ---------- */
  const latSteps = geoSteps(d.fg, 'SKILLS: WIDTH OF THE HOT-DESERT BELT', [
    'Rule: **1° of latitude ≈ 111 km**',
    'Desert belt: **15° N to 30° N** → 30 − 15 = **15°**',
    'Width = **15 × 111 = 1,665 km**  (≈ 1,700 km!)',
  ], { w: 700, stroke: GEO.emerald });

  /* ---------- 8. Why Extreme Environments Matter ('matter') ---------- */
  const matG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, matG);
  T(matG, 0, -174, 'WHY DO EXTREME ENVIRONMENTS MATTER?', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const matTiles = [
    [-162, -55, 'SCIENCE', 'Antarctic ice cores hold\n**800,000-yr-old** air bubbles', GEO.sky],
    [162, -55, 'RESOURCES', 'Oil & gas + Morocco’s\n**Noor** Sahara solar plant', GEO.amber],
    [-162, 108, 'PEOPLE', 'Indigenous **Tuareg**,\n**Inuit** & **Sherpa** peoples', GEO.emerald],
    [162, 108, 'CLIMATE & TOURISM', 'Early **warming** signals\n+ Everest & Sahara visits', GEO.rose],
  ].map(([tx, ty, title, desc, col]) => {
    const tg = G(matG); tr(tg, tx, ty);
    E('rect', { x: -148, y: -68, width: 296, height: 136, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -30, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 12, desc, { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 28 });
    return tg;
  });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('types') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('map') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('myth') - 0.05, { conf: 'compass', cast: { compass: { x: 260, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('pqr1') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('pqr2') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('latdist') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.96, mood: 'happy' } } })
    .shot(at('matter') - 0.05, { set: 'room', cast: { atlas: { x: 210, y: 485, s: 0.95, mood: 'happy' } } });

  d.pop(defCard, at('def') + 0.05, end('def') + 0.2, 775, 365);
  d.pop(typesG, at('types') + 0.05, end('types') + 0.2, 775, 385);
  d.pop(mapG, at('map') + 0.05, end('map') + 0.2, 775, 385);
  d.pop(mythCard, at('myth') + 0.06, end('myth') + 0.2, 785, 315);
  d.pop(pqrG, at('pqr1') + 0.05, end('pqr2') + 0.2, 775, 385);
  d.pop(latSteps, at('latdist') + 0.05, end('latdist') + 0.2, 775, 375);
  d.pop(matG, at('matter') + 0.05, end('matter') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    tCols.forEach((cg, i) => op(cg, P(t, mid('types', 0.05 + i * 0.24), 0.35, pop)));
    op(desG, P(t, mid('map', 0.14), 0.4, pop));
    op(polG, P(t, mid('map', 0.45), 0.4, pop));
    op(mtnG, P(t, mid('map', 0.72), 0.4, pop));
    // Stamp during myth
    const stOn = win(t, mid('myth', 0.48), end('myth') + 0.2, 0.15);
    tr(desStamp, 785, 555);
    desStamp.set(stOn > 0 ? P(t, mid('myth', 0.48), 0.4, linear) : 0);
    if (stOn <= 0.01) op(desStamp, 0);
    // P/Q/R sequential reveal
    op(pqrRows[0], P(t, mid('pqr1', 0.12), 0.35, pop));
    op(pqrRows[1], P(t, mid('pqr1', 0.56), 0.35, pop));
    op(pqrRows[2], P(t, at('pqr2') + 0.08, 0.35, pop));
    op(rRing, P(t, mid('pqr2', 0.48), 0.3, pop));
    op(rNote, P(t, mid('pqr2', 0.52), 0.35, linear));
    // Latitude distance steps
    const ls = t < at('latdist') ? 0 : 1 + clamp((t - at('latdist')) / Math.max(0.5, (end('latdist') - at('latdist')) * 0.72)) * 2.4;
    latSteps.step(ls);
    // Why matter tiles
    matTiles.forEach((tg, i) => op(tg, P(t, mid('matter', 0.08 + i * 0.21), 0.3, pop)));
  };
});
