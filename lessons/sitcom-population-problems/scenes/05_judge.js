/* Scene 5: Judging the One-Child debate.
   Showpiece custom animated Geographer's Courtroom Balance Scale weighing Case FOR vs Case AGAINST,
   plus 6-mark exam criteria checklist and final LIMITED SUCCESS verdict stamp. */
scene('judge', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('mr_lim'); d.who('atlas'); d.who('maya');

  /* ---------- 'ask': 6-Mark Criteria Steps ---------- */
  const critSteps = geoSteps(d.fg, '6-MARK DEBATE: SET YOUR CRITERIA FIRST', [
    '**1. Aim:** Did it slow population growth?',
    '**2. Cost:** What human & long-term damage?',
    '**3. Alternatives:** Did voluntary ways work?',
  ], { w: 710, stroke: GEO.gold });

  /* ---------- 'for1'..'ag2': Custom Animated Balance Scale Panel ---------- */
  const scG = G(d.fg);
  E('rect', { x: -348, y: -232, width: 696, height: 464, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, scG);
  const scTitle = T(scG, 0, -186, 'WEIGHING BOTH SIDES WITH EVIDENCE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Scale stand at (0, -30)
  E('rect', { x: -70, y: 12, width: 140, height: 18, rx: 8, fill: '#94A3B8' }, scG);
  E('rect', { x: -10, y: -112, width: 20, height: 128, rx: 6, fill: '#CBD5E1' }, scG);
  E('circle', { cx: 0, cy: -112, r: 12, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 3 }, scG);
  // Tilting arm around (0, -112)
  const arm = G(scG); tr(arm, 0, -112);
  E('rect', { x: -230, y: -6, width: 460, height: 12, rx: 6, fill: '#FFE45C' }, arm);
  // Left pan: CASE FOR
  const panFor = G(arm); tr(panFor, -195, 6);
  E('line', { x1: 0, y1: 0, x2: -45, y2: 52, stroke: '#CBD5E1', 'stroke-width': 2.5 }, panFor);
  E('line', { x1: 0, y1: 0, x2: 45, y2: 52, stroke: '#CBD5E1', 'stroke-width': 2.5 }, panFor);
  E('rect', { x: -78, y: 52, width: 156, height: 46, rx: 12, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3 }, panFor);
  T(panFor, 0, 82, 'CASE FOR', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  // Right pan: CASE AGAINST
  const panAg = G(arm); tr(panAg, 195, 6);
  E('line', { x1: 0, y1: 0, x2: -45, y2: 52, stroke: '#CBD5E1', 'stroke-width': 2.5 }, panAg);
  E('line', { x1: 0, y1: 0, x2: 45, y2: 52, stroke: '#CBD5E1', 'stroke-width': 2.5 }, panAg);
  E('rect', { x: -92, y: 52, width: 184, height: 46, rx: 12, fill: '#7F1D1D', stroke: '#F87171', 'stroke-width': 3 }, panAg);
  T(panAg, 0, 82, 'CASE AGAINST', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Dynamic evidence card at bottom of scale panel
  const evBox = E('rect', { x: -318, y: 54, width: 636, height: 156, rx: 16, fill: 'rgba(18,46,68,0.95)', stroke: GEO.emerald, 'stroke-width': 3 }, scG);
  const evHead = T(scG, 0, 92, 'CASE FOR (JUSTIFIED)', { size: 23, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const evL1 = T(scG, -292, 132, '• Low births for 35 yrs (~400m claimed — disputed)', { size: 22, weight: 700, fill: '#FFFFFF', font: FB });
  const evL2 = T(scG, -292, 168, '• Eased pressure on food, water, jobs & housing', { size: 22, weight: 700, fill: '#E2E8F0', font: FB });

  /* ---------- 'verdict': Balanced 6-mark conclusion + stamp ---------- */
  const verCard = geoCard(d.fg, '**Balanced 6-mark judgement:**\n• Met its **narrow aim** of slowing growth\n• Yet **human-rights abuses**, **118 sex ratio** & **rapid ageing** outweigh that — especially since **voluntary policies** already worked!', { w: 700, size: 26, tab: 'FINAL JUDGEMENT', tabCol: '#0F766E', stroke: GEO.gold, boldFill: '#FFE45C' });
  const limStamp = geoStamp(d.fg, 'LIMITED SUCCESS', '#FFE45C');

  /* shots */
  d.shot(0, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('for1') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('ag1') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'annoyed', hand: 0.7 } } })
    .shot(at('verdict') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.95, mood: 'happy', clip: 1 } } });

  d.pop(critSteps, at('ask') + 0.06, end('ask') + 0.2, 775, 375);
  d.pop(scG, at('for1') + 0.06, end('ag2') + 0.2, 775, 385);
  d.pop(verCard, at('verdict') + 0.06, end('verdict') + 0.25, 775, 315);

  return t => {
    d.upd(t);
    const cs = t < at('ask') ? 0 : 1 + clamp((t - at('ask')) / Math.max(0.5, (end('ask') - at('ask')) * 0.68)) * 2.5;
    critSteps.step(cs);

    // Balance scale tilt & evidence card switching across for1 -> for2 -> ag1 -> ag2
    let ang = -10;
    if (t < at('for2')) {
      ang = lerp(0, -10, P(t, at('for1'), 0.6, ease));
      setText(evHead, 'CASE FOR — SLOWED GROWTH');
      setText(evL1, '• Low births for 35 yrs (~400m claimed — disputed)');
      setText(evL2, '• Eased pressure on food, water, jobs & housing');
      attr(evHead, 'fill', '#86EFAC'); attr(evBox, 'stroke', GEO.emerald);
    } else if (t < at('ag1')) {
      ang = -11;
      setText(evHead, 'CASE FOR — INVESTMENT PER CHILD');
      setText(evL1, '• Smaller families → more investment per child');
      setText(evL2, '• Better education for only-child girls in cities');
      attr(evHead, 'fill', '#86EFAC'); attr(evBox, 'stroke', GEO.emerald);
    } else if (t < at('ag2')) {
      ang = lerp(-11, 12, P(t, at('ag1'), 0.65, ease));
      setText(evHead, 'CASE AGAINST — HUMAN RIGHTS & GENDER');
      setText(evL1, '• Already falling (6→<3) via “Later, Longer, Fewer”');
      setText(evL2, '• Forced abortions/sterilisations; 118 sex ratio');
      attr(evHead, 'fill', '#FCA5A5'); attr(evBox, 'stroke', GEO.coral);
    } else {
      ang = 14;
      setText(evHead, 'CASE AGAINST — LONG-TERM & ALTERNATIVES');
      setText(evL1, '• 4-2-1 load, rapid ageing & shrinking workforce');
      setText(evL2, '• Thailand & Kerala cut fertility voluntarily!');
      attr(evHead, 'fill', '#FCA5A5'); attr(evBox, 'stroke', GEO.coral);
    }
    tr(arm, 0, -112, 1, ang);
    tr(panFor, -195, 6, 1, -ang);
    tr(panAg, 195, 6, 1, -ang);

    const stOn = win(t, mid('verdict', 0.2), end('verdict') + 0.25, 0.15);
    tr(limStamp, 775, 555);
    limStamp.set(stOn > 0 ? P(t, mid('verdict', 0.2), 0.35, linear) : 0);
    if (stOn <= 0.01) op(limStamp, 0);
  };
});
