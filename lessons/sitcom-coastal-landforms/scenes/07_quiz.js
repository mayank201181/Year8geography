/* Scene 7: Quick-fire quiz + callback stinger (Maya gifts Monsoon a gentle Constructive Wave badge,
   and Monsoon proves he finally labelled the prevailing-wind arrow for Compass). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -126, 'FIELDWORK BUS GIFT', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: Gentle Constructive Wave badge
  const wBadge = G(panel); tr(wBadge, -148, 2);
  E('circle', { r: 74, fill: '#0F332B', stroke: '#56D69B', 'stroke-width': 5 }, wBadge);
  E('path', { d: 'M-46,8 Q-23,-14 0,8 Q23,30 46,8', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 6, 'stroke-linecap': 'round' }, wBadge);
  T(wBadge, 0, -26, '6–8 / min', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wBadge, 0, 102, 'CONSTRUCTIVE!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Labelled Prevailing Wind Arrow sticker
  const aBadge = G(panel); tr(aBadge, 148, 2);
  E('rect', { x: -94, y: -74, width: 188, height: 148, rx: 14, fill: '#0F2B3C', stroke: GEO.gold, 'stroke-width': 4 }, aBadge);
  T(aBadge, 0, -40, 'WIND ARROW', { size: 21, weight: 800, anchor: 'middle', fill: GEO.gold });
  arrow(aBadge, -52, 34, 46, -12, { color: '#38BDF8', width: 6, head: 16 });
  T(aBadge, 0, 56, 'Prevailing SW', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(aBadge, 0, 102, 'LABELLED ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sub = T(panel, 0, 152, '“Zero classroom flooding — promised!” — Monsoon', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(wBadge, -148, 2, 0.9 + 0.14 * clamp(p2));
      tr(aBadge, 148, 2, 0.9 + 0.14 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
