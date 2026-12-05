/* Scene 4: Moving a megacity (Transport solutions).
   Custom animated Lagos Lagoon & Islands Mass-Transit Schematic Map (BRT 2008 Mile 12–CMS,
   Blue Line 2023 Marina–Mile 2, Red Line 2024 Agbado–Oyingbo via Ikeja/Oshodi/Yaba, Lagoon Ferry),
   custom Journey-Time Bar Comparison (120 min -> 45 min = 62.5% decrease), and Okada 2020 trade-off compare. */
scene('transport', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('compass'); d.who('maya'); d.who('atlas'); d.who('monsoon');

  /* ---------- 1. Custom Lagos Mass-Transit Schematic Map ('intro'..'ferry') ---------- */
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -192, 'LAGOS MASS TRANSIT MAP (SCHEMATIC)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  // map canvas: x in [-328..328] (656px), y in [-166..144] (310px)
  const mx = -328, my = -166, mw = 656, mh = 310;
  E('rect', { x: mx, y: my, width: mw, height: mh, rx: 12, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, mapG);
  // Atlantic Ocean south
  E('polygon', { points: `${mx},${my + 256} ${mx + mw},${my + 244} ${mx + mw},${my + mh} ${mx},${my + mh}`, fill: '#0369A1' }, mapG);
  // Lagos Lagoon centre & east
  E('polygon', { points: `${mx + 275},${my + 248} ${mx + 292},${my + 248} ${mx + 298},${my + 224} ${mx + 410},${my + 224} ${mx + mw},${my + 216} ${mx + mw},${my + 95} ${mx + 560},${my + 86} ${mx + 440},${my + 92} ${mx + 356},${my + 104} ${mx + 322},${my + 132} ${mx + 312},${my + 174} ${mx + 292},${my + 195} ${mx + 264},${my + 206} ${mx + 252},${my + 222} ${mx + 264},${my + 240}`, fill: '#38BDF8', opacity: 0.85 }, mapG);
  // Lagos Island
  E('polygon', { points: `${mx + 256},${my + 224} ${mx + 272},${my + 210} ${mx + 302},${my + 208} ${mx + 306},${my + 224} ${mx + 292},${my + 234} ${mx + 266},${my + 234}`, fill: '#FDE68A', stroke: '#0F172A', 'stroke-width': 2 }, mapG);

  // Geographic labels
  T(mapG, mx + 498, my + 162, 'Lagos Lagoon', { size: 20, weight: 800, anchor: 'middle', fill: '#0A2233' });
  T(mapG, mx + 120, my + 290, 'Atlantic Ocean', { size: 18, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(mapG, mx + 422, my + 240, 'Victoria Island', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(mapG, mx + 575, my + 236, 'Lekki', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(mapG, mx + 296, my + 258, 'Lagos Island', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Makoko & Olusosun context dots
  E('rect', { x: mx + 302, y: my + 172, width: 10, height: 10, fill: '#FDE68A', stroke: '#0F172A', 'stroke-width': 1.5 }, mapG);
  T(mapG, mx + 318, my + 182, 'Makoko', { size: 15, weight: 800, fill: '#0A2233', font: FB });
  E('polygon', { points: `${mx + 272},${my + 86} ${mx + 279},${my + 98} ${mx + 265},${my + 98}`, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 1.5 }, mapG);
  T(mapG, mx + 286, my + 98, 'Olusosun', { size: 15, weight: 700, fill: '#FDE68A', font: FB });

  // Route 1: BRT (2008) Mile 12 -> CMS (Lagos Island) — amber dashed
  const brtPath = E('path', { d: `M${mx + 305},${my + 62} L${mx + 255},${my + 84} L${mx + 242},${my + 125} L${mx + 250},${my + 168} L${mx + 265},${my + 202} L${mx + 284},${my + 222}`, fill: 'none', stroke: '#F59E0B', 'stroke-width': 6, 'stroke-dasharray': '10 6', 'stroke-linecap': 'round' }, mapG);
  const brtPts = G(mapG);
  E('circle', { cx: mx + 305, cy: my + 62, r: 6, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, brtPts);
  T(brtPts, mx + 316, my + 66, 'Mile 12', { size: 16, weight: 800, fill: '#FFE45C', font: FB });
  E('circle', { cx: mx + 284, cy: my + 222, r: 6, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, brtPts);
  T(brtPts, mx + 314, my + 219, 'CMS', { size: 15, weight: 800, fill: '#FFE45C', font: FB });

  // Route 2: Blue Line (2023) Marina -> Mile 2
  const bluePath = E('path', { d: `M${mx + 276},${my + 222} L${mx + 215},${my + 220} L${mx + 145},${my + 226} L${mx + 76},${my + 229}`, fill: 'none', stroke: '#60A5FA', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, mapG);
  const bluePts = G(mapG);
  E('circle', { cx: mx + 276, cy: my + 222, r: 6, fill: '#FFFFFF', stroke: '#2563EB', 'stroke-width': 3 }, bluePts);
  E('circle', { cx: mx + 76, cy: my + 229, r: 6, fill: '#FFFFFF', stroke: '#2563EB', 'stroke-width': 3 }, bluePts);
  T(bluePts, mx + 60, my + 249, 'Mile 2', { size: 15, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(bluePts, mx + 174, my + 247, 'Blue Line (2023)', { size: 15, weight: 800, anchor: 'middle', fill: '#93C5FD', font: FB });

  // Route 3: Red Line (2024) Agbado -> Ikeja -> Oshodi -> Yaba -> Oyingbo
  const redPath = E('path', { d: `M${mx + 146},${my + 22} L${mx + 168},${my + 66} L${mx + 190},${my + 112} L${mx + 224},${my + 162} L${mx + 238},${my + 192}`, fill: 'none', stroke: '#EF4444', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, mapG);
  const redPts = G(mapG);
  [[146, 22, 'Agbado'], [168, 66, 'Ikeja'], [190, 112, 'Oshodi'], [224, 162, 'Yaba'], [238, 192, 'Oyingbo']].forEach(([rx, ry, lbl]) => {
    E('circle', { cx: mx + rx, cy: my + ry, r: 5.5, fill: '#FFFFFF', stroke: '#DC2626', 'stroke-width': 3 }, redPts);
    T(redPts, mx + rx - 12, my + ry + 5, lbl, { size: 15, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });
  });

  // Animated Lagoon Ferry ('ferry')
  const ferryG = G(mapG);
  E('path', { d: 'M-22,6 L22,6 L16,16 L-16,16 Z', fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2 }, ferryG);
  E('rect', { x: -12, y: -6, width: 24, height: 12, rx: 3, fill: '#14B8A6', stroke: '#0F172A', 'stroke-width': 1.5 }, ferryG);
  T(ferryG, 0, -14, 'Ferry', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Legend top-right inside map
  E('rect', { x: mx + 410, y: my + 8, width: 238, height: 74, rx: 8, fill: 'rgba(10,28,44,0.9)', stroke: '#475569', 'stroke-width': 2 }, mapG);
  E('line', { x1: mx + 422, y1: my + 26, x2: mx + 458, y2: my + 26, stroke: '#F59E0B', 'stroke-width': 5, 'stroke-dasharray': '7 4' }, mapG);
  T(mapG, mx + 468, my + 31, 'BRT (2008)', { size: 16, weight: 800, fill: '#FFE45C', font: FB });
  E('line', { x1: mx + 422, y1: my + 48, x2: mx + 458, y2: my + 48, stroke: '#60A5FA', 'stroke-width': 5 }, mapG);
  T(mapG, mx + 468, my + 53, 'Blue Line (2023)', { size: 16, weight: 800, fill: '#93C5FD', font: FB });
  E('line', { x1: mx + 422, y1: my + 70, x2: mx + 458, y2: my + 70, stroke: '#EF4444', 'stroke-width': 5 }, mapG);
  T(mapG, mx + 468, my + 75, 'Red Line (2024)', { size: 16, weight: 800, fill: '#FCA5A5', font: FB });

  // Dynamic bottom caption bar inside mapG (1 per beat)
  const capIntro = chip(mapG, 'Mass transit moves huge crowds without adding cars to the go-slow', { size: 19, fill: '#0F2B3C', stroke: GEO.teal, sw: 2.5, color: '#E2E8F0' });
  const capBrt = chip(mapG, 'BRT (2008): ~20 km Mile 12 → CMS · dedicated lane · crowded queues', { size: 19, fill: '#78350F', stroke: GEO.amber, sw: 2.5, color: '#FFE45C' });
  const capBlue = chip(mapG, 'Blue Line (2023): ~13 km Marina ↔ Mile 2 · glides past road jams!', { size: 19, fill: '#1E3A8A', stroke: GEO.sky, sw: 2.5, color: '#FFFFFF' });
  const capRed = chip(mapG, 'Red Line (2024): Agbado → Oyingbo · fast, small share of city so far', { size: 19, fill: '#7F1D1D', stroke: GEO.coral, sw: 2.5, color: '#FFE45C' });
  const capFerry = chip(mapG, 'Lagoon ferries: road-free water routes across Lagos Lagoon!', { size: 19, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, color: '#BBF7D0' });
  [capIntro, capBrt, capBlue, capRed, capFerry].forEach(c => tr(c, 0, 188));

  /* ---------- 2. Journey-Time Percentage Decrease ('calc') ---------- */
  const calcG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, calcG);
  T(calcG, 0, -184, 'MEASURING THE BENEFIT: JOURNEY TIME', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Bar 1: 120 min road go-slow
  T(calcG, -310, -118, 'By road (go-slow):', { size: 22, weight: 800, fill: '#FCA5A5', font: FB });
  const barRoad = E('rect', { x: -310, y: -102, width: 520, height: 50, rx: 10, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, calcG);
  T(calcG, 224, -69, '120 min', { size: 26, weight: 800, fill: '#FFE45C' });

  // Bar 2: 45 min rail
  T(calcG, -310, -16, 'By rail (illustrative):', { size: 22, weight: 800, fill: '#93C5FD', font: FB });
  const barRail = E('rect', { x: -310, y: 0, width: 195, height: 50, rx: 10, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, calcG);
  T(calcG, -102, 33, '45 min', { size: 26, weight: 800, fill: '#93C5FD' });
  const savedBadge = chip(calcG, '← 75 min saved each way!', { size: 21, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, color: '#86EFAC' });
  tr(savedBadge, 146, 25);

  // Formula box
  const fBox = G(calcG); tr(fBox, 0, 134);
  E('rect', { x: -310, y: -62, width: 620, height: 124, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3.5 }, fBox);
  T(fBox, 0, -22, '(Change ÷ Original) × 100  =  (75 ÷ 120) × 100', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(fBox, 0, 22, '=  62.5% DECREASE', { size: 40, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fBox, 0, 50, 'Saves ~2.5 hours every day for a return commute!', { size: 19, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* ---------- 3. Okada Restrictions Trade-Off ('okada') ---------- */
  const okadaComp = geoCompare(d.fg,
    { title: 'OKADA BAN: GAINS', body: 'Banned since **2020** on major highways, bridges & central areas:\n• Cuts road accidents\n• **Safer** main roads', col: GEO.emerald },
    { title: 'OKADA BAN: COSTS', body: 'Tough trade-off for locals:\n• Many riders **lost income**\n• Commuters lost cheap, flexible rides through jams', col: GEO.coral },
    { w: 700 }
  );

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('brt') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('blue') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('red') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('ferry') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'happy', rain: 0.2 } } })
    .shot(at('calc') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('okada') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'neutral', clip: 1 } } });

  d.pop(calcG, at('calc') + 0.06, end('calc') + 0.2, 775, 380);
  d.pop(okadaComp, at('okada') + 0.06, end('okada') + 0.25, 780, 370);

  return t => {
    d.upd(t);
    const mv = win(t, at('intro') - 0.05, end('ferry') + 0.2, 0.22);
    op(mapG, mv);
    if (mv > 0) {
      tr(mapG, 775, 385);
      const pBrt = P(t, at('brt') + 0.08, 0.7, easeOut);
      const pBlue = P(t, at('blue') + 0.08, 0.7, easeOut);
      const pRed = P(t, at('red') + 0.08, 0.7, easeOut);
      const pFerry = P(t, at('ferry') + 0.05, 0.35, pop);
      op(brtPath, pBrt); op(brtPts, pBrt);
      op(bluePath, pBlue > 0.01 ? 1 : 0); bluePath.setAttribute('stroke-dashoffset', (1 - pBlue).toFixed(4)); op(bluePts, pBlue);
      op(redPath, pRed > 0.01 ? 1 : 0); redPath.setAttribute('stroke-dashoffset', (1 - pRed).toFixed(4)); op(redPts, pRed);
      op(ferryG, pFerry);
      if (pFerry > 0.01) {
        const fx = mx + 365 + (Math.sin(t * 1.4) * 0.5 + 0.5) * 145;
        tr(ferryG, fx, my + 195);
      }
      const step = t < at('brt') - 0.05 ? 0 : (t < at('blue') - 0.05 ? 1 : (t < at('red') - 0.05 ? 2 : (t < at('ferry') - 0.05 ? 3 : 4)));
      [capIntro, capBrt, capBlue, capRed, capFerry].forEach((c, idx) => op(c, idx === step ? 1 : 0));
    }
    // Journey time bars animate
    attr(barRoad, 'width', 520 * P(t, at('calc') + 0.1, 0.5, easeOut));
    attr(barRail, 'width', 195 * P(t, mid('calc', 0.28), 0.5, easeOut));
    op(savedBadge, P(t, mid('calc', 0.45), 0.35, pop));
    op(fBox, P(t, mid('calc', 0.62), 0.4, pop));
  };
});
