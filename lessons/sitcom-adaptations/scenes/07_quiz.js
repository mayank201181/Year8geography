/* Scene 7: Quick-fire quiz + callback stinger (Maya gifts Monsoon a camel-hump lunchbox labelled FAT ONLY
   plus a globe pinning polar bears strictly to the North Pole). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -185, width: 680, height: 370, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -126, 'MAYA’S MYTH-BUSTING GIFT', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: camel-hump lunchbox ("FAT ONLY")
  const lBox = G(panel); tr(lBox, -148, 4);
  E('path', { d: 'M-82,42 L-82,-4 Q0,-96 82,-4 L82,42 Z', fill: '#E5B87E', stroke: '#FFE45C', 'stroke-width': 4 }, lBox);
  E('path', { d: 'M-26,-52 Q0,-86 26,-52', fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, lBox);
  E('rect', { x: -64, y: -12, width: 128, height: 38, rx: 8, fill: '#0F332B', stroke: '#56D69B', 'stroke-width': 2.5 }, lBox);
  T(lBox, 0, 14, 'FAT ONLY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lBox, 0, 86, 'HUMP LUNCHBOX', { size: 20, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Right: North vs South split globe badge
  const gBox = G(panel); tr(gBox, 148, 4);
  E('circle', { r: 72, fill: '#0369A1', stroke: '#38BDF8', 'stroke-width': 4 }, gBox);
  E('line', { x1: -72, y1: 0, x2: 72, y2: 0, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, gBox);
  T(gBox, 0, -24, 'N · BEARS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gBox, 0, 32, 'S · PENGUINS', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gBox, 0, 98, 'NEVER MEET!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const sub = T(panel, 0, 152, '“No more polar bears & penguins in one suitcase!” — Monsoon', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(lBox, -148, 4, 0.92 + 0.12 * clamp(p2));
      tr(gBox, 148, 4, 0.92 + 0.12 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.22), 0.35, linear));
    },
  });
  return base;
});
