/* Scene 1: Why birth rates rise and fall.
   Definitions card, animated 6-country TFR bar chart (~2023) with dashed Replacement Level 2.1,
   Economic Asset vs Cost geoCompare, Girls-Pills-Bills-Cities 4-row panel, RNI calculation + DIVIDE BY 10 stamp,
   chart subtraction/ratio card, Bangladesh case study, Anti- vs Pro-natalist policies, Time Lag visual. */
scene('births', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('atlas'); d.who('compass'); d.who('monsoon');

  /* Definitions ('defs') */
  const defsCard = geoCard(d.fg, '**Birth rate:** live births per **1,000 people** per year\n**Total fertility rate (TFR):** average children per woman\n**Replacement level:** TFR of about **2.1** (replaces both parents)', { w: 690, size: 28, tab: 'KEY DEFINITIONS', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- SHOWPIECE: 6-Country TFR Bar Chart ('chart') ---------- */
  const barG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, barG);
  T(barG, 0, -188, 'TOTAL FERTILITY RATE (APPROX., 2023)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const bx0 = -265, bw = 560, by0 = 148, bh = 280; // 0..7 children -> 40 px per child
  const yVal = v => by0 - (v / 7) * bh;
  for (let v = 0; v <= 7; v++) {
    const yy = yVal(v);
    E('line', { x1: bx0, y1: yy, x2: bx0 + bw, y2: yy, stroke: '#1E3A5F', 'stroke-width': 1.4 }, barG);
    T(barG, bx0 - 12, yy + 6, String(v), { size: 19, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  }
  E('path', { d: `M${bx0},${by0 - bh} L${bx0},${by0} L${bx0 + bw},${by0}`, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, barG);

  const countries = [
    ['Niger', 6.0, '≈6.0', '#F59E0B'],
    ['Bangladesh', 2.0, '≈2.0', '#22C55E'],
    ['UK', 1.4, '≈1.4', '#818CF8'],
    ['Japan', 1.2, '≈1.2', '#818CF8'],
    ['Singapore', 0.97, '0.97', '#F87171'],
    ['S. Korea', 0.72, '≈0.72', '#EF4444'],
  ];
  const bars = countries.map(([name, val, lbl, col], i) => {
    const cx = bx0 + 52 + i * 92;
    const hMax = (val / 7) * bh;
    const rect = E('rect', { x: cx - 28, y: by0 - hMax, width: 56, height: hMax, rx: 6, fill: col, stroke: '#0A2233', 'stroke-width': 2.5 }, barG);
    const inside = name === 'Bangladesh';
    const valT = T(barG, cx, inside ? by0 - hMax + 24 : by0 - hMax - 10, lbl, { size: 19, weight: 800, anchor: 'middle', fill: inside ? '#0A2233' : '#FFE45C', font: FB });
    T(barG, cx, by0 + 26, name, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { rect, valT, hMax, cx };
  });
  const repY = yVal(2.1);
  const repLine = E('line', { x1: bx0, y1: repY, x2: bx0 + bw, y2: repY, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, barG);
  const repChip = chip(barG, 'Replacement level: 2.1', { size: 20, fill: '#78350F', stroke: '#FFE45C', sw: 2.5, padX: 12, h: 34 });
  tr(repChip, 165, repY - 26);
  T(barG, 0, 206, 'Singapore figure = residents (2023) · values approximate & rounded', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* Asset vs Cost ('asset') */
  const assetCmp = geoCompare(d.fg,
    { title: 'HIGH BIRTH RATES', body: 'Children = **economic asset**\n• Farm labour & old-age pension\n• High infant mortality\n• Early marriage, scarce contraception', col: GEO.amber },
    { title: 'LOW BIRTH RATES', body: 'Children = **economic cost**\n• Housing, tuition & childcare\n• Women educated & working\n• Easy access to contraception', col: GEO.sky },
    { w: 710 }
  );

  /* Girls, Pills, Bills, Cities ('down') */
  const gpbcG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, gpbcG);
  T(gpbcG, 0, -178, 'WHY BIRTH RATES FALL: GIRLS, PILLS, BILLS, CITIES', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const gpbcRows = [
    ['GIRLS', 'Women’s education — often **strongest!**', GEO.rose],
    ['PILLS', 'Cheap **contraception** & family planning', GEO.sky],
    ['BILLS', 'High **costs**: housing, tuition, childcare', GEO.amber],
    ['CITIES', '**Urbanisation**: city children cost money', GEO.violet],
  ].map(([tag, txt, col], i) => {
    const r = G(gpbcG); tr(r, 0, -112 + i * 86);
    E('rect', { x: -318, y: -32, width: 636, height: 68, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    const ch = chip(r, tag, { size: 20, fill: col, color: '#0A2233', stroke: '#FFFFFF', sw: 2, padX: 11, h: 34 });
    tr(ch, -252, 2);
    T(r, -182, 9, txt, { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* Rate of natural increase calculation ('rni') */
  const rniSteps = geoSteps(d.fg, 'RATE OF NATURAL INCREASE (%)', [
    'Birth rate **45** − death rate **9** = **36/1,000**',
    'Percent = out of 100 → **divide by 10**',
    '**36 ÷ 10 = 3.6% per year** (fast growth!)',
  ], { w: 710, stroke: GEO.gold });
  const divStamp = geoStamp(d.fg, 'DIVIDE BY 10!', '#FFE45C');

  /* Chart reading calculations ('gap') */
  const gapCard = geoCard(d.fg, '**Reading the TFR Bar Chart:**\n• Below replacement: **2.1 − 0.97 = 1.13** fewer children (Singapore)\n• Ratio: **6.0 ÷ 0.72 ≈ 8.3 times** more children in Niger than S. Korea!', { w: 690, size: 27, tab: 'WORKED EXAMPLES', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* Bangladesh case study ('bang') */
  const bangStat = geoStat(d.fg, '6–7  →  ≈ 2.0', 'Bangladesh TFR · 1970s to today (girls’ schooling)', { w: 650, size: 58, tab: 'CASE STUDY: BANGLADESH', tabCol: '#15803D', stroke: GEO.emerald });

  /* Policies compare ('policy') */
  const polCmp = geoCompare(d.fg,
    { title: 'ANTI-NATALIST', body: 'Discourage births\n**China One-Child Policy**\n(**1980–2015**)', col: GEO.coral },
    { title: 'PRO-NATALIST', body: 'Encourage births\n**Singapore Baby Bonus (2001)**\nPaid leave + HDB priority (TFR **0.97**)', col: GEO.teal },
    { w: 700 }
  );

  /* Time lag ('lag') */
  const lagCard = geoCard(d.fg, '**The Time Lag:**\n1. Healthcare cuts **infant mortality** straight away.\n2. Parents take a **generation** to trust children will survive.\n3. Large families continue briefly → **population boom!**', { w: 670, size: 27, tab: 'WHY IT BOOMS', tabCol: '#6366F1', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('chart') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('asset') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('down') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rni') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('gap') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bang') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'happy' } } })
    .shot(at('policy') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'neutral', clip: 1 } } })
    .shot(at('lag') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.6 } } });

  d.pop(defsCard, at('defs') + 0.06, end('defs') + 0.2, 775, 365);
  d.pop(barG, at('chart') + 0.05, end('chart') + 0.2, 775, 385);
  d.pop(assetCmp, at('asset') + 0.06, end('asset') + 0.2, 775, 375);
  d.pop(gpbcG, at('down') + 0.06, end('down') + 0.2, 775, 385);
  d.pop(rniSteps, at('rni') + 0.06, end('rni') + 0.2, 775, 320);
  d.pop(gapCard, at('gap') + 0.06, end('gap') + 0.2, 775, 365);
  d.pop(bangStat, at('bang') + 0.06, end('bang') + 0.2, 785, 370);
  d.pop(polCmp, at('policy') + 0.06, end('policy') + 0.2, 775, 375);
  d.pop(lagCard, at('lag') + 0.06, end('lag') + 0.2, 785, 370);

  return t => {
    d.upd(t);
    // animate 6 TFR bars growing up
    bars.forEach((b, i) => {
      const bp = P(t, at('chart') + 0.2 + i * 0.28, 0.55, easeOut);
      const h = Math.max(1, b.hMax * bp);
      attr(b.rect, 'y', by0 - h);
      attr(b.rect, 'height', h);
      op(b.valT, bp > 0.6 ? clamp((bp - 0.6) * 2.5) : 0);
    });
    const rp = P(t, mid('chart', 0.68), 0.45, easeOut);
    op(repLine, rp); op(repChip, rp);
    // GPBC rows stagger
    gpbcRows.forEach((r, i) => op(r, P(t, mid('down', 0.08 + i * 0.20), 0.3, pop)));
    // RNI steps + stamp
    const rs = t < at('rni') ? 0 : 1 + clamp((t - at('rni')) / Math.max(0.5, (end('rni') - at('rni')) * 0.68)) * 2.4;
    rniSteps.step(rs);
    const stOn = win(t, mid('rni', 0.60), end('rni') + 0.2, 0.15);
    tr(divStamp, 775, 555);
    divStamp.set(stOn > 0 ? P(t, mid('rni', 0.60), 0.4, linear) : 0);
    if (stOn <= 0.01) op(divStamp, 0);
  };
});
