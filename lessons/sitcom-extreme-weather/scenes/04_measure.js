/* Scene 4: Measuring the weather.
   Illustrated Stevenson Screen diagram (white, louvred, 1.25 m above grass), HERO 6-Instrument Illustrated Weather Station SVG
   (thermometer, hygrometer, rain gauge 30 cm, barometer ~1013 hPa, spinning-cup anemometer 10 m, wind vane), Wind-Vane
   birthplace confessional buster, Himawari Satellite (36,000 km) + Weather Radar SVG, Priya's 7-day rain gauge bar chart
   (Total 76 mm, Mean 10.9 mm, COUNT 0 mm DAYS! stamp), and Range/Median/Anomaly card. */
scene('measure', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas');

  /* ---------- Illustrated Stevenson Screen ('screen') ---------- */
  const scrG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, scrG);
  T(scrG, 0, -184, 'STEVENSON SCREEN (FAIR AIR TEMPERATURE)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left illustration: white louvred box on legs over grass
  const ill = G(scrG); tr(ill, -196, 22);
  E('rect', { x: -112, y: 122, width: 224, height: 22, rx: 6, fill: '#22C55E', opacity: 0.85 }, ill);
  T(ill, 0, 166, 'Grass surface', { size: 18, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  // Legs
  E('line', { x1: -44, y1: -14, x2: -44, y2: 122, stroke: '#E2E8F0', 'stroke-width': 8 }, ill);
  E('line', { x1: 44, y1: -14, x2: 44, y2: 122, stroke: '#E2E8F0', 'stroke-width': 8 }, ill);
  // Slatted white box + double pitched roof
  E('rect', { x: -60, y: -116, width: 120, height: 102, rx: 6, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3.5 }, ill);
  E('polygon', { points: '-76,-116 0,-152 76,-116', fill: '#FFFFFF', stroke: '#94A3B8', 'stroke-width': 3.5 }, ill);
  for (let ly = -98; ly <= -26; ly += 14) E('line', { x1: -46, y1: ly, x2: 46, y2: ly, stroke: '#64748B', 'stroke-width': 3 }, ill);
  // 1.25 m height arrow
  E('line', { x1: 76, y1: -64, x2: 76, y2: 120, stroke: '#FFE45C', 'stroke-width': 3 }, ill);
  E('path', { d: 'M69,-54 L76,-66 L83,-54 M69,110 L76,122 L83,110', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, ill);
  T(ill, 88, 34, '1.25 m', { size: 19, weight: 800, fill: '#FFE45C' });
  // Right checklist callouts (plenty of horizontal breathing room!)
  const scrPts = [
    ['**WHITE** exterior', 'Reflects direct Sun (won’t heat up)', GEO.sky],
    ['**LOUVRED** sides', 'Slatted walls let air flow freely', GEO.emerald],
    ['**1.25 m** over grass', 'Away from ground & wall heat', GEO.amber],
  ];
  scrPts.forEach(([head, sub, col], i) => {
    const r = G(scrG); tr(r, 152, -78 + i * 102);
    E('rect', { x: -162, y: -40, width: 324, height: 84, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -144, -8, head, { size: 22, weight: 800, fill: '#FFFFFF', boldFill: col });
    T(r, -144, 24, sub, { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
  });

  /* ---------- HERO: 6-Instrument Illustrated Weather Station Grid ('temp_hum', 'rain_bar', 'wind') ---------- */
  const kitG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, kitG);
  T(kitG, 0, -200, 'SIX STANDARD WEATHER INSTRUMENTS', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // 2 rows × 3 cols of 212×194 tiles
  const tileSpec = [
    [-226, -74, 'Thermometer', 'Temperature (°C)', 'Max–min · in shade', GEO.coral],
    [0, -74, 'Hygrometer', 'Humidity (%)', 'Wet & dry bulbs', GEO.violet],
    [226, -74, 'Rain gauge', 'Rainfall (mm)', 'Open · rim 30 cm up', GEO.sky],
    [-226, 132, 'Barometer', 'Air pressure (hPa)', 'Avg ~1013 · ↓ = rain', GEO.amber],
    [0, 132, 'Anemometer', 'Wind speed (km/h)', 'Spinning cups · 10 m', GEO.emerald],
    [226, 132, 'Wind vane', 'Wind direction', 'Points INTO wind!', GEO.gold],
  ];
  const tileRects = [];
  let baroNeedle = null, anemoCups = null;

  tileSpec.forEach(([tx, ty, name, meas, tip, col], idx) => {
    const tg = G(kitG); tr(tg, tx, ty);
    const box = E('rect', { x: -102, y: -92, width: 204, height: 186, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, tg);
    tileRects.push({ box, tg, col });
    // Mini custom SVG icon centered at (0, -34)
    const ic = G(tg); tr(ic, 0, -34);
    if (idx === 0) {
      // Thermometer
      E('rect', { x: -7, y: -38, width: 14, height: 52, rx: 7, fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 2 }, ic);
      E('circle', { cx: 0, cy: 18, r: 13, fill: '#EF4444', stroke: '#64748B', 'stroke-width': 2 }, ic);
      E('rect', { x: -3.5, y: -20, width: 7, height: 34, rx: 3, fill: '#EF4444' }, ic);
    } else if (idx === 1) {
      // Hygrometer (wet & dry bulb pair)
      [-18, 18].forEach((bx, k) => {
        E('rect', { x: bx - 5, y: -34, width: 10, height: 46, rx: 5, fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 1.8 }, ic);
        E('circle', { cx: bx, cy: 16, r: 9, fill: k === 0 ? '#38BDF8' : '#FB923C', stroke: '#64748B', 'stroke-width': 1.8 }, ic);
      });
      E('path', { d: 'M-26,24 Q-18,32 -10,24', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, ic);
    } else if (idx === 2) {
      // Rain gauge (funnel + cylinder + 30 cm ground line)
      E('line', { x1: -44, y1: 22, x2: 44, y2: 22, stroke: '#94A3B8', 'stroke-width': 2 }, ic);
      E('rect', { x: -16, y: -14, width: 32, height: 40, fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 2 }, ic);
      E('polygon', { points: '-24,-28 24,-28 10,-12 -10,-12', fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 2 }, ic);
      E('rect', { x: -8, y: 4, width: 16, height: 18, fill: '#38BDF8' }, ic);
      E('path', { d: 'M-12,-42 L-14,-34 M0,-44 L-2,-36 M12,-42 L10,-34', stroke: '#38BDF8', 'stroke-width': 2.5 }, ic);
    } else if (idx === 3) {
      // Barometer dial
      E('circle', { r: 32, fill: '#F8FAFC', stroke: '#475569', 'stroke-width': 3 }, ic);
      T(ic, -18, 12, 'L', { size: 13, weight: 800, anchor: 'middle', fill: '#EF4444' });
      T(ic, 18, 12, 'H', { size: 13, weight: 800, anchor: 'middle', fill: '#0284C7' });
      baroNeedle = E('line', { x1: 0, y1: 4, x2: 0, y2: -22, stroke: '#DC2626', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, ic);
      E('circle', { r: 4, fill: '#1E293B' }, ic);
    } else if (idx === 4) {
      // Anemometer spinning cups
      E('line', { x1: 0, y1: -10, x2: 0, y2: 28, stroke: '#CBD5E1', 'stroke-width': 4 }, ic);
      anemoCups = G(ic); tr(anemoCups, 0, -10);
      E('line', { x1: -32, y1: 0, x2: 32, y2: 0, stroke: '#E2E8F0', 'stroke-width': 3.5 }, anemoCups);
      E('circle', { cx: -32, cy: 0, r: 9, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, anemoCups);
      E('circle', { cx: 32, cy: 0, r: 9, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, anemoCups);
      E('circle', { cx: 0, cy: 0, r: 5, fill: '#FFE45C' }, anemoCups);
    } else {
      // Wind vane pointing INTO wind from left
      E('line', { x1: 0, y1: -12, x2: 0, y2: 28, stroke: '#CBD5E1', 'stroke-width': 4 }, ic);
      E('line', { x1: -32, y1: -12, x2: 32, y2: -12, stroke: '#FFE45C', 'stroke-width': 4 }, ic);
      E('polygon', { points: '-38,-12 -22,-20 -22,-4', fill: '#FFE45C' }, ic);
      E('polygon', { points: '22,-12 38,-22 44,-22 44,-2 38,-2', fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.5 }, ic);
    }
    T(tg, 0, 26, name, { size: 21, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 52, meas, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(tg, 0, 76, tip, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });

  /* ---------- Wind Vane Birthplace Confessional ('vane_trap') ---------- */
  const vaneG = G(d.fg);
  E('rect', { x: -335, y: -195, width: 670, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, vaneG);
  T(vaneG, 0, -144, 'THE VANE FACES THE WIND’S BIRTHPLACE!', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Animated incoming NE wind arrows -> hitting broad tail -> arrowhead faces NE!
  const vArr1 = arrow(vaneG, 210, -76, 85, -20, { color: '#38BDF8', width: 6, head: 16 });
  const vArr2 = arrow(vaneG, 230, -28, 105, 28, { color: '#38BDF8', width: 6, head: 16 });
  T(vaneG, 195, -92, 'Wind blows FROM NE', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Big compass vane icon in center-left
  const bigV = G(vaneG); tr(bigV, -75, 10, 1, -24);
  E('line', { x1: -100, y1: 0, x2: 100, y2: 0, stroke: '#FFE45C', 'stroke-width': 9, 'stroke-linecap': 'round' }, bigV);
  E('polygon', { points: '115,0 76,-22 76,22', fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 3 }, bigV);
  E('polygon', { points: '-72,0 -116,-28 -132,-28 -132,28 -116,28', fill: '#38BDF8', stroke: '#0A2233', 'stroke-width': 3 }, bigV);
  T(vaneG, 0, 118, '**North-easterly** = blows **FROM** the north-east (arrow points **NE**!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(vaneG, 0, 156, 'Broad tail is pushed downwind, swinging the arrowhead into the wind', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* ---------- Satellite (Himawari) + Weather Radar ('remote') ---------- */
  const remG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, remG);
  T(remG, 0, -178, 'BIG-PICTURE TOOLS: SATELLITES & RADAR', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left panel: Geostationary Satellite (Himawari)
  const satB = G(remG); tr(satB, -165, 16);
  E('rect', { x: -152, y: -154, width: 304, height: 318, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: GEO.sky, 'stroke-width': 3 }, satB);
  T(satB, 0, -118, 'SATELLITES', { size: 23, weight: 800, anchor: 'middle', fill: GEO.sky });
  // Satellite art
  E('rect', { x: -20, y: -92, width: 40, height: 30, rx: 4, fill: '#FACC15', stroke: '#0F172A', 'stroke-width': 2 }, satB);
  E('rect', { x: -82, y: -86, width: 58, height: 18, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, satB);
  E('rect', { x: 24, y: -86, width: 58, height: 18, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, satB);
  E('path', { d: 'M-18,-56 L-62,10 M18,-56 L62,10', stroke: '#7DD3FC', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, satB);
  E('ellipse', { cx: 0, cy: 14, rx: 66, ry: 18, fill: '#E2E8F0', opacity: 0.85 }, satB);
  T(satB, 0, 74, 'Japan’s **Himawari**\n**36,000 km** up\nCloud photos every\nfew minutes!', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 26 });

  // Right panel: Weather Radar
  const radB = G(remG); tr(radB, 165, 16);
  E('rect', { x: -152, y: -154, width: 304, height: 318, rx: 16, fill: 'rgba(20,52,74,0.88)', stroke: GEO.emerald, 'stroke-width': 3 }, radB);
  T(radB, 0, -118, 'WEATHER RADAR', { size: 23, weight: 800, anchor: 'middle', fill: GEO.emerald });
  // Dome + raincloud + expanding radio rings
  E('path', { d: 'M-82,18 A22,22 0 0,1 -38,18 Z', fill: '#F8FAFC', stroke: '#475569', 'stroke-width': 2.5 }, radB);
  E('rect', { x: -94, y: 18, width: 68, height: 10, rx: 3, fill: '#475569' }, radB);
  E('path', { d: 'M24,-54 Q8,-54 12,-72 Q22,-90 48,-88 Q74,-88 80,-66 Q94,-64 92,-48 Q90,-36 74,-36 L26,-36 Z', fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, radB);
  const pulse1 = E('path', { d: 'M-34,-6 A42,42 0 0,1 -6,-34', fill: 'none', stroke: '#56D69B', 'stroke-width': 4, 'stroke-linecap': 'round' }, radB);
  const pulse2 = E('path', { d: 'M-22,-18 A62,62 0 0,1 14,-50', fill: 'none', stroke: '#56D69B', 'stroke-width': 4, 'stroke-linecap': 'round' }, radB);
  T(radB, 0, 74, 'Radio pulses bounce\noff **raindrops**\nTracks Singapore\n**squalls** live!', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#56D69B', font: FB, lh: 26 });

  /* ---------- Priya's 7-Day Rain Gauge Chart ('priya') ---------- */
  const priG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, priG);
  T(priG, 0, -190, 'PRIYA’S SCHOOL RAIN GAUGE (READ AT 09:00 DAILY)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  const px0 = -270, py0 = 64, pw = 540, ph = 200;
  E('rect', { x: px0, y: py0 - ph, width: pw, height: ph, fill: 'rgba(12,36,52,0.75)', stroke: '#334155', 'stroke-width': 2 }, priG);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const mm = [0, 12, 35, 4, 0, 18, 7];
  const priBars = mm.map((val, i) => {
    const bx = px0 + 22 + i * 74;
    const h = (val / 40) * ph;
    const col = val === 35 ? '#F59E0B' : (val === 0 ? '#EF4444' : '#38BDF8');
    const bar = E('rect', { x: bx, y: py0 - Math.max(h, 4), width: 44, height: Math.max(h, 4), rx: 5, fill: col, opacity: val === 0 ? 0.5 : 0.9 }, priG);
    T(priG, bx + 22, py0 + 26, days[i], { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(priG, bx + 22, py0 - Math.max(h, 4) - 8, String(val), { size: 18, weight: 800, anchor: 'middle', fill: val === 0 ? '#FCA5A5' : '#FFE45C' });
    return { bar, h: Math.max(h, 4) };
  });
  T(priG, 0, 134, 'Total: 0+12+35+4+0+18+7 = **76 mm**', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(priG, 0, 174, 'Mean = **76 ÷ 7 = 10.9 mm**  (all 7 days count!)', { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#56D69B' });
  const zeroStamp = geoStamp(priG, 'COUNT 0 mm DAYS!', '#EF4444'); tr(zeroStamp, 155, -80, 0.62);

  /* ---------- Range, Median & Anomaly ('range_anom') ---------- */
  const anomCard = geoCard(d.fg, '**PRIYA’S DATA SUMMARY:**\n• **Range** = highest − lowest = 35 − 0 = **35 mm**\n• **Median** (ordered: 0, 0, 4, **7**, 12, 18, 35) = **7 mm**\n• **Anomaly:** an odd reading that doesn’t fit — drags the mean! Check if it’s a **real squall** or a **leaf in the funnel**.', { w: 700, size: 25, tab: 'RANGE, MEDIAN & ANOMALY', tabCol: '#D97706', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('temp_hum') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('rain_bar') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('wind') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('vane_trap') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.06, mood: 'happy', spin: true } } })
    .shot(at('remote') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('priya') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('range_anom') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } });

  d.pop(scrG, at('screen') + 0.06, end('screen') + 0.2, 775, 380);
  d.pop(kitG, at('temp_hum') + 0.06, end('wind') + 0.2, 775, 385);
  d.pop(vaneG, at('vane_trap') + 0.06, end('vane_trap') + 0.2, 780, 365);
  d.pop(remG, at('remote') + 0.06, end('remote') + 0.2, 775, 380);
  d.pop(priG, at('priya') + 0.06, end('priya') + 0.2, 775, 385);
  d.pop(anomCard, at('range_anom') + 0.06, end('range_anom') + 0.25, 775, 360);

  return t => {
    d.upd(t);
    // Highlight active pair of instruments across temp_hum (0,1), rain_bar (2,3), wind (4,5)
    const activeSet = t < at('rain_bar') ? [0, 1] : (t < at('wind') ? [2, 3] : [4, 5]);
    tileRects.forEach(({ box, tg, col }, i) => {
      const on = activeSet.includes(i);
      attr(box, 'stroke-width', on ? 4.5 : 2);
      attr(box, 'fill', on ? 'rgba(30,74,102,0.95)' : 'rgba(14,38,56,0.72)');
      op(tg, on ? 1 : 0.62);
    });
    if (baroNeedle) baroNeedle.setAttribute('transform', `rotate(${(Math.sin(t * 2.4) * 32 - 12).toFixed(1)})`);
    if (anemoCups) tr(anemoCups, 0, -10, 1, (t * 240) % 360);
    // Radar pulses
    const rph = (t * 1.4) % 1;
    op(pulse1, Math.sin(rph * Math.PI));
    op(pulse2, Math.sin(((rph + 0.45) % 1) * Math.PI));
    // Wind vane arrows
    const pv = P(t, at('vane_trap') + 0.1, 0.7, easeOut);
    vArr1.set(pv); vArr2.set(pv);
    // Priya rain bars + stamp
    priBars.forEach((b, i) => {
      const pb = P(t, mid('priya', 0.12 + i * 0.06), 0.45, easeOut);
      const hh = b.h * pb;
      attr(b.bar, 'y', py0 - hh); attr(b.bar, 'height', hh);
    });
    zeroStamp.set(P(t, mid('priya', 0.72), 0.35, linear));
  };
});
