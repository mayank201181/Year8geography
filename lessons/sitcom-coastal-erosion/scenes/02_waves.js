/* Scene 2: Waves, swash & backwash.
   Custom animated Wave Profile & Circular Orbits (bobbing floating ball), Beach A (Cornwall) vs Beach B (Singapore)
   fetch comparison, Breaking Wave Cross-Section (seabed friction), Swash vs Backwash beach arrows,
   Side-by-side Constructive vs Destructive Wave Cross-Sections, Fieldwork frequency math, and UK vs Singapore winds. */
scene('waves', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);

  d.add('field', geoFieldBg(d.bg));
  d.add('room', geoMapRoom(d.bg));
  d.who('monsoon'); d.who('atlas'); d.who('maya'); d.who('mr_lim'); d.who('compass');

  /* ---------- 1. Animated Wave Anatomy + Orbit Panel ('form', 'orbit') ---------- */
  const wvG = G(d.fg);
  E('rect', { x: -350, y: -235, width: 700, height: 470, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.sky, 'stroke-width': 4 }, wvG);
  const wvTitle = T(wvG, 0, -188, 'HOW WIND MAKES WAVES', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Wind arrow at top
  const windArr = arrow(wvG, -295, -142, -110, -142, { color: '#BAE6FD', width: 5, head: 15 });
  T(wvG, -96, -134, 'Wind drags sea surface (friction)', { size: 21, weight: 700, fill: '#BAE6FD', font: FB });

  // Wave viewport
  E('rect', { x: -310, y: -108, width: 620, height: 220, rx: 12, fill: '#0A253B', stroke: '#1E4E6E', 'stroke-width': 2 }, wvG);
  const wavePath = E('path', { d: '', fill: '#0284C7', opacity: 0.78, stroke: '#7DD3FC', 'stroke-width': 4 }, wvG);
  // Crest / Trough / Wavelength callouts (visible during 'form')
  const anatG = G(wvG);
  E('line', { x1: -155, y1: -62, x2: 45, y2: -62, stroke: '#FFE45C', 'stroke-width': 3 }, anatG);
  T(anatG, -55, -72, 'Wavelength', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(anatG, -155, -36, 'Crest', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF' });
  T(anatG, -55, 62, 'Trough', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD' });

  // 3 factors chips at bottom (during 'form')
  const facG = G(wvG);
  const fChips = [
    [-212, '1. Wind speed', GEO.sky],
    [0, '2. Duration', GEO.amber],
    [212, '3. Fetch', GEO.emerald],
  ].map(([x, txt, col]) => {
    const ch = chip(facG, txt, { size: 22, fill: 'rgba(20,52,74,0.95)', stroke: col, sw: 3, color: '#FFFFFF' });
    tr(ch, x, 168);
    return ch;
  });

  // Circular water orbits + bobbing orange beach ball (during 'orbit')
  const orbG = G(wvG);
  const orbs = [-180, -60, 60, 180].map((ox, i) => {
    E('circle', { cx: ox, cy: 14, r: 30, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4', opacity: 0.75 }, orbG);
    const dot = E('circle', { cx: ox, cy: -16, r: 8, fill: '#FFE45C' }, orbG);
    return { ox, dot, ph: i * 1.1 };
  });
  const ballG = G(orbG);
  E('circle', { r: 19, fill: '#F97316', stroke: '#FFFFFF', 'stroke-width': 3 }, ballG);
  E('path', { d: 'M-18,0 Q0,-12 18,0 M0,-18 Q10,0 0,18', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, ballG);
  const energyArr = arrow(orbG, -220, 162, 220, 162, { color: GEO.gold, width: 6, head: 18 });
  T(orbG, 0, 198, 'ENERGY moves forward — water moves in circles!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* ---------- 2. Fetch Comparison: Beach A vs Beach B ('fetch') ---------- */
  const fetchG = G(d.fg);
  E('rect', { x: -345, y: -225, width: 690, height: 450, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, fetchG);
  T(fetchG, 0, -176, 'FETCH = DISTANCE OF OPEN WATER', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Beach A row
  E('rect', { x: -312, y: -136, width: 624, height: 142, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.sky, 'stroke-width': 3 }, fetchG);
  T(fetchG, -290, -96, 'Beach A · Cornwall (Open Atlantic Ocean)', { size: 23, weight: 800, fill: '#7DD3FC' });
  const arrA = arrow(fetchG, -290, -56, 250, -56, { color: '#38BDF8', width: 7, head: 18 });
  T(fetchG, -290, -16, 'Fetch: **thousands of km** → HUGE wave energy!', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  // Beach B row
  E('rect', { x: -312, y: 28, width: 624, height: 142, rx: 16, fill: 'rgba(20,52,74,0.9)', stroke: GEO.emerald, 'stroke-width': 3 }, fetchG);
  T(fetchG, -290, 68, 'Beach B · Singapore Southern Shore', { size: 23, weight: 800, fill: '#86EFAC' });
  const arrB = arrow(fetchG, -290, 108, -175, 108, { color: '#22C55E', width: 5, head: 14 });
  T(fetchG, -155, 115, '~20 km across Singapore Strait', { size: 21, weight: 700, fill: '#BAE6FD', font: FB });
  T(fetchG, -290, 148, 'Same wind speed, MUCH smaller waves — short fetch!', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  /* ---------- 3. Breaking Wave + Swash/Backwash Cross-Section ('break', 'swash') ---------- */
  const brkG = G(d.fg);
  E('rect', { x: -350, y: -230, width: 700, height: 460, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.teal, 'stroke-width': 4 }, brkG);
  const brkTitle = T(brkG, 0, -182, 'WHY DO WAVES BREAK?', { size: 26, weight: 800, anchor: 'middle', fill: GEO.gold });
  E('rect', { x: -316, y: -146, width: 632, height: 264, rx: 12, fill: '#0A253B', stroke: '#1E4E6E', 'stroke-width': 2 }, brkG);
  // Seabed & sloping beach
  E('polygon', { points: '-316,90 40,68 316,-48 316,118 -316,118', fill: '#EAB308', stroke: '#713F12', 'stroke-width': 3 }, brkG);
  // Water fill + wave sequence (deep oval -> tall steep -> curling break)
  E('polygon', { points: '-316,12 162,12 40,68 -316,90', fill: '#0284C7', opacity: 0.72 }, brkG);
  E('path', { d: 'M-300,12 Q-260,-18 -220,12 Q-180,32 -140,12 Q-105,-34 -70,12 Q-35,28 0,12 C18,-52 60,-62 84,-24 C68,-34 54,-22 58,12', fill: '#38BDF8', opacity: 0.85, stroke: '#E0F2FE', 'stroke-width': 3.5 }, brkG);

  // Friction drag at seabed (during 'break')
  const fricG = G(brkG);
  const fricArr = arrow(fricG, 18, 60, -76, 66, { color: '#EF4444', width: 5, head: 14 });
  T(fricG, -108, 102, '1. Seabed friction slows base', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const topArr = arrow(fricG, -20, -48, 72, -48, { color: '#FFE45C', width: 5, head: 14 });
  T(fricG, 26, -74, '2. Top keeps going → steepens & topples!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Swash & Backwash arrows on beach (during 'swash')
  const swG = G(brkG);
  const swUp = arrow(swG, 114, 22, 266, -42, { color: '#22C55E', width: 8, head: 20 });
  T(swG, 174, -58, 'SWASH (up beach)', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const bwDn = arrow(swG, 260, -8, 126, 48, { color: '#DC2626', width: 8, head: 20 });
  const bwTag = chip(swG, 'BACKWASH (gravity)', { size: 17, fill: 'rgba(10,28,44,0.92)', stroke: '#F97316', sw: 2, color: '#FDBA74', padX: 12 });
  tr(bwTag, 198, 84);

  const brkCap = T(brkG, 0, 174, 'Shallow water → friction slows base → crest topples over!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  /* ---------- 4. Side-by-Side Constructive vs Destructive Wave Cross-Sections ('const', 'dest') ---------- */
  const cdG = G(d.fg);
  E('rect', { x: -355, y: -240, width: 710, height: 480, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.gold, 'stroke-width': 4 }, cdG);
  T(cdG, 0, -196, 'CONSTRUCTIVE vs DESTRUCTIVE WAVES', { size: 24, weight: 800, anchor: 'middle', fill: GEO.gold });

  // Left box: Constructive
  const conBox = G(cdG);
  E('rect', { x: -332, y: -166, width: 320, height: 378, rx: 16, fill: 'rgba(15,62,48,0.55)', stroke: GEO.emerald, 'stroke-width': 3.5 }, conBox);
  T(conBox, -172, -130, 'CONSTRUCTIVE', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(conBox, -172, -100, 'Low & long · ~6–8 / min', { size: 19, weight: 700, anchor: 'middle', fill: '#D1FAE5', font: FB });
  // Gentle beach diagram
  E('rect', { x: -314, y: -76, width: 284, height: 162, rx: 10, fill: '#0A253B', stroke: '#10B981', 'stroke-width': 1.5 }, conBox);
  E('polygon', { points: '-314,86 -30,18 -30,86', fill: '#EAB308', stroke: '#713F12', 'stroke-width': 2 }, conBox);
  E('polygon', { points: '-314,50 -164,50 -314,86', fill: '#0284C7', opacity: 0.8 }, conBox);
  E('path', { d: 'M-312,50 Q-282,36 -252,50 Q-222,36 -192,50', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 3.5 }, conBox);
  const cSw = arrow(conBox, -162, 42, -52, 14, { color: '#22C55E', width: 9, head: 22 });
  const cBw = arrow(conBox, -56, -4, -142, 18, { color: '#94A3B8', width: 3, head: 11 });
  T(conBox, -172, 118, '**STRONG SWASH**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(conBox, -172, 148, 'Weak backwash (soaks in)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(conBox, -172, 184, 'BUILDS wide, gentle beach', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right box: Destructive
  const desBox = G(cdG);
  E('rect', { x: 12, y: -166, width: 320, height: 378, rx: 16, fill: 'rgba(82,22,30,0.55)', stroke: GEO.coral, 'stroke-width': 3.5 }, desBox);
  T(desBox, 172, -130, 'DESTRUCTIVE', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(desBox, 172, -100, 'Tall & steep · ~10–14 / min', { size: 19, weight: 700, anchor: 'middle', fill: '#FEE2E2', font: FB });
  // Steep beach + plunging wave diagram
  E('rect', { x: 30, y: -76, width: 284, height: 162, rx: 10, fill: '#0A253B', stroke: '#EF4444', 'stroke-width': 1.5 }, desBox);
  E('polygon', { points: '112,86 314,-16 314,86', fill: '#EAB308', stroke: '#713F12', 'stroke-width': 2 }, desBox);
  E('polygon', { points: '30,46 190,46 112,86 30,86', fill: '#0284C7', opacity: 0.8 }, desBox);
  E('path', { d: 'M32,46 C64,44 76,4 96,-14 C112,-28 134,-18 134,0 C124,-8 114,-4 114,12 C114,28 122,40 132,46', fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 3 }, desBox);
  const dSw = arrow(desBox, 194, 34, 248, 8, { color: '#94A3B8', width: 3, head: 11 });
  const dBw = arrow(desBox, 294, -18, 194, 30, { color: '#EF4444', width: 9, head: 22 });
  T(desBox, 172, 118, '**STRONG BACKWASH**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5' });
  T(desBox, 172, 148, 'Weak swash (plunges down)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(desBox, 172, 184, 'ERODES steep, narrow beach', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* ---------- 5. Fieldwork Frequency Math ('count') ---------- */
  const cntG = geoCompare(d.fg,
    { title: 'WEI LING (Field Trip)', body: '21 waves in 3 minutes\n**21 ÷ 3 = 7 / min**\n(6–8 range) → **Constructive!**', col: GEO.emerald },
    { title: 'ARJUN (Storm)', body: '36 waves in 3 minutes\n**36 ÷ 3 = 12 / min**\n(10–14 range) → **Destructive!**', col: GEO.coral },
    { w: 690 }
  );

  /* ---------- 6. Prevailing Wind & Monsoons ('wind') ---------- */
  const wndG = geoCompare(d.fg,
    { title: 'UK PREVAILING WIND', body: 'Blows most often from\nthe **south-west (SW)**\noff the open Atlantic\n→ big waves in Cornwall!', col: GEO.sky },
    { title: 'SINGAPORE MONSOONS', body: '**NE** (Dec–Mar) & **SW** (Jun–Sep)\n+ sudden **Sumatra squalls**\nSheltered by Malaysia,\nSumatra & **Riau Islands**!', col: GEO.gold },
    { w: 690 }
  );

  /* ---------- Shots ---------- */
  d.shot(0, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'happy', rain: 0.7 } } })
    .shot(at('fetch') - 0.05, { set: 'field', cast: { atlas: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('orbit') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'smug', hand: 0.7 } } })
    .shot(at('break') - 0.05, { set: 'field', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('swash') - 0.05, { set: 'field', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('const') - 0.05, { set: 'field', cast: { maya: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dest') - 0.05, { set: 'field', cast: { monsoon: { x: 205, y: 455, s: 0.94, mood: 'happy', rain: 1 } } })
    .shot(at('count') - 0.05, { set: 'room', cast: { mr_lim: { x: 205, y: 495, s: 0.94, mood: 'happy', clip: 1 } } })
    .shot(at('wind') - 0.05, { set: 'room', cast: { compass: { x: 205, y: 485, s: 0.94, mood: 'smug' } } });

  d.pop(fetchG, at('fetch') + 0.05, end('fetch') + 0.2, 775, 385);
  d.pop(cntG, at('count') + 0.06, end('count') + 0.2, 775, 370);
  d.pop(wndG, at('wind') + 0.06, end('wind') + 0.25, 775, 370);

  return t => {
    d.upd(t);
    // Wave profile visible during 'form' and 'orbit'
    const wv1 = win(t, at('form') - 0.05, end('form') + 0.2, 0.22);
    const wv2 = win(t, at('orbit') - 0.05, end('orbit') + 0.2, 0.22);
    const wvVis = Math.max(wv1, wv2);
    op(wvG, wvVis);
    if (wvVis > 0) {
      tr(wvG, 775, 385);
      const inOrbit = wv2 > 0.5;
      setText(wvTitle, inOrbit ? 'WATER MOVES IN CIRCLES — ENERGY TRAVELS!' : 'HOW WIND MAKES WAVES');
      op(anatG, inOrbit ? 0 : 1);
      op(facG, inOrbit ? 0 : 1);
      op(orbG, inOrbit ? 1 : 0);
      windArr.set(P(t, at('form') + 0.1, 0.6, easeOut));
      let dStr = 'M-310,112 L-310,0 ';
      for (let x = -310; x <= 310; x += 16) {
        const y = -8 + Math.sin(x * 0.0314 - t * 3.2) * 34;
        dStr += `L${x},${y.toFixed(1)} `;
      }
      dStr += 'L310,112 Z';
      attr(wavePath, 'd', dStr);
      if (!inOrbit) {
        fChips.forEach((ch, i) => op(ch, P(t, mid('form', 0.35 + i * 0.18), 0.35, pop)));
      } else {
        orbs.forEach(({ ox, dot, ph }) => {
          const ang = t * 3.2 - ox * 0.0314;
          attr(dot, 'cx', ox + Math.cos(ang) * 28);
          attr(dot, 'cy', 14 + Math.sin(ang) * 28);
        });
        const ba = t * 3.2;
        tr(ballG, Math.cos(ba) * 22, -28 + Math.sin(ba) * 28, 1, Math.sin(ba) * 14);
        energyArr.set(P(t, mid('orbit', 0.45), 0.6, easeOut));
      }
    }
    // Fetch arrows
    arrA.set(P(t, mid('fetch', 0.16), 0.7, easeOut));
    arrB.set(P(t, mid('fetch', 0.52), 0.5, easeOut));
    // Breaking wave & swash panel
    const bVis = win(t, at('break') - 0.05, end('swash') + 0.2, 0.22);
    op(brkG, bVis);
    if (bVis > 0) {
      tr(brkG, 775, 385);
      const inSw = t >= at('swash') - 0.05;
      setText(brkTitle, inSw ? 'SWASH vs BACKWASH' : 'WHY DO WAVES BREAK?');
      setText(brkCap, inSw ? 'Swash rushes UP the beach · Backwash runs DOWN under gravity' : 'Shallow water → friction slows base → crest topples over!');
      op(fricG, inSw ? 0 : 1);
      op(swG, inSw ? 1 : 0);
      if (!inSw) {
        fricArr.set(P(t, mid('break', 0.22), 0.5, easeOut));
        topArr.set(P(t, mid('break', 0.52), 0.5, easeOut));
      } else {
        swUp.set(P(t, mid('swash', 0.15), 0.5, easeOut));
        bwDn.set(P(t, mid('swash', 0.55), 0.5, easeOut));
      }
    }
    // Constructive vs Destructive side-by-side panel
    const cdVis = win(t, at('const') - 0.05, end('dest') + 0.2, 0.22);
    op(cdG, cdVis);
    if (cdVis > 0) {
      tr(cdG, 775, 385);
      const inDest = t >= at('dest') - 0.05;
      op(conBox, inDest ? 0.42 : 1);
      op(desBox, inDest ? 1 : P(t, mid('const', 0.2), 0.4, linear) * 0.35);
      cSw.set(P(t, mid('const', 0.25), 0.6, easeOut));
      cBw.set(P(t, mid('const', 0.48), 0.5, easeOut));
      dSw.set(P(t, mid('dest', 0.25), 0.5, easeOut));
      dBw.set(P(t, mid('dest', 0.42), 0.6, easeOut));
    }
  };
});
