/* Geography kit: recurring cast, sets and visual props of FIELD TRIP PANIC, the Claude-inspired
   Sitcom for Year 8 Geography. Bundled after lib.js, kit.js and sitcom.js when META has "kit": ["sitcom", "geo"].
   Every top-level name here starts with `geo` or `GEO`. */

const GEO = {
  ink: '#1E293B', navy: '#0D2235',
  teal: '#14B8A6', emerald: '#22C55E', sky: '#38BDF8', blue: '#3B82F6',
  gold: '#F5B731', amber: '#FFB547', coral: '#EF4444', rose: '#F06A8A', violet: '#A78BFA',
};

const GEO_CAST = {
  maya:    { name: 'MAYA TAN, 12', role: 'Year 8 · East Coast International School.' },
  mr_lim:  { name: 'MR LIM', role: 'Head of Year 8 Geography · Clipboard never leaves his hand.' },
  compass: { name: 'COMPASS', role: 'Brass compass rose · Always points North · Hates missing keys.' },
  atlas:   { name: 'ATLAS', role: 'Vintage school globe · Knows every coast, city & climate.' },
  monsoon: { name: 'MONSOON', role: 'Excitable weather cloud · Over-acts waves, wind & rainfall.' },
};

const GEO_TINT = {
  maya: ['#0F2B3C', '#1C516E'], mr_lim: ['#153328', '#245B46'],
  compass: ['#33240F', '#61441A'], atlas: ['#102A3A', '#1B4E6B'],
  monsoon: ['#1E223B', '#353C6E'], narr: ['#102033', '#1E3C5E'],
};

function geoConf(parent, who) { const c = GEO_TINT[who] || GEO_TINT.narr; return scConfessional(parent, c[0], c[1]); }
function geoLower(parent, kind) { const c = GEO_CAST[kind]; return scLowerThird(parent, c.name, c.role); }

function geoPop(el, t, t0, x, y, s, r) {
  const p = P(t, t0, 0.45, pop);
  op(el, clamp(p * 2.5)); tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return p;
}
function geoOut(el, t, t0, t1, x, y, s, r) {
  const p = P(t, t0, 0.45, pop), v = clamp(p * 2.5) * (1 - P(t, t1, 0.25, linear));
  op(el, v); if (v > 0) tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return v;
}
function geoView(el, k, fx, fy, sx, sy) {
  el.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${k.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);
}
function geoOutline(t, col, w) {
  t.setAttribute('stroke', col); t.setAttribute('stroke-width', w); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round');
  return t;
}
function geoShake(t, t0, amp) {
  const k = t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.5) * (amp || 10);
  return [Math.sin(t * 90) * k, Math.cos(t * 77) * k * 0.7];
}

function geoWrap(text, size, maxW, font, weight) {
  const out = [];
  String(text).split('\n').forEach(para => {
    const words = [];
    para.split(/(\*\*[^*]+\*\*)/).forEach(seg => {
      if (!seg) return;
      const bold = seg.startsWith('**');
      (bold ? seg.slice(2, -2) : seg).split(/\s+/).forEach((w, i) => {
        if (w) words.push({ w, bold, glue: !bold && i === 0 && !/^\s/.test(seg) && words.length > 0 });
      });
    });
    const str = ws => {
      let s = '', inB = false;
      ws.forEach((x, i) => {
        const sp = i === 0 || x.glue ? '' : ' ';
        if (x.bold && !inB) { s += sp + '**'; inB = true; s += x.w; }
        else if (!x.bold && inB) { s += '**' + sp + x.w; inB = false; }
        else s += sp + x.w;
      });
      return inB ? s + '**' : s;
    };
    let cur = [];
    words.forEach(x => {
      const tryL = cur.concat([x]);
      if (cur.length && textWidth(str(tryL), size, font || FD, weight || 700) > maxW && !x.glue) { out.push(str(cur)); cur = [x]; }
      else cur = tryL;
    });
    if (cur.length) out.push(str(cur));
  });
  return out;
}

