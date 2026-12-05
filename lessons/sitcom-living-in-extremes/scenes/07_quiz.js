/* Scene 7: Quick-fire quiz + callback stinger (Maya swaps Monsoon's cotton T-shirt for a 3-layer shell
   and lifts his toy cabin onto toothpick piles!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, 'MAYA’S EXPEDITION UPGRADE', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold, ls: 2 });

  // Left: Three-layer waterproof shell jacket badge
  const jBadge = G(panel); tr(jBadge, -152, 4);
  E('rect', { x: -120, y: -96, width: 240, height: 192, rx: 18, fill: '#0F2B3C', stroke: '#38BDF8', 'stroke-width': 4 }, jBadge);
  // jacket silhouette
  E('path', { d: 'M-38,-62 L-72,-28 L-52,-8 L-34,-26 L-34,48 L34,48 L34,-26 L52,-8 L72,-28 L38,-62 L18,-48 L0,-54 L-18,-48 Z', fill: '#0EA5E9', stroke: '#FFFFFF', 'stroke-width': 3 }, jBadge);
  E('line', { x1: 0, y1: -54, x2: 0, y2: 48, stroke: '#FFE45C', 'stroke-width': 3 }, jBadge);
  T(jBadge, 0, 80, '3-LAYER SHELL!', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Right: Toy cabin lifted on toothpick piles over ice cubes
  const pBadge = G(panel); tr(pBadge, 152, 4);
  E('rect', { x: -120, y: -96, width: 240, height: 192, rx: 18, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 4 }, pBadge);
  // ice cubes solid below
  E('rect', { x: -88, y: 28, width: 176, height: 24, rx: 6, fill: '#BAE6FD', stroke: '#38BDF8', 'stroke-width': 2.5 }, pBadge);
  // outer toothpick piles so center air-gap label has clean space
  [-62, 62].forEach(px => E('rect', { x: px - 4, y: -18, width: 8, height: 48, fill: '#FDE68A', stroke: '#92400E', 'stroke-width': 1.5 }, pBadge));
  // cabin raised safely
  E('polygon', { points: '-72,-50 0,-82 72,-50', fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, pBadge);
  E('rect', { x: -64, y: -50, width: 128, height: 32, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2 }, pBadge);
  T(pBadge, 0, 12, 'AIR GAP ✓', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(pBadge, 0, 80, 'TOOTHPICK PILES!', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  const sub = T(panel, 0, 156, '“Blizzard time — without sinking Room G3!” — Monsoon', { size: 23, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 405);
      const p2 = P(t, at('sting2'), 0.4, pop);
      tr(jBadge, -152, 4, 0.9 + 0.12 * clamp(p2));
      tr(pBadge, 152, 4, 0.9 + 0.12 * clamp(p2));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
