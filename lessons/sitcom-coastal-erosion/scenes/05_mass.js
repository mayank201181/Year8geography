/* Scene 5: Mass movement & cliff collapse.
   Holbeck Hall Hotel (June 1993, Scarborough) case study, GRAVITY stat, 3-Type Mass Movement Strip
   (Rockfall, Slumping, Sliding), Animated Rotational Slump Cross-Section (rain, friction loss, curved slip plane,
   bare scarp, wave toe erosion), 10-Year Retreat Anomaly Bar Chart (9 m slump spike vs 1.8 m/yr mean),
   and Golden Coastal Chain. */
scene('mass', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('compass'); d.who('monsoon'); d.who('maya');

  /* ---------- 1. Holbeck Hall Hotel (June 1993) ('holbeck') ---------- */
  const holCard = geoCard(d.fg, '**Holbeck Hall Hotel · Scarborough (June 1993):**\nStood atop a **boulder clay** cliff in North Yorkshire.\nAfter heavy rain, a huge **curved slab** slid away — the seaward half collapsed and the rest had to be demolished!', { w: 690, size: 27, tab: 'CASE STUDY · SLUMPING', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* ---------- 2. Gravity Drives Mass Movement ('def') ---------- */
  const gravStat = geoStat(d.fg, 'GRAVITY', 'Downhill movement of rock, soil & clay under gravity', { w: 660, size: 64, tab: 'NOT CAUSED BY WAVES!', tabCol: '#D97706', stroke: GEO.gold });

  /* ---------- 3. Three Types of Mass Movement ('types') ---------- */
  const typG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, typG);
  T(typG, 0, -190, 'THREE TYPES OF MASS MOVEMENT', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });

  const typCards = [
    [-226, 'ROCKFALL', GEO.amber, 'Steep jointed rock\n(chalk, granite)\nDrops freely · fast\n(Jurassic Coast)', g => {
      E('polygon', { points: '-86,-42 10,-42 10,54 -86,54', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2.5 }, g);
      E('rect', { x: 24, y: -14, width: 22, height: 18, rx: 3, fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 2 }, g);
      E('rect', { x: 38, y: 24, width: 26, height: 22, rx: 3, fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 2 }, g);
      arrow(g, 34, -36, 48, 16, { color: '#FBBF24', width: 4, head: 11 });
    }],
    [0, 'SLUMPING', GEO.coral, 'Saturated soft clay\n**Curved** slip plane\nBlock rotates &\ntilts back', g => {
      E('path', { d: 'M-86,-42 L-14,-42 C-8,12 24,38 78,48 L78,54 L-86,54 Z', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2.5 }, g);
      E('path', { d: 'M-14,-42 C-8,12 24,38 78,48', fill: 'none', stroke: '#EF4444', 'stroke-width': 3.5, 'stroke-dasharray': '5 3' }, g);
      E('path', { d: 'M-4,-12 L42,-22 L66,40 L18,30 Z', fill: '#FCA5A5', stroke: '#991B1B', 'stroke-width': 2 }, g);
      arrow(g, 28, -32, 64, 6, { color: '#EF4444', width: 4, head: 11, bend: -14 });
    }],
    [226, 'SLIDING', GEO.sky, 'Layered rock\ndipping seawards\n**Straight** slip plane\nSudden & fast', g => {
      E('polygon', { points: '-86,-42 -20,-42 78,54 -86,54', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2.5 }, g);
      E('line', { x1: -20, y1: -42, x2: 78, y2: 54, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '5 3' }, g);
      E('polygon', { points: '-8,-36 32,-36 68,2 28,2', fill: '#7DD3FC', stroke: '#0369A1', 'stroke-width': 2 }, g);
      arrow(g, 18, -32, 62, 12, { color: '#38BDF8', width: 4, head: 11 });
    }],
  ].map(([cx, title, col, body, draw]) => {
    const cg = G(typG); tr(cg, cx, 10);
    E('rect', { x: -104, y: -162, width: 208, height: 336, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -124, title, { size: 23, weight: 800, anchor: 'middle', fill: col });
    const dg = G(cg); tr(dg, 0, -44);
    E('rect', { x: -90, y: -52, width: 180, height: 112, rx: 8, fill: '#0A253B' }, dg);
    draw(dg);
    T(cg, 0, 56, body, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 26 });
    return cg;
  });

  /* ---------- 4. Animated Rotational Slump Cross-Section ('sat', 'cycle') ---------- */
  const slpG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, slpG);
  const slpTitle = T(slpG, 0, -190, 'WHY DO SATURATED CLAY CLIFFS FAIL?', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Viewport
  E('rect', { x: -316, y: -158, width: 632, height: 318, rx: 12, fill: '#0A253B', stroke: '#334155', 'stroke-width': 2 }, slpG);
  // Animated rain streaks above cliff
  const rainLs = [];
  for (let i = 0; i < 7; i++) {
    rainLs.push(E('line', { x1: -280 + i * 52, y1: -148, x2: -292 + i * 52, y2: -120, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, slpG));
  }
  // Sea on right
  E('polygon', { points: '148,74 316,74 316,160 148,160', fill: '#0284C7', opacity: 0.8 }, slpG);
  // Base clay cliff with curved hollow
  E('path', { d: 'M-316,-48 L-28,-48 C-16,32 46,84 152,106 L316,144 L316,160 L-316,160 Z', fill: '#57534E', stroke: '#334155', 'stroke-width': 3 }, slpG);
  // Original cliff dashed outline
  E('path', { d: 'M-28,-48 L74,-48 L152,106', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2.5, 'stroke-dasharray': '6 4', opacity: 0.7 }, slpG);
  // Curved red slip plane
  E('path', { d: 'M-28,-48 C-16,32 46,84 152,106', fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5, 'stroke-dasharray': '9 5' }, slpG);

  // Moving slumped block (starts at original position during 'sat', slides & tilts back during 'cycle'!)
  const slumpBlk = G(slpG);
  E('path', { d: 'M-28,-48 L74,-48 L152,106 C46,84 -16,32 -28,-48 Z', fill: '#FCA5A5', stroke: '#991B1B', 'stroke-width': 3 }, slumpBlk);

  // Labels on diagram
  const wtArr1 = arrow(slpG, -220, -40, -220, 18, { color: '#38BDF8', width: 5, head: 14 });
  const wtArr2 = arrow(slpG, -120, -40, -120, 18, { color: '#38BDF8', width: 5, head: 14 });
  E('rect', { x: -304, y: 28, width: 266, height: 64, rx: 10, fill: 'rgba(10,28,44,0.86)', stroke: '#FFE45C', 'stroke-width': 1.5 }, slpG);
  T(slpG, -171, 56, 'Rain soaks in:', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(slpG, -171, 80, 'HEAVIER + LESS FRICTION', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const toeArr = arrow(slpG, 286, 94, 174, 94, { color: '#38BDF8', width: 6, head: 16 });
  T(slpG, 232, 62, 'Waves erode toe', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const scarpLbl = chip(slpG, 'Bare SCARP exposed!', { size: 19, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFE45C', padX: 12 });
  tr(scarpLbl, 82, -92);
  T(slpG, -170, 128, 'Red dashes = curved slip plane', { size: 18, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  const slpFoot = T(slpG, 0, 204, 'Gravity beats friction → slump → waves clear toe → repeats!', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* ---------- 5. 10-Year Retreat Anomaly Bar Chart ('mean') ---------- */
  const barG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -182, 'WHAT DOES AN AVERAGE HIDE? (10-YEAR RETREAT)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Axes
  E('line', { x1: -286, y1: 102, x2: 306, y2: 102, stroke: '#94A3B8', 'stroke-width': 3 }, barG);
  E('line', { x1: -286, y1: -124, x2: -286, y2: 102, stroke: '#94A3B8', 'stroke-width': 3 }, barG);
  T(barG, -300, -112, '9m', { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8' });
  T(barG, -300, 106, '0m', { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8' });
  const vals = [1, 1, 0, 2, 9, 1, 0, 1, 2, 1];
  const bars = vals.map((v, i) => {
    const bx = -264 + i * 56;
    const bh = v * 23;
    const isPeak = v === 9;
    const r = E('rect', { x: bx, y: 102 - bh, width: 38, height: Math.max(3, bh), rx: 5, fill: isPeak ? '#EF4444' : '#38BDF8' }, barG);
    T(barG, bx + 19, 128, 'Y' + (i + 1), { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    if (v > 0) T(barG, bx + 19, 102 - bh - 8, String(v), { size: 18, weight: 800, anchor: 'middle', fill: isPeak ? '#FFE45C' : '#E0F2FE' });
    return { r, bh };
  });
  // Mean dashed line at 1.8 m (y = 102 - 1.8*23 = 60.6)
  E('line', { x1: -286, y1: 60.6, x2: 306, y2: 60.6, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, barG);
  const meanTag = chip(barG, 'Mean: 1.8 m/yr', { size: 17, fill: 'rgba(10,28,44,0.92)', stroke: '#FFE45C', sw: 2, color: '#FFE45C', padX: 10 });
  tr(meanTag, 224, 8);
  E('line', { x1: 224, y1: 26, x2: 224, y2: 58, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, barG);
  const anomChip = chip(barG, 'Total 18 m ÷ 10 = 1.8 m/yr · ONE year lost 9 m (HALF!)', { size: 21, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFE45C' });
  tr(anomChip, 0, 178);

  /* ---------- 6. Golden Coastal Chain ('chain') ---------- */
  const chG = geoSteps(d.fg, 'THE GOLDEN COASTAL CHAIN', [
    '**Weathering** weakens cliff top & face in place',
    '**Waves** erode & undercut the cliff toe',
    '**Gravity** brings the cliff down (mass movement)',
  ], { w: 700, stroke: GEO.emerald });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'shock' } } })
    .shot(at('def') - 0.05, { conf: 'mr_lim', cast: { mr_lim: { x: 255, y: 455, s: 1.05, mood: 'happy', clip: 1 } } })
    .shot(at('types') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('sat') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'happy', rain: 1 } } })
    .shot(at('cycle') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('mean') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'smug', hand: 0.7 } } })
    .shot(at('chain') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } });

  d.pop(holCard, at('holbeck') + 0.06, end('holbeck') + 0.2, 775, 365);
  d.pop(gravStat, at('def') + 0.06, end('def') + 0.2, 785, 365);
  d.pop(typG, at('types') + 0.05, end('types') + 0.2, 775, 385);
  d.pop(barG, at('mean') + 0.05, end('mean') + 0.2, 775, 385);
  d.pop(chG, at('chain') + 0.05, end('chain') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    typCards.forEach((c, i) => op(c, P(t, mid('types', 0.08 + i * 0.28), 0.35, pop)));
    // Rotational slump panel ('sat' & 'cycle')
    const sVis = win(t, at('sat') - 0.05, end('cycle') + 0.2, 0.22);
    op(slpG, sVis);
    if (sVis > 0) {
      tr(slpG, 775, 385);
      const inCyc = t >= at('cycle') - 0.05;
      setText(slpTitle, inCyc ? 'SLUMPING: ROTATIONAL SLIP & REPEAT CYCLE' : 'WHY DO SATURATED CLAY CLIFFS FAIL?');
      rainLs.forEach((ln, i) => {
        const dy = ((t * 140 + i * 24) % 80);
        ln.setAttribute('transform', `translate(${(-dy * 0.32).toFixed(1)} ${dy.toFixed(1)})`);
      });
      wtArr1.set(P(t, mid('sat', 0.16), 0.45, easeOut));
      wtArr2.set(P(t, mid('sat', 0.28), 0.45, easeOut));
      toeArr.set(P(t, mid('sat', 0.65), 0.45, easeOut));
      const pSlide = inCyc ? P(t, at('cycle') + 0.2, 1.3, easeOut) : 0;
      // Rotate backwards (-13 deg) and slide down/right along the curved slip plane
      slumpBlk.setAttribute('transform', `translate(${(pSlide * 34).toFixed(1)} ${(pSlide * 38).toFixed(1)}) rotate(${(-pSlide * 13).toFixed(2)} 60 30)`);
      op(scarpLbl, inCyc ? P(t, mid('cycle', 0.32), 0.35, pop) : 0);
      op(slpFoot, inCyc ? 1 : 0.7);
    }
    // 10-year bars animate up
    bars.forEach(({ r, bh }, i) => {
      const p = P(t, mid('mean', 0.06 + i * 0.04), 0.35, easeOut);
      const h = Math.max(3, bh * p);
      attr(r, 'y', 102 - h); attr(r, 'height', h);
    });
    op(anomChip, P(t, mid('mean', 0.6), 0.35, pop));
    chG.step(P(t, mid('chain', 0.12), 3.6, linear) * 3.5);
  };
});
