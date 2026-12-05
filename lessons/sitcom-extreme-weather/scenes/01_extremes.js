/* Scene 1: Extreme weather & Singapore.
   Dubai vs London 35 °C + 2003 European heatwave, Rising vs Sinking Air geoCompare, custom World Extreme Weather Map SVG
   (5–30° N/S storm bands + 5° Equator gap + 6 numbered hotspots), Singapore climate & monsoon cause, 4-season monsoon calendar,
   Sumatra squall diagram, Wei Ling's animated July station chart (15 -> 62 km/h, 49 mm), and Singapore flash floods & PUB tank. */
scene('extremes', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('monsoon'); d.who('compass');

  /* ---------- Definition + Dubai vs London 35 °C ('def') ---------- */
  const defG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, defG);
  T(defG, 0, -178, 'EXTREME WEATHER DEPENDS ON PLACE & SEASON', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Dubai vs London boxes
  const mkBox = (ox, title, big, desc, col) => {
    const b = G(defG); tr(b, ox, -34);
    E('rect', { x: -148, y: -104, width: 296, height: 196, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -68, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -12, big, { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(b, 0, 34, desc, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });
    return b;
  };
  mkBox(-162, 'DUBAI (SUMMER)', '35 °C', 'Ordinary sunny\nafternoon ✓', GEO.sky);
  mkBox(162, 'LONDON (SUMMER)', '35 °C', 'Dangerous\nheatwave! ✗', GEO.coral);
  E('rect', { x: -310, y: 92, width: 620, height: 102, rx: 16, fill: 'rgba(127,29,29,0.52)', stroke: '#F87171', 'stroke-width': 3 }, defG);
  T(defG, 0, 134, '2003 European Heatwave (blocking high)', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(defG, 0, 170, 'Estimated **over 70,000** extra deaths — many elderly alone', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* ---------- Rising vs Sinking Air ('engine') ---------- */
  const engCmp = geoCompare(d.fg,
    { title: 'RISING AIR (LOW)', body: 'Air **rises**, expands & cools\nWater vapour condenses\n→ **Clouds, storms & floods**', col: GEO.sky },
    { title: 'SINKING AIR (HIGH)', body: 'Air **sinks**, warms & dries\nClouds cannot form\n→ **Heatwaves & droughts**', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- Custom World Extreme Weather Map SVG ('types') ---------- */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -196, 'GLOBAL EXTREME WEATHER ZONES', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // map canvas: x = -325..+325 (650), y = -168..+78 (246)
  const mx = -325, my = -168, mw = 650, mh = 246;
  E('rect', { x: mx, y: my, width: mw, height: mh, rx: 8, fill: '#0C3550', stroke: '#38BDF8', 'stroke-width': 2 }, mapG);
  // 5-30° N & S tropical storm bands (Equator at my + 132)
  const eqY = my + 132;
  E('rect', { x: mx + 2, y: eqY - 62, width: mw - 4, height: 48, fill: 'rgba(239,68,68,0.34)' }, mapG);
  E('rect', { x: mx + 2, y: eqY + 14, width: mw - 4, height: 48, fill: 'rgba(239,68,68,0.34)' }, mapG);
  // Simplified continents
  const conts = [
    `M${mx + 38},${my + 22} Q${mx + 125},${my + 12} ${mx + 200},${my + 52} Q${mx + 185},${my + 100} ${mx + 145},${my + 116} Q${mx + 95},${my + 84} ${mx + 38},${my + 46} Z`, // N America
    `M${mx + 168},${my + 130} Q${mx + 225},${my + 132} ${mx + 245},${my + 184} Q${mx + 215},${my + 232} ${mx + 188},${my + 230} Q${mx + 165},${my + 184} ${mx + 168},${my + 130} Z`, // S America
    `M${mx + 295},${my + 24} Q${mx + 440},${my + 10} ${mx + 605},${my + 32} Q${mx + 585},${my + 96} ${mx + 495},${my + 120} Q${mx + 405},${my + 102} ${mx + 305},${my + 88} Z`, // Eurasia
    `M${mx + 298},${my + 92} Q${mx + 385},${my + 94} ${mx + 408},${my + 145} Q${mx + 378},${my + 216} ${mx + 338},${my + 210} Q${mx + 295},${my + 158} ${mx + 298},${my + 92} Z`, // Africa
    `M${mx + 518},${my + 158} Q${mx + 592},${my + 150} ${mx + 610},${my + 198} Q${mx + 566},${my + 226} ${mx + 518},${my + 202} Z`, // Australia
  ];
  conts.forEach(dStr => E('path', { d: dStr, fill: '#4ADE80', opacity: 0.72, stroke: '#15803D', 'stroke-width': 1.5 }, mapG));
  // Latitude lines
  E('line', { x1: mx, y1: eqY, x2: mx + mw, y2: eqY, stroke: '#FFE45C', 'stroke-width': 2.2, 'stroke-dasharray': '7 4' }, mapG);
  T(mapG, mx + mw - 10, eqY - 6, 'Equator (5° calm strip)', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
  T(mapG, mx + 10, eqY - 46, '30°N', { size: 15, weight: 700, fill: '#FCA5A5', font: FB });
  T(mapG, mx + 10, eqY + 56, '30°S', { size: 15, weight: 700, fill: '#FCA5A5', font: FB });
  // Numbered hotspot markers
  const spots = [
    [mx + 145, my + 66, '1'],  // Tornado Alley USA
    [mx + 340, my + 108, '2'], // Sandstorms Sahara
    [mx + 392, my + 136, '3'], // Drought Horn of Africa
    [mx + 325, my + 54, '4'],  // Heatwave Europe
    [mx + 185, my + 38, '5'],  // Blizzards Canada / Russia
    [mx + 505, my + 130, '6'], // Singapore squalls / floods
  ].map(([sx, sy, n]) => {
    const sg = G(mapG); tr(sg, sx, sy);
    E('circle', { r: 12, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2.5 }, sg);
    T(sg, 0, 5, n, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return sg;
  });
  // Clean 2-column × 3-row legend below map (zero overlap!)
  const leg = [
    ['1 Tornadoes (USA, Bangladesh)', '4 Heatwaves (blocking high)'],
    ['2 Sandstorms (Sahara, Gobi)', '5 Blizzards (Canada, Russia)'],
    ['3 Drought (Sahel, Horn, Aus, CA)', '6 Squalls & flash floods (SG)'],
  ];
  leg.forEach((row, r) => row.forEach((txt, c) => {
    T(mapG, -322 + c * 336, 108 + r * 28, txt, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  }));
  E('rect', { x: -322, y: 196, width: 20, height: 14, fill: 'rgba(239,68,68,0.65)', stroke: '#F87171', 'stroke-width': 1.5 }, mapG);
  T(mapG, -292, 209, 'Pink bands = Tropical storm zones (5–30° N & S of Equator)', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });

  /* ---------- Singapore Climate & Monsoon Cause ('sg') ---------- */
  const sgStat = geoCard(d.fg, '**SINGAPORE (1.3° N):**\n• Hot and wet all year — **2,100–2,500 mm** rain/year (well over **2,000 mm**), no true dry season.\n• **Monsoons** = winds that **reverse direction** seasonally because land heats and cools faster than sea!', { w: 690, size: 26, tab: 'EQUATORIAL CLIMATE', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- Singapore 4-Season Monsoon Calendar ('monsoon') ---------- */
  const calG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, calG);
  T(calG, 0, -178, 'SINGAPORE’S FOUR MONSOON SEASONS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const seasons = [
    [-165, -62, 'NORTHEAST MONSOON', 'Dec – early Mar', 'Wet Dec–Jan (heavy rain)\nDrier & breezy Feb–Mar', GEO.sky],
    [165, -62, 'INTER-MONSOON 1', 'Late Mar – May', 'Light, variable winds\nHot · afternoon storms', GEO.amber],
    [-165, 108, 'SOUTHWEST MONSOON', 'Jun – Sep', 'Drier overall\n**Sumatra squalls!**', GEO.emerald],
    [165, 108, 'INTER-MONSOON 2', 'Oct – Nov', 'Light, variable winds\nAfternoon / evening storms', GEO.violet],
  ].map(([tx, ty, title, months, desc, col]) => {
    const cg = G(calG); tr(cg, tx, ty);
    E('rect', { x: -152, y: -74, width: 304, height: 148, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -40, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -10, months, { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(cg, 0, 24, desc, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#56D69B', font: FB, lh: 26 });
    return cg;
  });

  /* ---------- Sumatra Squall Formation ('squall') ---------- */
  const sqCard = geoCard(d.fg, '**SUMATRA SQUALLS (Apr–Nov):**\n• Night land breezes off Sumatra & Malay Peninsula meet over the **Strait of Malacca**.\n• A line of thunderclouds sweeps east, hitting Singapore **before dawn** with **40–80 km/h** gusts & heavy rain!', { w: 690, size: 26, tab: 'PRE-DAWN LINE OF STORMS', tabCol: '#6366F1', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- Wei Ling's July Station Animated Chart ('weiling') ---------- */
  const wlG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, wlG);
  T(wlG, 0, -190, 'WEI LING’S WEATHER STATION (JULY SQUALL)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const gx = -225, gy = 95, gw = 450, gh = 225;
  E('rect', { x: gx, y: gy - gh, width: gw, height: gh, fill: 'rgba(12,36,52,0.75)', stroke: '#334155', 'stroke-width': 2 }, wlG);
  const times = ['04:30', '05:00', '05:30', '06:00', '06:30', '07:00'];
  const gusts = [8, 15, 62, 41, 20, 10]; // max 70 km/h
  const rains = [0, 0, 18, 24, 6, 1];    // max 30 mm
  // Y axis ticks: Left gust (km/h), Right rain (mm)
  [0, 35, 70].forEach(v => {
    const yy = gy - (v / 70) * gh;
    E('line', { x1: gx, y1: yy, x2: gx + gw, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.2 }, wlG);
    T(wlG, gx - 10, yy + 6, String(v), { size: 17, weight: 700, anchor: 'end', fill: '#FCA5A5', font: FB });
  });
  [0, 15, 30].forEach(v => {
    const yy = gy - (v / 30) * gh;
    T(wlG, gx + gw + 10, yy + 6, String(v), { size: 17, weight: 700, anchor: 'start', fill: '#7DD3FC', font: FB });
  });
  T(wlG, gx - 68, gy - gh / 2, 'Gust\nkm/h', { size: 18, weight: 800, anchor: 'middle', fill: '#F87171', lh: 22 });
  T(wlG, gx + gw + 68, gy - gh / 2, 'Rain\nmm', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', lh: 22 });

  const wlBars = rains.map((r, i) => {
    const bx = gx + 28 + i * 72;
    T(wlG, bx + 16, gy + 26, times[i], { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    const h = (r / 30) * gh;
    return { el: E('rect', { x: bx, y: gy - h, width: 32, height: h, rx: 4, fill: '#38BDF8', opacity: 0.85 }, wlG), h };
  });
  const gustPts = gusts.map((gVal, i) => [gx + 44 + i * 72, gy - (gVal / 70) * gh]);
  const gustLine = E('path', {
    d: 'M' + gustPts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#F87171', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, wlG);
  const gustPeak = chip(wlG, '15 → 62 km/h (+47!)', { size: 19, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, padX: 12, h: 34 });
  tr(gustPeak, gustPts[2][0] + 64, gustPts[2][1] - 28);
  const rainSum = T(wlG, 0, 174, 'Peak rain: **24 mm** (06:00)  ·  Total: 0+0+18+24+6+1 = **49 mm**', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* ---------- Singapore Flash Floods & PUB ('flood') ---------- */
  const floodCard = geoCard(d.fg, '**SINGAPORE FLASH FLOODS:**\n• Intense rain + **concrete & tarmac** (water cannot soak in) → fast runoff overwhelms drains.\n• Famous example: **Orchard Road (June 2010)**.\n• **PUB response:** wider drains + underground **Stamford Detention Tank** + phone alerts.', { w: 690, size: 25, tab: 'CONCRETE → RUNOFF', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('engine') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('types') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('sg') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('monsoon') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'happy', rain: 0.8 } } })
    .shot(at('squall') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('weiling') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('flood') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } });

  d.pop(defG, at('def') + 0.06, end('def') + 0.2, 775, 375);
  d.pop(engCmp, at('engine') + 0.06, end('engine') + 0.2, 775, 360);
  d.pop(mapG, at('types') + 0.06, end('types') + 0.2, 775, 385);
  d.pop(sgStat, at('sg') + 0.06, end('sg') + 0.2, 775, 355);
  d.pop(calG, at('monsoon') + 0.06, end('monsoon') + 0.2, 775, 380);
  d.pop(sqCard, at('squall') + 0.06, end('squall') + 0.2, 775, 355);
  d.pop(wlG, at('weiling') + 0.06, end('weiling') + 0.2, 775, 385);
  d.pop(floodCard, at('flood') + 0.06, end('flood') + 0.25, 775, 360);

  return t => {
    d.upd(t);
    spots.forEach((sg, i) => op(sg, P(t, mid('types', 0.1 + i * 0.12), 0.28, pop)));
    seasons.forEach((cg, i) => op(cg, P(t, mid('monsoon', 0.06 + i * 0.2), 0.3, pop)));
    const pGust = P(t, mid('weiling', 0.12), 1.4, easeOut);
    attr(gustLine, 'stroke-dashoffset', (1 - pGust).toFixed(4));
    op(gustPeak, P(t, mid('weiling', 0.42), 0.35, pop));
    wlBars.forEach((b, i) => {
      const pb = P(t, mid('weiling', 0.45 + i * 0.05), 0.4, easeOut);
      const hh = b.h * pb;
      attr(b.el, 'y', gy - hh); attr(b.el, 'height', hh);
    });
    op(rainSum, P(t, mid('weiling', 0.68), 0.35, linear));
  };
});
