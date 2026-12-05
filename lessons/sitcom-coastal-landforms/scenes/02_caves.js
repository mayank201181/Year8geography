/* Scene 2: Cliffs, wave-cut platforms, caves, arches, stacks & stumps.
   Custom animated Retreating Cliff Cross-Section (wave-cut notch, overhang, retreat arrow, wave-cut platform),
   Weathering vs Erosion comparison (freeze-thaw +9%), 200 m / 0.4 m/yr = 500 yr calculation,
   5-stage Crack -> Cave -> Arch (Durdle Door) -> Stack (Old Harry) -> Stump (Old Harry's Wife, 1896) diagram,
   and Can Cats Always Stay Seated mnemonic. */
scene('caves', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('monsoon'); d.who('atlas'); d.who('compass');

  /* ---------- 1. Retreating Cliff Cross-Section (notch, plat) ---------- */
  const cliffG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, cliffG);
  T(cliffG, 0, -190, 'CLIFF RETREAT & WAVE-CUT PLATFORM', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Canvas box: -325..325 (650), -162..192 (354)
  const cx0 = -325, cy0 = -162, cw = 650, ch = 354;
  E('rect', { x: cx0, y: cy0, width: cw, height: ch, rx: 12, fill: '#0C2C44', stroke: '#334155', 'stroke-width': 2.5 }, cliffG);
  // Sea fill right side
  E('rect', { x: cx0 + 210, y: cy0 + 185, width: cw - 210, height: ch - 185, fill: '#0EA5E9', opacity: 0.72 }, cliffG);
  // Cliff + wave-cut platform rock
  E('path', { d: `M${cx0},${cy0 + 48} L${cx0 + 260},${cy0 + 48} L${cx0 + 260},${cy0 + 148} L${cx0 + 218},${cy0 + 188} L${cx0 + 262},${cy0 + 225} L${cx0 + 278},${cy0 + 246} L${cx0 + cw},${cy0 + 286} L${cx0 + cw},${cy0 + ch} L${cx0},${cy0 + ch} Z`, fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 3 }, cliffG);
  // Grass cap on cliff top
  E('path', { d: `M${cx0},${cy0 + 48} L${cx0 + 260},${cy0 + 48} L${cx0 + 260},${cy0 + 60} L${cx0},${cy0 + 60} Z`, fill: '#22C55E' }, cliffG);
  // High tide & low tide dashed lines
  E('line', { x1: cx0 + 215, y1: cy0 + 185, x2: cx0 + cw, y2: cy0 + 185, stroke: '#E0F2FE', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, cliffG);
  E('line', { x1: cx0 + 275, y1: cy0 + 246, x2: cx0 + cw, y2: cy0 + 246, stroke: '#BAE6FD', 'stroke-width': 2, 'stroke-dasharray': '4 5' }, cliffG);
  T(cliffG, cx0 + cw - 12, cy0 + 178, 'High tide', { size: 17, weight: 700, anchor: 'end', fill: '#E0F2FE', font: FB });
  T(cliffG, cx0 + cw - 12, cy0 + 239, 'Low tide', { size: 17, weight: 700, anchor: 'end', fill: '#BAE6FD', font: FB });
  // Labels on cliff
  const notchBadge = chip(cliffG, 'Wave-cut notch', { size: 19, fill: '#DC2626', color: '#FFFFFF', padX: 12 }); tr(notchBadge, cx0 + 115, cy0 + 190);
  const overBadge = chip(cliffG, 'Overhang', { size: 19, fill: '#D97706', color: '#FFFFFF', padX: 12 }); tr(overBadge, cx0 + 148, cy0 + 112);
  // Animated waves hitting the notch
  const hitWave = arrow(cliffG, cx0 + 425, cy0 + 188, cx0 + 246, cy0 + 188, { color: '#7DD3FC', width: 6, head: 16 });
  // Retreat overlay (old cliff line + collapse rubble + platform label — visible during 'plat')
  const platG = G(cliffG);
  E('polyline', { points: `${cx0 + 260},${cy0 + 48} ${cx0 + 408},${cy0 + 48} ${cx0 + 408},${cy0 + 266}`, fill: 'none', stroke: '#FDE047', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, platG);
  T(platG, cx0 + 420, cy0 + 70, 'Old cliff line', { size: 19, weight: 800, fill: '#FDE047' });
  const retArr = arrow(platG, cx0 + 400, cy0 + 112, cx0 + 274, cy0 + 112, { color: '#EF4444', width: 5.5, head: 15 });
  T(platG, cx0 + 414, cy0 + 119, 'Cliff retreats inland', { size: 19, weight: 800, fill: '#FCA5A5' });
  const rubble = [[cx0 + 300, cy0 + 256, 10], [cx0 + 324, cy0 + 262, 8], [cx0 + 345, cy0 + 266, 7]].map(([rx, ry, rr]) =>
    E('circle', { cx: rx, cy: ry, r: rr, fill: '#94A3B8', stroke: '#1E293B', 'stroke-width': 2 }, platG)
  );
  const platLbl = chip(platG, 'Wave-cut platform (exposed at low tide)', { size: 20, fill: '#0F766E', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2, padX: 14 });
  tr(platLbl, cx0 + 455, cy0 + 318);

  /* ---------- 2. Weathering vs Erosion Comparison ('weath') ---------- */
  const weathCmp = geoCompare(d.fg,
    { title: 'WEATHERING (In Place)', body: 'Breaks rock down **in place** without moving it away.\n\n**Freeze–thaw:** water freezes in cracks, expands by **9%**, prises rock apart!', col: GEO.amber },
    { title: 'EROSION (Removes)', body: 'Wears rock away **AND removes** it using a moving force such as **waves**.\n\nCliff collapse needs **BOTH**!', col: GEO.sky },
    { w: 700 }
  );

  /* ---------- 3. Wave-cut Platform Age Calculation ('age') ---------- */
  const ageStat = geoStat(d.fg, '200 ÷ 0.4 = 500 yrs', 'Platform width (200 m) ÷ retreat rate (0.4 m/yr) · rough estimate', { w: 660, size: 50, tab: 'PLATFORM AGE MATHS', tabCol: '#0F766E', stroke: GEO.emerald });

  /* ---------- 4. 5-Stage Headland Sequence: Crack -> Cave -> Arch -> Stack -> Stump (seq1, seq2, stump) ---------- */
  const seqG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, seqG);
  T(seqG, 0, -200, 'HEADLAND SEQUENCE: CRACK → STUMP', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const sx0 = -330, sy0 = -170, sw = 660, sh = 326;
  E('rect', { x: sx0, y: sy0, width: sw, height: sh, rx: 12, fill: '#0C2C44', stroke: '#334155', 'stroke-width': 2.5 }, seqG);
  // Sea band at bottom of canvas
  E('rect', { x: sx0, y: sy0 + 230, width: sw, height: sh - 230, fill: '#0284C7', opacity: 0.78 }, seqG);
  // Stage 1 & 2 headland block (left)
  const st12 = G(seqG);
  E('path', { d: `M${sx0},${sy0 + sh} L${sx0},${sy0 + 78} L${sx0 + 195},${sy0 + 78} L${sx0 + 195},${sy0 + sh} Z`, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 3 }, st12);
  E('rect', { x: sx0, y: sy0 + 78, width: 195, height: 12, fill: '#22C55E' }, st12);
  // 1 Crack
  const crackPath = E('polyline', { points: `${sx0 + 58},${sy0 + 82} ${sx0 + 66},${sy0 + 124} ${sx0 + 56},${sy0 + 168} ${sx0 + 66},${sy0 + 214} ${sx0 + 58},${sy0 + 252}`, fill: 'none', stroke: '#0F172A', 'stroke-width': 4 }, st12);
  T(st12, sx0 + 62, sy0 + 52, '1 Crack', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // 2 Cave
  const caveG = G(st12);
  E('path', { d: `M${sx0 + 122},${sy0 + sh} L${sx0 + 122},${sy0 + 225} Q${sx0 + 150},${sy0 + 170} ${sx0 + 178},${sy0 + 225} L${sx0 + 178},${sy0 + sh} Z`, fill: '#334155', stroke: '#0F172A', 'stroke-width': 2.5 }, caveG);
  T(caveG, sx0 + 150, sy0 + 52, '2 Cave', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // 3 Arch (Durdle Door)
  const archObj = G(seqG);
  E('path', { d: `M${sx0 + 228},${sy0 + sh} L${sx0 + 228},${sy0 + 96} L${sx0 + 382},${sy0 + 96} L${sx0 + 382},${sy0 + sh} L${sx0 + 344},${sy0 + sh} L${sx0 + 344},${sy0 + 218} Q${sx0 + 305},${sy0 + 152} ${sx0 + 266},${sy0 + 218} L${sx0 + 266},${sy0 + sh} Z`, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 3 }, archObj);
  E('rect', { x: sx0 + 228, y: sy0 + 96, width: 154, height: 10, fill: '#22C55E' }, archObj);
  T(archObj, sx0 + 305, sy0 + 52, '3 Arch', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const durdChip = chip(archObj, 'Durdle Door', { size: 16, fill: '#0284C7', color: '#FFFFFF', padX: 8 }); tr(durdChip, sx0 + 305, sy0 + 126);

  // 4 Stack (Old Harry) + weathering arrows
  const stackObj = G(seqG);
  E('path', { d: `M${sx0 + 422},${sy0 + sh} L${sx0 + 426},${sy0 + 114} L${sx0 + 454},${sy0 + 104} L${sx0 + 482},${sy0 + 112} L${sx0 + 488},${sy0 + sh} Z`, fill: '#F8FAFC', stroke: '#1E293B', 'stroke-width': 3 }, stackObj);
  T(stackObj, sx0 + 456, sy0 + 52, '4 Stack', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const harryChip = chip(stackObj, 'Old Harry', { size: 16, fill: '#0F766E', color: '#FFFFFF', padX: 8 }); tr(harryChip, sx0 + 456, sy0 + 82);
  // Weathering roof callout
  const roofCall = chip(stackObj, 'Weathering weakens roof ↓', { size: 17, fill: '#D97706', color: '#FFFFFF', padX: 10 }); tr(roofCall, sx0 + 305, sy0 + 24);

  // 5 Stump (Old Harry's Wife, 1896)
  const stumpObj = G(seqG);
  E('path', { d: `M${sx0 + 542},${sy0 + sh} L${sx0 + 548},${sy0 + 244} L${sx0 + 602},${sy0 + 240} L${sx0 + 608},${sy0 + sh} Z`, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 3 }, stumpObj);
  E('line', { x1: sx0 + 575, y1: sy0 + 70, x2: sx0 + 575, y2: sy0 + 230, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, stumpObj);
  T(stumpObj, sx0 + 575, sy0 + 52, '5 Stump', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const wifeChip = chip(stumpObj, 'Old Harry’s Wife (1896)', { size: 14.5, fill: '#DC2626', color: '#FFFFFF', padX: 7 }); tr(wifeChip, sx0 + 556, sy0 + 186);

  // Tide lines across seqG
  E('line', { x1: sx0, y1: sy0 + 230, x2: sx0 + sw, y2: sy0 + 230, stroke: '#E0F2FE', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, seqG);
  T(seqG, sx0 + sw - 10, sy0 + 223, 'High tide', { size: 14.5, weight: 700, anchor: 'end', fill: '#E0F2FE', font: FB });

  // Bottom ribbon inside seqG
  const seqFoot = T(seqG, 0, 200, 'Also: The Needles (Isle of Wight)  ·  Twelve Apostles (Australia)', { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 5. Mnemonic Banner ('mnem') ---------- */
  const mnemCard = geoCard(d.fg, '**CAN CATS ALWAYS STAY SEATED?**\n**C**rack → **C**ave → **A**rch → **S**tack → **S**tump\n\nExam rule: ALWAYS name the **process** (hydraulic action, abrasion, weathering) at every stage!', { w: 690, size: 28, tab: 'MEMORY HOOK', tabCol: '#D97706', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('weath') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy', hand: 0.7 } } })
    .shot(at('plat') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0.5 } } })
    .shot(at('age') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('seq1') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('seq2') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('stump') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('mnem') - 0.05, { set: 'room', cast: { compass: { x: 215, y: 485, s: 0.96, mood: 'smug' } } });

  d.pop(weathCmp, at('weath') + 0.06, end('weath') + 0.2, 785, 375);
  d.pop(ageStat, at('age') + 0.06, end('age') + 0.2, 775, 365);
  d.pop(mnemCard, at('mnem') + 0.06, end('mnem') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Cliff cross-section visible during notch and plat
    const c1 = win(t, at('notch') - 0.05, end('notch') + 0.2, 0.22);
    const c2 = win(t, at('plat') - 0.05, end('plat') + 0.2, 0.22);
    const cVis = Math.max(c1, c2);
    op(cliffG, cVis);
    if (cVis > 0) {
      tr(cliffG, 775, 385);
      hitWave.set(0.35 + 0.65 * wave(t, 1.3));
      op(notchBadge, P(t, mid('notch', 0.35), 0.35, pop));
      op(overBadge, P(t, mid('notch', 0.65), 0.35, pop));
      op(platG, c2 > 0 ? P(t, at('plat') + 0.08, 0.35, linear) : 0);
      retArr.set(c2 > 0 ? P(t, mid('plat', 0.28), 0.6, easeOut) : 0);
      rubble.forEach((rb, i) => tr(rb, 0, c2 > 0 ? (1 - P(t, mid('plat', 0.12 + i * 0.08), 0.45, easeOut)) * -60 : 0));
    }
    // 5-stage headland sequence visible during seq1..stump
    const qVis = win(t, at('seq1') - 0.05, end('stump') + 0.2, 0.22);
    op(seqG, qVis);
    if (qVis > 0) {
      tr(seqG, 775, 385);
      op(st12, P(t, at('seq1') + 0.05, 0.3, linear));
      op(caveG, P(t, mid('seq1', 0.25), 0.35, pop));
      op(archObj, P(t, mid('seq1', 0.55), 0.35, pop));
      op(stackObj, P(t, at('seq2') + 0.1, 0.4, pop));
      op(roofCall, t >= at('seq2') && t < at('stump') ? P(t, mid('seq2', 0.22), 0.3, pop) : 0);
      op(stumpObj, P(t, at('stump') + 0.1, 0.4, pop));
      op(seqFoot, P(t, mid('stump', 0.55), 0.35, linear));
    }
  };
});
