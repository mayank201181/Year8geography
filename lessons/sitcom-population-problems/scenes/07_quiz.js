/* Scene 7: Quick-fire quiz + callback stinger (Maya gifts Monsoon a giant pizza box stamped
   'RESOURCES × TECHNOLOGY' — 5 characters, 10 slices = OPTIMUM PIZZA!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -340, y: -190, width: 680, height: 380, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -136, 'MAYA’S GIFT FOR MONSOON', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: Pizza box stamped RESOURCES x TECHNOLOGY
  const boxG = G(panel); tr(boxG, -150, -10);
  E('rect', { x: -120, y: -90, width: 240, height: 180, rx: 14, fill: '#B45309', stroke: '#FEF3C7', 'stroke-width': 4 }, boxG);
  E('rect', { x: -102, y: -72, width: 204, height: 144, rx: 8, fill: '#FEF3C7', stroke: '#92400E', 'stroke-width': 2.5 }, boxG);
  T(boxG, 0, -28, 'RESOURCES', { size: 24, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  T(boxG, 0, 6, '×', { size: 26, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(boxG, 0, 38, 'TECHNOLOGY', { size: 23, weight: 800, anchor: 'middle', fill: '#0F766E' });

  // Right: Giant 10-slice Optimum Pizza
  const pieG = G(panel); tr(pieG, 155, -10);
  E('circle', { r: 88, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 5 }, pieG);
  E('circle', { r: 72, fill: '#FACC15', stroke: '#B45309', 'stroke-width': 3 }, pieG);
  for (let i = 0; i < 10; i++) {
    const a = (i * TAU) / 10;
    E('line', { x1: 0, y1: 0, x2: Math.cos(a) * 72, y2: Math.sin(a) * 72, stroke: '#92400E', 'stroke-width': 2.5 }, pieG);
  }
  [[-34, -22], [30, -28], [40, 16], [-12, 40], [-42, 20], [10, -8], [24, 36]].forEach(([px, py]) =>
    E('circle', { cx: px, cy: py, r: 8, fill: '#DC2626', stroke: '#7F1D1D', 'stroke-width': 2 }, pieG)
  );
  T(pieG, 0, 118, '5 Cast · 10 Slices', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  const sub = T(panel, 0, 164, '“Room G3 has officially reached OPTIMUM PIZZA!” — Monsoon', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(boxG, -150, -10, 0.92 + 0.1 * clamp(p2));
      tr(pieG, 155, -10, 0.92 + 0.14 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
