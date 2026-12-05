/* Scene 6: Quick-fire quiz + callback stinger (Team Room G3 swaps Monsoon's fountain for a wetland park
   and scores 21 / 24 = 87.5% in the inter-class eco-city competition). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -195, width: 680, height: 390, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'INTER-CLASS ECO-CITY RESULT', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 1.5 });

  // Left: Wetland park mini-model badge
  const wetBadge = G(panel); tr(wetBadge, -155, -2);
  E('rect', { x: -112, y: -84, width: 224, height: 168, rx: 18, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 4 }, wetBadge);
  E('rect', { x: -94, y: 12, width: 188, height: 48, rx: 10, fill: '#0284C7' }, wetBadge);
  [-56, 0, 56].forEach(tx => {
    E('rect', { x: tx - 4, y: -22, width: 8, height: 34, fill: '#92400E' }, wetBadge);
    E('circle', { cx: tx, cy: -34, r: 20, fill: '#22C55E', stroke: '#14532D', 'stroke-width': 2 }, wetBadge);
  });
  T(wetBadge, 0, 42, 'WETLAND PARK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wetBadge, 0, 112, 'NO DESERT FOUNTAIN!', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Right: 21 / 24 = 87.5% trophy card
  const scBadge = G(panel); tr(scBadge, 155, -2);
  E('rect', { x: -112, y: -84, width: 224, height: 168, rx: 18, fill: '#1E293B', stroke: GEO.gold, 'stroke-width': 4 }, scBadge);
  T(scBadge, 0, -34, 'ROOM G3 SCORE', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(scBadge, 0, 22, '21 / 24', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scBadge, 0, 62, '87.5%!', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(scBadge, 0, 112, 'COMPASS APPROVED!', { size: 19, weight: 800, anchor: 'middle', fill: GEO.gold });

  const sub = T(panel, 0, 158, '“Why is Compass guarding my watering can?!” — Monsoon', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.emerald,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(wetBadge, -155, -2, 0.92 + 0.10 * clamp(p2));
      tr(scBadge, 155, -2, 0.92 + 0.10 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
