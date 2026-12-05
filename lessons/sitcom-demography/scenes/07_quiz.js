/* Scene 7: Quick-fire quiz + callback stinger (Monsoon's soggy rainy headcount vs Compass's COUNT & umbrella rule). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -195, width: 680, height: 390, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'MONSOON’S ROOM G3 “CENSUS” REPORT', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 1 });

  // Left: soggy headcount clipboard
  const clipG = G(panel); tr(clipG, -155, 6);
  E('rect', { x: -116, y: -96, width: 232, height: 192, rx: 16, fill: '#0F2B3C', stroke: GEO.sky, 'stroke-width': 4 }, clipG);
  T(clipG, 0, -58, 'RAINY HEADCOUNT', { size: 19, weight: 800, anchor: 'middle', fill: GEO.sky });
  T(clipG, 0, -20, 'Cast counted: **5**', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(clipG, 0, 16, 'Sogginess: **100%**', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8' });
  T(clipG, 0, 52, 'Egypt pyramids: **0**', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  // tiny raindrops on top
  [-55, 0, 55].forEach(dx => E('path', { d: `M${dx},-112 Q${dx + 6},-100 ${dx},-96 Q${dx - 6},-100 ${dx},-112 Z`, fill: '#38BDF8' }, clipG));

  // Right: Compass's proper survey badge + umbrella
  const umbG = G(panel); tr(umbG, 155, 6);
  E('rect', { x: -116, y: -96, width: 232, height: 192, rx: 16, fill: '#2B1D0E', stroke: GEO.gold, 'stroke-width': 4 }, umbG);
  // umbrella icon
  E('path', { d: 'M-54,-14 A54,48 0 0,1 54,-14 Z', fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, umbG);
  E('path', { d: 'M0,-62 V38 Q0,54 -14,54', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, umbG);
  T(umbG, 0, 82, 'CLOSED Q + UMBRELLA!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sub = T(panel, 0, 156, '“Fails COUNT, breaks ethics, AND rusts my dial!” — Compass', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(clipG, -155, 6, 0.94 + 0.08 * clamp(p2));
      tr(umbG, 155, 6, 0.90 + 0.14 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
