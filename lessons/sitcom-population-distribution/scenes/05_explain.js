/* Scene 5: Explaining a distribution (Egypt, Australia, Brazil, Local Scale, Cumulative Causation, Technology, PEEL).
   Custom Egypt & Australia schematic maps, Egypt 110 vs 2,090 (19x!) math card, Australia Physical vs Human,
   Brazil & Singapore local scale, animated Cumulative Causation snowball chain, Technology vs Nature grid,
   and PEEL + Judgement 6-mark exam blueprint. */
scene('explain', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- Overview ('both') ---------- */
  const bothCard = geoCard(d.fg, '**HOW TO EXPLAIN A REAL DISTRIBUTION**\n**1.** Combine **physical AND human** factors.\n**2.** Link each factor to the map with **“so…”** or **“which means…”**.\n**3.** Think across **global, national, and local scales**!', { w: 690, size: 27, tab: 'EXPLAIN = WHY', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- Custom Egypt Map ('egypt') ---------- */
  const egG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, egG);
  T(egG, 0, -194, 'CASE STUDY 1: EGYPT — 95% ON 5% OF THE LAND', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Map frame on left: x -326..-20 (306 wide), y -162..+196 (358 tall)
  const ex = -326, ey = -162;
  E('rect', { x: ex, y: ey, width: 306, height: 358, rx: 12, fill: '#BAE6FD', stroke: '#38BDF8', 'stroke-width': 2 }, egG);
  // Desert Egypt polygon
  E('polygon', { points: `${ex + 12},${ey + 56} ${ex + 128},${ey + 64} ${ex + 154},${ey + 50} ${ex + 188},${ey + 60} ${ex + 236},${ey + 60} ${ex + 252},${ey + 108} ${ex + 238},${ey + 150} ${ex + 196},${ey + 98} ${ex + 220},${ey + 168} ${ex + 256},${ey + 266} ${ex + 292},${ey + 336} ${ex + 12},${ey + 336}`, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 2 }, egG);
  // Green Nile Delta + Valley
  const nileDelta = E('polygon', { points: `${ex + 160},${ey + 98} ${ex + 128},${ey + 64} ${ex + 154},${ey + 50} ${ex + 188},${ey + 60}`, fill: '#4ADE80', stroke: '#15803D', 'stroke-width': 1.2 }, egG);
  const nileStrip = E('polyline', { points: `${ex + 160},${ey + 98} ${ex + 154},${ey + 160} ${ex + 162},${ey + 188} ${ex + 198},${ey + 224} ${ex + 195},${ey + 240} ${ex + 202},${ey + 290}`, fill: 'none', stroke: '#4ADE80', 'stroke-width': 16, 'stroke-linejoin': 'round' }, egG);
  E('polyline', { points: `${ex + 160},${ey + 98} ${ex + 154},${ey + 160} ${ex + 162},${ey + 188} ${ex + 198},${ey + 224} ${ex + 195},${ey + 240} ${ex + 202},${ey + 290}`, fill: 'none', stroke: '#0284C7', 'stroke-width': 4, 'stroke-linejoin': 'round' }, egG);
  // Lake Nasser
  E('polygon', { points: `${ex + 202},${ey + 290} ${ex + 190},${ey + 318} ${ex + 174},${ey + 336} ${ex + 188},${ey + 336} ${ex + 204},${ey + 306}`, fill: '#38BDF8', stroke: '#0284C7', 'stroke-width': 1.2 }, egG);
  // Dense red dots along Nile
  [[148, 70], [160, 66], [174, 68], [156, 82], [168, 82], [156, 124], [156, 146], [160, 174], [178, 206], [196, 232], [199, 260]].forEach(([dx, dy]) =>
    E('circle', { cx: ex + dx, cy: ey + dy, r: 3.5, fill: '#DC2626' }, egG)
  );
  // Cities
  [[160, 98, 'Cairo'], [126, 62, 'Alexandria'], [202, 290, 'Aswan']].forEach(([cx, cy, nm]) => {
    E('circle', { cx: ex + cx, cy: ey + cy, r: 5, fill: '#0F172A', stroke: '#FFFFFF', 'stroke-width': 1.5 }, egG);
    T(egG, ex + cx - 10, ey + cy + 5, nm, { size: 15, weight: 800, anchor: 'end', fill: '#0F172A', font: FB });
  });
  T(egG, ex + 74, ey + 204, 'Sahara', { size: 17, weight: 800, anchor: 'middle', fill: '#92400E', font: FB });
  T(egG, ex + 74, ey + 226, '(Western Desert)', { size: 14, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });
  T(egG, ex + 150, ey + 28, 'Mediterranean Sea', { size: 14, weight: 700, anchor: 'middle', fill: '#0369A1', font: FB });

  // Right column notes inside egG
  const egNotes = [
    ['**PHYSICAL:**', 'Cairo gets just **25 mm** rain/yr! Nile gives water + fertile **alluvium**.', GEO.emerald],
    ['**HUMAN:**', 'Ancient farming & trade; **Cairo** is the capital & jobs hub.', GEO.amber],
    ['**PATTERN:**', '**~95%** of Egyptians live on just **~5%** of the land!', GEO.coral],
  ];
  egNotes.forEach(([hd, bd, col], i) => {
    const yy = -142 + i * 114;
    E('rect', { x: 2, y: yy, width: 328, height: 100, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, egG);
    T(egG, 18, yy + 30, hd, { size: 20, weight: 800, fill: col });
    geoWrap(bd, 17, 300, FB, 700).forEach((ln, k) =>
      T(egG, 18, yy + 56 + k * 23, ln, { size: 17, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB })
    );
  });

  /* ---------- Egypt Average vs Reality Math ('egmath') ---------- */
  const egMathG = G(d.fg);
  E('rect', { x: -345, y: -210, width: 690, height: 420, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, egMathG);
  T(egMathG, 0, -162, 'EGYPT: WHAT THE AVERAGE HIDES!', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const m1 = geoStat(egMathG, '110 / km²', 'National avg: 110M ÷ 1,000,000 km²', { w: 295, size: 42, stroke: GEO.sky }); tr(m1, -164, -36);
  const m2 = geoStat(egMathG, '2,090 / km²', 'Nile strip: 104.5M ÷ 50,000 km²', { w: 295, size: 42, stroke: GEO.coral }); tr(m2, 164, -36);
  const m3 = G(egMathG); tr(m3, 0, 126);
  E('rect', { x: -308, y: -44, width: 616, height: 88, rx: 16, fill: 'rgba(239,68,68,0.2)', stroke: GEO.gold, 'stroke-width': 3 }, m3);
  T(m3, 0, -4, '2,090 ÷ 110 = **19 TIMES DENSER** than the average!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(m3, 0, 28, '95% of 110M = 104.5M people · 5% of 1M = 50,000 km²', { size: 19, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  /* ---------- Custom Australia Map ('aus') ---------- */
  const ausG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, ausG);
  T(ausG, 0, -194, 'CASE STUDY 2: AUSTRALIA — COASTAL CRESCENT', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const ax = -326, ay = -162;
  E('rect', { x: ax, y: ay, width: 376, height: 356, rx: 12, fill: '#BAE6FD', stroke: '#38BDF8', 'stroke-width': 2 }, ausG);
  // Australia continent silhouette
  E('polygon', { points: `${ax + 38},${ay + 132} ${ax + 32},${ay + 170} ${ax + 46},${ay + 244} ${ax + 72},${ay + 252} ${ax + 124},${ay + 236} ${ax + 168},${ay + 220} ${ax + 214},${ay + 228} ${ax + 248},${ay + 252} ${ax + 266},${ay + 276} ${ax + 318},${ay + 284} ${ax + 348},${ay + 272} ${ax + 364},${ay + 214} ${ax + 366},${ay + 162} ${ax + 340},${ay + 132} ${ax + 308},${ay + 104} ${ax + 298},${ay + 72} ${ax + 280},${ay + 42} ${ax + 266},${ay + 84} ${ax + 232},${ay + 92} ${ax + 212},${ay + 62} ${ax + 178},${ay + 50} ${ax + 150},${ay + 78} ${ax + 114},${ay + 96} ${ax + 76},${ay + 112}`, fill: '#FDE68A', stroke: '#334155', 'stroke-width': 2 }, ausG);
  // Tasmania
  E('ellipse', { cx: ax + 316, cy: ay + 314, rx: 14, ry: 10, fill: '#86EFAC', stroke: '#334155', 'stroke-width': 1.5 }, ausG);
  // Dense coastal crescent (SE + Perth)
  const ausCoast = E('polyline', { points: `${ax + 362},${ay + 186} ${ax + 356},${ay + 212} ${ax + 346},${ay + 242} ${ax + 328},${ay + 268} ${ax + 298},${ay + 276} ${ax + 272},${ay + 268} ${ax + 248},${ay + 252}`, fill: 'none', stroke: '#EF4444', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.85 }, ausG);
  const ausPerth = E('ellipse', { cx: ax + 54, cy: ay + 224, rx: 10, ry: 14, fill: '#EF4444', opacity: 0.85 }, ausG);
  // City labels (dots placed right on the coastline)
  [
    [360, 186, -14, 4, 'Brisbane', 'end'],
    [346, 238, -14, 4, 'Sydney', 'end'],
    [300, 276, -2, 22, 'Melbourne', 'middle'],
    [248, 252, -10, 18, 'Adelaide', 'end'],
    [54, 224, 14, -4, 'Perth', 'start'],
  ].forEach(([cx, cy, ox, oy, nm, anc]) => {
    E('circle', { cx: ax + cx, cy: ay + cy, r: 4.5, fill: '#0F172A', stroke: '#FFFFFF', 'stroke-width': 1.5 }, ausG);
    T(ausG, ax + cx + ox, ay + cy + oy, nm, { size: 15, weight: 800, anchor: anc, fill: '#0F172A', font: FB });
  });
  T(ausG, ax + 180, ay + 166, 'Arid Interior', { size: 18, weight: 800, anchor: 'middle', fill: '#92400E', font: FB });
  T(ausG, ax + 180, ay + 190, '(Outback)', { size: 16, weight: 700, anchor: 'middle', fill: '#92400E', font: FB });

  // Right stats column inside ausG (exact fitted boxes so zero overlap with map or frame!)
  const makeAusBox = (yy, big, sub1, sub2, stroke) => {
    const bg = G(ausG); tr(bg, 198, yy);
    E('rect', { x: -132, y: -74, width: 264, height: 148, rx: 18, fill: '#0E283D', stroke, 'stroke-width': 3.5 }, bg);
    T(bg, 0, -10, big, { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(bg, 0, 28, sub1, { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    T(bg, 0, 54, sub2, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  };
  makeAusBox(-68, '~85%', 'within 50 km', 'of the coast!', GEO.coral);
  makeAusBox(102, '3.5 / km²', '27M people ÷', '7.7M km² area', GEO.sky);

  /* ---------- Australia Why ('auswhy') ---------- */
  const ausWhyCard = geoCompare(d.fg,
    { title: 'PHYSICAL FACTORS', body: '• Arid **Outback**: hot, low & unreliable rain\n• South-east & south-west coasts: **milder & wetter**', col: GEO.amber },
    { title: 'HUMAN FACTORS', body: '• Settlers arrived by sea → **ports** like Sydney\n• Coastal cities hold **jobs, universities & services**', col: GEO.emerald },
    { w: 690 }
  );

  /* ---------- Brazil & Local Scale Singapore ('scale') ---------- */
  const scaleCard = geoCompare(d.fg,
    { title: 'NATIONAL: BRAZIL', body: '• Dense SE coast (**São Paulo, Rio**) — ports & industry\n• Sparse **Amazon**\n• **Brasília (1960)** built inland', col: GEO.amber },
    { title: 'LOCAL: SINGAPORE', body: '• Packed **HDB new towns**\n• Empty **Central Catchment Nature Reserve**, military land & **Pulau Ubin** by **planning**!', col: GEO.teal },
    { w: 690 }
  );

  /* ---------- Cumulative Causation Snowball ('snow') ---------- */
  const snowSteps = geoSteps(d.fg, 'CUMULATIVE CAUSATION (THE SNOWBALL EFFECT)', [
    'Water, flat land & ports spark an **early settlement**',
    'Settlement builds **roads, markets & trade**',
    'Jobs & universities attract **even more people**',
    'Later generations move for **human advantages**!',
  ], { w: 690, stroke: GEO.gold });

  /* ---------- Technology vs Nature ('tech') ---------- */
  const techG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, techG);
  T(techG, 0, -184, 'TECHNOLOGY SHIFTS THE BALANCE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const tBoxes = [
    [-162, -80, 'Dams & Irrigation', 'Egypt’s **Aswan High Dam (1970)** controls floods & stores water', GEO.sky],
    [162, -80, 'Air Conditioning', 'Keeps hot, humid **Singapore** comfortable year-round', GEO.emerald],
    [-162, 66, 'Desalination', 'Seawater → drinking water: **Dubai** & SG **Four National Taps**', GEO.teal],
    [162, 66, 'Physical Limits Remain!', 'Water shortages still restrict desert cities like **Las Vegas**!', GEO.coral],
  ].map(([bx, by, hd, bd, col]) => {
    const g = G(techG); tr(g, bx, by);
    E('rect', { x: -154, y: -62, width: 308, height: 124, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -28, hd, { size: 21, weight: 800, anchor: 'middle', fill: col });
    geoWrap(bd, 17, 280, FB, 700).forEach((ln, k) =>
      T(g, 0, 4 + k * 23, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB })
    );
    return g;
  });
  T(techG, 0, 186, 'Richer countries rely more on human factors — yet nature never vanishes!', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- PEEL + Judgement Exam Blueprint ('peel') ---------- */
  const peelSteps = geoSteps(d.fg, '6-MARK ANSWER BLUEPRINT: PEEL + JUDGEMENT', [
    '**P**oint — name a physical OR human factor',
    '**E**vidence — named place + real figure (e.g. Egypt 95%)',
    '**E**xplain — develop with **“so…”** / **“which means…”**',
    '**L**ink + **Judgement** — weigh BOTH & say which matters most!',
  ], { w: 690, stroke: GEO.emerald });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('egypt') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('egmath') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'shock' } } })
    .shot(at('aus') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('auswhy') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('scale') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('snow') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('tech') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'happy', rain: 0.6 } } })
    .shot(at('peel') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.94, mood: 'happy', clip: 1 } } });

  d.pop(bothCard, at('both') + 0.06, end('both') + 0.2, 775, 365);
  d.pop(egG, at('egypt') + 0.06, end('egypt') + 0.2, 775, 385);
  d.pop(egMathG, at('egmath') + 0.06, end('egmath') + 0.2, 785, 375);
  d.pop(ausG, at('aus') + 0.06, end('aus') + 0.2, 775, 385);
  d.pop(ausWhyCard, at('auswhy') + 0.06, end('auswhy') + 0.2, 775, 365);
  d.pop(scaleCard, at('scale') + 0.06, end('scale') + 0.2, 775, 365);
  d.pop(snowSteps, at('snow') + 0.06, end('snow') + 0.2, 775, 385);
  d.pop(techG, at('tech') + 0.06, end('tech') + 0.2, 775, 385);
  d.pop(peelSteps, at('peel') + 0.06, end('peel') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    op(m3, P(t, mid('egmath', 0.56), 0.35, pop));
    snowSteps.step(P(t, at('snow') + 0.1, end('snow') - at('snow') - 0.6, linear) * 4.5);
    tBoxes.forEach((b, i) => op(b, P(t, mid('tech', 0.08 + i * 0.2), 0.32, pop)));
    peelSteps.step(P(t, at('peel') + 0.1, end('peel') - at('peel') - 0.5, linear) * 4.5);
  };
});
