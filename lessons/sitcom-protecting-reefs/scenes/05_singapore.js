/* Scene 5: Protecting reefs closer to home (Singapore & You).
   Singapore tough reefs stats (~60% lost to reclamation, >250 hard coral species = ~1/3 of world),
   Sisters' Islands Marine Park showcase (2014, NParks, ~40 ha, Big & Little Sister's, St John's, Pulau Tekukor),
   Showpiece: 4-Step Coral Gardening Cycle SVG (Collect -> Grow in nursery -> Transplant -> Monitor + NParks 2024: ~100,000 corals),
   Survival percentage maths (75% and 84% vs 16% trap), and 3-Scale Individual Action Board (On the reef / At home / Globally). */
scene('singapore', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('monsoon');

  /* ---------- Singapore's Tough Reefs ('sg') ---------- */
  const sgStat = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, sgStat);
  T(sgStat, 0, -176, 'SINGAPORE’S TOUGH SOUTHERN REEFS', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  [[-162, '~60% LOST', 'To land reclamation since 1960s\n(Singapore grew ~¼ larger!)', GEO.coral],
   [162, '> 250 SPECIES', 'Hard corals still survive!\n(~⅓ of all world species!)', GEO.emerald]].forEach(([cx, big, sub, col]) => {
    E('rect', { x: cx - 150, y: -138, width: 300, height: 186, rx: 18, fill: 'rgba(15,43,60,0.94)', stroke: col, 'stroke-width': 3.5 }, sgStat);
    T(sgStat, cx, -64, big, { size: 32, weight: 800, anchor: 'middle', fill: col });
    sub.split('\n').forEach((ln, k) => T(sgStat, cx, -12 + k * 28, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
  });
  E('rect', { x: -312, y: 74, width: 624, height: 112, rx: 16, fill: '#0F332B', stroke: GEO.teal, 'stroke-width': 2.5 }, sgStat);
  T(sgStat, 0, 118, '**How do they survive a busy port & murky water?**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sgStat, 0, 156, 'Adapted to cloudy, sediment-rich sea — fringing the southern islands!', { size: 19, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  /* ---------- Sisters' Islands Marine Park ('sisters') ---------- */
  const sisCard = geoCard(d.fg, '**SISTERS’ ISLANDS MARINE PARK (SINGAPORE)**\n• Announced by **NParks** in **2014** — Singapore’s **first marine park**\n• Covers **~40 hectares**: **Big Sister’s**, **Little Sister’s** (mainly conservation & research), plus western reefs of **St John’s Island** & **Pulau Tekukor**\n• Collecting marine life is **banned** · Guided intertidal walks & dive trails!', { w: 690, size: 25, tab: 'SINGAPORE CASE STUDY', tabCol: '#DC2626', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- Showpiece: 4-Step Coral Gardening Cycle ('garden') ---------- */
  const gardG = G(d.fg);
  E('rect', { x: -355, y: -248, width: 710, height: 496, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, gardG);
  T(gardG, 0, -206, 'CORAL GARDENING CYCLE (NPARKS NURSERIES)', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  const gBoxes = [
    [-195, -114, '1. COLLECT', 'Broken fragments or\ncorals rescued from\nreclamation sites', '#F87171', 'rgba(127,29,29,0.55)'],
    [195, -114, '2. GROW IN NURSERY', 'Raised sea frames:\nclean moving water\n& plenty of sunlight', '#38BDF8', 'rgba(12,74,110,0.65)'],
    [195, 118, '3. TRANSPLANT', 'Fix sturdy young\ncolonies onto bare\nrock or reef rubble', '#4ADE80', 'rgba(20,83,45,0.65)'],
    [-195, 118, '4. MONITOR', 'Track survival, growth\n& bleaching; learn\ntoughest species', '#A78BFA', 'rgba(76,29,149,0.55)'],
  ].map(([cx, cy, head, body, stroke, fill]) => {
    const bg = G(gardG); tr(bg, cx, cy);
    E('rect', { x: -136, y: -62, width: 272, height: 124, rx: 16, fill, stroke, 'stroke-width': 3 }, bg);
    T(bg, 0, -32, head, { size: 20, weight: 800, anchor: 'middle', fill: stroke });
    body.split('\n').forEach((ln, k) => T(bg, 0, -2 + k * 23, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return bg;
  });
  const ga1 = arrow(gardG, -54, -114, 54, -114, { color: '#FFE45C', width: 5, head: 14 });
  const ga2 = arrow(gardG, 195, -48, 195, 52, { color: '#FFE45C', width: 5, head: 14 });
  const ga3 = arrow(gardG, 54, 118, -54, 118, { color: '#FFE45C', width: 5, head: 14 });
  const ga4 = arrow(gardG, -195, 52, -195, -48, { color: '#FFE45C', width: 5, head: 14 });

  // Centre hub pill
  const hub = G(gardG); tr(hub, 0, 2);
  E('rect', { x: -144, y: -36, width: 288, height: 72, rx: 36, fill: '#0F332B', stroke: GEO.gold, 'stroke-width': 3 }, hub);
  T(hub, 0, -7, 'NParks 2024 Target:', { size: 17, weight: 800, anchor: 'middle', fill: '#99F6E4', font: FB });
  T(hub, 0, 19, '~100,000 corals / 10 yrs', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* ---------- Survival Percentage Maths ('maths') ---------- */
  const mCard = G(d.fg);
  E('rect', { x: -348, y: -230, width: 696, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, mCard);
  T(mCard, 0, -182, 'NURSERY SURVIVAL MATHS (EXAM CHECK!)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Example 1
  E('rect', { x: -318, y: -146, width: 636, height: 92, rx: 14, fill: 'rgba(15,43,60,0.94)', stroke: GEO.sky, 'stroke-width': 2.5 }, mCard);
  T(mCard, -292, -108, 'Example 1: **90 of 120** fragments alive after 1 year', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(mCard, -292, -72, '90 ÷ 120 × 100  =  **75% survived**', { size: 25, weight: 800, fill: '#E2E8F0', boldFill: '#56D69B' });
  // Example 2
  const ex2 = G(mCard); tr(ex2, 0, 32);
  E('rect', { x: -318, y: -64, width: 636, height: 128, rx: 14, fill: 'rgba(15,51,43,0.9)', stroke: GEO.emerald, 'stroke-width': 3 }, ex2);
  T(ex2, -292, -26, 'Example 2: **250** fragments grown, **40 die** before transplant', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ex2, -292, 10, 'Survivors = 250 − 40 = **210**  →  210 ÷ 250 × 100 = **84%** ✔', { size: 22, weight: 800, fill: '#E2E8F0', boldFill: '#56D69B' });
  T(ex2, -292, 46, '✗ Trap: 40 ÷ 250 = **16%** is the % that **DIED**!', { size: 20, weight: 800, fill: '#FCA5A5', boldFill: '#EF4444', font: FB });
  T(mCard, 0, 174, 'Limit: small-scale — transplanted corals still bleach if seas overheat!', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 3-Scale Individual Action Board ('reef_act' & 'home_glob') ---------- */
  const actG = G(d.fg);
  E('rect', { x: -352, y: -242, width: 704, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, actG);
  T(actG, 0, -198, 'WHAT YOU CAN DO — THINK AT THREE SCALES!', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const scales = [
    ['1. ON THE REEF', '#38BDF8', -110, [
      '• Stay on trails; **never touch or collect** fragile polyps; fins up',
      '• Eco-certified **mooring** boats; rash vest / reef-friendly sunscreen',
      '  (Hawaii & Palau banned **oxybenzone** — evidence still debated)',
    ]],
    ['2. AT HOME', '#56D69B', 38, [
      '• Encourage family who eat seafood to pick **sustainably certified**',
      '  options (reduces overfishing of reef grazers & predators)',
    ]],
    ['3. GLOBALLY', '#F5B731', 158, [
      '• Cut emissions: **walk, take the MRT**, turn off spare air-con',
      '• Join **citizen science** or reef-protection campaigns',
    ]],
  ].map(([head, col, cy, lines]) => {
    const sg = G(actG); tr(sg, 0, cy);
    const bh = lines.length === 3 ? 124 : 96;
    E('rect', { x: -326, y: -bh / 2, width: 652, height: bh, rx: 16, fill: 'rgba(15,43,60,0.94)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, -304, -bh / 2 + 28, head, { size: 21, weight: 800, fill: col });
    lines.forEach((ln, k) => T(sg, -304, -bh / 2 + 56 + k * 27, ln, { size: 17, weight: 700, fill: '#F1F5F9', boldFill: '#FFE45C', font: FB }));
    return sg;
  });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 470, s: 0.95, mood: 'happy' } } })
    .shot(at('sisters') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('garden') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('maths') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 480, s: 0.94, mood: 'smug' } } })
    .shot(at('reef_act') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('home_glob') - 0.05, { set: 'room', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'happy', rain: 0.3 } } });

  d.pop(sgStat, at('sg') + 0.05, end('sg') + 0.2, 775, 380);
  d.pop(sisCard, at('sisters') + 0.05, end('sisters') + 0.2, 775, 375);
  d.pop(gardG, at('garden') + 0.05, end('garden') + 0.2, 775, 385);
  d.pop(mCard, at('maths') + 0.05, end('maths') + 0.2, 775, 380);

  return t => {
    d.upd(t);
    // Coral gardening cycle animation
    gBoxes.forEach((bg, i) => op(bg, P(t, mid('garden', 0.04 + i * 0.12), 0.3, pop)));
    [ga1, ga2, ga3, ga4].forEach((a, i) => {
      const p = P(t, mid('garden', 0.11 + i * 0.12), 0.3, easeOut);
      op(a, p > 0.01 ? 1 : 0); a.set(p);
    });
    op(hub, P(t, mid('garden', 0.56), 0.35, pop));

    op(ex2, P(t, mid('maths', 0.34), 0.35, pop));

    // 3-scale board across reef_act..home_glob
    const aVis = win(t, at('reef_act') - 0.05, end('home_glob') + 0.35, 0.22);
    op(actG, aVis);
    if (aVis > 0) {
      tr(actG, 775, 385, 0.98);
      op(scales[0], P(t, at('reef_act') + 0.08, 0.35, pop));
      op(scales[1], P(t, at('home_glob') + 0.06, 0.35, pop));
      op(scales[2], P(t, mid('home_glob', 0.42), 0.35, pop));
    }
  };
});
