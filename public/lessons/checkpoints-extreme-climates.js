/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Climate controls", "Latitude, altitude, rising and sinking air, and distance from the sea shape climate."], ["Antarctica", "A desert spanning 14 million km² with zero permanent residents."], ["Mount Kilimanjaro", "Sits 340 km from the Equator yet wears ice at 5,900 m."], ["Climate graph scale", "Always check the rainfall axis scale before comparing two climate graphs."]],
      qs: [
        { q: "Which four controls shape every climate?", o: ["Latitude, population size, land area, and soil type", "Latitude, altitude, rising and sinking air, and distance from the sea", "Altitude, river length, country borders, and tourist numbers", "Distance from the sea, rock type, continent size, and language"], a: 1, e: "Every climate is shaped by four big controls: latitude, altitude, rising and sinking air, and distance from the sea." },
        { q: "A student sees two climate graphs whose rainfall columns look the same height: Graph X has a top rainfall scale of 350 mm, while Graph Y has a top scale of 10 mm. What should the student conclude?", o: ["Graph X and Graph Y receive the exact same rainfall because the columns match in height", "Graph Y receives more rainfall because a smaller scale means heavier rain", "Graph X receives far more rainfall because its rainfall scale is much larger", "Neither graph shows rainfall because desert graphs only measure temperature"], a: 2, e: "Always check the rainfall scale first: the same height on a 350 mm scale represents far more rain than on a 10 mm scale." }
      ]
    },
    extremes: {
      title: "What makes an environment extreme?",
      words: [["Extreme environment", "Place where heat, cold, dryness, altitude, wind, or darkness sits at life's limits."], ["Adaptations", "Special traits helping plants, animals, or people survive extreme conditions."], ["Desert", "Area with under 250 mm of precipitation a year, whether hot or cold."], ["Global distribution (CLOCC)", "Hot deserts lie 15–30° N/S, polar beyond 66.5°, mountains along plate boundaries."], ["Latitude distance", "One degree of latitude is about 111 km (15° equals 1,665 km)."], ["Antarctic ice cores", "800,000-year ice records of past climate; a key scientific value of extremes."]],
      qs: [
        { q: "What defines a desert in geography, making Antarctica Earth's largest desert?", o: ["Annual precipitation under 250 mm, regardless of temperature", "Summer temperatures rising above 40 °C every year", "Lying strictly between 15° and 30° north and south", "Having zero permanent human residents all year"], a: 0, e: "A desert is defined by low precipitation (under 250 mm a year), not heat, so dry, frozen Antarctica is Earth's largest desert." },
        { q: "A weather station is at 24° N and 4,500 m above sea level. It receives 350 mm of rainfall a year, with a warmest month of 8 °C and coldest month of −10 °C. Which type of extreme environment is it?", o: ["Hot desert, because 24° N sits in the 15–30° N desert belt", "Polar desert, because its coldest month is below 0 °C", "Tropical rainforest, because it gets more than 250 mm of rain", "High mountain, because its 4,500 m altitude beats its 24° N latitude"], a: 3, e: "At 4,500 m, altitude beats latitude to keep temperatures cold (8 °C to −10 °C), and 350 mm is above the 250 mm desert limit." }
      ]
    },
    deserts: {
      title: "Hot desert climates & Hadley cells",
      words: [["Hadley cell", "Air rises at the Equator, sinks near 30° N/S, returning as trade winds."], ["High pressure", "Formed where sinking air compresses and warms, stopping condensation and clouds."], ["Continentality", "Distance from the sea; winds crossing land lose moisture, drying inland deserts."], ["Cold ocean currents", "Currents like Humboldt and Benguela chill coastal air, forming fog not rain."], ["Diurnal temperature range", "Difference between highest and lowest temperature in one day (24 hours)."], ["HARC", "Four desert causes: High pressure, Away from sea, Rain shadow, Cold currents."]],
      qs: [
        { q: "Why does sinking air in the Hadley cell around 30° N and S produce dry deserts?", o: ["Sinking air expands and cools, locking moisture above the clouds", "Sinking air creates low pressure that pushes rain clouds towards the Equator", "Sinking air compresses and warms, stopping water vapour from condensing into clouds", "Sinking air removes all sunshine, stopping evaporation at the surface"], a: 2, e: "As Hadley cell air sinks near 30° N/S, it compresses and warms, so water vapour cannot condense into clouds, creating high pressure and dry skies." },
        { q: "In a hot desert with clear skies, the temperature reaches 41 °C at 3 p.m. and drops to 13 °C at 5 a.m. What is the diurnal temperature range, and why is it so large?", o: ["28 °C, because clear skies let strong sunshine heat the ground by day and heat escape at night", "28 °C, because thick desert clouds trap heat during the day and cool the air at night", "54 °C, because diurnal range is found by adding the daytime and night-time temperatures", "14 °C, because you divide the daytime-to-night-time drop in half"], a: 0, e: "Diurnal range = maximum − minimum = 41 − 13 = 28 °C; clear, cloudless skies let the desert heat rapidly by day and lose heat quickly at night." }
      ]
    },
    polar: {
      title: "Polar climates: the three As",
      words: [["The three As", "Low sun Angle, longer Atmosphere path, and high Albedo keep poles cold."], ["Albedo", "Proportion of sunlight a surface reflects: fresh snow 80–90%, dark ocean under 10%."], ["Positive feedback loop", "Melting ice exposes dark ocean, absorbing more heat and speeding up warming."], ["Polar day & polar night", "24-hour summer daylight and winter darkness inside 66.5°, from Earth's 23.5° tilt."], ["Equinox noon sun angle", "90° minus latitude; lower sun angles spread energy over a larger area."], ["Arctic vs Antarctica", "Arctic is a sea-level frozen ocean; Antarctica is a high, colder continent."]],
      qs: [
        { q: "What are the 'three As' that explain why polar regions are cold?", o: ["Area of ocean, Air dryness, and Arctic winds", "Axis distance from the Sun, Air pressure, and Atlantic currents", "Annual rainfall, Air pollution, and Antarctic meltwater", "Angle of the Sun, Atmosphere path length, and Albedo of ice and snow"], a: 3, e: "The three As are low sun Angle (energy spread wide), more Atmosphere (longer path), and high Albedo (fresh snow reflects 80–90% of sunlight)." },
        { q: "Using the equinox noon sun angle rule (90° − latitude), what is the noon sun angle in London (51.5° N), and what happens to sunlight as latitude increases?", o: ["38.5°; sunlight strikes more steeply and concentrates on a smaller area", "38.5°; sunlight strikes at a lower angle and spreads over a larger area", "51.5°; sunlight strikes at a lower angle and passes through less atmosphere", "141.5°; sunlight travels a shorter path because polar areas are closer to the Sun"], a: 1, e: "90° − 51.5° = 38.5°; at higher latitudes the lower sun angle spreads the same beam of energy over a larger area, giving weaker heating." }
      ]
    },
    mountains: {
      title: "Mountain climates & rain shadows",
      words: [["Lapse rate", "Average temperature fall with height: 6.5 °C colder per 1,000 m climbed."], ["Air pressure & UV", "Pressure halves by 5,500 m (less oxygen); UV rises 10% per 1,000 m."], ["Windward slope", "Mountain side facing moist wind, where rising air brings heavy relief rainfall."], ["Relief (orographic) rainfall", "Rain formed when moist air rises over mountains, cools, and condenses."], ["Rain shadow (leeward)", "Dry sheltered leeward side where sinking air warms and dries (e.g. Leh, Patagonia)."], ["Aspect", "Direction a slope faces; south-facing slopes are warmer in the northern hemisphere."]],
      qs: [
        { q: "What happens to air as it crosses a mountain range to create a rain shadow?", o: ["Moist air rises and cools on the windward side to bring relief rain, then sinks, warms, and dries on the leeward side", "Moist air sinks and warms on the windward side to bring relief rain, then rises and cools on the leeward side", "The mountain completely blocks all air from crossing, leaving the windward side dry and the leeward side wet", "Dry air rises up the leeward side, condenses into heavy snow, and melts over the windward plains"], a: 0, e: "Moist air rises, cools, and condenses into relief rainfall on the windward slope, then sinks, warms, and dries on the sheltered leeward side, creating a rain shadow." },
        { q: "A coastal town in Sabah, Malaysia (at sea level) has a temperature of 30 °C. Using the lapse rate of 6.5 °C per 1,000 m, what is the estimated temperature at 4,000 m on Mount Kinabalu?", o: ["23.5 °C", "26 °C", "4 °C", "56 °C"], a: 2, e: "Cooling = 4,000 ÷ 1,000 × 6.5 = 26 °C, so the temperature at 4,000 m is 30 − 26 = 4 °C." }
      ]
    },
    climgraphs: {
      title: "Reading & comparing climate graphs",
      words: [["Climate graph", "Shows 30-year averages: rainfall as bars (mm) and temperature as a line (°C)."], ["Axis scales", "Check mm vs °C sides and scale limits before comparing two graphs."], ["TEA", "Describe graphs using Trend, Evidence (figures, units, months), and Anomaly."], ["Comparing climates", "Link both places in each sentence using comparative words such as whereas."], ["Mean annual temperature", "Sum of all 12 monthly temperatures divided by 12 (Sahara: 24.3 °C)."], ["Southern Hemisphere clue", "Warmest months in December and January indicate Southern Hemisphere summer (e.g. Antarctica)."]],
      qs: [
        { q: "How are rainfall and temperature correctly shown on a climate graph?", o: ["Rainfall as a line (°C) and temperature as bars (mm), plotted at the end of each month", "Rainfall as bars (mm) and temperature as a line (°C), plotted in the middle of each month", "Both rainfall and temperature as bars, read from the same single vertical axis", "Rainfall as bars (mm) and temperature as a line (°C), plotted on the boundary between months"], a: 1, e: "Climate graphs show monthly rainfall as bars (mm) and monthly temperature as a joined line (°C) plotted in the middle of each month." },
        { q: "A climate graph shows a large annual temperature range of 23 °C and total precipitation of 170 mm. Its temperature line stays below 0 °C all year, peaking in January at −3 °C. Which climate is this, and which hemisphere is it in?", o: ["Hot desert in the Northern Hemisphere, because 23 °C is a large annual range and 170 mm is under 250 mm", "Equatorial rainforest in the Northern Hemisphere, because its warmest month is in January", "Hot desert in the Southern Hemisphere, because January is its warmest month and rainfall is low", "Polar desert in the Southern Hemisphere, because temperatures stay below 0 °C all year and summer peaks in January"], a: 3, e: "Temperatures stay below 0 °C all year with under 250 mm precipitation (polar desert), and peaking in December–January shows Southern Hemisphere summer." }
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
