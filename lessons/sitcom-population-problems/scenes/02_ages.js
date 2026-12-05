/* Scene 2: Ageing & youthful populations.
   Custom animated SVG: Japan vs Niger stacked age-structure bar chart (11/60/29 vs 49/48/3),
   3 Ps ageing steps, Silver Economy card, Japan & Singapore responses, SJF youthful steps,
   Demographic Dividend (Nigeria >220m, Lagos), and Dependency Ratio formula & worked panel (67 vs 108) + PEEL. */
scene('ages', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('monsoon'); d.who('mr_lim'); d.who('atlas'); d.who('maya'); d.who('compass');

  /* ---------- 'nappies': Headline hook ---------- */
  const napCmp = geoCompare(d.fg,
    { title: 'JAPAN  (Ageing)', body: 'Adult nappies reported to **outsell baby nappies**!\nShrinking workforce & rising care needs', col: GEO.rose },
    { title: 'NIGER  (Youthful)', body: 'About **half of all people** are children under **15**!\nHuge demand for schools & future jobs', col: GEO.emerald },
    { w: 710 }
  );

  /* ---------- 'defs': Ageing vs Youthful definitions ---------- */
  const defCmp = geoCompare(d.fg,
    { title: 'AGEING POPULATION', body: 'Rising share aged **65+**\nCaused by **low birth rates** + **long life expectancy**', col: GEO.coral },
    { title: 'YOUTHFUL POPULATION', body: 'Large share aged **under 15**\nCaused by **high birth rates**', col: GEO.emerald },
    { w: 700 }
  );

  /* ---------- 'bars': Custom SVG Japan vs Niger Age-Structure Stacked Bars ---------- */
  const barG = G(d.fg);
  E('rect', { x: -345, y: -230, width: 690, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, barG);
  T(barG, 0, -184, 'AGE STRUCTURE (% OF POPULATION, EARLY 2020s)', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Bar scale: x = -220 to +280 => width 500 px = 100% (5 px per %)
  const bx0 = -220, bw = 500;
  // Japan row at y = -108
  T(barG, -238, -80, 'Japan', { size: 24, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  const j1 = E('rect', { x: bx0, y: -112, width: 55, height: 48, fill: '#4ADE80', stroke: '#0A2233', 'stroke-width': 2 }, barG);
  const j2 = E('rect', { x: bx0 + 55, y: -112, width: 300, height: 48, fill: '#38BDF8', stroke: '#0A2233', 'stroke-width': 2 }, barG);
  const j3 = E('rect', { x: bx0 + 355, y: -112, width: 145, height: 48, fill: '#F87171', stroke: '#0A2233', 'stroke-width': 2 }, barG);
  const jLbl = G(barG);
  T(jLbl, bx0 + 27.5, -81, '11%', { size: 19, weight: 800, anchor: 'middle', fill: '#0A2233' });
  T(jLbl, bx0 + 205, -81, '60% working age', { size: 20, weight: 800, anchor: 'middle', fill: '#0A2233' });
  T(jLbl, bx0 + 427.5, -81, '29%', { size: 20, weight: 800, anchor: 'middle', fill: '#0A2233' });
  T(barG, bx0, -42, 'TFR ~1.2 (2023)  ·  Population falling since ~2010', { size: 19, weight: 700, fill: '#FCA5A5', font: FB });

  // Niger row at y = 12
  T(barG, -238, 44, 'Niger', { size: 24, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  const n1 = E('rect', { x: bx0, y: 12, width: 245, height: 48, fill: '#4ADE80', stroke: '#0A2233', 'stroke-width': 2 }, barG);
  const n2 = E('rect', { x: bx0 + 245, y: 12, width: 240, height: 48, fill: '#38BDF8', stroke: '#0A2233', 'stroke-width': 2 }, barG);
  const n3 = E('rect', { x: bx0 + 485, y: 12, width: 15, height: 48, fill: '#F87171', stroke: '#0A2233', 'stroke-width': 2 }, barG);
  const nLbl = G(barG);
  T(nLbl, bx0 + 122.5, 43, '49% under 15', { size: 20, weight: 800, anchor: 'middle', fill: '#0A2233' });
  T(nLbl, bx0 + 365, 43, '48%', { size: 20, weight: 800, anchor: 'middle', fill: '#0A2233' });
  T(nLbl, bx0 + 508, 43, '3%', { size: 19, weight: 800, anchor: 'start', fill: '#FCA5A5' });
  T(barG, bx0, 82, 'TFR ~6 (early 2020s)  ·  Could roughly double by ~2050', { size: 19, weight: 700, fill: '#86EFAC', font: FB });

  // 0..100% Axis
  E('line', { x1: bx0, y1: 112, x2: bx0 + bw, y2: 112, stroke: '#94A3B8', 'stroke-width': 2 }, barG);
  [0, 25, 50, 75, 100].forEach(p => {
    const x = bx0 + p * 5;
    E('line', { x1: x, y1: 112, x2: x, y2: 120, stroke: '#94A3B8', 'stroke-width': 2 }, barG);
    T(barG, x, 140, p + '%', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  // Legend row
  [[-260, '#4ADE80', '0–14 (young)'], [-62, '#38BDF8', '15–64 (working age)'], [172, '#F87171', '65+ (elderly)']].forEach(([lx, col, txt]) => {
    E('rect', { x: lx, y: 168, width: 18, height: 18, rx: 4, fill: col }, barG);
    T(barG, lx + 26, 184, txt, { size: 19, weight: 700, fill: '#E2E8F0', font: FB });
  });

  /* ---------- 'ageprob': 3 Ps of Ageing ---------- */
  const ageSteps = geoSteps(d.fg, 'AGEING PROBLEMS — THE 3 Ps', [
    '**Pensions:** fewer taxpayers fund retirees',
    '**Patients:** rising hospital & care costs',
    '**Fewer Producers:** shrinking workforce',
  ], { w: 700, stroke: GEO.coral });

  /* ---------- 'ageopp': Silver Economy ---------- */
  const oppCard = geoCard(d.fg, '**Ageing brings opportunities too!**\n• Older people **volunteer** & care for grandchildren\n• **Silver economy:** spending on healthcare, travel & assistive tech', { w: 690, size: 28, tab: 'SILVER ECONOMY', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 'resp': Japan vs Singapore Responses ---------- */
  const respCmp = geoCompare(d.fg,
    { title: 'JAPAN’S RESPONSES', body: 'Encourage work past **65**\nNew **work visas (2019)**\nTrialling **care robots** in care homes', col: GEO.sky },
    { title: 'SINGAPORE’S RESPONSES', body: '~1 in 5 aged 65+ (**1 in 4 by 2030**)\nRetirement/re-employ: **64 & 69 (2026)**\n**CPF** savings + elder-friendly **HDB**', col: GEO.gold },
    { w: 720 }
  );

  /* ---------- 'youth': SJF Youthful Problems ---------- */
  const ySteps = geoSteps(d.fg, 'YOUTHFUL PROBLEMS — SJF', [
    '**Schools:** stretched teachers & classes',
    '**Jobs:** needed fast or migration rises',
    '**Food, water** & mother/baby healthcare',
  ], { w: 700, stroke: GEO.amber });

  /* ---------- 'div': Demographic Dividend ---------- */
  const divCard = geoCard(d.fg, '**Demographic dividend:** fast economic growth when a big working-age group supports few dependants — **if educated, healthy & employed!**\nExample: **Nigeria** (>220m, 2024) — booming **Lagos** tech & music scene.', { w: 700, size: 27, tab: 'YOUTHFUL OPPORTUNITY', tabCol: '#059669', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 'depratio': Custom Dependency Ratio Panel ---------- */
  const depG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, depG);
  T(depG, 0, -178, 'DEPENDENCY RATIO FORMULA', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  const fChip = chip(depG, '(0–14 + 65+)  ÷  15–64  ×  100', { size: 26, fill: '#122E44', stroke: '#38BDF8', sw: 3, color: '#FFE45C', h: 52 });
  tr(fChip, 0, -116);
  // Two calculation tiles
  const dBox1 = G(depG); tr(dBox1, -162, 16);
  E('rect', { x: -152, y: -82, width: 304, height: 170, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.coral, 'stroke-width': 3 }, dBox1);
  T(dBox1, 0, -46, 'JAPAN', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(dBox1, 0, -10, '(11 + 29) ÷ 60 × 100', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dBox1, 0, 38, '≈ 67', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dBox1, 0, 72, 'Mostly elderly dependants', { size: 19, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const dBox2 = G(depG); tr(dBox2, 162, 16);
  E('rect', { x: -152, y: -82, width: 304, height: 170, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.emerald, 'stroke-width': 3 }, dBox2);
  T(dBox2, 0, -46, 'NIGER', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(dBox2, 0, -10, '(49 + 3) ÷ 48 × 100', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dBox2, 0, 38, '≈ 108', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dBox2, 0, 72, 'Mostly young children', { size: 19, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  const peelChip = chip(depG, 'Exam skill: explain WHY with PEEL + named figures!', { size: 21, fill: '#0F766E', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF', h: 42 });
  tr(peelChip, 0, 162);

  /* shots */
  d.shot(0, { set: 'room', cast: { monsoon: { x: 210, y: 465, s: 0.95, mood: 'shock', rain: 0.6 } } })
    .shot(at('defs') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('bars') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('ageprob') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'neutral', hand: 0.6 } } })
    .shot(at('ageopp') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('resp') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('youth') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.02, mood: 'shock', rain: 0.8 } } })
    .shot(at('div') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.8 } } })
    .shot(at('depratio') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug', spin: true } } });

  d.pop(napCmp, at('nappies') + 0.06, end('nappies') + 0.2, 775, 365);
  d.pop(defCmp, at('defs') + 0.06, end('defs') + 0.2, 775, 365);
  d.pop(barG, at('bars') + 0.06, end('bars') + 0.2, 775, 385);
  d.pop(ageSteps, at('ageprob') + 0.06, end('ageprob') + 0.2, 775, 375);
  d.pop(oppCard, at('ageopp') + 0.06, end('ageopp') + 0.2, 775, 365);
  d.pop(respCmp, at('resp') + 0.06, end('resp') + 0.2, 775, 375);
  d.pop(ySteps, at('youth') + 0.06, end('youth') + 0.2, 785, 375);
  d.pop(divCard, at('div') + 0.06, end('div') + 0.2, 775, 365);
  d.pop(depG, at('depratio') + 0.06, end('depratio') + 0.25, 775, 385);

  return t => {
    d.upd(t);
    // Stacked bars reveal animation
    const jp = P(t, at('bars') + 0.1, 1.0, easeOut);
    attr(j1, 'width', 55 * jp);
    attr(j2, 'x', bx0 + 55 * jp); attr(j2, 'width', 300 * jp);
    attr(j3, 'x', bx0 + 355 * jp); attr(j3, 'width', 145 * jp);
    op(jLbl, P(t, at('bars') + 0.7, 0.3, linear));

    const np = P(t, mid('bars', 0.45), 1.0, easeOut);
    attr(n1, 'width', 245 * np);
    attr(n2, 'x', bx0 + 245 * np); attr(n2, 'width', 240 * np);
    attr(n3, 'x', bx0 + 485 * np); attr(n3, 'width', 15 * np);
    op(nLbl, P(t, mid('bars', 0.65), 0.3, linear));

    // Steps reveals
    const as = t < at('ageprob') ? 0 : 1 + clamp((t - at('ageprob')) / Math.max(0.5, (end('ageprob') - at('ageprob')) * 0.68)) * 2.5;
    ageSteps.step(as);
    const ys = t < at('youth') ? 0 : 1 + clamp((t - at('youth')) / Math.max(0.5, (end('youth') - at('youth')) * 0.68)) * 2.5;
    ySteps.step(ys);

    // Dependency boxes reveal
    op(dBox1, P(t, mid('depratio', 0.16), 0.35, pop));
    op(dBox2, P(t, mid('depratio', 0.42), 0.35, pop));
    op(peelChip, P(t, mid('depratio', 0.62), 0.3, pop));
  };
});
