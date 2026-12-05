/* Scene 5: Weighing up the factors.
   SHOWPIECE: Animated Side-by-Side Bathtub Model (Singapore thin births + thick immigrants vs Niger thick births + thin immigrants),
   5 Significance Criteria panel, Country A (+37 vs -1 = +36) worked steps, Global test card (UK, Japan, Bangladesh),
   6-mark PEEL intro, Agree PEEL card, Counter PEEL card, Conclusion + NEVER "EQUALLY IMPORTANT"! stamp. */
scene('weighing', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas');

  /* ---------- SHOWPIECE: Side-by-Side Bathtub Model ('tub') ---------- */
  const tubG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.97)', stroke: GEO.teal, 'stroke-width': 4 }, tubG);
  T(tubG, 0, -190, 'BATHTUB MODEL: WHICH TAP WINS?', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('line', { x1: 0, y1: -158, x2: 0, y2: 186, stroke: '#334155', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, tubG);

  const drawTubSide = (ox, title, sub, bW, iW, dW, eW, foot) => {
    const sg = G(tubG); tr(sg, ox, 12);
    T(sg, 0, -162, title, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, 0, -138, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    // green inflow arrows: Births (left x=-64), Immigrants (right x=+64)
    const mkArrow = (cx, y0, y1, w, fill) => {
      const hw = w / 2, head = Math.max(hw + 7, 13);
      return E('polygon', {
        points: `${cx - hw},${y0} ${cx + hw},${y0} ${cx + hw},${y1 - 14} ${cx + head},${y1 - 14} ${cx},${y1} ${cx - head},${y1 - 14} ${cx - hw},${y1 - 14}`,
        fill, stroke: '#0A2233', 'stroke-width': 2,
      }, sg);
    };
    mkArrow(-66, -112, -32, bW, '#56D69B');
    mkArrow(66, -112, -32, iW, '#56D69B');
    T(sg, -88, -76, 'Births', { size: 16, weight: 800, anchor: 'end', fill: '#86EFAC', font: FB });
    T(sg, 88, -76, 'Immig.', { size: 16, weight: 800, anchor: 'start', fill: '#86EFAC', font: FB });
    // bathtub + water
    E('rect', { x: -102, y: 12, width: 204, height: 64, fill: '#0284C7', opacity: 0.78 }, sg);
    E('path', { d: 'M-106,-22 L-106,78 L106,78 L106,-22', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linejoin': 'round' }, sg);
    T(sg, 0, 52, foot, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    // red outflow arrows: Deaths (left), Emigrants (right)
    mkArrow(-66, 82, 152, dW, '#F87171');
    mkArrow(66, 82, 152, eW, '#F87171');
    T(sg, -88, 122, 'Deaths', { size: 16, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });
    T(sg, 88, 122, 'Emig.', { size: 16, weight: 800, anchor: 'start', fill: '#FCA5A5', font: FB });
    return sg;
  };
  const sgTub = drawTubSide(-176, 'SINGAPORE (~6.0M)', 'TFR 0.97 · ~30% non-res.', 8, 30, 8, 14, 'Grows via MIGRANTS');
  const ngTub = drawTubSide(176, 'NIGER (TFR ≈ 6)', 'high births · tiny migration', 32, 6, 12, 6, 'Grows via BIRTHS');
  T(tubG, 0, 206, 'Green = inflows (B + I)  ·  Red = outflows (D + E)  ·  widths schematic', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* 5 Significance Criteria ('criteria') */
  const critCard = geoCard(d.fg, '**Five Criteria to Judge Significance:**\n• **Size:** how many people added or removed? (quote figures!)\n• **Speed & Duration:** fast shock vs long-term trend\n• **Root cause:** women’s education cuts BOTH births & infant deaths\n• **Place & time:** the winner changes with country and decade', { w: 700, size: 24, tab: 'JUDGING SIGNIFICANCE', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* Country A Worked Resource Check ('countrya') */
  const caSteps = geoSteps(d.fg, 'WHICH COMPONENT WINS? (COUNTRY A)', [
    'Natural increase: **45 − 8 = +37/1,000**',
    'Net migration: **−1/1,000** (slight outflow)',
    'Total: **+37 + (−1) = +36/1,000 (3.6%/yr)**',
    'Verdict: **+37 crushes −1 → births win!**',
  ], { w: 720, stroke: GEO.emerald });

  /* Global test places ('world') */
  const worldCard = geoCard(d.fg, '**Different Places, Different Winners:**\n• **UK:** natural increase small → recent growth mostly **net migration**\n• **Japan:** TFR **~1.2**, ageing, limited immigration → **shrinking since ~2010**\n• **Bangladesh:** girls’ schooling & family planning cut TFR **6–7 → ~2**', { w: 700, size: 24, tab: 'GLOBAL COMPARISON', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });

  /* PEEL Structure ('peel1') */
  const peelIntro = geoSteps(d.fg, '6-MARK “TO WHAT EXTENT” → USE PEEL', [
    '**P**oint — state factor & how significant',
    '**E**vidence — figures + year (0.97, 2023)',
    '**E**xplain — why its effect is big/small',
    '**L**ink — answer question + counter side',
  ], { w: 720, stroke: GEO.gold });

  /* Agree PEEL ('peel2') */
  const peelAgree = geoCard(d.fg, '**Paragraph 1 — AGREE (Migration leads growth size):**\n• **Evidence:** 2023 resident TFR **0.97** (far below **2.1**) and **~30%** non-residents in **2024**.\n• **Explain:** with so few births, foreign workers & new residents supply most total population growth.', { w: 700, size: 25, tab: 'PEEL · FOR', tabCol: '#15803D', stroke: GEO.emerald, boldFill: '#56D69B' });

  /* Counter PEEL ('peel3') */
  const peelCounter = geoCard(d.fg, '**Paragraph 2 — COUNTER (Births, deaths & policy matter):**\n• Most citizens are born locally; **ageing** raises deaths.\n• The **very low birth rate** creates the need for migrants.\n• **Government policy** controls work-pass numbers!', { w: 700, size: 25, tab: 'PEEL · AGAINST', tabCol: '#D97706', stroke: GEO.amber, boldFill: '#FFE45C' });

  /* Conclusion + Stamp ('concl') */
  const conclCard = geoCard(d.fg, '**Model Conclusion (Make a Clear Judgement!):**\n“I **largely agree** — migration is biggest for growth size today, **linked** to low fertility and **depending on** work-pass policy.”', { w: 690, size: 26, tab: 'SUPPORTED JUDGEMENT', tabCol: '#0F766E', stroke: GEO.teal, boldFill: '#FFE45C' });
  const eqStamp = geoStamp(d.fg, 'NO “EQUALLY IMPORTANT”!', '#EF4444');

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 195, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('criteria') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('countrya') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.95, mood: 'smug' } } })
    .shot(at('world') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'happy' } } })
    .shot(at('peel1') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('peel2') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('peel3') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.95, mood: 'neutral' } } })
    .shot(at('concl') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.04, mood: 'happy', hand: 0.7 } } });

  d.pop(tubG, at('tub') + 0.05, end('tub') + 0.2, 785, 385);
  d.pop(critCard, at('criteria') + 0.06, end('criteria') + 0.2, 775, 370);
  d.pop(caSteps, at('countrya') + 0.06, end('countrya') + 0.2, 775, 380);
  d.pop(worldCard, at('world') + 0.06, end('world') + 0.2, 775, 370);
  d.pop(peelIntro, at('peel1') + 0.06, end('peel1') + 0.2, 775, 380);
  d.pop(peelAgree, at('peel2') + 0.06, end('peel2') + 0.2, 775, 365);
  d.pop(peelCounter, at('peel3') + 0.06, end('peel3') + 0.2, 775, 365);
  d.pop(conclCard, at('concl') + 0.06, end('concl') + 0.25, 785, 315);

  return t => {
    d.upd(t);
    // Tub sides reveal left then right
    op(sgTub, P(t, mid('tub', 0.08), 0.35, pop));
    op(ngTub, P(t, mid('tub', 0.45), 0.35, pop));
    // Country A steps
    const cs = t < at('countrya') ? 0 : 1 + clamp((t - at('countrya')) / Math.max(0.5, (end('countrya') - at('countrya')) * 0.72)) * 3.4;
    caSteps.step(cs);
    // PEEL intro steps
    const ps = t < at('peel1') ? 0 : 1 + clamp((t - at('peel1')) / Math.max(0.5, (end('peel1') - at('peel1')) * 0.72)) * 3.4;
    peelIntro.step(ps);
    // Stamp on 'concl'
    const stOn = win(t, mid('concl', 0.62), end('concl') + 0.25, 0.15);
    tr(eqStamp, 785, 540, 0.86);
    eqStamp.set(stOn > 0 ? P(t, mid('concl', 0.62), 0.4, linear) : 0);
    if (stOn <= 0.01) op(eqStamp, 0);
  };
});
