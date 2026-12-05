/* Scene 5: Describing patterns & using data.
   Custom animated Year 8 MRT Pedestrian Count bar chart (120, 95, 70, 88 anomaly, 40, 25; Marcus vs Siti TEA),
   3-panel distribution SVG (Clustered, Linear along river, Dispersed), John Snow 1854 Soho cholera map card,
   CLOCC hot-desert breakdown, Primary vs Secondary geoCompare, and Command Words cards. */
scene('patterns', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('atlas'); d.who('compass');

  /* ---------- Custom SVG: Year 8 MRT Pedestrian Bar Chart ('ped' & 'tea') ---------- */
  const pedG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, pedG);
  T(pedG, 0, -184, 'PEDESTRIANS COUNTED FROM MRT STATION (Year 8 Fieldwork)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Plot area on left side of pedG: x = -285..+45 (330 px), y = +130..-110 (240 px -> 0..120 => 2 px/person)
  const bx0 = -285, by0 = 130, bw = 330, bh = 240;
  [0, 50, 100].forEach(v => {
    const yy = by0 - v * 2;
    E('line', { x1: bx0, y1: yy, x2: bx0 + bw, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.5 }, pedG);
    T(pedG, bx0 - 12, yy + 6, String(v), { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  E('path', { d: `M${bx0},${by0 - bh} L${bx0},${by0} L${bx0 + bw},${by0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, pedG);

  const pedVals = [120, 95, 70, 88, 40, 25];
  const bars = pedVals.map((v, i) => {
    const rx = bx0 + 18 + i * 52, isAnom = i === 3;
    const r = E('rect', { x: rx, y: by0, width: 34, height: 0, rx: 4, fill: isAnom ? '#F87171' : '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, pedG);
    const valT = T(pedG, rx + 17, by0 - v * 2 - 10, String(v), { size: 19, weight: 800, anchor: 'middle', fill: isAnom ? '#FCA5A5' : '#FFE45C' });
    T(pedG, rx + 17, by0 + 24, 'S' + (i + 1), { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { r, valT, h: v * 2 };
  });
  T(pedG, bx0 + bw / 2, by0 + 54, 'Site (S1 = 0.2 km → S6 = 1.2 km)', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Dashed trend line (appears in 'tea')
  const trendL = E('line', { x1: bx0 + 25, y1: by0 - 224, x2: bx0 + 305, y2: by0 - 52, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, pedG);

  // Right-side panel inside pedG: switches from Marcus ('ped') to Siti TEA ('tea')
  const marcusG = G(pedG); tr(marcusG, 198, 4);
  E('rect', { x: -134, y: -120, width: 268, height: 240, rx: 16, fill: 'rgba(127,29,29,0.38)', stroke: '#EF4444', 'stroke-width': 3 }, marcusG);
  T(marcusG, 0, -76, 'MARCUS:', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(marcusG, 0, -32, '“It goes down.”', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(marcusG, 0, 26, 'No figures · No anomaly', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const mChip = chip(marcusG, '1 MARK MAX!', { size: 22, fill: '#DC2626', color: '#FFFFFF', padX: 16 }); tr(mChip, 0, 78);

  const teaG = G(pedG); tr(teaG, 198, 4);
  E('rect', { x: -138, y: -132, width: 276, height: 268, rx: 16, fill: 'rgba(6,78,59,0.38)', stroke: GEO.emerald, 'stroke-width': 3 }, teaG);
  T(teaG, 0, -96, 'SITI’S 3-MARK TEA:', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const teaRows = [
    ['**T** · Trend:', 'Falls with distance', '#FFE45C', -46],
    ['**E** · Evidence:', '120 (S1) → 25 (S6)', '#38BDF8', 22],
    ['**A** · Anomaly:', 'Site 4 = 88 (> S3: 70)', '#F87171', 90],
  ].map(([hd, bd, col, yy]) => {
    const rg = G(teaG); tr(rg, 0, yy);
    T(rg, -120, -4, hd, { size: 21, weight: 800, fill: '#FFFFFF', boldFill: col });
    T(rg, -120, 24, bd, { size: 20, weight: 700, fill: '#E2E8F0', font: FB });
    return rg;
  });

  /* ---------- Custom 3-Panel Distribution SVG ('dist') ---------- */
  const distG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, distG);
  T(distG, 0, -174, 'DESCRIBING A MAP DISTRIBUTION', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const drawDist = (ox, lbl, fn) => {
    const dg = G(distG); tr(dg, ox, -20);
    E('rect', { x: -96, y: -92, width: 192, height: 184, rx: 14, fill: '#0C2434', stroke: '#38BDF8', 'stroke-width': 2.5 }, dg);
    fn(dg);
    T(dg, 0, 124, lbl, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  };
  drawDist(-215, 'Clustered', g => {
    [[-16, -12], [6, -22], [18, -4], [-4, 8], [14, 18], [-22, 12], [-2, -26], [24, -18], [-12, 26], [6, 28]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 6, fill: '#FFE45C' }, g));
  });
  drawDist(0, 'Linear', g => {
    E('path', { d: 'M-82,24 C-32,-26 28,46 82,-16', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6 }, g);
    [[-68, 12], [-46, -4], [-22, -8], [2, 4], [24, 14], [46, 8], [68, -10], [-36, 10], [12, 22]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 5.5, fill: '#56D69B' }, g));
  });
  drawDist(215, 'Dispersed', g => {
    for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) E('circle', { cx: c * 56, cy: r * 52, r: 6, fill: '#C084FC' }, g);
  });
  T(distG, 0, 168, '**Dense** = many close together   ·   **Sparse** = very few spread thinly', { size: 23, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C' });

  /* ---------- John Snow 1854 ('snow') ---------- */
  const snowCard = geoCard(d.fg, '**John Snow’s Cholera Map (Soho, London · 1854):**\nDeaths plotted as dots **clustered** tightly around one water pump on **Broad Street** — solving the outbreak with a distribution map!', { w: 660, size: 28, tab: 'REAL-WORLD MAP', tabCol: '#DC2626', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- CLOCC Hot Deserts ('clocc') ---------- */
  const cloccCard = geoCard(d.fg, '**C**ontinents · **L**ines of latitude · **O**ceans\n**C**ountries · **C**ompass directions\n• Hot deserts: **15°–30° N/S** near the Tropics\n• **Sahara** (N Africa), Arabian, Thar, Australian\n• West coasts: **Atacama** (Pacific) & **Namib** (Atlantic)\n• None in Europe or right on the Equator!', { w: 710, size: 25, tab: 'CLOCC EXAMPLE', tabCol: '#D97706', stroke: GEO.amber, boldFill: '#FFE45C' });

  /* ---------- Primary vs Secondary Data ('data') ---------- */
  const cmpData = geoCompare(d.fg,
    { title: 'PRIMARY DATA', body: 'Collected by **YOU**\nPedestrian counts, surveys, field sketches\n+ Know exact method\n− Slow · smaller sample', col: GEO.emerald },
    { title: 'SECONDARY DATA', body: 'Collected by **OTHERS**\nSingapore Census 2020, UN figures, OneMap\n+ Wider area & time\n− May be out of date', col: GEO.sky },
    { w: 700 }
  );

  /* ---------- Command Words ('cmd1' & 'cmd2') ---------- */
  const cmd1Card = geoCard(d.fg, '**Identify / State:** short fact, no explanation\n**Describe:** patterns + figures (TEA / CLOCC) — **NO REASONS!**\n**Explain:** give reasons (because… this means…)\n**Suggest:** sensible reasons (e.g. bus stop / hawker centre at Site 4)', { w: 710, size: 26, tab: 'COMMAND WORDS 1', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });
  const cmd2Card = geoCard(d.fg, '**Compare:** similarities AND differences (whereas, higher than)\n**Evaluate / To what extent:** weigh up **both sides**, then make a **justified judgement**!', { w: 700, size: 28, tab: 'COMMAND WORDS 2', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('tea') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('dist') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('snow') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.06, mood: 'happy' } } })
    .shot(at('clocc') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('data') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('cmd1') - 0.05, { set: 'room', cast: { compass: { x: 215, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('cmd2') - 0.05, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.96, mood: 'happy' } } });

  d.pop(pedG, at('ped') + 0.05, end('tea') + 0.2, 775, 385);
  d.pop(distG, at('dist') + 0.06, end('dist') + 0.2, 775, 385);
  d.pop(snowCard, at('snow') + 0.06, end('snow') + 0.2, 785, 365);
  d.pop(cloccCard, at('clocc') + 0.06, end('clocc') + 0.2, 775, 375);
  d.pop(cmpData, at('data') + 0.06, end('data') + 0.2, 775, 375);
  d.pop(cmd1Card, at('cmd1') + 0.06, end('cmd1') + 0.2, 775, 370);
  d.pop(cmd2Card, at('cmd2') + 0.06, end('cmd2') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Pedestrian bars rise cleanly during 'ped'
    bars.forEach(({ r, valT, h }, i) => {
      const p = P(t, at('ped') + 0.1 + i * 0.14, 0.45, easeOut);
      attr(r, 'y', by0 - h * p);
      attr(r, 'height', h * p);
      op(valT, p);
    });
    const inTea = t >= at('tea') - 0.05;
    op(marcusG, inTea ? 0 : P(t, mid('ped', 0.58), 0.35, pop));
    op(teaG, inTea ? P(t, at('tea') + 0.08, 0.3, pop) : 0);
    op(trendL, inTea ? P(t, mid('tea', 0.18), 0.4, linear) : 0);
    teaRows.forEach((rg, i) => op(rg, inTea ? P(t, mid('tea', 0.18 + i * 0.26), 0.3, linear) : 0));
  };
});
