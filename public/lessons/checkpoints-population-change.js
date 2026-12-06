/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Population change equation", "Total change equals (births − deaths) + (immigrants − emigrants)."], ["BIDE", "Births and Immigrants add people; Deaths and Emigrants remove them."]],
      qs: [
        { q: "In the BIDE mnemonic for population change, which two components add people to a country's population?", o: ["Births and deaths", "Births and immigrants", "Immigrants and emigrants", "Deaths and emigrants"], a: 1, e: "In BIDE, Births and Immigrants add people to the population tub, while Deaths and Emigrants drain it." },
        { q: "A country records 2,000 births, 2,500 deaths, 1,500 immigrants, and 500 emigrants in a year. What is its total population change?", o: ["−500 people", "−1,500 people", "+500 people", "+1,000 people"], a: 2, e: "Using (births − deaths) + (immigrants − emigrants): (2,000 − 2,500) + (1,500 − 500) = −500 + 1,000 = +500 people." }
      ]
    },
    births: {
      title: "Why birth rates rise and fall",
      words: [["Birth rate", "Live births per 1,000 people per year."], ["Total fertility rate (TFR)", "Average number of children a woman is expected to have."], ["Replacement level", "A TFR of about 2.1, replacing both parents in the long run."], ["Rate of natural increase", "Birth rate minus death rate, divided by 10 for a yearly percentage."], ["Girls, Pills, Bills, Cities", "Birth rates fall through women's education, contraception, high child costs, and urbanisation."], ["Pro-natalist vs anti-natalist", "Pro-natalist policies encourage more births; anti-natalist policies discourage them."]],
      qs: [
        { q: "What is the total fertility rate (TFR), and what value represents replacement level?", o: ["Average children per woman; replacement level is about 2.1", "Live births per 1,000 people per year; replacement level is about 2.1", "Average children per woman; replacement level is about 1.0", "Live births per 1,000 people per year; replacement level is about 10.0"], a: 0, e: "TFR is the average children per woman (unlike birth rate, which is per 1,000 people), and replacement level is about 2.1." },
        { q: "A country has a birth rate of 28 per 1,000 and a death rate of 6 per 1,000. What is its rate of natural increase as a percentage per year?", o: ["22% per year", "3.4% per year", "0.22% per year", "2.2% per year"], a: 3, e: "Subtract death rate from birth rate (28 − 6 = 22 per 1,000), then divide by 10 to convert to a percentage: 2.2% per year." }
      ]
    },
    deaths: {
      title: "Why death rates rise and fall",
      words: [["Death rate", "Number of deaths per 1,000 people per year."], ["Life expectancy", "Average number of years a newborn baby can expect to live."], ["Infant mortality rate", "Babies dying before age one per 1,000 live births."], ["Ageing population", "Higher share of older people raises crude death rate despite good healthcare."], ["Cause → process → effect", "Explaining how a factor works step by step to change death rates."]],
      qs: [
        { q: "Which definition accurately describes the infant mortality rate?", o: ["Total deaths per 1,000 people in a country each year", "Average number of years a newborn baby can expect to live", "Deaths of babies under age one per 100 people", "Deaths of babies under age one per 1,000 live births"], a: 3, e: "The infant mortality rate counts deaths of babies before their first birthday per 1,000 live births." },
        { q: "A country has a population of 3,000,000 and a death rate of 9 per 1,000. About how many deaths occur in one year?", o: ["27,000 deaths", "2,700 deaths", "270,000 deaths", "3,000 deaths"], a: 0, e: "Find the lots of 1,000 (3,000,000 ÷ 1,000 = 3,000) and multiply by the death rate: 3,000 × 9 = 27,000 deaths." }
      ]
    },
    dtm: {
      title: "The natural-increase gap & DTM",
      words: [["Demographic Transition Model (DTM)", "Five-stage model plotting birth and death rates over time (Warren Thompson, 1929)."], ["Stage 1 (High stationary)", "High, fluctuating birth and death rates keep total population low and stable."], ["Stage 2 (Early expanding)", "Death rate plunges while birth rate stays high, creating rapid growth (e.g. Niger)."], ["Stage 3 (Late expanding)", "Birth rate drops rapidly while deaths stay low; population grows slower (India, Bangladesh)."], ["Stage 4 & Stage 5", "Stage 4: low rates, high stable population (UK); Stage 5: natural decrease (Japan)."], ["DTM limitations", "Based on Europe, transition speeds vary widely, and it completely ignores migration."]],
      qs: [
        { q: "Which major limitation of the Demographic Transition Model (DTM) is highlighted in this scene?", o: ["It only includes two stages instead of five", "It ignores migration and is based on European history", "It assumes death rates always stay higher than birth rates", "It cannot plot birth rates and death rates on the same graph"], a: 1, e: "The DTM is based on Europe, transition speeds vary widely (UK ~200 years vs South Korea in decades), and it ignores migration." },
        { q: "A country has a rapidly falling birth rate due to girls' schooling and urbanisation, while its death rate stays low, so total population still grows but more slowly. Which DTM stage is it in?", o: ["Stage 1 (High stationary)", "Stage 2 (Early expanding)", "Stage 3 (Late expanding)", "Stage 5 (Declining)"], a: 2, e: "In Stage 3 (Late expanding), birth rates fall rapidly while deaths stay low, so population still grows but more slowly (as in India and Bangladesh)." }
      ]
    },
    migration: {
      title: "Migration: push, pull & journeys",
      words: [["Net migration", "Immigrants moving in minus emigrants moving out."], ["Internal vs international", "Internal migration stays inside one country; international migration crosses national borders."], ["Push & pull factors", "Push factors drive people from their origin; pull factors attract them to destinations."], ["SEEP", "Social, Economic, Environmental, and Political categories for sorting push and pull factors."], ["Voluntary economic migrant", "Person who chooses to move mainly for jobs or higher wages."], ["Refugee, asylum seeker, IDP", "Refugee fled across borders; asylum seeker awaits decision; IDP stays in own country."]],
      qs: [
        { q: "Which term describes a person forced to flee their home because of war or violence who remains inside their own country?", o: ["Internally displaced person (IDP)", "Refugee", "Asylum seeker", "Voluntary economic migrant"], a: 0, e: "An internally displaced person (IDP) is forced from home but stays within their own country, unlike a refugee who crosses a border." },
        { q: "A nurse moves from the Philippines to Singapore because hospital salaries are higher in Singapore. How should 'higher salaries in Singapore' and this journey be classified?", o: ["Economic push factor; internal migration", "Environmental pull factor; international migration", "Political push factor; forced migration", "Economic pull factor; international voluntary migration"], a: 3, e: "Higher salaries at the destination are an economic pull factor (SEEP), and crossing from the Philippines to Singapore for work is international voluntary migration." }
      ]
    },
    weighing: {
      title: "Weighing up the factors",
      words: [["Significance criteria", "Judge factors by size, speed, duration, root cause, and place and time."], ["Root cause", "Underlying driver affecting multiple taps, like women's education lowering births and infant deaths."], ["PEEL", "Essay paragraph structure: Point, Evidence, Explain, and Link back to the question."], ["Counter-argument", "Second PEEL paragraph weighing other important factors before reaching a final judgement."], ["Supported judgement", "Clear conclusion stating which factor matters most and what it depends on."]],
      qs: [
        { q: "When writing a 6-mark 'To what extent' conclusion after your agree and counter PEEL paragraphs, what should you do?", o: ["Write that 'all factors are equally important' to stay balanced", "List every factor again without picking which matters most", "Make a clear judgement on which factor leads and state what it depends on", "Include only the agree side so your essay does not contradict itself"], a: 2, e: "Strong conclusions give a clear judgement backed by evidence and state what it depends on, never writing 'all factors are equally important'." },
        { q: "Country X has a birth rate of 10 per 1,000, a death rate of 9 per 1,000, and a net migration rate of +11 per 1,000. Which component is most significant in driving Country X's population growth?", o: ["Natural increase, because the birth rate of 10 is close to 11", "Net migration, because +11 per 1,000 is far larger than natural increase (+1 per 1,000)", "Death rate, because 9 per 1,000 is the highest negative tap", "Both components are equally significant because both are positive"], a: 1, e: "Natural increase is only 10 − 9 = +1 per 1,000, whereas net migration adds +11 per 1,000, making net migration overwhelmingly the main driver." }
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
