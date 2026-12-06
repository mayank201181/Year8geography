/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Grid reference", "Numbers locating a map square or pinpointing a feature within 100 metres."], ["Map essentials", "Grid reference, North arrow, and key needed to find map features clearly."], ["Geographer's Toolkit", "Grids, coordinates, scale, graphs, and exam data used across every geography unit."]],
      qs: [
        { q: "How accurately can Maya's numerical grid reference (463217) pinpoint Wei Ling's church on the map?", o: ["To within 10 metres", "To within 100 metres", "To within 1 kilometre", "To within 10 kilometres"], a: 1, e: "Maya explains that using only numbers (463217) pinpoints the exact church to within 100 metres." },
        { q: "A fieldwork map shows three identical school symbols. Which piece of information would pinpoint the single exact school to within 100 metres?", o: ["Only the map's key", "Only the map's North arrow", "A numerical grid reference like 463217", "A text message saying 'meet at the school'"], a: 2, e: "Just as Maya pinpoints Wei Ling's church with 463217, a precise numerical grid reference identifies one exact building to within 100 metres." }
      ]
    },
    gridref: {
      title: "Grid references & compass",
      words: [["Eastings", "Vertical grid lines numbered along the bottom, increasing east; always given first."], ["Northings", "Horizontal grid lines numbered up the side, increasing north; always given second."], ["4-figure grid reference", "Names a 1 km OS square by its bottom-left corner; used for areas."], ["6-figure grid reference", "Adds tenths across and up to pinpoint a feature within 100 metres."], ["8-point compass", "Directions N, NE, E, SE, S, SW, W, NW clockwise from North."], ["SVY21 (OneMap)", "Singapore's national grid on OneMap, using eastings and northings measured in metres."]],
      qs: [
        { q: "On an Ordnance Survey map, which corner names a 4-figure grid square and which lines are given first?", o: ["Bottom-left corner; eastings first", "Bottom-left corner; northings first", "Top-right corner; eastings first", "Top-left corner; northings first"], a: 0, e: "Always give eastings first ('along the corridor, then up the stairs') and name a 4-figure square by its bottom-left corner." },
        { q: "A signpost lies in OS grid square 4722, 8 tenths across from easting 47 and 3 tenths up from northing 22. What is its 6-figure grid reference?", o: ["223478", "473228", "472283", "478223"], a: 3, e: "Give easting plus tenths across first (478), then northing plus tenths up (223), giving 478223." }
      ]
    },
    latlon: {
      title: "Latitude & longitude",
      words: [["Latitude (parallels)", "East–west lines measuring degrees north or south of the Equator (0°–90°N/S)."], ["Longitude (meridians)", "Pole-to-pole lines measuring degrees east or west of the Prime Meridian (0°–180°E/W)."], ["Prime Meridian", "0° longitude line through Greenwich, agreed in 1884, dividing Eastern and Western Hemispheres."], ["Tropics of Cancer & Capricorn", "About 23.5°N and 23.5°S: furthest north and south the midday Sun hits overhead."], ["Arctic & Antarctic Circles", "Lines at 66.5°N and 66.5°S (90° − 23.5°) where 24-hour polar daylight begins."], ["1° of latitude ≈ 111 km", "Constant everywhere for parallel latitudes; 1° of longitude shrinks to zero at the poles."]],
      qs: [
        { q: "Which statement accurately describes lines of latitude and longitude?", o: ["Latitude lines run north–south (0°–180°); longitude lines run east–west (0°–90°)", "Latitude lines run east–west (0°–90°N/S); longitude lines run pole to pole (0°–180°E/W)", "Both latitude and longitude run from 0° to 180° around the Equator", "Latitude is measured from the Prime Meridian; longitude is measured from the Equator"], a: 1, e: "Remember 'LATitude lies FLAT': parallels run east–west (0°–90°N/S of the Equator), while longitude meridians run pole to pole (0°–180°E/W)." },
        { q: "A town lies at 20°N, 60°E. Using 1° of latitude ≈ 111 km, how far north of the Equator is it?", o: ["2,220 km", "6,660 km", "222 km", "8,880 km"], a: 0, e: "Latitude is written first (20°N), so the distance north of the Equator (0°) is 20 × 111 = 2,220 km." }
      ]
    },
    scale: {
      title: "Scale & distance",
      words: [["1:50 000 scale", "OS Landranger scale: 1 cm represents 0.5 km, or 2 cm = 1 km."], ["1:25 000 scale", "OS Explorer scale: 1 cm represents 0.25 km, or 4 cm = 1 km."], ["Larger scale", "More detail over less ground; 1:25 000 is larger scale than 1:50 000."], ["Line scale", "A map bar marked in kilometres that stays accurate even if photocopied or resized."], ["Straight-line distance", "Direct point-to-point distance measured with a ruler and converted using the map scale."], ["Paper-edge method", "Marking and pivoting paper along bends to measure winding roads, paths, or rivers."]],
      qs: [
        { q: "Why is a 1:25 000 OS Explorer map described as a larger scale than a 1:50 000 OS Landranger map?", o: ["It covers a wider area of the country on a single sheet", "Each 1 cm on the map represents 25 kilometres on the ground", "It shows features bigger with more detail over less ground", "A line scale bar only works on 1:25 000 maps"], a: 2, e: "1:25 000 is the larger scale because features appear bigger with more detail, while each map sheet covers less ground." },
        { q: "Using the paper-edge method on a 1:25 000 map, a winding footpath measures three stretches of 3.0 cm, 2.0 cm, and 3.0 cm. How long is the footpath on the ground?", o: ["4.0 km", "200 km", "0.75 km", "2.0 km"], a: 3, e: "Total map length is 3.0 + 2.0 + 3.0 = 8.0 cm; at 1:25 000 (1 cm = 0.25 km), 8.0 × 0.25 = 2.0 km." }
      ]
    },
    graphs: {
      title: "Reading graphs & charts",
      words: [["Climate graph", "Combines bars for monthly rainfall (mm) with a line for temperature (°C)."], ["Choropleth map", "Shades areas by value (darker usually higher); hides local differences inside each area."], ["Proportional symbol map", "Sizes symbols like circles by value, e.g. daily MRT passengers; read key first."], ["Percentage change", "(new − old) ÷ old × 100; always divide by the original value."], ["Rate of change", "Change divided by time taken, such as people added per year."], ["Cut-off y-axis", "A y-axis starting above zero, exaggerating change so rises look much steeper."]],
      qs: [
        { q: "How is data shown on a standard climate graph?", o: ["Bars for monthly rainfall (mm) and a line for temperature (°C)", "A line for monthly rainfall (mm) and bars for temperature (°C)", "Shaded map areas for rainfall and proportional circles for temperature", "A scatter plot comparing rainfall and temperature with no axes"], a: 0, e: "A climate graph combines bars for monthly rainfall (mm) with a line for temperature (°C), using one y-axis on each side." },
        { q: "World population rose from 5 billion in 1987 to 8 billion in 2022. What was the percentage increase?", o: ["37.5%", "60%", "30%", "160%"], a: 1, e: "Percentage change is (new − old) ÷ old × 100 = (8 − 5) ÷ 5 × 100 = 60% (dividing by the new value 8 wrongly gives 37.5%)." }
      ]
    },
    patterns: {
      title: "Describing patterns & data",
      words: [["TEA", "Graph description checklist: Trend (overall pattern), Evidence (figures with units), and Anomaly (exception)."], ["Distribution", "How features spread on a map: clustered, linear, dispersed, dense, or sparse."], ["CLOCC", "Map distribution checklist: Continents, Lines of latitude, Oceans, Countries, and Compass directions."], ["Primary data", "Data collected yourself (counts, surveys, field sketches); trusted method but smaller sample."], ["Secondary data", "Data collected by others (Singapore Census 2020, UN data, OneMap); wider but possibly outdated."], ["Command words", "Exam verbs: Describe gives patterns and figures without reasons; Explain or Suggest gives reasons."]],
      qs: [
        { q: "What does the acronym CLOCC stand for when describing a distribution on a map?", o: ["Cities, Lakes, Oceans, Climates, Compass", "Continents, Landforms, Oceans, Countries, Coasts", "Continents, Lines of latitude, Oceans, Countries, Compass", "Countries, Lines of longitude, Oceans, Climates, Contours"], a: 2, e: "CLOCC stands for Continents, Lines of latitude, Oceans, Countries, and Compass directions." },
        { q: "An exam question asks you to 'Describe' the Year 8 pedestrian counts from an MRT station (120, 95, 70, 88, 40, 25 at Sites 1–6). Which answer would score full marks?", o: ["Numbers go down because people walk less far from MRT stations.", "Site 4 has 88 pedestrians because there is probably a bus stop or hawker centre nearby.", "Pedestrians fall because fewer shops exist at Site 6 than at Site 1.", "Numbers generally fall from 120 (Site 1) to 25 (Site 6), with Site 4 as an anomaly at 88."], a: 3, e: "'Describe' requires TEA (Trend, Evidence with figures, and Anomaly) with no reasons; options giving 'because' explain instead of describe." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
