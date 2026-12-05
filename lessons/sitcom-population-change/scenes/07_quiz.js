/* Scene 7: Quick-fire quiz + callback stinger (Maya gifts Monsoon four labelled rubber bath plugs: B, I, D, E). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'MAYA’S GIFT FOR MONSOON', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Four rubber bath plugs with brass chains: B, I, D, E
  const plugSpec = [
    [-210, 'B', 'Births (+)', '#22C55E'],
    [-70, 'I', 'Immig. (+)', '#38BDF8'],
    [70, 'D', 'Deaths (−)', '#F59E0B'],
    [210, 'E', 'Emig. (−)', '#EF4444'],
  ];
  const plugs = plugSpec.map(([px, ltr, sub, col]) => {
    const pg = G(panel); tr(pg, px, -4);
    // metal chain arc at top
    E('path', { d: 'M0,-58 C0,-84 22,-84 22,-66', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 4, 'stroke-dasharray': '5 4' }, pg);
    E('circle', { cx: 0, cy: -52, r: 10, fill: 'none', stroke: '#FACC15', 'stroke-width': 4 }, pg);
    // rubber plug body
    E('circle', { r: 48, fill: col, stroke: '#FFFFFF', 'stroke-width': 4 }, pg);
    E('circle', { r: 37, fill: 'rgba(10,28,44,0.28)' }, pg);
    T(pg, 0, 15, ltr, { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(pg, 0, 82, sub, { size: 19, weight: 800, anchor: 'middle', fill: col, font: FB });
    return pg;
  });

  const sub = T(panel, 0, 146, '“Dry clouds indoors — until Extreme Weather!” — Monsoon', { size: 23, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      plugs.forEach((pg, i) => {
        const p = P(t, at('sting1') + 0.15 + i * 0.14, 0.35, pop);
        const p2 = P(t, at('sting2'), 0.4, pop);
        op(pg, clamp(p * 2));
        tr(pg, plugSpec[i][0], -4, Math.max(0.01, (0.75 + 0.25 * p) * (1 + 0.08 * clamp(p2))));
      });
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
