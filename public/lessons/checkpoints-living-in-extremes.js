/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Desert", "Place with very low precipitation, not necessarily hot; Antarctica is Earth's largest."], ["Piles", "Supports lifting a heated building off frozen ground to prevent sinking and cracking."], ["Three layers", "Layered clothing system worn instead of sweaty cotton on a polar trek."], ["Risk assessment", "Pre-trip safety check needed alongside a map and compass before a trek."]],
      qs: [
        { q: "Which statement about Antarctica is correct?", o: ["It has polar bears, permanent towns, and no rules", "It cannot be a desert because deserts are always hot", "It is Earth's largest desert with no polar bears or permanent towns", "It has permanent towns and rules, but no polar bears"], a: 2, e: "A desert is defined by very low precipitation, not heat, so Antarctica is Earth's largest desert and has no polar bears or permanent towns." },
        { q: "Before a cold polar trek, Sam packs a cotton T-shirt and skips checking hazards because he has a phone. What should he change?", o: ["Swap cotton for three layers and bring a map, compass, and risk assessment", "Wear two cotton T-shirts for warmth and navigate using memory", "Keep the cotton T-shirt and skip the risk assessment to save time", "Wear one thick cotton coat and bring only a map"], a: 0, e: "Sweaty cotton should be swapped for three layers, and a polar trek needs a map, compass, and risk assessment." }
      ]
    },
    living: {
      title: "Difficulties & permafrost",
      words: [["Extreme environment", "Place where temperature, rainfall, altitude, or wind makes survival very difficult."], ["Permafrost", "Ground that stays frozen solid for at least two consecutive years."], ["Active layer", "Top soil layer above permafrost that thaws each summer and refreezes in winter."], ["Hypothermia", "Dangerous drop in human body core temperature below 35 °C."], ["Altitude sickness", "Illness caused by low oxygen at high altitude, often above 2,500 m."], ["Diurnal temperature range", "Difference between the highest and lowest temperature in a single day."]],
      qs: [
        { q: "What is permafrost, and how do engineers in Iqaluit protect buildings on it?", o: ["Soil frozen for one winter; engineers heat the ground so water drains away", "Ground frozen for at least two years; buildings stand on deep piles with an air gap", "The summer-thawing top soil; buildings sit flat on thick concrete slabs", "Ground frozen only above 2,500 m; pipes are buried deep underground"], a: 1, e: "Permafrost stays frozen for at least two years, so Iqaluit buildings stand on deep piles leaving a cold air gap underneath." },
        { q: "An Arctic weather station records a daily maximum of −8 °C and a minimum of −25 °C. What is the diurnal temperature range?", o: ["33 °C", "−17 °C", "−33 °C", "17 °C"], a: 3, e: "Diurnal range = highest − lowest = −8 − (−25) = −8 + 25 = 17 °C, not 33 °C." }
      ]
    },
    adapt: {
      title: "Indigenous & modern adaptations",
      words: [["Indigenous knowledge", "Skilled, low-energy adaptations built over generations by working with the environment."], ["Inuit", "Arctic peoples (Canada, Greenland, Alaska) skilled in hunting, skin clothing, and igloos."], ["Bedouin and Tuareg", "Nomadic Arabian and Saharan herders moving camels and goats between oases in loose robes."], ["Sherpa", "Khumbu valley people adapted to thin air who farm, herd yaks, and guide."], ["Desalination", "Removing salt from seawater, usually via reverse-osmosis membranes, for drinking water."], ["Tagelmust", "Traditional veil worn by Tuareg men to protect against desert sun and sand."]],
      qs: [
        { q: "Which pairing correctly matches an indigenous group to its environment and traditional adaptation?", o: ["Inuit (Sahara) — nomadic camel herding and wearing the tagelmust veil", "Sherpa (Arctic) — hunting seals and building temporary snow-block igloos", "Bedouin and Tuareg (Arabia and Sahara) — nomadic herding with loose robes that trap an air buffer", "Inuit (Khumbu valley) — growing potatoes and barley and herding yaks"], a: 2, e: "Bedouin and Tuareg are nomadic desert herders whose loose robes trap an air buffer; Inuit live in the Arctic and Sherpa live in Nepal's Khumbu valley." },
        { q: "A coastal desert city with summer highs over 40 °C relies on reverse-osmosis desalination and air-conditioning to support a large population. What is the key trade-off of this modern approach?", o: ["It removes salt from freshwater rivers instead of seawater", "It lets more people live there, but requires huge energy and money and can fail", "It uses low-energy indigenous knowledge that works with the environment without supplies", "It works only in Arctic towns that also use triple glazing and piles"], a: 1, e: "Modern technology such as desalination and air-conditioning lets more people live in extremes, but costs huge energy and money and can fail." }
      ]
    },
    everest: {
      title: "Extreme tourism on Everest",
      words: [["Sagarmatha National Park", "UNESCO World Heritage Site (1979) in Nepal containing Everest (8,849 m)."], ["Numbers times behaviour", "Judging total impact by visitor count and actions; trekkers drive most Khumbu impacts."], ["SEE framework", "Sorting tourism impacts into Social, Economic, and Environmental, both positive and negative."], ["Leakage", "When tourist money flows out of the local area to outside companies."], ["Carrying capacity", "Maximum visitors a place can take before damage or a spoiled experience."], ["8 kg rubbish rule", "Since 2014, expeditions forfeit a US$4,000 deposit unless each climber brings down 8 kg."]],
      qs: [
        { q: "What does 'leakage' mean in the context of Everest tourism?", o: ["Rubbish and human waste spreading down glaciers as snow melts", "Oxygen escaping from empty cylinders left near the summit", "Trekkers stepping off the Base Camp trail and causing soil erosion", "Tourist money flowing out of the local area to foreign or Kathmandu-based tour firms"], a: 3, e: "Leakage is when tourist spending leaves the local area and goes to outside companies, such as foreign or Kathmandu-based tour firms." },
        { q: "Under Everest's 2014 rubbish rule, each climber must bring down at least 8 kg of rubbish. If 475 climbers each bring down the minimum, how much rubbish is collected?", o: ["380 kg (0.38 tonnes)", "3,800 kg (38 tonnes)", "3,800 kg (3.8 tonnes)", "483 kg (0.483 tonnes)"], a: 2, e: "Multiply climbers by 8 kg: 475 × 8 = 3,800 kg, then divide by 1,000 to convert to tonnes: 3.8 tonnes." }
      ]
    },
    antarctica: {
      title: "Positive tourism in Antarctica?",
      words: [["Antarctic Treaty", "Signed 1959, in force 1961; peace and science only, with territorial claims frozen."], ["Madrid Protocol", "Agreed 1991, in force 1998; bans mining and makes environmental protection compulsory."], ["IAATO", "Voluntary tour operators' body (1991): max 100 ashore, ships over 500 cruise only."], ["Biosecurity", "Measures like scrubbing boots and vacuuming bags to stop alien seeds and diseases."], ["Ambassador effect", "Visitors who experience Antarctica return home as champions for protecting it."], ["Port Lockroy", "Restored British base and post office where tourist spending funds heritage conservation."]],
      qs: [
        { q: "When was the Antarctic Treaty signed and brought into force, and what did the 1991 Madrid Protocol add?", o: ["Signed 1959, in force 1961 for peace and science; Madrid Protocol banned mining and mandated protection", "Signed 1961, in force 1991 to allow mining; Madrid Protocol set up permanent research towns", "Signed 1991, in force 1998 for tourism only; Madrid Protocol ended frozen territorial claims", "Signed 1959, in force 1961 by IAATO; Madrid Protocol banned all tourist ships from landing"], a: 0, e: "The Antarctic Treaty (signed 1959, in force 1961) reserves Antarctica for peace and science, and the 1991 Madrid Protocol bans mining and mandates protection." },
        { q: "A ship carrying 250 passengers wants to land everyone at one Antarctic site under IAATO rules. Can it land, and what is the fewest separate landing groups needed?", o: ["No — ships with over 100 passengers may only cruise", "Yes — at least 3 landing groups (250 ÷ 100 rounds up)", "Yes — at least 2 landing groups (250 ÷ 100 rounds down)", "Yes — 1 landing group of 250 with 5 guides ashore"], a: 1, e: "Ships with 500 or fewer passengers may land, and at most 100 may be ashore at once, so 250 ÷ 100 = 2.5 rounds up to 3 groups." }
      ]
    },
    expedition: {
      title: "Planning a safe expedition",
      words: [["Acclimatisation", "Gradually adjusting to lower oxygen by gaining height slowly with rest days."], ["Three-layer system", "Base wicks sweat, mid layer traps warm air, shell blocks wind and rain."], ["Cotton kills", "Wet cotton traps sweat, and water conducts heat 25 times faster than air."], ["COLD mnemonic", "Stay warm: Clean clothing, avoid Overheating, wear Loose Layers, keep Dry."], ["Risk score", "Likelihood multiplied by severity (each 1–5) to prioritise hazards and plan controls."], ["Leave No Trace", "Seven minimum-impact principles including packing waste out and respecting wildlife."]],
      qs: [
        { q: "Why do expedition guides say 'cotton kills' and recommend the three-layer system ('Wick, Warm, Weather') instead?", o: ["Wet cotton holds sweat, and water conducts heat 25 times faster than air, while layers wick sweat, trap warm air, and block weather", "Cotton blocks wind too tightly and causes sunburn, while layers hold sweat next to the skin to keep you warm", "Dry cotton freezes solid below 0 °C and cracks, while one thick waterproof shell replaces base and mid layers", "Wet cotton insulates 25 times better than fleece, while layers only matter when climbing above 5,000 m"], a: 0, e: "Wet cotton traps sweat and water conducts heat 25 times faster than air; three layers wick sweat, trap warm air, and block wind and rain." },
        { q: "Temperature falls about 6.5 °C per 1,000 m climbed. If a mountain camp at 2,800 m is 11 °C, what is the estimated temperature at 5,800 m?", o: ["30.5 °C", "4.5 °C", "8.5 °C", "−8.5 °C"], a: 3, e: "Climbing 3,000 m (5,800 − 2,800) lowers temperature by 3 × 6.5 = 19.5 °C, so 11 − 19.5 = −8.5 °C." }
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
