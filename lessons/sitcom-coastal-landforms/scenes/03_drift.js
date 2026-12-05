/* Scene 3: Transportation & longshore drift.
   Custom animated 4-way marine transport strip (Tractor, Skip, Swim, Sugar), animated Longshore Drift Zig-Zag
   beach plan view (prevailing SW wind, angled swash, straight 90-degree gravity backwash, travelling pebble,
   groynes trapping sand on west updrift side), tracer-pebble calculation (36 / 3 = 12 m/hr), and Holderness case study. */
scene('drift', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('atlas');

  /* ---------- 1. Four Transport Processes SVG ('trans') ---------- */
  const transG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, transG);
  T(transG, 0, -190, 'FOUR WAYS THE SEA TRANSPORTS SEDIMENT', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const tx0 = -328, ty0 = -158, tw = 656, th = 270;
  E('rect', { x: tx0, y: ty0, width: tw, height: 210, rx: 10, fill: '#0369A1', opacity: 0.72 }, transG);
  E('rect', { x: tx0, y: ty0 + 210, width: tw, height: 60, fill: '#64748B', stroke: '#1E293B', 'stroke-width': 2 }, transG);
  for (let i = 1; i < 4; i++) E('line', { x1: tx0 + i * 164, y1: ty0, x2: tx0 + i * 164, y2: ty0 + th, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, transG);
  const cols = [
    ['Traction', 'Tractor', 'Boulders roll', 0],
    ['Saltation', 'Skip', 'Pebbles bounce', 1],
    ['Suspension', 'Swim', 'Fine silt carried', 2],
    ['Solution', 'Sugar', 'Minerals dissolved', 3],
  ];
  cols.forEach(([nm, mn, desc, i]) => {
    const cx = tx0 + i * 164 + 82;
    T(transG, cx, ty0 + 34, nm, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(transG, cx, ty0 + 62, '(' + mn + ')', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
    T(transG, cx, ty0 + 246, desc, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });
  // Animated boulder (Traction)
  const boulder = G(transG);
  E('circle', { r: 22, fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 3 }, boulder);
  E('line', { x1: -14, y1: 0, x2: 14, y2: 0, stroke: '#334155', 'stroke-width': 3 }, boulder);
  // Animated bouncing pebble (Saltation)
  E('path', { d: `M${tx0 + 184},${ty0 + 208} Q${tx0 + 212},${ty0 + 135} ${tx0 + 240},${ty0 + 208} Q${tx0 + 268},${ty0 + 152} ${tx0 + 296},${ty0 + 208}`, fill: 'none', stroke: '#E0F2FE', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, transG);
  const hopPeb = E('circle', { r: 10, fill: '#FDE68A', stroke: '#0F172A', 'stroke-width': 2.5 }, transG);
  // Floating silt dots (Suspension)
  const silts = [[360, 125], [392, 152], [420, 118], [448, 165], [375, 178], [435, 140], [462, 128]].map(([dx, dy]) =>
    ({ el: E('circle', { r: 4, fill: '#FDE68A', opacity: 0.85 }, transG), x: tx0 + dx, y: ty0 + dy })
  );
  // Dissolved mineral sparkles (Solution)
  T(transG, tx0 + 574, ty0 + 135, 'Invisible', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(transG, tx0 + 574, ty0 + 162, 'chalk & limestone', { size: 17, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  // Energy note bottom
  E('rect', { x: -328, y: 138, width: 656, height: 68, rx: 14, fill: 'rgba(20,184,166,0.18)', stroke: GEO.teal, 'stroke-width': 2.5 }, transG);
  T(transG, 0, 179, 'More wave energy → bigger load (storms roll boulders; calm waves shift sand)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  /* ---------- 2. Longshore Drift Zig-Zag & Groyne Plan View SVG (groyne, zigzag, west) ---------- */
  const lsdG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, lsdG);
  T(lsdG, 0, -200, 'LONGSHORE DRIFT (PLAN VIEW — SOUTH-FACING BEACH)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  const bx = -330, by = -172, bw = 660;
  // Land, beach, sea bands
  E('rect', { x: bx, y: by, width: bw, height: 58, fill: '#86EFAC', stroke: '#334155', 'stroke-width': 2 }, lsdG);
  E('rect', { x: bx, y: by + 58, width: bw, height: 146, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 2 }, lsdG);
  E('rect', { x: bx, y: by + 204, width: bw, height: 148, fill: '#38BDF8', stroke: '#334155', 'stroke-width': 2 }, lsdG);
  T(lsdG, bx + 16, by + 36, 'LAND', { size: 20, weight: 800, fill: '#14532D' });
  // Net drift arrow across land
  const netArr = arrow(lsdG, bx + 135, by + 29, bx + 615, by + 29, { color: '#0F172A', width: 5, head: 15 });
  T(lsdG, bx + 365, by + 20, 'Net drift: WEST → EAST', { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // North arrow bottom-left in sea
  E('line', { x1: bx + 38, y1: by + 322, x2: bx + 38, y2: by + 270, stroke: '#0F172A', 'stroke-width': 3 }, lsdG);
  E('polygon', { points: `${bx + 38},${by + 256} ${bx + 30},${by + 274} ${bx + 46},${by + 274}`, fill: '#0F172A' }, lsdG);
  T(lsdG, bx + 54, by + 280, 'N', { size: 20, weight: 800, fill: '#0F172A' });

  // Groyne layer (visible in 'groyne' and 'west')
  const groyneLayer = G(lsdG);
  [175, 360, 545].forEach(gx => {
    // Sand wedge trapped on WEST (left) side
    E('polygon', { points: `${bx + gx - 110},${by + 204} ${bx + gx},${by + 204} ${bx + gx},${by + 250}`, fill: '#FDE68A', stroke: '#D97706', 'stroke-width': 1.5 }, groyneLayer);
    // Timber groyne barrier
    E('rect', { x: bx + gx, y: by + 84, width: 12, height: 184, rx: 3, fill: '#78350F', stroke: '#0F172A', 'stroke-width': 2 }, groyneLayer);
  });
  const wBadge = chip(groyneLayer, 'Sand piled on WEST (updrift) side', { size: 19, fill: '#0F766E', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2, padX: 12 });
  tr(wBadge, bx + 350, by + 312);

  // Zig-zag layer (visible in 'zigzag')
  const zigLayer = G(lsdG);
  const swashArrs = [], backArrs = [];
  for (let i = 0; i < 4; i++) {
    const sx = bx + 54 + i * 86;
    swashArrs.push(arrow(zigLayer, sx, by + 188, sx + 82, by + 82, { color: '#1D4ED8', width: 4.5, head: 13 }));
    backArrs.push(arrow(zigLayer, sx + 84, by + 84, sx + 84, by + 188, { color: '#DC2626', width: 4.5, head: 13 }));
  }
  const pebDot = E('circle', { r: 10, fill: '#1E293B', stroke: '#FFE45C', 'stroke-width': 3 }, zigLayer);
  // Prevailing SW wind arrow
  arrow(zigLayer, bx + 260, by + 332, bx + 345, by + 242, { color: '#0F172A', width: 6, head: 16 });
  T(zigLayer, bx + 362, by + 278, 'Prevailing wind', { size: 20, weight: 800, fill: '#0F172A' });
  T(zigLayer, bx + 362, by + 302, '(from south-west)', { size: 18, weight: 700, fill: '#0C4A6E', font: FB });
  // Swash & backwash legend inside right beach
  T(zigLayer, bx + 420, by + 104, 'Swash: up at angle', { size: 19, weight: 800, fill: '#1D4ED8' });
  T(zigLayer, bx + 420, by + 128, '(follows wind)', { size: 17, weight: 700, fill: '#1E40AF', font: FB });
  T(zigLayer, bx + 420, by + 164, 'Backwash: straight', { size: 19, weight: 800, fill: '#DC2626' });
  T(zigLayer, bx + 420, by + 188, 'down 90° (gravity!)', { size: 17, weight: 700, fill: '#991B1B', font: FB });

  // Bottom note inside lsdG
  T(lsdG, 0, 206, 'Up at wind angle (swash) → straight back down (backwash) = ZIG-ZAG!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 3. Rule Card ('dir') ---------- */
  const dirCard = geoCard(d.fg, '**SWASH FOLLOWS THE WIND**\n**BACKWASH FOLLOWS GRAVITY**\n\nNet movement is ALWAYS along the coast in the direction of the **swash** — NEVER the backwash!', { w: 680, size: 29, tab: 'GOLDEN RULE', tabCol: '#D97706', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 4. Fieldwork Tracer Pebbles ('pebble') ---------- */
  const pebStat = geoStat(d.fg, '36 m ÷ 3 h = 12 m/h', 'Wei Ling’s 10 painted tracer pebbles · Rate = distance ÷ time', { w: 660, size: 50, tab: 'FIELDWORK MATHS', tabCol: '#0284C7', stroke: GEO.sky });

  /* ---------- 5. Holderness Case Study ('hold') ---------- */
  const holdCard = geoCard(d.fg, '**HOLDERNESS COAST, YORKSHIRE**\nSoft **boulder clay** cliffs erode roughly **1.5–2 m per year** — one of Europe’s fastest!\nNE waves drive longshore drift **southwards** to **Spurn Head** at the Humber estuary.', { w: 690, size: 27, tab: 'UK CASE STUDY', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('groyne') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'shock' } } })
    .shot(at('zigzag') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('dir') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('west') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pebble') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('hold') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.96, mood: 'happy' } } });

  d.pop(transG, at('trans') + 0.05, end('trans') + 0.2, 775, 385);
  d.pop(dirCard, at('dir') + 0.06, end('dir') + 0.2, 785, 365);
  d.pop(pebStat, at('pebble') + 0.06, end('pebble') + 0.2, 775, 365);
  d.pop(holdCard, at('hold') + 0.06, end('hold') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Transport animations
    const bt = (t * 0.45) % 1;
    tr(boulder, tx0 + 34 + bt * 96, ty0 + 188, 1, bt * 360);
    const ht = (t * 0.8) % 1;
    const hArc = Math.abs(Math.sin(ht * Math.PI * 2));
    attr(hopPeb, 'cx', tx0 + 184 + ht * 112);
    attr(hopPeb, 'cy', ty0 + 200 - hArc * 56);
    silts.forEach((s, i) => {
      attr(s.el, 'cx', s.x + Math.sin(t * 2 + i) * 14);
      attr(s.el, 'cy', s.y + Math.cos(t * 2.4 + i) * 6);
    });

    // Longshore drift plan map visible during groyne, zigzag, west
    const l1 = win(t, at('groyne') - 0.05, end('zigzag') + 0.2, 0.22);
    const l2 = win(t, at('west') - 0.05, end('west') + 0.2, 0.22);
    const lVis = Math.max(l1, l2);
    op(lsdG, lVis);
    if (lVis > 0) {
      tr(lsdG, 775, 385);
      const showGroyne = t < at('zigzag') - 0.05 || t >= at('west') - 0.05;
      const showZig = t >= at('zigzag') - 0.05 && t < at('dir') - 0.05;
      op(groyneLayer, showGroyne ? 1 : 0);
      op(wBadge, t >= at('west') - 0.05 ? P(t, mid('west', 0.22), 0.3, pop) : 0);
      op(zigLayer, showZig ? 1 : 0);
      netArr.set(t >= at('zigzag') ? 1 : P(t, mid('groyne', 0.4), 0.6, easeOut));
      if (showZig) {
        swashArrs.forEach((a, i) => a.set(P(t, mid('zigzag', 0.14 + i * 0.12), 0.4, easeOut)));
        backArrs.forEach((a, i) => a.set(P(t, mid('zigzag', 0.22 + i * 0.12), 0.4, easeOut)));
        const zp = ((t - at('zigzag')) * 0.45) % 4;
        const seg = Math.floor(Math.max(0, zp)), frac = zp - seg;
        const sx = bx + 54 + seg * 86;
        if (frac < 0.5) {
          const k = frac * 2;
          attr(pebDot, 'cx', lerp(sx, sx + 82, k));
          attr(pebDot, 'cy', lerp(by + 188, by + 82, k));
        } else {
          const k = (frac - 0.5) * 2;
          attr(pebDot, 'cx', sx + 84);
          attr(pebDot, 'cy', lerp(by + 84, by + 188, k));
        }
      }
    }
  };
});
