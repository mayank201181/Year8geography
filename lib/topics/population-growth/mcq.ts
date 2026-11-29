import type { Paper } from "../../types.ts";

// ---------------------------------------------------------------------------
// Resources (inline SVG). Every plotted value matches the numbers in the text.
// ---------------------------------------------------------------------------

/** J-curve: world population milestones 1804–2022. x = 60 + 1.5 × (year − 1800); y = 270 − 22 × billions. */
const JCURVE = `<svg viewBox="0 0 460 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph of world population from 1800 to 2022. The line is almost flat at first and then rises steeply: 1 billion in 1804, 2 billion in 1927, 3 billion in 1960, 4 billion in 1974, 5 billion in 1987, 6 billion in 1999, 7 billion in 2011 and 8 billion in 2022." font-family="sans-serif" font-size="12"><rect x="0" y="0" width="460" height="310" fill="#ffffff"/><text x="245" y="22" text-anchor="middle" font-size="14" fill="#1f2937">World population, 1800–2022</text><text x="245" y="304" text-anchor="middle" fill="#1f2937">Year</text><g stroke="#e5e7eb" stroke-width="1"><line x1="60" y1="226" x2="430" y2="226"/><line x1="60" y1="182" x2="430" y2="182"/><line x1="60" y1="138" x2="430" y2="138"/><line x1="60" y1="94" x2="430" y2="94"/><line x1="60" y1="50" x2="430" y2="50"/></g><line x1="60" y1="270" x2="430" y2="270" stroke="#334155" stroke-width="1.5"/><line x1="60" y1="270" x2="60" y2="45" stroke="#334155" stroke-width="1.5"/><g fill="#1f2937" text-anchor="end"><text x="54" y="274">0</text><text x="54" y="230">2</text><text x="54" y="186">4</text><text x="54" y="142">6</text><text x="54" y="98">8</text><text x="54" y="54">10</text></g><g fill="#1f2937" text-anchor="middle"><text x="60" y="287">1800</text><text x="135" y="287">1850</text><text x="210" y="287">1900</text><text x="285" y="287">1950</text><text x="360" y="287">2000</text></g><g stroke="#334155"><line x1="135" y1="270" x2="135" y2="275"/><line x1="210" y1="270" x2="210" y2="275"/><line x1="285" y1="270" x2="285" y2="275"/><line x1="360" y1="270" x2="360" y2="275"/></g><text x="16" y="160" transform="rotate(-90 16 160)" text-anchor="middle" fill="#1f2937">Population (billions)</text><polyline points="66,248 250.5,226 300,204 321,182 340.5,160 358.5,138 376.5,116 393,94" fill="none" stroke="#1f2937" stroke-width="2.5"/><g fill="#c7d2fe" stroke="#1f2937"><circle cx="66" cy="248" r="3.5"/><circle cx="250.5" cy="226" r="3.5"/><circle cx="300" cy="204" r="3.5"/><circle cx="321" cy="182" r="3.5"/><circle cx="340.5" cy="160" r="3.5"/><circle cx="358.5" cy="138" r="3.5"/><circle cx="376.5" cy="116" r="3.5"/><circle cx="393" cy="94" r="3.5"/></g><text x="74" y="262" fill="#1f2937">1 bn (1804)</text><text x="244" y="214" text-anchor="end" fill="#1f2937">2 bn (1927)</text><text x="385" y="88" text-anchor="end" fill="#1f2937">8 bn (2022)</text></svg>`;

/** Years taken to add each extra billion. Bar height = 1.5 px per year; baseline y = 260. */
const BILLION_BARS = `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of the number of years taken to add each extra billion people: 1 to 2 billion took 123 years, 2 to 3 billion 33 years, 3 to 4 billion 14 years, 4 to 5 billion 13 years, 5 to 6 billion 12 years, 6 to 7 billion 12 years and 7 to 8 billion 11 years." font-family="sans-serif" font-size="12"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="250" y="22" text-anchor="middle" font-size="14" fill="#1f2937">Years taken to add each extra billion people</text><g stroke="#e5e7eb" stroke-width="1"><line x1="60" y1="230" x2="440" y2="230"/><line x1="60" y1="200" x2="440" y2="200"/><line x1="60" y1="170" x2="440" y2="170"/><line x1="60" y1="140" x2="440" y2="140"/><line x1="60" y1="110" x2="440" y2="110"/><line x1="60" y1="80" x2="440" y2="80"/><line x1="60" y1="50" x2="440" y2="50"/></g><line x1="60" y1="260" x2="440" y2="260" stroke="#334155" stroke-width="1.5"/><line x1="60" y1="260" x2="60" y2="45" stroke="#334155" stroke-width="1.5"/><g fill="#1f2937" text-anchor="end"><text x="54" y="264">0</text><text x="54" y="234">20</text><text x="54" y="204">40</text><text x="54" y="174">60</text><text x="54" y="144">80</text><text x="54" y="114">100</text><text x="54" y="84">120</text><text x="54" y="54">140</text></g><text x="16" y="155" transform="rotate(-90 16 155)" text-anchor="middle" fill="#1f2937">Years taken</text><g fill="#c7d2fe" stroke="#1f2937"><rect x="80" y="75.5" width="36" height="184.5"/><rect x="130" y="210.5" width="36" height="49.5"/><rect x="180" y="239" width="36" height="21"/><rect x="230" y="240.5" width="36" height="19.5"/><rect x="280" y="242" width="36" height="18"/><rect x="330" y="242" width="36" height="18"/><rect x="380" y="243.5" width="36" height="16.5"/></g><g fill="#1f2937" text-anchor="middle"><text x="98" y="70">123</text><text x="148" y="205">33</text><text x="198" y="234">14</text><text x="248" y="235">13</text><text x="298" y="237">12</text><text x="348" y="237">12</text><text x="398" y="238">11</text></g><g fill="#1f2937" text-anchor="middle"><text x="98" y="277">1→2</text><text x="148" y="277">2→3</text><text x="198" y="277">3→4</text><text x="248" y="277">4→5</text><text x="298" y="277">5→6</text><text x="348" y="277">6→7</text><text x="398" y="277">7→8</text></g><text x="250" y="294" text-anchor="middle" fill="#1f2937">World population (billions): from → to</text></svg>`;

/** Generic DTM. Rates: y = 260 − 4.4 × (per 1000). Stage boundaries at x = 130, 210, 290, 370. */
const DTM_GRAPH = `<svg viewBox="0 0 480 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demographic Transition Model with five stages. Birth rate: high and fluctuating around 40 per 1000 in stage 1, still high in stage 2, falls steeply in stage 3, low around 12 to 13 in stage 4, and falls to about 8 in stage 5. Death rate: high and fluctuating in stage 1, falls steeply in stage 2, keeps falling to about 10 in stage 3, stays low in stage 4 and rises slightly to about 11 in stage 5, ending above the birth rate. Total population is low in stage 1, rises most steeply at the end of stage 2 and start of stage 3, levels off in stage 4 and starts to fall in stage 5." font-family="sans-serif" font-size="12"><rect x="0" y="0" width="480" height="310" fill="#ffffff"/><text x="250" y="16" text-anchor="middle" font-size="14" fill="#1f2937">The Demographic Transition Model</text><g fill="#f1f5f9"><rect x="130" y="40" width="80" height="220"/><rect x="290" y="40" width="80" height="220"/></g><g stroke="#94a3b8" stroke-dasharray="3 3"><line x1="130" y1="40" x2="130" y2="260"/><line x1="210" y1="40" x2="210" y2="260"/><line x1="290" y1="40" x2="290" y2="260"/><line x1="370" y1="40" x2="370" y2="260"/></g><g fill="#1f2937" text-anchor="middle" font-size="13"><text x="90" y="34">Stage 1</text><text x="170" y="34">Stage 2</text><text x="250" y="34">Stage 3</text><text x="330" y="34">Stage 4</text><text x="410" y="34">Stage 5</text></g><line x1="50" y1="260" x2="450" y2="260" stroke="#334155" stroke-width="1.5"/><line x1="50" y1="260" x2="50" y2="40" stroke="#334155" stroke-width="1.5"/><g fill="#1f2937" text-anchor="end" font-size="11"><text x="45" y="264">0</text><text x="45" y="220">10</text><text x="45" y="176">20</text><text x="45" y="132">30</text><text x="45" y="88">40</text><text x="45" y="44">50</text></g><text x="14" y="150" transform="rotate(-90 14 150)" text-anchor="middle" font-size="11" fill="#1f2937">Births and deaths per 1000 per year</text><text x="250" y="276" text-anchor="middle" font-size="11" fill="#1f2937">Time →</text><polyline points="50,250 130,248 170,242 210,228 250,205 290,186 330,176 370,172 410,171 450,175" fill="none" stroke="#6366f1" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><polyline points="50,92.8 66,79.6 82,97.2 98,84 114,92.8 130,84 210,88.4 290,198.4 330,207.2 370,202.8 450,224.8" fill="none" stroke="#1f2937" stroke-width="2.5"/><polyline points="50,106 66,88.4 82,114.8 98,92.8 114,110.4 130,101.6 210,189.6 290,216 370,216 450,211.6" fill="none" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="7 4"/><g font-size="11"><line x1="60" y1="294" x2="85" y2="294" stroke="#1f2937" stroke-width="2.5"/><text x="90" y="298" fill="#1f2937">Birth rate</text><line x1="170" y1="294" x2="195" y2="294" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="7 4"/><text x="200" y="298" fill="#1f2937">Death rate</text><line x1="285" y1="294" x2="310" y2="294" stroke="#6366f1" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><text x="315" y="298" fill="#1f2937">Total population</text></g></svg>`;

/** Country Z rates. x = 60 + 3 × (year − 1900); y = 260 − 4.4 × (per 1000). */
const COUNTRY_Z = `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph of Country Z's birth and death rates per 1000, 1900 to 2020. Birth rate: 46 in 1900, 45 in 1920, 44 in 1940, 37 in 1960, 28 in 1980, 20 in 2000, 14 in 2020. Death rate: 32 in 1900, 26 in 1920, 18 in 1940, 12 in 1960, 9 in 1980, 7 in 2000, 7 in 2020." font-family="sans-serif" font-size="12"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="240" y="22" text-anchor="middle" font-size="14" fill="#1f2937">Country Z: birth and death rates, 1900–2020</text><g stroke="#e5e7eb" stroke-width="1"><line x1="60" y1="216" x2="430" y2="216"/><line x1="60" y1="172" x2="430" y2="172"/><line x1="60" y1="128" x2="430" y2="128"/><line x1="60" y1="84" x2="430" y2="84"/><line x1="60" y1="40" x2="430" y2="40"/></g><line x1="60" y1="260" x2="430" y2="260" stroke="#334155" stroke-width="1.5"/><line x1="60" y1="260" x2="60" y2="36" stroke="#334155" stroke-width="1.5"/><g fill="#1f2937" text-anchor="end"><text x="54" y="264">0</text><text x="54" y="220">10</text><text x="54" y="176">20</text><text x="54" y="132">30</text><text x="54" y="88">40</text><text x="54" y="44">50</text></g><g fill="#1f2937" text-anchor="middle"><text x="60" y="277">1900</text><text x="120" y="277">1920</text><text x="180" y="277">1940</text><text x="240" y="277">1960</text><text x="300" y="277">1980</text><text x="360" y="277">2000</text><text x="420" y="277">2020</text></g><text x="245" y="295" text-anchor="middle" fill="#1f2937">Year</text><text x="16" y="150" transform="rotate(-90 16 150)" text-anchor="middle" fill="#1f2937">Rate per 1000 per year</text><polyline points="60,57.6 120,62 180,66.4 240,97.2 300,136.8 360,172 420,198.4" fill="none" stroke="#1f2937" stroke-width="2.5"/><polyline points="60,119.2 120,145.6 180,180.8 240,207.2 300,220.4 360,229.2 420,229.2" fill="none" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="7 4"/><g fill="#1f2937"><circle cx="60" cy="57.6" r="3"/><circle cx="120" cy="62" r="3"/><circle cx="180" cy="66.4" r="3"/><circle cx="240" cy="97.2" r="3"/><circle cx="300" cy="136.8" r="3"/><circle cx="360" cy="172" r="3"/><circle cx="420" cy="198.4" r="3"/></g><g fill="#b91c1c"><circle cx="60" cy="119.2" r="3"/><circle cx="120" cy="145.6" r="3"/><circle cx="180" cy="180.8" r="3"/><circle cx="240" cy="207.2" r="3"/><circle cx="300" cy="220.4" r="3"/><circle cx="360" cy="229.2" r="3"/><circle cx="420" cy="229.2" r="3"/></g><g fill="#1f2937" text-anchor="middle" font-size="11"><text x="66" y="50">46</text><text x="120" y="55">45</text><text x="180" y="59">44</text><text x="244" y="90">37</text><text x="304" y="130">28</text><text x="364" y="165">20</text><text x="420" y="191">14</text></g><g fill="#b91c1c" text-anchor="middle" font-size="11"><text x="70" y="139">32</text><text x="120" y="160">26</text><text x="180" y="195">18</text><text x="240" y="222">12</text><text x="300" y="235">9</text><text x="360" y="244">7</text><text x="420" y="244">7</text></g><g font-size="11"><line x1="300" y1="56" x2="325" y2="56" stroke="#1f2937" stroke-width="2.5"/><text x="330" y="60" fill="#1f2937">Birth rate</text><line x1="300" y1="74" x2="325" y2="74" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="7 4"/><text x="330" y="78" fill="#1f2937">Death rate</text></g></svg>`;

