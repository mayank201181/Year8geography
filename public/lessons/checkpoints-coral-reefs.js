/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Coral", "A rock-building animal, not a plant, getting most food from sunlight."], ["Fresh, muddy water", "Quickly stresses a coral reef rather than helping it grow."]],
      qs: [
        { q: "What kind of living thing is coral, and where does it get most of its food?", o: ["A colourful sea plant that absorbs food through its roots", "A rock-building animal that gets most of its food from sunlight", "A non-living colourful rock washed up from the ocean floor", "A deep-sea animal that grows best in complete darkness"], a: 1, e: "Although coral looks like colourful rocks and plants, it is a rock-building animal that gets most of its food from sunlight." },
        { q: "A student wants to help a coral reef by tipping a bucket of fresh, muddy rainwater onto it. What would this actually do?", o: ["Help the coral grow faster, just like watering a garden plant", "Wash away rocks so the coral can absorb more rainwater", "Stress the reef, because fresh, muddy water harms coral", "Have no effect, because coral is only a hard, non-living rock"], a: 2, e: "Coral is a living animal rather than a garden plant, and fresh, muddy water is one of the fastest ways to stress a reef." }
      ]
    },
    polyps: {
      title: "What is a coral reef?",
      words: [["Coral polyp", "Tiny soft animal related to jellyfish that builds a calcium carbonate (limestone) cup."], ["Zooxanthellae", "Microscopic algae inside coral that photosynthesise, giving colour and up to 90% of food."], ["Symbiosis", "Close partnership where both species benefit: coral gives shelter and CO₂, algae give food."], ["Fringing vs barrier reef", "Fringing hugs the shore; barrier sits offshore behind a wide, sheltered lagoon."], ["Atoll", "Ring of reef around a lagoon with no central island, like the Maldives."], ["Subsidence (Darwin, 1842)", "Slow sinking of a volcanic island: fringing reef → barrier reef → atoll."]],
      qs: [
        { q: "Why is the relationship between coral polyps and zooxanthellae called symbiosis?", o: ["Both benefit: algae provide up to 90% of food by photosynthesis, while coral provides shelter and CO₂", "The algae are parasites that slowly digest the polyp's calcium carbonate skeleton for energy", "The coral polyps eat the zooxanthellae at night using their stinging tentacles", "Only the coral benefits, because the algae receive no shelter or nutrients in return"], a: 0, e: "In symbiosis both species benefit: zooxanthellae photosynthesise to give up to 90% of coral's food, while coral provides shelter and CO₂." },
        { q: "A satellite image shows a ring of reef around a lagoon with no central island. Which reef type is this, and how did it form in Darwin's subsidence sequence?", o: ["A barrier reef; a volcanic island rose from the sea floor behind a lagoon", "A fringing reef; coral grew right against a shoreline with no lagoon", "An atoll; coral grew directly on flat deep-sea mud with no volcano", "An atoll; a volcanic island sank completely after the fringing and barrier reef stages"], a: 3, e: "An atoll rings a lagoon with no central island; in Darwin's F → B → A subsidence sequence, the volcano sinks past the fringing and barrier stages." }
      ]
    },
    where: {
      title: "Where coral reefs grow",
      words: [["Growth conditions", "Warm (18–29 °C), clear, shallow sunlit, salty, clean water plus a hard surface."], ["Distribution (30°N–30°S)", "Most reefs lie between 30°N and 30°S: Indian Ocean, western Pacific, Caribbean Sea."], ["Cold currents & river gaps", "Cold currents (Humboldt, Benguela) and muddy fresh rivers (Amazon, Ganges) create reef gaps."], ["Bermuda (anomaly)", "Coral grows at 32°N as the warm Gulf Stream keeps seas above 18 °C."], ["Coral Triangle", "Richest reef region holding roughly three-quarters (about 600) of hard coral species."], ["Singapore's reefs", "Over 250 hard coral species survive around Southern Islands despite roughly 60% reclamation loss."]],
      qs: [
        { q: "Why is Bermuda (at 32°N) an anomaly that still grows coral reefs outside the usual 30°N–30°S belt?", o: ["Large rivers near Bermuda supply fresh water and rich nutrients for coral growth", "The cold Humboldt Current flows past Bermuda and keeps its water clear", "The warm Gulf Stream keeps its winter sea temperatures above 18 °C", "Corals at 32°N do not need warm water as long as the sea is deep"], a: 2, e: "Water temperature matters more than latitude: the warm Gulf Stream keeps Bermuda's winter sea temperatures above the 18 °C minimum." },
        { q: "A survey team tests four coastal sites for reef growth. Which site meets coral's growth conditions?", o: ["25–28 °C, clear salty water, 12 m deep, hard rocky seabed", "14–22 °C, clear salty water, 8 m deep, hard rocky seabed", "26–29 °C, muddy fresh water near a river mouth, 5 m deep", "24–28 °C, clear salty water, 60 m deep, soft muddy seabed"], a: 0, e: "Coral needs warm (18–29 °C), clear, salty, sunlit water (top 25 m) and a hard surface; the other sites are too cold, too muddy and fresh, or too deep and soft." }
      ]
    },
    value: {
      title: "Why reefs matter",
      words: [["Biodiversity", "Under 1% of the sea floor supports about 25% of all marine species."], ["Producers", "Food-makers powered by sunlight in reef food webs: zooxanthellae, seaweed, and phytoplankton."], ["Parrotfish", "Grazers that keep seaweed off coral and crunch coral into white beach sand."], ["Coastal protection", "Healthy reefs absorb up to 97% of wave energy, sheltering coasts like the Maldives."], ["FACTS (human value)", "Half a billion people rely on reefs: Food, Animals, Coastal protection, Tourism, Science/medicine."], ["Sisters' Islands Marine Park", "Singapore's 40-hectare marine park (opened 2014) protecting coral, giant clams, and young fish."]],
      qs: [
        { q: "Roughly what share of the sea floor do coral reefs cover, and what share of marine species do they support?", o: ["About 25% of the sea floor, supporting less than 1% of marine species", "Less than 1% of the sea floor, supporting about 25% of marine species", "About 10% of the sea floor, supporting about 10% of marine species", "About 3% of the sea floor, supporting up to 97% of marine species"], a: 1, e: "Coral reefs cover less than 1% of the sea floor yet support about 25% of all marine species, earning the name 'rainforests of the sea'." },
        { q: "A storm wave hits a healthy coral reef with 250 units of energy. If the reef absorbs 97% of wave energy, how many units reach the shore?", o: ["242.5 units", "97 units", "75 units", "7.5 units"], a: 3, e: "Only 3% of wave energy gets past a healthy reef (100% − 97% = 3%), and 0.03 × 250 = 7.5 units." }
      ]
    },
    bleaching: {
      title: "Coral bleaching & climate change",
      words: [["Coral bleaching", "Stressed coral expels zooxanthellae and turns white; still alive, recovering if water cools fast."], ["Marine heatwave", "Sea water ≥ 1 °C above normal summer maximum for weeks, triggering mass bleaching."], ["Degree Heating Weeks (DHW)", "Total (°C above summer max × weeks): about 4 bleaches, 8+ brings widespread death."], ["Fourth global bleaching event", "Declared April 2024 (NOAA/ICRI); bleaching heat reached over 80% of reefs by 2025."], ["Ocean acidification", "CO₂ forms carbonic acid (pH 8.2 → 8.1), reducing carbonate needed for coral skeletons."], ["Percentage decrease", "Change ÷ original × 100, different from simply subtracting percentage points."]],
      qs: [
        { q: "What happens during ocean acidification, and how does it affect coral reefs?", o: ["Sea water turns strongly acidic below pH 7, instantly dissolving living coral tissue", "Absorbed CO₂ forms weak carbonic acid (pH 8.2 to 8.1), leaving less carbonate so skeletons grow weaker", "Stressed coral expels its zooxanthellae, turning the water slightly more alkaline", "Marine heatwaves boil away carbonate ions while keeping sea-water pH unchanged at 8.2"], a: 1, e: "The ocean absorbs about a quarter of human CO₂, forming weak carbonic acid; pH fell from 8.2 to 8.1 (still alkaline, yet 30% more acidic), leaving less carbonate for skeletons." },
        { q: "A reef's normal summer maximum is 28 °C. In a marine heatwave, the sea stays at 29.5 °C for 4 weeks and then 29 °C for 3 weeks. What is the DHW total and likely effect?", o: ["7 DHW — below 8 DHW, so widespread coral death is unlikely", "2.5 DHW — below 4 DHW, so significant bleaching is unlikely", "9 DHW — above 8 DHW, so widespread bleaching and coral death are likely", "9 DHW — below the 10 DHW threshold, so coral will not bleach"], a: 2, e: "DHW = (1.5 °C × 4 weeks) + (1 °C × 3 weeks) = 6 + 3 = 9 DHW, which is above 8 DHW, so widespread bleaching and coral death are likely." }
      ]
    },
    local: {
      title: "Local threats & combined stresses",
      words: [["River plumes (farm run-off)", "Rain washes farm sediment and fertiliser offshore, clouding water and feeding coral-shading seaweed."], ["Crown-of-thorns starfish", "Native spiny coral-eating starfish; nutrient run-off feeds larvae, causing reef-stripping outbreaks."], ["Blast & cyanide fishing", "Illegal bombs smash coral into rubble; cyanide poison catches live fish and kills coral."], ["Dredging & reclamation", "Coastal works that stir up sediment and bury reefs, as happened in Singapore."], ["Local vs global threats", "Local pressures (sewage, blast fishing, anchors) differ from global warming and acidification."], ["Combined stresses", "Multiple threats hitting together cut recovery; reefs need local care and global emission cuts."]],
      qs: [
        { q: "Which statement accurately describes crown-of-thorns starfish on Indo-Pacific coral reefs?", o: ["They are an invasive alien species accidentally introduced by tourist boats", "They protect coral reefs by eating fast-growing seaweed off the reef", "They only appear after blast fishing turns hard coral into rubble", "They are a native coral-eating species whose outbreaks increase when nutrient run-off feeds their larvae"], a: 3, e: "Crown-of-thorns starfish are native to the Indo-Pacific, not invasive, but extra nutrients feed plankton eaten by their larvae, driving outbreaks that strip reefs." },
        { q: "A local government stops blast fishing, treats sewage properly, and bans careless boat anchoring. Which threats has it tackled, and what can it NOT stop on its own?", o: ["It tackled local human threats, but cannot alone stop global human threats such as marine heatwaves and ocean acidification", "It tackled global human threats, so mass coral bleaching will stop even if global CO₂ emissions keep rising", "It tackled natural threats such as cyclones and El Niño, leaving local human threats untouched", "It stopped ocean acidification, because sewage and anchors are the main cause of falling sea-water pH"], a: 0, e: "Blast fishing, sewage, and careless anchoring are local human threats, whereas marine heatwaves and ocean acidification need global emission cuts." }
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
