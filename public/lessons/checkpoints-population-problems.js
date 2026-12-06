/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Population density", "People per km²; high density alone never proves a country is over-populated."], ["Over-population", "Too many people for local resources and technology to support, regardless of density."], ["Resources and technology", "Supplies like food, jobs, and water tech (e.g. NEWater) that support a population."]],
      qs: [
        { q: "Why did Compass stop Monsoon from calling Singapore over-populated just because it has 8,000 people/km²?", o: ["Because only countries with over 10,000 people/km² count as over-populated", "Because density alone never proves over-population without checking resources and technology", "Because Singapore is actually sparsely populated compared with Niger", "Because over-population only applies to countries with ageing populations"], a: 1, e: "Compass explains that geographers must consider resources and technology; high population density alone never proves over-population." },
        { q: "Country X has only 20 people/km², yet droughts and poor soils leave families short of food. Country Y has 8,000 people/km², yet has jobs, food, and water technology like NEWater. Which statement is right?", o: ["Country Y must be over-populated because its density is 400 times higher", "Neither country can be over-populated because density and food are unrelated", "Country X faces over-population because its people outstrip its resources and technology", "Country Y faces over-population because crowded places always run out of water"], a: 2, e: "Over-population compares people with resources and technology, so a sparse country short of food faces it while a well-supplied dense one does not." }
      ]
    },
    balance: {
      title: "Over-, under- & optimum population",
      words: [["Under-population", "Too few people to make full use of rich resources (e.g. Canada, Australia)."], ["Optimum population", "The population size giving the highest standard of living per person."], ["Carrying capacity", "Largest population an area can support sustainably without damaging its resources."], ["Thomas Malthus (1798)", "Population grows geometrically while food grows arithmetically, causing famine, disease, or war checks."], ["Ester Boserup (1965)", "Population pressure drives people to invent better farming technology to raise food supply."], ["Consumption", "Resource use per person; impact depends on numbers × consumption × technology."]],
      qs: [
        { q: "How did Ester Boserup (1965) disagree with Thomas Malthus (1798) about population growth and food supply?", o: ["Boserup argued that population pressure pushes people to invent better farming technology so food supply rises", "Boserup argued that food grows geometrically while population only grows arithmetically", "Boserup argued that famine, disease, and war are the only checks on population", "Boserup argued that high-yield seeds and irrigation always lower a place's optimum population"], a: 0, e: "Boserup argued 'necessity is the mother of invention', meaning population pressure spurs new farming technology such as the 1960s Green Revolution." },
        { q: "An island produces 1,500 tonnes of grain a year, and each person needs 0.3 tonnes a year. If 4,000 people live there, what is its food carrying capacity and balance?", o: ["450 people — over-populated by 3,550 people", "4,500 people — over-populated by 500 people", "5,000 people — over-populated by 1,000 people", "5,000 people — below its carrying capacity by 1,000 people"], a: 3, e: "Carrying capacity = 1,500 ÷ 0.3 = 5,000 people, so with 4,000 residents the island is 1,000 below its food carrying capacity." }
      ]
    },
    ages: {
      title: "Ageing & youthful populations",
      words: [["Ageing population", "Rising share aged 65+, caused by low birth rates and long life expectancy."], ["Youthful population", "Large share aged under 15, caused by high birth rates (e.g. Niger's 49%)."], ["Silver economy", "Goods and services for older people — healthcare, travel, and assistive technology."], ["Demographic dividend", "Fast economic growth when many educated, employed workers support relatively few dependants."], ["Dependency ratio", "(0–14 + 65+) ÷ 15–64 × 100: dependants per 100 working-age people."], ["3 Ps and SJF", "Ageing: Pensions, Patients, fewer Producers; Youthful: Schools, Jobs, Food and water."]],
      qs: [
        { q: "What is a 'demographic dividend' in a country with a large youthful population?", o: ["Extra taxes paid by older retirees to fund new schools and hospitals", "Fast economic growth when many educated, employed workers support relatively few dependants", "The spending power of retired people on healthcare, travel, and assistive technology", "The number of children aged 0–14 divided by the number aged 65 and over"], a: 1, e: "A demographic dividend happens when a large working-age group supports relatively few dependants, provided young people are educated and employed." },
        { q: "A town has 30,000 people aged 0–14, 50,000 aged 15–64, and 10,000 aged 65+. What is its dependency ratio?", o: ["0.8", "60", "80", "125"], a: 2, e: "Dependency ratio = (0–14 + 65+) ÷ 15–64 × 100 = (30,000 + 10,000) ÷ 50,000 × 100 = 80 dependants per 100 working-age people." }
      ]
    },
    policies: {
      title: "Pro- & anti-natalist policies",
      words: [["Anti-natalist policy", "Government policy aiming to reduce births (e.g. Singapore's 1970s 'Stop at Two')."], ["Pro-natalist policy", "Government policy promoting births (e.g. Singapore's Baby Bonus, France's family allowances)."], ["Immigration policy", "Rules controlling who moves into a country, often used to fill labour gaps."], ["Total fertility rate (TFR)", "Average number of children a woman is expected to have in her lifetime."], ["Replacement level", "About 2.1 children per woman, needed to keep a population stable long term."], ["Incentives & disincentives", "Rewards (cash gifts, HDB priority) vs penalties (higher delivery fees, lower school priority)."]],
      qs: [
        { q: "Why did Singapore switch from 'Stop at Two' in the 1970s to 'Have Three or More (if you can afford it)' in 1987?", o: ["Its TFR rose back to 5.8 and caused severe overcrowding", "The Baby Bonus had already raised TFR above 2.1 by 1985", "Its replacement level had increased from 2.1 to 5.8 children per woman", "Its TFR had dropped to 1.8 by 1980, below the replacement level of about 2.1"], a: 3, e: "Stop at Two worked too well: TFR fell to 1.8 by 1980 (below the 2.1 replacement level), leading to Singapore's 1987 pro-natalist U-turn." },
        { q: "A country with a falling birth rate introduces tax cuts for larger families, subsidised crèches, and housing priority for parents. How should a geographer classify these measures?", o: ["Pro-natalist incentives", "Anti-natalist incentives", "Anti-natalist disincentives", "An immigration policy"], a: 0, e: "Rewards like tax cuts, subsidised crèches, and housing priority encourage families to have more children, so they are pro-natalist incentives." }
      ]
    },
    china: {
      title: "China's One-Child Policy",
      words: [["One-Child Policy", "China's anti-natalist policy (announced 1979, nationwide 1980–2015) using incentives, penalties, and exceptions."], ["'Later, Longer, Fewer'", "1970s voluntary campaign cutting China's fertility from ~6 to under 3 before 1980."], ["Sex ratio at birth", "Boys born per 100 girls (boys ÷ girls × 100); natural is about 105."], ["4-2-1 problem", "Four grandparents and two parents relying on one only child for support."], ["Policy exceptions", "Rural families after a first girl, many ethnic minorities, and later two only-children."], ["Reverse population momentum", "Population keeps falling after rules relax because fewer births left fewer future parents."]],
      qs: [
        { q: "What is the '4-2-1 problem' created by China's One-Child Policy?", o: ["Four boys born for every two girls and one unregistered child", "A timeline moving from four children in 1979 to two in 2016 and one in 2021", "One only child potentially having to support two parents and four grandparents alone", "Four rural exemptions, two minority exemptions, and one urban bonus"], a: 2, e: "In a 4-2-1 family, one only child may have to support two parents and four grandparents (six older relatives) with no siblings to share the load." },
        { q: "In one area, 23,400 boys and 20,000 girls are born in a year. What is the sex ratio at birth, and how does it compare with the natural level?", o: ["117 boys per 100 girls — far above the natural level of about 105", "85 boys per 100 girls — far below the natural level of about 105", "117 boys per 100 girls — right on the natural level of about 118", "54 boys per 100 girls — showing a shortage of boys"], a: 0, e: "Sex ratio at birth = 23,400 ÷ 20,000 × 100 = 117 boys per 100 girls, well above the natural level of about 105." }
      ]
    },
    judge: {
      title: "Judging the One-Child debate",
      words: [["Evaluation criteria", "Standards for judging a policy: aim met, human cost, and fairer alternatives."], ["Case FOR (success)", "35 years of low births, eased resource pressure, and higher investment per child."], ["Case AGAINST (costs)", "Human-rights abuses, 118 sex ratio, unregistered children, 4-2-1, ageing, and fewer workers."], ["Voluntary alternatives", "Thailand, Kerala, and 'Later, Longer, Fewer' cut fertility sharply without strict coercion."], ["Balanced judgement", "Weigh both sides with evidence and state 'to what extent' (e.g. limited success)."]],
      qs: [
        { q: "Which two places did Maya cite in the debate to show that birth rates can be cut sharply through voluntary methods instead of coercion?", o: ["Japan and Singapore", "Thailand and Kerala", "Canada and Australia", "Niger and Nigeria"], a: 1, e: "Maya pointed to Thailand and the Indian state of Kerala as examples where fertility fell sharply through voluntary policies." },
        { q: "A student writes for a 6-mark 'To what extent was China's One-Child Policy a success?' question: 'It was a total success because China claimed 400 million births were prevented.' How should they improve it?", o: ["Remove the 400 million figure so the answer has no statistics", "Add more points only on the 'for' side so the argument sounds stronger", "Copy out the dependency ratio formula without mentioning China", "Set criteria, weigh counter-evidence (human cost, ageing, voluntary alternatives), and give a justified judgement"], a: 3, e: "A top 'to what extent' answer sets criteria, weighs evidence for and against (such as human-rights costs and voluntary alternatives), and ends with a justified verdict like 'limited success'." }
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
