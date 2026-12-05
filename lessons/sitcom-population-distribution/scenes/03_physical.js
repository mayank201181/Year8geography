/* Scene 3: Physical factors.
   Mnemonic panel ("Really Cold Weather Stops Rice Harvests"), 4-Landscape Cross-Section SVG
   (Mountains SPARSE | Flood Plain DENSE | Hot Desert SPARSE | Coastal Plain DENSE),
   animated Himalayan Lapse-Rate Mountain + Thermometer (500 m 25 °C -> 3,500 m 5.5 °C; Everest 8,849 m),
   Amazon Leaching Myth-Buster, Kalgoorlie gold pull, and Bangladesh Hazard-vs-Fertility trade-off. */
scene('physical', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('atlas'); d.who('monsoon');

  /* ---------- Positive vs Negative definition ('def') ---------- */
  const defCard = geoCompare(d.fg,
    { title: 'POSITIVE (DENSE)', body: 'Natural features that **attract** people\n• Flat land, fertile soil\n• Reliable fresh water', col: GEO.emerald },
    { title: 'NEGATIVE (SPARSE)', body: 'Natural features that **discourage** people\n• Steep mountains, bitter cold\n• Hot deserts, poor soil', col: GEO.coral },
    { w: 690 }
  );

  /* ---------- 6 Physical Factors Mnemonic ('mnem') ---------- */
  const mnemG = G(d.fg);
  E('rect', { x: -350, y: -242, width: 700, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, mnemG);
  T(mnemG, 0, -198, 'REALLY COLD WEATHER STOPS RICE HARVESTS', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  const pRows = [
    ['R', '**Relief** — flat lowlands vs steep mountains', GEO.sky],
    ['C', '**Climate** — mild rain vs hot desert / freezing cold', GEO.amber],
    ['W', '**Water supply** — rivers & lakes vs dry deserts', GEO.teal],
    ['S', '**Soil** — fertile alluvium vs thin / leached soil', GEO.emerald],
    ['R', '**Resources** — coal, oil, gold pull workers in', GEO.violet],
    ['H', '**Hazards** — floods, storms, earthquakes', GEO.coral],
  ].map(([ltr, txt, col], i) => {
    const r = G(mnemG); tr(r, 0, -142 + i * 68);
    E('rect', { x: -324, y: -26, width: 648, height: 54, rx: 12, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -292, cy: 1, r: 18, fill: col }, r);
    T(r, -292, 8, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -262, 8, txt, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* ---------- 4-Landscape Cross-Section SVG ('relief' & 'soil') ---------- */
  const crossG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, crossG);
  T(crossG, 0, -194, 'FOUR LANDSCAPES: RELIEF, WATER & SOIL', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Canvas box: 660 x 360 at (-330, -162)
  const cx = -330, cy = -162, cw = 660, ch = 360;
  E('rect', { x: cx, y: cy, width: cw, height: ch, rx: 12, fill: '#E0F2FE', stroke: '#38BDF8', 'stroke-width': 2 }, crossG);
  // Sun over desert, cloud over valley, sea on right
  E('circle', { cx: cx + 435, cy: cy + 48, r: 22, fill: '#FACC15', stroke: '#D97706', 'stroke-width': 2 }, crossG);
  E('ellipse', { cx: cx + 225, cy: cy + 42, rx: 32, ry: 13, fill: '#FFFFFF', stroke: '#94A3B8', 'stroke-width': 1.5 }, crossG);
  E('rect', { x: cx + 622, y: cy + 206, width: 38, height: 154, fill: '#38BDF8' }, crossG);

  // Terrain silhouette
  E('path', {
    d: `M${cx},${cy + ch} L${cx},${cy + 200} L${cx + 35},${cy + 150} L${cx + 72},${cy + 62} L${cx + 100},${cy + 104} L${cx + 128},${cy + 36} L${cx + 160},${cy + 115} L${cx + 190},${cy + 198} L${cx + 266},${cy + 198} L${cx + 272},${cy + 212} L${cx + 292},${cy + 212} L${cx + 298},${cy + 198} L${cx + 358},${cy + 198} L${cx + 378},${cy + 174} L${cx + 492},${cy + 174} L${cx + 514},${cy + 188} L${cx + 622},${cy + 206} L${cx + 622},${cy + ch} Z`,
    fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2,
  }, crossG);
  // Snow caps
  E('polygon', { points: `${cx + 128},${cy + 36} ${cx + 116},${cy + 64} ${cx + 140},${cy + 64}`, fill: '#FFFFFF' }, crossG);
  E('polygon', { points: `${cx + 72},${cy + 62} ${cx + 62},${cy + 86} ${cx + 84},${cy + 86}`, fill: '#FFFFFF' }, crossG);
  // Fertile green alluvium on flood plain + coast, golden sand on desert
  const alluvRect = E('rect', { x: cx + 188, y: cy + 198, width: 170, height: 14, fill: '#22C55E' }, crossG);
  E('rect', { x: cx + 270, y: cy + 198, width: 24, height: 14, fill: '#0284C7' }, crossG);
  E('rect', { x: cx + 372, y: cy + 174, width: 126, height: 14, fill: '#FBBF24' }, crossG);
  E('polygon', { points: `${cx + 514},${cy + 188} ${cx + 622},${cy + 206} ${cx + 622},${cy + 220} ${cx + 514},${cy + 202}`, fill: '#22C55E' }, crossG);

  // Houses on flood plain & coast
  const houses = G(crossG);
  [200, 218, 236, 252, 304, 322, 340].forEach(hx => E('rect', { x: cx + hx, y: cy + 184, width: 11, height: 14, fill: '#0F172A' }, houses));
  [524, 542, 560, 578, 596].forEach((hx, k) => E('rect', { x: cx + hx, y: cy + 177 + k * 3.2, width: 11, height: 14, fill: '#0F172A' }, houses));

  // Divider lines + labels at bottom of cross-section
  [185, 366, 502].forEach(dx => E('line', { x1: cx + dx, y1: cy + 230, x2: cx + dx, y2: cy + ch, stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, crossG));
  const cols = [
    [cx + 92, 'High Mountains', 'Steep, cold, thin soil', 'SPARSE', '#DC2626'],
    [cx + 275, 'River Flood Plain', 'Flat, water, alluvium', 'DENSE', '#15803D'],
    [cx + 434, 'Hot Desert', '< 250 mm rain / yr', 'SPARSE', '#DC2626'],
    [cx + 562, 'Coast Plain', 'Flat, ports', 'DENSE', '#15803D'],
  ];
  cols.forEach(([lx, h1, h2, tag, tcol]) => {
    T(crossG, lx, cy + 260, h1, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(crossG, lx, cy + 286, h2, { size: 15, weight: 700, anchor: 'middle', fill: '#334155', font: FB });
    T(crossG, lx, cy + 324, tag, { size: 19, weight: 800, anchor: 'middle', fill: tcol });
  });
  const alluvBanner = chip(crossG, 'ALLUVIUM = fine, fertile silt from river floods (Nile, Ganges)', { size: 20, fill: '#0F332B', stroke: GEO.emerald, sw: 3, color: '#FFE45C' });
  tr(alluvBanner, 0, -128);

  /* ---------- Himalayan Lapse-Rate Mountain + Thermometer ('lapse') ---------- */
  const lapseG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, lapseG);
  T(lapseG, 0, -190, 'LAPSE RATE: −6.5 °C PER 1,000 m CLIMBED', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Mountain profile on left
  E('polygon', { points: '-310,130 -160,-120 -55,-38 20,-140 120,130', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, lapseG);
  E('polygon', { points: '20,-140 -10,-92 48,-92', fill: '#FFFFFF' }, lapseG);
  E('polygon', { points: '-160,-120 -184,-80 -134,-80', fill: '#FFFFFF' }, lapseG);
  // Valley 500 m & Pass 3,500 m dots with high-contrast label pills
  E('circle', { cx: -272, cy: 84, r: 9, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lapseG);
  E('rect', { x: -256, y: 66, width: 224, height: 34, rx: 8, fill: 'rgba(10,28,44,0.88)', stroke: '#22C55E', 'stroke-width': 1.8 }, lapseG);
  T(lapseG, -244, 90, 'Valley 500 m · **25 °C**', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B' });
  E('circle', { cx: -115, cy: -52, r: 9, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lapseG);
  E('rect', { x: -98, y: -70, width: 226, height: 34, rx: 8, fill: 'rgba(10,28,44,0.88)', stroke: '#38BDF8', 'stroke-width': 1.8 }, lapseG);
  T(lapseG, -86, -46, 'Pass 3,500 m · **5.5 °C**', { size: 20, weight: 800, fill: '#FFFFFF', boldFill: '#7DD3FC' });
  T(lapseG, 20, -152, 'Everest 8,849 m', { size: 19, weight: 800, anchor: 'middle', fill: '#E0F2FE', font: FB });
  // Thermometer on right
  const thm = thermometer(lapseG, 195, '#38BDF8'); tr(thm, 265, 86);
  // Worked steps box at bottom
  E('rect', { x: -316, y: 142, width: 632, height: 74, rx: 14, fill: '#0F332B', stroke: GEO.sky, 'stroke-width': 2.5 }, lapseG);
  T(lapseG, 0, 174, 'Climb: 3,500 − 500 = **3,000 m** → Drop: 3 × 6.5 = **19.5 °C**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(lapseG, 0, 202, '25 − 19.5 = **5.5 °C** (too cold for long crop seasons!)', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  /* ---------- Climate & Water ('clim') ---------- */
  const climCard = geoCompare(d.fg,
    { title: 'MILD & WET (DENSE)', body: '**Europe:** moderate temps & reliable rain feed millions', col: GEO.emerald },
    { title: 'EXTREMES (SPARSE)', body: '**Sahara:** < 250 mm rain/yr, > 40 °C (oases only)\n**Siberia, N Canada, Mongolia:** bitter cold', col: GEO.amber },
    { w: 690 }
  );

  /* ---------- Amazon Leaching Myth-Buster ('amazon') ---------- */
  const amzG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, amzG);
  T(amzG, 0, -148, 'RAINFOREST MYTH BUSTER: THE AMAZON', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Soil layers diagram on left
  E('rect', { x: -306, y: -108, width: 220, height: 72, rx: 10, fill: '#15803D', stroke: '#4ADE80', 'stroke-width': 2 }, amzG);
  T(amzG, -196, -64, 'Dense forest canopy', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -306, y: -26, width: 220, height: 146, rx: 10, fill: '#78350F', stroke: '#D97706', 'stroke-width': 2 }, amzG);
  T(amzG, -196, 18, 'Heavy rain washes', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(amzG, -196, 46, 'nutrients DOWN', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const leachArr = arrow(amzG, -196, 58, -196, 108, { color: '#38BDF8', width: 6, head: 18 });
  T(amzG, -196, 152, '**LEACHING**', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Text right
  T(amzG, -54, -76, '• Soil is **NOT** rich once cleared!', { size: 23, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5' });
  T(amzG, -54, -26, '• Heavy rain **leaches** nutrients', { size: 23, weight: 700, fill: '#E2E8F0', boldFill: '#38BDF8' });
  T(amzG, -54, 14, '  out of the soil.', { size: 23, weight: 700, fill: '#E2E8F0' });
  T(amzG, -54, 68, '• Thick forest + diseases like', { size: 23, weight: 700, fill: '#E2E8F0' });
  T(amzG, -54, 108, '  **malaria** kept it **sparse**!', { size: 23, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C' });

  /* ---------- Resources ('res') & Bangladesh Trade-off ('trade') ---------- */
  const resCard = geoCard(d.fg, '**NATURAL RESOURCES CAN PULL WORKERS IN!**\nCoal, oil, and gold create settlements even in harsh dry areas — e.g. **Kalgoorlie’s gold mines** in Western Australia.', { w: 670, size: 28, tab: 'RESOURCE PULL', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });
  const tradeCard = geoCard(d.fg, '**FACTORS COMBINE & CAN CANCEL OUT!**\n**Bangladesh** faces regular monsoon **floods & cyclones** (negative) — YET flat, fertile **Ganges–Brahmaputra alluvium** grows so much rice that **~1,170 people / km²** live there!', { w: 690, size: 27, tab: 'HAZARD vs FERTILITY', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('mnem') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('relief') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('lapse') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('clim') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0.9 } } })
    .shot(at('soil') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('amazon') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('res') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('trade') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'shock', rain: 1 } } });

  d.pop(defCard, at('def') + 0.06, end('def') + 0.2, 775, 365);
  d.pop(mnemG, at('mnem') + 0.05, end('mnem') + 0.2, 775, 385);
  d.pop(lapseG, at('lapse') + 0.06, end('lapse') + 0.2, 775, 385);
  d.pop(climCard, at('clim') + 0.06, end('clim') + 0.2, 775, 365);
  d.pop(amzG, at('amazon') + 0.06, end('amazon') + 0.2, 785, 375);
  d.pop(resCard, at('res') + 0.06, end('res') + 0.2, 775, 360);
  d.pop(tradeCard, at('trade') + 0.06, end('trade') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    pRows.forEach((r, i) => op(r, P(t, mid('mnem', 0.05 + i * 0.14), 0.3, pop)));
    // Cross-section visible during relief AND soil
    const c1 = win(t, at('relief') - 0.05, end('relief') + 0.2, 0.22);
    const c2 = win(t, at('soil') - 0.05, end('soil') + 0.2, 0.22);
    const cVis = Math.max(c1, c2);
    op(crossG, cVis);
    if (cVis > 0) {
      tr(crossG, 775, 385);
      op(alluvBanner, c2 > 0.2 ? P(t, at('soil') + 0.15, 0.35, pop) : 0);
      attr(alluvRect, 'fill', c2 > 0.2 ? '#FACC15' : '#22C55E');
    }
    // Thermometer drops from 25 °C (0.85) to 5.5 °C (0.28) during lapse
    const pT = P(t, mid('lapse', 0.32), 1.4, ease);
    thm.set(lerp(0.85, 0.28, pT));
    // Leaching arrow animation
    leachArr.set(P(t, mid('amazon', 0.25), 0.7, easeOut));
  };
});
