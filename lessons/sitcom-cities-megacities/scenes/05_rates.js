/* Scene 5: HICs vs LICs/NEEs & Counter-urbanisation.
   SHOWPIECE Custom Animated Urbanisation S-Curve SVG (Early LIC -> Steep Acceleration NEE/LIC -> High Plateau HIC)
   with all 7 exact 2023 country pins (Niger 17%, India 36%, Nigeria 54%, China 65%, UK 84%, Japan 92%, Singapore 100%),
   HIC vs LIC/NEE geoCompare, Counter-urbanisation reverse-arrow diagram, reasons card, Singapore special case, and 4-mark PEEL. */
scene('rates', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('monsoon');

  /* ---------- SHOWPIECE Custom SVG: Urbanisation S-Curve + 2023 Countries ('scurve' & 'countries') ---------- */
  const scG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, scG);
  T(scG, 0, -202, 'THE URBANISATION S-CURVE  (2023 % URBAN)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Plot area: x = -255..+295 (550 px), y = +135..-145 (280 px for 0%..100%)
  const sx0 = -255, sw = 550, sy0 = 135, sh = 280;
  const sx = f => sx0 + f * sw;
  const sy = pct => sy0 - (pct / 100) * sh;

  // Stage background bands
  E('rect', { x: sx(0),    y: sy0 - sh, width: sw * 0.28, height: sh, fill: '#F87171', opacity: 0.08 }, scG);
  E('rect', { x: sx(0.28), y: sy0 - sh, width: sw * 0.42, height: sh, fill: '#F5B731', opacity: 0.08 }, scG);
  E('rect', { x: sx(0.70), y: sy0 - sh, width: sw * 0.30, height: sh, fill: '#56D69B', opacity: 0.08 }, scG);

  // Horizontal gridlines + y-axis % labels
  [0, 25, 50, 75, 100].forEach(p => {
    E('line', { x1: sx0, y1: sy(p), x2: sx0 + sw, y2: sy(p), stroke: '#1E3A5F', 'stroke-width': 1.5 }, scG);
    T(scG, sx0 - 12, sy(p) + 6, p + '%', { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  E('path', { d: `M${sx0},${sy0 - sh} L${sx0},${sy0} L${sx0 + sw},${sy0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, scG);

  // Stage labels along bottom x-axis
  const stageLbls = [
    [sx(0.14), '1. Early (LIC)', '#FCA5A5'],
    [sx(0.49), '2. Fast surge (NEE/LIC)', '#FFE45C'],
    [sx(0.85), '3. Plateau (HIC)', '#56D69B'],
  ].map(([xx, txt, col]) => T(scG, xx, sy0 + 30, txt, { size: 17, weight: 800, anchor: 'middle', fill: col, font: FB }));

  // Smooth logistic S-curve path
  const curvePts = [];
  for (let i = 0; i <= 40; i++) {
    const f = i / 40;
    const pct = 100 / (1 + Math.exp(-7.2 * (f - 0.46)));
    curvePts.push([sx(f), sy(pct)]);
  }
  const sPath = E('path', {
    d: openPath(curvePts),
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, scG);

  // Exact 7 country markers from guide.ts (2023)
  // Solve inverse logistic f = 0.46 - ln(100/pct - 1)/7.2 (with Singapore placed cleanly at f=0.96, 100%)
  const cData = [
    ['Niger 17%',      0.24, 17,  '#F87171', 12,  22, 'start'],
    ['India 36%',      0.38, 36,  '#F5B731', 14,   6, 'start'],
    ['Nigeria 54%',    0.48, 54,  '#F5B731', -14,  6, 'end'],
    ['China 65%',      0.55, 65,  '#F5B731', 14,   6, 'start'],
    ['UK 84%',         0.69, 84,  '#56D69B', -14, -4, 'end'],
    ['Japan 92%',      0.80, 92,  '#56D69B', 10,  26, 'start'],
    ['Singapore 100%', 0.96, 100, '#FFE45C', -14, -8, 'end'],
  ];
  const cPins = cData.map(([lbl, f, pct, col, dx, dy, anc]) => {
    const pg = G(scG);
    const cx = sx(f), cy = sy(pct);
    E('circle', { cx, cy, r: 8.5, fill: col, stroke: '#0A2233', 'stroke-width': 3 }, pg);
    T(pg, cx + dx, cy + dy, lbl, { size: 17, weight: 800, anchor: anc, fill: '#FFFFFF', font: FB });
    return pg;
  });

  T(scG, 0, 206, 'Time & economic development →   (2023 approx. figures)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 'hic_lic': HICs vs LICs & NEEs comparison ---------- */
  const cmpHL = geoCompare(d.fg,
    { title: 'HICs (ALREADY HIGH)', body: '**UK 84% · Japan 92%**\nUrbanised in the **19th-century Industrial Revolution**\nAlready highly urban → % rises **slowly** now', col: GEO.sky },
    { title: 'LICs & NEEs (FASTEST)', body: '**Niger 17% → China 65%**\nLower starting point → urbanising **FASTEST** today!\nMost future growth in **Asia & Africa**', col: GEO.amber },
    { w: 710 }
  );

  /* ---------- 'counter': Counter-urbanisation reverse-arrow diagram ---------- */
  const cntG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.violet, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -168, 'COUNTER-URBANISATION  (HICs — e.g. UK since 1960s–70s)', { size: 21, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Left: Big congested HIC city
  E('rect', { x: -312, y: -120, width: 210, height: 220, rx: 16, fill: '#122A40', stroke: GEO.coral, 'stroke-width': 3 }, cntG);
  T(cntG, -207, -86, 'BIG HIC CITY', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [[-280, -34, 28, 72], [-246, -54, 34, 92], [-206, -42, 30, 80], [-170, -24, 26, 62]].forEach(([bx, by, bw, bh]) => {
    E('rect', { x: bx, y: by, width: bw, height: bh, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 1.5 }, cntG);
  });
  T(cntG, -207, 74, 'Crowded & pricey', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Small town / rural village
  E('rect', { x: 102, y: -120, width: 210, height: 220, rx: 16, fill: '#10352A', stroke: GEO.emerald, 'stroke-width': 3 }, cntG);
  T(cntG, 207, -86, 'TOWNS & VILLAGES', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M118,38 Q170,-10 220,24 Q264,0 296,38 Z', fill: '#16A34A' }, cntG);
  E('rect', { x: 184, y: -8, width: 44, height: 34, fill: '#FDE68A', stroke: '#0F172A', 'stroke-width': 2 }, cntG);
  E('polygon', { points: '176,-8 206,-32 236,-8', fill: '#DC2626', stroke: '#0F172A', 'stroke-width': 2 }, cntG);
  T(cntG, 207, 74, 'Quieter & greener', { size: 18, weight: 700, anchor: 'middle', fill: '#D1FAE5', font: FB });

  // Reverse arrow pointing right (out of city!)
  const revArr = arrow(cntG, -90, -10, 90, -10, { color: '#C084FC', width: 9, head: 22 });
  T(cntG, 0, -44, 'Moving OUT!', { size: 21, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(cntG, 0, 152, 'Moving **out of big cities** to smaller towns, villages & countryside', { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB });

  /* ---------- 'why_cnt': Reasons for counter-urbanisation ---------- */
  const whyCntCard = geoCard(d.fg, '**Why counter-urbanisation happens in HICs:**\n• **Leaving:** high city house prices, traffic congestion, pollution.\n• **Enabled by:** car ownership, better roads & **fast broadband**.\n• **Remote working** (grew after the **COVID-19 pandemic**) & retiring to the countryside!', { w: 700, size: 25, tab: 'COUNTER-URBANISATION', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* ---------- 'sg_case': Singapore special case ---------- */
  const sgCaseCard = geoCard(d.fg, '**Singapore — Special Case (City-State):**\n• **100% urban** — no rural countryside to migrate from or counter-urbanise to!\n• Population changes through **natural increase** and **international migration**.', { w: 690, size: 26, tab: 'SINGAPORE NOTE', tabCol: '#DC2626', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 'exam4': 4-mark PEEL blueprint ---------- */
  const examCard = geoCard(d.fg, '**4-Mark Exam Answer: Why LIC cities grow rapidly**\n• **Point 1 — Rural–urban migration:** push (few jobs, crop failure) + pull (paid work, schools, hospitals).\n• **Point 2 — Natural increase:** young migrants start families → births far exceed deaths.\n• **Link + Named city:** both reinforce each other — e.g. **Dhaka** or **Lagos**!', { w: 710, size: 24, tab: '4-MARK MODEL ANSWER', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('countries') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('hic_lic') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('counter') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('why_cnt') - 0.05, { set: 'room', cast: { monsoon: { x: 215, y: 465, s: 0.94, mood: 'happy', rain: 0.25 } } })
    .shot(at('sg_case') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('exam4') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } });

  d.pop(scG, at('scurve') + 0.05, end('countries') + 0.2, 775, 385);
  d.pop(cmpHL, at('hic_lic') + 0.06, end('hic_lic') + 0.2, 775, 375);
  d.pop(cntG, at('counter') + 0.06, end('counter') + 0.2, 775, 385);
  d.pop(whyCntCard, at('why_cnt') + 0.06, end('why_cnt') + 0.2, 775, 370);
  d.pop(sgCaseCard, at('sg_case') + 0.06, end('sg_case') + 0.2, 775, 365);
  d.pop(examCard, at('exam4') + 0.06, end('exam4') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // S-curve draws smoothly during 'scurve'
    const sp = P(t, at('scurve') + 0.12, 2.5, easeOut);
    sPath.setAttribute('stroke-dashoffset', (1 - sp).toFixed(4));
    stageLbls.forEach((lbl, i) => op(lbl, P(t, mid('scurve', 0.16 + i * 0.26), 0.35, pop)));
    // 7 country pins pop on in exact sequence during 'countries'
    cPins.forEach((pg, i) => op(pg, P(t, at('countries') + 0.15 + i * 0.45, 0.32, pop)));
    // Counter-urbanisation reverse arrow draws
    revArr.set(P(t, at('counter') + 0.25, 0.9, easeOut));
  };
});
