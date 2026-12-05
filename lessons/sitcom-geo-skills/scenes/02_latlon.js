/* Scene 2: Latitude & longitude.
   Custom animated world map with Equator (0°), Tropics of Cancer & Capricorn (23.5°N/S), Arctic & Antarctic
   Circles (66.5°N/S), Prime Meridian (0°, Greenwich 1884), Singapore/London/Sydney/Cairo pins, Place P vs Place Q
   distance comparison, 23.5° axial tilt card, 1° = 111 km calculation, converging poles warning, and 15°/hr UTC+8. */
scene('latlon', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('compass');

  /* ---------- Custom World Map Global Grid ---------- */
  const worldG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, worldG);
  // map rect: x = -335..+180 (width 515 => lon -180..+180), y = -182..+178 (height 360 => lat +90..-90)
  const mx = -335, my = -182, mw = 515, mh = 360;
  const lonX = lon => mx + (lon + 180) / 360 * mw;
  const latY = lat => my + (90 - lat) / 180 * mh;
  E('rect', { x: mx, y: my, width: mw, height: mh, rx: 8, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2 }, worldG);

  // subtle background graticule
  const bgP = G(worldG), bgM = G(worldG);
  [-60, -30, 0, 30, 60].forEach(la => E('line', { x1: mx, y1: latY(la), x2: mx + mw, y2: latY(la), stroke: '#7DD3FC', 'stroke-width': 1.2, opacity: 0.35 }, bgP));
  [-120, -60, 0, 60, 120].forEach(lo => E('line', { x1: lonX(lo), y1: my, x2: lonX(lo), y2: my + mh, stroke: '#C4B5FD', 'stroke-width': 1.2, opacity: 0.35 }, bgM));

  // stylised continents
  const conts = [
    // N America
    [[-165, 65], [-130, 70], [-60, 58], [-78, 25], [-98, 16], [-115, 32], [-145, 58]],
    // S America
    [[-80, 10], [-52, 5], [-35, -8], [-55, -35], [-70, -54], [-80, -18]],
    // Europe + Asia
    [[-10, 36], [10, 58], [45, 70], [135, 70], [165, 60], [135, 35], [104, 1], [78, 8], [48, 25], [28, 36]],
    // Africa
    [[-17, 15], [10, 36], [35, 30], [50, 12], [40, -12], [20, -35], [10, -5], [-16, 10]],
    // Australia
    [[114, -22], [142, -12], [154, -28], [146, -38], [116, -34]],
    // Antarctica
    [[-180, -72], [-90, -70], [0, -72], [90, -68], [180, -72], [180, -90], [-180, -90]],
  ];
  conts.forEach((pts, i) => {
    const dStr = 'M' + pts.map(([lo, la]) => `${lonX(lo).toFixed(1)},${latY(la).toFixed(1)}`).join(' L') + ' Z';
    E('path', { d: dStr, fill: i === 5 ? '#E0F2FE' : '#34D399', stroke: '#065F46', 'stroke-width': 1.2, opacity: 0.82 }, worldG);
  });

  // 6 key lines + right-hand labels
  const mkLat = (deg, col, dash, lbl, dy) => {
    const g = G(worldG), y = latY(deg);
    E('line', { x1: mx, y1: y, x2: mx + mw, y2: y, stroke: col, 'stroke-width': deg === 0 ? 3.5 : 2.5, 'stroke-dasharray': dash || null }, g);
    T(g, mx + mw + 10, y + (dy || 5), lbl, { size: 16, weight: 800, fill: col, font: FB });
    return g;
  };
  const lEq = mkLat(0, '#F87171', null, 'Equator 0°', 6);
  const lCan = mkLat(23.5, '#FBBF24', '7 4', 'Cancer 23.5°N', 5);
  const lCap = mkLat(-23.5, '#FBBF24', '7 4', 'Capricorn 23.5°S', 5);
  const lArc = mkLat(66.5, '#7DD3FC', '7 4', 'Arctic 66.5°N', 5);
  const lAnt = mkLat(-66.5, '#7DD3FC', '7 4', 'Antarctic 66.5°S', 5);

  const lPM = G(worldG);
  E('line', { x1: lonX(0), y1: my, x2: lonX(0), y2: my + mh, stroke: '#C084FC', 'stroke-width': 3.5 }, lPM);
  T(lPM, lonX(0), my - 12, 'Prime Meridian 0° (Greenwich, 1884)', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // longitude labels along bottom
  [[-180, '180°'], [-90, '90°W'], [0, '0°'], [90, '90°E'], [180, '180°']].forEach(([lo, txt]) => {
    T(worldG, lonX(lo), my + mh + 24, txt, { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  });

  // City pins ('write')
  const mkPin = (lo, la, name, col, dx, dy) => {
    const g = G(worldG), x = lonX(lo), y = latY(la);
    E('circle', { cx: x, cy: y, r: 7, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    const pill = chip(g, name, { size: 17, fill: 'rgba(10,28,44,0.92)', stroke: col, sw: 2, color: '#FFFFFF', padX: 9, h: 28 });
    tr(pill, x + dx, y + dy);
    return g;
  };
  const pSG = mkPin(104, 1, 'Singapore 1°N, 104°E', '#FFE45C', -40, 30);
  const pLon = mkPin(0, 51.5, 'London 51.5°N, 0°', '#E9D5FF', -68, -26);
  const pSyd = mkPin(151, -34, 'Sydney 34°S, 151°E', '#56D69B', -78, 28);
  const pCai = mkPin(31, 30, 'Cairo 30°N, 31°E', '#38BDF8', 76, -8);

  // Place P vs Place Q overlay ('pq')
  const pqG = G(worldG);
  const sgX = lonX(104), sgY = latY(1), pX = lonX(30), pY = latY(1), qX = lonX(104), qY = latY(40);
  const arcP = arrow(pqG, sgX, sgY, pX, pY, { color: '#F87171', width: 5, head: 15 });
  const arcQ = arrow(pqG, sgX, sgY, qX, qY, { color: '#56D69B', width: 5, head: 15 });
  E('circle', { cx: pX, cy: pY, r: 7, fill: '#F87171', stroke: '#FFFFFF', 'stroke-width': 2 }, pqG);
  E('circle', { cx: qX, cy: qY, r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, pqG);
  const lblP = chip(pqG, 'P (1°N, 30°E): 74° ≈ 8,200 km', { size: 18, fill: '#7F1D1D', stroke: '#F87171', sw: 2, padX: 10, h: 30 }); tr(lblP, (sgX + pX) / 2 - 14, pY + 26);
  const lblQ = chip(pqG, 'Q (40°N, 104°E): 39° ≈ 4,300 km ✓', { size: 18, fill: '#064E3B', stroke: '#56D69B', sw: 2, padX: 10, h: 30 }); tr(lblQ, qX - 64, qY - 26);

  /* ---------- Supporting Cards ---------- */
  const hookChip = chip(d.fg, 'LATitude lies FLAT (E–W)  ·  LONGitude is LONG (pole to pole)', { size: 23, fill: '#0F2B3C', stroke: GEO.gold, sw: 3, color: '#FFE45C' });
  const tiltCard = geoCard(d.fg, '**Why 23.5° and 66.5°?**\nEarth’s axis tilts **23.5°** → Tropics = midday Sun limit.\n**90° − 23.5° = 66.5°** → Arctic & Antarctic Circles (24-hr polar daylight)!', { w: 660, size: 28, tab: 'EARTH TILT', tabCol: '#D97706', stroke: GEO.amber, boldFill: '#FFE45C' });
  const distStat = geoStat(d.fg, '1° lat ≈ 111 km', 'Equator → Cancer: 23.5 × 111 = 2,608.5 ≈ 2,600 km', { w: 660, size: 52, tab: 'LATITUDE DISTANCE', tabCol: '#0F766E', stroke: GEO.emerald });
  const sgNote = geoCard(d.fg, '**Singapore:** just ~1.3° (**140–150 km**) north of the Equator → high midday Sun all year, **no winter**!', { w: 660, size: 27, stroke: GEO.gold, boldFill: '#FFE45C' });

  // Converging meridians diagram ('poles')
  const poleG = G(d.fg);
  E('rect', { x: -330, y: -205, width: 660, height: 410, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, poleG);
  T(poleG, 0, -154, 'LONGITUDE SHRINKS TOWARDS THE POLES!', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const gl = G(poleG); tr(gl, -140, 26);
  E('circle', { r: 122, fill: ball('#0EA5E9', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 3 }, gl);
  [-78, -38, 0, 38, 78].forEach(rx => E('ellipse', { cx: 0, cy: 0, rx: Math.abs(rx) || 1.5, ry: 122, fill: 'none', stroke: '#FDE047', 'stroke-width': 2.5 }, gl));
  E('line', { x1: -122, y1: 0, x2: 122, y2: 0, stroke: '#EF4444', 'stroke-width': 4 }, gl);
  E('circle', { cx: 0, cy: -122, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, gl);
  T(poleG, 145, -48, '**At Equator:**\n1° lon ≈ **111 km**', { size: 28, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', lh: 36 });
  T(poleG, 145, 58, '**At the Poles:**\nMeridians meet → **0 km!**', { size: 28, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F87171', lh: 36 });

  const timeStat = geoStat(d.fg, '15° = 1 hour', '360° ÷ 24 h = 15°/hr · Singapore (104°E) → UTC+8 since 1982', { w: 690, size: 54, tab: 'LONGITUDE & TIME', tabCol: '#6366F1', stroke: GEO.violet });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('lines') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('tilt') - 0.05, { conf: 'maya', cast: { maya: { x: 265, y: 455, s: 1.06, mood: 'happy', hand: 0.7 } } })
    .shot(at('write') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('dist') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pq') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('poles') - 0.05, { conf: 'compass', cast: { compass: { x: 265, y: 445, s: 1.06, mood: 'shock', spin: true } } })
    .shot(at('time') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.98, mood: 'smug' } } });

  d.pop(hookChip, at('latlon') + 0.08, end('latlon') + 0.2, 775, 650);
  d.pop(tiltCard, at('tilt') + 0.08, end('tilt') + 0.2, 785, 360);
  d.pop(distStat, at('dist') + 0.06, end('dist') + 0.2, 775, 290);
  d.pop(sgNote, mid('dist', 0.50), end('dist') + 0.2, 775, 515);
  d.pop(poleG, at('poles') + 0.06, end('poles') + 0.2, 785, 375);
  d.pop(timeStat, at('time') + 0.08, end('time') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    const w1 = win(t, at('need') - 0.05, end('lines') + 0.2, 0.22);
    const w2 = win(t, at('write') - 0.05, end('write') + 0.2, 0.22);
    const w3 = win(t, at('pq') - 0.05, end('pq') + 0.2, 0.22);
    const wVis = Math.max(w1, w2, w3);
    op(worldG, wVis);
    if (wVis > 0) {
      const shifted = t >= at('latlon') && t <= end('latlon') + 0.2;
      tr(worldG, 775, shifted ? 360 : 385, shifted ? 0.92 : 0.96);
      // highlight parallels / meridians in 'latlon'
      const hiLat = t >= at('latlon') && t < mid('latlon', 0.52);
      const hiLon = t >= mid('latlon', 0.52) && t <= end('latlon') + 0.2;
      op(bgP, hiLat ? 1 : 0.45);
      op(bgM, hiLon ? 1 : 0.45);
      // key lines appear from 'lines' onward
      const onLines = t >= at('lines');
      op(lEq, onLines ? P(t, mid('lines', 0.08), 0.3, linear) : 0);
      op(lCan, onLines ? P(t, mid('lines', 0.28), 0.3, linear) : 0);
      op(lCap, onLines ? P(t, mid('lines', 0.42), 0.3, linear) : 0);
      op(lArc, onLines ? P(t, mid('lines', 0.56), 0.3, linear) : 0);
      op(lAnt, onLines ? P(t, mid('lines', 0.64), 0.3, linear) : 0);
      op(lPM, onLines ? P(t, mid('lines', 0.78), 0.3, linear) : 0);
      // city pins in 'write'
      op(pSG, w2 > 0 ? P(t, mid('write', 0.16), 0.3, pop) : (w3 > 0 ? 1 : 0));
      op(pLon, w2 > 0 ? P(t, mid('write', 0.48), 0.3, pop) : 0);
      op(pSyd, w2 > 0 ? P(t, mid('write', 0.68), 0.3, pop) : 0);
      op(pCai, w2 > 0 ? P(t, mid('write', 0.84), 0.3, pop) : 0);
      // P vs Q in 'pq'
      op(pqG, w3);
      if (w3 > 0) {
        arcP.set(P(t, mid('pq', 0.15), 0.7, easeOut));
        arcQ.set(P(t, mid('pq', 0.52), 0.7, easeOut));
        op(lblP, P(t, mid('pq', 0.22), 0.35, linear));
        op(lblQ, P(t, mid('pq', 0.58), 0.35, linear));
      }
    }
  };
});
