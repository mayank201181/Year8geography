/* Scene 4: Mountain climates & rain shadows.
   Kilimanjaro stat card, Heated-from-below confessional + stamp, showpiece Mountain Lapse-Rate Ladder SVG
   (0m 28°C -> 4000m 2°C), Ravi Nepal trek geoSteps, Local trio (Bukit Timah / Kinabalu / Cloud Forest),
   Thin air & UV confessional, showpiece Animated Relief Rainfall & Rain Shadow Cross-Section SVG,
   Himalayas & Andes rain-shadow geoCompare, and Northern Hemisphere Valley Aspect SVG. */
scene('mountains', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Kilimanjaro ('kili') ---------- */
  const kiliCard = geoCard(d.fg, '**Mount Kilimanjaro, Tanzania (5,900 m)**\nOnly **~340 km** south of the Equator — yet capped in ice!\n• Base plains (~1,000 m): **~25 °C**\n• Climb **4,900 m** → cools **~32 °C** → well below freezing!', { w: 680, size: 26, tab: 'HEIGHT BEATS LATITUDE', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 2. Heated from Below ('why') ---------- */
  const whyCard = geoCard(d.fg, '**Aren’t mountaintops warmer, closer to the Sun?**\nNO! A few km is tiny compared to the Sun’s distance.\nAir is heated from the **ground below** — rising air **expands & cools**, and thin air holds less heat.', { w: 670, size: 26, tab: 'WHY HEIGHT COOLS AIR', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });
  const whyStamp = geoStamp(d.fg, 'HEATED FROM BELOW!', '#38BDF8');

  /* ---------- 3. Showpiece: Lapse-Rate Mountain Ladder ('lapse') ---------- */
  const lapG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.violet, 'stroke-width': 4 }, lapG);
  T(lapG, 0, -190, 'THE LAPSE RATE: −6.5 °C PER 1,000 m', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Mountain silhouette on right
  E('polygon', { points: '-35,126 145,-138 308,126', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3 }, lapG);
  E('polygon', { points: '96,-66 145,-138 190,-66 164,-78 145,-58 122,-78', fill: '#E0F2FE' }, lapG);
  E('rect', { x: -120, y: 112, width: 92, height: 14, rx: 3, fill: '#38BDF8' }, lapG);
  T(lapG, -74, 146, 'Sea', { size: 17, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Vertical height & temperature axis
  E('line', { x1: -128, y1: 124, x2: -128, y2: -138, stroke: '#94A3B8', 'stroke-width': 3 }, lapG);
  const rungs = [
    [120, '0 m', '28.0 °C', '#EF4444'],
    [56, '1,000 m', '21.5 °C', '#F97316'],
    [-8, '2,000 m', '15.0 °C', '#F59E0B'],
    [-72, '3,000 m', '8.5 °C', '#38BDF8'],
    [-136, '4,000 m', '2.0 °C', '#BAE6FD'],
  ].map(([yy, hTxt, tTxt, col]) => {
    const rg = G(lapG);
    E('line', { x1: -136, y1: yy, x2: 145, y2: yy, stroke: col, 'stroke-width': 1.5, 'stroke-dasharray': '5 5', opacity: 0.65 }, rg);
    T(rg, -148, yy + 7, hTxt, { size: 19, weight: 800, anchor: 'end', fill: '#E2E8F0', font: FB });
    const b = chip(rg, tTxt, { size: 20, fill: '#0E283D', stroke: col, sw: 2.5, color: col, h: 34, padX: 12 }); tr(b, -280, yy);
    return rg;
  });
  const lapForm = chip(lapG, 'Formula: height diff (m) ÷ 1,000 × 6.5', { size: 22, fill: '#0F332B', stroke: '#56D69B', sw: 3, color: '#FFE45C', h: 46 }); tr(lapForm, 0, 186);

  /* ---------- 4. Nepal Trek Worked Example ('nepal') ---------- */
  const nepSteps = geoSteps(d.fg, 'WORKED EXAMPLE: RAVI’S NEPAL TREK', [
    'Village **1,400 m** (**20 °C**) → Pass **5,400 m**',
    'Height climb: 5,400 − 1,400 = **4,000 m** (**4 km**)',
    'Cooling: **4 × 6.5 = 26 °C** colder',
    'Pass temp = **20 − 26 = −6 °C** (freezing!)',
  ], { w: 700, stroke: GEO.emerald });

  /* ---------- 5. Local Singapore & Sabah Trio ('local') ---------- */
  const locG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, locG);
  T(locG, 0, -172, 'LAPSE RATE NEAR HOME', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const locCols = [
    [-218, 'BUKIT TIMAH', '164 m', 'Singapore’s peak\nBarely **1 °C** cooler\nthan the coast', GEO.emerald],
    [0, 'MT KINABALU', '4,095 m', 'Sabah, Malaysia\nNear **freezing**\nat dawn!', GEO.sky],
    [218, 'CLOUD FOREST', '1–3 km feel', 'Gardens by the Bay\nChilled dome mimics\ntropical mountains', GEO.teal],
  ].map(([cx, title, big, desc, col]) => {
    const cg = G(locG); tr(cg, cx, 12);
    E('rect', { x: -100, y: -145, width: 200, height: 290, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -104, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -52, big, { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, 0, 12, desc, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 28 });
    return cg;
  });

  /* ---------- 6. Thin Air & UV ('thin') ---------- */
  const thinCard = geoCard(d.fg, '**Thin Air, Less Oxygen & Stronger UV**\n• At **~5,500 m** (Everest Base Camp **5,400 m**): **1/2** sea-level pressure\n• On **Everest summit (8,849 m)**: only **1/3** sea-level pressure!\n• **UV rises ~10% per 1,000 m** → freeze AND get sunburnt!', { w: 690, size: 26, tab: 'HIGH-ALTITUDE HAZARDS', tabCol: '#6366F1', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- 7. Showpiece: Relief Rainfall & Rain Shadow ('relief') ---------- */
  const relG = G(d.fg);
  E('rect', { x: -348, y: -235, width: 696, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, relG);
  T(relG, 0, -190, 'RELIEF RAINFALL & THE RAIN SHADOW EFFECT', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Sea + ground + mountain
  E('rect', { x: -322, y: 118, width: 115, height: 34, rx: 4, fill: '#0284C7' }, relG);
  T(relG, -266, 141, 'Sea', { size: 18, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });
  E('polygon', { points: '-210,152 -210,118 0,-118 210,118 322,118 322,152', fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3 }, relG);
  // Green lush windward strip + dry golden leeward strip
  E('polygon', { points: '-208,118 -78,-26 -62,-12 -192,126', fill: '#22C55E', opacity: 0.85 }, relG);
  E('rect', { x: 205, y: 108, width: 117, height: 14, rx: 3, fill: '#F59E0B' }, relG);
  // Animated arrows
  const windIn = arrow(relG, -308, 92, -214, 92, { color: '#38BDF8', width: 6 });
  const windUp = arrow(relG, -196, 82, -32, -104, { color: '#38BDF8', width: 7 });
  const windDn = arrow(relG, 26, -110, 212, 86, { color: '#F59E0B', width: 7 });
  // Cloud + raindrops on windward slope
  const rCloud = G(relG);
  E('ellipse', { cx: -120, cy: -88, rx: 56, ry: 22, fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 2 }, rCloud);
  E('ellipse', { cx: -84, cy: -104, rx: 38, ry: 18, fill: '#CBD5E1', stroke: '#64748B', 'stroke-width': 2 }, rCloud);
  const rDrops = [-154, -134, -114, -94].map(dx => E('line', { x1: dx, y1: -60, x2: dx - 6, y2: -38, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, rCloud));
  // Labels
  T(relG, -190, -142, 'Air forced up, cools\n& condenses', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB, lh: 23 });
  T(relG, -142, 188, '**WINDWARD SIDE**\nHeavy relief rainfall', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB, lh: 24 });
  const leeLbl = G(relG);
  T(leeLbl, 188, -82, 'Dry air sinks,\nwarms & dries!', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB, lh: 23 });
  T(leeLbl, 180, 188, '**LEEWARD SIDE**\nRAIN SHADOW (dry!)', { size: 19, weight: 800, anchor: 'middle', fill: '#F59E0B', boldFill: '#FDE047', font: FB, lh: 24 });

  /* ---------- 8. Himalayas & Andes Examples ('hima') ---------- */
  const himaCmp = geoCompare(d.fg,
    { title: 'HIMALAYAS', body: '**Windward (south):** monsoon\ndrenches Khasi Hills (**11–12,000 mm**)\n**Leeward (north):** Leh & Tibet\nin rain shadow (**~100 mm/yr**)', col: GEO.sky },
    { title: 'ANDES', body: '**Windward (west):** Pacific\nwinds soak southern **Chile**\n**Leeward (east):** **Patagonia**\nis dry steppe; dries **Atacama**', col: GEO.amber },
    { w: 710 }
  );

  /* ---------- 9. Aspect Valley Diagram ('aspect') ---------- */
  const aspG = G(d.fg);
  E('rect', { x: -340, y: -220, width: 680, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, aspG);
  T(aspG, 0, -172, 'ASPECT: WHICH WAY A SLOPE FACES (ALPS)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Sun on right shining onto south-facing left valley wall
  E('circle', { cx: 256, cy: -112, r: 26, fill: '#FACC15' }, aspG);
  arrow(aspG, 222, -96, -86, 16, { color: '#FDE047', width: 4.5, head: 14 });
  arrow(aspG, 228, -74, -138, 66, { color: '#FDE047', width: 4.5, head: 14 });
  // Valley profile: left slope faces South (sunlit), right slope faces North (shaded)
  E('polygon', { points: '-305,-58 -305,126 305,126 305,-58 0,106', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, aspG);
  // Warm green grass on south-facing slope
  E('polygon', { points: '-305,-58 -260,-34 -20,96 0,106 -30,106 -305,-36', fill: '#22C55E', opacity: 0.85 }, aspG);
  // Snow on shaded north-facing slope
  E('polygon', { points: '305,-58 260,-34 20,96 0,106 30,106 305,-36', fill: '#BAE6FD', opacity: 0.9 }, aspG);
  T(aspG, -172, -88, '**SOUTH-FACING**', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE047', boldFill: '#FDE047' });
  T(aspG, -172, -60, 'Warm & sunny · Villages & vines', { size: 17, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(aspG, 182, 74, '**NORTH-FACING**', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#BAE6FD' });
  T(aspG, 182, 102, 'Shaded & cold · Snow lasts', { size: 17, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(aspG, 0, 174, 'Northern Hemisphere shown · **Southern Hemisphere flips** (north = sunny)!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('why') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 260, y: 455, s: 1.05, mood: 'happy', clip: 1 } } })
    .shot(at('lapse') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('nepal') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.96, mood: 'smug' } } })
    .shot(at('local') - 0.05, { set: 'room', cast: { maya: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('thin') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', sweat: 1, rain: 0.2 } } })
    .shot(at('relief') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('hima') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('aspect') - 0.05, { set: 'room', cast: { compass: { x: 210, y: 480, s: 0.96, mood: 'happy' } } });

  d.pop(kiliCard, at('kili') + 0.05, end('kili') + 0.2, 775, 370);
  d.pop(whyCard, at('why') + 0.06, end('why') + 0.2, 785, 315);
  d.pop(lapG, at('lapse') + 0.05, end('lapse') + 0.2, 775, 385);
  d.pop(nepSteps, at('nepal') + 0.05, end('nepal') + 0.2, 775, 380);
  d.pop(locG, at('local') + 0.05, end('local') + 0.2, 775, 385);
  d.pop(thinCard, at('thin') + 0.06, end('thin') + 0.2, 785, 365);
  d.pop(relG, at('relief') + 0.05, end('relief') + 0.2, 775, 385);
  d.pop(himaCmp, at('hima') + 0.05, end('hima') + 0.2, 775, 375);
  d.pop(aspG, at('aspect') + 0.05, end('aspect') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    const stOn = win(t, mid('why', 0.45), end('why') + 0.2, 0.15);
    tr(whyStamp, 785, 555);
    whyStamp.set(stOn > 0 ? P(t, mid('why', 0.45), 0.4, linear) : 0);
    if (stOn <= 0.01) op(whyStamp, 0);
    // Lapse ladder rungs climb up
    rungs.forEach((rg, i) => op(rg, P(t, mid('lapse', 0.06 + i * 0.14), 0.3, pop)));
    op(lapForm, P(t, mid('lapse', 0.45), 0.35, pop));
    // Nepal trek steps
    const ns = t < at('nepal') ? 0 : 1 + clamp((t - at('nepal')) / Math.max(0.5, (end('nepal') - at('nepal')) * 0.72)) * 3.4;
    nepSteps.step(ns);
    // Local trio stagger
    locCols.forEach((cg, i) => op(cg, P(t, mid('local', 0.06 + i * 0.25), 0.3, pop)));
    // Relief rainfall animation
    windIn.set(P(t, at('relief') + 0.1, 0.5, easeOut));
    windUp.set(P(t, mid('relief', 0.14), 0.65, easeOut));
    op(rCloud, P(t, mid('relief', 0.28), 0.4, pop));
    rDrops.forEach((dr, i) => {
      const dy = ((t * 65 + i * 11) % 26);
      dr.setAttribute('transform', `translate(0 ${dy.toFixed(1)})`);
    });
    windDn.set(P(t, mid('relief', 0.52), 0.7, easeOut));
    op(leeLbl, P(t, mid('relief', 0.62), 0.35, pop));
  };
});
