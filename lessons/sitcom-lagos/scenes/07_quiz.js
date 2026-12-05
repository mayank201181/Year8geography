/* Scene 7: Quick-fire quiz + callback stinger (Compass's ABUJA 1991 star & 15–20M RANGE badge;
   Monsoon parks his rain cloud neatly inside a dedicated BRT lane). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -195, width: 680, height: 390, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'ROOM G3 MAP UPGRADE', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: Giant ABUJA (1991) star badge
  const abjBadge = G(panel); tr(abjBadge, -155, -8);
  E('circle', { r: 74, fill: '#0F332B', stroke: '#56D69B', 'stroke-width': 5 }, abjBadge);
  E('polygon', { points: '0,-46 13,-14 46,-14 19,6 29,38 0,19 -29,38 -19,6 -46,-14 -13,-14', fill: '#FACC15', stroke: '#0A2233', 'stroke-width': 2.5 }, abjBadge);
  T(abjBadge, 0, 102, 'ABUJA (1991)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: 15–20M RANGE sticker + dedicated BRT lane
  const rngBadge = G(panel); tr(rngBadge, 155, -8);
  E('rect', { x: -115, y: -74, width: 230, height: 148, rx: 16, fill: '#0F2B3C', stroke: GEO.amber, 'stroke-width': 4 }, rngBadge);
  T(rngBadge, 0, -32, 'LAGOS POP.', { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(rngBadge, 0, 12, '15–20M+', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rngBadge, 0, 48, 'RANGE + SOURCE', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(rngBadge, 0, 102, 'DEDICATED BRT LANE', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const sub = T(panel, 0, 156, '“Rain cloud parked strictly in the BRT lane!” — Monsoon', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(abjBadge, -155, -8, 0.92 + 0.1 * clamp(p2));
      tr(rngBadge, 155, -8, 0.92 + 0.1 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
