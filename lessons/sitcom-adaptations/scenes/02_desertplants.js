/* Scene 2: Desert plants & water.
   Desert climate card (hot deserts vs cold Gobi & Antarctica), Get/Store/Save strategy bar, custom animated SVG
   Saguaro Cactus cross-section & root system (pleated water-storing stem expanding with rain, thick waxy cuticle,
   spines = modified leaves, night-opening stomata inset, wide shallow roots + deep mesquite tap root), and
   Ephemeral desert bloom + Singapore Flower Dome link. */
scene('desertplants', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('maya'); d.who('mr_lim'); d.who('monsoon');

  /* ---------- 1. Desert Climate & Cold-Desert Myth Bust ('climate') ---------- */
  const climCard = geoCompare(d.fg,
    { title: 'HOT DESERTS', body: 'Sahara · Namib · Sonoran\n**< 250 mm** rain per year\nDays **> 40 °C**, cold clear nights', col: GEO.amber },
    { title: 'NOT ALL DESERTS ARE HOT!', body: 'Desert = **low rainfall**\n**Gobi**: winter **< −20 °C**\n**Antarctica**: largest desert!', col: GEO.sky },
    { w: 700 }
  );

  /* ---------- 2. Get It · Store It · Save It ('jobs') ---------- */
  const jobsG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, jobsG);
  T(jobsG, 0, -132, 'DESERT WATER STRATEGY: 3 BIG JOBS', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const jobCols = [
    [-218, '1. GET IT', 'Wide shallow roots\nWater from seeds', GEO.sky],
    [0, '2. STORE IT', 'Swollen fleshy stem\nFat in camel hump', GEO.emerald],
    [218, '3. SAVE IT', 'Spines & waxy skin\nNight pores & urine', GEO.amber],
  ].map(([cx, head, body, col]) => {
    const cg = G(jobsG); tr(cg, cx, 26);
    E('rect', { x: -100, y: -118, width: 200, height: 244, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -72, head, { size: 24, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => T(cg, 0, -10 + k * 42, ln, { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return cg;
  });

  /* ---------- 3. Custom Animated SVG: Saguaro Cactus Cross-Section & Roots ('saguaro'..'store') ---------- */
  const cacG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, cacG);
  const cacTitle = T(cacG, 0, -202, 'SAGUARO CACTUS — SONORAN DESERT (150+ YEARS)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Desert sky + sand soil band inside cactus panel
  E('rect', { x: -330, y: -180, width: 660, height: 295, rx: 12, fill: linGrad('#18364A', '#2B3A33', true) }, cacG);
  E('rect', { x: -330, y: 115, width: 660, height: 110, rx: 12, fill: '#8C6239', stroke: '#D97706', 'stroke-width': 2 }, cacG);
  E('line', { x1: -330, y1: 115, x2: 330, y2: 115, stroke: '#F59E0B', 'stroke-width': 3 }, cacG);

  // Animated rain drops (shown during 'store')
  const rainG = G(cacG);
  const rDrops = [];
  for (let i = 0; i < 14; i++) {
    const rx = -290 + i * 44;
    rDrops.push({ el: E('line', { x1: rx, y1: -170, x2: rx - 8, y2: -148, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, rainG), ph: (i * 0.19) % 1 });
  }

  // Roots: wide shallow roots + deep tap root
  const shallowRoots = E('path', { d: 'M-56,115 Q-130,126 -248,132 M-56,115 Q-110,136 -188,154 M-56,115 Q20,126 135,132 M-56,115 Q0,138 78,152', fill: 'none', stroke: '#FDE68A', 'stroke-width': 4, 'stroke-linecap': 'round' }, cacG);
  const tapRoot = E('path', { d: 'M-56,115 L-54,162 L-60,214 M-56,162 L-80,192 M-55,178 L-34,205', fill: 'none', stroke: '#F59E0B', 'stroke-width': 5, 'stroke-linecap': 'round' }, cacG);

  // Saguaro body group (can swell horizontally in 'store')
  const stemG = G(cacG); tr(stemG, -56, 115);
  // Left arm
  E('path', { d: 'M-24,-100 L-58,-100 Q-74,-100 -74,-116 L-74,-186 Q-74,-202 -58,-202 Q-42,-202 -42,-186 L-42,-128 L-24,-128 Z', fill: '#4ADE80', stroke: '#14532D', 'stroke-width': 3.5 }, stemG);
  // Right arm
  E('path', { d: 'M24,-142 L58,-142 Q74,-142 74,-158 L74,-218 Q74,-234 58,-234 Q42,-234 42,-218 L42,-168 L24,-168 Z', fill: '#4ADE80', stroke: '#14532D', 'stroke-width': 3.5 }, stemG);
  // Main pleated stem
  E('rect', { x: -30, y: -268, width: 60, height: 270, rx: 30, fill: '#4ADE80', stroke: '#14532D', 'stroke-width': 3.5 }, stemG);
  // Waxy cuticle bright edge highlight
  const waxGlow = E('rect', { x: -24, y: -260, width: 10, height: 245, rx: 5, fill: '#DCFCE7', opacity: 0.7 }, stemG);
  // Accordion pleats
  E('path', { d: 'M-12,-256 V-6 M0,-264 V-6 M12,-256 V-6', stroke: '#15803D', 'stroke-width': 2 }, stemG);
  // Water-fill blue interior tint (rises in 'store')
  const waterTint = E('rect', { x: -26, y: -252, width: 52, height: 244, rx: 24, fill: '#38BDF8', opacity: 0.35 }, stemG);
  // Spines (modified leaves)
  const spines = E('path', { d: 'M-30,-230 l-11,-5 M-30,-190 l-11,-5 M-30,-150 l-11,-5 M-30,-70 l-11,-5 M-30,-30 l-11,-5 M30,-230 l11,-5 M30,-110 l11,-5 M30,-70 l11,-5 M30,-30 l11,-5 M-74,-175 l-10,-4 M-74,-140 l-10,-4 M74,-205 l10,-4 M74,-170 l10,-4', stroke: '#FEF08A', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, stemG);

  // Cross-section zoom inset on right side of cactus panel (pleated star ring + cuticle + stomata)
  const insetG = G(cacG); tr(insetG, 188, -42);
  E('rect', { x: -124, y: -126, width: 248, height: 256, rx: 16, fill: 'rgba(10,28,44,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, insetG);
  T(insetG, 0, -96, 'STEM CROSS-SECTION', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Pleated star polygon
  let starD = '';
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU;
    const rad = i % 2 === 0 ? 52 : 38;
    starD += (i ? 'L' : 'M') + (Math.cos(a) * rad).toFixed(1) + ',' + (-16 + Math.sin(a) * rad).toFixed(1);
  }
  E('path', { d: starD + 'Z', fill: '#22C55E', stroke: '#DCFCE7', 'stroke-width': 4 }, insetG);
  E('circle', { cx: 0, cy: -16, r: 24, fill: '#38BDF8', opacity: 0.75 }, insetG);
  T(insetG, 0, -10, 'H₂O', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(insetG, 0, 62, '• Thick waxy cuticle seals', { size: 17, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });
  T(insetG, 0, 86, '• Pleats swell with water', { size: 17, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(insetG, 0, 110, '• Stomata open at NIGHT', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Callout labels on left & bottom of cactus
  const lblSpine = G(cacG);
  E('rect', { x: -322, y: -164, width: 176, height: 64, rx: 10, fill: 'rgba(10,28,44,0.9)', stroke: GEO.gold, 'stroke-width': 2 }, lblSpine);
  T(lblSpine, -234, -136, 'SPINES =', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lblSpine, -234, -112, 'modified leaves!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: -146, y1: -130, x2: -94, y2: -114, stroke: GEO.gold, 'stroke-width': 2.5 }, lblSpine);

  const lblGreen = G(cacG);
  E('rect', { x: -322, y: -74, width: 176, height: 64, rx: 10, fill: 'rgba(10,28,44,0.9)', stroke: GEO.emerald, 'stroke-width': 2 }, lblGreen);
  T(lblGreen, -234, -46, 'GREEN STEM', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(lblGreen, -234, -22, 'photosynthesises', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: -146, y1: -40, x2: -86, y2: -32, stroke: GEO.emerald, 'stroke-width': 2.5 }, lblGreen);

  const lblRoots = G(cacG);
  T(lblRoots, -206, 186, 'Wide, shallow roots', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lblRoots, -206, 210, 'grab rain fast!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lblRoots, 148, 186, 'Deep tap roots (e.g. mesquite)', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(lblRoots, 148, 210, 'reach deep underground water', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* ---------- 4. Ephemeral Plants & Singapore Flower Dome ('bloom') ---------- */
  const bloomG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.rose, 'stroke-width': 4 }, bloomG);
  T(bloomG, 0, -176, 'EPHEMERAL PLANTS: THE DESERT BLOOM', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stages = [
    [-216, '1. DORMANT', 'Seeds wait\nfor years', '#94A3B8'],
    [0, '2. RARE RAIN', 'Germinate &\nbloom fast!', '#38BDF8'],
    [216, '3. SET SEED', 'Full life cycle\nin just weeks!', '#F06A8A'],
  ].map(([cx, h, b, col]) => {
    const sg = G(bloomG); tr(sg, cx, -42);
    E('rect', { x: -96, y: -82, width: 192, height: 164, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -40, h, { size: 21, weight: 800, anchor: 'middle', fill: col });
    b.split('\n').forEach((ln, k) => T(sg, 0, 8 + k * 32, ln, { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return sg;
  });
  arrow(bloomG, -116, -42, -98, -42, { color: GEO.gold, width: 4, head: 13 });
  arrow(bloomG, 100, -42, 118, -42, { color: GEO.gold, width: 4, head: 13 });
  // Singapore Flower Dome callout strip
  E('rect', { x: -318, y: 78, width: 636, height: 118, rx: 16, fill: 'rgba(15,118,110,0.3)', stroke: GEO.teal, 'stroke-width': 3 }, bloomG);
  T(bloomG, 0, 116, 'SINGAPORE LINK: GARDENS BY THE BAY FLOWER DOME', { size: 21, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(bloomG, 0, 150, 'Cool, dry indoor climate keeps cacti, succulents & baobabs', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bloomG, 0, 178, 'alive — they would rot in humid outdoor Singapore!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('jobs') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('saguaro') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('save') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('store') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 460, s: 0.92, mood: 'happy', rain: 0.95 } } })
    .shot(at('bloom') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(climCard, at('climate') + 0.06, end('climate') + 0.2, 775, 365);
  d.pop(jobsG, at('jobs') + 0.06, end('jobs') + 0.2, 775, 370);
  d.pop(cacG, at('saguaro') + 0.05, end('store') + 0.2, 775, 385);
  d.pop(bloomG, at('bloom') + 0.06, end('bloom') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    jobCols.forEach((c, i) => op(c, P(t, mid('jobs', 0.25 + i * 0.20), 0.3, pop)));
    // Cactus beat animations across saguaro -> save -> store
    const inSave = t >= at('save') - 0.05;
    const inStore = t >= at('store') - 0.05;
    op(lblSpine, P(t, mid('saguaro', 0.55), 0.35, pop));
    op(lblGreen, P(t, mid('saguaro', 0.32), 0.35, pop));
    op(insetG, inSave ? P(t, at('save') + 0.1, 0.4, pop) : 0);
    op(waxGlow, inSave ? 0.5 + 0.5 * wave(t, 1.0) : 0.45);
    op(spines, 1);
    // Rain + swelling accordion stem during 'store'
    const pRain = inStore ? P(t, at('store') + 0.08, 0.4, linear) : 0;
    op(rainG, pRain);
    rDrops.forEach(dr => {
      const y = -170 + ((t * 210 + dr.ph * 270) % 270);
      dr.el.setAttribute('transform', `translate(0 ${(y + 170).toFixed(1)})`);
    });
    const swell = inStore ? 1 + 0.14 * P(t, mid('store', 0.28), 0.8, easeOut) : 1;
    stemG.setAttribute('transform', `translate(-56 115) scale(${swell.toFixed(3)} 1)`);
    op(waterTint, inStore ? 0.48 * P(t, mid('store', 0.25), 0.7, linear) : 0);
    op(lblRoots, inStore ? P(t, mid('store', 0.12), 0.35, linear) : 0);
    attr(shallowRoots, 'stroke-width', inStore ? 5.5 : 3);
    attr(tapRoot, 'stroke-width', inStore && t >= mid('store', 0.65) ? 6.5 : 3.5);
    setText(cacTitle, inStore ? 'STORE & GET: ACCORDION STEM + SHALLOW & TAP ROOTS' : (inSave ? 'SAVE WATER: SPINES + WAXY CUTICLE + NIGHT STOMATA' : 'SAGUARO CACTUS — SONORAN DESERT (150+ YEARS)'));
    stages.forEach((s, i) => op(s, P(t, mid('bloom', 0.08 + i * 0.22), 0.3, pop)));
  };
});
