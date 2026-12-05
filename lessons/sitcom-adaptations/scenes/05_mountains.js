/* Scene 5: Surviving high altitude.
   Custom animated SVG Altitude Pressure Ladder (0 m Singapore 100%, 3,600 m La Paz ~65%, 5,500 m ~50%, 8,849 m
   Everest ~33% with spreading air-molecule dots proving oxygen stays 21% while pressure drops), Temperature lapse-rate
   calculator (−6.5 °C per 1,000 m: 30→4 °C at 4,000 m & 25→−14 °C at 6,000 m), custom Yak SVG, Snow leopard card,
   custom Alpine Cushion Plant + Edelweiss SVG, Altitude sickness warning (>2,500 m, cure: go down), and
   Acclimatisation vs Inherited Adaptation (Tibetans & Sherpa EPAS1 vs Andean Quechua & Aymara). */
scene('mountains', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* ---------- 1. Custom Animated SVG: Altitude Pressure Ladder ('everest') ---------- */
  const altG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, altG);
  T(altG, 0, -200, 'STILL 21% OXYGEN — AIR PRESSURE DROPS!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mountain silhouette on left inside altG
  E('polygon', { points: '-330,185 -190,-128 -108,-42 -42,-158 55,185', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, altG);
  // Snow cap on Everest peak
  E('polygon', { points: '-72,-84 -42,-158 -14,-74 -42,-92', fill: '#F8FAFC' }, altG);

  // 4 altitude milestones with gas-molecule boxes showing thinning air
  const levels = [
    [152, '0 m · Singapore', '100% pressure', 12, '#22C55E'],
    [54, '3,600 m · La Paz', '~65% pressure', 8, '#38BDF8'],
    [-44, '5,500 m · Base Camp+', '~50% pressure', 6, '#F59E0B'],
    [-142, '8,849 m · Everest', '~33% pressure', 4, '#EF4444'],
  ].map(([y, place, pct, nDots, col], idx) => {
    const r = G(altG);
    E('line', { x1: -260 + idx * 55, y1: y, x2: 18, y2: y, stroke: col, 'stroke-width': 2, 'stroke-dasharray': '5 4' }, r);
    E('rect', { x: 20, y: y - 34, width: 306, height: 68, rx: 12, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 34, y - 6, place, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(r, 34, y + 20, pct, { size: 17, weight: 800, fill: col, font: FB });
    // Mini molecule density box on right of each row
    E('rect', { x: 236, y: y - 24, width: 78, height: 48, rx: 8, fill: '#0A1B27', stroke: '#475569', 'stroke-width': 1.5 }, r);
    const rr = rng(31 + idx * 17);
    for (let k = 0; k < nDots; k++) {
      const dx = 246 + rr() * 58, dy = y - 16 + rr() * 32;
      E('circle', { cx: dx, cy: dy, r: 3.5, fill: k % 4 === 0 ? '#EF4444' : '#7DD3FC' }, r);
    }
    return r;
  });
  T(altG, 0, 214, 'Thin air = fewer O₂ molecules per breath → HYPOXIA (too little O₂ for cells)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* ---------- 2. Temperature Lapse Rate Calculator ('temp') ---------- */
  const tempG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, tempG);
  T(tempG, 0, -182, 'CLIMB A KILOMETRE, LOSE SIX AND A HALF', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ruleChip = chip(tempG, 'Falls ~6.5 °C for every 1,000 m climbed', { size: 23, fill: '#0F332B', stroke: GEO.emerald, sw: 3, color: '#86EFAC' });
  tr(ruleChip, 0, -124);
  // Worked example 1 (30 °C -> 4,000 m)
  const ex1 = G(tempG); tr(ex1, 0, -24);
  E('rect', { x: -318, y: -56, width: 636, height: 112, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.sky, 'stroke-width': 2.5 }, ex1);
  T(ex1, -294, -18, 'Example 1:  30 °C at sea level → 4,000 m', { size: 21, weight: 800, fill: '#7DD3FC' });
  T(ex1, -294, 24, '4 × 6.5 = 26 °C fall   →   30 − 26 = **4 °C**', { size: 26, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  // Worked example 2 (25 °C -> 6,000 m)
  const ex2 = G(tempG); tr(ex2, 0, 122);
  E('rect', { x: -318, y: -62, width: 636, height: 128, rx: 16, fill: 'rgba(220,38,38,0.2)', stroke: GEO.coral, 'stroke-width': 3 }, ex2);
  T(ex2, -294, -22, 'Example 2:  25 °C at sea level → 6,000 m', { size: 21, weight: 800, fill: '#FCA5A5' });
  T(ex2, -294, 18, '6 × 6.5 = 39 °C fall   →   25 − 39 = **−14 °C**', { size: 26, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(ex2, -294, 52, 'NEVER drop the minus sign — it is below freezing!', { size: 19, weight: 800, fill: '#FCA5A5', font: FB });

  /* ---------- 3. Custom SVG: Yak Adaptations ('yak') ---------- */
  const yakG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, yakG);
  T(yakG, 0, -200, 'YAK — TIBETAN PLATEAU (ABOVE 4,000 m)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Rocky slope
  E('rect', { x: -330, y: 122, width: 660, height: 96, rx: 12, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, yakG);
  // Yak body
  const yb = G(yakG); tr(yb, -46, 20);
  // Legs + broad hooves
  [[-74, 24], [-42, 24], [38, 24], [68, 24]].forEach(([lx, ly]) => {
    E('rect', { x: lx, y: ly, width: 18, height: 72, fill: '#44403C', stroke: '#1C1917', 'stroke-width': 2.5 }, yb);
    E('rect', { x: lx - 3, y: ly + 68, width: 24, height: 12, rx: 3, fill: '#1C1917' }, yb);
  });
  // Shoulder hump + torso
  E('path', { d: 'M14,-56 Q52,-98 92,-46 Z', fill: '#57534E', stroke: '#1C1917', 'stroke-width': 3 }, yb);
  E('rect', { x: -96, y: -56, width: 196, height: 96, rx: 42, fill: '#57534E', stroke: '#1C1917', 'stroke-width': 3.5 }, yb);
  // Shaggy hanging fringe
  E('path', { d: 'M-92,22 L-84,66 L-72,34 L-60,68 L-48,34 L-36,68 L-24,34 L-12,68 L0,34 L12,68 L24,34 L36,68 L48,34 L60,68 L72,34 L84,66 L94,22 Z', fill: '#78716C', stroke: '#1C1917', 'stroke-width': 2.5 }, yb);
  // Head + curved horns
  E('ellipse', { cx: 118, cy: -14, rx: 34, ry: 26, fill: '#44403C', stroke: '#1C1917', 'stroke-width': 3 }, yb);
  E('path', { d: 'M108,-36 Q92,-76 116,-86 M132,-36 Q152,-76 130,-86', fill: 'none', stroke: '#E7E5E4', 'stroke-width': 6, 'stroke-linecap': 'round' }, yb);
  E('circle', { cx: 132, cy: -20, r: 4, fill: '#FFFFFF' }, yb);
  // Subtle pulsing large lungs/heart badge inside chest
  const yLungs = E('ellipse', { cx: 46, cy: -8, rx: 30, ry: 22, fill: 'rgba(239,68,68,0.45)', stroke: '#FCA5A5', 'stroke-width': 2.5 }, yb);
  T(yb, 46, -2, 'O₂', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Callouts on yakG
  E('rect', { x: -330, y: -164, width: 292, height: 84, rx: 12, fill: 'rgba(10,28,44,0.92)', stroke: GEO.amber, 'stroke-width': 2.5 }, yakG);
  T(yakG, -184, -132, 'Shaggy hair + woolly undercoat', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(yakG, -184, -104, '+ few sweat glands → traps heat!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 26, y: -164, width: 304, height: 84, rx: 12, fill: 'rgba(10,28,44,0.92)', stroke: GEO.coral, 'stroke-width': 2.5 }, yakG);
  T(yakG, 178, -132, 'Large lungs & heart', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(yakG, 178, -104, 'Blood grabs oxygen in thin air', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(yakG, 0, 176, 'Broad, sure-footed hooves grip steep, rocky, icy slopes', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  /* ---------- 4. Snow Leopard ('leopard') ---------- */
  const leoCard = geoCard(d.fg, '**SNOW LEOPARD (Central & South Asian Mountains)**\n• **Pale, spotted thick fur:** camouflages against rocky slopes + insulates.\n• **Long, thick tail:** balances on steep cliffs & wraps over its face when resting.\n• **Wide furry paws:** act like snowshoes on deep snow.\n• **Large nasal cavity:** warms freezing air before it reaches the lungs!', { w: 690, size: 25, tab: 'HIGH-MOUNTAIN PREDATOR', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 5. Custom SVG: Alpine Cushion Plant & Edelweiss ('cushion') ---------- */
  const cushG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, cushG);
  T(cushG, 0, -200, 'ALPINE PLANTS: CUSHION DOME & EDELWEISS', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Loose scree slope
  E('rect', { x: -330, y: 78, width: 660, height: 142, rx: 12, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, cushG);
  // Curved wind stream flowing over cushion dome
  const windCurve = E('path', { d: 'M-305,-4 Q-120,-172 95,-12', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, cushG);
  E('polygon', { points: '104,-6 82,-6 92,-24', fill: '#7DD3FC' }, cushG);
  T(cushG, -108, -118, 'Icy wind slides right over dome →', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Low, tight dome cushion plant (moss campion)
  E('path', { d: 'M-240,78 Q-110,-124 20,78 Z', fill: '#4ADE80', stroke: '#14532D', 'stroke-width': 3.5 }, cushG);
  // Tiny pink flowers on dome
  [[-188, 22], [-152, -8], [-110, -20], [-68, -8], [-32, 22]].forEach(([fx, fy]) => E('circle', { cx: fx, cy: fy, r: 7, fill: '#F9A8D4', stroke: '#831843', 'stroke-width': 2 }, cushG));
  T(cushG, -110, 48, 'Still, warmer air inside', { size: 19, weight: 800, anchor: 'middle', fill: '#052E16' });
  // Long anchoring tap root in loose scree
  E('path', { d: 'M-110,78 Q-118,128 -104,164 Q-98,188 -110,208 M-110,126 L-144,154 M-106,154 L-76,184', fill: 'none', stroke: '#FDE68A', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, cushG);
  T(cushG, -242, 146, 'Long tap root\nanchors in\nloose scree!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right callout box: Edelweiss hairy leaves
  E('rect', { x: 74, y: -124, width: 254, height: 182, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: GEO.gold, 'stroke-width': 3 }, cushG);
  T(cushG, 201, -86, 'EDELWEISS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cushG, 201, -50, 'Hairy leaves:', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(cushG, 201, -18, '• Trap a warm layer', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cushG, 201, 10, '• Cut water loss', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cushG, 201, 38, '• Shield fierce UV sun', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  /* ---------- 6. Altitude Sickness & Acclimatisation ('sick') ---------- */
  const sickCard = geoCard(d.fg, '**ALTITUDE SICKNESS (above ~2,500 m)**\nHeadache, nausea, dizziness, exhaustion — severe cases can kill!\n**THE CURE: GO DOWN (descend)!**\n\n**ACCLIMATISATION (days–weeks):** breathe faster, extra red blood cells — climbers **“Climb high, sleep low”**!', { w: 680, size: 25, tab: 'PEOPLE & THIN AIR', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* ---------- 7. Acclimatisation vs Inherited Adaptation ('people') ---------- */
  const peopCard = geoCompare(d.fg,
    { title: 'TIBETANS & SHERPA', body: 'Inherited over millennia\nStrong breathing & blood flow\n**EPAS1** gene avoids thick blood\n(Acclimatisation = NOT inherited)', col: GEO.emerald },
    { title: 'ANDEAN PEOPLES', body: 'Quechua & Aymara peoples\nMore **haemoglobin** in blood\n+ **large chests and lungs**\n(Both = inherited adaptations!)', col: GEO.amber },
    { w: 710 }
  );

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('temp') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('yak') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('leopard') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 475, s: 0.94, mood: 'happy' } } })
    .shot(at('cushion') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sick') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', sweat: 1, rain: 0.3 } } })
    .shot(at('people') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } });

  d.pop(altG, at('everest') + 0.05, end('everest') + 0.2, 775, 385);
  d.pop(tempG, at('temp') + 0.05, end('temp') + 0.2, 775, 385);
  d.pop(yakG, at('yak') + 0.05, end('yak') + 0.2, 775, 385);
  d.pop(leoCard, at('leopard') + 0.06, end('leopard') + 0.2, 775, 370);
  d.pop(cushG, at('cushion') + 0.05, end('cushion') + 0.2, 775, 385);
  d.pop(sickCard, at('sick') + 0.06, end('sick') + 0.2, 785, 375);
  d.pop(peopCard, at('people') + 0.06, end('people') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    levels.forEach((r, i) => op(r, P(t, mid('everest', 0.08 + i * 0.16), 0.3, pop)));
    op(ex1, P(t, mid('temp', 0.24), 0.35, pop));
    op(ex2, P(t, mid('temp', 0.58), 0.35, pop));
    op(yLungs, 0.5 + 0.5 * wave(t, 1.3));
    op(windCurve, 0.65 + 0.35 * wave(t, 1.5));
  };
});
