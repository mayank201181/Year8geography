/* Scene 4: Depositional landforms — beaches, spits, bars & tombolos.
   Deposition energy triggers, animated Constructive vs Destructive waves comparison, sandy vs shingle beaches,
   custom animated Spit Formation plan map (Spurn Head: 5 steps + hooked end + salt marsh + river current),
   spit growth maths (600 m / 120 yrs = 5 m/yr), and custom Bar (Slapton Sands) vs Tombolo (Chesil Beach) SVG. */
scene('deposition', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('monsoon'); d.who('maya'); d.who('atlas'); d.who('compass');

  /* ---------- 1. Why Deposition Happens ('energy') ---------- */
  const energyCard = geoCard(d.fg, '**WHY DEPOSITION HAPPENS: WAVES LOSE ENERGY!**\n• **Sheltered bays** where wave energy spreads out\n• **Calmer / deeper water** at a coast bend or river mouth\n• Gentle **constructive waves** or a **large sediment supply**', { w: 690, size: 27, tab: 'DEPOSITION TRIGGER', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 2. Constructive vs Destructive Waves SVG ('waves') ---------- */
  const waveG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, waveG);
  T(waveG, 0, -190, 'CONSTRUCTIVE vs DESTRUCTIVE WAVES', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left box: Constructive
  E('rect', { x: -330, y: -158, width: 314, height: 366, rx: 16, fill: '#0F2B3C', stroke: GEO.emerald, 'stroke-width': 3.5 }, waveG);
  T(waveG, -173, -120, 'CONSTRUCTIVE', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -310, y: -98, width: 274, height: 118, rx: 10, fill: '#071E30' }, waveG);
  const conWave = E('path', { d: 'M-304,-30 Q-268,-52 -232,-30 Q-196,-8 -160,-30 Q-124,-52 -88,-30 Q-62,-16 -42,-30', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, waveG);
  T(waveG, -173, 52, 'Low height · **6–8 / min**', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(waveG, -173, 94, '**Strong swash**', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC', boldFill: '#86EFAC' });
  T(waveG, -173, 124, 'Weak backwash', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cBadge = chip(waveG, 'BUILDS BEACHES', { size: 20, fill: '#15803D', color: '#FFFFFF', padX: 14 }); tr(cBadge, -173, 174);

  // Right box: Destructive
  E('rect', { x: 16, y: -158, width: 314, height: 366, rx: 16, fill: '#0F2B3C', stroke: GEO.coral, 'stroke-width': 3.5 }, waveG);
  T(waveG, 173, -120, 'DESTRUCTIVE', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 36, y: -98, width: 274, height: 118, rx: 10, fill: '#071E30' }, waveG);
  const desWave = E('path', { d: 'M42,-28 Q64,-86 86,-28 Q108,10 130,-28 Q152,-86 174,-28 Q196,10 218,-28 Q240,-86 262,-28 Q284,10 304,-28', fill: 'none', stroke: '#F87171', 'stroke-width': 5, 'stroke-linecap': 'round' }, waveG);
  T(waveG, 173, 52, 'High & steep · **10–14 / min**', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(waveG, 173, 94, '**Strong backwash**', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FCA5A5' });
  T(waveG, 173, 124, 'Weak swash', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const dBadge = chip(waveG, 'ERODES BEACHES', { size: 20, fill: '#DC2626', color: '#FFFFFF', padX: 14 }); tr(dBadge, 173, 174);

  /* ---------- 3. Sandy vs Shingle Beaches ('beach') ---------- */
  const beachCmp = geoCompare(d.fg,
    { title: 'SANDY BEACHES', body: 'Fine sand between low tide & storm reach.\n\n**Gently sloping** — water runs back over packed sand.', col: GEO.amber },
    { title: 'SHINGLE BEACHES', body: 'Pebbles & coarse shingle.\n\n**Steeper slope** — water soaks fast into pebbles, making backwash weak!', col: GEO.sky },
    { w: 700 }
  );

  /* ---------- 4. Spit Formation Plan Map: Spurn Head (spit1, spit2) ---------- */
  const spitG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, spitG);
  T(spitG, 0, -200, 'HOW A SPIT FORMS (e.g. SPURN HEAD, ~5 km)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Map canvas on left: -332..24 (356 wide), -172..196 (368 tall)
  const sx = -332, sy = -172, sw = 356, sh = 368;
  E('rect', { x: sx, y: sy, width: sw, height: sh, rx: 12, fill: '#38BDF8', stroke: '#1E293B', 'stroke-width': 2.5 }, spitG);
  // Mainland top-left & opposite shore bottom-left
  E('path', { d: `M${sx},${sy} L${sx + 184},${sy} L${sx + 188},${sy + 95} L${sx + 180},${sy + 178} L${sx},${sy + 178} Z`, fill: '#86EFAC', stroke: '#166534', 'stroke-width': 2.5 }, spitG);
  T(spitG, sx + 74, sy + 88, 'LAND', { size: 22, weight: 800, anchor: 'middle', fill: '#14532D' });
  E('path', { d: `M${sx},${sy + 318} L${sx + 165},${sy + 318} Q${sx + 215},${sy + 325} ${sx + 245},${sy + sh} L${sx},${sy + sh} Z`, fill: '#86EFAC', stroke: '#166534', 'stroke-width': 2.5 }, spitG);
  T(spitG, sx + 76, sy + 350, 'Opposite shore', { size: 17, weight: 700, anchor: 'middle', fill: '#14532D', font: FB });

  // Longshore drift arrows running south down the coast
  const driftArrs = [18, 86, 154].map(dy => arrow(spitG, sx + 218, sy + dy, sx + 218, sy + dy + 50, { color: '#0F172A', width: 4.5, head: 13 }));
  T(spitG, sx + 234, sy + 44, 'Longshore', { size: 17, weight: 800, fill: '#0F172A' });
  T(spitG, sx + 234, sy + 64, 'drift ↓', { size: 17, weight: 800, fill: '#0F172A' });

  // Main spit ridge (step 3)
  const spitMain = E('path', { d: `M${sx + 168},${sy + 178} L${sx + 186},${sy + 178} L${sx + 194},${sy + 274} L${sx + 172},${sy + 274} Z`, fill: '#FDE68A', stroke: '#78350F', 'stroke-width': 2.5 }, spitG);
  // Recurved hook tip (step 4, in spit2)
  const spitHook = E('path', { d: `M${sx + 172},${sy + 266} L${sx + 194},${sy + 266} Q${sx + 194},${sy + 302} ${sx + 144},${sy + 300} L${sx + 132},${sy + 288} Q${sx + 162},${sy + 286} ${sx + 172},${sy + 266} Z`, fill: '#FDE68A', stroke: '#78350F', 'stroke-width': 2.5 }, spitG);
  // Salt marsh sheltered behind spit (step 5, in spit2)
  const marshG = G(spitG);
  E('path', { d: `M${sx + 98},${sy + 182} L${sx + 166},${sy + 182} L${sx + 170},${sy + 266} Q${sx + 144},${sy + 280} ${sx + 112},${sy + 264} Q${sx + 88},${sy + 226} ${sx + 98},${sy + 182} Z`, fill: '#4ADE80', stroke: '#166534', 'stroke-width': 2 }, marshG);
  T(marshG, sx + 132, sy + 232, 'Salt\nmarsh', { size: 16, weight: 800, anchor: 'middle', fill: '#14532D', lh: 19 });
  // River current arrow (in spit2)
  const rivArr = arrow(spitG, sx + 14, sy + 286, sx + 96, sy + 286, { color: '#1E40AF', width: 5, head: 13 });
  const rivLbl = T(spitG, sx + 14, sy + 268, 'River current', { size: 15, weight: 800, fill: '#1E3A8A' });

  // Numbered steps on right inside spitG (x = 42..338)
  const spitSteps = [
    ['1', 'Longshore drift moves sand', '#38BDF8'],
    ['2', 'Coast turns at river mouth', '#38BDF8'],
    ['3', 'Waves lose energy → **spit**', '#FFE45C'],
    ['4', 'Shifting winds → **hooked end**', '#F59E0B'],
    ['5', 'Sheltered mud → **salt marsh**', '#56D69B'],
  ].map(([num, txt, col], i) => {
    const r = G(spitG); tr(r, 188, -128 + i * 64);
    E('rect', { x: -150, y: -24, width: 300, height: 50, rx: 12, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2 }, r);
    E('circle', { cx: -126, cy: 1, r: 15, fill: col }, r);
    T(r, -126, 7, num, { size: 19, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -104, 6, txt, { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });
  const decNote = T(spitG, 188, 188, 'Dec 2013 surge breached neck!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* ---------- 5. Spit Growth Calculation ('grow') ---------- */
  const growStat = geoStat(d.fg, '600 m ÷ 120 yrs = 5 m/yr', '1.2 km (1900) → 1.8 km (2020) = 0.6 km = 600 m growth', { w: 680, size: 44, tab: 'SPIT GROWTH MATHS', tabCol: '#0F766E', stroke: GEO.emerald });

  /* ---------- 6. Bar vs Tombolo Dual Landform SVG (bar, tomb) ---------- */
  const btG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, btG);
  T(btG, 0, -190, 'BAR vs TOMBOLO', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left: BAR (Slapton Sands)
  const barBox = G(btG);
  E('rect', { x: -332, y: -158, width: 316, height: 368, rx: 16, fill: '#0F2B3C', stroke: GEO.sky, 'stroke-width': 3.5 }, barBox);
  T(barBox, -174, -122, 'BAR (Joins 2 Headlands)', { size: 21, weight: 800, anchor: 'middle', fill: GEO.sky });
  E('rect', { x: -312, y: -102, width: 276, height: 170, rx: 10, fill: '#0EA5E9' }, barBox);
  // Mainland with bay + lagoon trapped behind bar
  E('path', { d: 'M-312,-102 L-36,-102 L-36,24 L-84,24 Q-174,-44 -264,24 L-312,24 Z', fill: '#86EFAC', stroke: '#166534', 'stroke-width': 2 }, barBox);
  // Lagoon water inside bay
  E('path', { d: 'M-262,14 Q-174,-44 -86,14 Z', fill: '#2DD4BF', stroke: '#0F766E', 'stroke-width': 2 }, barBox);
  // Sand bar across mouth
  E('rect', { x: -268, y: 8, width: 188, height: 18, rx: 6, fill: '#FDE68A', stroke: '#78350F', 'stroke-width': 2 }, barBox);
  T(barBox, -174, -4, 'Lagoon', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(barBox, -174, 46, 'Sand / shingle BAR', { size: 17, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(barBox, -174, 102, 'Grows right across a bay,', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB });
  T(barBox, -174, 130, 'trapping a **lagoon** behind.', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
  T(barBox, -174, 174, 'e.g. **Slapton Sands** & Ley', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#7DD3FC' });

  // Right: TOMBOLO (Chesil Beach)
  const tombBox = G(btG);
  E('rect', { x: 16, y: -158, width: 316, height: 368, rx: 16, fill: '#0F2B3C', stroke: GEO.amber, 'stroke-width': 3.5 }, tombBox);
  T(tombBox, 174, -122, 'TOMBOLO (Mainland → Island)', { size: 20, weight: 800, anchor: 'middle', fill: GEO.amber });
  E('rect', { x: 36, y: -102, width: 276, height: 170, rx: 10, fill: '#0EA5E9' }, tombBox);
  // Mainland top
  E('rect', { x: 36, y: -102, width: 276, height: 42, fill: '#86EFAC', stroke: '#166534', 'stroke-width': 2 }, tombBox);
  T(tombBox, 174, -74, 'Mainland (Dorset)', { size: 17, weight: 800, anchor: 'middle', fill: '#14532D' });
  // Offshore island (Isle of Portland)
  E('ellipse', { cx: 248, cy: 26, rx: 46, ry: 28, fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 2.5 }, tombBox);
  T(tombBox, 248, 32, 'Portland', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Shingle tombolo ridge linking mainland to island
  E('path', { d: 'M58,-60 Q145,-10 218,8 L210,22 Q135,2 48,-60 Z', fill: '#FDE68A', stroke: '#78350F', 'stroke-width': 2 }, tombBox);
  T(tombBox, 152, -32, 'Fleet Lagoon', { size: 15, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  T(tombBox, 102, 42, 'Chesil Beach', { size: 16, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(tombBox, 174, 102, 'Links an **island** to mainland', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
  T(tombBox, 174, 130, '(~**29 km**; graded pebbles).', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
  T(tombBox, 174, 174, 'e.g. **Chesil Beach**, Dorset', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FDE68A' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('waves') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0.6 } } })
    .shot(at('beach') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('spit1') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('spit2') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('grow') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bar') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('tomb') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'happy', hand: 0.7 } } });

  d.pop(energyCard, at('energy') + 0.06, end('energy') + 0.2, 775, 365);
  d.pop(waveG, at('waves') + 0.06, end('waves') + 0.2, 775, 385);
  d.pop(beachCmp, at('beach') + 0.06, end('beach') + 0.2, 775, 375);
  d.pop(growStat, at('grow') + 0.06, end('grow') + 0.2, 775, 365);

  return t => {
    d.upd(t);
    // Gentle vs steep wave wobble
    tr(conWave, Math.sin(t * 2.2) * 8, Math.cos(t * 2.2) * 3);
    tr(desWave, Math.sin(t * 5.2) * 8, Math.cos(t * 5.2) * 5);

    // Spit map visible during spit1 and spit2
    const spVis = win(t, at('spit1') - 0.05, end('spit2') + 0.2, 0.22);
    op(spitG, spVis);
    if (spVis > 0) {
      tr(spitG, 775, 385);
      driftArrs.forEach((a, i) => a.set(P(t, mid('spit1', 0.08 + i * 0.12), 0.4, easeOut)));
      op(spitMain, P(t, mid('spit1', 0.45), 0.45, pop));
      op(spitHook, P(t, mid('spit2', 0.12), 0.4, pop));
      op(marshG, P(t, mid('spit2', 0.36), 0.4, pop));
      const pRiv = P(t, mid('spit2', 0.56), 0.45, easeOut);
      op(rivArr, pRiv > 0.01 ? 1 : 0); rivArr.set(pRiv); op(rivLbl, pRiv);
      op(decNote, P(t, mid('spit2', 0.76), 0.35, linear));
      op(spitSteps[0], P(t, mid('spit1', 0.08), 0.3, pop));
      op(spitSteps[1], P(t, mid('spit1', 0.28), 0.3, pop));
      op(spitSteps[2], P(t, mid('spit1', 0.52), 0.3, pop));
      op(spitSteps[3], P(t, mid('spit2', 0.12), 0.3, pop));
      op(spitSteps[4], P(t, mid('spit2', 0.36), 0.3, pop));
    }

    // Bar vs Tombolo visible during bar and tomb
    const btVis = win(t, at('bar') - 0.05, end('tomb') + 0.25, 0.22);
    op(btG, btVis);
    if (btVis > 0) {
      tr(btG, 775, 385);
      const inTomb = t >= at('tomb') - 0.05;
      op(barBox, inTomb ? 0.45 : 1);
      op(tombBox, inTomb ? P(t, at('tomb') + 0.05, 0.35, pop) : 0.28);
    }
  };
});
