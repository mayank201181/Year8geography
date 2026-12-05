/* Scene 3: Storm hazards & Typhoon Haiyan.
   Animated Saffir-Simpson 5-tier scale gauge (Cat 1: 119–153 up to Cat 5: >=252 km/h), custom Coastal Storm Surge diagram,
   Primary Hazards vs Secondary Impacts geoCompare, Typhoon Haiyan (8 Nov 2013) ~315 km/h (+63 km/h above Cat 5) & 5 m+ surge
   stat card, hedged impacts (~6,300 deaths, ~4m displaced), short/long-term responses (Singapore & UK aid, mangroves, no-build),
   and Hurricane Katrina (2005, ~1,800 deaths) comparison. */
scene('haiyan', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('compass'); d.who('monsoon'); d.who('mr_lim'); d.who('atlas'); d.who('maya');

  /* ---------- Saffir-Simpson Scale Gauge ('scale') ---------- */
  const ssG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, ssG);
  T(ssG, 0, -188, 'SAFFIR–SIMPSON SCALE (1-MIN SUSTAINED WINDS)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  const cats = [
    ['Cat 1', '119–153 km/h', 'Damages buildings & causes floods!', '#38BDF8', 210],
    ['Cat 2', '154–177 km/h', 'Extremely dangerous winds', '#22C55E', 275],
    ['Cat 3', '178–208 km/h', 'Major storm · devastating damage', '#FACC15', 340],
    ['Cat 4', '209–251 km/h', 'Catastrophic roof & wall failure', '#FB923C', 415],
    ['Cat 5', '252+ km/h', 'Extreme destruction (Haiyan: ~315!)', '#EF4444', 505],
  ];
  const catBars = cats.map(([label, rngTxt, note, col, bw], i) => {
    const ry = -124 + i * 68;
    const rg = G(ssG); tr(rg, 0, ry);
    E('rect', { x: -318, y: -24, width: 88, height: 48, rx: 10, fill: col }, rg);
    T(rg, -274, 8, label, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    E('rect', { x: -220, y: -24, width: 538, height: 48, rx: 10, fill: 'rgba(20,52,74,0.75)' }, rg);
    const bar = E('rect', { x: -220, y: -24, width: 0, height: 48, rx: 10, fill: col, opacity: 0.34, stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -206, 7, rngTxt, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(rg, -38, 7, note, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
    return { bar, bw };
  });
  T(ssG, 0, 206, 'Below 119 km/h: Tropical storm (63–118 km/h) or tropical depression', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* ---------- Custom Coastal Storm Surge Diagram ('surge') ---------- */
  const surG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, surG);
  T(surG, 0, -180, 'STORM SURGE — OFTEN THE DEADLIEST HAZARD!', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Canvas: x = -315..+315, y = -145..+145
  E('rect', { x: -315, y: -145, width: 630, height: 270, rx: 12, fill: linGrad('#0C2B42', '#173E5C', true) }, surG);
  // Low pressure symbol top left
  E('circle', { cx: -215, cy: -88, r: 34, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 3 }, surG);
  T(surG, -215, -77, 'L', { size: 34, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(surG, -215, -36, 'Low pressure\n(sea bulges up)', { size: 17, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB, lh: 20 });
  // Normal sea level dashed line
  E('line', { x1: -315, y1: 68, x2: 315, y2: 68, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, surG);
  T(surG, -228, 92, 'Normal sea level', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Gently sloping shallow coast + coastal houses on right
  E('path', { d: 'M-315,125 L-60,104 L95,58 L315,38 L315,125 Z', fill: '#B48858', stroke: '#78350F', 'stroke-width': 2.5 }, surG);
  // Two small houses on coast
  [[165, 22], [235, 16]].forEach(([hx, hy]) => {
    E('rect', { x: hx, y: hy, width: 38, height: 28, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 2 }, surG);
    E('polygon', { points: `${hx - 6},${hy} ${hx + 19},${hy - 18} ${hx + 44},${hy}`, fill: '#DC2626', stroke: '#1E293B', 'stroke-width': 2 }, surG);
  });
  // Animated rising dome of sea water
  const surgeWave = E('path', { d: 'M-315,68 Q-120,68 40,68 L40,125 L-315,125 Z', fill: 'rgba(14,165,233,0.72)', stroke: '#7DD3FC', 'stroke-width': 3.5 }, surG);
  // Onshore wind arrows
  const wArr1 = arrow(surG, -120, -56, 55, -34, { color: '#FFE45C', width: 5, head: 14 });
  const wArr2 = arrow(surG, -115, -16, 68, 2, { color: '#FFE45C', width: 5, head: 14 });
  T(surG, 55, -96, 'Onshore winds push water ashore →', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(surG, 0, 174, 'Worst at **high tide** over a **shallow sea** & **low, gently sloping coast**', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  /* ---------- Primary vs Secondary Impacts ('impacts') ---------- */
  const impCmp = geoCompare(d.fg,
    { title: 'PRIMARY HAZARDS', body: 'Direct hit during storm:\n• Violent **winds**\n• **Storm surge** flooding\n• Heavy rain & **landslides**', col: GEO.coral },
    { title: 'SECONDARY IMPACTS', body: 'Knock-on effects after:\n• **Homelessness**\n• **Disease** from dirty water\n• Power cuts · lost jobs/crops', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- Typhoon Haiyan 1: Wind & Surge Stat ('haiyan1') ---------- */
  const hai1G = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, hai1G);
  T(hai1G, 0, -176, 'CASE STUDY: TYPHOON HAIYAN (YOLANDA)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(hai1G, 0, -142, 'Philippines · 8 November 2013', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const s1 = geoStat(hai1G, '~315 km/h', 'Category 5 (315 − 252 = 63 km/h above!)', { w: 600, size: 54, stroke: GEO.coral });
  tr(s1, 0, -34);
  const s2 = geoStat(hai1G, '~5 m+ SURGE', 'Swept through low-lying Tacloban city (Leyte)', { w: 600, size: 44, stroke: GEO.sky, color: '#7DD3FC' });
  tr(s2, 0, 126);

  /* ---------- Typhoon Haiyan 2: Hedged Human Figures & Why Deadly ('haiyan2') ---------- */
  const hai2Card = geoCard(d.fg, '**HAIYAN IMPACTS (USE HEDGED FIGURES!):**\n• About **6,300 deaths** · over **1,000 missing** · about **4 million displaced**\n\n**Why so deadly?** Low-lying coasts, lightweight homes, and many people did not understand what **‘storm surge’** meant.', { w: 695, size: 26, tab: 'IMPACTS & VULNERABILITY', tabCol: '#DC2626', stroke: GEO.amber, boldFill: '#FFE45C' });

  /* ---------- Typhoon Haiyan Responses ('resp') ---------- */
  const respCmp = geoCompare(d.fg,
    { title: 'IMMEDIATE RESPONSES', body: '• Hundreds of thousands **evacuated** beforehand\n• **Singapore**, the **UK** & others sent ships, aircraft & aid', col: GEO.sky },
    { title: 'LONG-TERM RESPONSES', body: '• Rebuilding **stronger homes**\n• Replanting coastal **mangroves**\n• Coastal **no-build zones**', col: GEO.emerald },
    { w: 700 }
  );

  /* ---------- Hurricane Katrina (USA, 2005) ('katrina') ---------- */
  const katStat = geoStat(d.fg, '~1,800 DEATHS', 'Hurricane Katrina (USA, 2005) · New Orleans levees breached', { w: 670, size: 54, tab: 'RICH NATIONS TOO!', tabCol: '#7C3AED', stroke: GEO.violet });

  /* shots */
  d.shot(0, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('surge') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0.9 } } })
    .shot(at('impacts') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'neutral', clip: 1 } } })
    .shot(at('haiyan1') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'shock' } } })
    .shot(at('haiyan2') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'sad' } } })
    .shot(at('resp') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('katrina') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.95, mood: 'neutral' } } });

  d.pop(ssG, at('scale') + 0.06, end('scale') + 0.2, 775, 385);
  d.pop(surG, at('surge') + 0.06, end('surge') + 0.2, 775, 380);
  d.pop(impCmp, at('impacts') + 0.06, end('impacts') + 0.2, 775, 365);
  d.pop(hai1G, at('haiyan1') + 0.06, end('haiyan1') + 0.2, 775, 380);
  d.pop(hai2Card, at('haiyan2') + 0.06, end('haiyan2') + 0.2, 775, 360);
  d.pop(respCmp, at('resp') + 0.06, end('resp') + 0.2, 775, 365);
  d.pop(katStat, at('katrina') + 0.06, end('katrina') + 0.25, 775, 360);

  return t => {
    d.upd(t);
    catBars.forEach((cb, i) => {
      const p = P(t, mid('scale', 0.08 + i * 0.14), 0.55, easeOut);
      attr(cb.bar, 'width', cb.bw * p);
    });
    const pSur = P(t, mid('surge', 0.15), 1.4, easeOut);
    wArr1.set(pSur); wArr2.set(pSur);
    // Dome rises from y=68 up to y=10 and sweeps onto coastal houses!
    const topY = lerp(68, 12, pSur), shoreX = lerp(40, 265, pSur), shoreY = lerp(68, 34, pSur);
    attr(surgeWave, 'd', `M-315,${(topY + 12).toFixed(1)} Q-85,${(topY - 18).toFixed(1)} 75,${topY.toFixed(1)} Q185,${(topY + 8).toFixed(1)} ${shoreX.toFixed(1)},${shoreY.toFixed(1)} L${shoreX.toFixed(1)},125 L-315,125 Z`);
    op(s1, P(t, mid('haiyan1', 0.12), 0.35, pop));
    op(s2, P(t, mid('haiyan1', 0.62), 0.35, pop));
  };
});
