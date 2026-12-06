/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Reclaimed land", "Sand and rock piled into shallow sea to create new land."], ["Singapore's land growth", "Expanded from 580 km² in the 1960s to 735 km² today."], ["Sheltered strait", "Narrow 20 km stretch of sea keeping Singapore's waves small."], ["Cause, process, effect", "Geographer's chain linking what drives change, how it acts, and its result."]],
      qs: [
        { q: "How did Singapore grow from 580 km² in the 1960s to 735 km² today without a volcano?", o: ["By volcanic uplift raising the seabed above the strait", "By piling sand and rock into shallow sea as reclaimed land", "By Atlantic-sized destructive waves depositing sediment on the shore", "By falling sea levels exposing deeper parts of the seabed"], a: 1, e: "Atlas explains Singapore's extra land is reclaimed land made by piling sand and rock into shallow sea." },
        { q: "A student argues Singapore faces no coastal danger because its sheltered 20 km strait keeps waves small. Why is this wrong?", o: ["Atlantic-sized destructive waves regularly cross Singapore's 20 km strait", "Volcanic activity constantly shifts Singapore's coastline", "Rising sea levels still threaten Singapore's low-lying reclaimed coasts", "Soft boulder clay cliffs like Holderness form most of Singapore's shore"], a: 2, e: "Even though a sheltered 20 km strait keeps waves small, rising seas still threaten low-lying reclaimed coasts." }
      ]
    },
    coasts: {
      title: "What is a coast?",
      words: [["Coast", "Zone where land meets sea, shifting twice daily with tides and over years."], ["Backshore", "Coastal zone above normal high tide, including cliffs and sand dunes."], ["Foreshore", "Coastal zone lying between the normal high tide and low tide marks."], ["Nearshore & offshore", "Nearshore is shallow water where waves break; offshore is deeper water beyond."], ["Coastal system", "Inputs (energy, sediment) drive processes (erosion, deposition) to shape outputs (cliffs, beaches)."], ["Singapore reclamation", "Added 155 km² (about 27%), including Marina Bay, Changi Airport, and Jurong Island."]],
      qs: [
        { q: "Which coastal zone lies between the normal high tide and low tide marks?", o: ["Foreshore", "Backshore", "Nearshore", "Offshore"], a: 0, e: "The foreshore lies between high and low tide; backshore is above high tide, nearshore is where waves break, and offshore is deeper water." },
        { q: "In the coastal system, how are (1) wind energy blowing over the sea, (2) deposition of sand, and (3) a cliff correctly classified?", o: ["(1) Process, (2) output, (3) input", "(1) Output, (2) process, (3) input", "(1) Input, (2) output, (3) process", "(1) Input, (2) process, (3) output"], a: 3, e: "Wind energy enters the coast as an input, deposition is a process, and a cliff is a landform output." }
      ]
    },
    waves: {
      title: "Waves, swash & backwash",
      words: [["Fetch", "Distance of open water wind blows over; longer fetch creates bigger waves."], ["Wave breaking", "Shallow seabed friction slows the wave base while the faster top topples forward."], ["Swash & backwash", "Swash rushes up the beach; backwash flows back down under gravity."], ["Constructive waves", "Low, long waves (6–8 a minute) with strong swash that build gentle beaches."], ["Destructive waves", "Tall, steep waves (10–14 a minute) with strong backwash that erode beaches."], ["Prevailing wind", "Direction wind blows from most often (UK: south-west; Singapore: monsoons)."]],
      qs: [
        { q: "Why does a wave break as it enters shallow water near the shore?", o: ["Gravity pulls the wave crest downwards before it reaches shallow water", "Water particles stop moving in orbits and travel backwards out to sea", "Friction with the seabed slows the wave's base while the faster top topples forward", "Backwash stops the prevailing wind from blowing across the fetch"], a: 2, e: "In shallow water, seabed friction slows the base while the top keeps moving faster, steepening until it leans forward and topples over." },
        { q: "During fieldwork, a student counts 39 waves breaking in 3 minutes. What is the wave frequency, and what type of wave is this most likely to be?", o: ["13 waves per minute — destructive waves with a strong backwash", "13 waves per minute — constructive waves with a strong swash", "117 waves per minute — destructive waves with a strong backwash", "39 waves per minute — destructive waves with a strong swash"], a: 0, e: "Frequency is 39 ÷ 3 = 13 waves per minute, fitting the 10–14 per minute range of destructive waves with a strong backwash." }
      ]
    },
    weathering: {
      title: "Weathering: breaking in place",
      words: [["Weathering", "Breakdown of rock in place (in situ); nothing carries the material away."], ["Erosion", "Wearing away and removal of rock by waves, rivers, wind, or ice."], ["Freeze–thaw weathering", "Water freezes, expanding about 9%, and thaws across 0 °C, splitting rock cracks."], ["Salt weathering", "Evaporating sea spray leaves growing salt crystals in pores that crumble rock."], ["Carbonation", "Weak carbonic acid in rain dissolves calcium carbonate in limestone and chalk."], ["Biological weathering", "Living things break rock via plant roots, burrowing animals, piddocks, or lichen acids."]],
      qs: [
        { q: "What is the key difference between weathering and erosion?", o: ["Weathering only happens at the coast, whereas erosion only happens inland", "Weathering uses waves to move rock, whereas erosion breaks rock without moving it", "Weathering needs freezing temperatures, whereas erosion only happens in warm climates", "Weathering breaks rock down in place, whereas erosion wears rock away and removes it"], a: 3, e: "Weathering breaks rock down in place (in situ) with nothing carrying it away, while erosion wears rock away and removes it." },
        { q: "A cliff top records these daily temperatures: Day A (−5 °C to −1 °C), Day B (−3 °C to 4 °C), Day C (2 °C to 7 °C), Day D (−8 °C to −2 °C). On which day can a freeze–thaw cycle happen?", o: ["Day A (−5 °C to −1 °C)", "Day B (−3 °C to 4 °C)", "Day C (2 °C to 7 °C)", "Day D (−8 °C to −2 °C)"], a: 1, e: "Freeze–thaw needs temperatures swinging both below and above 0 °C; Days A and D never thaw, and Day C never freezes." }
      ]
    },
    erosion: {
      title: "Coastal erosion processes",
      words: [["Hydraulic action", "Force of waves slamming cliffs and compressing air in cracks until rock breaks."], ["Abrasion (corrasion)", "Waves hurl sand and pebbles against cliffs, scraping rock away like sandpaper."], ["Attrition", "Rocks carried by waves knock together, becoming smaller and rounder (erodes load, not cliff)."], ["Solution (corrosion)", "Seawater dissolves soluble minerals in rocks such as chalk and limestone."], ["Boulder clay vs granite", "Soft glacial boulder clay (Holderness) erodes fast; hard granite (Land's End) erodes very slowly."], ["Rate of retreat", "Distance of cliff lost divided by time taken, measured in metres per year."]],
      qs: [
        { q: "Which coastal erosion process wears down rocks carried by waves into smaller, rounder pebbles rather than eroding the cliff itself?", o: ["Attrition", "Abrasion", "Hydraulic action", "Solution"], a: 0, e: "Attrition is when rocks knock into each other ('two rocks touching'), wearing down the load rather than the cliff." },
        { q: "A coastal road was 80 m from a cliff edge in 2004 and 56 m from it in 2016. What was the average rate of cliff retreat?", o: ["0.5 m per year", "4 m per year", "2 m per year", "24 m per year"], a: 2, e: "Distance lost is 80 − 56 = 24 m over 2016 − 2004 = 12 years, so rate of retreat is 24 ÷ 12 = 2 m per year." }
      ]
    },
    mass: {
      title: "Mass movement & cliff collapse",
      words: [["Mass movement", "Downhill movement of rock, soil, or clay under the pull of gravity."], ["Rockfall", "Rock blocks break off steep, jointed cliffs (like Dorset's Jurassic Coast) and fall freely."], ["Slumping (rotational slip)", "Saturated soft clay slides on a curved plane, tilting back and leaving a scarp."], ["Sliding", "A block of rock slides down a straight slip plane dipping towards the sea."], ["Holbeck Hall (June 1993)", "Scarborough boulder clay cliff slumped after heavy rain, collapsing the hotel's seaward side."], ["Cliff collapse chain", "Weathering weakens the top, waves erode the toe, and gravity pulls the cliff down."]],
      qs: [
        { q: "Which type of mass movement occurs when saturated soft clay moves down a curved slip plane, tilting back and leaving a bare scarp?", o: ["Rockfall", "Sliding", "Hydraulic action", "Slumping (rotational slip)"], a: 3, e: "Slumping (rotational slip) happens when saturated soft clay slides along a curved plane, tilting backwards to leave a steep bare scarp." },
        { q: "After weeks of heavy rain, a boulder clay cliff whose toe has been eroded by waves suddenly collapses. Which explanation is best?", o: ["Rain dissolved the clay by carbonation, while waves pushed the top of the cliff directly seawards", "Water added weight and reduced friction, while waves removed toe support so gravity overcame friction", "Water froze in the clay and expanded 9%, lifting blocks along a straight seaward slip plane", "Heavy rain washed salt crystals into pores, increasing friction until waves pulled the cliff down"], a: 1, e: "Rain makes clay heavier and acts as a lubricant reducing friction, while waves erode the toe, letting gravity bring the cliff down." }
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
