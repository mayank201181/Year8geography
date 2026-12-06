/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Day of Eight Billion", "UN milestone on 15 November 2022 when world population reached 8 billion."], ["J-curve", "Steep upward shape of world population growth, rather than a straight line."], ["Falling death rates", "Main cause of rapid population growth, driven by food, clean water, and medicine."]],
      qs: [
        { q: "Why did world population growth explode into a steep J-curve?", o: ["Families everywhere suddenly began having many more babies", "Death rates fell due to better food, clean water, and medicine", "Population increased by exactly one billion every 100 years", "Countries stopped migration so their populations could never fall"], a: 1, e: "Growth exploded mainly because death rates fell thanks to better food, clean water, and medicine, not because people suddenly had more babies." },
        { q: "A student plots world population from 1804 to 2022 as a straight line adding 1 billion every 100 years. Which evidence best proves this graph is wrong?", o: ["World population reached 1 billion in 1927 and took 123 years to reach 8 billion.", "World population reached 8 billion on 15 November 2022, so growth must have ended.", "Adding a billion took 123 years from 1 to 2 billion, but just 11 years from 7 to 8 billion.", "The straight line is accurate once y-axis units are added to the chart."], a: 2, e: "Moving from 1 billion (1804) to 2 billion (1927) took 123 years, whereas 7 to 8 billion took just 11 years, forming a steep J-curve rather than a straight line." }
      ]
    },
    jcurve: {
      title: "From 1 billion to 8 billion",
      words: [["J-curve", "World population graph: slow growth for centuries, then a steep rise after 1900."], ["Doubling time", "The number of years a population takes to double in size."], ["Farming improvements", "18th-century Agricultural Revolution and 1960s Green Revolution rice and wheat cut famines."], ["Clean water & sanitation", "Sewers and piped water cut cholera; London built sewers after the 1858 Great Stink."], ["Medicine", "Jenner's smallpox vaccine (1796) and penicillin (1928; 1940s mass production) slashed deaths."], ["Population momentum", "Continued growth as large young generations become parents, even when growth rates fall."]],
      qs: [
        { q: "What is meant by 'population momentum'?", o: ["The number of years it takes for a population to double in size", "The rapid fall in death rates caused by vaccines and antibiotics", "The period in the 1960s when global growth stayed above 2% a year", "Continued growth as huge young generations become parents, even when rates fall"], a: 3, e: "Population momentum means total numbers keep rising because large young generations become parents, even though the global growth rate has fallen below 1%." },
        { q: "World population reached 3 billion in 1960 and 6 billion in 1999. What was the doubling time from 3 billion to 6 billion?", o: ["39 years", "33 years", "47 years", "12 years"], a: 0, e: "Doubling time is the number of years a population takes to double: 1999 − 1960 = 39 years from 3 billion to 6 billion." }
      ]
    },
    rates: {
      title: "Birth rates, death rates & RNI",
      words: [["Birth & death rates", "Live births or deaths per 1,000 people per year, letting us compare countries fairly."], ["Rate of natural increase (RNI)", "Natural change as a percentage: birth rate minus death rate, divided by 10."], ["Net migration", "Immigrants minus emigrants; added to natural change to give total population change."], ["Total fertility rate (TFR)", "Average children a woman has in her lifetime; replacement level is about 2.1."], ["Infant mortality rate", "Deaths of babies under age 1 per 1,000 live births per year."], ["Rule of 70", "Doubling time shortcut in years: 70 divided by annual percentage growth rate."]],
      qs: [
        { q: "Why is replacement-level fertility about 2.1 children per woman rather than exactly 2.0?", o: ["It allows for child deaths before adulthood and slightly more boys being born.", "It assumes every country has positive net migration to replace retiring workers.", "Rates are measured per 1,000 people, so dividing by 10 adds an extra 0.1.", "Global life expectancy is 73 years, so families must average over two children."], a: 0, e: "Replacement level is 2.1 because not every child survives to adulthood and slightly more boys than girls are born." },
        { q: "Country C has a birth rate of 9 per 1,000 and a death rate of 12 per 1,000. What is its rate of natural increase (RNI)?", o: ["+0.3% (natural increase)", "−3.0% (natural decrease)", "−0.3% (natural decrease)", "+3.0% (natural increase)"], a: 2, e: "RNI (%) = (birth rate − death rate) ÷ 10 = (9 − 12) ÷ 10 = −0.3%, a natural decrease because deaths exceed births." }
      ]
    },
    dtm: {
      title: "The Demographic Transition Model",
      words: [["Demographic Transition Model (DTM)", "Five-stage model (first described by Warren Thompson, 1929) showing birth, death, and population changes."], ["Stage 2 (Early expanding)", "Birth rate stays high while death rate falls rapidly, causing fast growth (e.g. Niger)."], ["Stage 3 (Late expanding)", "Birth rate falls fast with more babies surviving, girls' education, and contraception (e.g. India)."], ["Stage 4 (Low stationary)", "Low birth and death rates produce a high, stable total population (e.g. UK, USA)."], ["Stage 5 (Declining)", "Birth rate drops below a slightly rising death rate, causing natural decrease (Japan)."], ["DTM limitations", "Based on Europe, ignores migration, varies in speed, and disrupted by policy or HIV/AIDS."]],
      qs: [
        { q: "In the Demographic Transition Model, which rate falls first and in which stage?", o: ["The birth rate falls first in Stage 2 (Early expanding).", "The death rate falls first in Stage 2 (Early expanding).", "Birth and death rates fall together in Stage 1 (High stationary).", "The death rate falls first in Stage 3 (Late expanding)."], a: 1, e: "In Stage 2 (Early expanding), the death rate falls rapidly first due to clean water, healthcare, and better farming, while the birth rate stays high." },
        { q: "Country Q has a birth rate of 7 per 1,000, a death rate of 11 per 1,000, and a slowly falling total population. Which DTM stage best fits Country Q?", o: ["Stage 2 (Early expanding)", "Stage 3 (Late expanding)", "Stage 4 (Low stationary)", "Stage 5 (Declining)"], a: 3, e: "Country Q's birth rate (7) is below its death rate (11), giving natural decrease and a slowly falling total, which matches Stage 5 (Declining), like Japan." }
      ]
    },
    future: {
      title: "Future population & projections",
      words: [["Population projection", "Forecast of future population based on assumptions about fertility, life expectancy, and migration."], ["UN WPP 2024 peak", "Projects 9.7 billion (2050), a 10.3 billion peak (mid-2080s), then 10.2 billion (2100)."], ["Percentage change", "New minus old, divided by old, times 100; always divide by the original value."], ["Regional differences", "Sub-Saharan Africa drives future growth while East Asia and Europe shrink without migration."], ["Projection uncertainty", "Forecasts vary by billions if fertility assumptions, education, contraception, wars, or pandemics change."]],
      qs: [
        { q: "According to the UN World Population Prospects 2024, when and at what size is world population projected to peak?", o: ["About 10.3 billion in the mid-2080s", "About 9.7 billion in the 2060s", "About 10.4 billion in 2100", "About 9.7 billion in 2050"], a: 0, e: "UN WPP 2024 projects 9.7 billion in 2050 and a peak of about 10.3 billion in the mid-2080s, whereas the 2020 IHME study projected a 9.7 billion peak in the 2060s." },
        { q: "World population was 8.0 billion in 2022 and is projected by the UN to reach 9.7 billion in 2050. To the nearest whole number, what is this percentage increase?", o: ["18%", "21%", "29%", "121%"], a: 1, e: "Percentage change = (new − old) ÷ old × 100 = (9.7 − 8.0) ÷ 8.0 × 100 = 21.25%, or 21%; dividing by 9.7 wrongly gives 18%." }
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
