/* Scene 3: Polar climates — the three As.
   Tromsø vs Singapore riddle geoCompare, NOT DISTANCE myth stamp, showpiece animated Curved Earth & Sun-Angle /
   Atmosphere / Albedo SVG (equal parallel beams at 89° Equator vs 12° Svalbard + longer atmosphere path + bounced rays),
   Albedo reflectivity bar comparison + positive feedback loop, 23.5° axis tilt polar day/night card,
   polar desert <50 mm stat, Coastal Antarctic negative-number range worked calculation, and Arctic vs Antarctica geoCompare. */
scene('polar', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('atlas'); d.who('mr_lim'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Tromsø vs Singapore Riddle ('tromso') ---------- */
  const tromCmp = geoCompare(d.fg,
    { title: 'TROMSØ, NORWAY (70° N)', body: 'Late June: **24 hours** of sun!\nTypical high: only **12–15 °C**\nMore hours, yet **colder**!', col: GEO.sky },
    { title: 'SINGAPORE (~1° N)', body: 'Late June: **12 hours** of sun\nTypical high: **~31 °C**\nHalf the hours, far **warmer**!', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- 2. Distance Myth-Buster ('distmyth') ---------- */
  const distCard = geoCard(d.fg, '**Why are the poles freezing?**\nNOT because they are further from the Sun!\nEarth is actually **closest** to the Sun in early **January** — during northern winter!', { w: 670, size: 28, tab: 'SMASH THE MYTH', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });
  const distStamp = geoStamp(d.fg, 'NOT DISTANCE!', '#EF4444');

  /* ---------- 3 & 4. Showpiece: Curved Earth, Sun Angle, Atmosphere & Albedo ('angle' + 'atmo') ---------- */
  const sunG = G(d.fg);
  E('rect', { x: -348, y: -235, width: 696, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, sunG);
  T(sunG, 0, -190, 'THE THREE As: ANGLE, ATMOSPHERE & ALBEDO', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Earth centred at (-138, 22), radius 142; dashed atmosphere radius 174
  const ex = -138, ey = 22, er = 142, ar = 174;
  const atmoRing = E('circle', { cx: ex, cy: ey, r: ar, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, sunG);
  E('circle', { cx: ex, cy: ey, r: er, fill: ball('#22C55E', '#14532D'), stroke: '#94A3B8', 'stroke-width': 3 }, sunG);
  // White polar ice cap at top
  E('path', { d: `M${ex - 86},${ey - 113} A${er},${er} 0 0,1 ${ex + 86},${ey - 113} Q${ex},${ey - 95} ${ex - 86},${ey - 113} Z`, fill: '#E0F2FE' }, sunG);
  // Equator line + North Pole label
  E('line', { x1: ex - er, y1: ey, x2: ex + er, y2: ey, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, sunG);
  T(sunG, ex - 44, ey - 10, 'Equator', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('circle', { cx: ex, cy: ey - er, r: 5, fill: '#FFFFFF' }, sunG);
  T(sunG, ex, ey - er - 12, 'North Pole', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Parallel incoming sunbeams (equal vertical width = 36 px each)
  const eqRays = [-18, 0, 18].map(dy => arrow(sunG, 315, ey + dy, ex + er + 4, ey + dy, { color: '#FACC15', width: 4, head: 13 }));
  const polY = [-116, -98, -80];
  const polEndX = polY.map(dy => ex + Math.sqrt(Math.max(100, er * er - dy * dy)) + 4);
  const polRays = polY.map((dy, i) => arrow(sunG, 315, ey + dy, polEndX[i], ey + dy, { color: '#FACC15', width: 4, head: 13 }));

  // Red heated ground patches
  const redEq = E('path', { d: `M${ex + er - 1},${ey - 18} A${er},${er} 0 0,1 ${ex + er - 1},${ey + 18}`, fill: 'none', stroke: '#EF4444', 'stroke-width': 9, 'stroke-linecap': 'round' }, sunG);
  const redPol = E('path', { d: `M${polEndX[0] - 4},${ey + polY[0]} A${er},${er} 0 0,1 ${polEndX[2] - 4},${ey + polY[2]}`, fill: 'none', stroke: '#EF4444', 'stroke-width': 9, 'stroke-linecap': 'round' }, sunG);

  // Angle annotations (right side)
  const angLbl = G(sunG);
  T(angLbl, 322, -142, '**1. ANGLE**  (90° − latitude)', { size: 20, weight: 800, anchor: 'end', fill: '#FDE047', boldFill: '#FDE047' });
  T(angLbl, 322, -115, 'Svalbard (78° N): **12°** → 5× wider!', { size: 18, weight: 700, anchor: 'end', fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });
  T(angLbl, 322, 86, 'Singapore (~1° N): **89°**', { size: 19, weight: 800, anchor: 'end', fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(angLbl, 322, 112, 'Small area → strong heating!', { size: 18, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });

  // Atmosphere & Albedo annotations (appear in 'atmo')
  const atmoLbl = G(sunG);
  const longPath = E('line', { x1: ex + Math.sqrt(ar * ar - 98 * 98), y1: ey - 98, x2: polEndX[1], y2: ey - 98, stroke: '#38BDF8', 'stroke-width': 8, 'stroke-linecap': 'round' }, atmoLbl);
  const bounce1 = arrow(sunG, polEndX[0] - 8, ey - 114, polEndX[0] + 54, ey - 150, { color: '#E0F2FE', width: 4, head: 12 });
  T(atmoLbl, 322, -32, '**2. ATMOSPHERE:** longer path', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8', boldFill: '#38BDF8', font: FB });
  T(atmoLbl, 322, -8, '**3. ALBEDO:** snow reflects rays!', { size: 17, weight: 800, anchor: 'end', fill: '#E0F2FE', boldFill: '#FFE45C', font: FB });
  T(sunG, 0, 206, 'Dashed blue ring = atmosphere  ·  Red arcs = ground heated by equal beams', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* ---------- 5. Albedo Bars & Positive Feedback ('albedo') ---------- */
  const albG = G(d.fg);
  E('rect', { x: -340, y: -220, width: 680, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, albG);
  T(albG, 0, -172, 'ALBEDO = SHARE OF SUNLIGHT REFLECTED', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const mSnow = meter(albG, { w: 460, h: 36, color: '#E0F2FE', label: 'Fresh white snow: 80–90% reflected', labelSize: 23, labelFill: '#E0F2FE' }); tr(mSnow, -260, -88);
  const mSea = meter(albG, { w: 460, h: 36, color: '#1D4ED8', label: 'Dark open ocean: under 10% reflected', labelSize: 23, labelFill: '#93C5FD' }); tr(mSea, -260, 12);
  T(albG, 224, -62, '85%', { size: 28, weight: 800, fill: '#FFE45C' });
  T(albG, 224, 38, '<10%', { size: 28, weight: 800, fill: '#93C5FD' });
  const fbBox = G(albG); tr(fbBox, 0, 134);
  E('rect', { x: -306, y: -52, width: 612, height: 104, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#F87171', 'stroke-width': 3 }, fbBox);
  T(fbBox, 0, -14, 'POSITIVE FEEDBACK LOOP', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fbBox, 0, 24, 'Sea ice melts → dark ocean absorbs heat → melts faster!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* ---------- 6. 23.5° Tilt Polar Day / Polar Night ('tilt') ---------- */
  const tiltCard = geoCard(d.fg, '**Earth’s Axis Tilts 23.5°**\nInside the **Arctic & Antarctic Circles (66.5°)**:\n• Summer pole leans toward Sun → **Polar day** (24h midnight sun)\n• Winter pole leans away → **Polar night** (~6 months dark at poles!)', { w: 680, size: 26, tab: 'POLAR DAY & NIGHT', tabCol: '#6366F1', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- 7. Polar Desert Stat ('poldes') ---------- */
  const polStat = geoStat(d.fg, '< 50 mm / yr', 'Antarctic interior · cold dry air + high pressure', { w: 620, size: 58, tab: 'POLAR DESERT', tabCol: '#0284C7', stroke: GEO.sky });

  /* ---------- 8. Negative Number Range Worked Calculation ('negrange') ---------- */
  const negCard = geoCard(d.fg, '**Coastal Antarctic Station (Southern Hemisphere!)**\n• Warmest: **January (−3 °C)**  ·  Coldest: **Jul & Aug (−26 °C)**\n• Annual range = **−3 − (−26) = −3 + 26 = 23 °C**\n• Total precipitation = **170 mm** (< 250 mm → polar desert!)', { w: 690, size: 26, tab: 'WATCH NEGATIVE SIGNS!', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 9. Arctic vs Antarctica ('arcticvs') ---------- */
  const arcCmp = geoCompare(d.fg,
    { title: 'ARCTIC', body: 'Frozen **ocean** at sea level\nRinged by inhabited land\n~**4 million** people (Inuit, Sámi)\nOcean below releases some heat', col: GEO.sky },
    { title: 'ANTARCTICA', body: 'High **continent** (>4 km ice)\nRinged by Southern Ocean\n**0** permanent residents\n**−89.2 °C** (Vostok, 1983)', col: GEO.violet },
    { w: 710 }
  );

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('distmyth') - 0.05, { conf: 'atlas', cast: { atlas: { x: 260, y: 445, s: 1.05, mood: 'annoyed' } } })
    .shot(at('angle') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('atmo') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('albedo') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('tilt') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('poldes') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'sad', rain: 0.1 } } })
    .shot(at('negrange') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('arcticvs') - 0.05, { set: 'room', cast: { maya: { x: 210, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(tromCmp, at('tromso') + 0.05, end('tromso') + 0.2, 775, 370);
  d.pop(distCard, at('distmyth') + 0.06, end('distmyth') + 0.2, 785, 315);
  d.pop(sunG, at('angle') + 0.05, end('atmo') + 0.2, 775, 385);
  d.pop(albG, at('albedo') + 0.05, end('albedo') + 0.2, 775, 385);
  d.pop(tiltCard, at('tilt') + 0.05, end('tilt') + 0.2, 775, 370);
  d.pop(polStat, at('poldes') + 0.06, end('poldes') + 0.2, 785, 365);
  d.pop(negCard, at('negrange') + 0.05, end('negrange') + 0.2, 775, 370);
  d.pop(arcCmp, at('arcticvs') + 0.05, end('arcticvs') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Distance myth stamp
    const stOn = win(t, mid('distmyth', 0.35), end('distmyth') + 0.2, 0.15);
    tr(distStamp, 785, 550);
    distStamp.set(stOn > 0 ? P(t, mid('distmyth', 0.35), 0.4, linear) : 0);
    if (stOn <= 0.01) op(distStamp, 0);
    // Curved Earth ray animation
    const rp = P(t, at('angle') + 0.15, 0.9, easeOut);
    eqRays.forEach(a => a.set(rp));
    polRays.forEach(a => a.set(rp));
    op(redEq, P(t, mid('angle', 0.32), 0.35, pop));
    op(redPol, P(t, mid('angle', 0.45), 0.35, pop));
    op(angLbl, P(t, mid('angle', 0.25), 0.35, linear));
    // Atmosphere & Albedo phase
    op(atmoLbl, P(t, at('atmo') + 0.12, 0.4, pop));
    op(atmoRing, 0.55 + 0.45 * P(t, at('atmo') + 0.12, 0.4, linear));
    bounce1.set(P(t, mid('atmo', 0.55), 0.6, easeOut));
    // Albedo meters
    mSnow.set(0.85 * P(t, at('albedo') + 0.12, 0.7, easeOut));
    mSea.set(0.08 * P(t, mid('albedo', 0.25), 0.7, easeOut));
    op(fbBox, P(t, mid('albedo', 0.55), 0.35, pop));
  };
});
