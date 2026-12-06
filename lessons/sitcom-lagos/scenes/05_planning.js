/* Scene 5: Eko Atlantic, recycling & upgrading.
   SEE + WHO evaluation dashboard, custom animated Eko Atlantic land-reclamation & sea wall diagram,
   Critics card, Lagos vs Singapore land-reclamation compare, 6-mark To What Extent judgement + SMALL EXTENT stamp,
   LAWMA Blue Box & Wecyclers (2012) cargo bike panel, and Bottom-up Makoko / World Bank upgrading card. */
scene('planning', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('compass'); d.who('maya'); d.who('monsoon');

  /* ---------- 1. SEE + WHO Evaluation Dashboard ('eval') ---------- */
  const seeG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, seeG);
  T(seeG, 0, -180, 'EVALUATING SOLUTIONS: SEE + WHO', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const seeTiles = [
    [-162, -56, '**S**OCIAL', 'Improves homes, health\n& fairness for people?', GEO.sky],
    [162, -56, '**E**CONOMIC', 'Creates jobs & affordable\ncost for the city?', GEO.amber],
    [-162, 108, '**E**NVIRONMENTAL', 'Protects coast, air,\nwater & reduces waste?', GEO.emerald],
    [162, 108, '**WHO** BENEFITS?', 'Rich, poor, or everyone?\nHow many people?', GEO.rose],
  ].map(([tx, ty, h, sub, col]) => {
    const g = G(seeG); tr(g, tx, ty);
    E('rect', { x: -148, y: -66, width: 296, height: 132, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -24, h, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: col });
    T(g, 0, 14, sub, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 26 });
    return g;
  });

  /* ---------- 2. Custom Eko Atlantic Reclamation Cross-Section ('eko' + 'ekopro') ---------- */
  const ekoG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, ekoG);
  T(ekoG, 0, -190, 'EKO ATLANTIC: LAND RECLAMATION (~10 km²)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const ex = -328, ey = -162, ew = 656, eh = 296;
  E('rect', { x: ex, y: ey, width: ew, height: eh, rx: 12, fill: '#0C2D48', stroke: '#38BDF8', 'stroke-width': 2 }, ekoG);
  // Seabed
  E('rect', { x: ex, y: ey + 240, width: ew, height: 56, fill: '#57534E' }, ekoG);
  T(ekoG, ex + 118, ey + 274, 'Atlantic seabed', { size: 17, weight: 700, anchor: 'middle', fill: '#E7E5E4', font: FB });
  // Ocean water on left
  E('rect', { x: ex, y: ey + 150, width: 230, height: 90, fill: '#0284C7', opacity: 0.85 }, ekoG);
  const wavePath = E('path', { d: `M${ex + 10},${ey + 148} Q${ex + 46},${ey + 128} ${ex + 82},${ey + 148} T${ex + 154},${ey + 148} T${ex + 220},${ey + 148}`, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 5, 'stroke-linecap': 'round' }, ekoG);
  T(ekoG, ex + 104, ey + 206, 'Atlantic Ocean\n& storm surges', { size: 18, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB, lh: 22 });

  // Reclaimed sand fill (~10 km2)
  const sandFill = E('polygon', { points: `${ex + 235},${ey + 240} ${ex + 252},${ey + 148} ${ex + 498},${ey + 148} ${ex + 498},${ey + 240}`, fill: '#EAB308', stroke: '#FEF08A', 'stroke-width': 2 }, ekoG);
  T(ekoG, ex + 375, ey + 198, 'Reclaimed sand (~10 km²)', { size: 18, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(ekoG, ex + 375, ey + 222, 'pumped from seabed', { size: 16, weight: 700, anchor: 'middle', fill: '#451A03', font: FB });

  // Victoria Island existing coast on right
  E('rect', { x: ex + 498, y: ey + 148, width: 158, height: 92, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, ekoG);
  E('rect', { x: ex + 522, y: ey + 96, width: 42, height: 52, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, ekoG);
  E('rect', { x: ex + 576, y: ey + 110, width: 52, height: 38, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, ekoG);
  T(ekoG, ex + 577, ey + 194, 'Victoria\nIsland', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 22 });

  // Sea Wall defending reclaimed land
  const seaWall = G(ekoG);
  E('polygon', { points: `${ex + 216},${ey + 240} ${ex + 228},${ey + 124} ${ex + 258},${ey + 124} ${ex + 258},${ey + 240}`, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 3 }, seaWall);
  T(seaWall, ex + 236, ey + 104, 'SEA WALL', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wallGlow = E('rect', { x: ex + 210, y: ey + 118, width: 54, height: 126, rx: 8, fill: 'none', stroke: '#56D69B', 'stroke-width': 5 }, seaWall);

  // Luxury towers on Eko Atlantic
  const towers = G(ekoG);
  [[294, 62, 38, 86], [344, 42, 44, 106], [400, 68, 36, 80], [446, 52, 38, 96]].forEach(([tx, ty, tw, th]) => {
    E('rect', { x: ex + tx, y: ey + ty, width: tw, height: th, rx: 3, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2 }, towers);
    for (let wy = ty + 14; wy < ty + th - 10; wy += 18) E('line', { x1: ex + tx + 6, y1: ey + wy, x2: ex + tx + tw - 6, y2: ey + wy, stroke: '#0C4A6E', 'stroke-width': 3 }, towers);
  });
  T(towers, ex + 390, ey + 24, 'Luxury towers (~250,000 residents)', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Bottom chips switch between 'eko' and 'ekopro'
  const ekoCap1 = chip(ekoG, '“Eko” = Yoruba name for Lagos · built behind a long sea wall', { size: 18, fill: '#0F2B3C', stroke: GEO.sky, sw: 2.5, color: '#BAE6FD' });
  const ekoCap2 = chip(ekoG, 'Supporters: stops erosion & storm surges · investment · jobs!', { size: 18, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, color: '#86EFAC' });
  tr(ekoCap1, 0, 184); tr(ekoCap2, 0, 184);

  /* ---------- 3. Critics Card ('ekocon') ---------- */
  const conCard = geoCard(d.fg, '**Critics ask: WHO benefits?**\n• Planned for **~250,000** in a city of **15–20 million**\n• An **enclave for the wealthy** with private services — unaffordable for Makoko families\n• Fear it may **shift erosion & surges** onto nearby coasts', { w: 660, size: 25, tab: 'CRITICISMS (WHO?)', tabCol: '#DC2626', stroke: GEO.coral, boldFill: '#FFE45C' });

  /* ---------- 4. Singapore vs Eko Atlantic ('sglink') ---------- */
  const sgComp = geoCompare(d.fg,
    { title: 'SINGAPORE', body: 'Reclaimed **~25%** more land since the 1960s:\n• **Public housing**, parks, industry & port\n• Planned for wide public benefit', col: GEO.emerald },
    { title: 'EKO ATLANTIC', body: '**~10 km²** behind a sea wall:\n• High-end towers & offices\n• **Planning choices** decide who benefits!', col: GEO.amber },
    { w: 700 }
  );

  /* ---------- 5. 6-Mark Judgement + Stamp ('judge') ---------- */
  const judgeCard = geoCard(d.fg, '**6-Mark “To what extent…?” Conclusion:**\nEko Atlantic brings coastal protection & investment, **but** helps a wealthy minority.\n**BRT, rail & community upgrading** improve life for far more Lagosians!', { w: 660, size: 26, tab: 'JUSTIFIED JUDGEMENT', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });
  const smallStamp = geoStamp(d.fg, 'SMALL EXTENT', '#F59E0B');

  /* ---------- 6. Recycling: LAWMA & Wecyclers ('recycle') ---------- */
  const recComp = geoCompare(d.fg,
    { title: 'LAWMA (STATE)', body: 'Runs waste collection & the **Blue Box** household recycling scheme across Lagos.', col: GEO.sky },
    { title: 'WECYCLERS (2012)', body: 'Social enterprise collecting recyclables by **cargo bike** — rewarding families with **points or goods**!', col: GEO.emerald },
    { w: 700 }
  );

  /* ---------- 7. Bottom-Up Community Upgrading ('bottomup') ---------- */
  const botCard = geoCard(d.fg, '**Bottom-up Community Upgrading (vs Demolition)**\n• **Makoko** residents & **NGOs** plan safe water, toilets, schools & secure homes\n• **World Bank**-backed project upgraded drains, roads & lighting in other low-income areas\n• **Cheaper & fairer** — keeps communities together, though small scale without state funding', { w: 680, size: 24, tab: 'BOTTOM-UP SOLUTIONS', tabCol: '#15803D', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('eko') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('ekopro') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('ekocon') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'annoyed' } } })
    .shot(at('sglink') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('judge') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('recycle') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'happy', rain: 0.2 } } })
    .shot(at('bottomup') - 0.05, { set: 'room', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } });

  d.pop(seeG, at('eval') + 0.06, end('eval') + 0.2, 775, 380);
  d.pop(conCard, at('ekocon') + 0.06, end('ekocon') + 0.2, 785, 365);
  d.pop(sgComp, at('sglink') + 0.06, end('sglink') + 0.2, 780, 370);
  d.pop(judgeCard, at('judge') + 0.06, end('judge') + 0.2, 775, 325);
  d.pop(recComp, at('recycle') + 0.06, end('recycle') + 0.2, 780, 370);
  d.pop(botCard, at('bottomup') + 0.06, end('bottomup') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    seeTiles.forEach((g, i) => op(g, P(t, mid('eval', 0.1 + i * 0.18), 0.35, pop)));
    // Eko Atlantic diagram across eko..ekopro
    const ev = win(t, at('eko') - 0.05, end('ekopro') + 0.2, 0.22);
    op(ekoG, ev);
    if (ev > 0) {
      tr(ekoG, 775, 385);
      const dy = Math.sin(t * 3.5) * 4;
      tr(wavePath, 0, dy);
      op(sandFill, P(t, mid('eko', 0.22), 0.5, linear));
      op(seaWall, P(t, mid('eko', 0.45), 0.45, linear));
      op(towers, P(t, mid('eko', 0.65), 0.45, pop));
      const isPro = t >= at('ekopro') - 0.05;
      op(wallGlow, isPro ? 0.5 + 0.5 * wave(t, 0.9) : 0);
      op(ekoCap1, isPro ? 0 : 1);
      op(ekoCap2, isPro ? P(t, at('ekopro') + 0.08, 0.3, pop) : 0);
    }
    // SMALL EXTENT stamp during 'judge'
    const sv = win(t, mid('judge', 0.48), end('judge') + 0.2, 0.2);
    if (sv > 0) {
      tr(smallStamp, 775, 560);
      smallStamp.set(P(t, mid('judge', 0.48), 0.4, easeOut));
      op(smallStamp, sv);
    } else op(smallStamp, 0);
  };
});
