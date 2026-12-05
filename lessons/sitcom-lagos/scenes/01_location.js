/* Scene 1: Where Lagos is & how it grew.
   Custom West Africa / Nigeria CLOCC locator map, Lagos Lagoon site & ports zoom,
   Nigeria NEE stat, animated UN population growth bar chart (1950–2020: 0.3M -> 14.4M, x48, +4M),
   2006 census uncertainty card, 15M vs 21M density compare (4,167 vs 5,833/km2), and 4-tile Enterprise Hub. */
scene('location', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('atlas'); d.who('mr_lim'); d.who('compass'); d.who('maya');

  /* ---------- 1. West Africa & Nigeria CLOCC Locator Map ('clocc') ---------- */
  const waMap = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, waMap);
  T(waMap, 0, -190, 'LOCATING LAGOS (CLOCC)', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // map canvas
  const mx = -322, my = -164, mw = 644, mh = 368;
  E('rect', { x: mx, y: my, width: mw, height: mh, rx: 14, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 2.5 }, waMap);
  // West Africa landmass
  E('polygon', { points: `${mx},${my} ${mx + mw},${my} ${mx + mw},${my + 318} ${mx + 420},${my + 318} ${mx + 398},${my + 266} ${mx + 408},${my + 206} ${mx + 382},${my + 190} ${mx + 332},${my + 195} ${mx + 306},${my + 170} ${mx + 276},${my + 158} ${mx + 240},${my + 162} ${mx + 195},${my + 185} ${mx + 115},${my + 194} ${mx},${my + 160}`, fill: '#1E3A4C', stroke: '#475569', 'stroke-width': 2 }, waMap);
  // Nigeria highlight
  E('polygon', { points: `${mx + 260},${my + 158} ${mx + 262},${my + 106} ${mx + 286},${my + 44} ${mx + 334},${my + 38} ${mx + 412},${my + 48} ${mx + 474},${my + 52} ${mx + 484},${my + 74} ${mx + 458},${my + 132} ${mx + 422},${my + 162} ${mx + 382},${my + 190} ${mx + 332},${my + 195} ${mx + 306},${my + 170} ${mx + 276},${my + 158}`, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, waMap);
  // 10°N & 6.5°N & Equator lines
  E('line', { x1: mx, y1: my + 95, x2: mx + mw, y2: my + 95, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, waMap);
  T(waMap, mx + 12, my + 87, '10°N', { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
  const lat65 = E('line', { x1: mx, y1: my + 156, x2: mx + mw, y2: my + 156, stroke: '#FACC15', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, waMap);
  T(waMap, mx + 12, my + 148, '6.5°N (Lagos)', { size: 19, weight: 800, fill: '#FFE45C', font: FB });
  E('line', { x1: mx, y1: my + 276, x2: mx + 400, y2: my + 276, stroke: '#7DD3FC', 'stroke-width': 2, 'stroke-dasharray': '8 5' }, waMap);
  T(waMap, mx + 12, my + 268, 'Equator (0°)', { size: 19, weight: 700, fill: '#BAE6FD', font: FB });
  // Labels
  T(waMap, mx + 382, my + 78, 'NIGERIA', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(waMap, mx + 244, my + 114, 'Benin', { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(waMap, mx + 150, my + 132, 'Ghana', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(waMap, mx + 528, my + 168, 'Cameroon', { size: 18, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(waMap, mx + 188, my + 218, 'Bight of Benin', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(waMap, mx + 220, my + 314, 'Gulf of Guinea (Atlantic)', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // Abuja & Lagos pins
  E('rect', { x: mx + 340, y: my + 106, width: 12, height: 12, fill: '#FFE45C', stroke: '#0A2233', 'stroke-width': 2 }, waMap);
  T(waMap, mx + 358, my + 118, 'Abuja (1991)', { size: 18, weight: 800, fill: '#FFE45C', font: FB });
  const lagPulse = E('circle', { cx: mx + 276, cy: my + 156, r: 22, fill: 'rgba(239,68,68,0.3)', stroke: '#EF4444', 'stroke-width': 3 }, waMap);
  E('circle', { cx: mx + 276, cy: my + 156, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, waMap);
  T(waMap, mx + 296, my + 178, 'LAGOS', { size: 22, weight: 800, fill: '#FCA5A5' });
  // North arrow
  E('line', { x1: mx + mw - 34, y1: my + 344, x2: mx + mw - 34, y2: my + 306, stroke: '#FFFFFF', 'stroke-width': 3 }, waMap);
  E('polygon', { points: `${mx + mw - 42},${my + 312} ${mx + mw - 34},${my + 294} ${mx + mw - 26},${my + 312}`, fill: '#FFE45C' }, waMap);
  T(waMap, mx + mw - 34, my + 286, 'N', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* ---------- 2. Site & Situation: Lagos Lagoon Zoom ('site' + 'harbour') ---------- */
  const siteG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, siteG);
  T(siteG, 0, -190, 'SITE & SITUATION: THE LAGOS LAGOON', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  // lagoon diagram box
  const sx = -322, sy = -164, sw = 644, sh = 248;
  E('rect', { x: sx, y: sy, width: sw, height: sh, rx: 14, fill: '#334155', stroke: '#64748B', 'stroke-width': 2.5 }, siteG);
  // Atlantic Ocean south strip
  E('rect', { x: sx, y: sy + 186, width: sw, height: 62, rx: 4, fill: '#0369A1' }, siteG);
  // Sheltered Lagoon water
  E('path', { d: `M${sx + 175},${sy + 186} L${sx + 205},${sy + 148} L${sx + 380},${sy + 146} L${sx + sw},${sy + 140} L${sx + sw},${sy + 20} L${sx + 380},${sy + 26} L${sx + 260},${sy + 48} L${sx + 205},${sy + 102} L${sx + 150},${sy + 145} L${sx + 155},${sy + 186} Z`, fill: '#38BDF8', opacity: 0.85 }, siteG);
  // Islands: Lagos Island, Ikoyi, Victoria Island
  E('ellipse', { cx: sx + 198, cy: sy + 136, rx: 38, ry: 18, fill: '#FDE68A', stroke: '#0F172A', 'stroke-width': 2.5 }, siteG);
  E('ellipse', { cx: sx + 278, cy: sy + 144, rx: 34, ry: 15, fill: '#FDE68A', stroke: '#0F172A', 'stroke-width': 2.5 }, siteG);
  E('rect', { x: sx + 216, y: sy + 165, width: 122, height: 22, rx: 8, fill: '#FDE68A', stroke: '#0F172A', 'stroke-width': 2.5 }, siteG);
  T(siteG, sx + 74, sy + 64, 'MAINLAND', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(siteG, sx + 458, sy + 86, 'Lagos Lagoon', { size: 24, weight: 800, anchor: 'middle', fill: '#0A2233' });
  T(siteG, sx + 458, sy + 114, '(sheltered harbour)', { size: 19, weight: 700, anchor: 'middle', fill: '#0C4A6E', font: FB });
  T(siteG, sx + 138, sy + 110, 'Lagos Island', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
  T(siteG, sx + 286, sy + 124, 'Ikoyi', { size: 18, weight: 800, anchor: 'middle', fill: '#0A2233', font: FB });
  T(siteG, sx + 278, sy + 182, 'Victoria Island', { size: 17, weight: 800, anchor: 'middle', fill: '#0A2233', font: FB });
  T(siteG, sx + 96, sy + 224, 'Atlantic Ocean', { size: 20, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  // Bottom bar inside siteG switches between Site/Situation definitions ('site') and Ports ('harbour')
  const siteInfo = G(siteG);
  E('rect', { x: -322, y: 98, width: 312, height: 112, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.teal, 'stroke-width': 2.5 }, siteInfo);
  T(siteInfo, -166, 132, 'SITE (the land itself)', { size: 20, weight: 800, anchor: 'middle', fill: GEO.teal });
  T(siteInfo, -166, 162, 'Lagoon, islands & coast', { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB });
  T(siteInfo, -166, 190, 'Sheltered natural harbour', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: 10, y: 98, width: 312, height: 112, rx: 14, fill: 'rgba(20,52,74,0.9)', stroke: GEO.gold, 'stroke-width': 2.5 }, siteInfo);
  T(siteInfo, 166, 132, 'SITUATION (links)', { size: 20, weight: 800, anchor: 'middle', fill: GEO.gold });
  T(siteInfo, 166, 162, 'Gulf of Guinea trade route', { size: 20, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB });
  T(siteInfo, 166, 190, 'Gateway to Nigeria & W. Africa', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const portInfo = G(siteG);
  E('rect', { x: -322, y: 98, width: 644, height: 112, rx: 14, fill: 'rgba(15,51,43,0.94)', stroke: GEO.emerald, 'stroke-width': 3 }, portInfo);
  T(portInfo, 0, 130, 'COMMERCIAL & FINANCIAL HUB (even after Abuja 1991)', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(portInfo, 0, 164, 'Ports: **Apapa**  ·  **Tin Can Island**  ·  **Lekki Deep Sea Port (2023)**', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(portInfo, 0, 194, 'Harbour → Port → Trade → Jobs → People (self-reinforcing growth)', { size: 19, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  /* ---------- 3. Nigeria NEE Stat ('nee') ---------- */
  const neeCard = geoCard(d.fg, '**Nigeria: ~220–230 million** (Africa’s largest population)\nClassed as an **NEE (Newly Emerging Economy)** — growing fast from farming towards **industry & services**, though wealth is shared **very unequally**.', { w: 660, size: 27, tab: 'NIGERIA · NEE', tabCol: '#15803D', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 4. Animated UN Population Growth Chart ('table' + 'tea') ---------- */
  const chartG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, chartG);
  T(chartG, 0, -190, 'LAGOS POPULATION GROWTH (UN ESTIMATES)', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const cx0 = -265, cy0 = 148, cw = 540, ch = 285;
  // axes
  E('line', { x1: cx0, y1: cy0 - ch, x2: cx0, y2: cy0, stroke: '#94A3B8', 'stroke-width': 3 }, chartG);
  E('line', { x1: cx0, y1: cy0, x2: cx0 + cw, y2: cy0, stroke: '#94A3B8', 'stroke-width': 3 }, chartG);
  [0, 5, 10, 15].forEach(v => {
    const yy = cy0 - (v / 16) * ch;
    E('line', { x1: cx0, y1: yy, x2: cx0 + cw, y2: yy, stroke: v === 10 ? '#EF4444' : '#334155', 'stroke-width': v === 10 ? 2.5 : 1.5, 'stroke-dasharray': v === 10 ? '7 5' : 'none' }, chartG);
    T(chartG, cx0 - 12, yy + 7, v + 'M', { size: 19, weight: 700, anchor: 'end', fill: v === 10 ? '#FCA5A5' : '#94A3B8', font: FB });
  });
  T(chartG, cx0 + 10, cy0 - (10 / 16) * ch + 22, 'Megacity line (10M+)', { size: 18, weight: 800, fill: '#FCA5A5', font: FB });

  const unData = [
    ['1950', 0.3, '#38BDF8'],
    ['1970', 1.4, '#38BDF8'],
    ['1990', 4.8, '#14B8A6'],
    ['2010', 10.4, '#F59E0B'],
    ['2020', 14.4, '#EF4444'],
  ];
  const bars = unData.map(([yr, val, col], i) => {
    const bx = cx0 + 48 + i * 102;
    const bh = (val / 16) * ch;
    const rect = E('rect', { x: bx - 28, y: cy0, width: 56, height: 0, rx: 6, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, chartG);
    const valT = T(chartG, bx, cy0 - bh - 12, val.toFixed(1) + 'M', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(chartG, bx, cy0 + 28, yr, { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    return { rect, valT, bh, col };
  });
  T(chartG, 0, 210, 'Urbanisation: growing share of people living in cities', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // TEA overlay badges ('tea') cleanly tucked in open upper-left space above short 1950–1990 bars
  const teaBadge1 = chip(chartG, '14.4 ÷ 0.3 = 48× BIGGER!', { size: 20, fill: '#991B1B', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(teaBadge1, -118, -124);
  const teaBadge2 = chip(chartG, '2010–2020: +4.0M (~400k/yr)', { size: 19, fill: '#0F766E', stroke: '#86EFAC', sw: 3, color: '#FFFFFF' });
  tr(teaBadge2, -112, -72);

  /* ---------- 5. Why 15M to 20M+? ('census') ---------- */
  const censusCard = geoCard(d.fg, '**Last full census: 2006** (counted **9M** in Lagos State; state government claimed **17.5M**!)\n• **Boundaries:** city vs state vs sprawl into **Ogun State**\n• **Hard-to-count:** informal settlements & commuters\n• **Politics & funding:** higher counts bring more money', { w: 660, size: 25, tab: 'WHY ESTIMATES DIFFER', tabCol: '#D97706', stroke: GEO.gold, boldFill: '#FFE45C' });

  /* ---------- 6. Density Compare ('density') ---------- */
  const densComp = geoCompare(d.fg,
    { title: '15M (÷ 3,600 km²)', body: '**4,167 people per km²**\nLower UN-style boundary estimate', col: GEO.sky },
    { title: '21M (÷ 3,600 km²)', body: '**5,833 people per km²**\nAbout **40% more crowded** — huge impact on housing & water plans!', col: GEO.coral },
    { w: 700 }
  );

  /* ---------- 7. Lagos Enterprise & Creative Hub ('hub') ---------- */
  const hubG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.emerald, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -180, 'NOT JUST PROBLEMS: LAGOS ENTERPRISE HUB', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });
  const tiles = [
    [-164, -56, 'NOLLYWOOD', 'World-leading film\nindustry by output', GEO.coral],
    [164, -56, 'AFROBEATS', 'Global music stars\n& creative fashion', GEO.violet],
    [-164, 108, 'BALOGUN MARKET', 'Huge trading centre\non Lagos Island', GEO.amber],
    [164, 108, 'YABA TECH HUB', 'Paystack (2015) sold to\nStripe (2020) US$200M+', GEO.emerald],
  ].map(([tx, ty, head, body, col]) => {
    const tg = G(hubG); tr(tg, tx, ty);
    E('rect', { x: -150, y: -68, width: 300, height: 136, rx: 16, fill: 'rgba(20,52,74,0.92)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -28, head, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 12, body, { size: 21, weight: 700, anchor: 'middle', fill: '#F1F5F9', font: FB, lh: 28 });
    return tg;
  });

  /* shots */
  d.shot(0, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('site') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('harbour') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('nee') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.05, mood: 'happy' } } })
    .shot(at('table') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('tea') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('census') - 0.05, { conf: 'atlas', cast: { atlas: { x: 255, y: 445, s: 1.05, mood: 'neutral' } } })
    .shot(at('density') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'shock', sweat: 0.8 } } })
    .shot(at('hub') - 0.05, { set: 'room', cast: { maya: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(waMap, at('clocc') + 0.06, end('clocc') + 0.2, 775, 385);
  d.pop(neeCard, at('nee') + 0.06, end('nee') + 0.2, 785, 365);
  d.pop(censusCard, at('census') + 0.06, end('census') + 0.2, 785, 370);
  d.pop(densComp, at('density') + 0.06, end('density') + 0.2, 780, 370);
  d.pop(hubG, at('hub') + 0.06, end('hub') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(lagPulse, 0.4 + 0.6 * wave(t, 1.1));
    op(lat65, 0.55 + 0.45 * wave(t, 1.4));
    // Site & Harbour map stays across site..harbour
    const sv = win(t, at('site') - 0.05, end('harbour') + 0.2, 0.22);
    op(siteG, sv);
    if (sv > 0) {
      tr(siteG, 775, 385);
      const isHarb = t >= at('harbour') - 0.05;
      op(siteInfo, isHarb ? 0 : 1);
      op(portInfo, isHarb ? P(t, at('harbour') + 0.06, 0.35, linear) : 0);
    }
    // UN growth chart stays across table..tea
    const cv = win(t, at('table') - 0.05, end('tea') + 0.2, 0.22);
    op(chartG, cv);
    if (cv > 0) {
      tr(chartG, 775, 385);
      bars.forEach((b, i) => {
        const p = P(t, mid('table', 0.32 + i * 0.12), 0.45, easeOut);
        const h = b.bh * p;
        attr(b.rect, 'y', cy0 - h); attr(b.rect, 'height', h);
        op(b.valT, p > 0.4 ? 1 : 0);
      });
      op(teaBadge1, t >= at('tea') ? P(t, mid('tea', 0.2), 0.35, pop) : 0);
      op(teaBadge2, t >= at('tea') ? P(t, mid('tea', 0.55), 0.35, pop) : 0);
    }
    // Hub 4 tiles stagger in
    tiles.forEach((tg, i) => op(tg, P(t, mid('hub', 0.1 + i * 0.18), 0.35, pop)));
  };
});
