/* Scene 3: Desert animals & myths.
   Custom animated SVG Dromedary Camel adaptation callout diagram (hump = FAT lunchbox not water bottle, long double
   eyelashes & closable nostrils keeping out blowing sand, wide padded feet, long legs), 25% water-loss calculation
   card (600 kg × 0.25 = 150 kg ≈ 150 L; >100 L in 10–15 min), Fennec fox nocturnal card, Kangaroo rat water-saver
   card, and Namib fog-basking beetle link. */
scene('desertanimals', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas');

  /* ---------- 1. Custom Animated SVG: Dromedary Camel Callout Diagram ('hump' & 'sand') ---------- */
  const camG = G(d.fg);
  E('rect', { x: -355, y: -245, width: 710, height: 490, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, camG);
  const camTitle = T(camG, 0, -202, 'DROMEDARY CAMEL: A LUNCHBOX, NOT A WATER BOTTLE!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sand ground
  E('rect', { x: -330, y: 122, width: 660, height: 98, rx: 12, fill: '#B4844A', stroke: '#F59E0B', 'stroke-width': 2 }, camG);
  E('line', { x1: -330, y1: 122, x2: 330, y2: 122, stroke: '#FDE68A', 'stroke-width': 3 }, camG);

  // Blowing sand grains (animated during 'sand')
  const sandG = G(camG);
  const grains = [];
  for (let i = 0; i < 16; i++) {
    grains.push({ el: E('circle', { r: 3.5, fill: '#FDE68A' }, sandG), y: -120 + (i % 8) * 32, ph: (i * 0.17) % 1 });
  }

  // Camel silhouette centred slightly left-of-middle inside camG
  const cBody = G(camG); tr(cBody, -24, 24);
  // Legs (long legs lift body off hot sand)
  [[-74, 18], [-48, 22], [32, 22], [58, 18]].forEach(([lx, ly]) => {
    E('rect', { x: lx, y: ly, width: 14, height: 78, rx: 5, fill: '#D9A76A', stroke: '#451A03', 'stroke-width': 2.5 }, cBody);
    // Wide padded foot
    E('ellipse', { cx: lx + 7, cy: ly + 78, rx: 16, ry: 7, fill: '#E7E5E4', stroke: '#451A03', 'stroke-width': 2.5 }, cBody);
  });
  // Tail
  E('path', { d: 'M-104,-6 Q-122,18 -116,44', fill: 'none', stroke: '#78350F', 'stroke-width': 5, 'stroke-linecap': 'round' }, cBody);
  // Hump (glowing fat store!)
  E('path', { d: 'M-68,-26 Q-12,-142 46,-26 Z', fill: '#E5B87E', stroke: '#451A03', 'stroke-width': 3.5 }, cBody);
  const fatBlob = E('ellipse', { cx: -11, cy: -58, rx: 32, ry: 26, fill: '#FACC15', stroke: '#CA8A04', 'stroke-width': 3 }, cBody);
  // Torso
  E('ellipse', { cx: -8, cy: -2, rx: 98, ry: 44, fill: '#E5B87E', stroke: '#451A03', 'stroke-width': 3.5 }, cBody);
  // Neck & Head
  E('path', { d: 'M68,-14 Q108,-20 134,-94 L152,-86 Q130,6 84,12 Z', fill: '#E5B87E', stroke: '#451A03', 'stroke-width': 3.5 }, cBody);
  E('ellipse', { cx: 152, cy: -94, rx: 30, ry: 17, fill: '#E5B87E', stroke: '#451A03', 'stroke-width': 3.5 }, cBody);
  E('ellipse', { cx: 132, cy: -112, rx: 8, ry: 6, fill: '#D9A76A', stroke: '#451A03', 'stroke-width': 2.5 }, cBody);
  // Eye + long double eyelashes
  E('circle', { cx: 152, cy: -99, r: 4, fill: '#1E293B' }, cBody);
  E('path', { d: 'M145,-106 l-5,-8 M152,-108 l0,-9 M159,-106 l5,-8', stroke: '#1E293B', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, cBody);
  // Closable nostril slit
  E('line', { x1: 172, y1: -96, x2: 180, y2: -93, stroke: '#1E293B', 'stroke-width': 3, 'stroke-linecap': 'round' }, cBody);

  // Hump Myth vs Fact callout (active in 'hump')
  const humpTag = G(camG); tr(humpTag, -182, -110);
  E('rect', { x: -140, y: -56, width: 280, height: 112, rx: 14, fill: 'rgba(10,28,44,0.94)', stroke: GEO.gold, 'stroke-width': 3 }, humpTag);
  T(humpTag, 0, -22, 'WATER TANK', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const humpStrike = strike(humpTag, -88, -30, 88, '#EF4444');
  T(humpTag, 0, 12, 'STORES FAT!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(humpTag, 0, 40, 'Energy + lets rest cool', { size: 18, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  E('line', { x1: 140, y1: 12, x2: 118, y2: 64, stroke: GEO.gold, 'stroke-width': 3 }, humpTag);

  // Sand-beating callouts (active in 'sand')
  const sandTags = G(camG);
  // Eyelashes & nostrils box (top right)
  E('rect', { x: 138, y: -172, width: 192, height: 84, rx: 12, fill: 'rgba(10,28,44,0.92)', stroke: GEO.sky, 'stroke-width': 2.5 }, sandTags);
  T(sandTags, 234, -140, 'Double eyelashes', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sandTags, 234, -114, '+ closable nostrils', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sandTags, 234, -92, 'block blowing sand', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Physiological heat/dung box (top left)
  E('rect', { x: -332, y: -172, width: 280, height: 84, rx: 12, fill: 'rgba(10,28,44,0.92)', stroke: GEO.emerald, 'stroke-width': 2.5 }, sandTags);
  T(sandTags, -192, -140, 'PHYSIOLOGICAL:', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sandTags, -192, -114, 'Temp rises by day → less sweat', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sandTags, -192, -92, '+ very dry dung saves water', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  // Feet & legs label in sand band
  T(sandTags, -165, 166, 'Wide padded feet spread', { size: 19, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(sandTags, -165, 192, 'weight on soft sand', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sandTags, 165, 166, 'Long legs lift body', { size: 19, weight: 800, anchor: 'middle', fill: '#FEF3C7' });
  T(sandTags, 165, 192, 'above hot ground', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* ---------- 2. Worked Example: Camel 25% Water Loss ('drink') ---------- */
  const drinkG = G(d.fg);
  E('rect', { x: -345, y: -220, width: 690, height: 440, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, drinkG);
  T(drinkG, 0, -172, 'WORKED EXAMPLE: CAMEL WATER TOLERANCE', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: -312, y: -136, width: 624, height: 182, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.gold, 'stroke-width': 2.5 }, drinkG);
  T(drinkG, 0, -96, 'Survives losing 25% of its body mass as water:', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(drinkG, 0, -44, '0.25 × 600 kg = 150 kg', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(drinkG, 0, 2, '≈ 150 litres of water lost — and still alive!', { size: 23, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(drinkG, 0, 34, '(Check: 480 kg camel × 0.25 = 120 kg)', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  const drinkStat = G(drinkG); tr(drinkStat, 0, 128);
  E('rect', { x: -312, y: -56, width: 624, height: 112, rx: 16, fill: 'rgba(14,165,233,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, drinkStat);
  T(drinkStat, 0, -8, 'REFILL SPEED: > 100 LITRES', { size: 34, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(drinkStat, 0, 30, 'drunk in about 10 to 15 minutes!', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* ---------- 3. Fennec Fox Nocturnal Kit ('fox') ---------- */
  const foxCard = geoCard(d.fg, '**FENNEC FOX (Sahara Desert)**\n• **Structural:** huge ~15 cm ears radiate heat; **furry soles** protect paws from burning sand.\n• **Behavioural:** **nocturnal** — active in cool night air, rests during hot days.\n• **Water:** gets much of its moisture straight from food!', { w: 690, size: 26, tab: 'ALL 3 TYPES IN ACTION', tabCol: '#D97706', stroke: GEO.amber, boldFill: '#FFE45C' });

  /* ---------- 4. Kangaroo Rat ('krat') ---------- */
  const kratCard = geoCard(d.fg, '**KANGAROO RAT (North American Deserts)**\nMay **never need to drink** liquid water!\n• **Get water:** moisture from **seeds** & breaking down food.\n• **Physiological:** makes **very concentrated urine** to save water.\n• **Behavioural:** seals itself inside a cool **burrow** by day!', { w: 690, size: 26, tab: 'ZERO-DRINK CHAMPION', tabCol: '#0F766E', stroke: GEO.emerald, boldFill: '#FFE45C' });

  /* ---------- 5. Namib Fog-Basking Beetle ('beetle') ---------- */
  const beetleCard = geoCard(d.fg, '**NAMIB FOG-BASKING BEETLE (Real-World Design)**\n• Collects tiny **sea-fog droplets** on its bumpy back.\n• Tilts forward so water trickles straight into its mouth.\n• Human engineers study it to design **fog-harvesting nets**!', { w: 680, size: 26, tab: 'NATURE INSPIRES TECH', tabCol: '#0284C7', stroke: GEO.sky, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy', hand: 0.7 } } })
    .shot(at('drink') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('sand') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } })
    .shot(at('fox') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('krat') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('beetle') - 0.05, { set: 'room', cast: { atlas: { x: 215, y: 475, s: 0.96, mood: 'happy' } } });

  d.pop(drinkG, at('drink') + 0.06, end('drink') + 0.2, 775, 385);
  d.pop(foxCard, at('fox') + 0.06, end('fox') + 0.2, 775, 370);
  d.pop(kratCard, at('krat') + 0.06, end('krat') + 0.2, 775, 370);
  d.pop(beetleCard, at('beetle') + 0.06, end('beetle') + 0.25, 775, 365);

  return t => {
    d.upd(t);
    // Camel SVG visible during 'hump' and 'sand'
    const c1 = win(t, at('hump') - 0.05, end('hump') + 0.2, 0.22);
    const c2 = win(t, at('sand') - 0.05, end('sand') + 0.2, 0.22);
    const cVis = Math.max(c1, c2);
    op(camG, cVis);
    if (cVis > 0) {
      tr(camG, 775, 385);
      const inSand = c2 > 0.5;
      op(humpTag, inSand ? 0 : P(t, at('hump') + 0.12, 0.35, pop));
      humpStrike.set(inSand ? 0 : P(t, mid('hump', 0.25), 0.35, linear));
      op(fatBlob, inSand ? 0.25 : 0.7 + 0.3 * wave(t, 1.1));
      op(sandTags, inSand ? P(t, at('sand') + 0.1, 0.35, linear) : 0);
      op(sandG, inSand ? 0.75 : 0);
      grains.forEach(g => {
        const x = -320 + ((t * 260 + g.ph * 640) % 640);
        attr(g.el, 'cx', x); attr(g.el, 'cy', g.y + Math.sin(t * 6 + g.ph * 10) * 5);
      });
      setText(camTitle, inSand ? 'DROMEDARY CAMEL: BEATING HEAT & BLOWING SAND' : 'DROMEDARY CAMEL: A LUNCHBOX, NOT A WATER BOTTLE!');
    }
    op(drinkStat, P(t, mid('drink', 0.58), 0.35, pop));
  };
});
