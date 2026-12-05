/* Scene 6: Quick-fire quiz + callback stinger (Monsoon rebuilds his balloons into a proper J-curve
   with 1804–2022 milestones and a zero baseline; Compass gives it ROOM G3 APPROVED). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -200, width: 690, height: 400, rx: 24, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -150, "MONSOON'S REBUILT J-CURVE BALLOONS", { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Proper axes starting at 0
  const gx0 = -240, gw = 480, gy0 = 112, gh = 215;
  E('path', { d: `M${gx0},${gy0 - gh} L${gx0},${gy0} L${gx0 + gw},${gy0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, panel);
  T(panel, gx0 - 12, gy0 + 6, '0', { size: 19, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  T(panel, gx0 - 12, gy0 - gh + 10, '8 bn', { size: 19, weight: 800, anchor: 'end', fill: '#BAE6FD', font: FB });
  T(panel, gx0 + 14, gy0 + 28, '1804', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(panel, gx0 + gw - 16, gy0 + 28, '2022', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // 8 balloons plotted along true J-curve milestones!
  const pts = [[1804, 1], [1927, 2], [1960, 3], [1974, 4], [1987, 5], [1999, 6], [2011, 7], [2022, 8]];
  const bCols = ['#38BDF8', '#22C55E', '#FACC15', '#FB923C', '#F472B6', '#A78BFA', '#2DD4BF', '#F87171'];
  const px = yr => gx0 + 14 + (yr - 1804) / 225 * (gw - 32);
  const py = bn => gy0 - (bn / 8.5) * gh;

  E('path', {
    d: 'M' + pts.map(([y, b]) => `${px(y).toFixed(1)},${py(b).toFixed(1)}`).join(' L'),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round',
  }, panel);

  const bNodes = pts.map(([y, b], i) => {
    const bg = G(panel); tr(bg, px(y), py(b));
    E('ellipse', { cx: 0, cy: 0, rx: 14, ry: 17, fill: bCols[i], stroke: '#0A2233', 'stroke-width': 2 }, bg);
    T(bg, 0, 6, String(b), { size: 15, weight: 800, anchor: 'middle', fill: '#0A2233' });
    return bg;
  });

  const sub = T(panel, 0, 174, 'Units labelled · Zero baseline · Falling death rates!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const stamp = geoStamp(panel, 'ROOM G3 APPROVED!', '#56D69B');
  tr(stamp, -62, -56, 0.72);

  const base = geoQuizScene(S, {
    accent: GEO.teal,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      geoPop(panel, t, at('sting1'), 760, 415);
      bNodes.forEach((bg, i) => op(bg, P(t, at('sting1') + 0.1 + i * 0.12, 0.25, pop)));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
      const sp = t >= at('sting2') + 0.2 ? P(t, at('sting2') + 0.2, 0.45, linear) : 0;
      stamp.set(sp);
    },
  });
  return base;
});
