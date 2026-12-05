/* Scene 7: Quick-fire quiz + callback stinger (Maya gifts Monsoon a mini white louvred Stevenson screen so he stops
   taping thermometers to sunny walls; Monsoon vows to stick strictly to pre-dawn Sumatra squalls). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -126, 'MAYA’S WEATHER STATION GIFT', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: mini white louvred Stevenson screen
  const scrBadge = G(panel); tr(scrBadge, -145, -18);
  E('rect', { x: -92, y: -74, width: 184, height: 148, rx: 14, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 4 }, scrBadge);
  E('line', { x1: -26, y1: 18, x2: -26, y2: 56, stroke: '#E2E8F0', 'stroke-width': 5 }, scrBadge);
  E('line', { x1: 26, y1: 18, x2: 26, y2: 56, stroke: '#E2E8F0', 'stroke-width': 5 }, scrBadge);
  E('rect', { x: -36, y: -32, width: 72, height: 50, rx: 4, fill: '#FFFFFF', stroke: '#94A3B8', 'stroke-width': 2.5 }, scrBadge);
  E('polygon', { points: '-46,-32 0,-54 46,-32', fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2.5 }, scrBadge);
  for (let ly = -22; ly <= 10; ly += 10) E('line', { x1: -26, y1: ly, x2: 26, y2: ly, stroke: '#64748B', 'stroke-width': 2.5 }, scrBadge);
  T(scrBadge, 0, 102, 'WHITE & LOUVRED!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: "Sumatra Squalls Only" permit badge
  const sqBadge = G(panel); tr(sqBadge, 145, -18);
  E('rect', { x: -92, y: -74, width: 184, height: 148, rx: 14, fill: '#0F2B3C', stroke: GEO.sky, 'stroke-width': 4 }, sqBadge);
  T(sqBadge, 0, -34, 'SINGAPORE', { size: 20, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(sqBadge, 0, -4, 'SQUALLS ONLY', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sqBadge, 0, 32, '40–80 km/h\n(No Cat 5!)', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });
  T(sqBadge, 0, 102, 'PRE-DAWN DEAL!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sub = T(panel, 0, 148, '“No more Category 5 Changi typhoons — promise!” — Monsoon', { size: 21, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(scrBadge, -145, -18, 0.9 + 0.14 * clamp(p2));
      tr(sqBadge, 145, -18, 0.9 + 0.14 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
