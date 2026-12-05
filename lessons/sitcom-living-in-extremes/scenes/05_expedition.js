/* Scene 5: Planning a safe expedition.
   Safest seasons & acclimatisation (>3,000 m), Temperature-at-altitude maths (20 - 26 = -6 C),
   "Cotton kills" warning (water conducts heat 25x faster than air), SHOWPIECE 1 animated Three-Layer Sleeve Cutaway
   ("Wick, Warm, Weather" + COLD mnemonic), SHOWPIECE 2 Extreme-Travel Survival Kit Cards (6 gear cards),
   Risk Assessment Matrix (likelihood x severity), Polar calories & Desert 100 L = 100 kg water calc,
   and 7 Leave No Trace principles. */
scene('expedition', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('monsoon'); d.who('atlas');

  /* ---------- 1. Season & Acclimatisation ('season') ---------- */
  const seaG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, seaG);
  T(seaG, 0, -182, 'STEP 1: PICK THE SAFEST SEASON & ROUTE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.sky });
  const seaBoxes = [
    ['HIMALAYAS', 'Oct–Nov or Mar–May', 'Avoid summer monsoon', '#A78BFA', -216],
    ['ANTARCTICA', 'Nov–Mar', 'Austral summer daylight', '#38BDF8', 0],
    ['SAHARA', 'Oct–Apr', 'Avoid fierce summer heat', '#F59E0B', 216],
  ].map(([ttl, mon, note, col, cx]) => {
    const b = G(seaG); tr(b, cx, -64);
    E('rect', { x: -98, y: -76, width: 196, height: 152, rx: 14, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -40, ttl, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 2, mon, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 42, note, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return b;
  });
  const accBox = G(seaG); tr(accBox, 0, 120);
  E('rect', { x: -315, y: -72, width: 630, height: 144, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, accBox);
  T(accBox, 0, -34, 'ACCLIMATISATION (ADJUSTING TO THIN AIR > 3,000 m)', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(accBox, 0, 6, '• Sleep no more than **+500 m** higher each night', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(accBox, 0, 42, '• Take a **rest day every 3–4 days** · plan escape routes & water!', { size: 21, weight: 700, anchor: 'middle', fill: '#ECFDF5', boldFill: '#FFE45C', font: FB });

  /* ---------- 2. Temperature at Altitude Maths ('alt') ---------- */
  const altG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, altG);
  T(altG, 0, -182, 'TEMPERATURE FALLS ~6.5 °C PER 1,000 m CLIMBED', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  // mini mountain visual on left
  E('polygon', { points: '-310,165 -180,-110 -50,165', fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, altG);
  E('polygon', { points: '-180,-110 -224,-18 -180,-44 -136,-18', fill: '#F8FAFC' }, altG);
  T(altG, -180, -124, 'Base Camp · 5,400 m', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(altG, -180, 194, 'Kathmandu · 1,400 m (20 °C)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  const altSteps = [
    ['1. Climb:', '5,400 − 1,400 = **4,000 m** (4 steps)', '#38BDF8', -86],
    ['2. Drop:', '4 × 6.5 °C = **26 °C colder**', '#F59E0B', 4],
    ['3. Base Camp:', '20 °C − 26 °C = **−6 °C!**', '#56D69B', 94],
  ].map(([k, v, col, cy]) => {
    const r = G(altG); tr(r, 140, cy);
    E('rect', { x: -176, y: -36, width: 352, height: 72, rx: 14, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -158, -6, k, { size: 19, weight: 800, fill: col });
    T(r, -158, 22, v, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });

  /* ---------- 3. Cotton Kills ('cotton') ---------- */
  const cotCard = geoCard(d.fg, '**“COTTON KILLS!”**\nWet cotton holds sweat & rain right against your skin.\nWater conducts heat **25× faster** than air → rapid chilling towards **hypothermia (< 35 °C)**!', { w: 660, size: 28, tab: 'STEP 2 · KIT TRAP', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* ---------- 4. SHOWPIECE 1: Three-Layer Sleeve Cutaway ('layers') ---------- */
  const layG = G(d.fg);
  E('rect', { x: -350, y: -242, width: 700, height: 484, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.emerald, 'stroke-width': 4 }, layG);
  T(layG, 0, -198, 'THE THREE-LAYER SYSTEM — WICK · WARM · WEATHER', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Vertical layer slices: x from -310 to +110, y from -156 to +66 (height 222)
  E('rect', { x: -310, y: -156, width: 70, height: 222, fill: '#FCA5A5', stroke: '#1E293B', 'stroke-width': 2.5 }, layG);
  E('rect', { x: -240, y: -156, width: 92, height: 222, fill: '#A5B4FC', stroke: '#1E293B', 'stroke-width': 2.5 }, layG);
  E('rect', { x: -148, y: -156, width: 170, height: 222, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2.5 }, layG);
  E('rect', { x: 22, y: -156, width: 68, height: 222, fill: '#7DD3FC', stroke: '#1E293B', 'stroke-width': 2.5 }, layG);
  // Trapped warm air bubbles in Mid layer
  const airBubbles = [[-116, -78], [-64, -56], [-18, -82], [-102, 16], [-48, 28], [-12, -16]].map(([bx, by]) =>
    E('circle', { cx: bx, cy: by, r: 10, fill: '#FFFFFF', stroke: '#B45309', 'stroke-width': 2 }, layG)
  );
  T(layG, -63, -22, 'Trapped\nwarm air', { size: 18, weight: 800, anchor: 'middle', fill: '#78350F', lh: 22 });
  // Sweat vapour wicking arrow escaping right
  const wickArr = arrow(layG, -276, -108, 152, -108, { color: '#0284C7', width: 5, head: 14 });
  E('rect', { x: -195, y: -150, width: 254, height: 28, rx: 8, fill: '#0A2233', stroke: '#38BDF8', 'stroke-width': 2 }, layG);
  T(layG, -68, -130, 'Sweat vapour escapes →', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Wind & rain arrows bouncing off outer shell on right
  const wxG = G(layG);
  [-58, -14, 30].forEach(wy => {
    arrow(wxG, 295, wy, 102, wy, { color: '#38BDF8', width: 4.5, head: 13 });
  });
  T(layG, 212, -90, 'WIND & RAIN\nBLOCKED!', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 26 });
  // Layer labels below with generous horizontal spacing
  [
    [-280, 'Skin', '#FCA5A5', ''],
    [-188, '1. BASE', '#A5B4FC', 'Wicks sweat'],
    [-58,  '2. MID', '#FDE68A', 'Traps warm air'],
    [76,   '3. SHELL', '#7DD3FC', 'Blocks weather'],
  ].forEach(([cx, l1, col, l2]) => {
    T(layG, cx, 96, l1, { size: 18, weight: 800, anchor: 'middle', fill: col });
    if (l2) T(layG, cx, 118, l2, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  // COLD mnemonic bar at bottom
  const coldBar = G(layG); tr(coldBar, 0, 182);
  E('rect', { x: -324, y: -38, width: 648, height: 76, rx: 14, fill: '#0F332B', stroke: GEO.gold, 'stroke-width': 3 }, coldBar);
  T(coldBar, 0, -4, 'REMEMBER **COLD**:', { size: 20, weight: 800, anchor: 'middle', fill: '#99F6E4', boldFill: '#FFE45C' });
  T(coldBar, 0, 24, '**C**lean  ·  avoid **O**verheating  ·  **L**oose & **L**ayers  ·  **D**ry', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* ---------- 5. SHOWPIECE 2: Extreme-Travel Survival Kit Cards ('kit') ---------- */
  const kitG = G(d.fg);
  E('rect', { x: -350, y: -240, width: 700, height: 480, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, kitG);
  T(kitG, 0, -192, 'EXTREME-TRAVEL SURVIVAL KIT CARDS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const kitItems = [
    ['HAT & MITTS', 'Stop frostbite at\nfingers, toes, ears', '#38BDF8', -216, -68],
    ['GOGGLES & SPF 50', 'Snow & sand reflect\nUV → snow blindness', '#F59E0B', 0, -68],
    ['MAP + COMPASS', 'Backup for GPS\n(cold kills batteries!)', '#56D69B', 216, -68],
    ['SAT PHONE / PLB', 'Call rescue + agreed\nbase check-in times', '#A78BFA', -216, 102],
    ['WATER & TABS', 'Bottles + purification\ntablets for safe water', '#38BDF8', 0, 102],
    ['FIRST AID + TORCH', 'Treat injuries + light\nfor short winter days', '#F06A8A', 216, 102],
  ].map(([ttl, txt, col, cx, cy]) => {
    const b = G(kitG); tr(b, cx, cy);
    E('rect', { x: -100, y: -72, width: 200, height: 144, rx: 14, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, b);
    E('circle', { cx: 0, cy: -42, r: 16, fill: col, opacity: 0.25, stroke: col, 'stroke-width': 2.5 }, b);
    E('circle', { cx: 0, cy: -42, r: 6, fill: col }, b);
    T(b, 0, -4, ttl, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 26, txt, { size: 17, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 23 });
    return b;
  });

  /* ---------- 6. Risk Assessment Matrix ('risk') ---------- */
  const riskG = G(d.fg);
  E('rect', { x: -350, y: -240, width: 700, height: 480, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, riskG);
  T(riskG, 0, -196, 'STEP 3: RISK = LIKELIHOOD × SEVERITY (1–5)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  const riskRows = [
    ['Altitude sickness', '3 × 5 = 15', 'Climb slowly, rest days, descend', '#EF4444', -132],
    ['Frostbite / hypothermia', '3 × 4 = 12', 'Layers, dry spares, buddy checks', '#F97316', -56],
    ['Whiteout / sandstorm', '2 × 5 = 10', 'Map/compass/GPS, stay together', '#F59E0B', 20],
    ['Dehydration', '3 × 3 = 9', 'Water plan, drink & purify often', '#38BDF8', 96],
    ['Sunburn / snow blind.', '4 × 2 = 8', 'Goggles, SPF 50, cover skin', '#56D69B', 172],
  ].map(([haz, score, ctrl, col, cy]) => {
    const r = G(riskG); tr(r, 0, cy);
    E('rect', { x: -328, y: -30, width: 656, height: 60, rx: 12, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -314, 7, haz, { size: 17.5, weight: 800, fill: '#FFFFFF' });
    E('rect', { x: -102, y: -19, width: 112, height: 38, rx: 10, fill: col }, r);
    T(r, -46, 7, score, { size: 18, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, 24, 7, ctrl, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
    return r;
  });

  /* ---------- 7. Polar Calories & Desert Water Weight ('food') ---------- */
  const foodG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, foodG);
  T(foodG, 0, -182, 'STEP 4: FOOD ENERGY & WATER WEIGHT', { size: 24, weight: 800, anchor: 'middle', fill: GEO.teal });
  // Top polar box
  E('rect', { x: -315, y: -146, width: 630, height: 102, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, foodG);
  T(foodG, 0, -106, 'POLAR SLEDGING: **5,000–6,000 kcal / person / day**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(foodG, 0, -70, 'Porridge, nuts, cheese, dried fruit, chocolate, dehydrated pasta', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  // Bottom desert water calculation
  const watBox = G(foodG); tr(watBox, 0, 74);
  E('rect', { x: -315, y: -102, width: 630, height: 204, rx: 16, fill: '#0F332B', stroke: GEO.gold, 'stroke-width': 3 }, watBox);
  T(watBox, 0, -64, 'DESERT TREK WATER: 1 LITRE = 1 kg', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(watBox, 0, -24, '4 students × 5 days × (4 L drink + 1 L cook = 5 L)', { size: 21, weight: 700, anchor: 'middle', fill: '#ECFDF5', font: FB });
  T(watBox, 0, 24, '5 × 4 × 5 = **100 litres = 100 kg!**', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(watBox, 0, 72, 'Too heavy to carry → route past **oases**, or use **vehicles / camels**!', { size: 20, weight: 700, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFE45C', font: FB });

  /* ---------- 8. Leave No Trace 7 Principles ('lnt') ---------- */
  const lntG = G(d.fg);
  E('rect', { x: -345, y: -235, width: 690, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, lntG);
  T(lntG, 0, -186, 'STEP 5: LEAVE NO TRACE — 7 PRINCIPLES', { size: 24, weight: 800, anchor: 'middle', fill: GEO.emerald });
  const lntRows = [
    '1. Plan ahead and prepare',
    '2. Travel & camp on durable surfaces',
    '3. Dispose of waste properly — pack it in, pack it out',
    '4. Leave what you find',
    '5. Minimise campfire impacts',
    '6. Respect wildlife',
    '7. Be considerate of other visitors',
  ].map((txt, i) => {
    const r = G(lntG); tr(r, 0, -134 + i * 52);
    E('rect', { x: -316, y: -20, width: 632, height: 42, rx: 10, fill: 'rgba(15,51,43,0.85)', stroke: '#22C55E', 'stroke-width': 2 }, r);
    T(r, -296, 8, txt, { size: 21, weight: 700, fill: '#ECFDF5', font: FB });
    return r;
  });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('alt') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cotton') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'shock', spin: true } } })
    .shot(at('layers') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.92, mood: 'happy', rain: 0.4 } } })
    .shot(at('kit') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('risk') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('food') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('lnt') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'happy' } } });

  d.pop(seaG, at('season') + 0.05, end('season') + 0.2, 775, 385);
  d.pop(altG, at('alt') + 0.05, end('alt') + 0.2, 775, 385);
  d.pop(cotCard, at('cotton') + 0.05, end('cotton') + 0.2, 785, 365);
  d.pop(layG, at('layers') + 0.05, end('layers') + 0.2, 775, 385);
  d.pop(kitG, at('kit') + 0.05, end('kit') + 0.2, 775, 385);
  d.pop(riskG, at('risk') + 0.05, end('risk') + 0.2, 775, 385);
  d.pop(foodG, at('food') + 0.05, end('food') + 0.2, 775, 385);
  d.pop(lntG, at('lnt') + 0.05, end('lnt') + 0.25, 785, 385);

  return t => {
    d.upd(t);
    seaBoxes.forEach((b, i) => op(b, P(t, mid('season', 0.06 + i * 0.14), 0.3, pop)));
    op(accBox, P(t, mid('season', 0.50), 0.35, pop));

    altSteps.forEach((r, i) => op(r, P(t, mid('alt', 0.24 + i * 0.22), 0.3, pop)));

    // Layers animations
    wickArr.set(P(t, mid('layers', 0.18), 0.7, easeOut));
    airBubbles.forEach((el, i) => attr(el, 'cy', [-78, -56, -82, 16, 28, -16][i] + Math.sin(t * 2.8 + i) * 5));
    tr(wxG, Math.sin(t * 6) * 8, 0);
    op(coldBar, P(t, mid('layers', 0.65), 0.35, pop));

    kitItems.forEach((b, i) => op(b, P(t, mid('kit', 0.04 + i * 0.10), 0.28, pop)));
    riskRows.forEach((r, i) => op(r, P(t, mid('risk', 0.12 + i * 0.11), 0.28, pop)));
    op(watBox, P(t, mid('food', 0.32), 0.35, pop));
    lntRows.forEach((r, i) => op(r, P(t, mid('lnt', 0.08 + i * 0.11), 0.25, pop)));
  };
});