/* ---------- recurring cast ---------- */
function geoCast(parent, kind, o) {
  o = o || {};
  const S = { s: o.s, mood: o.mood };
  let c;
  if (kind === 'maya') {
    let hand = null;
    c = scMake(parent, Object.assign(S, { seed: 11, bob: 2,
      draw: g => {
        const skin = '#EAC09A', hair = '#1E1614';
        E('path', { d: 'M-78,-30 Q-84,48 -62,72 L62,72 Q84,48 78,-30 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        hand = G(g);
        E('path', { d: 'M64,96 Q98,40 104,-54', fill: 'none', stroke: '#0F766E', 'stroke-width': 28, 'stroke-linecap': 'round' }, hand);
        E('rect', { x: 88, y: -82, width: 32, height: 32, rx: 12, fill: skin, stroke: SC_INK, 'stroke-width': 3 }, hand);
        // teal field polo + khaki strap
        E('path', { d: 'M-100,140 Q-96,62 -40,52 L40,52 Q96,62 100,140 Z', fill: '#0F766E', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-36,52 L0,86 L36,52 L22,48 L0,68 L-22,48 Z', fill: '#FEF3C7', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('line', { x1: -56, y1: 56, x2: 42, y2: 140, stroke: '#D97706', 'stroke-width': 11 }, g);
        E('rect', { x: -18, y: 28, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -30, rx: 72, ry: 78, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-78,-112 0,-114 Q78,-112 74,-34 Q54,-76 0,-74 Q-54,-76 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        // yellow hair clip
        E('rect', { x: 34, y: -76, width: 28, height: 10, rx: 5, fill: '#FACC15', stroke: SC_INK, 'stroke-width': 2.5, transform: 'rotate(18 48 -71)' }, g);
      },
      face: { x: 0, y: -22, eye: 14, gap: 50, mouthW: 34, mouthY: 32, lidCol: '#DDA980' },
      sweat: [[-70, -70], [72, -62]],
      upd: (t, g, st) => {
        const h = st.hand || 0;
        op(hand, h > 0.02 ? 1 : 0);
        if (h > 0.02) hand.setAttribute('transform', `translate(0 ${((1 - h) * 120).toFixed(1)})`);
      },
    }));
  } else if (kind === 'mr_lim') {
    let board = null;
    c = scMake(parent, Object.assign(S, { seed: 19, bob: 1.5, mood: o.mood || 'neutral',
      draw: g => {
        const skin = '#E8BE98', hair = '#262426';
        // olive shirt + lanyard
        E('path', { d: 'M-104,140 Q-100,58 -42,48 L42,48 Q100,58 104,140 Z', fill: '#3F6212', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-26,48 L0,118 L26,48 Z', fill: '#F8FAFC', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('path', { d: 'M-30,50 L0,118 L30,50', fill: 'none', stroke: '#0284C7', 'stroke-width': 5 }, g);
        E('rect', { x: -12, y: 112, width: 24, height: 22, rx: 4, fill: '#FFFFFF', stroke: SC_INK, 'stroke-width': 2.5 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -32, rx: 72, ry: 82, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-38 Q-72,-112 0,-116 Q72,-112 74,-38 Q50,-80 0,-80 Q-50,-80 -74,-38 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        // clipboard prop
        board = G(g);
        E('rect', { x: -34, y: -46, width: 68, height: 92, rx: 8, fill: '#92400E', stroke: SC_INK, 'stroke-width': 3.5 }, board);
        E('rect', { x: -26, y: -34, width: 52, height: 70, rx: 4, fill: '#FFFFFF' }, board);
        E('rect', { x: -14, y: -52, width: 28, height: 14, rx: 4, fill: '#CBD5E1', stroke: SC_INK, 'stroke-width': 2.5 }, board);
        for (let y = -18; y <= 18; y += 14) E('line', { x1: -18, y1: y, x2: 18, y2: y, stroke: '#94A3B8', 'stroke-width': 3 }, board);
        op(board, 0);
      },
      face: { x: 0, y: -24, eye: 13.5, gap: 50, mouthW: 34, mouthY: 36, lidCol: '#D6A87E' },
      sweat: [[-68, -76], [70, -70]],
      upd: (t, g, st) => {
        const b = st.clip || 0; op(board, b);
        if (b > 0) tr(board, 108, 66 - 16 * b, 0.9, -8 + Math.sin(t * 3) * 3);
      },
    }));
    const gl = G(c.firstChild); tr(gl, 0, -24);
    [-25, 25].forEach(x => E('rect', { x: x - 21, y: -14, width: 42, height: 28, rx: 7, fill: 'rgba(255,255,255,0.12)', stroke: '#1E293B', 'stroke-width': 4 }, gl));
    E('line', { x1: -4, y1: -2, x2: 4, y2: -2, stroke: '#1E293B', 'stroke-width': 4 }, gl);
  } else if (kind === 'compass') {
    let needle = null;
    c = scMake(parent, Object.assign(S, { seed: 23, bob: 6, mood: o.mood || 'smug',
      draw: g => {
        // top brass ring
        E('circle', { cx: 0, cy: -116, r: 22, fill: 'none', stroke: '#D97706', 'stroke-width': 9 }, g);
        // compass rim + dial
        E('circle', { cx: 0, cy: 0, r: 100, fill: ball('#F59E0B', '#92400E'), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('circle', { cx: 0, cy: 0, r: 82, fill: '#FEFCE8', stroke: '#78350F', 'stroke-width': 3.5 }, g);
        T(g, 0, -56, 'N', { size: 22, weight: 800, anchor: 'middle', fill: '#DC2626' });
        T(g, 0, 74, 'S', { size: 18, weight: 800, anchor: 'middle', fill: '#475569' });
        T(g, 66, 7, 'E', { size: 18, weight: 800, anchor: 'middle', fill: '#475569' });
        T(g, -66, 7, 'W', { size: 18, weight: 800, anchor: 'middle', fill: '#475569' });
        // spinning pointer badge on rim
        needle = G(g); tr(needle, 74, -72);
        E('polygon', { points: '0,-24 9,0 0,24 -9,0', fill: '#EF4444', stroke: SC_INK, 'stroke-width': 2.5 }, needle);
      },
      face: { x: 0, y: -4, eye: 15, gap: 50, mouthW: 32, mouthY: 38, lidCol: '#E5DFC4' },
      sweat: [[-88, -62], [88, -62]],
      upd: (t, g, st) => {
        const ang = (st.spin ? (t * 220) % 360 : Math.sin(t * 2.5) * 14);
        tr(needle, 76, -72, 1, ang);
      },
    }));
  } else if (kind === 'atlas') {
    c = scMake(parent, Object.assign(S, { seed: 37, bob: 4, mood: o.mood || 'happy',
      draw: g => {
        // wooden globe stand
        E('path', { d: 'M-56,126 L56,126 L36,104 L-36,104 Z', fill: '#78350F', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('rect', { x: -12, y: 82, width: 24, height: 26, fill: '#92400E', stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('path', { d: 'M-18,-108 A112,112 0 0,1 -18,108', fill: 'none', stroke: '#D97706', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
        // ocean sphere + continents
        E('circle', { cx: 0, cy: 0, r: 94, fill: ball('#38BDF8', '#0369A1'), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('path', { d: 'M-64,-52 Q-28,-74 8,-52 Q24,-34 -10,-16 Q-46,-10 -66,-34 Z', fill: '#22C55E', opacity: 0.75 }, g);
        E('path', { d: 'M22,-18 Q62,-28 74,10 Q56,48 24,36 Q10,12 22,-18 Z', fill: '#22C55E', opacity: 0.75 }, g);
        E('path', { d: 'M-52,32 Q-20,26 -14,56 Q-36,74 -62,56 Z', fill: '#22C55E', opacity: 0.75 }, g);
        // subtle latitude / longitude arcs
        E('ellipse', { cx: 0, cy: 0, rx: 94, ry: 28, fill: 'none', stroke: '#E0F2FE', 'stroke-width': 2, opacity: 0.35 }, g);
        E('ellipse', { cx: 0, cy: 0, rx: 38, ry: 94, fill: 'none', stroke: '#E0F2FE', 'stroke-width': 2, opacity: 0.35 }, g);
      },
      face: { x: 0, y: -8, eye: 15, gap: 54, mouthW: 34, mouthY: 38, lidCol: '#0284C7' },
      sweat: [[-84, -56], [84, -56]],
    }));
  } else if (kind === 'monsoon') {
    let drops = [];
    c = scMake(parent, Object.assign(S, { seed: 43, bob: 8, mood: o.mood || 'happy',
      draw: g => {
        for (let k = -2; k <= 2; k++) {
          drops.push(E('path', { d: `M${k * 28},74 L${k * 28 - 4},94`, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, g));
        }
        // fluffy storm-cloud silhouette
        E('path', { d: 'M-96,46 Q-126,44 -122,8 Q-118,-28 -82,-32 Q-72,-84 -16,-88 Q42,-92 66,-44 Q112,-40 116,4 Q120,46 84,48 Z', fill: ball('#E2E8F0', '#94A3B8'), stroke: SC_INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
        // lightning badge on top
        E('polygon', { points: '56,-98 40,-66 56,-66 44,-40 76,-76 58,-76', fill: '#FACC15', stroke: SC_INK, 'stroke-width': 3 }, g);
      },
      face: { x: -4, y: -12, eye: 16, gap: 56, mouthW: 36, mouthY: 36, lidCol: '#94A3B8' },
      sweat: [[-92, -38], [92, -32]],
      upd: (t, g, st) => {
        const rain = st.rain === undefined ? 0.6 : st.rain;
        drops.forEach((d, i) => {
          op(d, rain);
          const dy = ((t * 90 + i * 19) % 28);
          d.setAttribute('transform', `translate(0 ${dy.toFixed(1)})`);
        });
      },
    }));
  } else throw new Error('geoCast: unknown kind ' + kind);
  return c;
}

/* ---------- title card ---------- */
function geoTitle(parent, epLine) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#0A2233', '#071520', true) }, g);
  let gr = '';
  for (let x = 0; x <= 1200; x += 80) gr += `M${x},0 L${x},750 `;
  for (let y = 0; y <= 750; y += 80) gr += `M0,${y} L1200,${y} `;
  E('path', { d: gr, stroke: '#38BDF8', 'stroke-width': 1.2, opacity: 0.14 }, g);
  const logo = G(g); tr(logo, 600, 290);
  const kTag = chip(logo, 'CLAUDE-INSPIRED SITCOM · YEAR 8 GEOGRAPHY', { size: 24, fill: '#0F332B', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(kTag, 0, -112);
  const t1 = T(logo, 0, -10, 'FIELD TRIP PANIC', { size: 92, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });
  geoOutline(t1, '#0A2233', 14);
  const ep = T(logo, 0, 74, epLine || 'Episode 1', { size: 38, weight: 700, anchor: 'middle', fill: '#E0F2FE' });
  g.logo = logo; g.ep = ep;
  g.set = p => { const q = pop(clamp(p)); op(logo, clamp(p * 2.5)); tr(logo, 600, 280, Math.max(0.01, 0.72 + 0.28 * q)); };
  g.set(1);
  return g;
}

/* ---------- sets ---------- */
function geoMapRoom(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#EAF2EE', '#D4E4DC', true) }, g);
  E('rect', { x: 0, y: 590, width: 1200, height: 160, fill: '#A89B87' }, g);
  E('rect', { x: 0, y: 582, width: 1200, height: 10, fill: '#786D5B' }, g);
  // window showing Singapore coastline & palms
  const w_ = G(g); tr(w_, 1010, 115);
  E('rect', { x: 0, y: 0, width: 165, height: 300, fill: linGrad('#60C8FF', '#DDF3FF', true), stroke: '#FFFFFF', 'stroke-width': 10 }, w_);
  E('rect', { x: 0, y: 220, width: 165, height: 80, fill: '#0EA5E9', opacity: 0.75 }, w_);
  E('path', { d: 'M32,300 Q38,200 26,145', stroke: '#8B5A2B', 'stroke-width': 8, fill: 'none' }, w_);
  [[-42, -8], [-12, -32], [28, -24], [48, 4]].forEach(([dx, dy]) => E('path', { d: `M26,145 Q${26 + dx * 0.5},${135 + dy} ${26 + dx},${155 + dy * 0.2}`, stroke: '#15803D', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, w_));
  E('path', { d: 'M82,0 L82,300 M0,150 L165,150', stroke: '#FFFFFF', 'stroke-width': 7 }, w_);
  // large world map pinboard
  E('rect', { x: 340, y: 98, width: 640, height: 354, rx: 8, fill: '#8B5A2B', stroke: '#5C3A1B', 'stroke-width': 4 }, g);
  E('rect', { x: 354, y: 112, width: 612, height: 326, rx: 4, fill: '#CBEAFB' }, g);
  // stylised continents on map
  E('path', { d: 'M390,165 Q440,145 480,185 Q465,245 425,255 Q385,220 390,165 Z', fill: '#6EE7B7', stroke: '#059669', 'stroke-width': 2 }, g);
  E('path', { d: 'M455,275 Q495,275 510,340 Q475,395 450,360 Z', fill: '#6EE7B7', stroke: '#059669', 'stroke-width': 2 }, g);
  E('path', { d: 'M565,155 Q685,135 775,180 Q765,250 695,260 Q630,240 570,225 Z', fill: '#86EFAC', stroke: '#059669', 'stroke-width': 2 }, g);
  E('path', { d: 'M595,245 Q655,240 670,320 Q630,385 595,335 Z', fill: '#86EFAC', stroke: '#059669', 'stroke-width': 2 }, g);
  E('path', { d: 'M800,305 Q865,295 885,345 Q845,380 805,355 Z', fill: '#6EE7B7', stroke: '#059669', 'stroke-width': 2 }, g);
  // Singapore pin!
  E('circle', { cx: 748, cy: 278, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
  T(g, 945, 142, 'G3', { size: 26, weight: 800, anchor: 'end', fill: '#0369A1' });
  // left wall posters
  const post = (x, y, w, h, col, lines) => {
    const p = G(g); tr(p, x, y, 1, -2);
    E('rect', { x: 0, y: 0, width: w, height: h, rx: 6, fill: col, stroke: SC_INK, 'stroke-width': 3 }, p);
    lines.forEach((l, k) => T(p, w / 2, 38 + k * 30, l, { size: 23, weight: 800, anchor: 'middle', fill: SC_INK }));
  };
  post(60, 150, 200, 110, '#FDE047', ['CHECK THE', 'KEY FIRST!']);
  post(70, 295, 185, 136, '#A7F3D0', ['CAUSE →', 'EFFECT →', 'RESPONSE']);
  // teacher desk
  const desk = G(g); tr(desk, 180, 560);
  E('rect', { x: -145, y: -20, width: 290, height: 26, rx: 4, fill: '#9C6B3E', stroke: '#6B4423', 'stroke-width': 4 }, desk);
  E('rect', { x: -135, y: 6, width: 270, height: 110, fill: '#8B5A2B', stroke: '#6B4423', 'stroke-width': 4 }, desk);
  g.upd = () => {};
  return g;
}

function geoFieldBg(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#0C2434', '#06141F', true) }, g);
  let gr = '';
  for (let x = 0; x <= 1200; x += 60) gr += `M${x},0 L${x},750 `;
  for (let y = 0; y <= 750; y += 60) gr += `M0,${y} L1200,${y} `;
  E('path', { d: gr, stroke: '#38BDF8', 'stroke-width': 1.2, opacity: 0.12 }, g);
  E('rect', { x: 0, y: 615, width: 1200, height: 135, fill: '#081824' }, g);
  E('line', { x1: 0, y1: 615, x2: 1200, y2: 615, stroke: '#1E4A66', 'stroke-width': 3 }, g);
  g.upd = () => {};
  return g;
}

/* ---------- geography-on-screen props ---------- */
function geoCard(parent, text, o) {
  o = o || {};
  const w = o.w || 660, size = o.size || 30, padL = o.icon ? 86 : 38, padTop = o.tab ? 42 : 24;
  const lines = geoWrap(text, size, w - padL - 36, FD, 700);
  const h = Math.max(o.minH || 0, lines.length * size * 1.28 + padTop + 26);
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: o.fill || 'rgba(10,28,44,0.95)', stroke: o.stroke || GEO.teal, 'stroke-width': 4 }, g);
  lines.forEach((l, k) => T(g, -w / 2 + padL, -h / 2 + padTop + size * 0.92 + k * size * 1.28, l, { size, weight: 700, fill: o.color || '#FFFFFF', boldFill: o.boldFill || '#FFE45C' }));
  if (o.icon) tr(o.icon === 'tick' ? tick(g, 18) : cross(g, 15), -w / 2 + 46, 0);
  if (o.tab) { const tb = chip(g, o.tab, { size: 24, fill: o.tabCol || '#0F766E', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 }); tr(tb, -w / 2 + 26 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function geoStat(parent, big, sub, o) {
  o = o || {};
  const size = o.size || 52;
  const subW = sub ? textWidth(sub, 25, FB, 700) + 76 : 0;
  const w = Math.max(o.w || 380, textWidth(big, size, FD, 800) + 84, subW);
  const padTop = o.tab ? 14 : 0;
  const h = (sub ? size * 2.1 + 44 : size * 1.45 + 34) + padTop;
  const g = G(parent);
  E('rect', { x: -w / 2 + 6, y: -h / 2 + 8, width: w, height: h, rx: 20, fill: '#000000', opacity: 0.25 }, g);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 20, fill: o.fill || '#0E283D', stroke: o.stroke || GEO.gold, 'stroke-width': 4 }, g);
  const ty = sub ? -6 + padTop * 0.4 : size * 0.34 + padTop * 0.4;
  T(g, 0, ty, big, { size, weight: 800, anchor: 'middle', fill: o.color || '#FFE45C' });
  if (sub) T(g, 0, h / 2 - 22, sub, { size: 25, weight: 700, anchor: 'middle', fill: o.subCol || '#BAE6FD', font: FB });
  if (o.tab) { const tb = chip(g, o.tab, { size: 23, fill: o.tabCol || '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 }); tr(tb, -w / 2 + 24 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function geoCompare(parent, left, right, o) {
  o = o || {};
  const w = o.w || 720, half = w / 2 - 10;
  const g = G(parent);
  const drawCol = (cx, colData, stroke, defaultCol) => {
    const lines = geoWrap(colData.body, 25, half - 40, FB, 700);
    const h = Math.max(240, 72 + lines.length * 33 + 22);
    E('rect', { x: cx - half / 2, y: -h / 2, width: half, height: h, rx: 18, fill: 'rgba(10,28,44,0.95)', stroke, 'stroke-width': 3.5 }, g);
    T(g, cx, -h / 2 + 40, colData.title, { size: 26, weight: 800, anchor: 'middle', fill: stroke });
    lines.forEach((l, i) => T(g, cx - half / 2 + 22, -h / 2 + 78 + i * 33, l, { size: 24, weight: 700, fill: '#F1F5F9', boldFill: defaultCol, font: FB }));
    return h;
  };
  drawCol(-w / 4 - 4, left, left.col || GEO.sky, '#FFE45C');
  drawCol(w / 4 + 4, right, right.col || GEO.amber, '#56D69B');
  return g;
}

function geoSteps(parent, title, steps, o) {
  o = o || {};
  const w = o.w || 720, g = G(parent);
  const rowH = 74, h = 74 + steps.length * rowH + 18;
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(10,28,44,0.96)', stroke: o.stroke || GEO.emerald, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 44, title, { size: 26, weight: 800, anchor: 'middle', fill: o.stroke || '#56D69B' });
  const rows = steps.map((txt, i) => {
    const r = G(g), y = -h / 2 + 94 + i * rowH;
    tr(r, 0, y);
    E('rect', { x: -w / 2 + 24, y: -28, width: w - 48, height: 58, rx: 14, fill: 'rgba(20,52,74,0.85)', stroke: '#38BDF8', 'stroke-width': 2.5 }, r);
    E('circle', { cx: -w / 2 + 56, cy: 1, r: 18, fill: '#FFE45C' }, r);
    T(r, -w / 2 + 56, 8, String(i + 1), { size: 22, weight: 800, anchor: 'middle', fill: '#0A2233' });
    T(r, -w / 2 + 90, 8, txt, { size: 24, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });
  g.step = n => rows.forEach((r, i) => op(r, clamp(n - i)));
  g.step(steps.length);
  return g;
}

function geoStamp(parent, text, col) {
  col = col || '#EF4444';
  const g = G(parent), inner = G(g);
  const w = textWidth(text, 48, FD, 800) + 60;
  E('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 12, fill: 'rgba(10,20,35,0.72)', stroke: col, 'stroke-width': 7 }, inner);
  T(inner, 0, 16, text, { size: 48, weight: 800, anchor: 'middle', fill: col, ls: 2 });
  g.set = p => { p = clamp(p); op(g, p > 0 ? 1 : 0); const k = p < 0.6 ? lerp(2.0, 0.94, p / 0.6) : lerp(0.94, 1, (p - 0.6) / 0.4); tr(inner, 0, 0, k, -7); inner.style.opacity = clamp(p * 3).toFixed(3); };
  g.set(1);
  return g;
}

/* ---------- quick-fire quiz chapter ---------- */
function geoQuizScene(S, o) {
  o = o || {};
  const { at, end, mid } = S, root = S.root, lines = S.ch.lines;
  const strip = c => c.replace(/^\*\*[^*]+:\*\*\s*/, '');
  const has = id => lines.some(l => l.id === id);
  const Lbg = G(root), Lcast = G(root), Lfg = G(root);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#0C2438', '#06121E', true) }, Lbg);
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = i / 18 * TAU, a1 = a0 + TAU / 44; rays += `M0,0 L${(Math.cos(a0) * 1300).toFixed(0)},${(Math.sin(a0) * 1300).toFixed(0)} L${(Math.cos(a1) * 1300).toFixed(0)},${(Math.sin(a1) * 1300).toFixed(0)} Z `; }
  const rayP = E('path', { d: rays, fill: o.accent || GEO.teal, opacity: 0.1 }, Lbg);
  E('ellipse', { cx: 260, cy: 640, rx: 260, ry: 70, fill: glow('#FFE6A8'), opacity: 0.3 }, Lbg);
  E('rect', { x: 120, y: 600, width: 280, height: 40, rx: 10, fill: '#12314A', stroke: GEO.gold, 'stroke-width': 4 }, Lbg);
  const headG = G(Lfg), head = T(headG, 0, 0, o.title || 'QUICK-FIRE QUIZ', { size: 70, weight: 800, anchor: 'middle', fill: GEO.gold });
  geoOutline(head, '#0A2233', 12);
  const sub = T(Lfg, 720, 410, 'Say each answer out loud before it appears.', { size: 30, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const counter = T(Lfg, 1150, 70, '', { size: 30, weight: 800, anchor: 'end', fill: GEO.gold });
  const people = {};
  lines.forEach(l => { if (l.who && l.who !== 'narr' && !people[l.who]) { try { people[l.who] = geoCast(Lcast, l.who); } catch (e) {} } });
  const Q = [];
  for (let k = 1; k <= 9; k++) {
    if (!has('q' + k)) break;
    const ql = lines.find(l => l.id === 'q' + k), al = lines.find(l => l.id === 'a' + k);
    const qc = geoCard(Lfg, strip(ql.cap), { w: 690, size: 32, tab: 'QUESTION ' + k, tabCol: '#0284C7', stroke: GEO.sky });
    const ac = al ? geoCard(Lfg, strip(al.cap), { w: 690, size: 30, icon: 'tick', stroke: C.good, boldFill: C.good }) : null;
    const rg = ring(Lfg, 46, GEO.gold);
    Q.push({ k, qc, ac, rg });
  }
  const outroC = has('outro') ? geoCard(Lfg, strip(lines.find(l => l.id === 'outro').cap), { w: 700, size: 33, stroke: GEO.gold }) : null;
  return t => {
    tr(rayP, 600, 400, 1, (t * 4) % 360);
    const pIntro = P(t, at(lines[0].id), 0.5, pop);
    const qStart = Q.length ? at('q1') : 1e9;
    const small = t >= qStart - 0.05;
    op(headG, clamp(pIntro * 2)); tr(headG, small ? 760 : 720, small ? 140 : 325, small ? 0.6 : 0.9);
    op(sub, t < qStart ? P(t, mid(lines[0].id, 0.4), 0.4, linear) : 0);
    let who = '';
    for (const l of lines) if (t >= l.start - S.ch.start - 0.05) who = l.who || who;
    for (const k in people) {
      const on = k === who && k !== 'narr';
      op(people[k], on ? 1 : 0);
      if (on) { tr(people[k], 255, 465, 1.02); people[k].set({ t, talk: scTalk(S, t, k), mood: 'happy', look: 0.5 }); }
    }
    let shown = '';
    Q.forEach(({ k, qc, ac, rg }) => {
      const qid = 'q' + k, aid = 'a' + k;
      const nextQ = has('q' + (k + 1)) ? at('q' + (k + 1)) : (has('outro') ? at('outro') : S.D + 5);
      const vis = t >= at(qid) - 0.05 && t < nextQ - 0.05;
      op(qc, 0); if (ac) op(ac, 0); op(rg, 0);
      if (!vis) return;
      shown = `${k} / ${Q.length}`;
      geoPop(qc, t, at(qid), 760, 315);
      const think0 = end(qid), think1 = ac ? at(aid) : think0 + 4;
      if (t >= think0 && t < think1 + 0.3) { op(rg, 1 - P(t, think1, 0.3, linear)); tr(rg, 760, 560); rg.set(clamp((t - think0) / Math.max(0.1, think1 - think0))); }
      if (ac && t >= at(aid) - 0.02) geoPop(ac, t, at(aid), 760, 535);
    });
    setText(counter, shown);
    if (outroC) {
      const outroEnd = has('sting1') ? at('sting1') - 0.05 : S.D + 5;
      if (t >= at('outro') - 0.05 && t < outroEnd) geoPop(outroC, t, at('outro'), 750, 395); else op(outroC, 0);
    }
    if (o.extra) o.extra(t);
  };
}

/* ---------- director ---------- */
function geoDirector(S) {
  const root = S.root;
  const world = G(root), bg = G(world), castL = G(world), fg = G(root), hud = G(root);
  const sets = {}, people = {}, shots = [], cues = [], lowers = [], pops = [], shakes = [], confs = {};
  const d = { world, bg, cast: castL, fg, hud, people };
  d.add = (name, g, upd) => { sets[name] = { g, upd }; op(g, 0); return g; };
  d.who = (kind, o) => { const g = geoCast(castL, kind, o || {}); people[kind] = g; op(g, 0); return g; };
  d.shot = (t0, spec) => { shots.push({ t0, spec }); shots.sort((a, b) => a.t0 - b.t0); return d; };
  d.mood = (who, t0, mood) => { cues.push({ who, t0, k: 'mood', v: mood }); return d; };
  d.look = (who, t0, look) => { cues.push({ who, t0, k: 'look', v: look }); return d; };
  d.x = (who, t0, extras) => { cues.push({ who, t0, k: 'x', v: extras }); return d; };
  d.lower = (who, t0, dur) => {
    const g = Array.isArray(who) ? scLowerThird(hud, who[0], who[1]) : geoLower(hud, who);
    lowers.push({ g, t0, dur: dur || 3.2 }); g.set(0); return g;
  };
  d.pop = (el, t0, t1, x, y, s, r) => { pops.push({ el, t0, t1: t1 === undefined ? Infinity : t1, x, y, s, r }); op(el, 0); return el; };
  d.shake = (t0, amp) => { shakes.push({ t0, amp }); return d; };
  const conf = who => { if (!confs[who]) { confs[who] = geoConf(bg, who); bg.insertBefore(confs[who], bg.firstChild); } return confs[who]; };
  d.upd = t => {
    let i = 0; shots.forEach((s, k) => { if (t >= s.t0) i = k; });
    const sh = shots[i] || { t0: 0, spec: {} }, spec = sh.spec, t1 = shots[i + 1] ? shots[i + 1].t0 : S.D + 2;
    for (const n in sets) { const on = n === spec.set; op(sets[n].g, on ? 1 : 0); if (on) { if (sets[n].upd) sets[n].upd(t, sets[n].g); else if (sets[n].g.upd) sets[n].g.upd(t); } }
    if (spec.conf) conf(spec.conf);
    for (const w in confs) confs[w].set(w === spec.conf ? 1 : 0, t);
    let k = 1, fx = 600, fy = 375;
    if (spec.cam) { const p = clamp((t - sh.t0) / Math.max(0.1, t1 - sh.t0)); k = lerp(spec.cam[0], spec.cam[1], ease(p)); fx = spec.cam[2] || 600; fy = spec.cam[3] || 375; }
    let sx = 0, sy = 0;
    shakes.forEach(({ t0, amp }) => { const v = geoShake(t, t0, amp); sx += v[0]; sy += v[1]; });
    geoView(world, k, fx, fy, fx + sx, fy + sy);
    const placed = spec.cast || (spec.conf ? { [spec.conf]: [320, 415, 1.35] } : {});
    const speaker = scWho(S, t), pos = {};
    for (const w in placed) { const v = placed[w]; pos[w] = Array.isArray(v) ? v[0] : v.x; }
    for (const w in people) {
      const g = people[w], v = placed[w];
      if (!v) { op(g, 0); continue; }
      op(g, 1);
      const o = Array.isArray(v) ? { x: v[0], y: v[1], s: v[2] } : v;
      tr(g, o.x, o.y, o.s || 1);
      const st = Object.assign({}, o, { t, talk: scTalk(S, t, w) });
      delete st.x; delete st.y; delete st.s;
      let look = null, mood = o.mood;
      cues.forEach(c => { if (c.who === w && t >= c.t0) { if (c.k === 'mood') mood = c.v === null ? o.mood : c.v; else if (c.k === 'look') look = c.v; else Object.assign(st, c.v); } });
      if (mood) st.mood = mood; else delete st.mood;
      if (look !== null) st.look = look;
      else if (o.look === undefined) st.look = speaker && speaker !== w && pos[speaker] !== undefined ? clamp((pos[speaker] - o.x) / 260, -1, 1) * 0.9 : 0;
      g.set(st);
    }
    lowers.forEach(({ g, t0, dur }) => g.set(win(t, t0, t0 + dur, 0.3)));
    pops.forEach(({ el, t0, t1, x, y, s, r }) => { if (t < t0 - 0.02 || t > t1 + 0.3) op(el, 0); else geoOut(el, t, t0, t1, x, y, s, r); });
    return { i, spec, t0: sh.t0, t1 };
  };
  return d;
}
