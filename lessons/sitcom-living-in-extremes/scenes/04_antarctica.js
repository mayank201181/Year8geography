/* Scene 4: Positive tourism in Antarctica?
   Antarctica overview, Antarctic Treaty (1959/1961) & Madrid Protocol (1991/1998),
   SHOWPIECE animated Tourist Growth Bar Chart (46k -> 74k -> 105k -> 122k, +65%),
   IAATO 100-500-20-5 rule board, 380-passenger landing-group rounding calculator (3.8 -> 4 groups, 5 guides),
   Biosecurity checklist, Ambassador Effect + Port Lockroy, and Sustainability comparison. */
scene('antarctica', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('maya'); d.who('compass');

  /* ---------- 1. Antarctica Facts ('fact') ---------- */
  const factG = G(d.fg);
  E('rect', { x: -340, y: -215, width: 680, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, factG);
  T(factG, 0, -166, 'ANTARCTICA — THE FROZEN CONTINENT', { size: 25, weight: 800, anchor: 'middle', fill: GEO.sky });
  const statBoxes = [
    ['14 million km²', 'Total area', '#FFE45C', -155, -72],
    ['~98% ICE', 'Coldest · windiest · driest', '#7DD3FC', 155, -72],
  ].map(([big, sub, col, cx, cy]) => {
    const b = G(factG); tr(b, cx, cy);
    E('rect', { x: -145, y: -56, width: 290, height: 112, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -4, big, { size: 34, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 34, sub, { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return b;
  });
  const noRes = G(factG); tr(noRes, 0, 96);
  E('rect', { x: -305, y: -64, width: 610, height: 128, rx: 16, fill: 'rgba(59,17,23,0.72)', stroke: '#EF4444', 'stroke-width': 3 }, noRes);
  T(noRes, 0, -18, 'NO INDIGENOUS OR PERMANENT RESIDENTS!', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(noRes, 0, 20, 'Only temporary scientists & support staff at research stations', { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB });
  T(noRes, 0, 48, '(Unlike the Arctic, which has indigenous Inuit communities)', { size: 19, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* ---------- 2. Antarctic Treaty & Madrid Protocol ('treaty') ---------- */
  const trG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, trG);
  T(trG, 0, -182, 'WHO MAKES THE RULES IN ANTARCTICA?', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const tr1 = G(trG); tr(tr1, 0, -76);
  E('rect', { x: -315, y: -74, width: 630, height: 148, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, tr1);
  T(tr1, -290, -38, 'ANTARCTIC TREATY · Signed 1959 · In force 1961', { size: 22, weight: 800, fill: '#7DD3FC' });
  T(tr1, -290, 0, '• Signed by **12 countries** (now **50+** nations)', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(tr1, -290, 32, '• **Peace & science only** — no military or nuclear tests', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(tr1, -290, 62, '• Territorial land claims are **frozen**', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });

  const tr2 = G(trG); tr(tr2, 0, 108);
  E('rect', { x: -315, y: -72, width: 630, height: 144, rx: 16, fill: 'rgba(15,51,43,0.9)', stroke: '#22C55E', 'stroke-width': 3 }, tr2);
  T(tr2, -290, -34, 'MADRID PROTOCOL · Agreed 1991 · In force 1998', { size: 22, weight: 800, fill: '#86EFAC' });
  T(tr2, -290, 8, '• **Bans mining** across Antarctica', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(tr2, -290, 44, '• Makes **environmental protection compulsory** for all trips!', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#86EFAC', font: FB });

  /* ---------- 3. SHOWPIECE: Antarctic Tourist Growth Bar Chart ('chart') ---------- */
  const chG = G(d.fg);
  E('rect', { x: -350, y: -242, width: 700, height: 484, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.sky, 'stroke-width': 4 }, chG);
  T(chG, 0, -198, 'ANTARCTIC VISITORS (IAATO · NOV–MAR · FROM USHUAIA)', { size: 20, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Plot area: x0 = -238, yBase = 88, plotH = 236 (max 140,000)
  const x0 = -238, yBase = 88, plotH = 236, maxV = 140000;
  [0, 40000, 80000, 120000].forEach(v => {
    const yy = yBase - (v / maxV) * plotH;
    E('line', { x1: x0, y1: yy, x2: 292, y2: yy, stroke: '#1E4A66', 'stroke-width': 1.5 }, chG);
    T(chG, x0 - 12, yy + 6, v === 0 ? '0' : (v / 1000) + 'k', { size: 18, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });
  E('line', { x1: x0, y1: yBase - plotH, x2: x0, y2: yBase, stroke: '#7DD3FC', 'stroke-width': 2.5 }, chG);
  E('line', { x1: x0, y1: yBase, x2: 292, y2: yBase, stroke: '#7DD3FC', 'stroke-width': 2.5 }, chG);

  const barSpec = [
    ['2007–08', 46000, '#38BDF8', -168],
    ['2019–20', 74000, '#60A5FA', -38],
    ['2022–23', 105000, '#F59E0B', 92],
    ['2023–24', 122000, '#EF4444', 222],
  ];
  const bars = barSpec.map(([lbl, val, col, cx]) => {
    const fullH = (val / maxV) * plotH;
    const rect = E('rect', { x: cx - 42, y: yBase, width: 84, height: 0, rx: 8, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, chG);
    const valT = T(chG, cx, yBase - fullH - 10, '≈' + val.toLocaleString(), { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(chG, cx, yBase + 26, lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { rect, valT, fullH };
  });
  const pctBox = G(chG); tr(pctBox, 0, 178);
  E('rect', { x: -318, y: -42, width: 636, height: 84, rx: 16, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, pctBox);
  T(pctBox, 0, -8, '2019–20 → 2023–24: (122,000 − 74,000) ÷ 74,000 × 100', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(pctBox, 0, 26, '= 48,000 ÷ 74,000 × 100 ≈ **+65% INCREASE!**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  /* ---------- 4. IAATO 100-500-20-5 Board ('iaato') ---------- */
  const iaG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, iaG);
  T(iaG, 0, -182, 'IAATO RULES (FOUNDED 1991) · 100 – 500 – 20 – 5', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  const iaCards = [
    ['100', 'Max visitors **ashore**\nat one site at once', '#38BDF8', -160, -68],
    ['500+', 'Ships over **500** passengers\nmay **NOT land** (cruise only)', '#EF4444', 160, -68],
    ['1 : 20', 'About **1 guide** for\nevery **20 visitors** ashore', '#56D69B', -160, 102],
    ['5 m', 'Stay at least **5 metres**\nfrom penguins & wildlife!', '#FFE45C', 160, 102],
  ].map(([big, txt, col, cx, cy]) => {
    const b = G(iaG); tr(b, cx, cy);
    E('rect', { x: -148, y: -70, width: 296, height: 140, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, b);
    T(b, 0, -18, big, { size: 46, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 24, txt, { size: 19, weight: 700, anchor: 'middle', fill: '#F1F5F9', boldFill: '#FFE45C', font: FB, lh: 25 });
    return b;
  });

  /* ---------- 5. Landing Groups Worked Example ('groups') ---------- */
  const grpG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, grpG);
  T(grpG, 0, -176, 'APPLYING IAATO: 380-PASSENGER SHIP', { size: 24, weight: 800, anchor: 'middle', fill: GEO.emerald });
  T(grpG, 0, -124, '✓  **380 ≤ 500** passengers → allowed to land!', { size: 25, weight: 800, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFE45C' });
  const gStep = T(grpG, 0, -68, '380 ÷ 100 = 3.8  →  **ROUND UP to 4 groups!**', { size: 29, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  // 4 group chips
  const grpChips = ['Group 1\n100', 'Group 2\n100', 'Group 3\n100', 'Group 4\n80'].map((txt, i) => {
    const c = G(grpG); tr(c, -225 + i * 150, 32);
    E('rect', { x: -64, y: -48, width: 128, height: 96, rx: 14, fill: i === 3 ? '#3B2308' : '#0F332B', stroke: i === 3 ? '#F59E0B' : '#22C55E', 'stroke-width': 3 }, c);
    T(c, 0, -8, txt, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 30 });
    return c;
  });
  const gGuide = G(grpG); tr(gGuide, 0, 146);
  E('rect', { x: -290, y: -40, width: 580, height: 80, rx: 16, fill: 'rgba(20,52,74,0.94)', stroke: '#38BDF8', 'stroke-width': 3 }, gGuide);
  T(gGuide, 0, 10, 'Guides per full 100-person group: **100 ÷ 20 = 5 guides!**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC' });

  /* ---------- 6. Biosecurity Checklist ('bio') ---------- */
  const bioSteps = geoSteps(d.fg, 'BIOSECURITY — PROTECTING FRAGILE WILDLIFE', [
    '**Scrub & disinfect boots** before every landing',
    '**Vacuum clothes & bags** to remove hitchhiking seeds',
    '**No food ashore** · take nothing, leave nothing',
    'Only **one ship** allowed at a landing site at a time',
  ], { w: 690, stroke: GEO.teal });

  /* ---------- 7. Positive Tourism: Ambassador Effect + Port Lockroy ('pos') ---------- */
  const posCard = geoCard(d.fg, '**WHY CALL IT “POSITIVE” TOURISM?**\n• **Ambassador effect:** visitors go home as passionate champions for protecting Antarctica!\n• **Port Lockroy:** restored British base & post office raises money for heritage conservation.', { w: 670, size: 27, tab: 'POSITIVE SIDE', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 8. Sustainable or Not? ('judge') ---------- */
  const judgeComp = geoCompare(d.fg,
    { title: '✓ POSITIVE CASE', body: 'Antarctic Treaty + **Madrid Protocol**\nShort, supervised **IAATO** landings\n**Ambassador effect** & conservation funding', col: GEO.emerald },
    { title: '✗ SUSTAINABILITY CONCERNS', body: '**Carbon emissions** (flights & ships)\n**Fuel spills** (heavy fuel oil banned 2011)\n**Bird flu**, rising numbers & **voluntary** IAATO!', col: GEO.coral },
    { w: 690 }
  );

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 480, s: 0.94, mood: 'neutral' } } })
    .shot(at('treaty') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('chart') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('iaato') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('groups') - 0.05, { conf: 'compass', cast: { compass: { x: 255, y: 445, s: 1.05, mood: 'happy' } } })
    .shot(at('bio') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('pos') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'happy' } } })
    .shot(at('judge') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'neutral' } } });

  d.pop(factG, at('fact') + 0.05, end('fact') + 0.2, 775, 380);
  d.pop(trG, at('treaty') + 0.05, end('treaty') + 0.2, 775, 385);
  d.pop(chG, at('chart') + 0.05, end('chart') + 0.2, 775, 385);
  d.pop(iaG, at('iaato') + 0.05, end('iaato') + 0.2, 775, 385);
  d.pop(grpG, at('groups') + 0.05, end('groups') + 0.2, 785, 380);
  d.pop(bioSteps, at('bio') + 0.05, end('bio') + 0.2, 775, 385);
  d.pop(posCard, at('pos') + 0.05, end('pos') + 0.2, 785, 365);
  d.pop(judgeComp, at('judge') + 0.05, end('judge') + 0.25, 785, 370);

  return t => {
    d.upd(t);
    op(noRes, P(t, mid('fact', 0.48), 0.35, pop));
    op(tr1, P(t, mid('treaty', 0.06), 0.35, pop));
    op(tr2, P(t, mid('treaty', 0.56), 0.35, pop));

    // Bar chart rising animation
    bars.forEach((b, i) => {
      const p = P(t, mid('chart', 0.08 + i * 0.13), 0.5, easeOut);
      const h = b.fullH * p;
      attr(b.rect, 'y', yBase - h);
      attr(b.rect, 'height', h);
      op(b.valT, clamp((p - 0.5) * 2));
    });
    op(pctBox, P(t, mid('chart', 0.62), 0.4, pop));

    // IAATO cards
    iaCards.forEach((b, i) => op(b, P(t, mid('iaato', 0.22 + i * 0.16), 0.3, pop)));

    // Groups
    op(gStep, P(t, mid('groups', 0.24), 0.3, linear));
    grpChips.forEach((c, i) => op(c, P(t, mid('groups', 0.40 + i * 0.08), 0.3, pop)));
    op(gGuide, P(t, mid('groups', 0.74), 0.35, pop));

    // Biosecurity steps
    bioSteps.step(P(t, at('bio') + 0.1, Math.max(1, (end('bio') - at('bio')) * 0.8), linear) * 4.2);
  };
});
