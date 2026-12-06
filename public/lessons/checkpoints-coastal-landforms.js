/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Erosion", "The sea wearing rock away and removing it."], ["Transportation", "The sea moving eroded sediment along the coast."], ["Deposition", "The sea dropping sediment it has been carrying."]],
      qs: [
        { q: "Which coastal process involves the sea dropping sediment it has carried?", o: ["Erosion", "Transportation", "Deposition", "Backwash"], a: 2, e: "Deposition is the sea dropping sediment, while erosion wears rock away and transportation moves sediment." },
        { q: "Waves break rock off a Dorset cliff, carry the pebbles down the shore, and leave them on a sheltered beach. Which order of processes happened?", o: ["Erosion → transportation → deposition", "Deposition → erosion → transportation", "Transportation → deposition → erosion", "Erosion → deposition → transportation"], a: 0, e: "Breaking rock off the cliff is erosion, carrying pebbles along the shore is transportation, and leaving them on the beach is deposition." }
      ]
    },
    headlands: {
      title: "Headlands, bays & erosion",
      words: [["Differential erosion", "Soft rock eroding faster than hard rock, forming bays and headlands."], ["Hydraulic action", "Waves forcing air and water into cliff cracks, breaking rock off."], ["Abrasion", "Sand and pebbles hurled by waves scraping the cliff like sandpaper."], ["Attrition", "Pebbles knocking into each other in the sea, becoming smaller and rounder."], ["Solution (corrosion)", "Seawater slowly dissolving minerals in rocks like chalk and limestone."], ["Discordant / concordant coast", "Discordant: rock bands meet coast at right angles; concordant: bands run parallel."]],
      qs: [
        { q: "Which marine erosion process happens when pebbles carried by the sea knock into each other, becoming smaller and rounder?", o: ["Hydraulic action", "Abrasion", "Solution", "Attrition"], a: 3, e: "Attrition is rocks and pebbles colliding with each other; abrasion is sand and pebbles scraping the cliff." },
        { q: "On a discordant coast, a band of soft sand erodes at 1.2 m/yr beside hard limestone eroding at 0.2 m/yr. Starting from a straight coastline, what forms after 300 years?", o: ["A limestone bay set 300 m behind a sand headland", "A sand bay set 300 m behind a limestone headland", "A sand bay set 360 m behind a limestone headland", "A rounded concordant cove cut 60 m into the limestone"], a: 1, e: "Sand retreats 360 m (1.2 × 300) and limestone 60 m (0.2 × 300), leaving a soft-rock bay 300 m behind the hard-rock headland." }
      ]
    },
    caves: {
      title: "Cliffs, caves, arches & stacks",
      words: [["Wave-cut notch", "Undercut carved at a cliff's base between high and low tide."], ["Wave-cut platform", "Gently sloping rocky surface exposed at low tide after cliff retreat."], ["Weathering", "Breaking rock down in place (e.g. freeze–thaw), without moving it away."], ["Arch", "Tunnel eroded right through a headland, such as limestone Durdle Door."], ["Stack", "Isolated pillar of rock left after an arch collapses, like Old Harry."], ["Stump", "Low rock remains of a collapsed stack, covered at high tide."]],
      qs: [
        { q: "What is the correct order of landforms created as waves erode a headland?", o: ["Crack → arch → cave → stack → stump", "Cave → crack → arch → stump → stack", "Crack → cave → arch → stack → stump", "Crack → cave → stack → arch → stump"], a: 2, e: "Waves widen a crack into a cave, break through to form an arch, and its collapse leaves a stack and finally a low stump." },
        { q: "Durdle Door in Dorset is a limestone arch. How will it eventually become a stack like Old Harry?", o: ["Waves undercut its base while weathering weakens the roof from above until it collapses", "Waves erode the roof directly from above while the arch base stays untouched", "Weathering carries away the arch base while deposition breaks the roof", "Attrition wears down the top of the arch until it turns into a wave-cut notch"], a: 0, e: "Erosion undercuts the arch's base while weathering such as freeze–thaw weakens the roof from above until it collapses, leaving a stack." }
      ]
    },
    drift: {
      title: "Transport & longshore drift",
      words: [["Longshore drift", "Zig-zag sediment movement along a coast: angled swash up, straight backwash down."], ["Swash", "Water rushing up the beach at the angle of the prevailing wind."], ["Backwash", "Water draining straight back down the beach under gravity at right angles."], ["Prevailing wind", "The most common wind direction, driving waves onto beaches at an angle."], ["Traction & saltation", "Traction rolls large boulders along the sea bed; saltation bounces pebbles."], ["Suspension & solution", "Suspension carries fine silt in the water; solution carries dissolved minerals."]],
      qs: [
        { q: "In longshore drift, how does the backwash move down a beach?", o: ["At the same angle as the swash, pushed by the prevailing wind", "Straight back down at right angles to the coast, pulled by gravity", "Parallel to the coastline in the opposite direction to the swash", "Up the beach at right angles whenever storm waves hit groynes"], a: 1, e: "Swash follows the prevailing wind up at an angle, while gravity pulls backwash straight back down at right angles to the coast." },
        { q: "On a south-facing beach, sand is piled high on the east side of every groyne and much lower on the west side. In which direction is longshore drift moving sediment?", o: ["From west to east", "Straight out to sea only", "Straight up the beach with no sideways movement", "From east to west"], a: 3, e: "Sand builds up on the side the drift arrives from because the groyne blocks it, so piling on the east side means drift moves east to west." }
      ]
    },
    deposition: {
      title: "Beaches, spits, bars & tombolos",
      words: [["Constructive waves", "Low waves (6–8/min) with strong swash and weak backwash that build beaches."], ["Destructive waves", "High, frequent waves (10–14/min) with strong backwash that erode beaches and cliffs."], ["Spit", "Narrow ridge of sand or shingle joined to land at one end."], ["Salt marsh", "Sheltered muddy area behind a spit where silt settles and plants grow."], ["Bar", "Spit growing right across a bay between two headlands, trapping a lagoon."], ["Tombolo", "Ridge of sand or shingle joining an island to the mainland."]],
      qs: [
        { q: "What depositional landform joins an island to the mainland, such as Chesil Beach linking the Isle of Portland to Dorset?", o: ["A bar", "A tombolo", "A spit", "A salt marsh"], a: 1, e: "A tombolo links an island to the mainland, whereas a spit joins land at one end and a bar joins two headlands across a bay." },
        { q: "On a calm day, a student counts 7 low waves per minute with a strong swash and weak backwash. What kind of waves are these, and what effect will they have on the beach?", o: ["Constructive waves, which deposit sediment and build up the beach", "Destructive waves, which erode the beach and pull sand offshore", "Constructive waves, which scour the beach because swash removes sand", "Destructive waves, which deposit mud to form a sheltered salt marsh"], a: 0, e: "Constructive waves are low (6–8 per minute) with strong swash and weak backwash, so they deposit sediment and build up beaches." }
      ]
    },
    manage: {
      title: "Managing the coast",
      words: [["Hard engineering", "Building artificial structures like sea walls, rock armour and groynes to resist waves."], ["Soft engineering", "Coastal management working with natural processes, like beach nourishment and dune regeneration."], ["Groynes", "Timber or rock barriers trapping longshore drift sand, starving beaches further along."], ["Beach nourishment", "Adding sand or shingle to widen beaches and absorb wave energy; needs repeating."], ["Managed retreat", "Letting low-value land flood or erode, creating salt marsh that absorbs waves."], ["Benefit–cost ratio", "Value protected divided by scheme cost; above 1 means benefits outweigh costs."]],
      qs: [
        { q: "Which of the following is an example of soft engineering that works with natural processes?", o: ["Building a curved concrete sea wall", "Placing rock armour boulders along a cliff foot", "Beach nourishment to widen a beach with added sand", "Doing nothing and leaving the coastline unmanaged"], a: 2, e: "Beach nourishment works with natural processes to absorb wave energy, whereas sea walls and rock armour are hard engineering and 'do nothing' is a separate option." },
        { q: "Rock armour costs roughly £2,500 per metre. A council needs 400 m of it to protect property worth £3.5 million. What is the benefit–cost ratio, and is the scheme worth it economically?", o: ["0.3 — not worth it economically", "1.4 — worth it economically", "3.5 — not worth it economically", "3.5 — worth it economically"], a: 3, e: "Cost is 400 × £2,500 = £1 million, so the benefit–cost ratio is £3.5 million ÷ £1 million = 3.5, which is above 1 and economically worthwhile." }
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
