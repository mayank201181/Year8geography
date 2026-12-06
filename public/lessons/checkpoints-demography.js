/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Demography", "Study of human populations: counting people, charting ages, and seeing who supports whom."], ["Register-based census", "Census combining birth, death, ID, and address records with a large sample survey."], ["Singapore Census 2020", "Register-based census counting roughly 4 million residents without visiting every household."]],
      qs: [
        { q: "How did Singapore's Census 2020 count roughly 4 million residents without sending a form to every household?", o: ["It counted commuters passing through MRT stations during rush hour", "It combined existing birth, death, ID, and address records with a large sample survey", "It asked schools to count every student and estimate their families", "It copied the previous census total and added an estimate for each year"], a: 1, e: "Singapore uses a register-based census, combining existing birth, death, ID, and address records with a large sample survey." },
        { q: "A city wants accurate population data to plan new schools and MRT lines without delivering a form to every home. Which method from the cold open fits best?", o: ["Wait for heavy rain so everyone runs indoors and count them there", "Build the same number of schools in every district without counting residents", "Run a register-based census using official records plus a large sample survey", "Ask only one classroom how many people live in their neighbourhood"], a: 2, e: "A register-based census uses existing government records and a sample survey to provide reliable population data for planning services." }
      ]
    },
    census: {
      title: "Demography & the census",
      words: [["Census", "Official, compulsory count of everyone at a fixed date, usually every 10 years."], ["Population change", "Change in population size calculated as (births − deaths) + (immigrants − emigrants)."], ["Administrative records", "Cheap, current government registration records that only hold details written on official forms."], ["Sampling", "Choosing a representative group using random, systematic, or stratified selection methods."], ["Median age", "Age splitting a population in half; Singapore residents rose from 37 to 41.5."], ["Undercounting", "Missing groups in a census, such as homeless, undocumented, or remote residents."]],
      qs: [
        { q: "What did SingStat's Census 2020 find about the median age of Singapore's residents compared with 2010?", o: ["It rose from about 37 to about 41.5, showing an ageing population", "It fell from about 41.5 to about 37 because birth rates increased", "It stayed steady at 37 across all 4.04 million residents", "It could not be calculated because no census had been held since 2006"], a: 0, e: "SingStat's Census 2020 found about 4.04 million residents and a median age rising from about 37 in 2010 to 41.5 in 2020." },
        { q: "A district has 36,000 households and a survey team uses a systematic sample of 1 in 8 households. How many households are surveyed, and what percentage is that?", o: ["3,600 households (10.0%)", "6,000 households (12.5%)", "4,500 households (8.0%)", "4,500 households (12.5%)"], a: 3, e: "1 in 8 of 36,000 is 36,000 ÷ 8 = 4,500 households, and 4,500 ÷ 36,000 × 100 = 12.5%." }
      ]
    },
    classcensus: {
      title: "Running a class census",
      words: [["Primary vs secondary data", "Primary is collected yourself (class census); secondary is published by others (Census 2020)."], ["Closed question", "Question with fixed, non-overlapping boxes covering everyone so every answer is countable."], ["Leading question", "Biased question that pushes respondents toward a particular answer, which surveys must avoid."], ["Ethical data collection", "Asking consent, keeping responses anonymous, avoiding sensitive topics, and storing data safely."], ["Five-bar gate", "Tally of four strokes crossed by a fifth to count frequencies in fives."], ["TEA", "Analysis method stating the Trend, quoting Evidence (figures), and noting any Anomaly."]],
      qs: [
        { q: "Which chart should you choose for continuous numerical data such as students' heights, and how should its bars be drawn?", o: ["A bar chart with wide gaps between the bars", "A pie chart using frequency ÷ total × 100°", "A five-bar gate tally chart with gaps between groups", "A histogram with no gaps between the bars"], a: 3, e: "A histogram with no gaps is used for continuous data like height, while bar charts have gaps for separate categories." },
        { q: "In Class 8C's census of 28 students, 7 students travel mainly by public bus. What sector angle should Bus have on a pie chart?", o: ["25°", "45°", "90°", "116°"], a: 2, e: "Pie chart angle = frequency ÷ total × 360°, so 7 ÷ 28 × 360° = 90° (25% is the percentage, not degrees)." }
      ]
    },
    pyramids: {
      title: "Population pyramids",
      words: [["Population pyramid", "Back-to-back bar charts showing a population's age cohorts and sex structure."], ["Cohort", "Group born in the same period, shown as one bar (usually 5-year bands)."], ["Expansive pyramid", "Wide base, narrow top: high birth rate and youthful population, like Niger."], ["Constrictive pyramid", "Narrow base, wide top showing low birth rate and ageing population (Japan, Singapore)."], ["Total fertility rate (TFR)", "Average children per woman; ~2.1 replaces a population; Singapore residents ~0.97 (2023)."], ["Bulges and notches", "Bulges show baby booms or immigration; notches show war, famine, emigration, or birth dips."]],
      qs: [
        { q: "Using the 'Base–Sides–Top' rule, what does each part of a population pyramid show?", o: ["Base = birth rate, sides = death rate, top = life expectancy", "Base = life expectancy, sides = birth rate, top = death rate", "Base = death rate, sides = fertility rate, top = working age", "Base = immigration, sides = emigration, top = total population"], a: 0, e: "Base–Sides–Top = Births–Deaths–Lifespan: wide base means high birth rate, steep sides mean higher death rate, and wide top means long life expectancy." },
        { q: "On the illustrative Japan-type pyramid, the 40–49 cohort has 7% males and 7% females, and the 50–59 cohort also has 7% males and 7% females. What percentage of the total population is aged 40–59?", o: ["7%", "14%", "21%", "28%"], a: 3, e: "Always count both sexes across every band included: (7% + 7%) for 40–49 plus (7% + 7%) for 50–59 = 28%." }
      ]
    },
    dependency: {
      title: "Calculating dependency ratio",
      words: [["Young dependants", "People aged 0–14, classified as dependants."], ["Working age", "People aged 15–64, assumed to be economically active."], ["Elderly dependants", "People aged 65 and over, classified as dependants."], ["Dependency ratio", "(0–14 + 65+) ÷ (15–64) × 100: dependants per 100 working-age people."], ["Young dependency ratio", "(0–14) ÷ (15–64) × 100: young dependants per 100 working-age people."], ["Old-age dependency ratio", "(65+) ÷ (15–64) × 100: elderly dependants per 100 working-age people."]],
      qs: [
        { q: "Niger's dependency ratio around 2023 is about 108. What does this number mean?", o: ["108% of Niger's total population are children or elderly people", "There are about 108 dependants for every 100 people of working age", "There are about 108 working-age people for every 100 dependants", "108 out of every 1,000 people are aged 65 or over"], a: 1, e: "The dependency ratio gives dependants per 100 working-age people (not a percentage of everyone), so above 100 means more dependants than workers." },
        { q: "A town has 2,400 people aged 0–14, 8,000 aged 15–64, and 2,000 aged 65+. What is its dependency ratio?", o: ["0.55", "35.5", "55", "181.8"], a: 2, e: "Add dependants (2,400 + 2,000 = 4,400), divide by working age (8,000), and multiply by 100: 4,400 ÷ 8,000 × 100 = 55." }
      ]
    },
    ageing: {
      title: "Youthful vs ageing futures",
      words: [["Youthful dependency", "High ratio driven by children, pressuring schools, maternity care, and future jobs."], ["Ageing dependency", "Rising elderly share increasing pension, hospital, and care costs as the workforce shrinks."], ["Old-age support ratio", "Citizens aged 20–64 per citizen aged 65+; Singapore fell from >10 to ~4."], ["Dependency ratio limits", "Not all 15–64s work, some over-65s and children work, and it ignores wealth."], ["Demographic dividend", "Economic boost when falling birth rates leave a large workforce supporting fewer dependants."]],
      qs: [
        { q: "What is the 'demographic dividend' linked to rapid economic growth in East Asia and Singapore?", o: ["Faster economic growth when falling birth rates leave a large working-age group supporting fewer dependants", "Extra pension payments given when a large working-age generation retires", "Rapid population growth caused by having 6–7 children per woman", "The fall in a country's old-age support ratio from over 10 to about 4"], a: 0, e: "When birth rates fall, a large working-age generation supports fewer dependants; with education and jobs, economies can surge." },
        { q: "Country X and Country Y both have a dependency ratio of 70. Most of X's dependants are under 15, while most of Y's are 65+. Which country faces rising pension, hospital, and care costs as its workforce shrinks?", o: ["Country X, because children cannot grow up to join the workforce", "Country Y, because its dependants are mostly elderly while fewer workers replace retirees", "Neither country, because equal dependency ratios always create identical economic pressures", "Both countries equally, because the dependency ratio only counts people aged 65 and over"], a: 1, e: "Who the dependants are matters: X's children become future workers, whereas Y's ageing dependants raise pension, hospital, and care costs as the workforce shrinks." }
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
