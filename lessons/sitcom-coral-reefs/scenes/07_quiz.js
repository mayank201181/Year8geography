/* Scene 7: Quick-fire quiz + callback stinger (Maya swaps Monsoon's watering can for a snorkel mask & sun hat
   for Singapore's Sisters' Islands Marine Park!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -188, width: 690, height: 376, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -130, 'SISTERS’ ISLANDS FIELDWORK SWAP', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 1 });

  // Left: banned watering can badge
  const canBadge = G(panel); tr(canBadge, -155, 2);
  E('circle', { r: 74, fill: '#3B151B', stroke: '#EF4444', 'stroke-width': 5 }, canBadge);
  E('rect', { x: -30, y: -18, width: 46, height: 36, rx: 6, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2 }, canBadge);
  E('path', { d: 'M16,-6 L42,-22 L46,-10 L16,6 Z', fill: '#16A34A', stroke: '#FFFFFF', 'stroke-width': 2 }, canBadge);
  E('line', { x1: -50, y1: -50, x2: 50, y2: 50, stroke: '#EF4444', 'stroke-width': 8, 'stroke-linecap': 'round' }, canBadge);
  T(canBadge, 0, 102, 'NO FRESH MUDDY RAIN!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: snorkel mask & sun hat badge
  const maskBadge = G(panel); tr(maskBadge, 155, 2);
  E('circle', { r: 74, fill: '#0F332B', stroke: '#56D69B', 'stroke-width': 5 }, maskBadge);
  // snorkel goggles
  E('rect', { x: -46, y: -18, width: 92, height: 42, rx: 16, fill: '#38BDF8', stroke: '#FFE45C', 'stroke-width': 4 }, maskBadge);
  E('path', { d: 'M46,-6 L56,-6 L56,-48', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, maskBadge);
  // sun hat brim above
  E('ellipse', { cx: 0, cy: -36, rx: 40, ry: 9, fill: '#FDE047', stroke: '#92400E', 'stroke-width': 2.5 }, maskBadge);
  E('path', { d: 'M-22,-36 Q0,-64 22,-36 Z', fill: '#FACC15', stroke: '#92400E', 'stroke-width': 2.5 }, maskBadge);
  T(maskBadge, 0, 102, 'WARM · CLEAR · SALTY!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const sub = T(panel, 0, 154, '“For Singapore’s 250+ hard coral species!” — Monsoon', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(canBadge, -155, 2, 0.9 + 0.14 * clamp(p2));
      tr(maskBadge, 155, 2, 0.9 + 0.14 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
