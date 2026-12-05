/* Scene 4: Human factors & Singapore.
   Punggol & Tampines 1960s vs Today compare, 6-row mnemonic ("Jolly Trains Stop People Heading Places"),
   animated Singapore Land Reclamation bar (580 -> 735 km²), HDB 1960 stat (>3/4 of households),
   custom Planned HDB New Town Schematic Map (blocks, MRT, bus, town centre, school, park),
   worked Percentage Change box (120,000 -> 150,000 = +25%), Global human factors (Brasília 1960, Nusantara),
   and Rich vs Poor country balance card. */
scene('human', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('atlas'); d.who('compass');

  /* ---------- 1960s vs Today ('sg60') ---------- */
  const sg60Card = geoCompare(d.fg,
    { title: '1960s SINGAPORE', body: '**Punggol & Tampines:**\nFarms, plantations & kampong villages\nSame rocks, same climate!', col: GEO.amber },
    { title: 'TODAY', body: '**Over 100,000 people each!**\nFlats, MRT, schools & parks\n**HUMAN factors** made the change!', col: GEO.emerald },
    { w: 690 }
  );

  /* ---------- 6 Human Factors Mnemonic ('mnem') ---------- */
  const mnemG = G(d.fg);
  E('rect', { x: -350, y: -242, width: 700, height: 484, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, mnemG);
  T(mnemG, 0, -198, 'JOLLY TRAINS STOP PEOPLE HEADING PLACES', { size: 22, weight: 800, anchor: 'middle', fill: GEO.gold });
  const hRows = [
    ['J', '**Jobs** — ports, offices, factories, mines', GEO.amber],
    ['T', '**Transport** — MRT, railways, ports, airports', GEO.sky],
    ['S', '**Services** — schools, hospitals, shops, internet', GEO.emerald],
    ['P', '**Political stability** — peace attracts people & investment', GEO.teal],
    ['H', '**History** — old trading cities keep growing', GEO.violet],
    ['P', '**Planning** — new towns, new capitals, green space', GEO.rose],
  ].map(([ltr, txt, col], i) => {
    const r = G(mnemG); tr(r, 0, -142 + i * 68);
    E('rect', { x: -324, y: -26, width: 648, height: 54, rx: 12, fill: 'rgba(20,52,74,0.88)', stroke: col, 'stroke-width': 2.5 }, r);
    E('circle', { cx: -292, cy: 1, r: 18, fill: col }, r);
    T(r, -292, 8, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -262, 8, txt, { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  /* ---------- Singapore Land Reclamation Bar ('reclaim') ---------- */
  const recG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, recG);
  T(recG, 0, -146, 'SINGAPORE: GROWING LAND FROM THE SEA', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(recG, -295, -80, '1960s', { size: 24, weight: 800, fill: '#CBD5E1' });
  E('rect', { x: -195, y: -106, width: 470, height: 42, rx: 10, fill: '#12314A' }, recG);
  const bar60 = E('rect', { x: -195, y: -106, width: 356, height: 42, rx: 10, fill: '#38BDF8' }, recG);
  T(recG, -176, -77, '~580 km²', { size: 24, weight: 800, fill: '#0A2233' });

  T(recG, -295, -4, 'Today', { size: 24, weight: 800, fill: '#56D69B' });
  E('rect', { x: -195, y: -30, width: 470, height: 42, rx: 10, fill: '#12314A' }, recG);
  const barNow = E('rect', { x: -195, y: -30, width: 356, height: 42, rx: 10, fill: '#22C55E' }, recG);
  const lblNow = T(recG, -176, -1, '~735 km²  (+155 km²!)', { size: 23, weight: 800, fill: '#0A2233' });

  E('rect', { x: -305, y: 46, width: 610, height: 112, rx: 16, fill: 'rgba(20,184,166,0.16)', stroke: GEO.teal, 'stroke-width': 2.5 }, recG);
  T(recG, 0, 86, '**Land reclamation** = filling sea with sand, soil or rock', { size: 22, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(recG, 0, 126, 'Now supports ~**6.0 million** residents on ~**735 km²**!', { size: 22, weight: 700, anchor: 'middle', fill: '#CCFBF1', boldFill: '#56D69B', font: FB });

  /* ---------- HDB 1960 Stat ('hdb') ---------- */
  const hdbCard = geoCard(d.fg, '**HOUSING & DEVELOPMENT BOARD (HDB · 1960)**\n• Houses **over three-quarters** of Singapore’s resident households in planned high-rise flats.\n• New towns: **Tampines · Punggol · Woodlands · Tengah** (“forest town”).', { w: 690, size: 27, tab: 'SINGAPORE PLANNING', tabCol: '#DC2626', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- Custom Planned HDB New Town Schematic Map ('town') ---------- */
  const townG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, townG);
  T(townG, 0, -198, 'A PLANNED HDB NEW TOWN (SCHEMATIC)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Town boundary box on left: x -326..+102 (428 wide), y -166..+208 (374 tall)
  const tx = -326, ty = -166, tw = 428, th = 374;
  E('rect', { x: tx, y: ty, width: tw, height: th, rx: 26, fill: '#F8FAFC', stroke: '#475569', 'stroke-width': 3 }, townG);
  // 4 HDB Neighbourhoods (blocks of flats)
  const nhCoords = [[tx + 24, ty + 24], [tx + 278, ty + 24], [tx + 24, ty + 244], [tx + 278, ty + 244]];
  nhCoords.forEach(([nx, ny]) => {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        E('rect', { x: nx + c * 32, y: ny + r * 26, width: 22, height: 14, rx: 2, fill: '#94A3B8', stroke: '#334155', 'stroke-width': 1.2 }, townG);
      }
    }
    T(townG, nx + 59, ny + 96, 'Neighbourhood', { size: 15, weight: 800, anchor: 'middle', fill: '#334155', font: FB });
  });
  // School (top centre)
  const schEl = G(townG);
  E('rect', { x: tx + 168, y: ty + 24, width: 92, height: 40, rx: 8, fill: '#C7D2FE', stroke: '#4338CA', 'stroke-width': 2 }, schEl);
  T(schEl, tx + 214, ty + 50, 'School', { size: 18, weight: 800, anchor: 'middle', fill: '#1E1B4B' });
  // Town centre (shops, clinic)
  const tcEl = G(townG);
  E('rect', { x: tx + 150, y: ty + 106, width: 128, height: 50, rx: 10, fill: '#FECACA', stroke: '#DC2626', 'stroke-width': 2 }, tcEl);
  T(tcEl, tx + 214, ty + 128, 'Town Centre', { size: 17, weight: 800, anchor: 'middle', fill: '#7F1D1D' });
  T(tcEl, tx + 214, ty + 148, 'shops · clinic', { size: 15, weight: 700, anchor: 'middle', fill: '#991B1B', font: FB });
  // MRT line + station + bus interchange
  const mrtEl = G(townG);
  E('line', { x1: tx, y1: ty + 186, x2: tx + tw + 18, y2: ty + 186, stroke: '#0F172A', 'stroke-width': 8 }, mrtEl);
  E('polygon', { points: `${tx + tw + 18},${ty + 175} ${tx + tw + 36},${ty + 186} ${tx + tw + 18},${ty + 197}`, fill: '#FFE45C' }, mrtEl);
  E('circle', { cx: tx + 214, cy: ty + 186, r: 14, fill: '#FFFFFF', stroke: '#DC2626', 'stroke-width': 4 }, mrtEl);
  T(mrtEl, tx + 54, ty + 176, 'MRT line', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });
  E('rect', { x: tx + 168, y: ty + 206, width: 92, height: 28, rx: 6, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 2 }, mrtEl);
  T(mrtEl, tx + 214, ty + 225, 'Bus hub', { size: 16, weight: 800, anchor: 'middle', fill: '#78350F' });
  // Central park (bottom centre)
  const pkEl = G(townG);
  E('ellipse', { cx: tx + 214, cy: ty + 300, rx: 56, ry: 34, fill: '#86EFAC', stroke: '#15803D', 'stroke-width': 2.5 }, pkEl);
  T(pkEl, tx + 214, ty + 306, 'Park', { size: 18, weight: 800, anchor: 'middle', fill: '#14532D' });

  // Legend column on right inside townG
  const lx = 122;
  T(townG, lx, -138, 'HUMAN FACTORS', { size: 19, weight: 800, fill: GEO.gold });
  [
    ['#94A3B8', 'HDB blocks: homes'],
    ['#FFFFFF', 'MRT + Bus: transport'],
    ['#FECACA', 'Town centre: services'],
    ['#C7D2FE', 'Schools: education'],
    ['#86EFAC', 'Parks: green space'],
  ].forEach(([col, lbl], i) => {
    const yy = -102 + i * 44;
    E('rect', { x: lx, y: yy, width: 20, height: 16, rx: 4, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, townG);
    T(townG, lx + 28, yy + 14, lbl, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
  });
  E('rect', { x: lx - 4, y: 126, width: 214, height: 74, rx: 12, fill: '#0F332B', stroke: GEO.emerald, 'stroke-width': 2 }, townG);
  T(townG, lx + 103, 156, '→ To city jobs', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(townG, lx + 103, 184, 'High density + liveable!', { size: 16, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  /* ---------- Percentage Change Worked Example ('pct') ---------- */
  const pctG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, pctG);
  T(pctG, 0, -168, 'WORKED EXAMPLE: PERCENTAGE CHANGE', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(pctG, 0, -124, 'New town grows from **120,000** to **150,000** after MRT opens:', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  const pSteps = [
    '1. Find change:  150,000 − 120,000 = **30,000**',
    '2. Divide by **ORIGINAL**:  30,000 ÷ **120,000** = **0.25**',
    '3. Multiply by 100:  0.25 × 100 = **25% increase!**',
  ].map((txt, i) => {
    const r = G(pctG); tr(r, 0, -56 + i * 74);
    E('rect', { x: -310, y: -28, width: 620, height: 58, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: i === 2 ? GEO.emerald : GEO.sky, 'stroke-width': 2.5 }, r);
    T(r, 0, 8, txt, { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: i === 2 ? '#56D69B' : '#FFE45C' });
    return r;
  });
  T(pctG, 0, 174, 'TRAP: Never divide by the NEW value (150,000)!', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  /* ---------- Global Human Factors ('world') & Rich vs Poor ('rich') ---------- */
  const worldCard = geoCard(d.fg, '**HUMAN FACTORS AROUND THE WORLD**\n• **Jobs:** Kalgoorlie (gold, Australia) · Fort McMurray (oil sands, Canada)\n• **Political planning:** **Brasília** (1960, Brazil) moved inland · Indonesia building **Nusantara** on Borneo to relieve crowded **Java**!', { w: 690, size: 26, tab: 'GLOBAL EXAMPLES', tabCol: '#7C3AED', stroke: GEO.violet, boldFill: '#FFE45C' });
  const richCard = geoCompare(d.fg,
    { title: 'RICHER, URBAN COUNTRIES', body: 'Ports like **London** & **Singapore** keep growing.\n**Human factors** & tech often outweigh physical limits!', col: GEO.emerald },
    { title: 'POORER, RURAL COUNTRIES', body: 'Farming still feeds most families.\n**Physical factors** (soil, water) still dominate!', col: GEO.amber },
    { w: 690 }
  );

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'room', cast: { maya: { x: 215, y: 495, s: 0.95, mood: 'happy', hand: 0.7 } } })
    .shot(at('mnem') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('reclaim') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('hdb') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } })
    .shot(at('town') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('pct') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('world') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('rich') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.95, mood: 'happy', clip: 1 } } });

  d.pop(sg60Card, at('sg60') + 0.06, end('sg60') + 0.2, 775, 365);
  d.pop(mnemG, at('mnem') + 0.05, end('mnem') + 0.2, 775, 385);
  d.pop(recG, at('reclaim') + 0.06, end('reclaim') + 0.2, 775, 375);
  d.pop(hdbCard, at('hdb') + 0.06, end('hdb') + 0.2, 775, 365);
  d.pop(townG, at('town') + 0.06, end('town') + 0.2, 775, 385);
  d.pop(pctG, at('pct') + 0.06, end('pct') + 0.2, 785, 380);
  d.pop(worldCard, at('world') + 0.06, end('world') + 0.2, 775, 365);
  d.pop(richCard, at('rich') + 0.06, end('rich') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    hRows.forEach((r, i) => op(r, P(t, mid('mnem', 0.05 + i * 0.14), 0.3, pop)));
    // Land reclamation bar grows from 580 (~356px) to 735 (~452px)
    const pRec = P(t, mid('reclaim', 0.25), 0.9, easeOut);
    attr(barNow, 'width', lerp(356, 452, pRec));
    op(lblNow, P(t, mid('reclaim', 0.45), 0.3, linear));
    // Percentage change steps reveal one by one
    pSteps.forEach((r, i) => op(r, P(t, mid('pct', 0.14 + i * 0.24), 0.32, pop)));
  };
});
