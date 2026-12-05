/* Scene 5: Local threats & combined stresses.
   Showpiece: Custom animated Land-to-Reef Cross-Section SVG (inland sugar-cane/cattle farms + muddy river plume,
   seaweed bloom, native crown-of-thorns starfish outbreak, overfishing net, illegal blast fishing rubble,
   town sewage pipe, coastal dredging/reclamation, careless tourist anchor) + 3-column Local vs Global vs Natural sorter. */
scene('local', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('atlas'); d.who('compass'); d.who('monsoon');

  /* ---------- SHOWPIECE: Land-to-Reef Threats Cross-Section ('land'..'coast') ---------- */
  const threatG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, threatG);
  T(threatG, 0, -202, 'LOCAL THREATS: FROM INLAND FARMS TO THE REEF', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Diagram canvas box: x -330..+330 (660w), y -180..+120 (300h)
  E('rect', { x: -330, y: -180, width: 660, height: 300, rx: 14, fill: '#123452', stroke: '#38BDF8', 'stroke-width': 2 }, threatG);
  // sea water (x -110..+330, y -48..+102)
  E('rect', { x: -110, y: -48, width: 440, height: 150, fill: '#0284C7', opacity: 0.78 }, threatG);
  // land slope on left + seabed
  E('path', { d: 'M-330,-86 L-240,-82 L-140,-72 L-110,-48 L-330,-48 Z', fill: '#4ADE80', stroke: '#15803D', 'stroke-width': 2 }, threatG);
  E('path', { d: 'M-330,-48 L-110,-48 L-36,92 L330,92 L330,120 L-330,120 Z', fill: '#64748B', stroke: '#1E293B', 'stroke-width': 2 }, threatG);

  // 1. Inland Farm + River + Brown River Plume
  const farmG = G(threatG);
  E('rect', { x: -318, y: -96, width: 74, height: 12, rx: 3, fill: '#FDE047', stroke: '#92400E', 'stroke-width': 1.5 }, farmG);
  T(farmG, -280, -108, 'Farms', { size: 16, weight: 800, anchor: 'middle', fill: '#FDE047', font: FB });
  E('path', { d: 'M-246,-86 Q-180,-62 -110,-47', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5 }, farmG);
  const plume = E('path', { d: 'M-110,-46 Q-20,-42 126,-26 L126,-4 Q-16,-6 -76,-16 Z', fill: '#B45309', opacity: 0.65 }, farmG);
  T(farmG, 12, -24, 'muddy river plume', { size: 15, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });

  // Offshore Coral Reef Mound (x +110..+318)
  E('path', { d: 'M108,92 L116,28 Q134,-6 164,6 Q188,-12 214,4 Q240,-10 268,6 Q296,0 310,30 L318,92 Z', fill: '#FB7185', stroke: '#881337', 'stroke-width': 2.5 }, threatG);
  T(threatG, 214, 78, 'CORAL REEF', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Seaweed bloom overgrowing reef ('runoff')
  const weedG = G(threatG);
  [124, 140, 156].forEach(wx => {
    E('path', { d: `M${wx},42 Q${wx - 8},12 ${wx + 4},-12`, fill: 'none', stroke: '#22C55E', 'stroke-width': 6, 'stroke-linecap': 'round' }, weedG);
  });
  T(weedG, 140, -24, 'Seaweed', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  // 3. Crown-of-thorns starfish (COTS) ('cots')
  const cotsG = G(threatG); tr(cotsG, 216, 36);
  E('polygon', { points: '0,-24 7,-8 24,-10 11,3 18,20 0,10 -18,20 -11,3 -24,-10 -7,-8', fill: '#A855F7', stroke: '#FFE45C', 'stroke-width': 2.5 }, cotsG);
  const cotsTag = chip(cotsG, 'COTS OUTBREAK!', { size: 16, fill: '#6B21A8', color: '#FFE45C', stroke: '#FFFFFF', sw: 2 });
  tr(cotsTag, 0, -44);

  // 4. Overfishing boat + Blast fishing burst ('fish')
  const fishG = G(threatG);
  // fishing boat + net
  E('path', { d: 'M62,-62 L116,-62 L106,-48 L72,-48 Z', fill: '#CBD5E1', stroke: '#0F172A', 'stroke-width': 2 }, fishG);
  E('path', { d: 'M89,-48 L72,18 L106,18 Z', fill: 'rgba(255,255,255,0.2)', stroke: '#E2E8F0', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, fishG);
  T(fishG, 88, -72, 'Nets', { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // blast boat + explosion
  E('path', { d: 'M248,-62 L304,-62 L294,-48 L258,-48 Z', fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 2 }, fishG);
  const blast = G(fishG); tr(blast, 276, 22);
  E('polygon', { points: '0,-24 8,-8 24,-14 12,0 24,14 8,8 0,24 -8,8 -24,14 -12,0 -24,-14 -8,-8', fill: '#FACC15', stroke: '#DC2626', 'stroke-width': 2.5 }, blast);
  T(fishG, 276, -72, 'Blast!', { size: 16, weight: 800, anchor: 'middle', fill: '#FACC15', font: FB });

  // 5. Sewage pipe, Dredging/Reclamation, Tourist Anchor ('coast')
  const coastG = G(threatG);
  // town buildings + sewage pipe
  E('rect', { x: -206, y: -110, width: 16, height: 32, fill: '#E2E8F0', stroke: '#334155', 'stroke-width': 1.5 }, coastG);
  E('rect', { x: -186, y: -120, width: 18, height: 42, fill: '#CBD5E1', stroke: '#334155', 'stroke-width': 1.5 }, coastG);
  E('path', { d: 'M-168,-74 L-112,-42 L-64,12', fill: 'none', stroke: '#475569', 'stroke-width': 5 }, coastG);
  T(coastG, -158, -126, 'Sewage', { size: 15, weight: 800, fill: '#FCA5A5', font: FB });
  // dredger + falling sand
  E('path', { d: 'M-64,-62 L-8,-62 L-16,-48 L-56,-48 Z', fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 2 }, coastG);
  E('line', { x1: -36, y1: -48, x2: -36, y2: 40, stroke: '#FDE68A', 'stroke-width': 4, 'stroke-dasharray': '5 4' }, coastG);
  T(coastG, -36, -72, 'Dredging', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  // tourist boat + anchor
  E('path', { d: 'M158,-62 L214,-62 L204,-48 L168,-48 Z', fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2 }, coastG);
  E('line', { x1: 186, y1: -48, x2: 186, y2: 2, stroke: '#FFE45C', 'stroke-width': 2.5 }, coastG);
  E('path', { d: 'M176,-2 Q186,10 196,-2', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, coastG);
  T(coastG, 186, -72, 'Anchor', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Dynamic bottom readout card inside threatG
  E('rect', { x: -330, y: 134, width: 660, height: 92, rx: 14, fill: 'rgba(20,52,74,0.92)', stroke: GEO.gold, 'stroke-width': 2.5 }, threatG);
  const footBox = (l1, l2, col) => {
    const g = G(threatG);
    T(g, 0, 168, l1, { size: 21, weight: 800, anchor: 'middle', fill: col || '#FFE45C' });
    T(g, 0, 202, l2, { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  const fLand = footBox('1. INLAND FARMING → RIVER PLUMES', 'Rain washes soil & fertiliser off sugar-cane & cattle farms to the reef', GEO.gold);
  const fRun = footBox('2. SEDIMENT & FERTILISER (CAUSE → EFFECT)', 'Mud blocks sunlight & smothers polyps; fertiliser fuels coral-shading seaweed', GEO.emerald);
  const fCots = footBox('3. CROWN-OF-THORNS STARFISH (COTS)', 'Native Indo-Pacific coral-eater — run-off feeds larvae, fuelling outbreaks!', GEO.violet);
  const fFish = footBox('4. OVERFISHING, BLAST & CYANIDE FISHING', 'Removes grazers; illegal bombs shatter coral to rubble; cyanide poisons coral', GEO.coral);
  const fCoast = footBox('5. SEWAGE, RECLAMATION & CARELESS TOURISM', 'Disease germs, dredging/burial (e.g. Singapore), anchors, kicking & sunscreens', GEO.sky);

  /* ---------- 3-Column Threat Sorter ('sort') ---------- */
  const sortG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, sortG);
  T(sortG, 0, -184, 'SORT THE THREATS: LOCAL · GLOBAL · NATURAL', { size: 23, weight: 800, anchor: 'middle', fill: GEO.gold });

  const sCols = [
    [-226, 'LOCAL HUMAN', GEO.amber, ['Blast & cyanide', 'fishing', 'Overfishing', 'Farm run-off', 'Sewage & anchors', 'Reclamation']],
    [0, 'GLOBAL HUMAN', GEO.coral, ['Marine heatwaves', '(mass bleaching)', 'Ocean', 'acidification', 'Needs global', 'CO₂ cuts!']],
    [226, 'NATURAL', GEO.sky, ['Tropical cyclones', 'Native COTS', 'Coral disease', 'El Niño years', 'Extreme low tides']],
  ].map(([cx, title, col, items]) => {
    const c = G(sortG); tr(c, cx, -12);
    E('rect', { x: -104, y: -144, width: 208, height: 274, rx: 14, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 3 }, c);
    T(c, 0, -110, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    items.forEach((it, k) => T(c, 0, -70 + k * 34, it, { size: 18, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB }));
    return c;
  });
  E('rect', { x: -330, y: 138, width: 660, height: 68, rx: 14, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 3 }, sortG);
  T(sortG, 0, 168, 'Combined stresses slash recovery!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sortG, 0, 194, 'Reefs need BOTH local protection AND global cuts in greenhouse gases.', { size: 18, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('runoff') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'neutral', clip: 1 } } })
    .shot(at('cots') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'shock' } } })
    .shot(at('fish') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'annoyed', spin: true } } })
    .shot(at('coast') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 465, s: 0.92, mood: 'sad', rain: 0.6 } } })
    .shot(at('sort') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } });

  d.pop(sortG, at('sort') + 0.06, end('sort') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    const tVis = win(t, at('land') - 0.05, end('coast') + 0.2, 0.22);
    op(threatG, tVis);
    if (tVis > 0) {
      tr(threatG, 775, 385, 0.97);
      const bLand = t < at('runoff') - 0.05;
      const bRun = t >= at('runoff') - 0.05 && t < at('cots') - 0.05;
      const bCots = t >= at('cots') - 0.05 && t < at('fish') - 0.05;
      const bFish = t >= at('fish') - 0.05 && t < at('coast') - 0.05;
      const bCoast = t >= at('coast') - 0.05;

      op(farmG, 1);
      op(plume, bLand || bRun ? 0.72 + 0.15 * wave(t, 1.2) : 0.35);
      op(weedG, t >= at('runoff') - 0.05 ? 1 : 0.2);
      op(cotsG, t >= at('cots') - 0.05 ? 1 : 0.15);
      tr(cotsG, 216, 36, bCots ? 1.05 + 0.12 * wave(t, 0.8) : 0.88);
      op(fishG, t >= at('fish') - 0.05 ? 1 : 0.18);
      tr(blast, 276, 22, bFish ? 0.95 + 0.22 * wave(t, 0.5) : 0.8);
      op(coastG, t >= at('coast') - 0.05 ? 1 : 0.18);

      op(fLand, bLand ? 1 : 0);
      op(fRun, bRun ? 1 : 0);
      op(fCots, bCots ? 1 : 0);
      op(fFish, bFish ? 1 : 0);
      op(fCoast, bCoast ? 1 : 0);
    }
    sCols.forEach((c, i) => op(c, P(t, mid('sort', 0.06 + i * 0.22), 0.3, pop)));
  };
});
