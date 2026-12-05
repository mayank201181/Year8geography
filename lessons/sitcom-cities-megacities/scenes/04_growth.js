/* Scene 4: Why cities grow — Push, pull & natural increase.
   Dhaka thought experiment card, Young migrants -> natural increase + chain migration geoSteps,
   SHOWPIECE Custom Animated Push/Pull Migration City-Skyline Arrows SVG (rural farm left -> glowing migration arrow
   across obstacles -> lit-up city skyline right), Perceived pull reality card, and 500k growth worked example. */
scene('growth', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('atlas'); d.who('mr_lim'); d.who('monsoon'); d.who('compass');

  /* ---------- 'dhaka_q': Dhaka thought experiment ---------- */
  const dhG = G(d.fg);
  const qBox = geoCard(dhG, '**Thought experiment:** If nobody moved into **Dhaka** from tomorrow, would its population stop growing?\n\n**NO!** Cities grow in **two linked ways:**', { w: 690, size: 26, tab: 'WHY CITIES GROW', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });
  tr(qBox, 0, -90);
  const drv1 = chip(dhG, '1. Rural–urban migration', { size: 23, fill: '#0F332B', stroke: GEO.emerald, sw: 3, color: '#FFE45C', padX: 20, h: 50 });
  const drv2 = chip(dhG, '2. Natural increase (births > deaths)', { size: 23, fill: '#3B1E54', stroke: GEO.violet, sw: 3, color: '#FFE45C', padX: 20, h: 50 });
  tr(drv1, 0, 82); tr(drv2, 0, 150);

  /* ---------- 'link': How migration drives natural increase + chain migration ---------- */
  const linkSteps = geoSteps(d.fg, 'HOW THE TWO PROCESSES LINK TOGETHER', [
    'Most migrants are **young adults**',
    'They start families → **natural increase**',
    'Often adds **as much or more** than migration!',
    'News & money sent home → **chain migration**',
  ], { w: 710, stroke: GEO.gold });

  /* ---------- SHOWPIECE Custom SVG: Push / Pull Migration City-Skyline Arrows ('pushpull', 'push_ex', 'pull_ex') ---------- */
  const ppG = G(d.fg);
  E('rect', { x: -355, y: -242, width: 710, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, ppG);
  T(ppG, 0, -204, 'RURAL–URBAN MIGRATION: PUSH & PULL FACTORS', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });

  // LEFT BOX: Rural area (PUSH)
  const ruralBox = G(ppG); tr(ruralBox, -218, -10);
  const rFrame = E('rect', { x: -118, y: -172, width: 236, height: 344, rx: 16, fill: 'rgba(20,52,44,0.9)', stroke: '#F87171', 'stroke-width': 3.5 }, ruralBox);
  T(ruralBox, 0, -142, 'PUSH (RURAL)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Mini rural farm landscape illustration
  E('rect', { x: -102, y: -128, width: 204, height: 74, rx: 10, fill: '#0C2B3B' }, ruralBox);
  E('path', { d: 'M-102,-54 Q-40,-82 20,-64 Q68,-78 102,-54 Z', fill: '#15803D' }, ruralBox);
  E('rect', { x: -46, y: -96, width: 34, height: 28, fill: '#B45309', stroke: '#0F172A', 'stroke-width': 1.5 }, ruralBox);
  E('polygon', { points: '-52,-96 -29,-114 -6,-96', fill: '#DC2626', stroke: '#0F172A', 'stroke-width': 1.5 }, ruralBox);
  // Push bullet list
  const pushLines = [
    '• Few jobs, low pay',
    '• Drought, floods,',
    '  erosion, worn soil',
    '• Poor clinics/schools',
    '• Farm machines',
    '• Conflict / insecurity',
  ];
  const pushTextG = G(ruralBox);
  pushLines.forEach((ln, i) => T(pushTextG, -102, -24 + i * 31, ln, { size: 18, weight: 700, fill: '#F8FAFC', font: FB }));

  // RIGHT BOX: City Skyline (PULL)
  const cityBox = G(ppG); tr(cityBox, 218, -10);
  const cFrame = E('rect', { x: -118, y: -172, width: 236, height: 344, rx: 16, fill: 'rgba(18,38,66,0.92)', stroke: '#56D69B', 'stroke-width': 3.5 }, cityBox);
  T(cityBox, 0, -142, 'PULL (CITY)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Mini glowing city skyline illustration
  E('rect', { x: -102, y: -128, width: 204, height: 74, rx: 10, fill: '#0B1B30' }, cityBox);
  const towers = [[-90, -88, 22, 34], [-64, -106, 26, 52], [-34, -118, 28, 64], [-2, -96, 24, 42], [26, -112, 26, 58], [56, -92, 24, 38], [82, -82, 16, 28]];
  towers.forEach(([bx, by, bw, bh]) => {
    E('rect', { x: bx, y: by, width: bw, height: bh, fill: '#334155', stroke: '#64748B', 'stroke-width': 1 }, cityBox);
    // glowing golden windows
    for (let wy = by + 6; wy < -58; wy += 10) {
      for (let wx = bx + 4; wx < bx + bw - 6; wx += 8) {
        E('rect', { x: wx, y: wy, width: 4, height: 5, fill: '#FFE45C', opacity: 0.85 }, cityBox);
      }
    }
  });
  // Pull bullet list
  const pullLines = [
    '• Jobs & higher pay',
    '  (Dhaka garments)',
    '• Schools, universities',
    '• Hospitals & clinics',
    '• Power, water, net',
    '• Family & bright lights',
  ];
  const pullTextG = G(cityBox);
  pullLines.forEach((ln, i) => T(pullTextG, -102, -24 + i * 31, ln, { size: 18, weight: 700, fill: '#F8FAFC', font: FB }));

  // CENTRE: Migration arrows + moving migrant pulses + obstacles
  const midG = G(ppG);
  T(midG, 0, -96, 'Rural–urban\nmigration', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 22 });
  // Bold golden arrow polygon from -90 to +90
  E('polygon', { points: '-88,-24 44,-24 44,-46 92,-8 44,30 44,8 -88,8', fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 3 }, midG);
  // 3 animated moving dots travelling across the arrow
  const migDots = [0, 1, 2].map(() => E('circle', { cx: -75, cy: -8, r: 6.5, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2 }, midG));
  const yChip = chip(midG, 'Young adults', { size: 17, fill: '#1E3A5F', stroke: GEO.sky, sw: 2, color: '#BAE6FD', w: 152, h: 36 });
  tr(yChip, 0, -142);
  // Obstacles badge beneath arrow
  E('rect', { x: -88, y: 52, width: 176, height: 84, rx: 12, fill: 'rgba(127,29,29,0.45)', stroke: '#F87171', 'stroke-width': 2 }, midG);
  T(midG, 0, 76, 'OBSTACLES:', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(midG, 0, 100, 'Travel cost &\nleaving family', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });

  // Bottom mnemonic bar
  T(ppG, 0, 206, '**PUSH** = Problems where you are   ·   **PULL** = Promises of where you’re going', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  /* ---------- 'perceive': Perceived pull vs reality ---------- */
  const percCard = geoCard(d.fg, '**Pull factors are often PERCEIVED!**\n• Migrants expect good jobs and modern homes.\n• Reality on arrival can mean **unemployment**, **low-paid informal work**, and living in **informal settlements**.', { w: 690, size: 26, tab: 'REALITY CHECK', tabCol: '#D97706', stroke: GEO.amber, boldFill: '#FFE45C' });

  /* ---------- 'math': 500,000 growth worked example ---------- */
  const mathSteps = geoSteps(d.fg, 'MIGRATION vs NATURAL INCREASE (500,000)', [
    'Total = **500,000** · Migration = **300,000**',
    'Natural: **500,000 − 300,000 = 200,000**',
    'Migration: **300,000 ÷ 500,000 × 100 = 60%**',
    'Check: **60%** migration + **40%** natural = **100%** ✓',
  ], { w: 710, stroke: GEO.emerald });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('link') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('pushpull') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('push_ex') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.94, mood: 'shock', rain: 0.85 } } })
    .shot(at('pull_ex') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('perceive') - 0.05, { conf: 'compass', cast: { compass: { x: 260, y: 445, s: 1.06, mood: 'annoyed' } } })
    .shot(at('math') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } });

  d.pop(dhG, at('dhaka_q') + 0.06, end('dhaka_q') + 0.2, 775, 385);
  d.pop(linkSteps, at('link') + 0.06, end('link') + 0.2, 775, 375);
  d.pop(ppG, at('pushpull') + 0.05, end('pull_ex') + 0.2, 775, 385);
  d.pop(percCard, at('perceive') + 0.06, end('perceive') + 0.2, 785, 365);
  d.pop(mathSteps, at('math') + 0.06, end('math') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    // Two drivers pop during 'dhaka_q'
    op(drv1, P(t, mid('dhaka_q', 0.45), 0.35, pop));
    op(drv2, P(t, mid('dhaka_q', 0.72), 0.35, pop));
    // linkSteps reveal
    const ls = t < at('link') ? 0 : 1 + clamp((t - at('link')) / Math.max(0.5, (end('link') - at('link')) * 0.75)) * 3.5;
    linkSteps.step(ls);
    // Push/Pull diagram animation across 'pushpull', 'push_ex', 'pull_ex'
    const inPush = t >= at('push_ex') - 0.05 && t < at('pull_ex') - 0.05;
    const inPull = t >= at('pull_ex') - 0.05;
    op(ruralBox, inPull ? 0.45 : 1);
    op(cityBox, inPush ? 0.45 : 1);
    attr(rFrame, 'stroke-width', inPush ? 5.5 : 3.5);
    attr(cFrame, 'stroke-width', inPull ? 5.5 : 3.5);
    migDots.forEach((dot, i) => {
      const f = ((t * 0.55 + i / 3) % 1);
      attr(dot, 'cx', lerp(-82, 72, f));
      op(dot, Math.sin(f * Math.PI));
    });
    // mathSteps reveal
    const ms = t < at('math') ? 0 : 1 + clamp((t - at('math')) / Math.max(0.5, (end('math') - at('math')) * 0.75)) * 3.5;
    mathSteps.step(ms);
  };
});
