/* Scene 7: Quick-fire quiz + callback stinger (Maya gifts Compass a rubber 'About · Source · Year' boundary stamp
   so he retires his giant tape measure and St Davids, Tokyo & Jakarta can share the map table in peace). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -132, 'MAYA’S GIFT FOR COMPASS', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: retired giant tape measure badge
  const tapeG = G(panel); tr(tapeG, -152, 4);
  E('circle', { r: 72, fill: '#1E293B', stroke: GEO.amber, 'stroke-width': 5 }, tapeG);
  E('rect', { x: -44, y: -18, width: 88, height: 36, rx: 6, fill: '#FACC15', stroke: '#0F172A', 'stroke-width': 3 }, tapeG);
  for (let tx = -34; tx <= 34; tx += 12) E('line', { x1: tx, y1: -18, x2: tx, y2: -4, stroke: '#0F172A', 'stroke-width': 2.5 }, tapeG);
  T(tapeG, 0, 102, 'RETIRED TAPE!', { size: 19, weight: 800, anchor: 'middle', fill: GEO.amber });

  // Right: rubber 'ABOUT · SOURCE · YEAR' boundary stamp
  const stampG = G(panel); tr(stampG, 138, 4);
  E('rect', { x: -130, y: -74, width: 260, height: 148, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 4.5 }, stampG);
  E('rect', { x: -112, y: -54, width: 224, height: 108, rx: 10, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, stampG);
  T(stampG, 0, -16, 'BOUNDARY STAMP', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(stampG, 0, 16, 'ABOUT · SOURCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stampG, 0, 44, '& YEAR ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stampG, 0, 102, 'TOKYO & JAKARTA FRIENDLY!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const sub = T(panel, 0, 154, '“Goodbye St Davids panic!” — Compass', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(tapeG, -152, 4, 0.9 + 0.1 * clamp(p2));
      tr(stampG, 138, 4, 0.9 + 0.14 * clamp(p2), -4 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
