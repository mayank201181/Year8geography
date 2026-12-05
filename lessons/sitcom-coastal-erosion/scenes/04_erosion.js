/* Scene 4: Coastal erosion processes.
   Holderness vs Land's End rock-type comparison, 3-tier rock resistance bars, HAAS mnemonic,
   Custom 4-Panel Animated Cliff Erosion Icons (Hydraulic action, Abrasion, Attrition, Solution),
   7 erosion rate factors, Animated Cliff Retreat Rate Ruler (52 m -> 22 m = 1 m/yr), and 2046 Estimate caution. */
scene('erosion', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('monsoon'); d.who('compass');

  /* ---------- 1. Holderness vs Land's End ('puzzle') ---------- */
  const puzG = geoCompare(d.fg,
    { title: 'HOLDERNESS (East Yorks)', body: '60 km of soft **boulder clay**\nFaces North Sea\nLoses **~1–2 m a year**\n~29 villages lost since Roman times!', col: GEO.coral },
    { title: 'LAND’S END (Cornwall)', body: 'Hard crystalline **granite**\nFaces full Atlantic Ocean\n**Very slow change**\nBarely shifts in a lifetime!', col: GEO.emerald },
    { w: 700 }
  );

  /* ---------- 2. Rock Resistance Bar Chart ('rock') ---------- */
  const rkG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, rkG);
  T(rkG, 0, -172, 'ROCK TYPE CONTROLS LONG-TERM EROSION RATE', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const rkRows = [
    ['Granite (Land’s End)', 'Very resistant · very slow', 560, '#22C55E'],
    ['Chalk & Limestone (Dorset)', 'Moderate · slow + rockfalls', 360, '#F59E0B'],
    ['Boulder Clay (Holderness)', 'Weak · fast (~1–2 m/yr)', 140, '#EF4444'],
  ].map(([nm, desc, bw, col], i) => {
    const y = -98 + i * 106;
    T(rkG, -304, y, nm, { size: 23, weight: 800, fill: '#FFFFFF' });
    T(rkG, 304, y, desc, { size: 19, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
    E('rect', { x: -304, y: y + 14, width: 608, height: 34, rx: 10, fill: '#1E293B' }, rkG);
    const bar = E('rect', { x: -304, y: y + 14, width: 0, height: 34, rx: 10, fill: col }, rkG);
    return { bar, bw };
  });
  T(rkG, 0, 194, 'All rock erodes — hard rock simply erodes slowly along cracks!', { size: 21, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  /* ---------- 3. HAAS Mnemonic ('haas') ---------- */
  const haasG = geoSteps(d.fg, 'HAAS — HUNGRY ANIMALS ATTACK SANDCASTLES', [
    '**H**ydraulic action — water force + compressed air',
    '**A**brasion (corrasion) — hurled pebbles scrape cliff',
    '**A**ttrition — rocks hit rocks (smaller & rounder)',
    '**S**olution (corrosion) — seawater dissolves minerals',
  ], { w: 700, stroke: GEO.sky });

  /* ---------- 4. Custom 4-Panel Cliff Erosion Icons ('haab', 'atso') ---------- */
  const fourG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, fourG);
  T(fourG, 0, -202, 'THE FOUR COASTAL EROSION PROCESSES', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Panel 1: Hydraulic action (top-left)
  const p1 = G(fourG); tr(p1, -172, -74);
  E('rect', { x: -162, y: -108, width: 324, height: 214, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.sky, 'stroke-width': 3 }, p1);
  T(p1, -148, -76, '1. Hydraulic action', { size: 21, weight: 800, fill: '#38BDF8' });
  // Sea + Cliff + Compressed air crack
  E('rect', { x: -148, y: -16, width: 204, height: 108, fill: '#0284C7', opacity: 0.78 }, p1);
  E('polygon', { points: '54,-62 148,-62 148,92 50,92', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2.5 }, p1);
  E('polygon', { points: '52,18 52,44 114,31', fill: '#0A2233', stroke: '#FFE45C', 'stroke-width': 2 }, p1);
  const haWaveArr = arrow(p1, -126, 31, 42, 31, { color: '#BAE6FD', width: 7, head: 16 });
  const haAir = E('circle', { cx: 82, cy: 31, r: 9, fill: '#FFE45C' }, p1);
  T(p1, 98, 10, 'air', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(p1, -148, -46, 'Water force + compressed air', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });

  // Panel 2: Abrasion (top-right)
  const p2 = G(fourG); tr(p2, 172, -74);
  E('rect', { x: -162, y: -108, width: 324, height: 214, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.amber, 'stroke-width': 3 }, p2);
  T(p2, -148, -76, '2. Abrasion (corrasion)', { size: 21, weight: 800, fill: '#FBBF24' });
  E('rect', { x: -148, y: -16, width: 204, height: 108, fill: '#0284C7', opacity: 0.78 }, p2);
  E('polygon', { points: '54,-62 148,-62 148,92 50,92', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2.5 }, p2);
  const pebbles = [[-60, 14], [-34, 48], [-82, 62]].map(([px, py]) => E('circle', { cx: px, cy: py, r: 8, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 2 }, p2));
  const abArr = arrow(p2, -46, 30, 44, 30, { color: '#FFE45C', width: 6, head: 15 });
  E('path', { d: 'M54,14 l12,6 M54,32 l12,-4 M54,50 l12,6', stroke: '#EF4444', 'stroke-width': 3 }, p2);
  T(p2, -148, -46, 'Sand & pebbles hurled at cliff', { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  const enBadge = chip(p2, '2× wave height ≈ 4× energy!', { size: 16, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFE45C', padX: 10 });
  tr(enBadge, -44, 70);

  // Panel 3: Attrition (bottom-left)
  const p3 = G(fourG); tr(p3, -172, 126);
  E('rect', { x: -162, y: -102, width: 324, height: 204, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.emerald, 'stroke-width': 3 }, p3);
  T(p3, -148, -70, '3. Attrition (wears LOAD)', { size: 21, weight: 800, fill: '#56D69B' });
  E('rect', { x: -148, y: -22, width: 296, height: 106, rx: 8, fill: '#0284C7', opacity: 0.72 }, p3);
  // Two angular rocks colliding -> round pebbles
  const rkL = E('polygon', { points: '-122,12 -94,2 -82,24 -98,46 -124,36', fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 2.5 }, p3);
  const rkR = E('polygon', { points: '-54,8 -28,16 -32,42 -58,44 -66,22', fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 2.5 }, p3);
  const atArr = arrow(p3, -16, 26, 36, 26, { color: '#FFE45C', width: 5, head: 14 });
  E('circle', { cx: 74, cy: 18, r: 13, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 2 }, p3);
  E('circle', { cx: 108, cy: 36, r: 10, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 2 }, p3);
  E('circle', { cx: 78, cy: 52, r: 9, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 2 }, p3);
  T(p3, -148, -42, 'aTTrition = Two rocks Touching', { size: 17, weight: 700, fill: '#FFE45C', font: FB });

  // Panel 4: Solution (bottom-right)
  const p4 = G(fourG); tr(p4, 172, 126);
  E('rect', { x: -162, y: -102, width: 324, height: 204, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.violet, 'stroke-width': 3 }, p4);
  T(p4, -148, -70, '4. Solution (corrosion)', { size: 21, weight: 800, fill: '#C4B5FD' });
  E('rect', { x: -148, y: -22, width: 204, height: 106, fill: '#0284C7', opacity: 0.78 }, p4);
  E('polygon', { points: '54,-22 148,-22 148,84 50,84', fill: '#F8FAFC', stroke: '#64748B', 'stroke-width': 2.5 }, p4);
  T(p4, 100, 38, 'Chalk', { size: 19, weight: 800, anchor: 'middle', fill: '#334155' });
  const ions = [];
  for (let k = 0; k < 6; k++) ions.push(E('circle', { cx: 36 - k * 22, cy: 6 + (k % 3) * 26, r: 4.5, fill: '#FFE45C' }, p4));
  const soArr = arrow(p4, 34, 32, -88, 32, { color: '#C4B5FD', width: 5, head: 14 });
  T(p4, -148, -42, 'Seawater dissolves chalk & limestone', { size: 16, weight: 700, fill: '#E2E8F0', font: FB });

  /* ---------- 5. Seven Erosion Rate Factors ('factors') ---------- */
  const facCard = geoCard(d.fg, '**Seven things that speed up erosion:**\n**1.** Weak rock (clay)   **2.** Joints, cracks & faults\n**3.** High wave energy   **4.** Long fetch & exposure\n**5.** Narrow or missing beach   **6.** Storms & heavy rain\n**7.** Sea walls up-coast starving beaches down-coast!', { w: 700, size: 26, tab: 'RATE OF EROSION', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 6. Cliff Retreat Rate Calculator ('rate', 'pred') ---------- */
  const retG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, retG);
  T(retG, 0, -182, 'CALCULATING CLIFF RETREAT RATE', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Mini house + cliff ruler diagram
  E('rect', { x: -300, y: -144, width: 600, height: 140, rx: 14, fill: '#0A253B', stroke: '#38BDF8', 'stroke-width': 2 }, retG);
  // House at left
  E('rect', { x: -270, y: -96, width: 52, height: 42, fill: '#FDE68A', stroke: '#78350F', 'stroke-width': 2.5 }, retG);
  E('polygon', { points: '-278,-96 -244,-124 -210,-96', fill: '#EF4444', stroke: '#7F1D1D', 'stroke-width': 2.5 }, retG);
  // Cliff top & retreating edge
  E('rect', { x: -300, y: -54, width: 410, height: 50, fill: '#94A3B8' }, retG);
  const lostChunk = E('rect', { x: -64, y: -54, width: 174, height: 50, fill: 'rgba(239,68,68,0.45)', stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '5 3' }, retG);
  E('rect', { x: 110, y: -30, width: 190, height: 26, fill: '#0284C7' }, retG);
  // Distance labels
  E('line', { x1: -214, y1: -110, x2: 110, y2: -110, stroke: '#7DD3FC', 'stroke-width': 3 }, retG);
  T(retG, -52, -118, '1994: 52 m from edge', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -214, y1: -70, x2: -64, y2: -70, stroke: '#56D69B', 'stroke-width': 3.5 }, retG);
  T(retG, -138, -76, '2024: 22 m', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(retG, 24, -24, 'Lost: 30 m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Formula & Steps
  const fLine1 = T(retG, -300, 44, '**Rate = distance lost ÷ time taken**', { size: 26, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  const fLine2 = T(retG, -300, 88, 'Distance: 52 − 22 = **30 m**   ·   Time: 2024 − 1994 = **30 yrs**', { size: 22, weight: 700, fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });
  const fLine3 = chip(retG, '30 m ÷ 30 years  =  1 m per year  (write units!)', { size: 23, fill: '#0F332B', stroke: GEO.emerald, sw: 3, color: '#FFE45C' });
  tr(fLine3, 0, 144);

  // Prediction overlay (for 'pred')
  const predTxt = T(retG, 0, 198, '22 m ÷ 1 m/yr = 22 yrs → ~2046 (storms & rising seas vary!)', { size: 20, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const estStamp = geoStamp(retG, 'ESTIMATE ONLY!', '#EF4444');
  tr(estStamp, 186, -88, 0.62);

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('rock') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('haas') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy', hand: 0.8 } } })
    .shot(at('haab') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'happy', rain: 0.9 } } })
    .shot(at('atso') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('factors') - 0.05, { set: 'room', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('rate') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('pred') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } });

  d.pop(puzG, at('puzzle') + 0.05, end('puzzle') + 0.2, 775, 370);
  d.pop(rkG, at('rock') + 0.05, end('rock') + 0.2, 775, 385);
  d.pop(haasG, at('haas') + 0.05, end('haas') + 0.2, 785, 385);
  d.pop(facCard, at('factors') + 0.06, end('factors') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    // Rock bars animate
    rkRows.forEach(({ bar, bw }, i) => attr(bar, 'width', bw * P(t, mid('rock', 0.1 + i * 0.22), 0.55, easeOut)));
    // HAAS steps
    haasG.step(P(t, mid('haas', 0.15), 3.6, linear) * 4.5);
    // 4-panel custom cliff erosion icons ('haab' & 'atso')
    const fVis = win(t, at('haab') - 0.05, end('atso') + 0.2, 0.22);
    op(fourG, fVis);
    if (fVis > 0) {
      tr(fourG, 775, 385);
      const inBot = t >= at('atso') - 0.05;
      op(p1, inBot ? 0.42 : 1);
      op(p2, inBot ? 0.42 : P(t, mid('haab', 0.42), 0.35, pop));
      op(p3, inBot ? 1 : 0.25);
      op(p4, inBot ? P(t, mid('atso', 0.52), 0.35, pop) : 0.25);
      haWaveArr.set(P(t, mid('haab', 0.12), 0.5, easeOut));
      attr(haAir, 'r', 7 + 5 * wave(t, 0.8));
      abArr.set(P(t, mid('haab', 0.52), 0.5, easeOut));
      op(enBadge, P(t, mid('haab', 0.56), 0.3, pop));
      pebbles.forEach((pb, i) => {
        const dx = ((t * 95 + i * 24) % 72);
        pb.setAttribute('transform', `translate(${dx.toFixed(1)} 0)`);
      });
      const knock = Math.sin(t * 7) * 6;
      rkL.setAttribute('transform', `translate(${knock.toFixed(1)} 0)`);
      rkR.setAttribute('transform', `translate(${(-knock).toFixed(1)} 0)`);
      atArr.set(P(t, mid('atso', 0.2), 0.5, easeOut));
      soArr.set(P(t, mid('atso', 0.62), 0.5, easeOut));
      ions.forEach((io, i) => {
        const dx = -((t * 48 + i * 18) % 90);
        io.setAttribute('transform', `translate(${dx.toFixed(1)} 0)`);
      });
    }
    // Cliff retreat calculator ('rate' & 'pred')
    const rVis = win(t, at('rate') - 0.05, end('pred') + 0.25, 0.22);
    op(retG, rVis);
    if (rVis > 0) {
      tr(retG, 775, 385);
      op(fLine1, P(t, mid('rate', 0.08), 0.3, linear));
      op(fLine2, P(t, mid('rate', 0.42), 0.3, linear));
      op(fLine3, P(t, mid('rate', 0.72), 0.35, pop));
      op(lostChunk, 0.55 + 0.45 * wave(t, 1.4));
      op(predTxt, t >= at('pred') - 0.05 ? P(t, mid('pred', 0.12), 0.35, linear) : 0);
      estStamp.set(t >= at('pred') ? P(t, mid('pred', 0.35), 0.45, linear) : 0);
    }
  };
});
