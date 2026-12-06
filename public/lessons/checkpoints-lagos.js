/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Abuja", "Planned city in central Nigeria that became the capital in 1991."], ["Lagos", "Nigeria's biggest city and business engine; former capital until 1991."], ["Population range", "15 to over 20 million; uncertain without a recent census or fixed boundaries."], ["City of extremes", "Lagos pairs high-rise banks and hit films with stilt homes and traffic jams."]],
      qs: [
        { q: "What happened to Nigeria's capital city in 1991?", o: ["Lagos became the capital after replacing Abuja", "The capital moved from Lagos to Abuja, a planned central city", "Nigeria split its capital equally between Lagos and Abuja", "Lagos remained the capital while Abuja became the business hub"], a: 1, e: "Nigeria moved its capital from Lagos to Abuja, a planned central city, in 1991, though Lagos remained its business engine." },
        { q: "A student writes 'Lagos has exactly 18,450,000 people.' Using this scene, how should they improve this statement?", o: ["Quote a range of 15 to over 20 million because boundaries vary, informal settlements are hard to count, and there is no recent full census", "Lower the figure to 5 million because Lagos is roughly the same population size as Singapore", "Change the city to Abuja because Nigeria's capital must have the largest population", "Keep the exact figure because full censuses accurately count every informal home"], a: 0, e: "Lagos's population should be quoted as a range (15 to over 20 million) since there is no recent full census, boundaries vary, and informal settlements are hard to count." }
      ]
    },
    location: {
      title: "Where Lagos is & how it grew",
      words: [["Site and situation", "Site is the land a city sits on; situation is its links to surroundings."], ["NEE (newly emerging economy)", "Country shifting rapidly from farming to industry and services, with unequal wealth."], ["Megacity", "A city with a population of more than 10 million people."], ["Urbanisation", "A growing proportion of a country's population living in towns and cities."], ["Lagos Lagoon", "Coastal lagoon giving Lagos a sheltered natural harbour across islands and the mainland."], ["Population density", "Number of people per unit area, calculated as population divided by area."]],
      qs: [
        { q: "Which statement accurately describes Lagos's site and why it became a major port?", o: ["It sits in Nigeria's central highlands, chosen as a planned capital in 1991", "It sits entirely inland in Ogun State, far from the Gulf of Guinea", "It wraps around Lagos Lagoon, providing a sheltered natural harbour", "It sits on the coast only because Lekki Deep Sea Port opened in 2023"], a: 2, e: "Lagos's site wraps around Lagos Lagoon across islands and the mainland, creating a sheltered natural harbour ideal for a port." },
        { q: "Lagos State covers roughly 3,600 km². If its population is 18 million, what is its population density?", o: ["500 people per km²", "4,167 people per km²", "6,000 people per km²", "5,000 people per km²"], a: 3, e: "Population density equals population divided by area: 18,000,000 ÷ 3,600 = 5,000 people per km²." }
      ]
    },
    pushpull: {
      title: "Push, pull & natural increase",
      words: [["Rural–urban migration", "Movement of people from the countryside to towns and cities."], ["Push factors", "Reasons driving people away from rural areas, like poverty, unrest, and drought."], ["Pull factors", "Reasons attracting people to a city, like jobs, wages, schools, and hospitals."], ["Chain migration", "Migrants following relatives or friends who help them find rooms and jobs."], ["Natural increase", "Birth rate minus death rate; divide per 1,000 by 10 for percentage."], ["Desertification", "Dry land turning barren, ruining farming in the northern Sahel."]],
      qs: [
        { q: "What is chain migration?", o: ["When relatives or friends already in the city help newcomers find housing and jobs", "When migrants travel back to rural villages every rainy season", "When dry northern farmland turns barren because of drought", "When a city's population grows because births exceed deaths"], a: 0, e: "Chain migration happens when relatives or friends already living in Lagos help newcomers find rooms and work." },
        { q: "A city has a birth rate of 30 per 1,000 and a death rate of 8 per 1,000. What is its rate of natural increase as a percentage?", o: ["22%", "3.8%", "2.2%", "0.22%"], a: 2, e: "Natural increase is birth rate minus death rate: 30 − 8 = 22 per 1,000, then divide by 10 to get 2.2%." }
      ]
    },
    challenges: {
      title: "Housing, traffic & waste",
      words: [["Informal settlements", "Unplanned housing built without permission or secure land rights, lacking basic services."], ["Makoko", "Lagoon stilt settlement with no mains sewer; partly demolished in July 2012."], ["Go-slow", "Lagos name for severe daily traffic jams across roads and three main bridges."], ["Olusosun", "Huge 40-hectare Ojota dumpsite; gives recyclers income but causes methane, leachate, and fires."], ["Leachate", "Toxic polluted liquid draining out from huge rubbish dumps like Olusosun."], ["Informal economy", "Unregistered, untaxed legal work giving flexible jobs but low pay and no security."]],
      qs: [
        { q: "Which statement accurately describes the informal economy in Lagos?", o: ["It consists mainly of illegal criminal work banned by the government", "It is registered government work with pensions, safety rules, and full taxes", "It employs only a tiny fraction of Lagos workers, mostly in banks", "It is legal work like street trading or recycling that is unregistered and untaxed"], a: 3, e: "The informal economy covers legal but unregistered and untaxed jobs like trading, tailoring, and recycling, offering flexible work without safety rules or tax revenue." },
        { q: "During heavy rain in Lagos, uncollected rubbish sits in streets near low-lying wetland homes. Which cause → process → effect chain explains what happens next?", o: ["Rubbish absorbs heavy rain → drains empty faster → water shortages disappear", "Uncollected waste fills drains → blocked drains trap heavy rain → low-lying streets and homes flood, spreading disease", "Rubbish builds up on bridges → okadas cannot cross → methane gas cools the air", "Waste flows to Olusosun → waste pickers clear the streets → piped water reaches every home"], a: 1, e: "Uncollected waste clogs drains so heavy rainwater cannot escape, causing floods in low-lying streets and wetland homes that spread disease." }
      ]
    },
    transport: {
      title: "Moving a megacity",
      words: [["BRT (Bus Rapid Transit)", "Buses on dedicated lanes avoiding traffic; Lagos's first line opened in 2008."], ["Blue Line (2023)", "13 km Lagos rail line from Marina to Mile 2 avoiding road jams."], ["Red Line (2024)", "Lagos rail line from Agbado to Oyingbo via Ikeja, Oshodi, and Yaba."], ["Lagoon ferries", "Water transport using Lagos Lagoon to bypass congested roads."], ["Okada restrictions (2020)", "Ban on motorbike taxis on major roads; safer roads, but lost rider incomes."], ["Percentage decrease", "Change in journey time divided by original time, multiplied by 100."]],
      qs: [
        { q: "When did Lagos's first BRT line open, and how does it tackle the go-slow?", o: ["In 2008, by running buses in dedicated lanes from Mile 12 to CMS", "In 2023, by running trains from Marina to Mile 2", "In 2020, by banning all private cars from Third Mainland Bridge", "In 2024, by running ferries from Agbado to Oyingbo"], a: 0, e: "Lagos's first BRT line opened in 2008 (20 km from Mile 12 to CMS), using dedicated bus lanes to bypass traffic jams." },
        { q: "A commuter's journey falls from 90 minutes in the go-slow to 36 minutes by BRT. What is the percentage decrease in journey time?", o: ["54%", "40%", "150%", "60%"], a: 3, e: "The journey is 54 minutes shorter (90 − 36), so the percentage decrease is (54 ÷ 90) × 100 = 60%." }
      ]
    },
    planning: {
      title: "Eko Atlantic & upgrading",
      words: [["SEE + WHO", "Evaluate projects on social, economic, environmental sustainability, and who benefits."], ["Land reclamation", "Creating new land from sea or lagoon by pumping sand from the seabed."], ["Eko Atlantic", "10 km² reclaimed luxury district beside Victoria Island, protected by a sea wall."], ["Wealthy enclave", "Expensive district with private services that excludes most ordinary city residents."], ["Wecyclers (2012)", "Social enterprise collecting household recyclables by cargo bike for points or goods."], ["Bottom-up upgrading", "Local resident and NGO plans upgrading water, toilets, schools, and homes without demolition."]],
      qs: [
        { q: "How does the Lagos social enterprise Wecyclers (founded 2012) tackle waste?", o: ["It pumps sand from the seabed behind a sea wall beside Victoria Island", "It demolishes waterfront stilt homes and moves residents to Eko Atlantic", "It collects recyclables from homes by cargo bike and rewards families with points or goods", "It runs dedicated bus lanes from Mile 12 to CMS to cut traffic jams"], a: 2, e: "Founded in 2012, Wecyclers uses cargo bikes to collect household recyclables and rewards families with points or goods." },
        { q: "Applying the 'SEE + WHO' framework to a 6-mark 'To what extent' question on Eko Atlantic, which judgement is best supported by the evidence?", o: ["Agree fully, because 250,000 luxury homes will house almost all of Lagos's 15 to 20 million people", "Agree only to a small extent: its sea wall protects Victoria Island and draws investment, but it serves a wealthy minority while BRT, rail, and bottom-up upgrading help far more people", "Disagree completely, because land reclamation can never provide coastal protection or jobs", "Agree fully, because like Singapore's reclaimed land, Eko Atlantic is built mostly for public housing and parks"], a: 1, e: "Eko Atlantic brings coastal protection and investment, but serves roughly 250,000 wealthy residents out of 15–20 million and may shift erosion nearby, so it helps most Lagosians only to a small extent." }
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
