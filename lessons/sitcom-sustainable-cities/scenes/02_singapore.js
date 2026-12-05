/* Scene 2: Sustainable success: Singapore.
   Rain vs land paradox, SHOWPIECE custom animated Four National Taps diagram (17 reservoirs/Marina Barrage,
   Johor 1962-2061, NEWater up to ~40% bar, Desalination up to ~25% bar), PUB 440M gal calculation,
   ERP (1998) vs COE compare, HDB 80% planned towns, City in Nature & Singapore Green Plan 2030 (5 pillars),
   Tengah Forest Town mini-cutaway, and weaknesses check. */
scene('singapore', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('monsoon'); d.who('mr_lim'); d.who('maya'); d.who('compass'); d.who('atlas');

  /* ---------- 1. Rain vs tiny island paradox ('rain') ---------- */
  const rainCmp = geoCompare(d.fg,
    { title: 'PLENTY OF RAIN', body: '• Singapore: **>2,000 mm / yr**\n• London: only **~600 mm / yr**\n• Over triple London’s rain!', col: GEO.sky },
    { title: 'TINY STORAGE SPACE', body: '• **6.0 million** people (2024)\n• Just **735 km²** (**~8,000/km²**)\n• No big rivers or natural lakes!', col: GEO.coral },
    { w: 700 }
  );

  /* ---------- 2 & 3. SHOWPIECE: Four National Taps Diagram ('taps1' .. 'taps2') ---------- */
  const tapsG = G(d.fg);
  E('rect', { x: -348, y: -242, width: 696, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, tapsG);
  T(tapsG, 0, -198, 'SINGAPORE’S FOUR NATIONAL TAPS  (PUB)', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Central hub box
  E('rect', { x: -94, y: -32, width: 188, height: 64, rx: 14, fill: '#0F332B', stroke: '#FFE45C', 'stroke-width': 3.5 }, tapsG);
  T(tapsG, 0, -4, 'SINGAPORE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tapsG, 0, 20, 'WATER SUPPLY', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Arrows connecting 4 tap cards to centre
  const tArrs = [
    arrow(tapsG, -172, -52, -48, -32, { color: '#4ADE80', width: 4, head: 12 }),
    arrow(tapsG, 172, -52, 48, -32, { color: '#FBBF24', width: 4, head: 12 }),
    arrow(tapsG, -172, 56, -48, 32, { color: '#38BDF8', width: 4, head: 12 }),
    arrow(tapsG, 172, 56, 48, 32, { color: '#A78BFA', width: 4, head: 12 }),
  ];

  // Tap 1: Local catchment (top-left)
  const tap1 = G(tapsG); tr(tap1, -172, -114);
  E('rect', { x: -152, y: -60, width: 304, height: 120, rx: 16, fill: 'rgba(20,83,45,0.55)', stroke: '#4ADE80', 'stroke-width': 3 }, tap1);
  T(tap1, 0, -28, '1. LOCAL CATCHMENT', { size: 21, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(tap1, 0, 2, '17 reservoirs · 2/3 of land', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tap1, 0, 32, 'Marina Barrage (2008)', { size: 18, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // Tap 2: Imported water (top-right)
  const tap2 = G(tapsG); tr(tap2, 172, -114);
  E('rect', { x: -152, y: -60, width: 304, height: 120, rx: 16, fill: 'rgba(120,53,15,0.52)', stroke: '#FBBF24', 'stroke-width': 3 }, tap2);
  T(tap2, 0, -28, '2. IMPORTED WATER', { size: 21, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(tap2, 0, 2, 'Piped from Johor, Malaysia', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tap2, 0, 32, '1962 Agreement → 2061', { size: 18, weight: 700, anchor: 'middle', fill: '#FEF08A', font: FB });

  // Tap 3: NEWater (bottom-left) with animated 0-50% bar
  const tap3 = G(tapsG); tr(tap3, -172, 128);
  E('rect', { x: -152, y: -74, width: 304, height: 148, rx: 16, fill: 'rgba(12,74,110,0.65)', stroke: '#38BDF8', 'stroke-width': 3 }, tap3);
  T(tap3, 0, -44, '3. NEWater (2003)', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(tap3, 0, -18, 'Membranes + RO + UV light', { size: 18, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  const barNew = meter(tap3, { w: 244, h: 20, color: '#38BDF8', track: '#0A1E2E' }); tr(barNew, -122, -2);
  T(tap3, 0, 40, 'Up to ~40% (55% by 2060)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(tap3, -122, 62, '0%', { size: 15, weight: 700, anchor: 'start', fill: '#94A3B8', font: FB });
  T(tap3, 0, 62, 'scale', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(tap3, 122, 62, '50%', { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });

  // Tap 4: Desalination (bottom-right) with animated 0-50% bar
  const tap4 = G(tapsG); tr(tap4, 172, 128);
  E('rect', { x: -152, y: -74, width: 304, height: 148, rx: 16, fill: 'rgba(76,29,149,0.45)', stroke: '#A78BFA', 'stroke-width': 3 }, tap4);
  T(tap4, 0, -44, '4. DESALINATION', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(tap4, 0, -18, 'Seawater reverse osmosis', { size: 18, weight: 700, anchor: 'middle', fill: '#EDE9FE', font: FB });
  const barDes = meter(tap4, { w: 244, h: 20, color: '#A78BFA', track: '#0A1E2E' }); tr(barDes, -122, -2);
  T(tap4, 0, 40, 'Up to ~25% · high energy', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(tap4, -122, 62, '0%', { size: 15, weight: 700, anchor: 'start', fill: '#94A3B8', font: FB });
  T(tap4, 0, 62, 'scale', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(tap4, 122, 62, '50%', { size: 15, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });

  const wpChip = chip(tapsG, 'WEATHER-PROOF IN DROUGHTS!', { size: 19, fill: '#0F766E', stroke: '#FFE45C', sw: 2.5, padX: 16, h: 30 });
  tr(wpChip, 0, 222);

  /* ---------- 4. PUB 440M gallons calc ('watercalc') ---------- */
  const wcSteps = geoSteps(d.fg, 'PUB WATER CALCULATION (440M GAL / DAY)', [
    'Singapore demand ≈ **440 million gallons / day**',
    '**NEWater** (up to 40%): **0.4 × 440 = 176m / day**',
    '**Desalination** (up to 25%): **110m / day**',
  ], { w: 720, stroke: GEO.sky });

  /* ---------- 5. ERP vs COE ('transport') ---------- */
  const trCmp = geoCompare(d.fg,
    { title: 'ERP (1998 · ERP 2.0)', body: '**Electronic Road Pricing**\nAutomatic charge at busy **gantries** at peak times\nPushes drivers to off-peak or **MRT**', col: GEO.sky },
    { title: 'COE (10-YEAR BID)', body: '**Certificate of Entitlement**\nLimited right to **own** a car\nOften **>S$100,000** → funds fast **MRT & buses**', col: GEO.amber },
    { w: 710 }
  );

  /* ---------- 6. HDB New Towns ('hdb') ---------- */
  const hdbStat = geoStat(d.fg, '~80% HDB Flats', 'Planned new towns · schools, clinics & MRT nearby', { w: 660, size: 52, tab: 'SMART HIGH DENSITY', tabCol: '#0F766E', stroke: GEO.emerald });

  /* ---------- 7. City in Nature + Singapore Green Plan 2030 ('greenplan') ---------- */
  const gpG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, gpG);
  T(gpG, 0, -176, 'SINGAPORE GREEN PLAN 2030  (LAUNCHED 2021)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(gpG, 0, -138, '300+ km park connectors · skyrise greenery · Gardens by the Bay', { size: 20, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  const gpPillars = [
    ['City in Nature', '#4ADE80'],
    ['Energy Reset', '#FBBF24'],
    ['Sustainable Living', '#38BDF8'],
    ['Green Economy', '#A78BFA'],
    ['Resilient Future', '#F472B6'],
  ].map(([lbl, col], i) => {
    const px = i < 3 ? -212 + i * 212 : -112 + (i - 3) * 224;
    const py = i < 3 ? -54 : 36;
    const g = G(gpG); tr(g, px, py);
    E('rect', { x: -96, y: -32, width: 192, height: 64, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, 8, lbl, { size: 20, weight: 800, anchor: 'middle', fill: col });
    return g;
  });
  E('rect', { x: -305, y: 108, width: 610, height: 86, rx: 16, fill: '#0F332B', stroke: GEO.gold, 'stroke-width': 3 }, gpG);
  T(gpG, 0, 144, 'TARGETS: Plant **1 million more trees**', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(gpG, 0, 176, 'and cut waste sent to landfill!', { size: 22, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  /* ---------- 8. Tengah 'Forest Town' mini-cutaway ('tengah') ---------- */
  const tenG = G(d.fg);
  E('rect', { x: -340, y: -215, width: 680, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, tenG);
  T(tenG, 0, -168, 'TENGAH — SINGAPORE’S “FOREST TOWN”', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Surface level: forest corridor + HDB green blocks + pedestrian car-free centre
  E('rect', { x: -304, y: -136, width: 608, height: 190, rx: 12, fill: '#0E332C', stroke: '#4ADE80', 'stroke-width': 2.5 }, tenG);
  // 2 HDB towers with centralised cooling pipes
  [-210, 130].forEach(bx => {
    E('rect', { x: bx, y: -86, width: 84, height: 132, rx: 6, fill: '#E2E8F0', stroke: '#1E293B', 'stroke-width': 2.5 }, tenG);
    E('rect', { x: bx + 6, y: -96, width: 72, height: 11, rx: 4, fill: '#22C55E' }, tenG);
    for (let wy = -72; wy <= 16; wy += 24) {
      E('rect', { x: bx + 14, y: wy, width: 20, height: 14, rx: 2, fill: '#38BDF8' }, tenG);
      E('rect', { x: bx + 48, y: wy, width: 20, height: 14, rx: 2, fill: '#38BDF8' }, tenG);
    }
  });
  // Forest corridor trees in middle
  [-74, -22, 26, 72].forEach(tx => {
    E('rect', { x: tx - 4, y: -12, width: 8, height: 56, fill: '#92400E' }, tenG);
    E('circle', { cx: tx, cy: -28, r: 24, fill: '#22C55E', stroke: '#14532D', 'stroke-width': 2 }, tenG);
  });
  T(tenG, 0, -112, 'Wide Forest Corridor + Car-Free Town Centre', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  // Underground tunnel for traffic + chilled-water cooling pipe
  E('rect', { x: -304, y: 66, width: 608, height: 118, rx: 12, fill: '#1E293B', stroke: '#38BDF8', 'stroke-width': 2.5 }, tenG);
  T(tenG, -152, 108, 'UNDERGROUND ROADS', { size: 21, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(tenG, -152, 140, 'Traffic routed below surface\n→ safer, quieter streets above', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 24 });
  E('line', { x1: 0, y1: 80, x2: 0, y2: 170, stroke: '#475569', 'stroke-width': 2 }, tenG);
  T(tenG, 152, 108, 'CENTRALISED COOLING', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tenG, 152, 140, 'Chilled-water pipes cool blocks\n→ saves energy vs single A/Cs', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB, lh: 24 });

  /* ---------- 9. Weaknesses ('limits') ---------- */
  const limCard = geoCard(d.fg, '**Singapore’s Remaining Weaknesses:**\n• Imports **most of its food**\n• Roughly **95%** of electricity still from **imported natural gas**\n• **Desalination** uses heavy energy — a real sustainability trade-off!', { w: 690, size: 27, tab: 'STAY BALANCED', tabCol: '#D97706', stroke: GEO.amber, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { monsoon: { x: 205, y: 460, s: 0.94, mood: 'happy', rain: 1 } } })
    .shot(at('taps1') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('taps2') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('watercalc') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.96, mood: 'smug' } } })
    .shot(at('transport') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('hdb') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.96, mood: 'happy' } } })
    .shot(at('greenplan') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tengah') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('limits') - 0.05, { conf: 'atlas', cast: { atlas: { x: 265, y: 445, s: 1.06, mood: 'neutral' } } });

  d.pop(rainCmp, at('rain') + 0.06, end('rain') + 0.2, 775, 375);
  d.pop(tapsG, at('taps1') + 0.05, end('taps2') + 0.2, 775, 388);
  d.pop(wcSteps, at('watercalc') + 0.06, end('watercalc') + 0.2, 775, 380);
  d.pop(trCmp, at('transport') + 0.06, end('transport') + 0.2, 775, 375);
  d.pop(hdbStat, at('hdb') + 0.06, end('hdb') + 0.2, 775, 370);
  d.pop(gpG, at('greenplan') + 0.06, end('greenplan') + 0.2, 775, 385);
  d.pop(tenG, at('tengah') + 0.06, end('tengah') + 0.2, 775, 385);
  d.pop(limCard, at('limits') + 0.06, end('limits') + 0.25, 785, 365);

  return t => {
    d.upd(t);
    // Four National Taps reveal
    const p1 = P(t, mid('taps1', 0.14), 0.35, pop);
    const p2 = P(t, mid('taps1', 0.62), 0.35, pop);
    const p3 = P(t, mid('taps2', 0.12), 0.35, pop);
    const p4 = P(t, mid('taps2', 0.62), 0.35, pop);
    op(tap1, p1); tArrs[0].set(p1);
    op(tap2, p2); tArrs[1].set(p2);
    op(tap3, p3); tArrs[2].set(p3);
    op(tap4, p4); tArrs[3].set(p4);
    barNew.set(0.80 * P(t, mid('taps2', 0.28), 0.7, easeOut)); // 40% out of 50% scale = 0.80
    barDes.set(0.50 * P(t, mid('taps2', 0.72), 0.7, easeOut)); // 25% out of 50% scale = 0.50
    op(wpChip, P(t, at('taps2') + 0.15, 0.35, pop));
    // Water calc steps
    const wcP = t < at('watercalc') ? 0 : 1 + clamp((t - at('watercalc')) / Math.max(0.5, (end('watercalc') - at('watercalc')) * 0.72)) * 2.5;
    wcSteps.step(wcP);
    // Green Plan 5 pillars stagger
    gpPillars.forEach((g, i) => op(g, P(t, mid('greenplan', 0.24 + i * 0.10), 0.3, pop)));
  };
});
