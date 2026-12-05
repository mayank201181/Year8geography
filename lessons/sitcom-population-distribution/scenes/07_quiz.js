/* Scene 7: Quick-fire quiz + callback stinger (Maya hands Monsoon unevenly-buttered Earth toast
   with all butter piled in the East Asia / Nile corner, zero butter in the Sahara, plus a Choropleth Key badge!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'MAYA’S UNEVEN EARTH TOAST', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: Slice of toast with butter piled in one corner (East Asia & Nile) and dry Sahara corner
  const toast = G(panel); tr(toast, -135, 8);
  E('rect', { x: -110, y: -96, width: 220, height: 184, rx: 26, fill: '#B45309', stroke: '#78350F', 'stroke-width': 4 }, toast);
  E('rect', { x: -94, y: -80, width: 188, height: 152, rx: 16, fill: '#FEF3C7' }, toast);
  // Giant lumpy butter pile in top-right corner
  E('ellipse', { cx: 36, cy: -22, rx: 48, ry: 42, fill: '#F59E0B', stroke: '#B45309', 'stroke-width': 3 }, toast);
  T(toast, 36, -24, 'East Asia', { size: 16, weight: 800, anchor: 'middle', fill: '#78350F' });
  T(toast, 36, -4, '& Nile!', { size: 16, weight: 800, anchor: 'middle', fill: '#78350F' });
  // Dry Sahara corner
  T(toast, -44, 42, 'Sahara:', { size: 16, weight: 800, anchor: 'middle', fill: '#92400E', font: FB });
  T(toast, -44, 62, '0 butter!', { size: 16, weight: 700, anchor: 'middle', fill: '#DC2626', font: FB });

  // Right: Mini Choropleth Key Badge for Monsoon
  const keyB = G(panel); tr(keyB, 155, 8);
  E('rect', { x: -115, y: -96, width: 230, height: 184, rx: 16, fill: '#0F2B3C', stroke: GEO.teal, 'stroke-width': 4 }, keyB);
  T(keyB, 0, -58, 'CHECK KEY FIRST!', { size: 20, weight: 800, anchor: 'middle', fill: GEO.gold });
  [
    ['#B45309', 'Dense (Bangladesh)'],
    ['#F59E0B', 'Medium'],
    ['#FEF9C3', 'Sparse (Sahara)'],
  ].forEach(([col, lbl], i) => {
    const yy = -30 + i * 36;
    E('rect', { x: -94, y: yy, width: 24, height: 18, rx: 4, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, keyB);
    T(keyB, -60, yy + 15, lbl, { size: 16, weight: 700, fill: '#E2E8F0', font: FB });
  });

  const sub = T(panel, 0, 152, '“Raining on Bangladesh’s rice fields instead!” — Monsoon', { size: 23, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(toast, -135, 8, 0.92 + 0.1 * clamp(p2));
      tr(keyB, 155, 8, 0.92 + 0.1 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
