/* Scene 1: Difficulties of living & permafrost.
   3-extreme overview, 6 big difficulties grid, SHOWPIECE animated Permafrost-Stilts House Cutaway
   (Built on ground vs Built on piles in Iqaluit, Nunavut), Trans-Alaska Pipeline callout,
   worked Desert Diurnal Range (41 - 17 = 24 C) & Arctic negative-number range (-12 - (-31) = 19 C). */
scene('living', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. Three Extreme Environments ('def') ---------- */
  const defG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, defG);
  T(defG, 0, -186, 'WHAT MAKES AN EXTREME ENVIRONMENT?', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const extTiles = [
    ['HOT DESERT (Sahara)', '< 250 mm rain / year', 'Days > 40 °C · freezing clear nights', '#F59E0B', -112],
    ['POLAR (Antarctica)', '−89.2 °C at Vostok (1983)', 'Arctic winters below −30 °C · wind chill', '#38BDF8', 18],
    ['HIGH MOUNTAIN (Everest)', '8,849 m · 1/3 sea-level O₂', 'Temp drops ~6.5 °C per 1,000 m', '#A78BFA', 148],
  ].map(([hdr, big, sub, col, cy]) => {
    const g = G(defG); tr(g, 0, cy);
    E('rect', { x: -315, y: -52, width: 630, height: 104, rx: 16, fill: 'rgba(18,46,68,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, -290, -18, hdr, { size: 22, weight: 800, fill: col });
    T(g, -290, 14, big, { size: 27, weight: 800, fill: '#FFFFFF' });
    T(g, -290, 42, sub, { size: 20, weight: 600, fill: '#CBD5E1', font: FB });
    return g;
  });

  /* ---------- 2. Six Big Difficulties Grid ('six') ---------- */
  const sixG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, sixG);
  T(sixG, 0, -188, 'SIX BIG DIFFICULTIES OF EXTREME LIVING', { size: 24, weight: 800, anchor: 'middle', fill: GEO.sky });
  const diffData = [
    ['1. TEMPERATURE', 'Desert >40 °C · Polar <−30 °C', '#F59E0B', -162, -96],
    ['2. WATER', 'Rare wells · Locked as ice', '#38BDF8', 162, -96],
    ['3. FOOD', 'Short / no growing season', '#22C55E', -162, 26],
    ['4. BUILDING', 'Shifting sand · Permafrost', '#A78BFA', 162, 26],
    ['5. ISOLATION', 'Few roads · Winter darkness', '#F06A8A', -162, 148],
    ['6. HEALTH', 'Heatstroke · Hypothermia <35 °C\nAltitude sickness >2,500 m', '#EF4444', 162, 148],
  ].map(([ttl, txt, col, cx, cy]) => {
    const g = G(sixG); tr(g, cx, cy);
    E('rect', { x: -150, y: -50, width: 300, height: 100, rx: 14, fill: 'rgba(18,46,68,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, -134, -18, ttl, { size: 20, weight: 800, fill: col });
    T(g, -134, 12, txt, { size: 18, weight: 700, fill: '#F1F5F9', font: FB, lh: 23 });
    return g;
  });

  /* ---------- 3. SHOWPIECE: Permafrost-Stilts House Cutaway ('perma' & 'piles') ---------- */
  const pfG = G(d.fg);
  E('rect', { x: -355, y: -248, width: 710, height: 496, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.sky, 'stroke-width': 4 }, pfG);
  T(pfG, 0, -206, 'BUILDING ON PERMAFROST (FROZEN ≥ 2 YEARS)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  // center divider
  E('line', { x1: 0, y1: -182, x2: 0, y2: 228, stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, pfG);

  // highlight frames for left vs right
  const hlLeft = E('rect', { x: -340, y: -184, width: 326, height: 416, rx: 14, fill: 'rgba(239,68,68,0.08)', stroke: '#EF4444', 'stroke-width': 3 }, pfG);
  const hlRight = E('rect', { x: 14, y: -184, width: 326, height: 416, rx: 14, fill: 'rgba(34,197,94,0.08)', stroke: '#22C55E', 'stroke-width': 3 }, pfG);

  // --- LEFT SIDE: Built straight on the ground ---
  T(pfG, -177, -154, '✗ BUILT ON GROUND', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Ground layers (active layer y=30..72, permafrost y=72..172)
  E('rect', { x: -324, y: 30, width: 294, height: 42, fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2 }, pfG);
  E('rect', { x: -324, y: 72, width: 294, height: 100, fill: '#BAE6FD', stroke: '#334155', 'stroke-width': 2 }, pfG);
  // Thawed mud lens under house
  const mudLens = E('path', { d: 'M-272,30 Q-177,138 -82,30 Z', fill: '#B45309', stroke: '#F59E0B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, pfG);
  T(pfG, -177, 86, 'Thawed mud!', { size: 19, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(pfG, -177, 152, 'Permafrost (< 0 °C)', { size: 19, weight: 800, anchor: 'middle', fill: '#0C4A6E' });
  // Heated house (tilts + cracks)
  const badHouse = G(pfG); tr(badHouse, -177, -14);
  E('polygon', { points: '-86,-22 0,-66 86,-22', fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 3 }, badHouse);
  E('rect', { x: -78, y: -22, width: 156, height: 66, fill: '#FCA5A5', stroke: '#1E293B', 'stroke-width': 3 }, badHouse);
  T(badHouse, 0, 16, 'Heated 20 °C', { size: 20, weight: 800, anchor: 'middle', fill: '#7F1D1D' });
  const badCrack = E('polyline', { points: '-18,-22 -8,-2 -20,18 -6,44', fill: 'none', stroke: '#0F172A', 'stroke-width': 4.5 }, badHouse);
  // Downward heat arrows
  const heatDown = G(pfG);
  [-215, -177, -139].forEach(hx => arrow(heatDown, hx, 24, hx, 54, { color: '#EF4444', width: 4, head: 10 }));
  T(pfG, -177, 200, 'Heat thaws ice → house sinks', { size: 19, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  T(pfG, -177, 222, 'unevenly & cracks!', { size: 19, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // --- RIGHT SIDE: Built on piles (Iqaluit, Nunavut) ---
  T(pfG, 177, -154, '✓ ON PILES (Iqaluit)', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('rect', { x: 30, y: 34, width: 294, height: 42, fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2 }, pfG);
  E('rect', { x: 30, y: 76, width: 294, height: 96, fill: '#BAE6FD', stroke: '#334155', 'stroke-width': 2 }, pfG);
  // Deep anchored piles (outer pair leaves center wide open for crisp labels!)
  [104, 250].forEach(px => {
    E('rect', { x: px - 7, y: -22, width: 14, height: 152, fill: '#64748B', stroke: '#0F172A', 'stroke-width': 2.5 }, pfG);
  });
  // Insulated above-ground pipe box on left side of right panel
  E('rect', { x: 36, y: 12, width: 52, height: 16, rx: 4, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 2 }, pfG);
  E('line', { x1: 48, y1: 28, x2: 48, y2: 36, stroke: '#94A3B8', 'stroke-width': 4 }, pfG);
  E('line', { x1: 76, y1: 28, x2: 76, y2: 36, stroke: '#94A3B8', 'stroke-width': 4 }, pfG);
  // Raised heated house (higher for generous cold air gap)
  E('polygon', { points: '91,-84 177,-126 263,-84', fill: '#CBD5E1', stroke: '#1E293B', 'stroke-width': 3 }, pfG);
  E('rect', { x: 99, y: -84, width: 156, height: 62, fill: '#BBF7D0', stroke: '#1E293B', 'stroke-width': 3 }, pfG);
  T(pfG, 177, -47, 'Heated 20 °C', { size: 20, weight: 800, anchor: 'middle', fill: '#14532D' });
  // Cold air gap arrows flowing cleanly below text
  T(pfG, 177, -2, 'COLD AIR GAP', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const airG = G(pfG);
  [124, 178, 232].forEach(ax => {
    E('path', { d: `M${ax - 18},18 L${ax + 12},18 M${ax + 5},12 L${ax + 13},18 L${ax + 5},24`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, airG);
  });
  E('rect', { x: 116, y: 40, width: 122, height: 30, rx: 8, fill: '#334155' }, pfG);
  T(pfG, 177, 61, 'Active layer', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(pfG, 177, 154, 'Piles anchored in permafrost', { size: 18, weight: 800, anchor: 'middle', fill: '#0C4A6E' });
  T(pfG, 177, 200, 'Cold air carries heat away +', { size: 19, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(pfG, 177, 222, 'insulated above-ground pipes!', { size: 19, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* ---------- 4. Trans-Alaska Pipeline ('alaska') ---------- */
  const alaskaG = G(d.fg);
  E('rect', { x: -335, y: -190, width: 670, height: 380, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, alaskaG);
  T(alaskaG, 0, -140, 'REAL-WORLD LINK: TRANS-ALASKA PIPELINE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(alaskaG, 0, -82, '1,287 km', { size: 58, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // mini raised pipe graphic
  E('rect', { x: -270, y: 46, width: 540, height: 36, rx: 8, fill: '#BAE6FD', stroke: '#38BDF8', 'stroke-width': 2 }, alaskaG);
  T(alaskaG, 0, 71, 'FROZEN PERMAFROST', { size: 19, weight: 800, anchor: 'middle', fill: '#0C4A6E' });
  [-180, -60, 60, 180].forEach(sx => E('rect', { x: sx - 7, y: -6, width: 14, height: 60, fill: '#94A3B8', stroke: '#1E293B', 'stroke-width': 2 }, alaskaG));
  E('rect', { x: -255, y: -24, width: 510, height: 28, rx: 14, fill: '#F59E0B', stroke: '#1E293B', 'stroke-width': 3 }, alaskaG);
  T(alaskaG, 0, -4, 'WARM OIL PIPE — RAISED ON SUPPORTS', { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(alaskaG, 0, 128, 'Cold air gap stops warm oil thawing the ground underneath!', { size: 23, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* ---------- 5. Diurnal Desert Range ('diurnal') ---------- */
  const diuG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, diuG);
  T(diuG, 0, -184, 'DIURNAL (DAILY) TEMPERATURE RANGE — DESERT', { size: 23, weight: 800, anchor: 'middle', fill: GEO.amber });
  // Day box vs Night box
  E('rect', { x: -315, y: -148, width: 285, height: 156, rx: 16, fill: '#3B2308', stroke: '#F59E0B', 'stroke-width': 3 }, diuG);
  T(diuG, -172, -112, 'DAY · 3 p.m.', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE047' });
  T(diuG, -172, -52, '41 °C', { size: 52, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(diuG, -172, -12, 'Clear sky heats sand fast', { size: 19, weight: 700, anchor: 'middle', fill: '#FED7AA', font: FB });

  E('rect', { x: 30, y: -148, width: 285, height: 156, rx: 16, fill: '#0B2447', stroke: '#38BDF8', 'stroke-width': 3 }, diuG);
  T(diuG, 172, -112, 'NIGHT · 5 a.m.', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(diuG, 172, -52, '17 °C', { size: 52, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(diuG, 172, -12, 'No clouds → heat escapes', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const therm = thermometer(diuG, 128, '#F97316');
  tr(therm, 0, -14, 0.9);
  const diuRes = G(diuG); tr(diuRes, 0, 114);
  E('rect', { x: -290, y: -62, width: 580, height: 124, rx: 18, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3.5 }, diuRes);
  T(diuRes, 0, -14, 'Range = Highest − Lowest', { size: 24, weight: 700, anchor: 'middle', fill: '#99F6E4' });
  T(diuRes, 0, 36, '41 °C − 17 °C = **24 °C**', { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* ---------- 6. Arctic Negative-Number Trap ('arctic') ---------- */
  const arcG = G(d.fg);
  E('rect', { x: -340, y: -215, width: 680, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, arcG);
  T(arcG, 0, -166, 'NEGATIVE-NUMBER EXAM TRAP (ARCTIC)', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(arcG, 0, -114, 'High: **−12 °C**   ·   Low: **−31 °C**', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });
  const arcStep1 = T(arcG, 0, -48, 'Range = −12 − (−31)', { size: 34, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const arcStep2 = T(arcG, 0, 12, '= −12 + 31 = **19 °C**', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  const wrongRow = G(arcG); tr(wrongRow, 0, 118);
  E('rect', { x: -260, y: -42, width: 520, height: 84, rx: 16, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, wrongRow);
  tr(cross(wrongRow, 16), -218, 0);
  T(wrongRow, 12, 10, 'NOT 43 °C! Subtracting a negative ADDS.', { size: 24, weight: 800, anchor: 'middle', fill: '#FECACA' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('six') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('perma') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('piles') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('alaska') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'smug' } } })
    .shot(at('diurnal') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.92, mood: 'happy', rain: 0.2 } } })
    .shot(at('arctic') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'smug', hand: 0.7 } } });

  d.pop(defG, at('def') + 0.05, end('def') + 0.2, 775, 385);
  d.pop(sixG, at('six') + 0.05, end('six') + 0.2, 775, 385);
  d.pop(pfG, at('perma') + 0.05, end('piles') + 0.2, 775, 385);
  d.pop(alaskaG, at('alaska') + 0.05, end('alaska') + 0.2, 785, 375);
  d.pop(diuG, at('diurnal') + 0.05, end('diurnal') + 0.2, 775, 385);
  d.pop(arcG, at('arctic') + 0.05, end('arctic') + 0.25, 785, 380);

  return t => {
    d.upd(t);
    extTiles.forEach((g, i) => op(g, P(t, mid('def', 0.08 + i * 0.28), 0.35, pop)));
    diffData.forEach((g, i) => op(g, P(t, mid('six', 0.06 + i * 0.12), 0.3, pop)));

    // Permafrost cutaway animation
    const onLeft = t < at('piles') - 0.05;
    op(hlLeft, onLeft ? 1 : 0.25);
    op(hlRight, onLeft ? 0.25 : 1);
    const thaw = P(t, mid('perma', 0.3), 1.4, ease);
    tr(badHouse, -177, -14 + thaw * 12, 1, -thaw * 6.5);
    op(badCrack, P(t, mid('perma', 0.65), 0.35, linear));
    op(mudLens, 0.3 + 0.7 * thaw);
    op(heatDown, 0.6 + 0.4 * wave(t, 1.2));
    // Cold air breeze animation on right side
    const dx = ((t * 42) % 28) - 14;
    tr(airG, dx, 0);

    // Diurnal thermometer drop
    const cool = P(t, mid('diurnal', 0.35), 1.2, ease);
    therm.set(lerp(0.92, 0.38, cool));
    op(diuRes, P(t, mid('diurnal', 0.42), 0.4, pop));

    // Arctic range steps
    op(arcStep1, P(t, mid('arctic', 0.22), 0.3, linear));
    op(arcStep2, P(t, mid('arctic', 0.48), 0.35, pop));
    op(wrongRow, P(t, mid('arctic', 0.72), 0.35, pop));
  };
});
