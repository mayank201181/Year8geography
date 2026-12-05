/* Scene 7: Quick-fire quiz + callback stinger (Maya gifts Monsoon a tiny sandcastle bucket & 20 cm fetch ruler;
   Monsoon promises gentle 6-per-minute constructive waves to build Room G3's widest sandcastle beach). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -188, width: 680, height: 376, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -132, 'MAYA’S WAVE-TANK GIFT FOR MONSOON', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 1.5 });

  // Left: Tiny sandcastle bucket & mini castle
  const bktG = G(panel); tr(bktG, -148, 2);
  E('circle', { r: 74, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 4.5 }, bktG);
  // Sandcastle silhouette
  E('rect', { x: -36, y: 12, width: 72, height: 28, rx: 4, fill: '#FDE047', stroke: '#92400E', 'stroke-width': 2.5 }, bktG);
  E('rect', { x: -34, y: -14, width: 20, height: 28, fill: '#FDE047', stroke: '#92400E', 'stroke-width': 2.5 }, bktG);
  E('rect', { x: 14, y: -14, width: 20, height: 28, fill: '#FDE047', stroke: '#92400E', 'stroke-width': 2.5 }, bktG);
  E('polygon', { points: '-36,-14 -24,-34 -12,-14', fill: '#EF4444', stroke: '#92400E', 'stroke-width': 2 }, bktG);
  E('polygon', { points: '12,-14 24,-34 36,-14', fill: '#38BDF8', stroke: '#92400E', 'stroke-width': 2 }, bktG);
  T(bktG, 0, 102, 'CONSTRUCTIVE ONLY!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: 20 cm fetch ruler badge
  const rulG = G(panel); tr(rulG, 148, 2);
  E('rect', { x: -102, y: -64, width: 204, height: 128, rx: 14, fill: '#0F2B3C', stroke: GEO.sky, 'stroke-width': 4 }, rulG);
  E('rect', { x: -82, y: -22, width: 164, height: 42, rx: 6, fill: '#FACC15', stroke: '#713F12', 'stroke-width': 2.5 }, rulG);
  for (let x = -68; x <= 68; x += 17) E('line', { x1: x, y1: -22, x2: x, y2: -6, stroke: '#1E293B', 'stroke-width': 2.5 }, rulG);
  T(rulG, 0, 12, '20 cm MAX FETCH', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(rulG, 0, 102, '6 WAVES / MIN!', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const sub = T(panel, 0, 154, '“Widest, gentlest sandcastle beach in Singapore!” — Monsoon', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(bktG, -148, 2, 0.9 + 0.14 * clamp(p2));
      tr(rulG, 148, 2, 0.9 + 0.14 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.22), 0.35, linear));
    },
  });
  return base;
});
