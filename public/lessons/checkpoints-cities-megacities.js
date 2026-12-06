/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Defining a city", "No single worldwide definition; each country sets its own official rules."], ["St Davids (Wales)", "Officially a city with under 2,000 people, granted status by the UK monarch."], ["World urban share", "Passed 50% urban around 2007–2008 and reached about 57% in 2023."]],
      qs: [
        { q: "Around which years did the world first cross 50% urban, and roughly what share was urban in 2023?", o: ["Around 1990, reaching about 45% in 2023", "Around 2007–2008, reaching about 57% in 2023", "Around 2015–2016, reaching about 68% in 2023", "Around 1950, reaching about 50% in 2023"], a: 1, e: "The world passed 50% urban around 2007–2008 and reached about 57% urban in 2023." },
        { q: "A settlement has 350 residents. Based on the country rules in this scene, how do Denmark's and Japan's definitions treat it?", o: ["Both Denmark and Japan would automatically call it a city.", "Neither country counts places under 2,000 people as urban.", "Denmark can count it as urban (200+ threshold), while Japan needs tens of thousands.", "Only the UK monarch can decide whether it counts as urban."], a: 2, e: "Definitions vary by country: Denmark counts as few as 200 people as urban, whereas Japan needs tens of thousands." }
      ]
    },
    hierarchy: {
      title: "What is a city? & Urbanisation",
      words: [["Settlement hierarchy", "Ranking by size and services: hamlet, village, town, city, conurbation, megacity."], ["Threshold population", "Minimum number of customers needed to keep a service open."], ["Sphere of influence", "Area around a settlement from which people travel to use its services."], ["Urbanisation", "Increase in the proportion (percentage) of a population living in urban areas."], ["City-state", "Country consisting of one city, such as Singapore (100% urban)."], ["Percentage points", "Simple difference between two percentages (30% to 57% is 27 percentage points)."]],
      qs: [
        { q: "What is the correct geographical definition of urbanisation?", o: ["An increase in the proportion of a population living in urban areas", "Any single city growing in population or area over time", "The minimum number of customers needed to keep a service open", "The area from which people travel to use a city's services"], a: 0, e: "Urbanisation is a rising proportion (percentage) of people living in urban areas, not just a city getting bigger." },
        { q: "The UN projects the world's urban share will rise from about 57% in 2023 to about 68% in 2050. How should this increase be stated?", o: ["A percentage change of 11%", "A rise of 57 percentage points", "A rise of 68 percentage points", "A rise of 11 percentage points"], a: 3, e: "Subtracting two percentages (68% − 57% = 11) gives 11 percentage points, not a percentage change of 11%." }
      ]
    },
    citylife: {
      title: "City life & land-use zones",
      words: [["SEE", "Framework for sorting city impacts into Social, Economic, and Environmental categories."], ["Informal settlement", "Housing built without legal permission (slums); UN-Habitat counts over 1 billion residents."], ["Urban heat island", "Cities are several °C warmer than surrounding countryside, especially at night."], ["CBD", "Central Business District: accessible centre with highest land values, offices, and few homes."], ["Urban land-use model", "Ernest Burgess's 1925 Chicago rings: CBD, inner city, suburbs, rural–urban fringe."], ["Rural–urban fringe", "City edge where built-up land meets countryside: retail parks, airports, golf courses, fields."]],
      qs: [
        { q: "In Ernest Burgess's 1925 urban land-use model, what is the correct order of zones from the city centre outwards?", o: ["Inner city → CBD → suburbs → rural–urban fringe", "CBD → suburbs → inner city → rural–urban fringe", "CBD → inner city → suburbs → rural–urban fringe", "Rural–urban fringe → suburbs → inner city → CBD"], a: 2, e: "Moving outwards from the centre, the Burgess model runs CBD, inner city, suburbs, then rural–urban fringe (Cats In Smart Raincoats)." },
        { q: "On a city transect, a student records a retail park, an airport, a golf course, and fields at the edge of the built-up area. Which land-use zone is this?", o: ["Rural–urban fringe", "CBD (Central Business District)", "Inner city", "Suburbs"], a: 0, e: "The rural–urban fringe lies at the city's edge where cheaper, open land supports retail parks, airports, golf courses, and fields." }
      ]
    },
    megacities: {
      title: "Megacities around the world",
      words: [["Megacity", "An urban area with 10 million or more people; most are in Asia."], ["Urban agglomeration", "Continuous built-up urban area including suburbs, even across official city boundaries."], ["Percentage change", "(new − old) ÷ old × 100; always divide by the old value."], ["Cumulative causation", "Businesses create jobs, attracting migrants, which draws in even more businesses."], ["Boundary differences", "Changing city boundaries alters size rankings; always quote 'about', year, and source."], ["World city", "Globally important finance or trade hub, even below 10 million (London, Singapore)."]],
      qs: [
        { q: "What is a megacity, and which continent had most of the world's megacities in the UN 2018 figures?", o: ["An urban area of 5 million or more people; most were in Europe", "An urban area of 10 million or more people; most were in Asia (roughly 20 of 33)", "An urban area of 20 million or more people; most were in Africa", "Any capital city in a high-income country; most were in North America"], a: 1, e: "A megacity has 10 million or more people, and roughly 20 of the 33 megacities counted by the UN in 2018 were in Asia." },
        { q: "Suppose a region's number of megacities rises from 20 to 25. Using the percentage-change formula from this scene, what is the percentage increase?", o: ["5%", "20%", "125%", "25%"], a: 3, e: "Using (new − old) ÷ old × 100, always divide by the old value: (25 − 20) ÷ 20 × 100 = 25%." }
      ]
    },
    growth: {
      title: "Why cities grow: Push, pull & births",
      words: [["Rural–urban migration", "Movement of people from the countryside to live in towns and cities."], ["Natural increase", "Population growth when births exceed deaths, boosted by young adult migrants."], ["Push factor", "Problem driving people away from rural areas, e.g. drought, floods, few jobs."], ["Pull factor", "Promise attracting people to cities, e.g. jobs, hospitals, schools, piped water."], ["Chain migration", "Migrants send news and money home, encouraging relatives and friends to follow."], ["Perceived pull factor", "Expected city benefits; reality may instead bring unemployment, low pay, or informal settlements."]],
      qs: [
        { q: "Why would a city like Dhaka keep growing even if rural–urban migration stopped tomorrow?", o: ["Natural increase continues because most migrants are young adults who have children in the city, so births exceed deaths", "Rural push factors only take effect inside the city once migration stops", "Chain migration causes every resident's farm to move into the city", "Perceived pull factors automatically lower the death rate to zero"], a: 0, e: "Most migrants are young adults who start families in the city, so natural increase (births exceeding deaths) keeps population growing." },
        { q: "A farming family in rural Bangladesh considers moving to Dhaka after river erosion ruins their land, hoping for garment-industry jobs, though travel costs are high. How should each factor be classified?", o: ["River erosion = pull factor; garment jobs = push factor; travel costs = natural increase", "River erosion = push factor; garment jobs = pull factor; travel costs = obstacle", "River erosion = obstacle; garment jobs = push factor; travel costs = pull factor", "River erosion = pull factor; garment jobs = obstacle; travel costs = push factor"], a: 1, e: "Push factors are rural problems (river erosion), pull factors are city promises (garment jobs), and travel cost is an obstacle." }
      ]
    },
    rates: {
      title: "HICs, LICs/NEEs & Counter-urbanisation",
      words: [["Urbanisation S-curve", "Low rural start, steep surge into cities, then high plateau once mostly urban."], ["HIC urbanisation", "Already highly urban (2023: UK 84%, Japan 92%); urbanised early, so growth is slow."], ["LIC / NEE urbanisation", "Fastest urbanisation today in Asia and Africa, starting from lower urban shares."], ["Counter-urbanisation", "Movement of people from big cities to smaller towns, villages, and the countryside."], ["Singapore's population change", "With no countryside, population changes only via natural increase and international migration."]],
      qs: [
        { q: "What is counter-urbanisation, which has been noticeable in the UK since the 1960s–70s?", o: ["Rapid movement of rural farmers into megacities across Asia and Africa", "A country reaching 100% urban because it has no countryside", "The 19th-century Industrial Revolution surge into factory cities", "Movement of people out of big cities to smaller towns, villages, and the countryside"], a: 3, e: "Counter-urbanisation is moving out of big cities to smaller towns and villages, helped by cars, roads, broadband, and remote working." },
        { q: "Around 2023, the UK was about 84% urban while India was about 36% urban. On the urbanisation S-curve, where does each sit and which is urbanising faster today?", o: ["Both sit on the high plateau, so the UK and India are urbanising at the same fast rate.", "The UK sits on the steep surge and urbanises faster; India sits on the high plateau.", "The UK sits on the high plateau (slow growth), while India is on the steeper surge (urbanising faster).", "India is already at 100% urban, while the UK is starting from a low rural base."], a: 2, e: "HICs like the UK (84%) urbanised in the 19th century and now sit on the high plateau, while NEEs like India (36%) are urbanising faster today." }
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
