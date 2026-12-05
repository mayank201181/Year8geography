/* Scene 1: What is a coast?
   Custom animated Coastal Zone Cross-Section (backshore, foreshore, nearshore, offshore + moving tides),
   Inputs -> Processes -> Outputs system strip, classification check, why coasts matter stats,
   Singapore reclamation growth calculation (580 -> 735 km², +27%), reclaimed landmarks, and rising seas gauge. */
scene('coasts', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('maya'); d.who('monsoon');

  /* ---------- 1. Custom Coastal Zone Cross-Section ('def', 'zones') ---------- */
  const zoneG = G(d.fg);
  E('rect', { x: -350, y: -240, width: 700, height: 480, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, zoneG);
  T(zoneG, 0, -196, 'THE COASTAL ZONE (CROSS-SECTION)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Sky / sea viewport inside panel: x = -316..316 (w=632), y = -168..184 (h=352)
  E('rect', { x: -316, y: -168, width: 632, height: 352, rx: 12, fill: '#0D334D', stroke: '#38BDF8', 'stroke-width': 2 }, zoneG);

  // 4 highlight bands (Backshore, Foreshore, Nearshore, Offshore)
  const bands = [
    [-316, 168, 'Backshore', 'Above high tide', '#F59E0B'],
    [-148, 124, 'Foreshore', 'Between tides', '#22C55E'],
    [-24, 176, 'Nearshore', 'Waves break', '#38BDF8'],
    [152, 164, 'Offshore', 'Deep water', '#A78BFA'],
  ].map(([bx, bw, title, sub, col]) => {
    const bg = G(zoneG);
    E('rect', { x: bx, y: -168, width: bw, height: 352, fill: col, opacity: 0.14 }, bg);
    E('line', { x1: bx, y1: -168, x2: bx, y2: 184, stroke: col, 'stroke-width': 2, 'stroke-dasharray': '5 4', opacity: 0.7 }, bg);
    E('rect', { x: bx + 8, y: -158, width: bw - 16, height: 58, rx: 10, fill: 'rgba(10,24,38,0.9)', stroke: col, 'stroke-width': 2.5 }, bg);
    T(bg, bx + bw / 2, -130, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(bg, bx + bw / 2, -108, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return bg;
  });

  // Animated tide water polygon (shifts between high tide y=22 and low tide y=58)
  const seaPoly = E('polygon', { points: '-148,32 316,32 316,184 -148,184', fill: '#0284C7', opacity: 0.72 }, zoneG);
  const waveCurl = E('path', { d: 'M32,28 C44,4 68,-2 82,14 C72,10 64,16 66,28', fill: '#7DD3FC', stroke: '#E0F2FE', 'stroke-width': 3 }, zoneG);

  // Land / beach / seabed profile
  E('polygon', { points: '-316,0 -198,0 -148,24 -24,64 152,112 316,134 316,184 -316,184', fill: '#EAB308', stroke: '#713F12', 'stroke-width': 2.5 }, zoneG);
  // Cliff on left
  E('polygon', { points: '-316,-84 -212,-84 -198,0 -316,0', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 3 }, zoneG);
  E('rect', { x: -316, y: -92, width: 104, height: 10, fill: '#22C55E', stroke: '#14532D', 'stroke-width': 2 }, zoneG);
  T(zoneG, -264, -36, 'Cliff', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(zoneG, -105, 118, 'Beach', { size: 22, weight: 800, anchor: 'middle', fill: '#422006' });
  T(zoneG, 236, 94, 'Sea', { size: 22, weight: 800, anchor: 'middle', fill: '#E0F2FE' });

  // High & low tide dashed marks
  E('line', { x1: -148, y1: 24, x2: 312, y2: 24, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 4' }, zoneG);
  T(zoneG, 304, 16, 'High tide mark', { size: 17, weight: 700, anchor: 'end', fill: '#FFE45C', font: FB });
  E('line', { x1: -24, y1: 64, x2: 312, y2: 64, stroke: '#BAE6FD', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, zoneG);
  T(zoneG, 304, 56, 'Low tide mark', { size: 17, weight: 700, anchor: 'end', fill: '#BAE6FD', font: FB });

  const tideNote = T(zoneG, 0, 218, 'Water’s edge shifts twice daily with tides & changes over years', { size: 21, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  /* ---------- 2. Coastal System Flowchart ('sys') ---------- */
  const sysG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, sysG);
  T(sysG, 0, -176, 'THE COAST AS A SYSTEM', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const sysCols = [
    [-224, 'INPUTS', GEO.sky, ['Wave, wind &', 'tidal energy', 'River & cliff', 'sediment', 'Sea walls &', 'reclaimed land']],
    [0, 'PROCESSES', GEO.coral, ['Weathering', 'Erosion', 'Mass movement', 'Transport', '(longshore drift)', 'Deposition']],
    [224, 'OUTPUTS', GEO.emerald, ['Cliffs, caves', '& stacks', 'Beaches &', 'spits', 'Sediment lost', 'offshore']],
  ].map(([cx, head, col, items]) => {
    const cg = G(sysG); tr(cg, cx, 12);
    E('rect', { x: -96, y: -154, width: 192, height: 320, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3.5 }, cg);
    E('rect', { x: -96, y: -154, width: 192, height: 48, rx: 14, fill: col }, cg);
    T(cg, 0, -122, head, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    items.forEach((it, idx) => T(cg, 0, -74 + idx * 38, it, { size: 21, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return cg;
  });
  const sArr1 = arrow(sysG, -126, 12, -98, 12, { color: GEO.gold, width: 5, head: 14 });
  const sArr2 = arrow(sysG, 98, 12, 126, 12, { color: GEO.gold, width: 5, head: 14 });

  /* ---------- 3. Classification Check ('classify') ---------- */
  const clsG = geoSteps(d.fg, 'INPUT, PROCESS, OR OUTPUT?', [
    'River carrying sand to the sea  →  **INPUT**',
    'Waves wearing away a cliff  →  **PROCESS**',
    'A sandy beach built by waves  →  **OUTPUT**',
  ], { w: 690, stroke: GEO.teal });

  /* ---------- 4. Why Coasts Matter ('why') ---------- */
  const whyG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -176, 'WHY COASTS MATTER', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  const whyTiles = [
    [-165, -52, '~40%', 'of people live within\n100 km (Lagos, Mumbai,\nJakarta, Singapore)', GEO.sky],
    [165, -52, '~80%', 'of world trade by\nvolume travels by sea\n(busy container ports)', GEO.gold],
    [-165, 118, 'LEISURE', 'Beaches, reefs & parks\nsuch as East Coast Park', GEO.emerald],
    [165, 118, 'DEFENCE', 'Mangroves, salt marshes\n& reefs protect coasts', GEO.violet],
  ].map(([x, y, big, desc, col]) => {
    const tg = G(whyG); tr(tg, x, y);
    E('rect', { x: -152, y: -74, width: 304, height: 148, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -28, big, { size: 36, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 8, desc, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });
    return tg;
  });

  /* ---------- 5. Singapore Reclamation Growth Calculation ('sgcalc') ---------- */
  const sgG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, sgG);
  T(sgG, 0, -182, 'SINGAPORE LAND RECLAMATION GROWTH', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Bars
  E('rect', { x: -290, y: -116, width: 320, height: 52, rx: 10, fill: '#0284C7' }, sgG);
  T(sgG, -276, -82, '1960s:  ~580 km²', { size: 25, weight: 800, fill: '#FFFFFF' });
  const barNow = E('rect', { x: -290, y: -44, width: 320, height: 52, rx: 10, fill: '#22C55E' }, sgG);
  const barAdd = E('rect', { x: 30, y: -44, width: 120, height: 52, rx: 10, fill: '#F59E0B' }, sgG);
  T(sgG, -276, -10, 'Today:  ~735 km²', { size: 25, weight: 800, fill: '#0A2233' });
  T(sgG, 90, -10, '+155 km²', { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });

  const cStep1 = T(sgG, -290, 56, '1. Increase:  **735 − 580 = 155 km²**', { size: 26, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C' });
  const cStep2 = T(sgG, -290, 102, '2. Divide by ORIGINAL:  **155 ÷ 580 ≈ 0.267**', { size: 26, weight: 700, fill: '#E2E8F0', boldFill: '#7DD3FC' });
  const cStep3 = chip(sgG, '× 100 ≈ 27% — ROUGHLY A QUARTER MORE LAND!', { size: 21, fill: '#0F332B', stroke: GEO.emerald, sw: 3, color: '#FFE45C' });
  tr(cStep3, 0, 168);

  /* ---------- 6. Singapore Reclaimed Landmarks ('sgplaces') ---------- */
  const sgCard = geoCard(d.fg, '**Built on reclaimed land in Singapore:**\n• **Marina Bay** & **East Coast Park**\n• Much of **Changi Airport**\n• **Jurong Island** (joining **7 small islands**)\nAbout **one-fifth** of today’s Singapore was sea in the 1960s!', { w: 690, size: 27, tab: 'SINGAPORE CASE STUDY', tabCol: '#DC2626', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* ---------- 7. Rising Sea Level Warning ('rise') ---------- */
  const riseG = G(d.fg);
  E('rect', { x: -340, y: -215, width: 680, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, riseG);
  T(riseG, 0, -168, 'SINGAPORE & RISING SEA LEVELS', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const gauge = meter(riseG, { w: 48, h: 240, vertical: true, color: '#38BDF8', track: '#1E293B' });
  tr(gauge, -260, -110);
  T(riseG, -236, 158, 'up to ~1 m\nby 2100', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 24 });
  T(riseG, -172, -88, 'Low-lying reclaimed land needs\n**sea walls** & **rock slopes**.', { size: 26, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', lh: 34 });
  E('rect', { x: -172, y: -6, width: 472, height: 74, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2.5 }, riseG);
  T(riseG, 64, 42, 'Est. S$100 billion+ over 100 yrs', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(riseG, -172, 114, 'Future idea: proposed **“Long Island”**\nof reclaimed land off East Coast.', { size: 25, weight: 700, fill: '#BAE6FD', boldFill: '#56D69B', lh: 32 });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('zones') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('sys') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('classify') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy', hand: 0.8 } } })
    .shot(at('why') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('sgcalc') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('sgplaces') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('rise') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'shock', rain: 0.9 } } });

  d.pop(sysG, at('sys') + 0.05, end('sys') + 0.2, 775, 385);
  d.pop(clsG, at('classify') + 0.06, end('classify') + 0.2, 785, 375);
  d.pop(whyG, at('why') + 0.05, end('why') + 0.2, 775, 385);
  d.pop(sgG, at('sgcalc') + 0.05, end('sgcalc') + 0.2, 775, 385);
  d.pop(sgCard, at('sgplaces') + 0.06, end('sgplaces') + 0.2, 775, 365);
  d.pop(riseG, at('rise') + 0.06, end('rise') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Coastal zone cross-section visible during 'def' and 'zones'
    const zVis = win(t, at('def') - 0.05, end('zones') + 0.2, 0.22);
    op(zoneG, zVis);
    if (zVis > 0) {
      tr(zoneG, 775, 385);
      // Gentle shifting tide water line
      const ty = lerp(24, 62, wave(t, 3.6));
      const tx = lerp(-148, -24, (ty - 24) / 38);
      attr(seaPoly, 'points', `${tx.toFixed(1)},${ty.toFixed(1)} 316,${ty.toFixed(1)} 316,184 ${tx.toFixed(1)},184`);
      tr(waveCurl, Math.sin(t * 2.2) * 14, ty - 28);
      op(tideNote, t < at('zones') ? 1 : 0);
      bands.forEach((b, i) => {
        const p = t >= at('zones') ? P(t, mid('zones', 0.05 + i * 0.19), 0.35, pop) : 0;
        op(b, p);
      });
    }
    // System flow animations
    sysCols.forEach((c, i) => op(c, P(t, mid('sys', 0.1 + i * 0.28), 0.35, pop)));
    sArr1.set(P(t, mid('sys', 0.32), 0.35, easeOut));
    sArr2.set(P(t, mid('sys', 0.62), 0.35, easeOut));
    // Classification steps
    clsG.step(P(t, at('classify') + 0.2, 4.2, linear) * 3.5);
    // Why tiles
    whyTiles.forEach((w, i) => op(w, P(t, mid('why', 0.06 + i * 0.22), 0.35, pop)));
    // Singapore growth calculation
    const pAdd = P(t, mid('sgcalc', 0.18), 0.6, easeOut);
    attr(barAdd, 'width', Math.max(1, 120 * pAdd));
    op(cStep1, P(t, mid('sgcalc', 0.12), 0.35, linear));
    op(cStep2, P(t, mid('sgcalc', 0.45), 0.35, linear));
    op(cStep3, P(t, mid('sgcalc', 0.72), 0.35, pop));
    // Sea-level gauge
    gauge.set(P(t, mid('rise', 0.15), 2.2, easeOut) * 0.85);
  };
});
