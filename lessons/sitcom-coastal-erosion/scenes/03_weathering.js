/* Scene 3: Weathering: breaking in place.
   Custom 1850 Limestone vs Granite gravestones, Weathering vs Erosion comparison, MCB mnemonic,
   4-Step Animated Freeze-Thaw Crack Sequence (water -> 9% ice expansion -> melt deeper -> rock breaks),
   7-Day Cliff-Top Temperature Table (ticking Days 1,3,5,6; crossing Day 4), Salt weathering,
   Carbonation flow, and Biological weathering. */
scene('weathering', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('monsoon');

  /* ---------- 1. 1850 Limestone vs Granite Gravestones ('grave') ---------- */
  const grvG = G(d.fg);
  E('rect', { x: -340, y: -220, width: 680, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, grvG);
  T(grvG, 0, -172, 'BRITISH CHURCHYARD · CARVED IN 1850', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Ground
  E('rect', { x: -300, y: 112, width: 600, height: 22, rx: 6, fill: '#15803D' }, grvG);
  // Left: Worn limestone stone
  E('path', { d: 'M-220,112 L-220,-52 Q-218,-108 -148,-112 Q-82,-108 -78,-48 L-82,112 Z', fill: '#E7E5E4', stroke: '#78716C', 'stroke-width': 4, 'stroke-dasharray': '8 3' }, grvG);
  T(grvG, -150, -32, '1850', { size: 28, weight: 700, anchor: 'middle', fill: '#A8A29E', opacity: 0.55 });
  T(grvG, -150, 14, 'worn smooth', { size: 20, weight: 700, anchor: 'middle', fill: '#78716C', font: FB });
  T(grvG, -150, 162, 'LIMESTONE', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(grvG, -150, 190, 'Dissolved by weak acid rain', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Right: Sharp granite stone
  E('path', { d: 'M80,112 L80,-62 Q80,-118 150,-118 Q220,-118 220,-62 L220,112 Z', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 4 }, grvG);
  T(grvG, 150, -32, '1850', { size: 30, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  T(grvG, 150, 14, 'still sharp!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(grvG, 150, 162, 'GRANITE', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(grvG, 150, 190, 'Hard rock resists rain', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Rain streaks
  const grRain = [];
  for (let i = 0; i < 6; i++) {
    grRain.push(E('line', { x1: -240 + i * 95, y1: -140, x2: -252 + i * 95, y2: -116, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-linecap': 'round' }, grvG));
  }

  /* ---------- 2. Weathering vs Erosion ('diff') ---------- */
  const diffG = geoCompare(d.fg,
    { title: 'WEATHERING', body: 'Breaks rock down **in place**\n(in situ)\n**NO movement** away\nPrepares cliff tops & faces', col: GEO.amber },
    { title: 'EROSION', body: 'Wears rock away\n**AND REMOVES IT**\nby moving force:\nwaves, rivers, wind, ice', col: GEO.coral },
    { w: 690 }
  );

  /* ---------- 3. MCB Mnemonic ('mcb') ---------- */
  const mcbG = geoSteps(d.fg, 'MCB — MY CLIFF’S BREAKING (3 TYPES)', [
    '**M**echanical (physical): freeze–thaw & salt',
    '**C**hemical: carbonation in rain',
    '**B**iological: roots, burrows & piddocks',
  ], { w: 690, stroke: GEO.gold });

  /* ---------- 4. 4-Step Animated Freeze-Thaw Sequence ('ft') ---------- */
  const ftG = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, ftG);
  T(ftG, 0, -190, 'FREEZE–THAW WEATHERING (EXPANDS ~9%)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  const ftPanels = [
    { x: -246, hdr: '1. > 0 °C', cap1: 'Water seeps', cap2: 'into crack', draw: g => {
      E('rect', { x: -66, y: -88, width: 132, height: 152, rx: 6, fill: '#94A3B8', stroke: '#334155', 'stroke-width': 3 }, g);
      E('polygon', { points: '-8,-88 8,-88 0,-8', fill: '#0A253B', stroke: '#334155', 'stroke-width': 2 }, g);
      E('polygon', { points: '-6,-60 6,-60 0,-10', fill: '#38BDF8' }, g);
    } },
    { x: -82, hdr: '2. < 0 °C', cap1: 'Freezes & expands', cap2: '~9%, pushes out', draw: g => {
      E('rect', { x: -66, y: -88, width: 132, height: 152, rx: 6, fill: '#94A3B8', stroke: '#334155', 'stroke-width': 3 }, g);
      E('polygon', { points: '-14,-88 14,-88 0,6', fill: '#E0F2FE', stroke: '#38BDF8', 'stroke-width': 2.5 }, g);
      arrow(g, -12, -46, -54, -46, { color: '#EF4444', width: 5, head: 13 });
      arrow(g, 12, -46, 54, -46, { color: '#EF4444', width: 5, head: 13 });
      T(g, 0, 32, 'ICE +9%', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    } },
    { x: 82, hdr: '3. > 0 °C', cap1: 'Ice melts; water', cap2: 'seeps deeper', draw: g => {
      E('rect', { x: -66, y: -88, width: 132, height: 152, rx: 6, fill: '#94A3B8', stroke: '#334155', 'stroke-width': 3 }, g);
      E('polygon', { points: '-18,-88 18,-88 0,34', fill: '#0A253B', stroke: '#334155', 'stroke-width': 2 }, g);
      E('polygon', { points: '-13,-54 13,-54 0,30', fill: '#38BDF8' }, g);
    } },
    { x: 246, hdr: '4. Repeats', cap1: 'Rock splits off', cap2: 'in place!', draw: g => {
      E('polygon', { points: '-66,-88 -8,-88 0,32 0,64 -66,64', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 3 }, g);
      E('polygon', { points: '18,-56 64,-64 66,64 14,64', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 3 }, g);
      E('polygon', { points: '2,64 10,46 16,64', fill: '#CBD5E1' }, g);
    } },
  ].map(p => {
    const pg = G(ftG); tr(pg, p.x, 8);
    E('rect', { x: -74, y: -158, width: 148, height: 320, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pg);
    T(pg, 0, -120, p.hdr, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    p.draw(pg);
    T(pg, 0, 102, p.cap1, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(pg, 0, 126, p.cap2, { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    return pg;
  });
  T(ftG, 0, 206, 'Needs temperatures swinging ABOVE and BELOW 0 °C', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  /* ---------- 5. 7-Day Cliff-Top Temperature Table ('ftdata') ---------- */
  const tblG = G(d.fg);
  E('rect', { x: -350, y: -225, width: 700, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -176, 'WORKED DATA: HOW MANY FREEZE–THAW DAYS?', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });
  const days = [
    ['1', '4', '−3', true],
    ['2', '6', '1', false],
    ['3', '2', '−5', true],
    ['4', '−1', '−6', false],
    ['5', '3', '−2', true],
    ['6', '5', '−1', true],
    ['7', '8', '2', false],
  ];
  T(tblG, -306, -98, 'Day', { size: 21, weight: 800, fill: '#94A3B8' });
  T(tblG, -306, -34, 'Max °C', { size: 21, weight: 800, fill: '#FCA5A5' });
  T(tblG, -306, 30, 'Min °C', { size: 21, weight: 800, fill: '#7DD3FC' });
  T(tblG, -306, 94, 'Cycle?', { size: 21, weight: 800, fill: '#FFE45C' });
  const marks = days.map(([dy, mx, mn, ok], i) => {
    const cx = -188 + i * 80;
    const isDay4 = dy === '4';
    E('rect', { x: cx - 34, y: -132, width: 68, height: 256, rx: 10, fill: isDay4 ? 'rgba(239,68,68,0.22)' : (ok ? 'rgba(34,197,94,0.14)' : 'rgba(148,163,184,0.08)'), stroke: isDay4 ? '#EF4444' : (ok ? '#22C55E' : '#334155'), 'stroke-width': isDay4 ? 3 : 2 }, tblG);
    T(tblG, cx, -98, dy, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tblG, cx, -34, mx, { size: 23, weight: 800, anchor: 'middle', fill: '#FDE68A' });
    T(tblG, cx, 30, mn, { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    const mk = ok ? tick(tblG, 14, '#22C55E') : cross(tblG, 11, '#EF4444');
    tr(mk, cx, 88);
    return mk;
  });
  const ftFoot = chip(tblG, '4 DAYS (1, 3, 5, 6) · Day 4 stays frozen — NO THAW!', { size: 20, fill: '#0F332B', stroke: GEO.emerald, sw: 2.5, color: '#FFE45C' });
  tr(ftFoot, 0, 172);

  /* ---------- 6. Salt Weathering ('salt') ---------- */
  const saltCard = geoCard(d.fg, '**Salt weathering (salt crystallisation):**\n1. Sea spray soaks into rock pores & cracks.\n2. Water **evaporates** in warm coastal air.\n3. Growing **salt crystals** press outwards until rock crumbles!\nWorks even on warm tropical coasts like **Singapore**!', { w: 690, size: 27, tab: 'MECHANICAL · WARM COASTS', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* ---------- 7. Chemical Weathering — Carbonation ('chem') ---------- */
  const chemG = geoSteps(d.fg, 'CHEMICAL WEATHERING: CARBONATION', [
    'Rain + CO₂ → weak **carbonic acid**',
    'Reacts with **calcium carbonate** (chalk & limestone)',
    'Dissolves & widens joints (Dorset & Dover)',
    'Fastest in **warm, wet climates** like Singapore!',
  ], { w: 700, stroke: GEO.emerald });

  /* ---------- 8. Biological Weathering ('bio') ---------- */
  const bioCard = geoCard(d.fg, '**Biological weathering (living things):**\n• **Plant roots** grow into cracks and prise rock apart\n• **Burrowing animals** & rock-boring shellfish (**piddocks**)\n• **Lichens & seaweeds** release weak acids (bio + chemical)', { w: 690, size: 27, tab: 'BIOLOGICAL WEATHERING', tabCol: '#15803D', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('diff') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'smug', hand: 0.8 } } })
    .shot(at('mcb') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('ft') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('ftdata') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('salt') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'happy', rain: 0.6 } } })
    .shot(at('chem') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('bio') - 0.05, { set: 'room', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } });

  d.pop(grvG, at('grave') + 0.05, end('grave') + 0.2, 775, 385);
  d.pop(diffG, at('diff') + 0.06, end('diff') + 0.2, 785, 370);
  d.pop(mcbG, at('mcb') + 0.05, end('mcb') + 0.2, 775, 375);
  d.pop(ftG, at('ft') + 0.05, end('ft') + 0.2, 775, 385);
  d.pop(tblG, at('ftdata') + 0.05, end('ftdata') + 0.2, 775, 385);
  d.pop(saltCard, at('salt') + 0.06, end('salt') + 0.2, 775, 365);
  d.pop(chemG, at('chem') + 0.05, end('chem') + 0.2, 775, 385);
  d.pop(bioCard, at('bio') + 0.06, end('bio') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    grRain.forEach((ln, i) => {
      const dy = ((t * 120 + i * 28) % 60);
      ln.setAttribute('transform', `translate(${(-dy * 0.35).toFixed(1)} ${dy.toFixed(1)})`);
    });
    mcbG.step(P(t, mid('mcb', 0.28), 3.0, linear) * 3.5);
    ftPanels.forEach((p, i) => op(p, P(t, mid('ft', 0.08 + i * 0.17), 0.35, pop)));
    marks.forEach((m, i) => op(m, P(t, mid('ftdata', 0.22 + i * 0.07), 0.28, pop)));
    op(ftFoot, P(t, mid('ftdata', 0.62), 0.35, pop));
    chemG.step(P(t, mid('chem', 0.1), 4.5, linear) * 4.5);
  };
});
