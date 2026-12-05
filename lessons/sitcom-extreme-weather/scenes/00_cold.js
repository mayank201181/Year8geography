/* Scene 0: Cold open (no card). Room G3 — Monsoon tries to spin up a "Category 5 Singapore Typhoon" over Changi,
   Atlas exposes Singapore's ~1° N Equator gap vs Philippines (~20/yr), Compass shakes over Singapore's real extremes,
   Monsoon brags about Arjun's 41 °C sunny-wall thermometer vs Maya's official Changi 32 °C, Mr Lim launches Ep 8,
   Title card with full 5-character cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = geoDirector(S);
  const pill = (text, o) => { o = o || {}; return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(10,28,44,0.94)', stroke: o.stroke || GEO.gold, sw: 3, color: o.color || '#FFFFFF' }); };

  d.add('room', geoMapRoom(d.bg));
  d.add('title', geoTitle(d.bg, 'Episode 8: Extreme Weather & Forecasting'), (t, g) => g.set(clamp((t - at('title')) / 1.8)));

  d.who('maya'); d.who('mr_lim'); d.who('compass'); d.who('atlas'); d.who('monsoon');

  /* props */
  const loc = pill('Room G3 · East Coast International School · Singapore', { stroke: GEO.sky });

  // Monsoon's fake Cat 5 Changi typhoon alert card
  const alertG = G(d.fg);
  E('rect', { x: -310, y: -175, width: 620, height: 350, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.coral, 'stroke-width': 4 }, alertG);
  const aTab = chip(alertG, 'MONSOON BREAKING ALERT', { size: 22, fill: '#DC2626', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(aTab, -125, -175, 1, -2);
  const swirlG = G(alertG); tr(swirlG, -175, 10);
  E('circle', { r: 72, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, swirlG);
  E('path', { d: 'M-44,-12 C-44,-52 24,-62 46,-28 M44,12 C44,52 -24,62 -46,28', fill: 'none', stroke: '#FCA5A5', 'stroke-width': 8, 'stroke-linecap': 'round' }, swirlG);
  E('circle', { r: 16, fill: '#0A2233', stroke: '#FFE45C', 'stroke-width': 3 }, swirlG);
  T(alertG, 90, -56, 'CAT 5 TYPHOON', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alertG, 90, -14, 'OVER CHANGI?!', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(alertG, 90, 44, 'Warm tropical sea ✓\nRight on the Equator… wait?!', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 30 });
  const nopeStamp = geoStamp(alertG, 'NO SPIN!', '#EF4444'); tr(nopeStamp, 90, 118, 0.72);

  // Philippines vs Singapore Equator comparison ('nospin')
  const gapCard = geoCompare(d.fg,
    { title: 'PHILIPPINES (~15° N)', body: 'About **20 tropical storms** enter waters each year\nWarm sea + strong **Coriolis spin**', col: GEO.coral },
    { title: 'SINGAPORE (~1° N)', body: '**2,400 km** away, same warm sea!\nInside **5°** of Equator → **spin ≈ 0**', col: GEO.sky },
    { w: 690 }
  );

  // Singapore real extremes ('squall')
  const sgExtCard = geoCard(d.fg, '**SINGAPORE’S REAL EXTREMES:**\n• Heavy **monsoon** downpours\n• Pre-dawn **Sumatra squalls** (40–80 km/h)\n• Afternoon thunderstorms & **flash floods**', { w: 630, size: 27, tab: 'NO TYPHOONS HERE!', tabCol: '#0284C7', stroke: GEO.gold, boldFill: '#FFE45C' });

  // Arjun's 41 °C wall vs Changi 32 °C ('wall' and 'changi')
  const thermG = G(d.fg);
  E('rect', { x: -325, y: -190, width: 650, height: 380, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: GEO.amber, 'stroke-width': 4 }, thermG);
  T(thermG, 0, -142, '2:00 PM TEMPERATURE SHOWDOWN', { size: 25, weight: 800, anchor: 'middle', fill: GEO.gold });
  // Left: Arjun's sunny wall
  const leftT = G(thermG); tr(leftT, -155, 15);
  E('rect', { x: -135, y: -120, width: 270, height: 248, rx: 16, fill: 'rgba(127,29,29,0.45)', stroke: '#EF4444', 'stroke-width': 3 }, leftT);
  T(leftT, 0, -84, 'ARJUN’S SUNNY WALL', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const tArj = thermometer(leftT, 118, '#EF4444'); tr(tArj, -76, 62); tArj.set(0.92);
  T(leftT, 32, -8, '41 °C', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(leftT, 32, 38, 'Direct sun +\nhot bricks ✗', { size: 20, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB, lh: 26 });
  // Right: Official Changi (revealed on 'changi')
  const rightT = G(thermG); tr(rightT, 155, 15);
  E('rect', { x: -135, y: -120, width: 270, height: 248, rx: 16, fill: 'rgba(15,51,43,0.72)', stroke: GEO.emerald, 'stroke-width': 3 }, rightT);
  T(rightT, 0, -84, 'OFFICIAL CHANGI', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  const tChg = thermometer(rightT, 118, '#38BDF8'); tr(tChg, -76, 62); tChg.set(0.58);
  T(rightT, 32, -8, '32 °C', { size: 48, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rightT, 32, 38, 'True air temp\nin shade ✓', { size: 20, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB, lh: 26 });

  const planCard = geoCard(d.fg, '**Extreme Weather & Forecasting:**\n**1.** Extremes & Singapore   **2.** How tropical storms form\n**3.** Scale & Typhoon Haiyan   **4.** Weather instruments\n**5.** Synoptic charts, forecasts & the 3 Ps', { w: 675, size: 26, tab: 'TODAY IN G3', tabCol: '#0284C7', stroke: GEO.teal, boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 600, 350] })
    .shot(at('typhoon') - 0.05, { set: 'room', cast: { monsoon: { x: 220, y: 465, s: 0.96, mood: 'happy', rain: 1 } } })
    .shot(at('nospin') - 0.05, { set: 'room', cast: { atlas: { x: 220, y: 475, s: 0.96, mood: 'annoyed' } } })
    .shot(at('squall') - 0.05, { set: 'room', cast: { compass: { x: 225, y: 480, s: 0.98, mood: 'shock', spin: true, sweat: 1 } } })
    .shot(at('wall') - 0.05, { conf: 'monsoon', cast: { monsoon: { x: 255, y: 445, s: 1.04, mood: 'smug', rain: 0.3 } } })
    .shot(at('changi') - 0.05, { conf: 'maya', cast: { maya: { x: 255, y: 455, s: 1.08, mood: 'happy', hand: 0.8 } } })
    .shot(at('lim') - 0.05, { set: 'room', cast: { mr_lim: { x: 215, y: 495, s: 0.96, mood: 'happy', clip: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      mr_lim: { x: 400, y: 635, s: 0.44, mood: 'happy', clip: 1 },
      compass: { x: 600, y: 635, s: 0.44, mood: 'smug' },
      atlas: { x: 800, y: 635, s: 0.44, mood: 'happy' },
      monsoon: { x: 1000, y: 635, s: 0.42, mood: 'happy', rain: 0.7 },
    } });

  d.lower('monsoon', at('typhoon') + 0.1, 2.8);
  d.lower('atlas', at('nospin') + 0.1, 2.8);
  d.lower('compass', at('squall') + 0.1, 2.8);
  d.lower('maya', at('changi') + 0.1, 2.8);
  d.lower('mr_lim', at('lim') + 0.1, 3.0);
  d.shake(at('squall') + 0.05, 9);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 600, 560);
  d.pop(alertG, at('typhoon') + 0.06, end('typhoon') + 0.2, 775, 355);
  d.pop(gapCard, at('nospin') + 0.06, end('nospin') + 0.2, 775, 355);
  d.pop(sgExtCard, at('squall') + 0.06, end('squall') + 0.2, 775, 345);
  d.pop(thermG, at('wall') + 0.06, end('changi') + 0.2, 780, 360);
  d.pop(planCard, at('lim') + 0.06, end('lim') + 0.2, 775, 350);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    tr(swirlG, -175, 10, 1, (-t * 140) % 360);
    nopeStamp.set(P(t, mid('typhoon', 0.65), 0.35, linear));
    op(rightT, P(t, at('changi') + 0.08, 0.35, pop));
  };
});
