/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Extreme environments", "Earth's harshest places (deserts, polar regions, high mountains) where survival is challenging."], ["Exam answer chain", "Structure answers as: feature, how it works, challenge beaten, and survival."], ["Arctic vs Antarctica", "Polar bears live north in the Arctic; emperor penguins live south in Antarctica."], ["Fennec vs Arctic fox", "Sahara fennec fox has 15 cm ears; Arctic fox has tiny rounded ears."]],
      qs: [
        { q: "Why do polar bears never hunt emperor penguins in the wild?", o: ["Emperor penguins swim too fast for polar bears to catch", "Polar bears live in the Arctic (north) and emperor penguins live in Antarctica (south)", "Polar bears only hunt during summer when emperor penguins stay inland", "Emperor penguins live in high mountains rather than polar regions"], a: 1, e: "Polar bears live in the northern Arctic while emperor penguins live in southern Antarctica, so they never meet." },
        { q: "A student writes only: 'The Sahara fennec fox has 15 cm ears.' Using Compass's exam answer chain, what is missing?", o: ["The fox's Latin species name and exact adult body weight", "A second desert animal to compare it with in the same sentence", "How the feature works, the challenge it beats, and how it aids survival", "Only the continent where the Sahara Desert is located"], a: 2, e: "Naming a feature alone is incomplete; exam answers must link feature, how it works, challenge, and survival." }
      ]
    },
    basics: {
      title: "What is an adaptation?",
      words: [["Adaptation", "Inherited feature helping a living thing survive and reproduce in its environment."], ["Natural selection", "Generations passing helpful inherited traits on; an animal cannot decide to adapt."], ["Structural adaptation", "A body part an organism has, such as spines or polar bear blubber."], ["Behavioural adaptation", "An action an organism does, such as huddling or hunting at night."], ["Physiological adaptation", "An internal body process, such as concentrated urine or night-opening pores."], ["Surface area", "Large thin body parts lose heat fast; small compact shapes keep heat in."]],
      qs: [
        { q: "How do adaptations develop in a species?", o: ["Helpful inherited features are passed on over many generations by natural selection", "Individual animals decide to grow useful features during their own lifetime", "Parents teach young animals how to change their body parts after birth", "Organisms copy structural features from neighbouring species in the same habitat"], a: 0, e: "Adaptations are inherited features built up over many generations by natural selection; individuals cannot decide to adapt." },
        { q: "Using the 'Has, Does, Inside' rule, how should you classify (1) mangrove pneumatophores (breathing roots) at Sungei Buloh and (2) camel dry dung?", o: ["(1) Behavioural; (2) Structural", "(1) Structural; (2) Behavioural", "(1) Physiological; (2) Structural", "(1) Structural; (2) Physiological"], a: 3, e: "Pneumatophores are roots the mangrove has (structural), whereas producing dry dung is a process inside the camel's body (physiological)." }
      ]
    },
    desertplants: {
      title: "Desert plants & water",
      words: [["Desert", "Area with under 250 mm annual rain; not always hot (e.g. Gobi, Antarctica)."], ["Transpiration", "Loss of water vapour from a plant, mainly through tiny pores called stomata."], ["Cactus spines", "Modified leaves: tiny surface area cuts transpiration; spines also shade stems and deter animals."], ["Waxy cuticle", "Thick, waxy waterproof skin sealing a cactus stem to reduce water loss."], ["Shallow vs tap roots", "Wide shallow roots grab rain fast; deep tap roots (like mesquite) reach underground water."], ["Ephemeral plants", "Plants waiting as dormant seeds, then flowering and seeding within weeks of rain."]],
      qs: [
        { q: "What are a saguaro cactus's spines really, and which part of the plant carries out photosynthesis?", o: ["Spines are dried roots, and the waxy cuticle carries out photosynthesis", "Spines are modified leaves, and the green stem carries out photosynthesis", "Spines are hardened flowers, and shallow roots carry out photosynthesis", "Spines are thin stems, and deep tap roots carry out photosynthesis"], a: 1, e: "Cactus spines are modified leaves with minimal surface area to cut water loss, while the green stem photosynthesises." },
        { q: "After a brief rainstorm in the Sonoran Desert, which pair of saguaro cactus adaptations lets it 'Get it' and 'Store it' before the rain evaporates?", o: ["Deep tap roots reaching underground rocks and thick spines holding rainwater inside", "Stomata opening during hot afternoons and broad leaves funnelling rain downward", "Wide, shallow roots absorbing surface rain fast and a pleated stem swelling to hold hundreds of litres", "A waxy cuticle absorbing surface water and dormant seeds storing water underground"], a: 2, e: "Wide, shallow roots grab rare rain before evaporation ('Get it'), and the accordion-pleated stem swells to store hundreds of litres ('Store it')." }
      ]
    },
    desertanimals: {
      title: "Desert animals & myths",
      words: [["Camel's hump", "Stores fat for energy when food is scarce, not water; helps heat escape elsewhere."], ["Camel water tolerance", "Survives losing 25% of body mass as water; drinks over 100 litres rapidly."], ["Nocturnal", "Active at night and resting by day to avoid intense daytime desert heat."], ["Fennec fox", "Sahara fox with huge ears, furry soles, nocturnal habits, and water from food."], ["Kangaroo rat", "North American desert rodent getting water from seeds, making concentrated urine, and burrowing."], ["Fog-basking beetle", "Namib Desert beetle catching sea fog on its bumpy back and tilting to drink."]],
      qs: [
        { q: "What does a one-humped camel's hump actually store, and how does keeping it in one place help in hot deserts?", o: ["Liquid water that cools the camel's blood as it evaporates during midday heat", "Salt reserves that pull overnight dew directly from dry desert air", "Trapped air pockets that insulate the camel's ribs from hot sandstorms", "Fat for energy when food is scarce, letting heat escape from the rest of the body"], a: 3, e: "A camel's hump is 'a lunchbox, not a water bottle': it stores fat for energy while allowing heat to escape elsewhere." },
        { q: "A camel can survive losing 25% of its body mass as water. If a 480 kg camel loses 25% of its body mass on a desert journey, how much water has it lost?", o: ["120 kg (about 120 litres)", "25 kg (about 25 litres)", "150 kg (about 150 litres)", "240 kg (about 240 litres)"], a: 0, e: "25% equals 0.25, so 0.25 × 480 kg = 120 kg (about 120 litres) of water." }
      ]
    },
    polar: {
      title: "Surviving the cold",
      words: [["Insulation & blubber", "Fur, feathers, trapped air, and fat (up to 10 cm blubber) slowing heat loss."], ["Polar bear coat", "Black skin under dense underfur and translucent hollow guard hairs scattering light like snow."], ["Huddling", "Emperor penguins pack together and rotate turns; centre exceeds 20 °C during winter."], ["Counter-current heat exchange", "Warm outgoing blood warms returning cold blood, keeping heat inside the core."], ["Permafrost", "Ground frozen for at least two straight years, limiting tundra plants to shallow roots."], ["Krill", "Shrimp-like crustaceans (5–6 cm) eating phytoplankton; key food link for Antarctic wildlife."]],
      qs: [
        { q: "Which statement accurately describes a polar bear's skin, fur, and heat-keeping mechanism?", o: ["White skin under solid white hairs that absorb sunlight like solar panels", "Black skin under hollow hairs piping sunlight downward like fibre-optic cables", "Black skin under translucent light-scattering hairs, insulated by dense underfur and blubber", "Grey skin under seasonal fur that turns white in winter and brown-grey in summer"], a: 2, e: "Polar bears have black skin and translucent hollow guard hairs scattering light like snow; dense air-trapping underfur and up to 10 cm of blubber insulate them." },
        { q: "In the Antarctic food chain 'phytoplankton → krill → Adélie penguin → leopard seal → orca', what is the most likely effect on leopard seals if krill numbers fall sharply?", o: ["Leopard seal numbers stay stable because Adélie penguins can switch directly to eating phytoplankton", "Leopard seal numbers likely fall because fewer krill leaves less food for Adélie penguins, reducing seal prey", "Leopard seal numbers rise because fewer krill immediately removes all orcas from Antarctica", "Leopard seals are unaffected because they sit two steps above krill in the food chain"], a: 1, e: "Energy flows from krill to Adélie penguins to leopard seals, so fewer krill means fewer penguins and less food for leopard seals." }
      ]
    },
    mountains: {
      title: "Surviving high altitude",
      words: [["Hypoxia", "Too little oxygen reaching tissues because lower air pressure means less oxygen per breath."], ["Temperature & altitude", "Temperature falls by about 6.5 °C for every 1,000 m of height gained."], ["Cushion plants", "Low, tight alpine domes letting wind glide over and trapping warm air inside."], ["Altitude sickness", "Headache, nausea, and dizziness from fast climbs above 2,500 m; cure: go down."], ["Acclimatisation", "Temporary adjustment over weeks (extra red blood cells) to high altitude; not inherited."], ["EPAS1 & haemoglobin", "Inherited traits: EPAS1 gene variant in Tibetans and Sherpa; extra haemoglobin in Andean peoples."]],
      qs: [
        { q: "Why do climbers on Mount Everest (8,849 m) suffer hypoxia even though the air is still about 21% oxygen?", o: ["Extreme cold freezes oxygen molecules so human lungs cannot absorb them", "Intense UV radiation destroys oxygen inside human blood above 5,500 m", "Climbing quickly causes red blood cells to disappear above 2,500 m", "Air pressure drops to about 33% of sea level, giving far less oxygen per breath"], a: 3, e: "Air stays 21% oxygen at altitude, but air pressure falls to about 33% on Everest, so each breath contains far fewer oxygen molecules." },
        { q: "If the temperature at sea level is 20 °C and temperature falls by 6.5 °C for every 1,000 m climbed, what temperature would you expect at 4,000 m?", o: ["−6 °C", "6 °C", "13.5 °C", "−26 °C"], a: 0, e: "At 4,000 m (4 km up), temperature drops by 4 × 6.5 = 26 °C, so 20 − 26 = −6 °C (do not lose the minus sign)." }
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
