/* Scene 7: Quick-fire quiz + callback stinger (Maya gifts Compass a waterproof North-arrow sticker & spare map key). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -126, 'MAYA’S FIELDWORK GIFT', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: giant waterproof North arrow badge
  const nBadge = G(panel); tr(nBadge, -145, 2);
  E('circle', { r: 74, fill: '#0F332B', stroke: '#38BDF8', 'stroke-width': 5 }, nBadge);
  E('polygon', { points: '0,-52 24,30 0,14 -24,30', fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, nBadge);
  T(nBadge, 0, -58, 'N', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nBadge, 0, 102, 'WATERPROOF!', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: spare map key card
  const kBadge = G(panel); tr(kBadge, 145, 2);
  E('rect', { x: -92, y: -74, width: 184, height: 148, rx: 14, fill: '#0F2B3C', stroke: GEO.gold, 'stroke-width': 4 }, kBadge);
  T(kBadge, 0, -40, 'SPARE KEY', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('circle', { cx: -52, cy: -6, r: 7, fill: '#FFFFFF' }, kBadge);
  E('path', { d: 'M-52,-19 V-11 M-56,-15 H-48', stroke: '#FFFFFF', 'stroke-width': 2.5 }, kBadge);
  T(kBadge, -30, 0, 'Church', { size: 21, weight: 700, fill: '#E2E8F0', font: FB });
  E('polygon', { points: '-52,22 -61,38 -43,38', fill: '#FDE047', stroke: '#FFFFFF', 'stroke-width': 1.5 }, kBadge);
  T(kBadge, -30, 38, 'Camp', { size: 21, weight: 700, fill: '#E2E8F0', font: FB });
  T(kBadge, 0, 102, 'CHECK FIRST!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const sub = T(panel, 0, 152, '“Pointing straight North with joy!” — Compass', { size: 25, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(nBadge, -145, 2, 0.9 + 0.14 * clamp(p2));
      tr(kBadge, 145, 2, 0.9 + 0.14 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