/** World population estimates and UN WPP 2024 medium projection (rounded). x = 60 + 2.5 × (year − 1950); y = 260 − 18 × billions. */
const PROJECTION = `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph of world population. Estimates (solid line): about 2.5 billion in 1950, 6 billion in 1999 and 8 billion in 2022. UN World Population Prospects 2024 medium projection (dashed line): about 9.7 billion in 2050, a peak of about 10.3 billion in the mid-2080s, then about 10.2 billion in 2100." font-family="sans-serif" font-size="12"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="245" y="22" text-anchor="middle" font-size="14" fill="#1f2937">World population: estimates and UN projection</text><g stroke="#e5e7eb" stroke-width="1"><line x1="60" y1="224" x2="440" y2="224"/><line x1="60" y1="188" x2="440" y2="188"/><line x1="60" y1="152" x2="440" y2="152"/><line x1="60" y1="116" x2="440" y2="116"/><line x1="60" y1="80" x2="440" y2="80"/><line x1="60" y1="44" x2="440" y2="44"/></g><line x1="60" y1="260" x2="440" y2="260" stroke="#334155" stroke-width="1.5"/><line x1="60" y1="260" x2="60" y2="40" stroke="#334155" stroke-width="1.5"/><g fill="#1f2937" text-anchor="end"><text x="54" y="264">0</text><text x="54" y="228">2</text><text x="54" y="192">4</text><text x="54" y="156">6</text><text x="54" y="120">8</text><text x="54" y="84">10</text><text x="54" y="48">12</text></g><g fill="#1f2937" text-anchor="middle"><text x="60" y="277">1950</text><text x="185" y="277">2000</text><text x="310" y="277">2050</text><text x="435" y="277">2100</text></g><g stroke="#334155"><line x1="185" y1="260" x2="185" y2="265"/><line x1="310" y1="260" x2="310" y2="265"/><line x1="435" y1="260" x2="435" y2="265"/></g><text x="250" y="294" text-anchor="middle" fill="#1f2937">Year</text><text x="16" y="150" transform="rotate(-90 16 150)" text-anchor="middle" fill="#1f2937">Population (billions)</text><polyline points="60,215 182.5,152 240,116" fill="none" stroke="#1f2937" stroke-width="2.5"/><polyline points="240,116 310,85.4 397.5,74.6 435,76.4" fill="none" stroke="#1f2937" stroke-width="2.5" stroke-dasharray="7 4"/><g fill="#c7d2fe" stroke="#1f2937"><circle cx="60" cy="215" r="3.5"/><circle cx="182.5" cy="152" r="3.5"/><circle cx="240" cy="116" r="3.5"/><circle cx="310" cy="85.4" r="3.5"/><circle cx="397.5" cy="74.6" r="3.5"/><circle cx="435" cy="76.4" r="3.5"/></g><g fill="#1f2937" font-size="11"><text x="68" y="232">2.5 bn (1950)</text><text x="190" y="168">6 bn (1999)</text><text x="247" y="132">8 bn (2022)</text><text x="303" y="78" text-anchor="end">9.7 bn (2050)</text><text x="455" y="62" text-anchor="end">10.3 bn peak (mid-2080s)</text><text x="455" y="94" text-anchor="end">10.2 bn (2100)</text></g><g font-size="11"><line x1="75" y1="52" x2="100" y2="52" stroke="#1f2937" stroke-width="2.5"/><text x="105" y="56" fill="#1f2937">Estimate</text><line x1="75" y1="68" x2="100" y2="68" stroke="#1f2937" stroke-width="2.5" stroke-dasharray="7 4"/><text x="105" y="72" fill="#1f2937">UN projection (medium)</text></g></svg>`;

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1
  // =========================================================================
  {
    id: "population-growth-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "population-growth-m1-q01",
        question: "According to the UN, on 15 November of which year did the world's population reach **8 billion**?",
        options: ["2022", "2011", "1999", "2030"],
        answerIndex: 0,
        explanation:
          "The UN marked 15 November 2022 as the day the world reached 8 billion people. 2011 is a tempting slip — that was the **7 billion** milestone, only 11 years earlier. 1999 was 6 billion, and 2030 is in the future.",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["Each recent billion has taken roughly 11–12 years. 7 billion was reached in 2011 — add about 11 years."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q02",
        question: "How is the **birth rate** of a country usually measured?",
        options: [
          "The average number of children each woman has in her lifetime",
          "The number of live births per 1000 people per year",
          "The number of live births per 100 people per year",
          "The number of babies who die before their first birthday per 1000 live births",
        ],
        answerIndex: 1,
        explanation:
          "Birth rate (the crude birth rate) = live births **per 1000 people per year**. The 'average number of children per woman' is the **total fertility rate**, a different measure. Deaths of babies under one per 1000 live births is the **infant mortality rate**.",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["Geographers measure birth and death rates 'per thousand' (‰), not per hundred."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q03",
        question: "In which stage of the Demographic Transition Model does the **death rate fall rapidly** while the **birth rate stays high**?",
        options: ["Stage 1", "Stage 4", "Stage 2", "Stage 3"],
        answerIndex: 2,
        explanation:
          "In **stage 2** (early expanding) better food, clean water and medicine make the death rate fall fast, but the birth rate stays high — so the population grows rapidly. In stage 3 it is the **birth rate** that starts to fall; in stage 1 both rates are high.",
        difficulty: "warmup",
        guideRef: "demographic-transition",
        hints: ["Which line drops first on the DTM graph — births or deaths?"],
        strategy: "Sketch it",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q04",
        question: "What does the UN's **World Population Prospects 2024** project for the world's population?",
        options: [
          "A peak of about 8.5 billion in the 2030s",
          "About 15 billion by 2100, and still rising",
          "A peak of about 12 billion in the 2050s",
          "A peak of about 10.3 billion in the mid-2080s, then a slight fall",
        ],
        answerIndex: 3,
        explanation:
          "UN WPP 2024 (medium projection) has world population peaking at about **10.3 billion in the mid-2080s**, then easing to about 10.2 billion by 2100. The idea that population will keep rising for ever (15 billion and climbing) is a common misconception — fertility is falling in most countries.",
        difficulty: "warmup",
        guideRef: "future-population",
        hints: ["The UN expects growth to slow and stop in the second half of this century."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q05",
        question:
          "A country has a birth rate of **36 per 1000** and a death rate of **9 per 1000**. What is its rate of natural increase?",
        options: ["27%", "2.7%", "4.5%", "0.27%"],
        answerIndex: 1,
        explanation:
          "Rate of natural increase (%) = (BR − DR) ÷ 10 = (36 − 9) ÷ 10 = 27 ÷ 10 = **2.7%**. 27% forgets that the rates are per 1000, not per 100 — you must divide by 10 to turn ‰ into %. 4.5% comes from adding the two rates instead of subtracting.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Natural increase = births minus deaths.",
          "36 − 9 = 27 per 1000. How do you turn 'per 1000' into 'per 100' (a percentage)?",
          "Divide by 10.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q06",
        question: "Study the bar chart. Which statement is best supported by it?",
        diagram: BILLION_BARS,
        options: [
          "The time needed to add each extra billion fell sharply, from 123 years to about 11–14 years",
          "It takes longer to add each billion as the population gets bigger",
          "The world's population grew by the same amount in every century",
          "The world's population is now falling",
        ],
        answerIndex: 0,
        explanation:
          "The first bar (1 → 2 billion) is 123 years; from 3 → 4 billion onwards each bar is only 11–14 years. So each extra billion has arrived far faster. 'It takes longer as the population gets bigger' reads the chart backwards — the bars get **shorter**. Nothing on the chart shows a fall in population: every bar is another billion **added**.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Read the axis title first: what does a tall bar mean?",
          "Compare the first bar with the last three bars.",
        ],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q07",
        question:
          "Study the DTM graph. Why does the **total population** line rise most steeply around the end of stage 2 and the start of stage 3?",
        diagram: DTM_GRAPH,
        options: [
          "The birth rate reaches its highest point there",
          "The death rate starts to rise there",
          "Immigration is highest in these stages",
          "The gap between the birth rate and the death rate is widest there",
        ],
        answerIndex: 3,
        explanation:
          "Population grows by births minus deaths. At the end of stage 2 the death rate has fallen to about 16 per 1000 while the birth rate is still about 39 — the **widest gap** — so natural increase is greatest. The birth rate is no higher than in stage 1, so 'the birth rate peaks' is wrong; and the DTM ignores migration altogether.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Population changes by births − deaths. Where is that difference biggest?",
          "Measure the vertical gap between the solid and dashed lines at each stage boundary.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q08",
        question:
          "In Japan the death rate is now **higher** than the birth rate. Ignoring migration, what is happening to Japan's population?",
        options: [
          "Natural increase — the population is rising slowly",
          "Nothing — the population stays exactly the same",
          "Natural decrease — the population is falling",
          "Rapid growth — because people live longer",
        ],
        answerIndex: 2,
        explanation:
          "When deaths outnumber births there is **natural decrease**, so the population falls (Japan's population has been shrinking since around 2010). 'Rapid growth because people live longer' is a misconception: long lives raise the number of elderly people, but with so few births the total still falls.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: ["Births add people; deaths remove them.", "If more are removed than added each year, which way does the total go?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q09",
        question:
          "Which change helped death rates fall in the 1800s and early 1900s, so that world population growth sped up?",
        options: [
          "Families chose to have more children",
          "Contraception became widely available",
          "Clean piped water and sewers cut deaths from diseases such as cholera",
          "Millions of people migrated from Europe to the Americas",
        ],
        answerIndex: 2,
        explanation:
          "Clean water and proper sewers stopped water-borne diseases like cholera and typhoid, so the **death rate** fell. Migration from Europe to the Americas moved people around but did not change the **world** total. Contraception lowers the birth rate, not the death rate.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "The question is about the **death** rate. Cross out anything that is about births.",
          "Does moving people between continents change the world total?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q10",
        question:
          "Study the data for Country W.\n\n| Year | Birth rate (per 1000) | Death rate (per 1000) |\n|---|---|---|\n| 1990 | 36 | 10 |\n| 2005 | 29 | 8 |\n| 2020 | 22 | 7 |\n\nWhich DTM stage best fits Country W over this period?",
        options: ["Stage 1", "Stage 2", "Stage 4", "Stage 3"],
        answerIndex: 3,
        explanation:
          "The death rate is already low and only edging down (10 → 7), while the birth rate is falling steadily (36 → 22). A birth rate that is falling fast, with a low death rate, is **stage 3** — the population is still growing, but more slowly. It is not stage 2, because in stage 2 the **death rate** falls fast while the birth rate stays high. It is not yet stage 4: a birth rate of 22 is still well above the death rate, so the population is growing by about 1.5% a year.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Look at the **trend** in each rate, not just the 2020 numbers.",
          "Which rate is changing fastest — births or deaths?",
          "Stage 3 is when the birth rate falls quickly towards the (already low) death rate.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q11",
        question: "According to UN projections, which region is expected to provide **much of the world's population growth** between now and 2050?",
        options: ["Sub-Saharan Africa", "Europe", "East Asia", "North America"],
        answerIndex: 0,
        explanation:
          "Sub-Saharan Africa still has high fertility and a very young population, so the UN expects much of the growth to 2050 to happen there. Europe and East Asia (including China, whose population fell in 2022) have fertility well below replacement level and are expected to shrink.",
        difficulty: "core",
        guideRef: "future-population",
        hints: ["Which region has the highest fertility rates today?", "Think of Niger and Nigeria versus Japan, China and Italy."],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q12",
        question: "What does the **infant mortality rate** measure?",
        options: [
          "Deaths of children under five per 1000 people",
          "Deaths of babies under one year old per 1000 live births",
          "Deaths of babies under one year old per 1000 people in the population",
          "The number of babies born per 1000 women",
        ],
        answerIndex: 1,
        explanation:
          "Infant mortality = deaths of babies **under one year old per 1000 live births** in a year. The version 'per 1000 people in the population' uses the wrong comparison — it must be per 1000 **live births**. Deaths under five is a separate measure (child or under-5 mortality).",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: ["'Infant' means a baby in its first year.", "The rate compares baby deaths with the number of babies born, not with the whole population."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q13",
        question:
          "The **rule of 70** says: doubling time (years) ≈ 70 ÷ growth rate (%). A country's population is growing at **2.8% a year**. About how long will it take to double?",
        options: ["196 years", "28 years", "35 years", "25 years"],
        answerIndex: 3,
        explanation:
          "70 ÷ 2.8 = **25 years**. 196 comes from multiplying (70 × 2.8) instead of dividing. 35 years is the doubling time for 2% growth (70 ÷ 2), so it uses the wrong rate.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Faster growth should mean a **shorter** doubling time — so you divide by the rate.",
          "70 ÷ 2.8: try 70 ÷ 28 and then multiply by 10.",
          "28 × 2.5 = 70.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q14",
        question: "Which is the **strongest** criticism of using the DTM to predict what will happen to a country such as Niger?",
        options: [
          "The DTM does not show birth rates",
          "The DTM is based on the past experience of European countries such as the UK, and today's lower-income countries may not follow the same path or timescale",
          "The DTM has only ever been used to study Japan",
          "The DTM includes migration, which makes it too complicated",
        ],
        answerIndex: 1,
        explanation:
          "The DTM was built from the history of industrialising countries like the UK, where the transition took well over a century. Today's lower-income countries have different cultures, economies and access to imported medicine, so they may move faster, slower or get 'stuck'. The claim that the DTM includes migration is false — it **ignores** migration, which is itself a limitation.",
        difficulty: "challenge",
        guideRef: "demographic-transition",
        hints: [
          "Which countries' history was the model drawn from?",
          "Two options are simply false about the model — check what the DTM actually shows.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q15",
        question: "Why does the UN give future world population as a **range** of possible figures, as well as a single 'medium' projection?",
        options: [
          "Future fertility is uncertain, and small differences in births per woman add up to big differences over decades",
          "Nobody has any idea how many people are alive today",
          "The UN only counts people who live in cities",
          "Death rates will definitely rise sharply after 2050",
        ],
        answerIndex: 0,
        explanation:
          "Projections depend on **assumptions** about future births, deaths and migration. A difference of just half a child per woman, repeated over several generations, changes the 2100 total by billions — so the UN shows a range. Today's population is estimated fairly well from censuses and surveys, so 'nobody knows today's population' is an exaggeration.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "A projection is not a count — what does it have to assume?",
          "Which assumption has the biggest effect over 80 years: births, deaths or migration?",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q16",
        question:
          "Edward Jenner's **smallpox vaccine (1796)** and the mass production of **penicillin from the 1940s** both accelerated world population growth. How did they do this?",
        options: [
          "They raised the total fertility rate by encouraging larger families",
          "They doubled wheat and rice harvests across Asia",
          "They cut deaths from infectious diseases so more people survived to adulthood",
          "They increased migration between Europe and North America",
        ],
        answerIndex: 2,
        explanation:
          "Vaccines prevent deadly infectious diseases like smallpox, and antibiotics like penicillin cure bacterial infections — both sharply **lowered death rates**, allowing far more children to reach adulthood and have families of their own. High-yield wheat and rice belonged to the **Green Revolution** in farming, not medicine, and global growth exploded mainly because death rates fell rather than because fertility rose.",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["Vaccines and antibiotics are medical breakthroughs — do they change births or deaths?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q17",
        question:
          "In one year, a country records **140,000 births**, **110,000 deaths**, **45,000 immigrants** and **25,000 emigrants**. What is its **overall population change** that year?",
        options: ["+30,000", "+10,000", "+100,000", "+50,000"],
        answerIndex: 3,
        explanation:
          "Overall population change = (births − deaths) + (immigrants − emigrants) = (140,000 − 110,000) + (45,000 − 25,000) = +30,000 + 20,000 = **+50,000**. +30,000 is the natural increase alone (forgetting migration), +10,000 subtracts net migration instead of adding it, and +100,000 wrongly adds emigrants rather than subtracting them.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Work out natural change (births − deaths) and net migration (immigrants − emigrants) separately.",
          "Then add those two results together.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q18",
        question:
          "The Demographic Transition Model was first described in **1929** by the American demographer Warren Thompson. Which regions' historical experience was it mainly based on?",
        options: [
          "Sub-Saharan Africa and South Asia",
          "Europe and North America",
          "East Asia and Oceania",
          "South America and the Middle East",
        ],
        answerIndex: 1,
        explanation:
          "Warren Thompson built the DTM mainly from the demographic history of **Europe and North America** as they industrialised. This Eurocentric origin is why geographers warn that poorer countries in Africa or Asia today may move through the stages at a very different speed or follow a different path.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Think about which parts of the world industrialised in the 18th and 19th centuries.",
          "Remember the main criticism of the DTM: it relies on the history of countries such as the UK.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q19",
        question:
          "A 2020 study in *The Lancet* by the **IHME** projected world population peaking at about **9.7 billion in the 2060s**, whereas **UN WPP 2024** projects about **10.3 billion in the mid-2080s**. What mainly explains why the IHME forecast is lower and earlier?",
        options: [
          "It leaves sub-Saharan Africa out of the world total",
          "It assumes global death rates will double by 2040",
          "It assumes fertility will fall faster as girls' education and access to contraception improve",
          "It excludes international migration from the global population total",
        ],
        answerIndex: 2,
        explanation:
          "Fertility assumptions make the biggest difference to long-term projections. The IHME study assumed that improving **girls' education and access to contraception** would bring birth rates down faster than the UN expects, leading to an earlier, lower peak. International migration cannot explain a difference in the **world** total because migrants only move between countries, not off the planet.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Which assumption has the largest impact on global population forecasts over several decades?",
          "Ask yourself whether international migration can change the total number of people on Earth.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-growth-m1-q20",
        question:
          "Replacement-level fertility is about **2.1** children per woman in high-income countries, yet it is **higher than 2.1** in countries where many children die young. Why?",
        options: [
          "More children die before reaching adulthood, so women need more births on average for two children to survive and become parents",
          "Life expectancy is longer in countries with high child mortality",
          "High-income countries only keep replacement at 2.1 through immigration",
          "Each child in a lower-income country has to replace four adults rather than two",
        ],
        answerIndex: 0,
        explanation:
          "Two children are needed to replace two parents, and the extra 0.1 in rich countries covers child deaths and the slight excess of boys born. Where **more children die before adulthood**, a larger buffer above 2.0 is required so that enough children survive to have families of their own. High child mortality lowers life expectancy rather than raising it, and replacement-level fertility measures births only, ignoring migration.",
        difficulty: "challenge",
        guideRef: "birth-death-rates",
        hints: [
          "Why is replacement level 2.1 instead of exactly 2.0 even in wealthy countries?",
          "Now think what happens to that extra buffer when infant and child mortality are much higher.",
        ],
        strategy: "Cause → process → effect",
      },
    ],
  },
  // =========================================================================
  // MCQ PAPER 2
  // =========================================================================
  {
    id: "population-growth-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "population-growth-m2-q01",
        question:
          "A graph of world population over the last 1000 years is almost flat for centuries and then shoots steeply upwards. What is this shape called?",
        options: ["An S-curve", "A bell curve", "A J-curve", "A U-curve"],
        answerIndex: 2,
        explanation:
          "A long, nearly flat line followed by a very steep rise looks like the letter **J**. An S-curve would level off again at the top — world population has not yet done that, although the UN expects growth to level off later this century.",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["Picture a capital letter that is flat at the bottom and then goes straight up."],
        strategy: "Sketch it",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q02",
        question: "What is the **total fertility rate (TFR)**?",
        options: [
          "The number of live births per 1000 people per year",
          "The number of women aged 15–49 in a country",
          "The percentage of babies who survive to age five",
          "The average number of children a woman is expected to have in her lifetime",
        ],
        answerIndex: 3,
        explanation:
          "TFR is the **average number of children per woman** over her lifetime (Singapore's resident TFR was about 0.97 in 2023). Live births per 1000 people per year is the **birth rate** — a different measure that also depends on how many young adults a country has.",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["TFR is measured 'per woman', not 'per 1000 people'."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q03",
        question: "In which stage of the DTM are **both** birth and death rates low, so the population is fairly stable?",
        options: ["Stage 4", "Stage 1", "Stage 2", "Stage 3"],
        answerIndex: 0,
        explanation:
          "In **stage 4** both rates are low (around 10 per 1000), so population growth is slow or stable — the UK is the usual example. Stage 1 is also fairly stable, but because **both rates are high**, not low.",
        difficulty: "warmup",
        guideRef: "demographic-transition",
        hints: ["Two stages have a fairly stable population. In which one are both rates **low**?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q04",
        question: "In 2023, according to UN estimates, which country overtook China to become the **most populous** country in the world?",
        options: ["The United States", "India", "Nigeria", "Indonesia"],
        answerIndex: 1,
        explanation:
          "UN estimates show **India** overtaking China in 2023. China's population began to fall in 2022 (for the first time in about six decades), while India's is still growing. The USA is third, far behind both.",
        difficulty: "warmup",
        guideRef: "future-population",
        hints: ["Only two countries have more than 1 billion people. China's population has started to fall."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q05",
        question:
          "Study the table.\n\n| Country | Birth rate (per 1000) | Death rate (per 1000) |\n|---|---|---|\n| Country A | 38 | 12 |\n| Country B | 42 | 18 |\n| Country C | 28 | 5 |\n| Country D | 46 | 21 |\n\nWhich country has the **highest rate of natural increase**?",
        options: ["Country A", "Country B", "Country C", "Country D"],
        answerIndex: 0,
        explanation:
          "Work out BR − DR for each: A = 26, B = 24, C = 23, D = 25 per 1000, i.e. 2.6%, 2.4%, 2.3% and 2.5%. **Country A** is highest. Country D is the trap: it has the highest **birth rate** (46), but its high death rate (21) cancels much of that out.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Don't just pick the biggest birth rate — growth depends on births **minus** deaths.",
          "Subtract DR from BR for all four countries.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q06",
        question:
          "World population reached about 1 billion in 1804, 2 billion in 1927 and 3 billion in 1960. How many years did it take to **triple** from 1 billion to 3 billion?",
        options: ["33 years", "123 years", "156 years", "56 years"],
        answerIndex: 2,
        explanation:
          "Tripling from 1 billion means reaching 3 billion: 1960 − 1804 = **156 years**. 123 years is only the first step (1 → 2 billion) and 33 years only the second (2 → 3 billion); you need both steps together (123 + 33 = 156). Notice how much faster the second billion was than the first.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: ["Tripling 1 billion means reaching 3 billion — so which two years do you need?", "Subtract the year for 1 billion from the year for 3 billion."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q07",
        question: "Study the DTM graph. In which stage does the **birth rate fall below the death rate**?",
        diagram: DTM_GRAPH,
        options: ["Stage 4", "Stage 5", "Stage 1", "Stage 3"],
        answerIndex: 1,
        explanation:
          "On the graph the solid birth-rate line crosses below the dashed death-rate line in **stage 5** (birth rate about 8, death rate about 11 per 1000), so the total population starts to fall. In stage 4 both rates are low but the birth rate (about 12–13) is still slightly above the death rate (about 10).",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: ["Use the key: which line is births and which is deaths?", "Find where the two lines cross."],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q08",
        question: "A town of **50,000** people had **600** live births last year. What was its birth rate?",
        options: ["1.2 per 1000", "120 per 1000", "83 per 1000", "12 per 1000"],
        answerIndex: 3,
        explanation:
          "Birth rate = births ÷ population × 1000 = 600 ÷ 50,000 × 1000 = **12 per 1000**. 1.2 is the figure per 100 (a percentage), not per 1000. 83 comes from dividing the population by the births — the wrong way round.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: ["Births go on top: births ÷ population.", "Then multiply by 1000 to get 'per 1000'.", "600 ÷ 50 = 12, because 50,000 ÷ 1000 = 50."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q09",
        question: "Why did world population grow only **very slowly** for most of human history before about 1800?",
        options: [
          "Birth rates were very low because families chose to have few children",
          "No one migrated between countries",
          "People lived much longer but had fewer children",
          "Death rates were high because of disease, famine and poor hygiene, cancelling out high birth rates",
        ],
        answerIndex: 3,
        explanation:
          "Before about 1800 birth rates were **high**, but so were death rates: infectious disease, famine, dirty water and war killed many people, especially babies and children. Births and deaths nearly cancelled out. The idea that people chose small families gets it backwards — birth rates were high.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: ["Slow growth means births and deaths were nearly equal.", "Were they both low or both high?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q10",
        question:
          "Study the graph. According to the UN projection, by about how much does world population change **between 2050 and 2100**?",
        diagram: PROJECTION,
        options: ["It rises by about 0.5 billion", "It rises by about 2.2 billion", "It falls by about 0.1 billion", "It rises by about 10.2 billion"],
        answerIndex: 0,
        explanation:
          "2100 value − 2050 value = 10.2 − 9.7 = a rise of **0.5 billion**. The population climbs to the peak (10.3 billion) and then dips a little, but it still ends higher than in 2050. 'Falls by 0.1 billion' only measures the dip after the peak (10.3 → 10.2). 10.2 billion is the 2100 **total**, not the change, and 2.2 billion is the change from 2022 (8 billion) to 2100.",
        difficulty: "core",
        guideRef: "future-population",
        hints: ["Read off the 2050 value and the 2100 value.", "A change is a difference between two values, not a total.", "Ignore what happens in between — compare only the start and end of the period."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q11",
        question: "Which country is the best example of **stage 5** of the DTM?",
        options: ["Niger", "Bangladesh", "Japan", "The United Kingdom"],
        answerIndex: 2,
        explanation:
          "**Japan** has a death rate higher than its birth rate, and its population has been falling — stage 5. The UK is usually placed in stage 4: both rates are low (around 10 per 1000) and close together, but its death rate has not been clearly and steadily above its birth rate the way Japan's has. Niger (very high birth rate) fits stage 2, and Bangladesh (falling birth rate) stage 3.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: ["Stage 5 = the population is falling because deaths exceed births.", "Which of these countries is famous for an ageing, shrinking population?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q12",
        question: "Which change would most **directly** lower a country's infant mortality rate?",
        options: [
          "A rise in the birth rate",
          "More trained midwives and clinics for safe childbirth",
          "A fall in the number of elderly people",
          "A higher retirement age",
        ],
        answerIndex: 1,
        explanation:
          "Infant mortality is about babies dying in their first year, so **safe childbirth care** (midwives, clinics, vaccinations, clean water) cuts it directly. A rise in the birth rate does not lower a **rate** of baby deaths per 1000 live births; changes among elderly people do not affect babies at all.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: ["Who does the infant mortality rate measure?", "Which option actually helps newborn babies survive?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q13",
        question:
          "Japan's death rate (about 12–13 per 1000 in recent years) is much **higher** than Bangladesh's (only about 5–6 per 1000), even though people in Japan live about ten years longer on average. Why?",
        options: [
          "Japan has a much larger share of elderly people, and older people are more likely to die in any one year",
          "Healthcare in Bangladesh is better than healthcare in Japan",
          "Death rates are calculated per 1000 women, not per 1000 people",
          "Japan has a higher infant mortality rate than Bangladesh",
        ],
        answerIndex: 0,
        explanation:
          "The death rate counts deaths per 1000 **people**, so it depends on the **age structure**. Almost 3 in 10 Japanese people are 65 or over, so many deaths happen each year even though each person lives a long life. Bangladesh's population is much younger, so there are fewer deaths per 1000 people even though life expectancy is lower. Japan's infant mortality is actually among the **lowest** in the world.",
        difficulty: "challenge",
        guideRef: "birth-death-rates",
        hints: [
          "Which age group is most likely to die in a given year?",
          "Compare the age structure of an ageing country with a youthful one.",
          "A crude death rate is affected by how old the population is, not just by healthcare.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q14",
        question: "Study the graph of Country Z. During which period was Country Z **most clearly in stage 2** of the DTM?",
        diagram: COUNTRY_Z,
        options: ["1960–2020", "1980–2000", "2000–2020", "1900–1940"],
        answerIndex: 3,
        explanation:
          "From 1900 to 1940 the death rate fell fast (32 → 18 per 1000) while the birth rate stayed high (46 → 44) — the signature of **stage 2**. From 1960 onwards the birth rate falls steeply (37 → 14), which is stage 3 behaviour, so 1960–2020 and 1980–2000 do not fit.",
        difficulty: "challenge",
        guideRef: "demographic-transition",
        hints: [
          "Stage 2: which rate falls, and which stays high?",
          "Check each period — is the birth rate steady or falling?",
          "The birth rate only starts to drop sharply after 1940.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q15",
        question:
          "Imagine a youthful country's TFR fell to replacement level (about 2.1) overnight. Its population would **still keep growing for decades**. Why?",
        options: [
          "Replacement level means the population doubles every generation",
          "Death rates would immediately rise",
          "A large share of its people are children who have not yet had families, so the number of births stays high for years",
          "TFR has no effect on population size",
        ],
        answerIndex: 2,
        explanation:
          "This is **population momentum**. A youthful country has huge numbers of children who will soon become parents. Even at about two children each, so many parents means many births — and few deaths, because the population is young. Replacement level means each generation roughly **replaces** itself, not doubles.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Think about how many future parents are already alive.",
          "The number of births depends roughly on (number of women of child-bearing age) × (children each woman has).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q16",
        question:
          "In the Demographic Transition Model, Stage 1 is called **high stationary**. Why is the word 'stationary' used?",
        options: [
          "Total population has already reached its highest possible level",
          "High birth rates and high death rates roughly cancel out, so the total population stays low and changes very slowly",
          "Birth and death rates never fluctuate from year to year",
          "No people are allowed to migrate in or out of the area",
        ],
        answerIndex: 1,
        explanation:
          "'Stationary' means the **total population** stays fairly steady — in Stage 1 it remains low because high birth rates are balanced out by high death rates from famine, disease and war. Students often think 'stationary' means the lines are completely flat, but in Stage 1 both birth and death rates **fluctuate** sharply from year to year.",
        difficulty: "warmup",
        guideRef: "demographic-transition",
        hints: ["Check what happens to the total population line during Stage 1 on the DTM graph."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q17",
        question:
          "World population reached **3 billion in 1960** and **4 billion in 1974**. On average, roughly how many million people were added **each year** during that 14-year span?",
        options: ["About 14 million", "About 91 million", "About 286 million", "About 71 million"],
        answerIndex: 3,
        explanation:
          "1 billion (1,000 million) people were added in 14 years: 1,000 ÷ 14 ≈ 71.4, so **about 71 million per year**. 286 million wrongly divides the total 4 billion by 14 instead of dividing the **increase** (1 billion). 91 million is the faster annual addition between 2011 and 2022 (1,000 ÷ 11), and 14 million confuses the number of years with millions of people.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "How many people were added between 3 billion and 4 billion?",
          "Convert 1 billion into 1,000 million, then divide by 14 years.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q18",
        question:
          "In **2023**, which country recorded the **lowest total fertility rate in the world**, at about **0.72** children per woman?",
        options: ["South Korea", "Japan", "Singapore", "China"],
        answerIndex: 0,
        explanation:
          "**South Korea's** TFR fell to about **0.72** in 2023 — the lowest in the world and roughly one-third of replacement level (2.1). Singapore's resident TFR (0.97 in 2023) and Japan's TFR (about 1.2) are also very low, making them tempting distractors, but South Korea's figure was lower still.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "All four countries are in East or Southeast Asia and have very low fertility.",
          "Singapore's resident TFR was 0.97 and Japan's was about 1.2 — which country was even lower?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q19",
        question:
          "In one year, a country experiences a **natural decrease of 15,000** people, yet its **total population grows by 25,000** over that same year. What must its **net migration** have been?",
        options: ["+10,000", "−40,000", "+40,000", "+25,000"],
        answerIndex: 2,
        explanation:
          "Total change = natural change + net migration, so +25,000 = −15,000 + net migration. Adding 15,000 to both sides gives net migration = **+40,000** (40,000 more immigrants than emigrants). +10,000 is the classic slip of subtracting 15,000 from 25,000 instead of realising migration had to cancel out the 15,000 natural loss first and then add 25,000 more.",
        difficulty: "challenge",
        guideRef: "birth-death-rates",
        hints: [
          "Start from population change = natural change + net migration.",
          "Immigration has to make up for the 15,000 people lost naturally AND add another 25,000 on top.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m2-q20",
        question:
          "A steady **2% annual growth rate** adds **20 million** people a year to a population of 1 billion, but adds **160 million** people a year to a population of 8 billion. What does this help explain?",
        options: [
          "Why the world's percentage growth rate has doubled since the 1960s",
          "Why the world population line bends sharply upwards into a J-curve instead of rising in a straight line",
          "Why death rates must rise once a population passes 8 billion",
          "Why doubling time stays fixed at 123 years regardless of population size",
        ],
        answerIndex: 1,
        explanation:
          "Population grows like compound interest: each year's percentage applies to an ever-larger base, so even a steady growth rate adds larger and larger numbers each year and **bends the curve sharply upwards into a J-shape**. The global percentage growth rate has actually **fallen** since the 1960s (from over 2% to below 1%), not doubled.",
        difficulty: "challenge",
        guideRef: "growth-over-time",
        hints: [
          "Compare how steep a graph looks when it adds 20 million a year versus 160 million a year.",
          "Think about the compound-interest analogy for population growth.",
        ],
        strategy: "Cause → process → effect",
      },
    ],
  },
  // =========================================================================
  // MCQ PAPER 3
  // =========================================================================
  {
    id: "population-growth-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "population-growth-m3-q01",
        question: "In about which year did the world's population first reach **1 billion**?",
        options: ["1927", "1804", "1650", "1900"],
        answerIndex: 1,
        explanation:
          "The world reached about 1 billion people around **1804**. 1927 is when it reached **2 billion** — it took about 123 years to add that second billion.",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["It was early in the Industrial Revolution, at the start of the 19th century."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q02",
        question: "When does **natural increase** happen?",
        options: [
          "When the birth rate is higher than the death rate",
          "When the death rate is higher than the birth rate",
          "When more people move into a country than leave it",
          "When life expectancy falls",
        ],
        answerIndex: 0,
        explanation:
          "Natural increase = more **births** than **deaths**. More people moving in than leaving is **net migration**, which is a different way a population can grow — the word 'natural' tells you migration is left out.",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["'Natural' change only counts births and deaths."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q03",
        question: "What does the **Demographic Transition Model** show?",
        options: [
          "Only the total population of one country",
          "How many people live in rural and urban areas",
          "How many people migrate in and out of a country",
          "How birth rates, death rates and total population change over time as a country develops",
        ],
        answerIndex: 3,
        explanation:
          "The DTM tracks **birth rate, death rate and total population** through five stages as a country develops. It does **not** include migration — one of its main limitations.",
        difficulty: "warmup",
        guideRef: "demographic-transition",
        hints: ["Picture the DTM graph: how many lines does it have, and what are they?"],
        strategy: "Sketch it",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q04",
        question: "Which of these is projected by the UN to have a **shrinking** population in the coming decades?",
        options: ["Sub-Saharan Africa", "Nigeria", "Europe", "Niger"],
        answerIndex: 2,
        explanation:
          "**Europe** has fertility well below replacement level and an ageing population, so the UN projects its population to fall. Sub-Saharan Africa, including Nigeria and Niger, has high fertility and a young population, so it is projected to keep growing strongly.",
        difficulty: "warmup",
        guideRef: "future-population",
        hints: ["Which of these has an ageing population with few births per woman?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q05",
        question: "A country has a birth rate of **8 per 1000** and a death rate of **12 per 1000**. What is its rate of natural increase?",
        options: ["0.4%", "4%", "−4%", "−0.4%"],
        answerIndex: 3,
        explanation:
          "(BR − DR) ÷ 10 = (8 − 12) ÷ 10 = −4 ÷ 10 = **−0.4%**. The minus sign matters: deaths exceed births, so this is natural **decrease**. 0.4% has the right size but the wrong sign; −4% forgets to divide by 10.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: ["Always do births minus deaths — the order matters.", "Is 8 − 12 positive or negative?", "Then divide by 10."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q06",
        question: "Study the graph. What does it show about world population growth since 1800?",
        diagram: JCURVE,
        options: [
          "Population grew at a steady rate throughout",
          "Growth was slow at first, then much faster, especially after about 1950",
          "Population fell between 1900 and 1950",
          "Growth was fastest before 1900 and has slowed since",
        ],
        answerIndex: 1,
        explanation:
          "The line is almost flat from 1804 (1 billion) to 1927 (2 billion), then gets steeper and steeper: from 1974 to 2022 it added about a billion every 11–13 years. That is a **J-curve**. 'Growth was fastest before 1900' reads it backwards — the steepest part is on the right.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: ["Where is the line flattest, and where is it steepest?", "A steeper slope means faster growth."],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q07",
        question: "Why does the **birth rate** fall in stage 3 of the DTM?",
        options: [
          "The death rate rises sharply, so families have fewer children",
          "Every country in stage 3 brings in a one-child policy",
          "More girls stay in education, contraception becomes available and children are less needed as farm workers",
          "Fewer babies survive, so parents give up having children",
        ],
        answerIndex: 2,
        explanation:
          "In stage 3, education for girls and women, access to contraception, moving to cities (where children cost more and are not needed on farms) and lower infant mortality all lead families to have fewer children. It is not that 'fewer babies survive' — the opposite: because **more** babies survive, parents no longer need extra children as insurance. Very few countries have used a one-child policy.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "In stage 3 the death rate is still falling, not rising.",
          "Think about education, contraception and the cost of children in towns.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q08",
        question:
          "A country has **40 million** people and a rate of natural increase of **1.5%**. Ignoring migration, about how many people are added by natural increase in one year?",
        options: ["600,000", "60,000", "6 million", "1.5 million"],
        answerIndex: 0,
        explanation:
          "1.5% of 40,000,000 = 0.015 × 40,000,000 = **600,000**. 6 million treats 1.5% as 15%; 60,000 treats it as 0.15%. 1.5 million mixes up the percentage with a number of people.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: ["1% of 40 million is 400,000.", "1.5% is one and a half times that."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q09",
        question: "What is the **main** reason the UN projects world population growth to slow and then stop later this century?",
        options: [
          "Fertility rates are falling in most countries as they develop",
          "Death rates are expected to rise sharply worldwide",
          "The world will run out of food in 2050",
          "Migration between countries will reduce the world's population",
        ],
        answerIndex: 0,
        explanation:
          "Projected slowdown comes from **falling fertility**: the world average is now only a little above 2 children per woman, and more and more countries are below replacement level. Migration cannot change the **world** total — it only moves people between countries. Death rates are expected to keep falling, not rise.",
        difficulty: "core",
        guideRef: "future-population",
        hints: ["Can migration change the number of people on Earth?", "Which is falling almost everywhere: births per woman or life expectancy?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q10",
        question:
          "Study the table.\n\n| Country | Birth rate (per 1000) | Death rate (per 1000) |\n|---|---|---|\n| Country P | 45 | 17 |\n| Country Q | 24 | 7 |\n| Country R | 11 | 10 |\n| Country S | 7 | 12 |\n\nWhich country is most likely to be in **stage 3** of the DTM?",
        options: ["Country P", "Country R", "Country Q", "Country S"],
        answerIndex: 2,
        explanation:
          "Stage 3: the death rate is already low and the birth rate is falling but still moderate — **Country Q** (24 and 7). Country P (very high birth rate, falling death rate) fits stage 2; Country R (both low and nearly equal) stage 4; Country S (deaths exceed births) stage 5.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: ["Match each country to a stage, then pick the one left for stage 3.", "Stage 3 has a low death rate and a birth rate that is falling but not yet low."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q11",
        question:
          "Which development in the 1960s, using high-yield crop varieties, fertilisers and irrigation, greatly increased food supplies and helped support rapid population growth?",
        options: ["The Industrial Revolution", "The Green Revolution", "The British Agricultural Revolution of the 1700s", "The One-Child Policy"],
        answerIndex: 1,
        explanation:
          "The **Green Revolution** (from the 1960s) spread high-yield wheat and rice, fertilisers and irrigation, especially in Asia, and food production rose sharply. The British Agricultural Revolution was earlier (1700s) and used methods like crop rotation and selective breeding.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: ["Check the date in the question — 1960s.", "The name links to plants and farming."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q12",
        question: "What is meant by **replacement-level fertility**?",
        options: [
          "A TFR of exactly 1.0 — one child per adult",
          "A birth rate of 21 per 1000",
          "When falling births are replaced by immigration",
          "A TFR of about 2.1, enough children for each generation to replace its parents over time",
        ],
        answerIndex: 3,
        explanation:
          "Replacement level is a TFR of about **2.1**: two children replace the two parents, and the extra 0.1 covers children who die young and the slightly higher number of boys born. A TFR of 1.0 would only replace **half** of each generation (each child has two parents).",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: ["Each child has two parents. How many children are needed to replace both?", "Why is it a bit more than 2, not exactly 2?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q13",
        question: "Study the bar chart. Which conclusion is **best** supported by the chart?",
        diagram: BILLION_BARS,
        options: [
          "World population is now growing faster in percentage terms than at any time before",
          "The next billion will take fewer than 5 years",
          "From 3 billion onwards each extra billion took a similar time (11–14 years), so roughly similar numbers of people were added each year",
          "World population growth stopped after 2011",
        ],
        answerIndex: 2,
        explanation:
          "The last five bars are all 11–14 years long, so the world has been adding roughly a billion people every 12 years or so. The chart says nothing directly about the **percentage** growth rate — and in fact that rate has fallen since the 1960s, because similar numbers are now added to a much bigger base. Predicting the next billion in under 5 years extends a trend the chart does not show: the bars have nearly levelled off.",
        difficulty: "challenge",
        guideRef: "growth-over-time",
        hints: [
          "Look carefully at the last five bars — are they getting much shorter?",
          "A chart of **years per billion** shows numbers added, not percentage growth.",
          "Adding 1 billion to 3 billion is a bigger percentage than adding 1 billion to 7 billion.",
        ],
        strategy: "Use the command word",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q14",
        question:
          "In the 1990s, HIV/AIDS caused death rates to **rise** and life expectancy to fall in several southern African countries. Which limitation of the DTM does this show?",
        options: [
          "The DTM assumes death rates keep falling, but disease, war or famine can push them back up",
          "The DTM ignores birth rates",
          "The DTM only works for island countries",
          "It proves that these countries must return to stage 1",
        ],
        answerIndex: 0,
        explanation:
          "The model assumes a one-way journey: once death rates fall, they stay low. HIV/AIDS showed that disease (like war or famine) can push death rates **up** again. A country does not 'return to stage 1' — birth rates and the rest of its development did not go back to how they were.",
        difficulty: "challenge",
        guideRef: "demographic-transition",
        hints: ["What does the DTM assume always happens to the death rate after stage 2?", "Does one rising rate move a whole country back to stage 1?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q15",
        question:
          "Singapore's resident TFR was about **0.97** in 2023. If fertility stayed this low and there were **no migration**, what is the most likely long-term result for the resident population?",
        options: [
          "It would grow quickly",
          "It would age and eventually shrink",
          "It would stay the same because death rates are low",
          "Birth rates would automatically rise back to 2.1",
        ],
        answerIndex: 1,
        explanation:
          "A TFR of 0.97 is less than **half** of replacement level (about 2.1), so each generation of children is much smaller than their parents' generation. The population gets older, and once deaths overtake births it shrinks. Low death rates only delay this; they cannot stop it. Nothing makes birth rates 'automatically' bounce back — that is why Singapore offers incentives such as the Baby Bonus.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: ["Compare 0.97 with replacement level.", "If each generation is about half the size of the one before, what happens over 50–100 years?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q16",
        question:
          "Why do geographers compare countries using **birth and death rates per 1,000 people** rather than total numbers of births and deaths?",
        options: [
          "Raw national totals of births and deaths are never recorded",
          "Rates per 1,000 automatically include net migration",
          "Every country's population is an exact multiple of 1,000",
          "It allows fair comparisons between countries with very different population sizes",
        ],
        answerIndex: 3,
        explanation:
          "A huge country naturally has far more total births and deaths than a tiny one, even if its families are smaller. Measuring **per 1,000 people per year** puts countries of any size (such as Japan and Niger) on the same scale for a fair comparison. Crude birth and death rates do **not** include migration — natural change ignores migration altogether.",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["Compare a country of 1.4 billion people with one of 6 million — which would always have more total births?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q17",
        question:
          "The UK took roughly **200 years** to pass through stages 2 to 4 of the DTM, whereas **South Korea** made a similar transition in just a few decades. What does this contrast show about the DTM?",
        options: [
          "The model has no fixed timescale — countries that develop later can pass through the stages much faster",
          "South Korea skipped stage 2 and moved straight from stage 1 to stage 5",
          "The UK's birth rate fell before its death rate",
          "Only countries in Europe can ever reach stage 4",
        ],
        answerIndex: 0,
        explanation:
          "Speed varies hugely between countries: later-developing nations like South Korea and Singapore could adopt already-invented vaccines, sanitation and contraception rapidly rather than waiting centuries, compressing stages 2 to 4 into a few decades. Claiming the UK's birth rate fell first reverses the DTM order — the **death rate** fell first.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Look at the x-axis of the DTM: does it have exact years printed on it?",
          "Think about whether newly industrialising countries had to invent antibiotics and clean-water systems from scratch.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q18",
        question:
          "In **2022**, China's population fell for the first time in about six decades. Alongside Japan, Germany and Russia, China is one of **more than 60 countries** that had already passed what milestone by 2024?",
        options: [
          "A total fertility rate above 3.0",
          "A life expectancy of 100 years",
          "Their peak total population",
          "Stage 1 of the Demographic Transition Model",
        ],
        answerIndex: 2,
        explanation:
          "By 2024, more than 60 countries — including China, Japan, Germany and Russia — had already passed their **peak total population**, showing that population growth does not continue for ever. Many students assume every country is still growing, but declining populations are already widespread in Europe and East Asia.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "What happens immediately after a population stops rising and begins to fall?",
          "Think of the misconception 'the world's population will keep rising for ever'.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q19",
        question:
          "Using the **Rule of 70** (doubling time ≈ 70 ÷ growth rate %), if a country's population doubles in **35 years**, roughly what was its average annual growth rate?",
        options: ["0.5%", "3.5%", "20%", "2.0%"],
        answerIndex: 3,
        explanation:
          "Rearranging the Rule of 70 gives growth rate (%) ≈ 70 ÷ doubling time = 70 ÷ 35 = **2.0%** a year. 0.5% comes from dividing the wrong way round (35 ÷ 70), and 20% slips a decimal place — at 20% a year, a population would double in just 3.5 years!",
        difficulty: "challenge",
        guideRef: "birth-death-rates",
        hints: [
          "The Rule of 70 also works backwards: growth rate (%) ≈ 70 ÷ doubling time.",
          "Divide 70 by 35 and check that multiplying back gives 70.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m3-q20",
        question:
          "World population was **8.0 billion** in 2022 and is projected by UN WPP 2024 to reach **9.7 billion** in 2050. To the nearest whole number, what is the projected **percentage increase**?",
        options: ["18%", "21%", "17%", "29%"],
        answerIndex: 1,
        explanation:
          "Percentage change = (new − old) ÷ old × 100 = (9.7 − 8.0) ÷ 8.0 × 100 = 1.7 ÷ 8.0 × 100 = 21.25% ≈ **21%**. 18% is a classic exam mistake: dividing the 1.7 billion increase by the **new** value (9.7) instead of the original value (8.0). 29% is the projected increase all the way to the 10.3 billion peak, not to 2050.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Use percentage change = (new − old) ÷ old × 100.",
          "Make sure you divide the 1.7 billion increase by the **starting** value (8.0), not by 9.7.",
        ],
        strategy: "Show your working",
      },
    ],
  },
  // =========================================================================
  // MCQ PAPER 4
  // =========================================================================
  {
    id: "population-growth-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "population-growth-m4-q01",
        question:
          "How many years did it take the world's population to grow from **1 billion** (about 1804) to **2 billion** (1927)?",
        options: ["33 years", "123 years", "47 years", "11 years"],
        answerIndex: 1,
        explanation:
          "1927 − 1804 = **123 years** to add the second billion. 33 years was the much shorter jump from 2 billion to 3 billion (1927–1960), 47 years was the doubling from 2 billion to 4 billion (1927–1974), and 11 years was the rapid jump from 7 billion to 8 billion (2011–2022).",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["Subtract the earlier milestone year (1804) from the later milestone year (1927)."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q02",
        question: "What is meant by **net migration**?",
        options: [
          "The total number of immigrants plus emigrants in a year",
          "The difference between birth rate and death rate per 1,000 people",
          "The number of people moving from farms into cities inside one country",
          "The difference between the number of immigrants arriving and emigrants leaving (immigrants − emigrants)",
        ],
        answerIndex: 3,
        explanation:
          "**Net migration** = immigrants − emigrants. It is positive when more people move into a country than leave it, and negative when more leave than arrive. Adding immigrants and emigrants together measures total movement, not the **net** effect on population size; births minus deaths is natural change.",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["In geography, 'net' means what is left after subtracting outflows from inflows."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q03",
        question:
          "In the Demographic Transition Model, Stage 3 is called **late expanding**. What happens to the **total population** during Stage 3?",
        options: [
          "It keeps rising, but more slowly as the gap between births and deaths narrows",
          "It begins to fall immediately because the birth rate starts dropping",
          "It stays low and unchanged throughout the stage",
          "It grows faster at the end of stage 3 than at the start",
        ],
        answerIndex: 0,
        explanation:
          "Even though the birth rate falls rapidly in Stage 3, it is still **above** the low death rate — so there is still a natural increase and total population **keeps rising, though more slowly**. A common trap is thinking a falling birth rate means a falling population; population only shrinks once the birth rate drops **below** the death rate (Stage 5).",
        difficulty: "warmup",
        guideRef: "demographic-transition",
        hints: ["Even while the birth rate is falling in Stage 3, is it still higher than the death rate?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q04",
        question:
          "According to the UN's **World Population Prospects 2024** (medium variant), roughly what is the world's population projected to reach by **2050**?",
        options: ["About 8.2 billion", "About 12.5 billion", "About 9.7 billion", "About 10.3 billion"],
        answerIndex: 2,
        explanation:
          "UN WPP 2024 projects about **9.7 billion** people in 2050. About 8.2 billion was the estimate for **2024**, and about 10.3 billion is the projected **peak in the mid-2080s** — mixing up the 2050 figure with the mid-2080s peak is a frequent slip.",
        difficulty: "warmup",
        guideRef: "future-population",
        hints: ["2050 is roughly halfway between 2024 (about 8.2 billion) and the mid-2080s peak (about 10.3 billion)."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q05",
        question:
          "After London's **'Great Stink' of 1858**, engineers built a vast network of underground sewers and piped clean water. What was the most direct demographic effect of sanitation projects like this?",
        options: [
          "Deaths from waterborne diseases such as cholera fell sharply, lowering the death rate",
          "Families immediately chose to have twice as many children",
          "Life expectancy dropped because cities grew more crowded",
          "Emigration out of Europe lowered the world's total population",
        ],
        answerIndex: 0,
        explanation:
          "Separating sewage from drinking water stopped outbreaks of deadly waterborne diseases like **cholera**, causing the **death rate** to drop sharply while birth rates remained high. Moving people between continents does not lower the **world** total, and clean water improved health rather than reducing life expectancy.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Which deadly disease spread through contaminated drinking water in 19th-century cities?",
          "Link cleaner water to either the birth rate or the death rate.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q06",
        question:
          "In the early 2020s, the world's approximate birth rate was **17 per 1,000** and its death rate was **8 per 1,000**. What was the world's approximate rate of natural increase?",
        options: ["9.0%", "2.5%", "−0.9%", "0.9%"],
        answerIndex: 3,
        explanation:
          "RNI (%) = (BR − DR) ÷ 10 = (17 − 8) ÷ 10 = 9 ÷ 10 = **0.9%**. 9.0% forgets to divide by 10 (leaving the rate per 1,000 instead of per 100). 2.5% comes from adding 17 and 8 instead of subtracting, and −0.9% subtracts the wrong way round (DR − BR).",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Subtract the death rate from the birth rate first.",
          "Convert the difference 'per 1,000' into a percentage by dividing by 10.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q07",
        question:
          "Which description correctly matches a stage of the **Demographic Transition Model** with its birth and death rates?",
        options: [
          "Stage 1: low birth rate and low death rate",
          "Stage 2: high birth rate and rapidly falling death rate",
          "Stage 3: rising birth rate and rapidly falling death rate",
          "Stage 4: very low birth rate and high death rate",
        ],
        answerIndex: 1,
        explanation:
          "In **Stage 2 (early expanding)** the birth rate remains high while the death rate drops rapidly, opening a large gap of natural increase. Stage 1 has **high** birth and death rates (not low), Stage 3 has a **falling** birth rate (not rising), and Stage 4 has low rates for both births and deaths.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Remember 'Death Departs first, Births Behind'.",
          "Check each stage's rates carefully to eliminate the three impossible combinations.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q08",
        question:
          "Besides Niger, which group of sub-Saharan African countries is projected to grow **substantially** this century?",
        options: [
          "Germany, Italy and Russia",
          "Japan, South Korea and China",
          "Nigeria, the Democratic Republic of the Congo and Ethiopia",
          "The UK, the USA and Singapore",
        ],
        answerIndex: 2,
        explanation:
          "**Nigeria, the Democratic Republic of the Congo and Ethiopia** are large sub-Saharan African countries with young populations and strong population momentum, so the UN projects substantial growth there. Germany, Italy, Russia, Japan, South Korea and China have very low fertility and are shrinking or close to it.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Look for the group of countries actually located in sub-Saharan Africa.",
          "Cross out groups made up of European, East Asian or high-income low-fertility countries.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q09",
        question:
          "In which decade did the world's annual percentage population **growth rate** peak at just over **2% per year**?",
        options: ["The 1800s", "The 1920s", "The 2020s", "The 1960s"],
        answerIndex: 3,
        explanation:
          "The global growth rate peaked at a little over **2% a year in the 1960s**, when death rates had plunged across much of Asia, Latin America and Africa while birth rates were still high. Many students guess the 2020s because total population is biggest now, but today's percentage growth rate is **below 1% a year**.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Do not confuse the biggest total population (today) with the fastest percentage growth rate.",
          "The rate peaked over half a century ago and has more than halved since.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q10",
        question:
          "Singapore's **infant mortality rate** is about **2 per 1,000 live births** — one of the lowest in the world. What does this figure most strongly indicate?",
        options: [
          "High-quality maternal and newborn healthcare, clean water and good nutrition",
          "A very high crude birth rate",
          "A large proportion of elderly residents aged over 80",
          "Rapid natural increase without any immigration",
        ],
        answerIndex: 0,
        explanation:
          "Keeping newborn babies alive through their first year depends heavily on **skilled healthcare, safe childbirth, vaccinations, clean water and good nutrition**, so an IMR of about 2 signals advanced healthcare and high development. It does not indicate a high birth rate — in fact Singapore's resident TFR is very low (0.97).",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "What conditions are needed to keep babies under one year old healthy and alive?",
          "Check whether Singapore has a high birth rate or a very low one.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q11",
        question:
          "When families move from rural farms into **cities** during Stage 3 of the DTM, why do birth rates usually fall?",
        options: [
          "Cities have no schools, clinics or healthcare facilities",
          "In cities children are expensive to house and educate rather than being useful farm workers",
          "City governments always ban families from having more than one child",
          "Clean piped water directly lowers the number of live births",
        ],
        answerIndex: 1,
        explanation:
          "On farms, children can help with crops and livestock from a young age; in **cities**, housing, food and schooling cost money and children are not farm workers, so families choose to have fewer children. Clean water lowers the **death rate**, not the birth rate, and very few countries have ever enforced a one-child law.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Compare the economic cost and role of children on a farm versus in a city apartment.",
          "Eliminate any reason that actually affects deaths rather than births.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q12",
        question:
          "India overtook China as the world's most populous country in **2023**, and India's population is still growing even though its TFR has fallen to about **replacement level**. What best explains this continued growth?",
        options: [
          "India's crude death rate has risen sharply since 2020",
          "Large-scale immigration from Europe is expanding India's population",
          "Population momentum from a large generation of young people reaching child-bearing age",
          "Replacement-level fertility means each woman has about four children",
        ],
        answerIndex: 2,
        explanation:
          "Even when fertility reaches replacement level (about 2.1), a youthful country still has huge numbers of young people entering parenthood — **population momentum** — so total births stay higher than total deaths for decades. A rising death rate would slow growth rather than cause it, and replacement level is about **2.1**, not 4.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Recall the key term for continued growth when fertility has already dropped near 2.1.",
          "Think about the size of India's young generations born 15–30 years ago.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q13",
        question:
          "World population doubled from **2 billion (1927) to 4 billion (1974)** in **47 years**, and doubled again from **4 billion (1974) to 8 billion (2022)** in **48 years**. What does the similarity between 47 and 48 years show?",
        options: [
          "The world's percentage growth rate stopped speeding up after the 1960s–70s",
          "No extra people were added between 1974 and 2022",
          "Global death rates rose sharply after 1974",
          "Each extra billion now takes longer than 123 years",
        ],
        answerIndex: 0,
        explanation:
          "Doubling time had plunged from 123 years (1→2 billion) to 47 years (2→4 billion), but then stopped shrinking (48 years for 4→8 billion). Because a shorter doubling time means a faster percentage rate, a steady or slightly longer doubling time shows the **percentage growth rate stopped speeding up** and has begun slowing. Saying no people were added is wrong — 4 billion people were added!",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "How is doubling time linked to the annual percentage growth rate?",
          "Compare 123 years → 47 years → 48 years: is growth still accelerating?",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q14",
        question:
          "Study the approximate early-2020s table.\n\n| Place | Birth rate (per 1,000) | Death rate (per 1,000) |\n|---|---|---|\n| Niger | 45 | 9 |\n| UK | 10 | 9 |\n| Japan (2023) | 6 | 13 |\n\nWhich statement is **correct**?",
        options: [
          "Niger has a much higher crude death rate than the UK",
          "Japan has a rate of natural increase of +0.7%",
          "The UK has a natural decrease because its birth rate is only 10",
          "Niger and the UK have the same approximate crude death rate, but Niger's RNI is far higher because of its birth rate",
        ],
        answerIndex: 3,
        explanation:
          "Both Niger and the UK have an approximate crude death rate of **9 per 1,000**, yet Niger's birth rate (45) produces an RNI of **+3.6%**, compared with only **+0.1%** in the UK (10 − 9 = 1 per 1,000). Japan's RNI is **−0.7%** (natural decrease, not +0.7%), and the UK still has a slight natural increase because 10 > 9.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Compare the death-rate column for Niger and the UK carefully.",
          "Check the sign of (birth rate − death rate) for both the UK and Japan.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q15",
        question:
          "China's **One-Child Policy (1980–2015)** drove its birth rate down far faster than economic development alone would have done. Which limitation of the DTM does this illustrate?",
        options: [
          "The DTM only works for countries with fewer than 50 million people",
          "Government policies can deliberately alter or speed up a country's demographic transition",
          "The DTM assumes birth rates never fall below 20 per 1,000",
          "Government policies can change death rates but never birth rates",
        ],
        answerIndex: 1,
        explanation:
          "The classic DTM assumes rates shift gradually through economic and social development, overlooking **direct government intervention**. Policies like China's One-Child Policy (1980–2015) or Singapore's 'Stop at Two' forced fertility down much faster than the model predicts. The DTM clearly shows birth rates falling below 20 per 1,000 in stages 4 and 5.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Does the classic DTM include laws restricting family size?",
          "Think about which rate the One-Child Policy directly targeted.",
        ],
        strategy: "Apply a model to a new place",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q16",
        question:
          "The UN's **2022** *World Population Prospects* projected a peak of about **10.4 billion**, whereas the **2024** edition revised the peak down to about **10.3 billion**. What does this revision show?",
        options: [
          "The UN made a simple addition error in 2022",
          "World population has already passed its global peak",
          "Projections are revised as new fertility and census data arrive, because they depend on changing assumptions",
          "World population is now guaranteed to be exactly 10.3 billion in 2085",
        ],
        answerIndex: 2,
        explanation:
          "A population projection is 'what will happen *if* these assumptions hold'. As fresh census and fertility data showed faster birth-rate declines in several large countries, the UN updated its 2024 forecast slightly downward from 10.4 to **10.3 billion**. Treating 10.3 billion as a certainty repeats the common exam mistake of writing projections as fixed facts.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Why would demographers update a forecast every two years?",
          "Ask yourself whether any projection can be 'guaranteed'.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q17",
        question:
          "World population grew from **1 billion** (about 1804) to **8 billion** (2022). Using `(new − old) ÷ old × 100`, what was the **percentage increase** over this period?",
        options: ["800%", "88%", "70%", "700%"],
        answerIndex: 3,
        explanation:
          "Increase = 8 − 1 = 7 billion. Divide by the **original** value (1 billion): 7 ÷ 1 × 100 = **700%**. 800% mistakenly divides the new value (8) by 1 without subtracting the starting 1 billion; 88% makes the classic mistake of dividing 7 by the **new** value (8) instead of the original value (1).",
        difficulty: "challenge",
        guideRef: "growth-over-time",
        hints: [
          "First find the increase: new − old.",
          "Divide the increase by the original 1804 value (1 billion), then multiply by 100.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q18",
        question:
          "A city-state of **6 million** people has a birth rate of **8 per 1,000**, a death rate of **6 per 1,000**, and **net migration of +38,000** in one year. What is its **total population increase** that year?",
        options: ["12,000", "50,000", "158,000", "26,000"],
        answerIndex: 1,
        explanation:
          "Natural increase = 8 − 6 = 2 per 1,000. In 6 million people there are 6,000 groups of 1,000, so natural increase = 6,000 × 2 = 12,000. Add net migration: 12,000 + 38,000 = **50,000**. 12,000 forgets migration; 158,000 treats 2 per 1,000 as **2%** (120,000 + 38,000); 26,000 subtracts natural increase from net migration.",
        difficulty: "challenge",
        guideRef: "birth-death-rates",
        hints: [
          "Find natural increase per 1,000 first, then scale it up for 6 million people (6,000 groups of 1,000).",
          "Finally add net migration (+38,000) to the natural increase.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q19",
        question:
          "Study the graph of Country Z. Between **1940** and **2000**, by how many **percentage points** did Country Z's rate of natural increase fall?",
        diagram: COUNTRY_Z,
        options: ["1.3 percentage points", "13 percentage points", "2.4 percentage points", "0.7 percentage points"],
        answerIndex: 0,
        explanation:
          "In 1940, BR = 44 and DR = 18 per 1,000, so RNI = (44 − 18) ÷ 10 = **2.6%**. In 2000, BR = 20 and DR = 7 per 1,000, so RNI = (20 − 7) ÷ 10 = **1.3%**. The fall is 2.6 − 1.3 = **1.3 percentage points**. 13 percentage points forgets to divide by 10; 2.4 percentage points only compares birth rates ((44 − 20) ÷ 10) and ignores the drop in the death rate.",
        difficulty: "challenge",
        guideRef: "demographic-transition",
        hints: [
          "Calculate Country Z's RNI (%) in 1940 using (BR − DR) ÷ 10.",
          "Now calculate Country Z's RNI (%) in 2000, and subtract the 2000 figure from the 1940 figure.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m4-q20",
        question:
          "The UN publishes **high** and **low** projection variants that assume about **half a child more or fewer per woman** than its medium variant. Why does this small difference create a gap of **several billion people** by 2100?",
        options: [
          "The high variant assumes nobody dies after 2050",
          "The UN counts international migrants twice in the high variant",
          "Small fertility differences compound over several generations, changing both the number of children born now and the number of future parents",
          "Half a child per woman immediately doubles the global birth rate in a single year",
        ],
        answerIndex: 2,
        explanation:
          "Because population growth is **cumulative**, an extra half-child per woman in this generation grows up to become extra parents in the next generation, who then have children of their own — compounding across three or four generations to produce a gap of **several billion** by 2100. Neither variant assumes zero deaths or counts migrants twice.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "How many generations fit between 2024 and 2100?",
          "Think about what happens when extra children born in the 2030s become parents themselves in the 2060s.",
        ],
        strategy: "Cause → process → effect",
      },
    ],
  },
  // =========================================================================
  // MCQ PAPER 5
  // =========================================================================
  {
    id: "population-growth-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "population-growth-m5-q01",
        question: "What is meant by a population's **doubling time**?",
        options: [
          "The year in which the world's population reached 2 billion",
          "The number of live births per 1,000 people over two years",
          "The number of years a population takes to grow to twice its size",
          "The gap in years between a country's highest and lowest death rates",
        ],
        answerIndex: 2,
        explanation:
          "**Doubling time** is the number of years it takes for a population to double (for example, 123 years from 1 to 2 billion, and 47 years from 2 to 4 billion). Reaching 2 billion in 1927 is a single historical **milestone**, not the definition of doubling time.",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["Focus on the two words: 'doubling' (× 2) and 'time' (measured in years)."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q02",
        question:
          "Around 2024, global average **life expectancy** was about **73 years**, whereas Japan's was about **84 years**. What does life expectancy measure?",
        options: [
          "The average number of years a newborn baby can expect to live",
          "The maximum age anyone in that country has ever reached",
          "The typical age at which workers retire in that country",
          "The number of elderly residents per 1,000 people in the population",
        ],
        answerIndex: 0,
        explanation:
          "**Life expectancy** is the average number of years a newborn baby can expect to live under current death rates — it is a powerful indicator of healthcare, sanitation and nutrition. It is an **average**, not the oldest age anyone ever reaches (many people live past 84 in Japan, while others die younger).",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["Is life expectancy a maximum limit or an average calculated from birth?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q03",
        question:
          "Japan is the usual example of **Stage 5 (declining)** in the DTM. Which two European countries are also often suggested as Stage 5 examples?",
        options: [
          "The UK and the USA",
          "Niger and Ethiopia",
          "India and Bangladesh",
          "Italy and Germany",
        ],
        answerIndex: 3,
        explanation:
          "Alongside Japan, **Italy and Germany** are often suggested as Stage 5 examples because very low fertility and ageing populations mean deaths outnumber births without immigration. The UK and USA are usually placed in Stage 4, India and Bangladesh in late Stage 3, and Niger in Stage 2.",
        difficulty: "warmup",
        guideRef: "demographic-transition",
        hints: ["The question specifies two **European** countries with ageing populations and natural decrease."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q04",
        question:
          "In **2024**, the world's average **total fertility rate (TFR)** was about **2.25** children per woman. How does this compare with global replacement level (about 2.1)?",
        options: [
          "It is more than triple replacement level",
          "It is only slightly above replacement level",
          "It is less than half of replacement level",
          "It has already fallen to zero",
        ],
        answerIndex: 1,
        explanation:
          "A global TFR of **2.25** is only **0.15 children per woman above** the replacement level of about 2.1 — showing how far world fertility has already fallen. Students often assume global TFR is still 5 or 6, confusing the world average with high-fertility countries like Niger (roughly 6).",
        difficulty: "warmup",
        guideRef: "future-population",
        hints: ["Compare the two numbers directly: 2.25 versus 2.1."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q05",
        question:
          "How did the **Agricultural Revolution** in 18th-century Britain help start the upward climb on the world population J-curve?",
        options: [
          "It introduced antibiotics such as penicillin to farm villages",
          "It caused families to double the number of babies they wanted",
          "Improved farming increased food supplies, reducing famines and lowering death rates",
          "It halted all migration into British towns and cities",
        ],
        answerIndex: 2,
        explanation:
          "Farming advances in 18th-century Britain produced more reliable harvests, so **famines became rarer and nutrition improved**, lowering the **death rate**. Penicillin was not discovered until 1928 (mass-produced in the 1940s), far later than the 18th century.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Check the century (18th century = 1700s) to rule out modern medicine.",
          "Think about what better food supplies do to famine and death rates.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q06",
        question:
          "In one year, a country records **250,000 live births** and **1,500 deaths of babies under one year old**. What is its **infant mortality rate**?",
        options: [
          "6 per 1,000 live births",
          "0.6 per 1,000 live births",
          "60 per 1,000 live births",
          "167 per 1,000 live births",
        ],
        answerIndex: 0,
        explanation:
          "Infant mortality rate = baby deaths under one ÷ live births × 1,000 = 1,500 ÷ 250,000 × 1,000 = 1,500 ÷ 250 = **6 per 1,000 live births**. 0.6 is per 100 live births (a percentage) rather than per 1,000; 60 misplaces a zero; 167 divides live births by baby deaths — the wrong way round.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Find how many groups of 1,000 live births are in 250,000 live births (250 groups).",
          "Divide 1,500 baby deaths by 250 groups of 1,000 live births.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q07",
        question:
          "On the DTM graph, the **death rate rises slightly** in Stage 5 even though medical care remains advanced. Why?",
        options: [
          "Clean water supplies and vaccination programmes are stopped in Stage 5",
          "An ageing population means a larger share of people are elderly and more likely to die in any given year",
          "Birth rates surge sharply and push up infant mortality",
          "Life expectancy falls back to 40 years in wealthy countries",
        ],
        answerIndex: 1,
        explanation:
          "In Stage 5 (such as Japan), decades of very low fertility produce a **large share of elderly people**. Because crude death rate counts deaths per 1,000 people of all ages, an older population produces slightly **more deaths per 1,000** each year even when healthcare is world-class and life expectancy exceeds 80.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Does healthcare get worse in Japan or Germany, or does the age mix of the population change?",
          "Which age group accounts for most deaths each year in a Stage 5 country?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q08",
        question:
          "Singapore shifted from its 1970s **'Stop at Two'** campaign to **'Have Three or More'** in 1987 and the **Baby Bonus** in 2001. What demographic challenge drove this U-turn?",
        options: [
          "Rapidly rising infant mortality among newborns",
          "A severe famine caused by falling crop yields",
          "Rapid overcrowding from a TFR above 5 children per woman",
          "Fertility falling far below replacement level, threatening an ageing and shrinking resident workforce",
        ],
        answerIndex: 3,
        explanation:
          "Singapore moved through the demographic transition so fast that fertility fell **well below replacement level** (resident TFR reached 0.97 by 2023), raising fears of an ageing, shrinking resident population and workforce — so policies flipped from discouraging births to encouraging them. Meanwhile, Singapore's infant mortality rate (~2 per 1,000) is among the lowest in the world.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Compare the goal of 'Stop at Two' with 'Have Three or More' and the Baby Bonus.",
          "Why would a government start paying bonuses to encourage families to have more children?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q09",
        question:
          "Study the J-curve graph. During which period is the **slope** of the world population line steepest?",
        diagram: JCURVE,
        options: [
          "From 1960 to 2022 (3 billion to 8 billion)",
          "From 1804 to 1927 (1 billion to 2 billion)",
          "From 1800 to 1850",
          "From 1850 to 1900",
        ],
        answerIndex: 0,
        explanation:
          "Between **1960 and 2022**, the graph shoots almost straight upwards, adding 5 billion people in just 62 years (only 11–14 years per extra billion). By contrast, 1804–1927 is a gentle slope that took 123 years to add just 1 billion. A steeper line on a population-against-time graph means more people added per year.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Read the horizontal axis (years) and look for where the line rises fastest for each 50-year block.",
          "Compare how quickly the line climbs before 1927 versus after 1960.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q10",
        question:
          "Niger has a rate of natural increase of about **3.6% a year**. Using the **Rule of 70**, roughly how long would it take Niger's population to double if that rate continued?",
        options: ["About 7 years", "About 36 years", "About 19 years", "About 252 years"],
        answerIndex: 2,
        explanation:
          "Doubling time ≈ 70 ÷ growth rate (%) = 70 ÷ 3.6 ≈ 19.4, so **about 19 years**. 252 years comes from multiplying (70 × 3.6) instead of dividing, while 36 years mixes up 3.6% with 36 or divides by 2 instead of 3.6.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Write down the Rule of 70: doubling time ≈ 70 ÷ growth rate (%).",
          "Divide 70 by 3.6 — since 70 ÷ 3.5 = 20, the answer is just under 20.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q11",
        question:
          "In the Demographic Transition Model, why does the **death rate** usually fall **earlier and faster** than the **birth rate**?",
        options: [
          "Governments always ban contraception throughout Stage 2",
          "Birth rates cannot begin falling until life expectancy reaches 85",
          "Clean water and vaccines take a full century before they save any lives",
          "Clean water and vaccinations save lives straight away, whereas birth rates depend on slower changes in family decisions, culture and education",
        ],
        answerIndex: 3,
        explanation:
          "A single public-health change — piped clean water or a vaccination campaign — **saves lives immediately**, whatever people believe. Lowering birth rates takes longer (often a generation) because millions of families must trust that babies will survive, see the costs of city living, and gain access to girls' education and contraception. This **time lag** creates the population boom in stages 2 and 3.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Compare how quickly a vaccine lowers deaths versus how long it takes families to change their ideal family size.",
          "Think about the 'time lag' between Stage 2 and Stage 3.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q12",
        question:
          "Which pair of world regions has **very low fertility** and is projected to experience **population shrinkage or near-shrinkage** without immigration?",
        options: [
          "Sub-Saharan Africa and South Asia",
          "East Asia and Europe",
          "Sub-Saharan Africa and East Asia",
          "South Asia and Sub-Saharan Africa",
        ],
        answerIndex: 1,
        explanation:
          "**East Asia** (including China, Japan and South Korea) and **Europe** (including Italy and Germany) both have fertility well below replacement level and ageing populations, so many countries there are already shrinking without immigration. Sub-Saharan Africa is projected to supply most future global growth, and South Asia is still growing (though more slowly).",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Recall where countries like Japan, South Korea, China, Germany and Italy are located.",
          "Eliminate any pair containing sub-Saharan Africa, which is the main engine of future growth.",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q13",
        question:
          "Today the world's annual percentage growth **rate** is below **1%**, less than half its 1960s peak of over **2%**. Yet the world still added a billion people in just **11 years** (2011–2022). Why?",
        options: [
          "Global death rates dropped to zero after 2011",
          "The UN redefined a billion to mean 500 million",
          "A smaller percentage applied to a much larger starting population (7–8 billion) still adds tens of millions of people each year",
          "Global birth rates doubled between 2011 and 2022",
        ],
        answerIndex: 2,
        explanation:
          "Just under 1% of 7–8 billion is still **70–80+ million people added every year**, roughly matching 2% of 3–4 billion in the 1960s–70s. Because the starting **base** is so enormous, a slower percentage rate still produces huge annual additions — a classic distinction between **rate** of growth and **number** added.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Compare 2% of 3 billion with 1% of 8 billion.",
          "Focus on the difference between a percentage rate and the total number of people added.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q14",
        question:
          "Study the table.\n\n| Country | Birth rate (per 1,000) | Death rate (per 1,000) |\n|---|---|---|\n| Country E | 9 | 14 |\n| Country F | 14 | 10 |\n| Country G | 11 | 11 |\n| Country H | 22 | 8 |\n\nIgnoring migration, which country is experiencing a **natural decrease**?",
        options: ["Country E", "Country F", "Country G", "Country H"],
        answerIndex: 0,
        explanation:
          "**Country E** has a death rate (14) higher than its birth rate (9), giving an RNI of (9 − 14) ÷ 10 = **−0.5%** — a natural decrease. Country G has zero natural change (11 − 11 = 0%), while Countries F (+0.4%) and H (+1.4%) both have natural increases.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Natural decrease happens when the death rate is greater than the birth rate.",
          "Compare the two columns for each country — in which row is the death rate larger?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q15",
        question:
          "Stage 5 was added to the DTM decades after Warren Thompson first outlined the model. Why do geographers say the pathway **beyond Stage 5** is uncertain?",
        options: [
          "No country in the world has ever experienced natural decrease",
          "Stage 4 countries are prevented from entering Stage 5",
          "The DTM guarantees every country's birth rate will rebound to 40 per 1,000",
          "Nobody knows whether fertility will stay permanently very low or eventually recover into a possible Stage 6",
        ],
        answerIndex: 3,
        explanation:
          "Because Stage 5 itself is a recent development (seen in countries such as Japan, Italy and Germany), demographers have no historical blueprint for what follows — **nobody knows whether there will be a Stage 6** where fertility recovers, or whether populations will keep shrinking. Saying no country has natural decrease ignores Japan and much of Europe.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Remember that the DTM was built by observing past history.",
          "Have any countries finished passing through Stage 5 yet?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q16",
        question:
          "UN WPP 2024 estimates **8.2 billion in 2024** and projects **9.7 billion in 2050** and a peak of **10.3 billion in the mid-2080s**. How does projected growth in **2024–2050** compare with **2050 to the mid-2080s**?",
        options: [
          "More people are projected to be added after 2050 because that period is longer",
          "More than twice as many people (+1.5 billion) are projected to be added in 2024–2050 as in 2050 to the mid-2080s (+0.6 billion)",
          "Exactly the same number of people are projected to be added in both periods",
          "World population is projected to shrink between 2024 and 2050 before rising again",
        ],
        answerIndex: 1,
        explanation:
          "From 2024 to 2050 the projected rise is 9.7 − 8.2 = **+1.5 billion** (over 26 years). From 2050 to the mid-2080s the projected rise is only 10.3 − 9.7 = **+0.6 billion** (over roughly 35 years) — less than half as much over a longer span, showing growth slowing dramatically as global fertility falls. Judging only by the number of years (35 > 26) misses that the annual rate of addition drops sharply.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Subtract 8.2 from 9.7 to find the projected gain in 2024–2050.",
          "Now subtract 9.7 from 10.3 to find the projected gain from 2050 to the peak, and compare the two gains.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q17",
        question:
          "World population grew from **2 billion (1927) to 3 billion (1960)** in 33 years, and from **5 billion (1987) to 6 billion (1999)** in 12 years. Roughly how many **more** million people were added per year in 1987–1999 than in 1927–1960?",
        options: [
          "About 53 million per year",
          "About 21 million per year",
          "About 83 million per year",
          "About 30 million per year",
        ],
        answerIndex: 0,
        explanation:
          "In 1927–1960: 1,000 million ÷ 33 ≈ **30 million/year**. In 1987–1999: 1,000 million ÷ 12 ≈ **83 million/year**. The difference is 83 − 30 = **about 53 million more people per year**. 21 million simply subtracts the years (33 − 12), while 30 million and 83 million each give only one period's average instead of the difference.",
        difficulty: "challenge",
        guideRef: "growth-over-time",
        hints: [
          "Convert 1 billion into 1,000 million and divide by 33 for the earlier period.",
          "Divide 1,000 million by 12 for the later period, then subtract the smaller average from the larger.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q18",
        question:
          "A country has a **death rate of 14 per 1,000** and a **rate of natural increase of −0.6%**. What is its **birth rate**?",
        options: ["20 per 1,000", "13.4 per 1,000", "8 per 1,000", "6 per 1,000"],
        answerIndex: 2,
        explanation:
          "Since RNI (%) = (BR − DR) ÷ 10, an RNI of −0.6% means BR − DR = −0.6 × 10 = **−6 per 1,000**. So BR = 14 − 6 = **8 per 1,000**. 20 per 1,000 adds 6 instead of subtracting (which would give +0.6%, not −0.6%), and 13.4 forgets to multiply −0.6% by 10 to convert back to per 1,000.",
        difficulty: "challenge",
        guideRef: "birth-death-rates",
        hints: [
          "A negative RNI means the birth rate must be **lower** than the death rate (14).",
          "Multiply −0.6% by 10 to find (birth rate − death rate) per 1,000, then solve for birth rate.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q19",
        question:
          "Study the table for Country T.\n\n| Year | Birth rate (per 1,000) | Death rate (per 1,000) |\n|---|---|---|\n| 1980 | 14 | 11 |\n| 2000 | 10 | 10 |\n| 2020 | 7 | 12 |\n\nWhich DTM transition best describes Country T between 1980 and 2020?",
        options: [
          "From Stage 1 into Stage 2",
          "From Stage 4 (low stationary) into Stage 5 (declining)",
          "From Stage 2 into Stage 3",
          "From Stage 5 back into Stage 3",
        ],
        answerIndex: 1,
        explanation:
          "In 1980 and 2000 both rates are low and close together (14/11 then 10/10) — classic **Stage 4 (low stationary)**. By 2020 the birth rate drops to 7 while the death rate edges up to 12 (ageing population), giving a natural decrease of −0.5% — **Stage 5 (declining)**. Stage 2 and Stage 3 start with much higher birth rates (30–45 per 1,000).",
        difficulty: "challenge",
        guideRef: "demographic-transition",
        hints: [
          "Check whether the 1980 rates (14 and 11) are high or low.",
          "Look at 2020: which rate is higher now, and which DTM stage has deaths exceeding births?",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "population-growth-m5-q20",
        question:
          "Geographers debate whether a world population that peaks and then slowly falls is 'good news' or 'bad news'. Which statement best reflects **balanced reasoning across different scales**?",
        options: [
          "A peaking population is purely good news because every country will instantly grow richer",
          "A peaking population is purely bad news because global food supplies will collapse",
          "A global peak only affects sub-Saharan Africa and has no consequences for Europe or East Asia",
          "Slower global growth may ease pressure on planetary resources, while ageing nations like Japan and Singapore face shrinking workforces and rising care costs",
        ],
        answerIndex: 3,
        explanation:
          "Thinking across **scales** reveals both sides: at the **global scale**, ending endless growth can ease long-term pressure on land, water and resources, while at the **national scale**, ageing countries such as Japan and Singapore face fewer working-age taxpayers supporting more elderly residents. Treating the outcome as 'purely good' or 'purely bad' ignores this real tension.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Compare the global/environmental scale with the national scale in an ageing country like Japan.",
          "Eliminate any one-sided claim that uses extreme words like 'purely' or 'only'.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
  // =========================================================================
  // MCQ PAPER 6
  // =========================================================================
  {
    id: "population-growth-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "population-growth-m6-q01",
        question:
          "According to the world population milestones, in which year did the global population reach **4 billion**?",
        options: ["1927", "1960", "1999", "1974"],
        answerIndex: 3,
        explanation:
          "The world reached **4 billion in 1974**, just 14 years after reaching 3 billion in 1960. 1927 was 2 billion and 1999 was 6 billion.",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["3 billion was reached in 1960, and the fourth billion arrived 14 years later."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q02",
        question:
          "Which formula correctly calculates a country's **rate of natural increase (RNI)** as a percentage?",
        options: [
          "(birth rate + death rate) ÷ 10",
          "(birth rate − death rate) ÷ 10",
          "(death rate − birth rate) × 10",
          "(birth rate − death rate) × 100",
        ],
        answerIndex: 1,
        explanation:
          "RNI (%) = **(birth rate − death rate) ÷ 10**. You subtract deaths from births to find natural change per 1,000, then divide by 10 to convert 'per 1,000' into 'per 100' (%). Adding the rates measures total demographic turnover rather than growth, and subtracting death rate − birth rate flips the sign.",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["Remember the mnemonic: 'Births minus Deaths, then Drop a zero (÷ 10)'."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q03",
        question:
          "Where is **Stage 1 (high stationary)** of the Demographic Transition Model found in the world today?",
        options: [
          "Across most of Europe and East Asia",
          "In rapidly developing Asian countries such as India and Bangladesh",
          "In no entire countries today — perhaps only in a few very remote communities",
          "In every country across sub-Saharan Africa",
        ],
        answerIndex: 2,
        explanation:
          "Basic healthcare, vaccinations and better food supplies have lowered death rates everywhere, so **no entire country is in Stage 1 today** (perhaps only a few very remote communities). A common misconception is placing African countries like Niger in Stage 1, when in fact Niger's death rate has already fallen to about 9 per 1,000, placing it in **Stage 2**.",
        difficulty: "warmup",
        guideRef: "demographic-transition",
        hints: ["Even the fastest-growing low-income countries today already have much lower death rates than in 1800."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q04",
        question:
          "Which sentence uses the **most accurate geographical wording** to report the UN WPP 2024 figure for the mid-2080s?",
        options: [
          "World population is projected to peak at about 10.3 billion in the mid-2080s.",
          "World population will definitely reach exactly 10.3 billion in 2085.",
          "World population has already passed 10.3 billion.",
          "World population is guaranteed to climb past 15 billion after the 2080s.",
        ],
        answerIndex: 0,
        explanation:
          "Because projections are forecasts based on assumptions — not fixed facts — geographers write **'is projected to peak at about 10.3 billion'**. Writing 'will definitely reach exactly' treats a forecast as certainty, which is a common exam mistake.",
        difficulty: "warmup",
        guideRef: "future-population",
        hints: ["A projection is a forecast based on assumptions — look for cautious, accurate wording."],
        strategy: "Use the command word",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q05",
        question:
          "**Penicillin** was discovered in **1928** and mass-produced from the **1940s**. Why did its mass production help push the J-curve steeply upwards after 1950?",
        options: [
          "It doubled rice and wheat yields across Asia",
          "It cured bacterial infections that had previously killed millions, helping death rates drop sharply",
          "It encouraged couples worldwide to have larger families",
          "It stopped international migration between continents",
        ],
        answerIndex: 1,
        explanation:
          "Penicillin was the first widely available **antibiotic**: curing deadly bacterial infections slashed **death rates** globally after the 1940s while birth rates stayed high, powering the steep post-1950 surge on the J-curve. Doubling crop yields was the Green Revolution in farming, not medicine.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "What type of medicine is penicillin?",
          "Link antibiotics to either death rates or birth rates.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q06",
        question:
          "A country has **25 more births than deaths per 1,000 people** in a year. Why is its rate of natural increase **2.5%** rather than **25%**?",
        options: [
          "Because 10% of all babies are left out of census counts",
          "Because net migration is always subtracted by dividing by 10",
          "Because the Rule of 70 requires every birth rate to be divided by 10",
          "Because a percentage is per 100 people — one-tenth of 1,000 — so 25 per 1,000 equals 2.5 per 100",
        ],
        answerIndex: 3,
        explanation:
          "'Per 1,000' and 'per 100' (%) measure the same rate on different scales: 100 is one-tenth of 1,000, so 25 extra people per 1,000 equals **2.5 extra people per 100 (2.5%)**. Forgetting to divide by 10 (writing 25% instead of 2.5%) is one of the most frequent exam mistakes in this topic.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "What does 'per cent' literally mean?",
          "How many hundreds make 1,000?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q07",
        question:
          "Study the DTM graph. What does the **vertical space** between the birth-rate line and the death-rate line in Stages 2 and 3 represent?",
        diagram: DTM_GRAPH,
        options: [
          "Natural increase (the surplus of births over deaths driving population growth)",
          "Net migration entering the country each year",
          "The infant mortality rate per 1,000 live births",
          "Average life expectancy in years",
        ],
        answerIndex: 0,
        explanation:
          "Wherever the birth-rate line lies above the death-rate line, births minus deaths is positive — so the vertical gap between the two lines shows **natural increase**, which is widest in late Stage 2 and early Stage 3. Remember that the DTM does **not** plot migration, infant mortality or life expectancy.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Read the key: the upper line in Stages 2 and 3 is birth rate and the lower line is death rate.",
          "What do you get when you subtract death rate from birth rate?",
        ],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q08",
        question:
          "Singapore's resident TFR was just **0.97** in 2023, yet its total population reached about **6.0 million** in 2024 and kept growing. How is this possible?",
        options: [
          "Singapore's crude death rate dropped to zero",
          "Every family in Singapore has at least three children",
          "Positive net migration (immigration) offsets its low resident fertility",
          "Replacement-level fertility in Singapore is 0.5 children per woman",
        ],
        answerIndex: 2,
        explanation:
          "Total population change = natural change + net migration. Even though Singapore's resident TFR (0.97) is less than half of replacement level (2.1), **immigration** brings in more people than leave, keeping total population and the workforce growing. No country has a death rate of zero or a replacement level of 0.5.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Recall the full equation: population change = (births − deaths) + (immigrants − emigrants).",
          "If resident births are very low, what other inflow can make the total population grow?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q09",
        question:
          "Study the bar chart. In total, how many years did it take world population to grow from **4 billion to 8 billion**?",
        diagram: BILLION_BARS,
        options: ["35 years", "48 years", "62 years", "11 years"],
        answerIndex: 1,
        explanation:
          "Add the four bars from 4 billion to 8 billion: 4→5 (13) + 5→6 (12) + 6→7 (12) + 7→8 (11) = **48 years** (matching 2022 − 1974 = 48). 35 years forgets the 4→5 bar (13 years); 62 years mistakenly includes the 3→4 bar (14 years); 11 years is only the single step from 7 to 8 billion.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Identify which bars cover the steps from 4 billion up to 8 billion (4→5, 5→6, 6→7 and 7→8).",
          "Add the heights of those four bars together.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q10",
        question:
          "Which pair of demographic measures gives the **strongest clue** to the quality of a country's healthcare and level of development?",
        options: [
          "Life expectancy and infant mortality rate",
          "Crude death rate alone and total land area",
          "Total population size and number of emigrants",
          "Doubling time alone and total land area",
        ],
        answerIndex: 0,
        explanation:
          "**Life expectancy** (e.g. Japan ~84 vs world ~73) and **infant mortality rate** (e.g. Singapore ~2 per 1,000 live births) closely reflect hospitals, clean water, nutrition and maternal care. Relying on **crude death rate alone** is a classic trap, because an ageing wealthy nation like Japan (DR ~13) has a higher crude death rate than a youthful developing nation like Niger (DR ~9).",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Remember why Japan's crude death rate is higher than Niger's despite better hospitals.",
          "Which two indicators directly measure baby survival and how long people live?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q11",
        question:
          "As a country moves from **Stage 3 into Stage 4** of the DTM (such as the UK or USA), why do birth rates remain low?",
        options: [
          "Death rates climb back to Stage 1 levels",
          "Governments ban marriage before the age of 40",
          "Infant mortality rises sharply in major cities",
          "Women often pursue careers and start families later, contraception is widely available and children are costly to raise",
        ],
        answerIndex: 3,
        explanation:
          "In Stage 4, high levels of female education and **careers**, later marriage and family formation, reliable **contraception**, low infant mortality and the high cost of raising children keep birth rates low. Death rates and infant mortality stay low in Stage 4, not high.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Think about lifestyle, education and economic factors affecting family size in countries like the UK and USA.",
          "Cross out statements that wrongly claim death rates or infant mortality rise in Stage 4.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q12",
        question:
          "Which list orders these places from **highest** to **lowest** approximate **total fertility rate** (2023–2024)?",
        options: [
          "World average → Niger → South Korea → Japan",
          "South Korea → Japan → World average → Niger",
          "Niger → World average → Japan → South Korea",
          "Niger → Japan → World average → South Korea",
        ],
        answerIndex: 2,
        explanation:
          "Approximate TFRs from highest to lowest are **Niger (~6) → World average (~2.25) → Japan (~1.2) → South Korea (~0.72)**. Placing Japan above the world average is a trap — Japan's fertility is well below both the world average and replacement level (2.1), while South Korea's is the lowest in the world.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Which country has the highest TFR (~6), and which recorded the world's lowest (~0.72 in 2023)?",
          "Check whether Japan's TFR (~1.2) is above or below the world average (~2.25).",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q13",
        question:
          "For most of human history before about 1800, world population stayed low and fluctuated gently. Which combination of factors kept **death rates** high and fluctuating?",
        options: [
          "Widespread antibiotics and modern underground sewers",
          "Famines from poor harvests, infectious diseases and wars",
          "Below-replacement fertility and ageing populations",
          "Strict government policies limiting families to one child",
        ],
        answerIndex: 1,
        explanation:
          "Before about 1800, poor harvests caused **famines**, infectious **diseases** had no vaccines or antibiotics, and **wars** periodically spiked mortality — cancelling out high birth rates so total population grew extremely slowly. Ageing populations and one-child laws belong to the modern era, not pre-1800 history.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Think about the three major killers mentioned in the guide for pre-1800 human history.",
          "Eliminate modern medical and policy developments.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q14",
        question:
          "Why can two countries both have a **total fertility rate (TFR) of 2.1**, yet one records a noticeably **higher crude birth rate** (per 1,000 people) than the other?",
        options: [
          "The country with the higher crude birth rate has a larger share of young adults of child-bearing age in its population",
          "The crude birth rate counts incoming immigrants as live births while the TFR excludes them",
          "The TFR only measures families living in cities, whereas the crude birth rate includes rural villages",
          "A TFR of 2.1 automatically produces a crude birth rate of exactly 21 per 1,000 in every country",
        ],
        answerIndex: 0,
        explanation:
          "TFR measures average children **per woman**, whereas crude birth rate counts live births per 1,000 people of **all ages**. A youthful country with a **larger share of young adults of child-bearing age** produces more births per 1,000 total residents than an older country with the exact same TFR — the same age-structure effect behind population momentum. Assuming a TFR of 2.1 always equals a birth rate of 21 per 1,000 confuses two distinct measures.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Remember what each measure divides by: TFR is per woman, whereas crude birth rate is per 1,000 people of **all ages**.",
          "Think about how a youthful age structure differs from an ageing one.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q15",
        question:
          "Country X and Country Y both have a **crude death rate of 9 per 1,000**. Why is this number **not enough on its own** to place each country into a DTM stage?",
        options: [
          "Crude death rates are not included on the Demographic Transition Model",
          "Stage 1 countries also have a steady death rate of 9 per 1,000",
          "A death rate of 9 can occur in a youthful Stage 2 country like Niger and an older Stage 4 country like the UK — you also need the birth rate and trend",
          "Crude death rates depend only on net migration",
        ],
        answerIndex: 2,
        explanation:
          "In the early 2020s both **Niger** (Stage 2, birth rate ~45) and the **UK** (Stage 4, birth rate ~10) had approximate death rates of **9 per 1,000**. Without knowing the **birth rate** and whether each rate is falling or steady, a single death rate cannot separate Stages 2, 3 and 4.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Think back to the early-2020s data table comparing Niger and the UK.",
          "What other rate must you check alongside the death rate to identify a DTM stage?",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q16",
        question:
          "Study the projection graph. World population is projected to peak at **10.3 billion** in the mid-2080s and then dip to **10.2 billion** in 2100. By roughly what **percentage** is it projected to fall from the peak to 2100?",
        diagram: PROJECTION,
        options: ["About 10%", "About 5%", "About 29%", "About 1%"],
        answerIndex: 3,
        explanation:
          "Fall = 10.3 − 10.2 = 0.1 billion. Divide by the starting peak value (10.3 billion): 0.1 ÷ 10.3 × 100 ≈ 0.97%, or **about 1%**. 10% misplaces the decimal point (treating 0.1 out of 10 as 10% instead of 1%), and 29% is the projected percentage **increase** from 8 billion (2022) to the 10.3 billion peak.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Find the size of the fall: 10.3 − 10.2 = 0.1 billion.",
          "Divide 0.1 by 10.3 and multiply by 100 — notice 0.1 is roughly one-hundredth of 10.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q17",
        question:
          "In the 1960s, world population grew at about **2.0% a year**; today it grows at about **0.9% a year**. Using the **Rule of 70**, roughly how much **longer** is the doubling time at 0.9% than at 2.0%?",
        options: [
          "About 11 years longer",
          "About 43 years longer",
          "About 35 years longer",
          "About 78 years longer",
        ],
        answerIndex: 1,
        explanation:
          "At 2.0%: 70 ÷ 2.0 = **35 years**. At 0.9%: 70 ÷ 0.9 ≈ **78 years**. Subtracting gives 78 − 35 = **about 43 years longer**. 35 years and 78 years are the individual doubling times rather than the difference between them, and 11 years confuses 2.0 − 0.9 = 1.1 with 11 years.",
        difficulty: "challenge",
        guideRef: "growth-over-time",
        hints: [
          "Calculate both doubling times separately using 70 ÷ growth rate (%).",
          "Subtract the 1960s doubling time (35 years) from today's doubling time (~78 years).",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q18",
        question:
          "A country of **8 million** people records **88,000 deaths** per year and has **zero net migration**. What **crude birth rate** (per 1,000) would give it an RNI of **+0.5%**?",
        options: ["11.5 per 1,000", "6 per 1,000", "16 per 1,000", "11 per 1,000"],
        answerIndex: 2,
        explanation:
          "First find the death rate: 88,000 ÷ 8,000,000 × 1,000 = **11 per 1,000**. An RNI of +0.5% means BR − DR = 0.5 × 10 = **+5 per 1,000**, so BR = 11 + 5 = **16 per 1,000**. 11.5 forgets to multiply 0.5% by 10; 6 subtracts 5 instead of adding (giving −0.5%); 11 gives an RNI of 0%.",
        difficulty: "challenge",
        guideRef: "birth-death-rates",
        hints: [
          "Work out the crude death rate first: 88,000 deaths ÷ 8,000 groups of 1,000 people.",
          "An RNI of +0.5% requires how many more births than deaths per 1,000 people? (Multiply 0.5 by 10.)",
        ],
        strategy: "Show your working",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q19",
        question:
          "Which pair of real-world cases **both** highlight limitations of the classic Demographic Transition Model?",
        options: [
          "Niger having a high birth rate in Stage 2, and the UK having low birth and death rates in Stage 4",
          "Japan entering natural decrease in Stage 5, and Bangladesh's birth rate falling in late Stage 3",
          "Death rates falling in 19th-century Britain, and birth rates falling later in the 20th century",
          "Singapore continuing to grow through immigration despite a TFR of 0.97, and southern African death rates rising during the 1990s HIV/AIDS epidemic",
        ],
        answerIndex: 3,
        explanation:
          "The DTM **ignores migration** (challenged by Singapore growing despite 0.97 TFR) and assumes **death rates never climb back up** (challenged by the 1990s HIV/AIDS epidemic in southern Africa). All three other pairs describe countries behaving broadly as the DTM expects — including Britain, whose history the model was built from.",
        difficulty: "challenge",
        guideRef: "demographic-transition",
        hints: [
          "List the key limitations of the DTM: Eurocentrism, ignoring migration, varying speed, government policy and disease/war.",
          "Eliminate pairs that actually **fit** the model's normal stages.",
        ],
        strategy: "Apply a model to a new place",
      },
      {
        kind: "mcq",
        id: "population-growth-m6-q20",
        question:
          "In 2024, the world's average TFR (about **2.25**) was already close to replacement level (**2.1**), yet UN WPP 2024 projects world population to grow by over **2 billion more** before peaking in the mid-2080s. Why will growth take about 60 more years to stop?",
        options: [
          "Population momentum — huge cohorts of young people already alive in youthful regions have not yet reached parenthood, so total births will outnumber deaths for decades",
          "Global life expectancy is projected to drop sharply after 2030",
          "Migration from Europe into Africa will add 2 billion people to the global total",
          "Global replacement-level fertility is 4.2 children per woman rather than 2.1",
        ],
        answerIndex: 0,
        explanation:
          "Because of **population momentum**, huge generations of children already born in youthful regions (especially sub-Saharan Africa, such as Niger and Nigeria) will reach child-bearing age over the coming decades. Even if each couple has fewer children than their parents did, so many new parents keep global births above global deaths until those large cohorts age. Migration between continents never adds people to the **world** total.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Even if every couple has about two children, why does a very youthful country still have far more births than deaths?",
          "Connect the 60-year delay to the large generation of young people already alive today.",
        ],
        strategy: "Cause → process → effect",
      },
    ],
  },
];
