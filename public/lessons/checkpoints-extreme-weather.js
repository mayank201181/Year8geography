/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Within 5° of the Equator", "Has almost zero spin, so tropical storms almost never hit Singapore (1° N)."], ["Singapore's extreme weather", "Monsoons, Sumatra squalls, thunderstorms, and flash floods rather than typhoons."], ["Fair air temperature", "Measures air itself, not direct sunlight or heat from a sunny wall."]],
      qs: [
        { q: "Why does Singapore (1° N) almost never get typhoons, even though about 20 tropical storms enter Philippine waters yearly?", o: ["The tropical seas beside Singapore are too cold for storms to form", "It sits within 5° of the Equator, where there is almost zero spin", "It lies 2,400 km from the Equator, outside the tropical storm zone", "It has a dry climate with no heavy rainstorms or squalls"], a: 1, e: "At 1° N, Singapore lies within 5° of the Equator where there is almost zero spin for a tropical storm to form." },
        { q: "A student places a thermometer on a sun-baked metal railing at 2 pm and reads 43 °C while the nearby official station reads 33 °C. Why is the student's reading unreliable for air temperature?", o: ["A 10 °C difference proves the thermometer itself must be broken", "Official stations measure air temperature inside air-conditioned rooms", "The thermometer is heated by direct sunlight and the hot metal, not just the air", "Air temperature can only be measured accurately at Changi"], a: 2, e: "Direct sunshine and a hot surface heat the thermometer, so it measures sunlight and metal rather than the air." }
      ]
    },
    extremes: {
      title: "Extreme weather & Singapore",
      words: [["Extreme weather", "Unusually severe weather for a place and season, causing harm or disruption."], ["Rising vs sinking air", "Rising air (low pressure) forms storms; sinking air (high pressure) brings heatwaves and droughts."], ["Monsoon", "Winds reversing seasonally as land heats and cools faster than the sea."], ["Singapore's monsoon seasons", "NE Monsoon (Dec–early Mar), SW Monsoon (Jun–Sep), and two thunderstorm inter-monsoons."], ["Sumatra squall", "Thunderstorm line from the Strait of Malacca bringing pre-dawn 40–80 km/h gusts."], ["Flash flood", "Fast flooding when intense rain runs off concrete faster than drains can clear it."]],
      qs: [
        { q: "Which statement accurately describes a Sumatra squall affecting Singapore?", o: ["A line of thunderstorms from the Strait of Malacca reaching Singapore before dawn with 40–80 km/h gusts", "A long spell of heavy rain blown from the north-east in December and January", "A hot, dry spell caused by sinking high-pressure air sitting over the island", "A narrow spinning column of air most common in Tornado Alley"], a: 0, e: "Sumatra squalls form at night over the Strait of Malacca and sweep east before dawn (Apr–Nov) with 40–80 km/h gusts." },
        { q: "In August, a Singapore weather station logs calm, dry weather at 04:30, then wind gusts jump from 12 km/h to 58 km/h at 05:30 with 22 mm of rain before easing by 07:00. What event best fits, and by how much did the gust increase?", o: ["The Northeast Monsoon wet phase; the gust increased by 46 km/h", "A Sumatra squall; the gust increased by 70 km/h", "A high-pressure heatwave; the gust increased by 46 km/h", "A Sumatra squall; the gust increased by 46 km/h"], a: 3, e: "A sudden pre-dawn gust jump of 46 km/h (58 − 12) with heavy rain in August (Southwest Monsoon) fits a Sumatra squall." }
      ]
    },
    storms: {
      title: "How tropical storms form",
      words: [["HELP formation conditions", "Sea ≥ 26.5 °C, 5–30° N/S, low wind shear, and moist rising air."], ["Coriolis effect", "Deflection of moving air from Earth's rotation; spins storms, zero at the Equator."], ["Wind shear", "Change in wind speed or direction with height; strong shear tears storms apart."], ["Latent heat", "Heat released when rising vapour condenses into cumulonimbus, making air rise faster."], ["Hurricane / Typhoon / Cyclone", "Same storm: hurricane (Atlantic/NE Pacific), typhoon (NW Pacific), cyclone (Indian/South Pacific)."], ["Eye & eyewall", "Calm, clear eye with sinking air; surrounding eyewall has strongest winds and heaviest rain."]],
      qs: [
        { q: "Which statement accurately describes the eye and eyewall of a tropical storm?", o: ["The eye has the strongest winds and rising air, while the eyewall is calm and dry", "Once the calm eye passes over a town, the storm is completely finished", "The eye is calm and clear with sinking air, while the eyewall brings the strongest winds and heaviest rain", "Both the eye and eyewall have sinking air and equally light winds"], a: 2, e: "Air sinks, warms, and dries in the calm eye (lowest pressure), while the surrounding eyewall delivers the fiercest winds and rain." },
        { q: "Meteorologists examine four patches of ocean. Which patch has all the right HELP conditions for a tropical storm to form?", o: ["18° N, sea temperature 28 °C, low wind shear", "2° N, sea temperature 29 °C, low wind shear", "20° N, sea temperature 24 °C, low wind shear", "16° N, sea temperature 28 °C, fierce wind shear aloft"], a: 0, e: "Only 18° N, 28 °C, and low wind shear meets HELP: sea ≥ 26.5 °C, 5–30° latitude for Coriolis spin, and low wind shear." }
      ]
    },
    haiyan: {
      title: "Storm hazards & Typhoon Haiyan",
      words: [["Saffir–Simpson scale", "Ranks one-minute sustained winds: Cat 1 (119–153 km/h) to Cat 5 (≥ 252 km/h)."], ["Storm surge", "Dome of sea water pushed ashore by winds and low pressure; often deadliest."], ["Primary vs secondary impacts", "Primary: wind, surge, rain, landslides; secondary: homelessness, disease, power cuts, lost jobs."], ["Typhoon Haiyan (2013)", "Cat 5 Philippines typhoon (8 Nov 2013): ~315 km/h, 5 m+ surge, ~6,300 deaths."], ["Long-term storm responses", "Rebuilding stronger homes, replanting mangroves, and setting coastal no-build zones."], ["Hurricane Katrina (2005)", "Breached New Orleans levees (~1,800 deaths), showing wealth fails without defences and evacuation."]],
      qs: [
        { q: "Which option gives accurate, properly hedged case-study facts for Typhoon Haiyan (Yolanda) on 8 November 2013?", o: ["Category 4 winds of 220 km/h hit Manila with no storm surge, causing about 1,800 deaths", "Category 5 winds hit Tacloban, where wind alone caused over 70,000 deaths", "Category 2 winds of 160 km/h hit the Philippines in 2005, causing about 6,300 deaths", "Category 5 winds of about 315 km/h and a 5 m+ surge hit Tacloban, causing about 6,300 deaths and about 4 million displaced"], a: 3, e: "Typhoon Haiyan struck the Philippines on 8 November 2013 as a Cat 5 storm (~315 km/h) with a 5 m+ surge in Tacloban, about 6,300 deaths, and about 4 million displaced." },
        { q: "A typhoon makes landfall with one-minute sustained winds of 195 km/h. What is its Saffir–Simpson category, and which is a secondary impact that could follow?", o: ["Category 3; storm surge and landslides", "Category 3; disease from dirty water and homelessness", "Category 4; disease from dirty water and homelessness", "Category 2; heavy rain and violent winds"], a: 1, e: "195 km/h is Category 3 (178–208 km/h), and disease from dirty water and homelessness are secondary impacts following primary hazards." }
      ]
    },
    measure: {
      title: "Measuring the weather",
      words: [["Stevenson screen", "White, louvred shelter 1.25 m above grass shading thermometers while letting air flow through."], ["Barometer & hygrometer", "Barometer measures air pressure (hPa/mb; average 1013 hPa); hygrometer measures humidity (%)."], ["Rain gauge", "Measures rainfall in mm; sited in open ground with rim 30 cm above surface."], ["Anemometer & wind vane", "Anemometer measures wind speed (km/h); wind vane points INTO where wind comes FROM."], ["Satellites & weather radar", "Geostationary satellites (e.g. Himawari, 36,000 km up) track clouds; radar bounces pulses off raindrops."], ["Mean, range & anomaly", "Mean includes zero days; range is highest minus lowest; anomaly is an odd reading."]],
      qs: [
        { q: "Why is a Stevenson screen painted white with louvred (slatted) sides and raised 1.25 m above grass?", o: ["White reflects sunlight, louvres let air flow through, and 1.25 m avoids heat from the ground", "White absorbs sunlight, louvres trap warm air inside, and 1.25 m prevents rain evaporation", "White keeps rain out, louvres spin to measure wind speed, and 1.25 m matches the rain gauge rim", "White reflects clouds, louvres block all airflow, and 1.25 m measures air pressure in hPa"], a: 0, e: "White reflects sunlight, louvred sides let air circulate freely over the thermometers, and 1.25 m over grass avoids ground heat." },
        { q: "A school rain gauge records five daily readings: 0 mm, 10 mm, 0 mm, 25 mm, and 5 mm. What are the mean daily rainfall and the range?", o: ["Mean = 13.3 mm; range = 20 mm", "Mean = 13.3 mm; range = 25 mm", "Mean = 8 mm; range = 25 mm", "Mean = 8 mm; range = 40 mm"], a: 2, e: "Total is 40 mm across all 5 days (counting both 0 mm days), so mean = 40 ÷ 5 = 8 mm and range = 25 − 0 = 25 mm." }
      ]
    },
    forecast: {
      title: "Synoptic charts, forecasts & 3 Ps",
      words: [["Low (L) vs High (H)", "Low (depression): rising air, cloud, rain; High (anticyclone): sinking air, dry, settled."], ["Isobars", "Lines joining equal air pressure every 4 hPa; close isobars mean strong winds."], ["Weather fronts", "Warm–cold air boundaries bringing rain: cold (blue triangles), warm (red semicircles), occluded (purple)."], ["Ensemble forecast & chaos", "Multiple slightly varied model runs; chaotic atmosphere (butterfly effect) makes runs spread apart."], ["The 3 Ps", "Prediction (tracking, warnings), Protection (sea walls, shelters, drains), Preparation (evacuation, kits, drills)."], ["Bangladesh: Bhola vs Amphan", "1970 Bhola killed 300,000–500,000; 2020 Amphan evacuated 3 million, cutting deaths to ~130."]],
      qs: [
        { q: "On a synoptic chart, which symbols correctly match the three types of weather front?", o: ["Cold front: red semicircles; warm front: blue triangles; occluded front: green squares", "Cold front: blue triangles; warm front: red semicircles; occluded front: purple with both", "Cold front: purple triangles; warm front: blue semicircles; occluded front: red circles", "Cold front: widely spaced isobars; warm front: close isobars; occluded front: letter H"], a: 1, e: "Weather fronts bring cloud and rain: cold fronts use blue triangles, warm fronts red semicircles, and occluded fronts purple with both." },
        { q: "On a winter synoptic chart, Town X lies under an H (1028 hPa) with wide isobars, while Town Y sits near an L (984 hPa) with tightly packed isobars. What weather should each expect, and what is the pressure difference?", o: ["Town X: hot and humid with strong winds; Town Y: clear and calm; difference 44 hPa", "Town X: cloudy and windy; Town Y: dry and frosty with light winds; difference 44 hPa", "Town X: clear, dry, cold/frosty with light winds; Town Y: cloudy, wet with strong winds; difference 36 hPa", "Town X: clear, dry, cold/frosty with light winds; Town Y: cloudy, wet with strong winds; difference 44 hPa"], a: 3, e: "A winter high with wide isobars brings clear, dry, cold/frosty weather and light winds; L with close isobars is wet and windy, and 1028 − 984 = 44 hPa." }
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
