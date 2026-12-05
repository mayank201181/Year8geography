/* Scene 1: Headlands, bays & marine erosion.
   Custom animated Swanage discordant coastline plan map (Studland Bay, Handfast Point + Old Harry Rocks,
   Swanage Bay, Durlston Head) with wave refraction arcs, 2×2 HAAS marine erosion grid, hard vs soft comparison,
   discordant vs concordant (Lulworth Cove) diagram, 500-year differential erosion maths (375 m), and 4-mark checklist. */
scene('headlands', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('monsoon'); d.who('maya'); d.who('mr_lim'); d.who('compass');

  /* ---------- 1. Custom Swanage Discordant Coast Plan Map (diff, swan, refract) ---------- */
  const swanG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, swanG);
  T(swanG, -328, -206, 'SWANAGE COAST, DORSET (DISCORDANT)', { size: 22, weight: 800, fill: GEO.gold });
  // Map frame: -328..328 (656 wide), -188..198 (386 tall)
  const mx = -328, my = -186, mw = 656, mh = 380;
  E('rect', { x: mx, y: my, width: mw, height: mh, rx: 10, fill: '#38BDF8', stroke: '#1E293B', 'stroke-width': 3 }, swanG);
  // 4 rock bands (west to east):
  // Band 1: Sands & clays (soft) - Studland Bay
  E('path', { d: `M${mx},${my} L${mx + 390},${my} Q${mx + 250},${my + 52} ${mx + 412},${my + 104} L${mx},${my + 104} Z`, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 2.5 }, swanG);
  // Band 2: Chalk (hard) - Handfast Point
  E('path', { d: `M${mx},${my + 104} L${mx + 412},${my + 104} L${mx + 515},${my + 118} L${mx + 518},${my + 150} L${mx + 406},${my + 178} L${mx},${my + 178} Z`, fill: '#F1F5F9', stroke: '#334155', 'stroke-width': 2.5 }, swanG);
  // Old Harry Rocks stacks
  E('circle', { cx: mx + 538, cy: my + 128, r: 8, fill: '#F1F5F9', stroke: '#334155', 'stroke-width': 2 }, swanG);
  E('circle', { cx: mx + 556, cy: my + 142, r: 5, fill: '#F1F5F9', stroke: '#334155', 'stroke-width': 2 }, swanG);
  // Band 3: Wealden clays & sands (soft) - Swanage Bay
  E('path', { d: `M${mx},${my + 178} L${mx + 406},${my + 178} Q${mx + 255},${my + 236} ${mx + 418},${my + 292} L${mx},${my + 292} Z`, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 2.5 }, swanG);
  // Band 4: Purbeck & Portland limestone (hard) - Durlston Head
  E('path', { d: `M${mx},${my + 292} L${mx + 418},${my + 292} L${mx + 492},${my + 306} L${mx + 496},${my + 354} L${mx + 472},${my + mh} L${mx},${my + mh} Z`, fill: '#D6D3D1', stroke: '#334155', 'stroke-width': 2.5 }, swanG);

  // Rock labels on left
  T(swanG, mx + 14, my + 58, 'Sands & clays (soft)', { size: 19, weight: 700, fill: '#78350F', font: FB });
  T(swanG, mx + 14, my + 148, 'Chalk (hard)', { size: 20, weight: 800, fill: '#0F172A' });
  T(swanG, mx + 14, my + 240, 'Wealden clays (soft)', { size: 19, weight: 700, fill: '#78350F', font: FB });
  T(swanG, mx + 14, my + 344, 'Limestone (hard)', { size: 20, weight: 800, fill: '#0F172A' });

  // North arrow top-right
  E('line', { x1: mx + 618, y1: my + 52, x2: mx + 618, y2: my + 22, stroke: '#0F172A', 'stroke-width': 3 }, swanG);
  E('polygon', { points: `${mx + 618},${my + 10} ${mx + 611},${my + 26} ${mx + 625},${my + 26}`, fill: '#0F172A' }, swanG);
  T(swanG, mx + 634, my + 32, 'N', { size: 20, weight: 800, fill: '#0F172A' });

  // 4 named place badges (reveal during 'swan')
  const swanPins = [
    ['Studland Bay', mx + 462, my + 54, '#0F766E'],
    ['Handfast Point', mx + 525, my + 98, '#DC2626'],
    ['Swanage Bay', mx + 468, my + 240, '#0F766E'],
    ['Durlston Head', mx + 532, my + 332, '#DC2626'],
  ].map(([lbl, px, py, col]) => {
    const b = chip(swanG, lbl, { size: 18, fill: col, color: '#FFFFFF', stroke: '#FFFFFF', sw: 2, padX: 10 });
    tr(b, px, py);
    return b;
  });

  // Animated wave refraction overlay (visible during 'refract')
  const refG = G(swanG);
  const waveCrests = [0, 1, 2].map(() =>
    E('path', { d: `M${mx + 585},${my + 20} Q${mx + 560},${my + 135} ${mx + 585},${my + 235} Q${mx + 560},${my + 330} ${mx + 585},${my + 370}`, fill: 'none', stroke: '#E0F2FE', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.85 }, refG)
  );
  // Focused energy arrows bending onto Handfast Point
  arrow(refG, mx + 570, my + 78, mx + 495, my + 114, { color: '#EF4444', width: 4.5, head: 13 });
  arrow(refG, mx + 570, my + 188, mx + 498, my + 152, { color: '#EF4444', width: 4.5, head: 13 });
  const refLbl1 = chip(refG, 'Energy focused!', { size: 17, fill: '#DC2626', color: '#FFFFFF', padX: 10 }); tr(refLbl1, mx + 548, my + 178);
  const refLbl2 = chip(refG, 'Sheltered bay → beach', { size: 17, fill: '#15803D', color: '#FFFFFF', padX: 10 }); tr(refLbl2, mx + 462, my + 242);

  T(swanG, 0, 224, 'Differential erosion: soft rock → bay  ·  hard rock → headland', { size: 21, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 2. Four Marine Erosion Processes: HAAS (haas1, haas2) ---------- */
  const haasG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, haasG);
  T(haasG, 0, -190, 'FOUR MARINE EROSION PROCESSES — HAAS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const haasCells = [
    ['H · HYDRAULIC ACTION', 'Waves force **air & water**\ninto cracks — pressure\nbreaks rock apart.', GEO.sky, -172, -62],
    ['A · ABRASION', 'Waves hurl **sand & pebbles**\nat the cliff, scraping it\nlike sandpaper.', GEO.amber, 172, -62],
    ['A · ATTRITION', 'Pebbles knock into **each other**,\ngetting smaller & rounder\n(NOT the cliff!).', GEO.coral, -172, 118],
    ['S · SOLUTION (Corrosion)', 'Seawater slowly **dissolves**\nminerals in chalk and\nlimestone.', GEO.emerald, 172, 118],
  ].map(([ttl, body, col, cx, cy]) => {
    const cg = G(haasG); tr(cg, cx, cy);
    E('rect', { x: -162, y: -82, width: 324, height: 164, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3.5 }, cg);
    T(cg, 0, -48, ttl, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -8, body, { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 28 });
    return cg;
  });

  /* ---------- 3. Hard vs Soft Rock Comparison ('rocks') ---------- */
  const rockCmp = geoCompare(d.fg,
    { title: 'HARD (Resistant)', body: '**Chalk, limestone, granite**\n\nErodes **slowly** → left sticking out as a **headland** with steep cliffs.', col: GEO.sky },
    { title: 'SOFT (Less Resistant)', body: '**Clay & sand**\n\nErodes **quickly** → worn back inland into a curved **bay** with a beach.', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- 4. Discordant vs Concordant Coastline SVG ('disc') ---------- */
  const discG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, discG);
  T(discG, 0, -186, 'ROCK BANDS: DISCORDANT vs CONCORDANT', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left box: Discordant
  E('rect', { x: -330, y: -158, width: 312, height: 358, rx: 14, fill: '#0F2B3C', stroke: GEO.sky, 'stroke-width': 3 }, discG);
  T(discG, -174, -124, 'DISCORDANT (90°)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.sky });
  E('rect', { x: -310, y: -104, width: 272, height: 184, rx: 8, fill: '#38BDF8' }, discG);
  E('path', { d: 'M-310,-104 L-120,-104 L-90,-82 L-120,-54 L-310,-54 Z', fill: '#E2E8F0', stroke: '#334155', 'stroke-width': 2 }, discG);
  E('path', { d: 'M-310,-54 L-120,-54 Q-188,-16 -120,22 L-310,22 Z', fill: '#FDE68A', stroke: '#334155', 'stroke-width': 2 }, discG);
  E('path', { d: 'M-310,22 L-120,22 L-92,48 L-120,80 L-310,80 Z', fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 2 }, discG);
  T(discG, -296, -74, 'Hard', { size: 18, weight: 800, fill: '#0F172A' });
  T(discG, -296, -12, 'Soft', { size: 18, weight: 800, fill: '#78350F' });
  T(discG, -296, 56, 'Hard', { size: 18, weight: 800, fill: '#0F172A' });
  T(discG, -174, 114, 'Bands meet sea at **right angles**', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
  T(discG, -174, 146, '→ Headlands & bays', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(discG, -174, 178, 'e.g. Swanage, Dorset', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right box: Concordant (Lulworth Cove)
  E('rect', { x: 18, y: -158, width: 312, height: 358, rx: 14, fill: '#0F2B3C', stroke: GEO.amber, 'stroke-width': 3 }, discG);
  T(discG, 174, -124, 'CONCORDANT (Parallel)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.amber });
  E('rect', { x: 38, y: -104, width: 272, height: 184, rx: 8, fill: '#38BDF8' }, discG);
  // Soft rock behind hard band parallel to coast
  E('rect', { x: 38, y: -104, width: 150, height: 184, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 2 }, discG);
  // Hard outer band with breach scooped into a rounded cove
  E('path', { d: 'M188,-104 L236,-104 L236,-32 L192,-32 Q128,-54 128,-12 Q128,30 192,8 L236,8 L236,80 L188,80 Z', fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 2 }, discG);
  // Cove water scoop
  E('path', { d: 'M238,-30 L188,-30 Q126,-52 126,-12 Q126,28 188,6 L238,6 Z', fill: '#38BDF8' }, discG);
  T(discG, 50, -76, 'Soft', { size: 18, weight: 800, fill: '#78350F' });
  T(discG, 194, -76, 'Hard', { size: 16, weight: 800, fill: '#0F172A' });
  T(discG, 152, -6, 'Cove', { size: 18, weight: 800, fill: '#0C4A6E' });
  T(discG, 174, 114, 'Bands run **parallel** to coast', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });
  T(discG, 174, 146, '→ Breach scoops a **cove**', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A', boldFill: '#FFE45C' });
  T(discG, 174, 178, 'e.g. Lulworth Cove, Dorset', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* ---------- 5. 500-Year Erosion Maths ('calc') ---------- */
  const calcG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, calcG);
  T(calcG, 0, -168, 'WORKED MATHS: 500 YEARS OF EROSION', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Clay bar
  T(calcG, -305, -104, 'Clay (soft):  0.8 m/yr × 500 yrs', { size: 24, weight: 700, fill: '#FDE68A', font: FB });
  E('rect', { x: -305, y: -88, width: 520, height: 42, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, calcG);
  const clayBar = E('rect', { x: -305, y: -88, width: 0, height: 42, rx: 10, fill: '#F59E0B' }, calcG);
  const clayTxt = T(calcG, 232, -59, '400 m', { size: 26, weight: 800, fill: '#FFE45C' });
  // Chalk bar
  T(calcG, -305, -6, 'Chalk (hard):  0.05 m/yr × 500 yrs', { size: 24, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: -305, y: 10, width: 520, height: 42, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, calcG);
  const chalkBar = E('rect', { x: -305, y: 10, width: 0, height: 42, rx: 10, fill: '#38BDF8' }, calcG);
  const chalkTxt = T(calcG, 232, 39, '25 m', { size: 26, weight: 800, fill: '#7DD3FC' });
  // Result box
  const resBox = G(calcG); tr(resBox, 0, 134);
  E('rect', { x: -295, y: -48, width: 590, height: 96, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3.5 }, resBox);
  T(resBox, 0, -8, '400 m − 25 m = **375 m**', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(resBox, 0, 30, 'Bay set 375 m inland behind the chalk headland', { size: 22, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* ---------- 6. 4-Mark Model Answer ('exam') ---------- */
  const examSteps = geoSteps(d.fg, '4-MARK ANSWER: HEADLANDS & BAYS', [
    '**Discordant coast:** hard & soft bands at right angles',
    'Soft rock eroded fast (**hydraulic action, abrasion**) → bay',
    'Hard rock resists → sticks out as a **headland**',
    'Named example: **Swanage Bay** & **Handfast Point**',
  ], { w: 710, stroke: GEO.teal });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('haas1') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0.7 } } })
    .shot(at('haas2') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.6 } } })
    .shot(at('rocks') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('disc') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('swan') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('refract') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0.4 } } })
    .shot(at('calc') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('exam') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } });

  d.pop(haasG, at('haas1') + 0.05, end('haas2') + 0.2, 775, 385);
  d.pop(rockCmp, at('rocks') + 0.06, end('rocks') + 0.2, 775, 375);
  d.pop(discG, at('disc') + 0.06, end('disc') + 0.2, 775, 385);
  d.pop(calcG, at('calc') + 0.06, end('calc') + 0.2, 775, 380);
  d.pop(examSteps, at('exam') + 0.06, end('exam') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Swanage map active during diff, swan, refract
    const s1 = win(t, at('diff') - 0.05, end('diff') + 0.2, 0.22);
    const s2 = win(t, at('swan') - 0.05, end('refract') + 0.2, 0.22);
    const sVis = Math.max(s1, s2);
    op(swanG, sVis);
    if (sVis > 0) {
      tr(swanG, 775, 385);
      const inSwan = t >= at('swan') - 0.05 && t < at('refract') - 0.05;
      const inRef = t >= at('refract') - 0.05;
      swanPins.forEach((b, i) => op(b, inSwan ? P(t, mid('swan', 0.16 + i * 0.19), 0.3, pop) : (s1 > 0.5 ? 0.85 : 0)));
      op(refG, inRef ? P(t, at('refract') + 0.08, 0.35, linear) : 0);
      if (inRef) {
        waveCrests.forEach((wc, i) => {
          const f = ((t * 0.55 + i / 3) % 1);
          tr(wc, -f * 85, 0);
          op(wc, Math.sin(f * Math.PI) * 0.9);
        });
      }
    }
    // HAAS sequential reveal
    op(haasCells[0], P(t, mid('haas1', 0.14), 0.35, pop));
    op(haasCells[1], P(t, mid('haas1', 0.58), 0.35, pop));
    op(haasCells[2], P(t, mid('haas2', 0.08), 0.35, pop));
    op(haasCells[3], P(t, mid('haas2', 0.60), 0.35, pop));
    // Calc bars
    const pC1 = P(t, mid('calc', 0.18), 0.6, easeOut);
    const pC2 = P(t, mid('calc', 0.48), 0.6, easeOut);
    attr(clayBar, 'width', 520 * pC1); op(clayTxt, pC1);
    attr(chalkBar, 'width', Math.max(32, 520 * (25 / 400)) * pC2); op(chalkTxt, pC2);
    op(resBox, P(t, mid('calc', 0.72), 0.35, pop));
    // Exam steps
    examSteps.step(4 * P(t, at('exam') + 0.1, end('exam') - at('exam') - 0.3, linear) + 0.4);
  };
});
