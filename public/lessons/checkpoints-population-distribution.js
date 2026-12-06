/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["World population", "Roughly 8.1 billion people on Earth, distributed unevenly across the planet."], ["Uneven distribution", "People crowd into river valleys, coasts, and cities, leaving vast areas almost empty."], ["Asia", "Continent home to 59% of humanity, where a random person likely lives."], ["Choropleth key", "Map legend showing what each shade represents; always check it before shading."]],
      qs: [
        { q: "Roughly what share of Earth's 8.1 billion people live in Asia?", o: ["25%", "38%", "59%", "81%"], a: 2, e: "Asia is home to 59% of Earth's 8.1 billion people, so a pin dropped on a random person will most likely land there." },
        { q: "You drop Pin A on a random spot of Earth's land and Pin B on a random person. What is the most likely outcome?", o: ["Pin A lands on mostly empty land such as desert, ice, mountain, or forest; Pin B lands in Asia.", "Both pins land in crowded coastal cities because people are spread evenly across every square kilometre.", "Pin A lands in a crowded river valley or coast; Pin B lands in the empty Sahara.", "Both pins land in Mongolia because it has only 2.2 people per km² across its territory."], a: 0, e: "Most land is desert, ice, mountain, or forest, while 59% of humanity lives in Asia, showing Earth's uneven distribution." }
      ]
    },
    world: {
      title: "How people are spread out",
      words: [["Population distribution", "The way people are spread out across an area; globally it is uneven."], ["Densely populated", "Area with many people per km², like East Asia, South Asia, and Europe."], ["Sparsely populated", "Area with few people per km², like the Sahara, Siberia, Amazon, and Antarctica."], ["Northern Hemisphere", "Half of Earth north of the Equator, home to roughly 90% of people."], ["CLOCC", "Continents, Latitude, Oceans, Countries, Compass: vocabulary for describing a distribution map."], ["Anomaly", "An exception to a map pattern, like the dense Nile inside the Sahara."]],
      qs: [
        { q: "Which statement correctly describes two major global patterns of population distribution?", o: ["Roughly 90% of people live in the Southern Hemisphere, and roughly 40% live in Antarctica.", "Roughly 90% of people live in the Northern Hemisphere, and roughly 40% live within 100 km of the coast.", "Roughly 59% of people live in Europe, and India and China together hold less than 10% of humanity.", "Roughly 40% of people live in the Northern Hemisphere, and roughly 90% live in deserts and mountains."], a: 1, e: "About 90% of humanity lives in the Northern Hemisphere (where most land sits) and roughly 40% lives within 100 km of the coast." },
        { q: "An exam asks: 'Describe the world's population distribution.' Which answer best follows CLOCC and the command word?", o: ["Lots of people live in some parts of the world, while not many people live in other parts.", "People avoid dry deserts and high mountains because it is much easier to live and grow food elsewhere.", "Population is sparse across Europe and East Asia, while Antarctica and the Sahara are densely populated.", "Population is uneven: dense in East and South Asia and the Northern Hemisphere, sparse in the Sahara, with a dense anomaly along the Nile."], a: 3, e: "Describe asks where (not why), using CLOCC regions, named dense and sparse areas, and an anomaly such as the dense Nile inside the Sahara." }
      ]
    },
    density: {
      title: "Population density & maps",
      words: [["Population density", "Average people per km²: total population divided by area, measured in people per km²."], ["Density vs distribution", "Distribution is where people live (pattern); density is how many per km² (number)."], ["National average", "Countrywide density figure that hides crowded cities and nearly empty regions inside."], ["Choropleth map", "Map shading non-overlapping density classes in one colour family; darker means denser."], ["Dot map", "Map where one dot equals a fixed number of people, showing internal clustering."]],
      qs: [
        { q: "What is the correct formula and unit for calculating population density?", o: ["Total population ÷ area, measured in people per km².", "Area ÷ total population, measured in km² per person.", "Total population × area, measured in people per km².", "Total population ÷ 100, measured as a percentage of world population."], a: 0, e: "Population density is total population divided by land area, and its units are always people per km²." },
        { q: "District E on the island has 72,000 people and an area of 60 km². Using choropleth classes under 100, 100–999, 1,000–4,999, and 5,000+, what is its density and class?", o: ["0.0008 people per km² — shaded in the palest class (under 100).", "120 people per km² — shaded in the 100–999 class.", "1,200 people per km² — shaded in the 1,000–4,999 class.", "12,000 people per km² — shaded in the darkest class (5,000+)."], a: 2, e: "Density = 72,000 ÷ 60 = 1,200 people per km², which sits in the 1,000–4,999 class on the choropleth key." }
      ]
    },
    physical: {
      title: "Physical factors",
      words: [["Physical factors", "Natural features (relief, climate, water, soil, resources, hazards) attracting or discouraging settlement."], ["Relief", "Height and shape of the land, from flat lowlands to steep mountains."], ["Lapse rate", "Temperature drops about 6.5 °C for every 1,000 m climbed in height."], ["Alluvium", "Fine, fertile silt deposited by flooding rivers on flood plains and deltas."], ["Leaching", "Heavy rainforest rain washing nutrients out of the soil, leaving it poor."], ["Natural resources", "Materials like gold, coal, or oil that attract workers into harsh areas."]],
      qs: [
        { q: "What is alluvium, and why does it support dense populations in places like the Nile valley and Ganges–Brahmaputra delta?", o: ["Underground water that forms desert oases where annual rainfall is under 250 mm.", "Heavy rainforest rain that washes nutrients out of the soil and makes farming difficult.", "Steep, high mountain slopes where thin air and cold shorten the growing season.", "Fine, fertile silt deposited by flooding rivers, creating productive farmland on flood plains and deltas."], a: 3, e: "Alluvium is fine, fertile silt dropped by flooding rivers onto flood plains and deltas, making prime farmland that feeds many people." },
        { q: "A mountain valley at 1,000 m has a temperature of 20 °C. Using the lapse rate (6.5 °C drop per 1,000 m), what is the estimated temperature on a peak at 5,000 m?", o: ["−12.5 °C", "−6 °C", "6 °C", "13.5 °C"], a: 1, e: "A 4,000 m climb lowers temperature by 4 × 6.5 = 26 °C, taking 20 °C down to −6 °C, too cold for farming." }
      ]
    },
    human: {
      title: "Human factors & Singapore",
      words: [["Human factors", "Economic, social, and political features made by people that attract or discourage settlement."], ["Land reclamation", "Filling sea with sand, soil, or rock to create new land (e.g. Singapore)."], ["HDB", "Housing & Development Board (1960): houses over three-quarters of Singapore resident households."], ["Government planning", "Deliberate policies shifting population, such as HDB new towns, Brasília (1960), and Nusantara."], ["Percentage change", "Population change divided by the original value, multiplied by 100."]],
      qs: [
        { q: "How did government planning and land reclamation enable Singapore to house about 6.0 million people?", o: ["Singapore relocated its capital inland in 1960 to move residents away from its crowded coast.", "Singapore replaced high-rise estates with farms and kampongs in Punggol, Tampines, and Tengah.", "Land reclamation expanded Singapore from ~580 km² to ~735 km², and HDB (1960) houses over three-quarters of resident households in planned new towns.", "Gold and oil-sands mining drew workers into remote desert towns across Singapore's outer islands."], a: 2, e: "Land reclamation grew Singapore from ~580 km² to ~735 km², while HDB (set up in 1960) houses over three-quarters of resident households in planned new towns." },
        { q: "A town grew from 40,000 to 70,000 residents after a new industrial estate brought jobs. What is the percentage increase?", o: ["30%", "43%", "175%", "75%"], a: 3, e: "Increase = 70,000 − 40,000 = 30,000; divide by the original 40,000 (not 70,000) to get 0.75, a 75% increase." }
      ]
    },
    explain: {
      title: "Explaining a distribution",
      words: [["Egypt case study", "95% of Egyptians live on 5% of the land: the Nile valley and delta."], ["Australia case study", "85% live within 50 km of milder, wetter coasts with ports and jobs."], ["Scale", "Global, national, and local levels where different physical or human factors dominate."], ["Cumulative causation", "Snowball effect: physical advantages start a town, then ports and jobs attract more."], ["Desalination", "Turning seawater into drinking water, used in Dubai and Singapore's Four National Taps."], ["PEEL", "Point, Evidence (place, figure), Explain (so…), Link: paragraph structure for 6-mark answers."]],
      qs: [
        { q: "What is cumulative causation when explaining population distribution?", o: ["When a national density average hides crowded river valleys beside almost empty deserts.", "A snowball effect where physical advantages start a settlement, then ports, roads, and jobs pile on to attract later generations.", "When desalination plants convert seawater into drinking water for cities like Dubai and Singapore.", "When local government planning keeps nature reserves, military land, and Pulau Ubin empty."], a: 1, e: "Cumulative causation is a snowball effect: physical advantages start a town, then human advantages like ports and jobs keep pulling people in." },
        { q: "Which response best uses PEEL, physical and human factors, and a judgement to explain Australia's population distribution?", o: ["85% live within 50 km of the coast: the arid Outback lacks rain while milder coastal ports like Sydney hold most jobs; aridity empties the interior, human factors concentrate cities.", "Australia's low average density of 3.5 people per km² shows that its 27 million people are spread quite evenly across both the dry Outback and the coastal lowlands.", "Most Australians live on the coast purely because technology like the Aswan High Dam (1970) and desalination turned the Outback into Australia's main port and job centre.", "About 95% of Australians live on 5% of the land along fertile river deltas because the Outback is hot and receives only 25 mm of rainfall every year."], a: 0, e: "A strong 6-mark PEEL answer pairs figures (85% within 50 km of the coast) with physical (arid Outback, milder coast) and human (ports, jobs) reasons plus a clear judgement." }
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
