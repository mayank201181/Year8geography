/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Great Barrier Reef", "Protected marine park of about 344,000 km², facing both local and planet-wide threats."], ["Economic stake", "About 64,000 jobs and roughly A$6.4 billion a year depend on reef use."], ["Marine Park map key", "Needed to read rules for green, pink, yellow, and blue zones."], ["Local vs global threats", "Core challenge: protecting the Great Barrier Reef when its biggest threat is planet-wide."]],
      qs: [
        { q: "According to the opening challenge, what would be threatened if every boat, fisher, and tourist were banned from the Great Barrier Reef?", o: ["About 6,400 jobs and roughly A$640 million a year", "About 344,000 jobs and roughly A$3.4 billion a year", "About 64,000 jobs and roughly A$6.4 billion a year", "Only a small number of seasonal fishing boats"], a: 2, e: "Banning every boat, fisher, and tourist would threaten about 64,000 jobs and roughly A$6.4 billion a year." },
        { q: "A student proposes solving all threats to the Great Barrier Reef by banning every tourist, boat, and fisher. Which objection best matches the opening puzzle?", o: ["It threatens about 64,000 jobs and roughly A$6.4 billion a year while still leaving planet-wide threats unsolved.", "It would shrink the Marine Park's area from 344,000 km² to less than 10,000 km².", "It solves planet-wide threats completely, leaving only the missing map key to fix.", "It is unnecessary because the reef faces no threats from outside the local area."], a: 0, e: "A total human ban jeopardises about 64,000 jobs and roughly A$6.4 billion a year and still cannot stop the reef's biggest planet-wide threat." }
      ]
    },
    gbr: {
      title: "The Great Barrier Reef & stakeholders",
      words: [["Great Barrier Reef (GBR)", "About 2,300 km chain of about 2,900 reefs in the Coral Sea, north-east Queensland."], ["World Heritage Site", "Place of outstanding global value listed by UNESCO; GBR listed in 1981."], ["SEE (Social, Economic, Environmental)", "Framework for reef value: Traditional Owners, tourism jobs, biodiversity, and coastal protection."], ["Multiplier effect", "Tourist spending supports businesses and local wages, keeping towns like Cairns thriving."], ["Traditional Owners", "Over 70 Aboriginal and Torres Strait Islander groups caring for Sea Country."], ["Stakeholder", "Any person or group with an interest in a place, often with clashing goals."]],
      qs: [
        { q: "Which statement accurately gives the Great Barrier Reef's location, structure, and key protection dates?", o: ["One continuous reef off western Australia; Marine Park in 1981 and World Heritage Site in 1975.", "About 2,900 reefs in the Coral Sea off north-east Queensland; Marine Park in 1975 and UNESCO World Heritage Site in 1981.", "About 900 reefs off south-east Queensland south of the Tropic of Capricorn; Marine Park in 2017.", "About 2,300 reefs in the Tasman Sea off Queensland; protected by UNESCO in 1975."], a: 1, e: "The GBR is an about 2,300 km chain of about 2,900 reefs in the Coral Sea off north-east Queensland, protected as a Marine Park in 1975 and listed by UNESCO in 1981." },
        { q: "A town like Cairns depends on dive tourism, while inland sugar-cane farmers want higher yields using more fertiliser. Which stakeholder conflict does this illustrate?", o: ["Inland farmers are not reef stakeholders because only boat users can affect coral.", "The conflict is purely social and has no economic or environmental impact on the reef.", "Tourism operators want more fertiliser and soil washed onto coral to reduce ocean waves.", "Farm fertiliser and soil can wash onto coral, damaging the healthy reefs that tourism businesses and local jobs depend on."], a: 3, e: "Sugar-cane and cattle farmers are stakeholders because fertiliser and soil wash onto coral, threatening the reef tourism and multiplier effect keeping towns like Cairns thriving." }
      ]
    },
    zoning: {
      title: "Zoning the Marine Park",
      words: [["GBRMPA", "Great Barrier Reef Marine Park Authority (1975), managing the park with Queensland."], ["Zoning", "Dividing the Marine Park into colour-coded areas with different rules for activities."], ["Green (no-take) zone", "Marine National Park (about 33% since 2004): no fishing or collecting, but snorkelling allowed."], ["Pink (Preservation) zone", "Strictly protected zone where no entry at all is allowed without a permit."], ["2004 rezoning", "Expanded green no-take zones from about 4.5% to about 33% (about 114,000 km²)."], ["Spillover", "Protected fish larvae drift out of no-take zones to restock nearby fished areas."]],
      qs: [
        { q: "In the Great Barrier Reef Marine Park zoning system, what is the rule for a green (Marine National Park) zone?", o: ["No entry at all without a special permit, even for swimmers and boats.", "Limited fishing using one line and one hook is allowed.", "No fishing or collecting is allowed, but boating, swimming, snorkelling, and diving are permitted.", "Most reasonable uses are allowed, including sea-bed trawling and shipping."], a: 2, e: "Green ('no-take') zones ban fishing and collecting ('Grab nothing') while allowing swimming, snorkelling, diving, and boating; pink zones ban entry without a permit." },
        { q: "Without a special permit, a family hires a boat to snorkel in the morning and fish with one line and one hook in the afternoon. Which plan follows GBRMPA zoning rules?", o: ["Snorkel in a pink zone, then line-fish in a green zone.", "Snorkel in a green zone, then line-fish in a yellow zone.", "Snorkel in a yellow zone, then line-fish in a green zone.", "Snorkel in a dark blue zone, then trawl the sea bed in the same dark blue zone."], a: 1, e: "Green zones allow snorkelling (never fishing) and yellow Conservation Park zones allow one-line, one-hook fishing, whereas pink requires a permit to enter and dark blue bans trawling." }
      ]
    },
    toolkit: {
      title: "Management toolkit",
      words: [["Crown-of-thorns starfish", "Coral-eating starfish culled by divers injecting single doses of bile salts or vinegar."], ["Catchment", "Area of land drained by rivers where farm run-off flows toward the reef."], ["Farm run-off", "Fertiliser, pesticides, and soil washing off farms, muddying seas and boosting starfish larvae."], ["Tourism permits & moorings", "GBRMPA permits, Environmental Management Charge, anchor-free moorings, and Eye on the Reef monitoring."], ["Reef 2050 Plan", "Joint 2015 (updated 2021) sustainability plan setting targets and banning park dredge-spoil dumping."], ["Coral restoration", "Nurseries, 'coral IVF' larvae release, and heat-tolerant corals; tiny compared with 344,000 km²."]],
      qs: [
        { q: "How do trained divers control outbreaks of coral-eating crown-of-thorns starfish on high-value Great Barrier Reef sites?", o: ["By giving each starfish a single injection of bile salts or vinegar, killing it without harming coral.", "By spraying agricultural pesticides over the affected coral reefs.", "By releasing collected coral spawn ('coral IVF') onto the starfish to drive them away.", "By dumping port dredge spoil inside the Marine Park to bury the starfish."], a: 0, e: "Trained divers inject each crown-of-thorns starfish once with bile salts or vinegar, killing the starfish while sparing living coral on key tourism and larvae-supplying reefs." },
        { q: "Queensland's 2019 reef protection rules and support for sugar-cane, banana, and cattle farms in river catchments cut fertiliser use, keep soil covered, and restore wetlands. How does this also help curb crown-of-thorns starfish outbreaks?", o: ["Restored wetlands trap adult crown-of-thorns starfish swimming upriver onto farms.", "Less soil run-off prevents tour boats from dropping anchors on living coral.", "Cutting farm fertiliser bans port dredge spoil from being dumped inside the Marine Park.", "Less fertiliser run-off feeds less plankton, so fewer crown-of-thorns starfish larvae survive."], a: 3, e: "Fertiliser run-off from river catchments feeds plankton that boosts starfish larvae survival, so cutting fertiliser and filtering water through wetlands helps reduce outbreaks." }
      ]
    },
    evaluate: {
      title: "Is management working?",
      words: [["Coral bleaching", "Overheated corals expel zooxanthellae algae and turn white; stressed, starving, not dead yet."], ["Local vs global threats", "Local (overfishing, run-off, starfish) are manageable nationally; global (warming, acidification) need world action."], ["Ocean acidification", "Global threat caused as seawater absorbs CO₂, harming reefs beyond local park rules."], ["Resilience", "A reef's ability to recover after disturbance; local care builds resilience, 'buying time'."], ["Sustainable management", "Meeting today's needs without harming the reef for future generations."], ["Qualified verdict", "Balanced evaluation: largely successful locally, yet only partly successful without global climate action."]],
      qs: [
        { q: "What happens during coral bleaching when sea water stays at least 1 °C above the normal summer maximum for weeks?", o: ["Corals instantly die and turn to bare rock with no chance of recovery even if water cools.", "Corals expel their zooxanthellae algae and turn white — stressed and starving, but not dead yet.", "Corals absorb extra CO₂ from the sea to cool themselves back down.", "Corals move out of fished zones into cooler green no-take zones."], a: 1, e: "Overheated corals expel zooxanthellae algae and turn white; they are stressed and starving, not dead yet, and can recover if water cools quickly enough." },
        { q: "A headline claims: 'Six mass bleaching events from 2016 to 2025 prove Great Barrier Reef management has completely failed.' Which response best applies this scene's evidence?", o: ["Agree completely, because UNESCO officially listed the reef as 'World Heritage in Danger' in 2021.", "Disagree completely, because green no-take zones stop warm ocean water from entering protected reefs.", "Give a qualified verdict: management is largely successful locally and builds resilience, yet cannot stop global warming alone.", "Agree completely, because coral trout populations and north/central coral cover declined every year without exception."], a: 2, e: "Management works well against local threats (more coral trout in green zones, starfish culling) and builds resilience, but global warming drives bleaching — and UNESCO has not listed the reef 'in danger' so far." }
      ]
    },
    singapore: {
      title: "Protecting reefs closer to home",
      words: [["Sisters' Islands Marine Park", "Singapore's first marine park (2014, about 40 hectares), managed by NParks with collecting banned."], ["Land reclamation", "Grew Singapore by roughly a quarter since the 1960s, losing about 60% of original reef."], ["Coral gardening", "Collect fragments, grow on raised nursery frames, transplant onto rock, and monitor survival."], ["NParks 2024 coral plan", "Initiative aiming to plant about 100,000 corals over roughly ten years in Singapore."], ["Survival percentage", "Survivors divided by starting total times 100, not the percentage that died."], ["Three scales of action", "Protect coral on the reef, pick sustainable seafood at home, cut emissions globally."]],
      qs: [
        { q: "Which sequence shows the four steps of coral gardening used by NParks in Singapore?", o: ["Collect broken or rescued fragments → grow on raised nursery frames → transplant onto rock → monitor", "Monitor wild reefs → transplant loose fragments onto bare rock → collect survivors → grow in nurseries", "Grow coral on raised nursery frames → collect broken fragments → monitor → reclaim surrounding sea bed", "Transplant broken fragments directly onto sand → grow in nurseries → collect polyps → ban guided walks"], a: 0, e: "Coral gardening follows four steps: collect broken or rescued fragments, grow them on raised nursery frames in clean sunlit water, transplant onto rock, and monitor survival." },
        { q: "A student in Singapore wants to act at the global scale to tackle the root cause of coral bleaching. Which action fits that scale?", o: ["Staying on guided trails and keeping fins up while visiting Sisters' Islands.", "Encouraging family who eat seafood to pick sustainably certified fish at home.", "Choosing dive boat operators that use moorings instead of dropping anchors.", "Walking, taking the MRT, and switching off unused air-con to cut emissions."], a: 3, e: "Walking, taking the MRT, and switching off spare air-con cut emissions globally to tackle warming and bleaching, while mooring boats and keeping fins up act on the reef and sustainable seafood acts at home." }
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
