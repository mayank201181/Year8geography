/* Scene 7: Quick-fire quiz + callback stinger (Maya's updated expedition checklist bans Monsoon's umbrella
   for both Sahara and Antarctica, sending Monsoon to the wet Khasi Hills instead!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -140, 'MONSOON’S UPDATED PACKING LIST', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 1 });

  const rows = [
    [-68, true, 'Thermal jacket — Kilimanjaro (5,900 m)', '#56D69B'],
    [-2, true, 'Sunblock + warm layers — Saharan nights', '#56D69B'],
    [64, false, 'Giant umbrella — Sahara (20 mm) & Antarctica (<50 mm)!', '#FCA5A5'],
  ].map(([ry, ok, txt, col]) => {
    const rg = G(panel); tr(rg, 0, ry);
    E('rect', { x: -315, y: -26, width: 630, height: 52, rx: 12, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, rg);
    tr(ok ? tick(rg, 12, '#56D69B') : cross(rg, 11, '#EF4444'), -284, 0);
    T(rg, -254, 7, txt, { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  const sub = T(panel, 0, 142, '“Fine — taking my raincoat to the Khasi Hills!” — Monsoon', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      rows.forEach((rg, i) => op(rg, P(t, mid('sting1', 0.1 + i * 0.25), 0.3, pop)));
      op(sub, P(t, mid('sting2', 0.2), 0.35, linear));
    },
  });
  return base;
});
