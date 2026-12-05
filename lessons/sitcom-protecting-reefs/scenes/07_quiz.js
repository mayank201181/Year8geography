/* Scene 7: Quick-fire quiz + callback stinger (Maya swaps Monsoon's "BAN EVERYONE" sign
   for Compass's laminated GBR zoning key and a Singapore MRT card to cut emissions). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -342, y: -190, width: 684, height: 380, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -134, 'MAYA’S REEF-SAVING SWAP', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: Laminated GBR Zoning Key card for Compass
  const kBadge = G(panel); tr(kBadge, -155, -2);
  E('rect', { x: -124, y: -88, width: 248, height: 176, rx: 16, fill: '#0F2B3C', stroke: GEO.emerald, 'stroke-width': 4 }, kBadge);
  T(kBadge, 0, -54, 'LAMINATED KEY', { size: 20, weight: 800, anchor: 'middle', fill: GEO.gold });
  [
    ['#4ADE80', 'Green = Grab nothing', -14],
    ['#F9A8D4', 'Pink = Please keep out', 22],
    ['#FDE047', 'Yellow = 1 line, 1 hook', 58],
  ].forEach(([col, txt, yy]) => {
    E('rect', { x: -108, y: yy - 14, width: 20, height: 20, rx: 4, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, kBadge);
    T(kBadge, -78, yy + 3, txt, { size: 17, weight: 700, fill: '#F1F5F9', font: FB });
  });
  T(kBadge, 0, 114, 'FOR COMPASS ✔', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Singapore MRT card for Monsoon
  const mBadge = G(panel); tr(mBadge, 155, -2);
  E('rect', { x: -124, y: -88, width: 248, height: 176, rx: 16, fill: '#1E293B', stroke: GEO.sky, 'stroke-width': 4 }, mBadge);
  E('rect', { x: -104, y: -68, width: 208, height: 42, rx: 10, fill: '#0284C7' }, mBadge);
  T(mBadge, 0, -40, 'SINGAPORE MRT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mBadge, 0, 8, 'CUT EMISSIONS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mBadge, 0, 44, '(Beats banning boats!)', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(mBadge, 0, 114, 'FOR MONSOON ✔', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const sub = T(panel, 0, 158, '“Pointing straight North in peace!” — Compass', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(kBadge, -155, -2, 0.92 + 0.1 * clamp(p2));
      tr(mBadge, 155, -2, 0.92 + 0.1 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
