import type { Paper } from "../../types.ts";

// Pyramid and chart data in this file are ILLUSTRATIVE (made up for practice) and
// are stated on each diagram so every reading is exact.

const PYRAMID_D_SVG = `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid D with nearly vertical column-like sides from 0–9 (5.5% each sex) through 20–59 (6% each sex per band), narrowing gently at 70–79 and 80+ (3.5% males, 5% females)"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid D — Country D (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="182.5" y1="40" x2="182.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="277.5" y1="40" x2="277.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="160" y1="40" x2="160" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="300" y1="40" x2="300" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="137.5" y1="40" x2="137.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="322.5" y1="40" x2="322.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="92.5" y1="40" x2="92.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="367.5" y1="40" x2="367.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="70" y1="40" x2="70" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="390" y1="40" x2="390" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="47.5" y1="40" x2="47.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="412.5" y1="40" x2="412.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="126.25" y="42" width="78.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="112.5" height="20" fill="#fecaca" stroke="#334155"/><text x="123.25" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">3.5</text><text x="370.5" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="92.5" y="66" width="112.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="89.5" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="381.75" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="81.25" y="90" width="123.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="78.25" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5.5</text><text x="381.75" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="70" y="114" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="70" y="138" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="70" y="162" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="70" y="186" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="81.25" y="210" width="123.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="78.25" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5.5</text><text x="381.75" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="81.25" y="234" width="123.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="78.25" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5.5</text><text x="381.75" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="160" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="300" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="115" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="345" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="70" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="390" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`;

export const mcqPapers: Paper[] = [
  // ======================================================================
  {
    id: "demography-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "demography-m1-q01",
        question: "What is **demography**?",
        options: [
          "The study of human populations — their size, structure, distribution and how they change",
          "The study of how governments are elected",
          "The study of how landforms such as cliffs and valleys are made",
          "The skill of drawing accurate maps",
        ],
        answerIndex: 0,
        explanation:
          "Demography is the study of human populations: how many people there are, their ages and sexes, where they live, and how births, deaths and migration change them. 'Demo-' comes from the Greek for *people* — which is why it is easy to confuse with democracy (elections), but demography is about counting and understanding people, not governing them.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["'Demo-' means people; '-graphy' means writing about or describing."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m1-q02",
        question: "Singapore's most recent full Census of Population was in 2020. How often does Singapore hold a full census?",
        options: ["Every year", "Every 5 years", "Every 10 years", "Every 20 years"],
        answerIndex: 2,
        explanation:
          "Singapore holds a full census every 10 years (2000, 2010, 2020). In between, smaller sample surveys (such as the General Household Survey in the middle of the decade) keep the figures up to date. 'Every 5 years' is a tempting slip because of those mid-decade surveys — but they are samples, not a full census.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["The census before 2020 was in 2010."],
      },
      {
        kind: "mcq",
        id: "demography-m1-q03",
        question: "On a population pyramid, what does each horizontal bar show?",
        options: [
          "The number of babies born in one year",
          "The share (or number) of males or females in one age group",
          "The average life expectancy of the country",
          "The population density of one region",
        ],
        answerIndex: 1,
        explanation:
          "Each bar is one age group (cohort) for one sex — males on the left, females on the right — and its length shows what percentage of the population (or how many people) are in that group. It does not show births directly: the bottom bar is all young children alive now, not the births in one year.",
        difficulty: "warmup",
        guideRef: "population-pyramids",
        hints: ["Read the axes: what goes up the middle, and what goes across?"],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "demography-m1-q04",
        question: "When calculating a dependency ratio, which age group counts as **working age**?",
        options: ["0–14", "65 and over", "18–60", "15–64"],
        answerIndex: 3,
        explanation:
          "The standard definition used for comparing countries is: young dependants 0–14, working age 15–64, elderly dependants 65+. '18–60' feels sensible because many people start full-time work at 18 and some retire at 60, but the international standard uses 15–64 so that every country is measured the same way.",
        difficulty: "warmup",
        guideRef: "dependency-ratio",
        hints: ["The three groups are 0–14, ? and 65+. What fills the gap?"],
      },
      {
        kind: "mcq",
        id: "demography-m1-q05",
        question: "Look at Pyramid A. What percentage of the **total** population is aged 0–9?",
        diagram: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid A with a very wide base: males 0–9 16%, females 0–9 15%, narrowing quickly to 0.5% for each sex aged 80 and over"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid A — Country A (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="193.75" y1="40" x2="193.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="266.25" y1="40" x2="266.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="182.5" y1="40" x2="182.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="277.5" y1="40" x2="277.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="171.25" y1="40" x2="171.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="288.75" y1="40" x2="288.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="160" y1="40" x2="160" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="300" y1="40" x2="300" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="148.75" y1="40" x2="148.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="311.25" y1="40" x2="311.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="137.5" y1="40" x2="137.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="322.5" y1="40" x2="322.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="126.25" y1="40" x2="126.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="333.75" y1="40" x2="333.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="103.75" y1="40" x2="103.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="356.25" y1="40" x2="356.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="92.5" y1="40" x2="92.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="367.5" y1="40" x2="367.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="81.25" y1="40" x2="81.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="378.75" y1="40" x2="378.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="70" y1="40" x2="70" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="390" y1="40" x2="390" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="58.75" y1="40" x2="58.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="401.25" y1="40" x2="401.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="47.5" y1="40" x2="47.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="412.5" y1="40" x2="412.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="36.25" y1="40" x2="36.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="423.75" y1="40" x2="423.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="199.375" y="42" width="5.625" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="5.625" height="20" fill="#fecaca" stroke="#334155"/><text x="196.375" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">0.5</text><text x="263.625" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">0.5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="199.375" y="66" width="5.625" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="5.625" height="20" fill="#fecaca" stroke="#334155"/><text x="196.375" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">0.5</text><text x="263.625" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">0.5</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="193.75" y="90" width="11.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="11.25" height="20" fill="#fecaca" stroke="#334155"/><text x="190.75" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">1</text><text x="269.25" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">1</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="176.875" y="114" width="28.125" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="28.125" height="20" fill="#fecaca" stroke="#334155"/><text x="173.875" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">2.5</text><text x="286.125" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">2.5</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="160" y="138" width="45" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="45" height="20" fill="#fecaca" stroke="#334155"/><text x="157" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4</text><text x="303" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="137.5" y="162" width="67.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="67.5" height="20" fill="#fecaca" stroke="#334155"/><text x="134.5" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="325.5" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="115" y="186" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="90" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">8</text><text x="348" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">8</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="70" y="210" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">12</text><text x="393" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">12</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="25" y="234" width="180" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="168.75" height="20" fill="#fecaca" stroke="#334155"/><text x="22" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">16</text><text x="426.75" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">15</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="160" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="300" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="115" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="345" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="70" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">12</text><text x="390" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">12</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">16</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">16</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`,
        options: ["16%", "31%", "15%", "50.5%"],
        answerIndex: 1,
        explanation:
          "Add both sides of the 0–9 bar: males 16% + females 15% = 31% of the total population. 16% is only the males and 15% only the females. 50.5% is the total of all males, not the 0–9 age group.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Each side of the pyramid is a separate bar.", "Find the 0–9 row and read the male AND the female value.", "Add them together."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m1-q06",
        question: "Which statement best describes the shape of Pyramid A and what it suggests?",
        diagram: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid A with a very wide base: males 0–9 16%, females 0–9 15%, narrowing quickly to 0.5% for each sex aged 80 and over"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid A — Country A (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="193.75" y1="40" x2="193.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="266.25" y1="40" x2="266.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="182.5" y1="40" x2="182.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="277.5" y1="40" x2="277.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="171.25" y1="40" x2="171.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="288.75" y1="40" x2="288.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="160" y1="40" x2="160" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="300" y1="40" x2="300" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="148.75" y1="40" x2="148.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="311.25" y1="40" x2="311.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="137.5" y1="40" x2="137.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="322.5" y1="40" x2="322.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="126.25" y1="40" x2="126.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="333.75" y1="40" x2="333.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="103.75" y1="40" x2="103.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="356.25" y1="40" x2="356.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="92.5" y1="40" x2="92.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="367.5" y1="40" x2="367.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="81.25" y1="40" x2="81.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="378.75" y1="40" x2="378.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="70" y1="40" x2="70" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="390" y1="40" x2="390" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="58.75" y1="40" x2="58.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="401.25" y1="40" x2="401.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="47.5" y1="40" x2="47.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="412.5" y1="40" x2="412.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="36.25" y1="40" x2="36.25" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="423.75" y1="40" x2="423.75" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="199.375" y="42" width="5.625" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="5.625" height="20" fill="#fecaca" stroke="#334155"/><text x="196.375" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">0.5</text><text x="263.625" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">0.5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="199.375" y="66" width="5.625" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="5.625" height="20" fill="#fecaca" stroke="#334155"/><text x="196.375" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">0.5</text><text x="263.625" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">0.5</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="193.75" y="90" width="11.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="11.25" height="20" fill="#fecaca" stroke="#334155"/><text x="190.75" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">1</text><text x="269.25" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">1</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="176.875" y="114" width="28.125" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="28.125" height="20" fill="#fecaca" stroke="#334155"/><text x="173.875" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">2.5</text><text x="286.125" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">2.5</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="160" y="138" width="45" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="45" height="20" fill="#fecaca" stroke="#334155"/><text x="157" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4</text><text x="303" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="137.5" y="162" width="67.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="67.5" height="20" fill="#fecaca" stroke="#334155"/><text x="134.5" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="325.5" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="115" y="186" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="90" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">8</text><text x="348" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">8</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="70" y="210" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">12</text><text x="393" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">12</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="25" y="234" width="180" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="168.75" height="20" fill="#fecaca" stroke="#334155"/><text x="22" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">16</text><text x="426.75" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">15</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="160" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="300" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="115" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="345" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="70" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">12</text><text x="390" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">12</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">16</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">16</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`,
        options: [
          "A wide base that narrows quickly: a high birth rate and a fairly low life expectancy",
          "A narrow base and wide top: an ageing population with a low birth rate",
          "Almost straight sides: low birth rates and low death rates",
          "A wide base that narrows quickly: a low birth rate and a high life expectancy",
        ],
        answerIndex: 0,
        explanation:
          "Pyramid A has 31% of people aged 0–9 but only 1% aged 80+. A wide base means many children are being born (high birth rate); bars that shrink quickly with age mean relatively few people survive to old age (lower life expectancy). 'Low birth rate and high life expectancy' gets the shape right but reverses its meaning — a wide base can only come from a HIGH birth rate.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Look at the bottom bar first, then the top.", "A wide base means lots of children — what causes that?", "Bars shrinking fast with age means people are not surviving to old age."],
        strategy: "Describe then explain",
      },
      {
        kind: "mcq",
        id: "demography-m1-q07",
        question:
          "Country P (illustrative data):\n\n| Age group | Population |\n|---|---|\n| 0–14 | 2.4 million |\n| 15–64 | 6.0 million |\n| 65+ | 0.6 million |\n\nWhat is Country P's dependency ratio?",
        options: ["40", "33.3", "200", "50"],
        answerIndex: 3,
        explanation:
          "Dependency ratio = (young + elderly) ÷ working age × 100 = (2.4 + 0.6) ÷ 6.0 × 100 = 3.0 ÷ 6.0 × 100 = 50. 40 uses only the young dependants (2.4 ÷ 6.0). 33.3 divides dependants by the TOTAL population (3.0 ÷ 9.0) instead of by the working-age group. 200 is the calculation upside down.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["Dependants = young + elderly.", "Divide the dependants by the working-age group, not by everyone.", "(2.4 + 0.6) ÷ 6.0 × 100"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m1-q08",
        question: "Arjun is designing his class census. Which question is best for collecting data that is easy to tally?",
        options: [
          "Tell me about your family.",
          "Don't you agree that walking to school is the best way to travel?",
          "How many brothers and sisters do you have? Tick one: 0 / 1 / 2 / 3 / 4 or more",
          "How much money does your family earn each month?",
        ],
        answerIndex: 2,
        explanation:
          "A closed question with clear tick-box choices gives one answer per person that can be tallied straight into a frequency table. 'Tell me about your family' is open — interesting, but every answer is different and hard to tally. 'Don't you agree…' is a leading question that pushes people towards one answer. Family income is private and sensitive, so it should not be in a class census.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Which answer could you put straight into a tally chart?", "Rule out any question that is leading or too personal."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m1-q09",
        question: "Which statement correctly describes the difference between a **census** and a **survey**?",
        options: [
          "A census only counts how many people there are; a survey is the only way to ask questions",
          "A survey is always more accurate than a census",
          "A census aims to collect information about every person or household; a survey collects it from a sample",
          "A census is carried out by schools; a survey is carried out by governments",
        ],
        answerIndex: 2,
        explanation:
          "The key difference is coverage: a census tries to include everyone in the population, while a survey asks only a sample and uses it to estimate the whole. A census does far more than count heads — it also asks about age, education, language, housing and more — so 'only counts how many people' is wrong. A well-run census is usually the most complete source, though surveys are cheaper and can be done more often.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Think about WHO is included in each.", "'Census' = everyone. 'Survey' = …?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m1-q10",
        question: "The bar chart shows the results of a class census. What percentage of the class travel to school mainly by MRT?",
        diagram: `<svg viewBox="0 0 420 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of 25 students: MRT 9, bus 7, car 5, walk 3, cycle 1"><rect x="0" y="0" width="420" height="280" fill="#ffffff"/><text x="230" y="20" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Class census: how we travel to school (25 students)</text><line x1="60" y1="230" x2="400" y2="230" stroke="#94a3b8"/><text x="54" y="234" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">0</text><line x1="60" y1="212" x2="400" y2="212" stroke="#e2e8f0"/><line x1="60" y1="194" x2="400" y2="194" stroke="#94a3b8"/><text x="54" y="198" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">2</text><line x1="60" y1="176" x2="400" y2="176" stroke="#e2e8f0"/><line x1="60" y1="158" x2="400" y2="158" stroke="#94a3b8"/><text x="54" y="162" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">4</text><line x1="60" y1="140" x2="400" y2="140" stroke="#e2e8f0"/><line x1="60" y1="122" x2="400" y2="122" stroke="#94a3b8"/><text x="54" y="126" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><line x1="60" y1="104" x2="400" y2="104" stroke="#e2e8f0"/><line x1="60" y1="86" x2="400" y2="86" stroke="#94a3b8"/><text x="54" y="90" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">8</text><line x1="60" y1="68" x2="400" y2="68" stroke="#e2e8f0"/><line x1="60" y1="50" x2="400" y2="50" stroke="#94a3b8"/><text x="54" y="54" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">10</text><rect x="73.6" y="68" width="40.8" height="162" fill="#c7d2fe" stroke="#334155"/><text x="94" y="64" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">9</text><text x="94" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">MRT</text><rect x="141.6" y="104" width="40.8" height="126" fill="#c7d2fe" stroke="#334155"/><text x="162" y="100" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">7</text><text x="162" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Bus</text><rect x="209.6" y="140" width="40.8" height="90" fill="#c7d2fe" stroke="#334155"/><text x="230" y="136" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Car</text><rect x="277.6" y="176" width="40.8" height="54" fill="#c7d2fe" stroke="#334155"/><text x="298" y="172" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">3</text><text x="298" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Walk</text><rect x="345.6" y="212" width="40.8" height="18" fill="#c7d2fe" stroke="#334155"/><text x="366" y="208" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">1</text><text x="366" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Cycle</text><line x1="60" y1="230" x2="400" y2="230" stroke="#1f2937"/><line x1="60" y1="230" x2="60" y2="50" stroke="#1f2937"/><text x="16" y="140" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937" transform="rotate(-90 16 140)">Number of students</text><text x="230" y="266" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Main way of travelling to school</text></svg>`,
        options: ["9%", "36%", "25%", "64%"],
        answerIndex: 1,
        explanation:
          "9 out of 25 students use the MRT. 9 ÷ 25 × 100 = 36%. 9% confuses the number of students with a percentage — that would only work if the class had 100 students. 64% is the share who do NOT use the MRT.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["How many students use the MRT, and how many are in the class?", "Percentage = part ÷ whole × 100.", "9 ÷ 25 × 100"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m1-q11",
        question: "Pyramid C has a clear **notch** (a much narrower bar) at ages 40–49 for both males and females. Which is the most likely cause?",
        diagram: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid C with a notch at ages 40–49 (males 3.5%, females 4%) and a bulge at ages 60–69 (males 8%, females 8.5%)"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid C — Country C, 2025 (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="187" y1="40" x2="187" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="273" y1="40" x2="273" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="169" y1="40" x2="169" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="291" y1="40" x2="291" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="151" y1="40" x2="151" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="309" y1="40" x2="309" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="133" y1="40" x2="133" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="327" y1="40" x2="327" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="97" y1="40" x2="97" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="363" y1="40" x2="363" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="79" y1="40" x2="79" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="381" y1="40" x2="381" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="61" y1="40" x2="61" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="399" y1="40" x2="399" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="43" y1="40" x2="43" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="417" y1="40" x2="417" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="169" y="42" width="36" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="63" height="20" fill="#fecaca" stroke="#334155"/><text x="166" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">2</text><text x="321" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">3.5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="115" y="66" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="99" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="357" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="61" y="90" width="144" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="153" height="20" fill="#fecaca" stroke="#334155"/><text x="58" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">8</text><text x="411" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">8.5</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="88" y="114" width="117" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="117" height="20" fill="#fecaca" stroke="#334155"/><text x="85" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6.5</text><text x="375" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6.5</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="142" y="138" width="63" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="72" height="20" fill="#fecaca" stroke="#334155"/><text x="139" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">3.5</text><text x="330" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="79" y="162" width="126" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="126" height="20" fill="#fecaca" stroke="#334155"/><text x="76" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">7</text><text x="384" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="97" y="186" width="108" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="108" height="20" fill="#fecaca" stroke="#334155"/><text x="94" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="366" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="106" y="210" width="99" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="99" height="20" fill="#fecaca" stroke="#334155"/><text x="103" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5.5</text><text x="357" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="115" y="234" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="90" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="348" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="169" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="291" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="133" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="327" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="97" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="363" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="61" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="399" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`,
        options: [
          "Few babies were born 40–49 years ago, for example during a war, famine or economic crisis",
          "There was a baby boom 40–49 years ago",
          "Many people aged 40–49 have recently moved into the country to work",
          "Life expectancy has risen, so more people now live past 80",
        ],
        answerIndex: 0,
        explanation:
          "A notch means a cohort is smaller than those around it. The people aged 40–49 in 2025 were born about 1976–1985, so a drop in births then (war, famine, economic hardship or a strict policy) would leave a notch that moves up the pyramid as they age. A baby boom or an influx of workers would do the opposite — create a **bulge**. Rising life expectancy changes the top of the pyramid, not one middle cohort.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Notch = fewer people than expected in that age group.", "When were today's 40–49-year-olds born?", "What could have made that group small in the first place?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m1-q12",
        question: "A country has a dependency ratio of 90. What does this mean?",
        options: [
          "90% of the population are dependants",
          "There are 90 working-age people for every 100 dependants",
          "9 out of 10 elderly people depend on a pension",
          "There are 90 dependants for every 100 people of working age",
        ],
        answerIndex: 3,
        explanation:
          "The ratio is dependants per 100 working-age people, so 90 means 90 young and elderly dependants for every 100 people aged 15–64. It is NOT a percentage of the whole population: here dependants are 90 out of every 190 people, which is about 47%. '90 working-age people for every 100 dependants' has the ratio upside down.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["The formula multiplies by 100 — 'per 100' of which group?", "Dependants go on top; working age goes underneath."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m1-q13",
        question: "Pyramid W has far more males than females aged 20–49. Which is the most likely explanation?",
        diagram: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid W with a huge bulge of males aged 20–49 (18%, 22% and 12%) compared with females of the same ages (6%, 7% and 4.5%)"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid W — Country W (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="197.5" y1="40" x2="197.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="262.5" y1="40" x2="262.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="190" y1="40" x2="190" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="270" y1="40" x2="270" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="182.5" y1="40" x2="182.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="277.5" y1="40" x2="277.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="175" y1="40" x2="175" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="285" y1="40" x2="285" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="167.5" y1="40" x2="167.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="292.5" y1="40" x2="292.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="160" y1="40" x2="160" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="300" y1="40" x2="300" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="152.5" y1="40" x2="152.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="307.5" y1="40" x2="307.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="145" y1="40" x2="145" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="315" y1="40" x2="315" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="137.5" y1="40" x2="137.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="322.5" y1="40" x2="322.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="130" y1="40" x2="130" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="330" y1="40" x2="330" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="122.5" y1="40" x2="122.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="337.5" y1="40" x2="337.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="107.5" y1="40" x2="107.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="352.5" y1="40" x2="352.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="100" y1="40" x2="100" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="360" y1="40" x2="360" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="92.5" y1="40" x2="92.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="367.5" y1="40" x2="367.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="85" y1="40" x2="85" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="375" y1="40" x2="375" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="77.5" y1="40" x2="77.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="382.5" y1="40" x2="382.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="70" y1="40" x2="70" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="390" y1="40" x2="390" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="62.5" y1="40" x2="62.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="397.5" y1="40" x2="397.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="55" y1="40" x2="55" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="405" y1="40" x2="405" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="47.5" y1="40" x2="47.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="412.5" y1="40" x2="412.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="40" y1="40" x2="40" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="420" y1="40" x2="420" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="32.5" y1="40" x2="32.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="427.5" y1="40" x2="427.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="201.25" y="42" width="3.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="7.5" height="20" fill="#fecaca" stroke="#334155"/><text x="198.25" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">0.5</text><text x="265.5" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">1</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="201.25" y="66" width="3.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="7.5" height="20" fill="#fecaca" stroke="#334155"/><text x="198.25" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">0.5</text><text x="265.5" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">1</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="197.5" y="90" width="7.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="11.25" height="20" fill="#fecaca" stroke="#334155"/><text x="194.5" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">1</text><text x="269.25" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">1.5</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="167.5" y="114" width="37.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="18.75" height="20" fill="#fecaca" stroke="#334155"/><text x="164.5" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="276.75" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">2.5</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="115" y="138" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="33.75" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">12</text><text x="291.75" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4.5</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="40" y="162" width="165" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="52.5" height="20" fill="#fecaca" stroke="#334155"/><text x="37" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">22</text><text x="310.5" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="70" y="186" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="45" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">18</text><text x="303" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="175" y="210" width="30" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="30" height="20" fill="#fecaca" stroke="#334155"/><text x="172" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4</text><text x="288" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="167.5" y="234" width="37.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="33.75" height="20" fill="#fecaca" stroke="#334155"/><text x="164.5" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="291.75" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4.5</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="175" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="285" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="145" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="315" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="115" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">12</text><text x="345" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">12</text><text x="85" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">16</text><text x="375" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">16</text><text x="55" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20</text><text x="405" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">24</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">24</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`,
        options: [
          "Many more boys than girls are born each year",
          "Women live longer than men",
          "A war has recently killed many young men",
          "Large numbers of male migrant workers aged 20–49 have moved into the country",
        ],
        answerIndex: 3,
        explanation:
          "The imbalance appears only in the working ages: at 0–9 the sexes are almost equal (5% and 4.5%). That pattern fits a country that attracts many young male migrant workers, for example for construction. Slightly more boys are born than girls, but that would show at the base, and only slightly. Women living longer affects the top. A war killing young men would make the male side SMALLER, not bigger.",
        difficulty: "challenge",
        guideRef: "population-pyramids",
        hints: ["Compare the 0–9 bars with the 20–49 bars.", "If the imbalance were from birth, where would it show?", "Which process adds adults of one sex and working age?"],
        strategy: "Look for the anomaly",
      },
      {
        kind: "mcq",
        id: "demography-m1-q14",
        question:
          "Niger and Japan both have high dependency ratios (roughly 70 or more in recent years). Which statement is correct?",
        options: [
          "Niger's dependants are mostly children while Japan's are mostly elderly, so they need different spending — schools in Niger, pensions and healthcare in Japan",
          "Because the ratios are similar, both countries face exactly the same problems",
          "Japan's high ratio shows it has a high birth rate",
          "A high dependency ratio always means that a country is poor",
        ],
        answerIndex: 0,
        explanation:
          "The total ratio hides WHO the dependants are. Niger has a very youthful population (women have on average about 6 children), so most dependants are under 15. Japan has one of the oldest populations in the world (almost 30% aged 65+), so most dependants are elderly. Japan's high ratio comes from LOW births and long lives, not a high birth rate — and Japan is a wealthy country, so a high ratio does not always mean poverty.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["A dependency ratio adds two different groups together.", "Which group dominates in a youthful country? In an ageing one?", "Would a school or a care home be the bigger need in each?"],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "demography-m1-q15",
        question:
          "A class census of 25 Year 8 students at an international school in Singapore found that 48% were born in Singapore. Why can't you conclude that 48% of Singapore's population was born in Singapore?",
        options: [
          "48% is too low to be a real figure for any country",
          "The sample is small and unrepresentative: one class, one age group, one type of school",
          "A census can only be used if it asks every person in the world",
          "Percentages cannot be calculated for groups of fewer than 100 people",
        ],
        answerIndex: 1,
        explanation:
          "One class of 25 students of the same age at an international school is not a fair picture of a whole country of about 6 million people — international schools have many internationally mobile families, and the class contains no adults or elderly people. Percentages can be worked out for any group size (12 ÷ 25 = 48%); the problem is what the group represents, not the maths.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Who is in the class? Who is missing?", "Would every school and age group give the same answer?", "Think about how representative the sample is."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m1-q16",
        question:
          "In one year, Country K records 24,000 births, 18,000 deaths, 9,000 immigrants and 5,000 emigrants. What is Country K's total population change for that year?",
        options: ["+6,000", "+2,000", "+10,000", "+15,000"],
        answerIndex: 2,
        explanation:
          "Population change = (births − deaths) + (immigrants − emigrants) = (24,000 − 18,000) + (9,000 − 5,000) = 6,000 + 4,000 = +10,000. Answering +6,000 finds only the natural change and forgets migration; +15,000 adds immigrants but forgets to subtract emigrants, while +2,000 subtracts net migration instead of adding it.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Find natural change first: births minus deaths.", "Now find net migration: immigrants minus emigrants, then add the two results."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m1-q17",
        question:
          "Class 8D measured every student's height in centimetres to group into continuous bands (140–149 cm, 150–159 cm, 160–169 cm). Which chart should they draw?",
        options: [
          "A histogram with no gaps between the bars",
          "A bar chart with equal gaps between the bars",
          "A pie chart showing angles in degrees",
          "A line graph with time along the bottom axis",
        ],
        answerIndex: 0,
        explanation:
          "Height is continuous numerical data, so a histogram (with no gaps between bars) is the correct choice. A bar chart with gaps is used for discrete categories such as transport methods — a common slip is drawing gaps for continuous measurements. A line graph requires change over time, and a pie chart focuses on proportions of categories rather than continuous measurement bands.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Is height a set of separate categories or a continuous measurement?", "Recall which graph has touching bars with no gaps."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m1-q18",
        question:
          "A town council lists every home address in order and sends a population survey to every 10th household on the list. Which sampling method is this?",
        options: ["Random sampling", "Stratified sampling", "Quota sampling", "Systematic sampling"],
        answerIndex: 3,
        explanation:
          "Picking every nth person or household (here, every 10th) at regular intervals is systematic sampling. A common trap is confusing it with random sampling, where every household is picked purely by chance with no fixed interval, or stratified sampling, where households are chosen in proportion to subgroups such as age bands or regions.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Look for the regular rule: picking every 10th item on a list.", "Think of the word that describes following a fixed system or interval."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m1-q19",
        question:
          "A class census of 25 students recorded how many languages each student speaks.\n\n| Languages spoken | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| Students | 5 | 9 | 8 | 3 |\n\nWhat is the **median** number of languages spoken?",
        options: ["2.5", "9", "2", "3"],
        answerIndex: 2,
        explanation:
          "Line all 25 values up in order: the middle value is the 13th student ((25 + 1) ÷ 2 = 13). Students 1–5 speak 1 language, and students 6–14 speak 2 languages, so the 13th student speaks 2 languages. A frequent mistake is taking 2.5 (the middle of the column headings 1, 2, 3, 4 while ignoring the frequencies) or giving 9 (the largest frequency rather than the value itself).",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["With 25 students in order, which position is right in the middle?", "Add up the frequencies from the left until you pass the 13th student."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m1-q20",
        question:
          "Country Z (illustrative data) has 36% of its population aged 0–14, 60% aged 15–64 and 4% aged 65+. What is Country Z's **young dependency ratio**?",
        options: ["36", "60", "66.7", "166.7"],
        answerIndex: 1,
        explanation:
          "Young dependency ratio = (0–14) ÷ (15–64) × 100 = 36 ÷ 60 × 100 = 60, meaning 60 young dependants for every 100 people of working age. Answering 66.7 calculates the TOTAL dependency ratio by adding the 4% elderly as well, while 36 simply repeats the percentage of the whole population instead of dividing by the working-age group.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Read the wording carefully: you want the YOUNG dependency ratio only.", "Use (0–14) ÷ (15–64) × 100, leaving out the 65+ group."],
        strategy: "Use figures from the source",
      },
    ],
  },
  // ======================================================================
  {
    id: "demography-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "demography-m2-q01",
        question: "Which organisation carries out Singapore's Census of Population?",
        options: [
          "The Housing & Development Board (HDB)",
          "The Ministry of Education",
          "The Department of Statistics Singapore",
          "The United Nations",
        ],
        answerIndex: 2,
        explanation:
          "The Department of Statistics Singapore (SingStat) runs the census and publishes the results. HDB uses census data to plan housing, and the UN collects figures from many countries, but neither carries out Singapore's census.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["Which organisation's whole job is collecting statistics?"],
      },
      {
        kind: "mcq",
        id: "demography-m2-q02",
        question: "Data that you collect yourself, first-hand — for example by giving a questionnaire to your class — is called:",
        options: ["Primary data", "Secondary data", "Census data", "Projected data"],
        answerIndex: 0,
        explanation:
          "Primary data is collected by you, first-hand. Secondary data has already been collected by someone else — such as census results downloaded from a government website. A class questionnaire you design and give out yourself is primary data.",
        difficulty: "warmup",
        guideRef: "class-census",
        hints: ["Primary = first. Who collected it first?"],
      },
      {
        kind: "mcq",
        id: "demography-m2-q03",
        question: "On a population pyramid, what is shown up the vertical axis (the middle of the pyramid)?",
        options: [
          "The percentage of the population",
          "Years, from the past at the bottom to the present at the top",
          "The number of births each year",
          "Age groups (cohorts), with the youngest at the bottom",
        ],
        answerIndex: 3,
        explanation:
          "The vertical axis shows age groups, youngest at the bottom and oldest at the top. The horizontal axis shows the percentage (or number) of people. A pyramid is a snapshot of ONE moment — it is not a timeline, which is a common misreading.",
        difficulty: "warmup",
        guideRef: "population-pyramids",
        hints: ["A pyramid is a snapshot of one year — so the vertical axis can't be time."],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "demography-m2-q04",
        question: "Which of these people is counted as a **dependant** in the dependency ratio?",
        options: [
          "A 35-year-old teacher",
          "A 70-year-old retired grandparent",
          "A 20-year-old full-time university student",
          "A 50-year-old who is unemployed",
        ],
        answerIndex: 1,
        explanation:
          "The dependency ratio uses AGE only: under 15 or 65+ counts as a dependant. The 70-year-old is an elderly dependant. The 20-year-old student and the unemployed 50-year-old may not be earning, but they are aged 15–64, so they count as working age. This is one weakness of the measure.",
        difficulty: "warmup",
        guideRef: "dependency-ratio",
        hints: ["The ratio is based on age, not on whether someone has a job."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m2-q05",
        question: "Look at Pyramid B. What percentage of the total population is aged 60 or over?",
        diagram: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid B with a narrow base of 4% per sex aged 0–9, widest at 40–49 with 7.5% per sex, and many elderly, especially women aged 80 and over at 5.5%"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid B — Country B (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="182.5" y1="40" x2="182.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="277.5" y1="40" x2="277.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="160" y1="40" x2="160" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="300" y1="40" x2="300" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="137.5" y1="40" x2="137.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="322.5" y1="40" x2="322.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="92.5" y1="40" x2="92.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="367.5" y1="40" x2="367.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="70" y1="40" x2="70" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="390" y1="40" x2="390" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="47.5" y1="40" x2="47.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="412.5" y1="40" x2="412.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="148.75" y="42" width="56.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="145.75" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">2.5</text><text x="381.75" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="92.5" y="66" width="112.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="89.5" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="393" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="58.75" y="90" width="146.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="146.25" height="20" fill="#fecaca" stroke="#334155"/><text x="55.75" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6.5</text><text x="404.25" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6.5</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="47.5" y="114" width="157.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="157.5" height="20" fill="#fecaca" stroke="#334155"/><text x="44.5" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">7</text><text x="415.5" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="36.25" y="138" width="168.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="168.75" height="20" fill="#fecaca" stroke="#334155"/><text x="33.25" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">7.5</text><text x="426.75" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7.5</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="70" y="162" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="92.5" y="186" width="112.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="112.5" height="20" fill="#fecaca" stroke="#334155"/><text x="89.5" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="370.5" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="103.75" y="210" width="101.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="101.25" height="20" fill="#fecaca" stroke="#334155"/><text x="100.75" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4.5</text><text x="359.25" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4.5</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="115" y="234" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="90" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4</text><text x="348" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="160" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="300" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="115" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="345" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="70" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="390" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`,
        options: ["32%", "14%", "68%", "18%"],
        answerIndex: 0,
        explanation:
          "Add the 60–69, 70–79 and 80+ bars on both sides. Males: 6.5 + 5 + 2.5 = 14%. Females: 6.5 + 6 + 5.5 = 18%. Total = 32%. 14% and 18% are only one sex; 68% is everyone UNDER 60.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Which three age bars make up '60 or over'?", "Add the male side, then the female side.", "Males 14% + females 18%."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m2-q06",
        question: "In Pyramid B, the female 80+ bar (5.5%) is more than twice as long as the male 80+ bar (2.5%). What is the main reason?",
        diagram: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid B with a narrow base of 4% per sex aged 0–9, widest at 40–49 with 7.5% per sex, and many elderly, especially women aged 80 and over at 5.5%"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid B — Country B (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="182.5" y1="40" x2="182.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="277.5" y1="40" x2="277.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="160" y1="40" x2="160" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="300" y1="40" x2="300" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="137.5" y1="40" x2="137.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="322.5" y1="40" x2="322.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="92.5" y1="40" x2="92.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="367.5" y1="40" x2="367.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="70" y1="40" x2="70" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="390" y1="40" x2="390" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="47.5" y1="40" x2="47.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="412.5" y1="40" x2="412.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="148.75" y="42" width="56.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="145.75" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">2.5</text><text x="381.75" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="92.5" y="66" width="112.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="89.5" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="393" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="58.75" y="90" width="146.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="146.25" height="20" fill="#fecaca" stroke="#334155"/><text x="55.75" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6.5</text><text x="404.25" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6.5</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="47.5" y="114" width="157.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="157.5" height="20" fill="#fecaca" stroke="#334155"/><text x="44.5" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">7</text><text x="415.5" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="36.25" y="138" width="168.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="168.75" height="20" fill="#fecaca" stroke="#334155"/><text x="33.25" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">7.5</text><text x="426.75" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7.5</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="70" y="162" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="92.5" y="186" width="112.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="112.5" height="20" fill="#fecaca" stroke="#334155"/><text x="89.5" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="370.5" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="103.75" y="210" width="101.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="101.25" height="20" fill="#fecaca" stroke="#334155"/><text x="100.75" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4.5</text><text x="359.25" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4.5</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="115" y="234" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="90" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4</text><text x="348" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="160" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="300" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="115" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="345" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="70" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="390" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`,
        options: [
          "More girls than boys are born",
          "Elderly men are not counted in a census",
          "Men usually emigrate when they retire",
          "On average, women live longer than men",
        ],
        answerIndex: 3,
        explanation:
          "In almost every country women have a higher life expectancy than men, so at the oldest ages women outnumber men. In fact slightly MORE boys than girls are born (about 105 boys for every 100 girls), so 'more girls than boys are born' is the reverse of the truth.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Compare the two sides at 0–9 — are they different?", "So the difference must appear later in life. Why?"],
        strategy: "Look for the anomaly",
      },
      {
        kind: "mcq",
        id: "demography-m2-q07",
        question: "Which of these is a genuine **limitation** of census data?",
        options: [
          "It only records information about men",
          "It counts every single person perfectly",
          "It can become out of date, because a full census is usually only held every 10 years",
          "It cannot be used to plan schools or hospitals",
        ],
        answerIndex: 2,
        explanation:
          "Populations change every year through births, deaths and migration, so census figures slowly go out of date between censuses. A census includes everyone, not just men. No census is perfect — some people are missed or give wrong answers — so 'counts every person perfectly' is false, not a limitation. Planning schools and hospitals is one of the main USES of a census.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["A limitation is a real weakness. Cross out statements that are simply untrue.", "What happens to a population in the 10 years between censuses?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m2-q08",
        question:
          "Country Q (illustrative data):\n\n| Age group | % of population |\n|---|---|\n| 0–14 | 45% |\n| 15–64 | 52% |\n| 65+ | 3% |\n\nWhat is Country Q's dependency ratio, to the nearest whole number?",
        options: ["48", "92", "108", "87"],
        answerIndex: 1,
        explanation:
          "(45 + 3) ÷ 52 × 100 = 48 ÷ 52 × 100 = 92.3…, which rounds to 92. 48 is the percentage of dependants, not the ratio. 87 uses only the young (45 ÷ 52 × 100). 108 has the division upside down (52 ÷ 48 × 100).",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["Percentages work just like numbers of people in this formula.", "Add the two dependent groups first.", "48 ÷ 52 × 100"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m2-q09",
        question: "Which is the most ethical way for Mei to run her class census?",
        options: [
          "Ask everyone to write their name on the form so she can check answers later",
          "Post everyone's answers, with names, on the class noticeboard",
          "Make every question compulsory so the results are complete",
          "Keep the forms anonymous, explain what the data is for, and let people skip any question",
        ],
        answerIndex: 3,
        explanation:
          "Ethical data collection means informed consent (people know what it is for), anonymity (no names) and the right to skip questions or withdraw. Collecting names or publishing named answers breaks privacy. Forcing answers removes consent — complete results are not worth more than people's privacy.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Think about privacy and choice.", "Would you be happy for your answers to be shown with your name?"],
      },
      {
        kind: "mcq",
        id: "demography-m2-q10",
        question:
          "A class census asked 24 students how many brothers and sisters they have.\n\n| Siblings | 0 | 1 | 2 | 3 | 4 or more |\n|---|---|---|---|---|---|\n| Students | 6 | 11 | 5 | 2 | 0 |\n\nWhat is the **mode** number of siblings?",
        options: ["11", "1", "2", "6"],
        answerIndex: 1,
        explanation:
          "The mode is the most common VALUE. The biggest frequency is 11 students, and they each have 1 sibling — so the mode is 1. Answering 11 gives the frequency (how many students), not the number of siblings.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Find the biggest number in the 'Students' row.", "Now read the value above it — that is the mode."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m2-q11",
        question:
          "A country's pyramid has a narrow base, is widest between ages 30 and 64, and has a growing number of elderly people. Its total fertility rate is about 1 child per woman. Which country is it most likely to be?",
        options: ["Niger", "Uganda", "Singapore", "Afghanistan"],
        answerIndex: 2,
        explanation:
          "Singapore's resident total fertility rate is very low (about 0.97 in 2023), so its base is narrow, while large cohorts born in earlier decades make the middle wide, and long life expectancy adds more elderly people. Niger, Uganda and Afghanistan all have high birth rates and youthful populations with wide bases.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["A narrow base means a low birth rate.", "Which of these countries has a famously low birth rate?"],
      },
      {
        kind: "mcq",
        id: "demography-m2-q12",
        question: "What is the main reason governments carry out a census?",
        options: [
          "To plan services such as schools, hospitals, housing and transport",
          "To collect taxes from each household",
          "To record every birth and death as it happens",
          "To find out who people will vote for at the next election",
        ],
        answerIndex: 0,
        explanation:
          "Census data shows how many people there are, where they live and how old they are — exactly what planners need to decide where schools, clinics, housing and MRT lines are required. Births and deaths are recorded continuously by civil registration, not by a census held every 10 years. Voting intentions are measured by opinion polls.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Think about who USES census results.", "Births and deaths happen every day — would a 10-yearly census record them as they happen?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m2-q13",
        question:
          "Over 30 years, a country's birth rate fell and its dependency ratio dropped from 85 to 55. What is the most likely effect?",
        options: [
          "There are now more dependants for every worker",
          "There are more working-age people per dependant, which can help the economy grow if there are enough jobs",
          "The country must now be over-populated",
          "Life expectancy must have fallen",
        ],
        answerIndex: 1,
        explanation:
          "A falling ratio means fewer dependants for every 100 working-age people. A large working-age group can earn, pay taxes and save, which can boost growth — often called a 'demographic dividend' — but only if there are jobs for them. 'More dependants for every worker' has the change backwards. A falling ratio says nothing about over-population, and a rise, not a fall, in life expectancy is normal as countries develop.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Did the number of dependants per 100 workers go up or down?", "What could a large working-age group do for an economy?", "Is there a condition attached?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m2-q14",
        question:
          "A pyramid drawn for 2025 using 5-year age groups shows a bulge in the 60–64 group. In roughly which years were these people born?",
        options: ["About 1925–1929", "About 1966–1970", "About 1961–1965", "About 1985–1989"],
        answerIndex: 2,
        explanation:
          "Subtract their ages from 2025: 2025 − 64 = 1961 and 2025 − 60 = 1965, so they were born about 1961–1965 (give or take a year, depending on birthdays). '1966–1970' is a slip of 5 years — those people are 55–59. Tracing a bulge back to its birth years is how you link it to an event such as a baby boom.",
        difficulty: "challenge",
        guideRef: "population-pyramids",
        hints: ["Birth year ≈ pyramid year − age.", "Do it for both ends of the age group: 60 and 64."],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "demography-m2-q15",
        question:
          "Since 2000, Singapore's census has been **register-based**: it combines existing government records with a large sample survey of households, instead of interviewing every household. What is the main advantage?",
        options: [
          "It is cheaper and less of a burden on households, while records still cover the whole population",
          "It means every answer is guaranteed to be 100% correct",
          "It removes the need to protect people's privacy",
          "It allows the full census to be held every year at no cost",
        ],
        answerIndex: 0,
        explanation:
          "Using records that already exist (for example on births, addresses and age) covers basic facts for everyone, so far fewer households need to fill in forms — saving money and time. It does not guarantee perfection (records can be out of date), privacy still has to be protected, and Singapore still holds its full census every 10 years.",
        difficulty: "challenge",
        guideRef: "what-is-demography",
        hints: ["What does a government already know from its records?", "If it already knows those facts, what does it save?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "demography-m2-q16",
        question:
          "Which statement accurately pairs a **strength** and a **weakness** of using **administrative records** (such as birth, death and address registers) for population data?",
        options: [
          "Strength: they ask every household detailed opinion questions; weakness: they are only updated every 10 years",
          "Strength: they never miss any group of people; weakness: they are far more expensive than a full household census",
          "Strength: they are always collected face-to-face; weakness: they can only study small samples of the country",
          "Strength: they are cheap and kept up to date continuously; weakness: they only hold information that official forms already recorded",
        ],
        answerIndex: 3,
        explanation:
          "Administrative records come from registrations governments already run (births, deaths, identity cards, addresses), so nobody has to be interviewed — making them cheap and continuously up to date. Their main weakness is that they only contain what was written on those forms, not extra details like language spoken at home or travel habits. Claiming they are updated only every 10 years confuses administrative records with a traditional full census.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Nobody is handed a new questionnaire for administrative records — where does the data come from?", "Think about what official registration forms do and do not ask."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m2-q17",
        question:
          "When tallying answers from a class census, why do geographers draw a **five-bar gate** (four vertical strokes crossed by a fifth)?",
        options: [
          "Because a tally chart can only hold up to five students per category",
          "Because grouping marks in fives makes counting faster and reduces the risk of miscounting",
          "Because every five students represent 10% of the class",
          "Because five-bar gates automatically turn raw answers into pie-chart angles",
        ],
        answerIndex: 1,
        explanation:
          "Grouping tallies into neat bundles of five (four vertical lines with a fifth across them) lets you count in fives instead of scanning a long row of single strokes, making miscounting much less likely. Thinking five marks equal 10% is a trap — five students is only 10% if the total class size happens to be 50.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Imagine counting 19 single vertical lines versus three crossed bundles plus four.", "How does grouping in fives help accuracy?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m2-q18",
        question:
          "Singapore's **old-age support ratio** (citizens aged 20–64 for each citizen aged 65+) fell from well over 10 around 1970 to about 4 in the early 2020s. What does this trend show?",
        options: [
          "There are far fewer working-age citizens available to support each elderly citizen than in 1970",
          "Singapore's elderly population has shrunk by more than half since 1970",
          "Four out of every ten Singaporeans are now aged 65 and over",
          "The share of working-age citizens has grown faster than the share of elderly citizens",
        ],
        answerIndex: 0,
        explanation:
          "An old-age support ratio falling from well over 10 to about 4 means that whereas over 10 working-age citizens (20–64) supported each citizen aged 65+ in 1970, only about 4 do so in the early 2020s. A common mistake is thinking a falling number means fewer elderly people — in fact, the old-age support ratio drops BECAUSE the elderly group is growing faster relative to the working-age group.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["Read the definition in the question carefully: working-age citizens PER elderly citizen.", "If that number drops from over 10 down to 4, are there more or fewer workers supporting each older person?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m2-q19",
        question:
          "Ben puts the tick-box options **MRT**, **Bus**, **Public transport** and **Car** in his class census question on travelling to school. Why will this create errors in his frequency table?",
        options: [
          "Tick-box questions are open questions and cannot be tallied at all",
          "The categories are sensitive personal data banned under ethics rules",
          "Every bar on his bar chart will end up the exact same height",
          "The categories overlap, so students could be counted twice or split inconsistently and totals will not match the class size",
        ],
        answerIndex: 3,
        explanation:
          "MRT and Bus are both types of Public transport, so the categories overlap. Each respondent must land in exactly one box; overlapping boxes cause double-counting or inconsistent choices, meaning the frequencies no longer match the number of students asked and every percentage becomes wrong. Calling tick-box choices 'open questions' mixes up open and closed question types.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Can an MRT rider tick both 'MRT' and 'Public transport'?", "What happens to your total and percentages if categories overlap?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m2-q20",
        question:
          "Niger's dependency ratio (about 2023) is roughly **108**. Why is a dependency ratio above 100 mathematically possible?",
        options: [
          "Because some children are counted twice in both the 0–14 and 15–64 groups",
          "Because Niger's population was miscounted due to a missing census",
          "Because the ratio compares dependants to every 100 working-age people, so above 100 simply means there are more dependants than working-age people",
          "Because Niger has over 100 million elderly dependants aged 65 and over",
        ],
        answerIndex: 2,
        explanation:
          "The dependency ratio is NOT a percentage of the total population; it is dependants per 100 people of working age. In Niger, about 52% of people are dependants (49% aged 0–14 plus 3% aged 65+) and only 48% are aged 15–64, so (52 ÷ 48) × 100 ≈ 108. Thinking a number over 100 must be a counting error comes from the common misconception that the dependency ratio is a percentage of everyone.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Remember what goes on the bottom of the dependency ratio formula.", "If dependants make up 52% and working-age people make up 48%, is 52 ÷ 48 bigger or smaller than 1?"],
        strategy: "Spot the misconception",
      },
    ],
  },
  // ======================================================================
  {
    id: "demography-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "demography-m3-q01",
        question: "What does a **demographer** do?",
        options: [
          "Draws maps of rivers and mountains",
          "Studies population data such as births, deaths, ages and migration",
          "Organises elections",
          "Studies rocks and how they form",
        ],
        answerIndex: 1,
        explanation:
          "A demographer studies population data — how many people there are, their ages, and how births, deaths and migration change them. Organising elections sounds similar because of the 'demo-' (people) root shared with democracy, but that is not demography.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["A demographer studies demography — the study of populations."],
      },
      {
        kind: "mcq",
        id: "demography-m3-q02",
        question: "Zara wants to show what **proportion** of her class travels to school by each method. Which graph is most suitable?",
        options: ["A line graph", "A scatter graph", "A climate graph", "A pie chart"],
        answerIndex: 3,
        explanation:
          "A pie chart shows how a whole (the class) is divided into parts. A line graph shows change over time, a scatter graph shows a link between two variables, and a climate graph shows temperature and rainfall — none of these fits categories that make up a whole.",
        difficulty: "warmup",
        guideRef: "class-census",
        hints: ["Which graph shows parts of a whole?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m3-q03",
        question: "A population pyramid with a very **wide base** shows:",
        options: ["A high birth rate", "A high life expectancy", "A large number of elderly people", "A low birth rate"],
        answerIndex: 0,
        explanation:
          "The base is the youngest age group. A wide base means a large share of young children, which comes from a high birth rate. Life expectancy and the number of elderly people show at the TOP of the pyramid.",
        difficulty: "warmup",
        guideRef: "population-pyramids",
        hints: ["The base is the youngest group. What makes it big?"],
      },
      {
        kind: "mcq",
        id: "demography-m3-q04",
        question: "Which of these is a **young dependant** in the dependency ratio?",
        options: ["A 16-year-old apprentice", "A 40-year-old parent", "A 10-year-old pupil", "A 64-year-old office worker"],
        answerIndex: 2,
        explanation:
          "Young dependants are aged 0–14, so the 10-year-old is the only one. The 16-year-old is counted as working age (15–64) whether or not they are working — the ratio uses age only.",
        difficulty: "warmup",
        guideRef: "dependency-ratio",
        hints: ["Young dependants are aged 0–14."],
      },
      {
        kind: "mcq",
        id: "demography-m3-q05",
        question: "In Pyramid C, which age group makes up the **largest** share of the total population?",
        diagram: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid C with a notch at ages 40–49 (males 3.5%, females 4%) and a bulge at ages 60–69 (males 8%, females 8.5%)"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid C — Country C, 2025 (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="187" y1="40" x2="187" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="273" y1="40" x2="273" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="169" y1="40" x2="169" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="291" y1="40" x2="291" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="151" y1="40" x2="151" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="309" y1="40" x2="309" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="133" y1="40" x2="133" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="327" y1="40" x2="327" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="97" y1="40" x2="97" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="363" y1="40" x2="363" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="79" y1="40" x2="79" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="381" y1="40" x2="381" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="61" y1="40" x2="61" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="399" y1="40" x2="399" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="43" y1="40" x2="43" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="417" y1="40" x2="417" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="169" y="42" width="36" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="63" height="20" fill="#fecaca" stroke="#334155"/><text x="166" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">2</text><text x="321" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">3.5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="115" y="66" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="99" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="357" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="61" y="90" width="144" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="153" height="20" fill="#fecaca" stroke="#334155"/><text x="58" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">8</text><text x="411" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">8.5</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="88" y="114" width="117" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="117" height="20" fill="#fecaca" stroke="#334155"/><text x="85" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6.5</text><text x="375" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6.5</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="142" y="138" width="63" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="72" height="20" fill="#fecaca" stroke="#334155"/><text x="139" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">3.5</text><text x="330" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="79" y="162" width="126" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="126" height="20" fill="#fecaca" stroke="#334155"/><text x="76" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">7</text><text x="384" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="97" y="186" width="108" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="108" height="20" fill="#fecaca" stroke="#334155"/><text x="94" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="366" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="106" y="210" width="99" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="99" height="20" fill="#fecaca" stroke="#334155"/><text x="103" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5.5</text><text x="357" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="115" y="234" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="90" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="348" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="169" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="291" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="133" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="327" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="97" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="363" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="61" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="399" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`,
        options: ["0–9", "30–39", "60–69", "40–49"],
        answerIndex: 2,
        explanation:
          "Add both sides for each group: 0–9 = 5 + 5 = 10%; 30–39 = 7 + 7 = 14%; 40–49 = 3.5 + 4 = 7.5% (the notch); 60–69 = 8 + 8.5 = 16.5%. The 60–69 bulge is the largest group — unusual, because in many pyramids the youngest group is biggest.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Add male + female for each age group.", "Compare the totals: which is biggest?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m3-q06",
        question: "A country has a dependency ratio of 60 and a working-age population of 5 million. How many dependants does it have?",
        options: ["8.3 million", "3 million", "300,000", "2 million"],
        answerIndex: 1,
        explanation:
          "A ratio of 60 means 60 dependants per 100 working-age people, so dependants = 5 million × 60 ÷ 100 = 3 million. 8.3 million comes from dividing 5 million by 0.6 (rearranging the wrong way). 300,000 is a decimal slip (× 0.06). 2 million uses 40% (100 − 60), which has no meaning here.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["60 dependants for every 100 workers.", "How many hundreds are there in 5 million workers?", "5,000,000 × 60 ÷ 100"],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "demography-m3-q07",
        question: "Priya wants to find out how Year 8 students across Singapore travel to school. Which sample would give the most reliable results?",
        options: [
          "Her own class of 25 students",
          "All of her friends",
          "Only students she meets at the MRT station near her home",
          "A random sample of students from many different schools across Singapore",
        ],
        answerIndex: 3,
        explanation:
          "A larger, random sample spread across many schools and areas is more representative. Her own class is small and from one school. Friends are not random. Surveying at an MRT station is biased — everyone there is using the MRT, so it would exaggerate MRT use.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Which sample is biggest AND least biased?", "Would surveying at an MRT station favour one answer?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m3-q08",
        question: "Which of these is an example of **secondary** data for a population study?",
        options: [
          "Singapore Census 2020 results downloaded from the Department of Statistics website",
          "A questionnaire you gave to your class",
          "A tally you made of people walking past your school gate",
          "Interviews you recorded with your grandparents",
        ],
        answerIndex: 0,
        explanation:
          "Secondary data has been collected by someone else — here, the Department of Statistics. The other three are all primary data, because you collected them yourself first-hand.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Primary = you collected it. Secondary = someone else did.", "Which source was collected by an organisation, not by you?"],
      },
      {
        kind: "mcq",
        id: "demography-m3-q09",
        question: "In Pyramid B, the bars get narrower from age 40–49 down to age 0–9. What does this most likely tell you?",
        diagram: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid B with a narrow base of 4% per sex aged 0–9, widest at 40–49 with 7.5% per sex, and many elderly, especially women aged 80 and over at 5.5%"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid B — Country B (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="182.5" y1="40" x2="182.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="277.5" y1="40" x2="277.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="160" y1="40" x2="160" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="300" y1="40" x2="300" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="137.5" y1="40" x2="137.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="322.5" y1="40" x2="322.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="92.5" y1="40" x2="92.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="367.5" y1="40" x2="367.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="70" y1="40" x2="70" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="390" y1="40" x2="390" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="47.5" y1="40" x2="47.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="412.5" y1="40" x2="412.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="148.75" y="42" width="56.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="145.75" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">2.5</text><text x="381.75" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="92.5" y="66" width="112.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="89.5" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="393" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="58.75" y="90" width="146.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="146.25" height="20" fill="#fecaca" stroke="#334155"/><text x="55.75" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6.5</text><text x="404.25" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6.5</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="47.5" y="114" width="157.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="157.5" height="20" fill="#fecaca" stroke="#334155"/><text x="44.5" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">7</text><text x="415.5" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="36.25" y="138" width="168.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="168.75" height="20" fill="#fecaca" stroke="#334155"/><text x="33.25" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">7.5</text><text x="426.75" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">7.5</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="70" y="162" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="92.5" y="186" width="112.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="112.5" height="20" fill="#fecaca" stroke="#334155"/><text x="89.5" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="370.5" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="103.75" y="210" width="101.25" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="101.25" height="20" fill="#fecaca" stroke="#334155"/><text x="100.75" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4.5</text><text x="359.25" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4.5</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="115" y="234" width="90" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="90" height="20" fill="#fecaca" stroke="#334155"/><text x="112" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">4</text><text x="348" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">4</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="160" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="300" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="115" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="345" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="70" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="390" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`,
        options: [
          "The birth rate has been falling for several decades",
          "Very large numbers of children are dying",
          "Most children have emigrated",
          "Life expectancy is falling",
        ],
        answerIndex: 0,
        explanation:
          "Each younger cohort is smaller than the one before (7.5% → 6% → 5% → 4.5% → 4% per sex), so fewer babies have been born in each decade — a falling birth rate. In a country with this many elderly people, healthcare is good and child deaths are low, so high child mortality is not a sensible explanation. Falling life expectancy would shrink the top, but the top here is large.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Which end of the pyramid is shrinking?", "Fewer young people in each decade means fewer were…?"],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "demography-m3-q10",
        question:
          "Country R (illustrative data): 1.2 million aged 0–14, 6.0 million aged 15–64 and 1.5 million aged 65+. The **old-age** dependency ratio counts only the elderly: (65+) ÷ (15–64) × 100. What is Country R's old-age dependency ratio?",
        options: ["45", "400", "17.2", "25"],
        answerIndex: 3,
        explanation:
          "Old-age dependency ratio = 1.5 ÷ 6.0 × 100 = 25. 45 is the TOTAL dependency ratio ((1.2 + 1.5) ÷ 6.0 × 100). 400 is upside down. 17.2 divides by the whole population (1.5 ÷ 8.7) instead of the working-age group.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["Use only the 65+ group on top.", "Divide by the working-age group.", "1.5 ÷ 6.0 × 100"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m3-q11",
        question: "The bar chart shows a class census. Wei Ling wants to draw a pie chart instead. What angle should the MRT sector be?",
        diagram: `<svg viewBox="0 0 420 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of 25 students: MRT 9, bus 7, car 5, walk 3, cycle 1"><rect x="0" y="0" width="420" height="280" fill="#ffffff"/><text x="230" y="20" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Class census: how we travel to school (25 students)</text><line x1="60" y1="230" x2="400" y2="230" stroke="#94a3b8"/><text x="54" y="234" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">0</text><line x1="60" y1="212" x2="400" y2="212" stroke="#e2e8f0"/><line x1="60" y1="194" x2="400" y2="194" stroke="#94a3b8"/><text x="54" y="198" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">2</text><line x1="60" y1="176" x2="400" y2="176" stroke="#e2e8f0"/><line x1="60" y1="158" x2="400" y2="158" stroke="#94a3b8"/><text x="54" y="162" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">4</text><line x1="60" y1="140" x2="400" y2="140" stroke="#e2e8f0"/><line x1="60" y1="122" x2="400" y2="122" stroke="#94a3b8"/><text x="54" y="126" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><line x1="60" y1="104" x2="400" y2="104" stroke="#e2e8f0"/><line x1="60" y1="86" x2="400" y2="86" stroke="#94a3b8"/><text x="54" y="90" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">8</text><line x1="60" y1="68" x2="400" y2="68" stroke="#e2e8f0"/><line x1="60" y1="50" x2="400" y2="50" stroke="#94a3b8"/><text x="54" y="54" font-size="11" text-anchor="end" font-family="sans-serif" fill="#1f2937">10</text><rect x="73.6" y="68" width="40.8" height="162" fill="#c7d2fe" stroke="#334155"/><text x="94" y="64" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">9</text><text x="94" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">MRT</text><rect x="141.6" y="104" width="40.8" height="126" fill="#c7d2fe" stroke="#334155"/><text x="162" y="100" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">7</text><text x="162" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Bus</text><rect x="209.6" y="140" width="40.8" height="90" fill="#c7d2fe" stroke="#334155"/><text x="230" y="136" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Car</text><rect x="277.6" y="176" width="40.8" height="54" fill="#c7d2fe" stroke="#334155"/><text x="298" y="172" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">3</text><text x="298" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Walk</text><rect x="345.6" y="212" width="40.8" height="18" fill="#c7d2fe" stroke="#334155"/><text x="366" y="208" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">1</text><text x="366" y="246" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Cycle</text><line x1="60" y1="230" x2="400" y2="230" stroke="#1f2937"/><line x1="60" y1="230" x2="60" y2="50" stroke="#1f2937"/><text x="16" y="140" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937" transform="rotate(-90 16 140)">Number of students</text><text x="230" y="266" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Main way of travelling to school</text></svg>`,
        options: ["9°", "129.6°", "36°", "90°"],
        answerIndex: 1,
        explanation:
          "Angle = frequency ÷ total × 360° = 9 ÷ 25 × 360° = 129.6°. (Each student is worth 360 ÷ 25 = 14.4°, and 9 × 14.4 = 129.6.) 36° is the percentage (36%) mistaken for degrees; 9° uses the frequency as the angle.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["A full circle is 360°.", "What fraction of the class uses the MRT?", "9 ÷ 25 × 360"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m3-q12",
        question: "Which group of people is most likely to be **under-counted** in a census?",
        options: [
          "Children who attend school",
          "Retired people living in their own flats",
          "People without a fixed address, such as homeless people",
          "Office workers",
        ],
        answerIndex: 2,
        explanation:
          "A census is organised around addresses and households, so people with no fixed address — homeless people, some temporary or undocumented migrants — are the hardest to reach and are often missed. Children, retirees and office workers usually live at a known address and appear in household returns.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["How does a census find people — by name, or by where they live?", "Who might not have a home address to send a form to?"],
      },
      {
        kind: "mcq",
        id: "demography-m3-q13",
        question:
          "Ravi asked 20 classmates whether their family has a pet; 15 said yes. He concluded: '75% of Singapore households have a pet.' What is the most serious flaw?",
        options: [
          "15 out of 20 is actually 70%, not 75%",
          "He should have drawn a pie chart before concluding anything",
          "A percentage cannot be calculated unless at least 1,000 people answer",
          "His sample is not representative of all Singapore households — it is one small class of similar students",
        ],
        answerIndex: 3,
        explanation:
          "His maths is right (15 ÷ 20 × 100 = 75%), so the '70%' claim is a trap. The real problem is sampling: 20 students in one class, all of similar age and from one school, cannot represent over a million households across Singapore. The type of graph does not change whether a conclusion is valid.",
        difficulty: "challenge",
        guideRef: "class-census",
        hints: ["First check his calculation — is it right?", "If the maths is fine, the problem is WHO he asked."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m3-q14",
        question:
          "China's population pyramid shows narrowing younger age groups, and for many years more boys than girls in those groups. Which best explains this?",
        options: [
          "A baby boom after the year 2000",
          "Large-scale emigration of young girls",
          "The One-Child Policy (1980–2015) combined with a traditional preference for sons",
          "The three-child policy introduced in 2021",
        ],
        answerIndex: 2,
        explanation:
          "The One-Child Policy limited most couples to one child from 1980 to 2015, shrinking the younger cohorts. Combined with a cultural preference for sons, it produced a sex imbalance among children. A baby boom would widen the base, not narrow it. The three-child policy came too recently to explain decades of narrowing.",
        difficulty: "challenge",
        guideRef: "population-pyramids",
        hints: ["What policy limited family size in China for 35 years?", "Why might there be more boys than girls under such a policy?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m3-q15",
        question: "Why can the standard dependency ratio give a misleading picture of a country such as Singapore?",
        options: [
          "It counts foreign workers twice",
          "Many 15–19-year-olds are still in full-time education and many people over 65 still work, so age groups don't exactly match who is earning",
          "A dependency ratio cannot be calculated for a city-state",
          "It leaves out all children under 5",
        ],
        answerIndex: 1,
        explanation:
          "The ratio uses age as a stand-in for 'working' or 'dependent'. In Singapore most 15–19-year-olds are studying, while many people work past 65 — so some 'working-age' people are really dependent and some 'dependants' are earning. The ratio can be calculated for any population, and children under 5 are included in the 0–14 group.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["The ratio uses age, not employment.", "Are all 15–19-year-olds in Singapore working? Do all over-65s stop working?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m3-q16",
        question:
          "What makes a **stratified sample** different from a simple random sample?",
        options: [
          "People are chosen in proportion to the size of subgroups in the population, such as age groups or regions",
          "Every person in the entire country is asked to fill in a form",
          "Interviewers stand in one busy street and ask whoever walks past first",
          "Every 10th name is picked mechanically from an alphabetical list",
        ],
        answerIndex: 0,
        explanation:
          "Stratified sampling splits the population into key subgroups (strata) — such as age bands, year groups or regions — and selects people in proportion to each subgroup's share, guaranteeing fair representation. Picking every 10th name from a list is systematic sampling, asking everyone is a census, and interviewing passers-by in one street produces a biased convenience sample.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Think of the word 'strata' (layers or groups).", "How can you make sure every age group or region is fairly represented in exact proportion?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m3-q17",
        question:
          "In Singapore, what is the purpose of the **Personal Data Protection Act (2012)** in relation to surveys and population data?",
        options: [
          "It requires every household to publish its census answers publicly online",
          "It bans schools from carrying out anonymous class censuses",
          "It sets legal rules on how organisations collect, store and use people's personal data safely",
          "It replaces the 10-yearly national census with weekly opinion polls",
        ],
        answerIndex: 2,
        explanation:
          "Singapore's Personal Data Protection Act (2012) sets rules governing how organisations collect, store and use personal data so individuals' privacy is protected. It does not ban anonymous classroom surveys or force answers to be published — in fact, publishing personal answers without consent would breach data-protection principles.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Read the key words in the law's name: Personal Data Protection.", "Who does it protect, and what rules does it set for organisations?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m3-q18",
        question:
          "Which description matches a **stationary** (column-like) population pyramid, such as those roughly seen in some northern European countries?",
        options: [
          "A very wide base that tapers steeply to a sharp point at the top",
          "A narrow base with a massive male-only bulge between ages 20 and 49",
          "A tiny base with bars widening steadily all the way to the oldest age group",
          "Similar bar widths from childhood up to old age, showing low birth and death rates and little overall change",
        ],
        answerIndex: 3,
        explanation:
          "A stationary pyramid has column-like, roughly equal bar widths from the base up to older ages, reflecting low birth rates, low death rates and a fairly stable population size. A wide base tapering sharply to a point is an expansive (youthful) pyramid, while a narrow base that widens towards middle and older ages is a constrictive (ageing) pyramid.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["'Stationary' means staying nearly still — neither expanding rapidly nor shrinking fast.", "What shape do the sides make when each age cohort is roughly the same size?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m3-q19",
        question:
          "Nigeria has not held a full national census since **2006**, leaving estimates of its population (roughly 220–230 million in 2023) uncertain. Why is this a serious issue for the country?",
        options: [
          "Without reliable, up-to-date figures, planning schools, clinics and fair regional budgets becomes guesswork",
          "It means Nigeria's population has stopped growing since 2006",
          "It prevents demographers from knowing what the word 'census' means",
          "It proves that sample surveys are completely impossible in large countries",
        ],
        answerIndex: 0,
        explanation:
          "Because cost and politics have prevented a full census since 2006, planners lack an accurate baseline of how many people live in each region and their ages, making it much harder to allocate funding fairly or build the right number of schools and hospitals. A missing census means data is uncertain — not that the population stopped growing.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Recall the main reasons governments run a census.", "What happens to public services and regional funding if figures are nearly 20 years old?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m3-q20",
        question:
          "When a country's birth rate falls, a large generation enters working age with relatively few children or elderly to support — a **demographic dividend**. What is required for this to deliver fast economic growth?",
        options: [
          "The birth rate must immediately jump back above 6 children per woman",
          "That large working-age generation must be educated and able to find jobs",
          "All citizens over 65 must emigrate to neighbouring countries",
          "The government must stop collecting census and survey data to save money",
        ],
        answerIndex: 1,
        explanation:
          "A falling dependency ratio only turns into a demographic dividend — as economists link to East Asia's and Singapore's rapid growth — if the large working-age cohort is educated and employed so they can earn, save and pay taxes. A common misconception is that a lower ratio guarantees growth automatically; without education and jobs, unemployment rises instead.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Having lots of people aged 15–64 is an opportunity, not a guarantee.", "What do working-age people actually need in order to boost the economy?"],
        strategy: "Cause → process → effect",
      },
    ],
  },
  // ======================================================================
  {
    id: "demography-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "demography-m4-q01",
        question: "Which three processes change the size and make-up of a country's human population?",
        options: [
          "Weathering, erosion and deposition",
          "Births, deaths and migration",
          "Rainfall, temperature and altitude",
          "Imports, exports and taxation",
        ],
        answerIndex: 1,
        explanation:
          "Demography studies how human populations change through births, deaths and migration — combining natural change (births minus deaths) with net migration (immigrants minus emigrants). Trade figures (imports and exports) measure economics, while weathering, erosion and deposition are physical geography processes.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["Think about the ways people enter or leave a country's population."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m4-q02",
        question: "When analysing the results of a class census, what does the acronym **TEA** stand for?",
        options: [
          "Tally, Estimate, Average",
          "Table, Ethics, Accuracy",
          "Total, Equation, Axis",
          "Trend, Evidence, Anomaly",
        ],
        answerIndex: 3,
        explanation:
          "TEA stands for Trend (the main pattern), Evidence (quoting specific figures from the table or graph) and Anomaly (any unusual value that stands out from the pattern). Students sometimes confuse it with 'Tally, Estimate, Average', which are data-handling steps rather than the structured way to describe patterns.",
        difficulty: "warmup",
        guideRef: "class-census",
        hints: ["You use TEA when writing up what a graph or table shows — main pattern, numbers, and odd ones out."],
      },
      {
        kind: "mcq",
        id: "demography-m4-q03",
        question: "A **total fertility rate (TFR)** of about **2.1 children per woman** is known as replacement level. What does this mean?",
        options: [
          "On average, each generation replaces itself in size without relying on migration",
          "The population will double in size every 21 years",
          "Exactly 21% of the population is aged 0–14",
          "Every family is legally limited to two children",
        ],
        answerIndex: 0,
        explanation:
          "Replacement level (about 2.1 children per woman) means each pair of parents has just enough children on average to replace themselves (the extra 0.1 accounts for children who do not reach childbearing age), keeping population size steady without migration. Singapore's resident TFR of about 0.97 in 2023 is well below replacement level. Confusing 2.1 with '21% aged 0–14' mixes up two completely different measures.",
        difficulty: "warmup",
        guideRef: "population-pyramids",
        hints: ["Two parents need roughly two children to 'replace' themselves."],
      },
      {
        kind: "mcq",
        id: "demography-m4-q04",
        question: "In the standard dependency ratio, what does a value of **exactly 100** mean?",
        options: [
          "100% of the country's population are dependants",
          "No one aged 15–64 is currently employed",
          "There are equal numbers of dependants (0–14 and 65+) and working-age people (15–64)",
          "Every worker supports 100 elderly people",
        ],
        answerIndex: 2,
        explanation:
          "Because the dependency ratio equals dependants per 100 people of working age, a ratio of 100 means 100 dependants for every 100 working-age people — equal numbers of each (50% dependants and 50% working age). Treating 100 as '100% of the population' is the classic misconception that confuses the ratio with a percentage of everyone.",
        difficulty: "warmup",
        guideRef: "dependency-ratio",
        hints: ["Substitute equal values for dependants and working age into (0–14 + 65+) ÷ (15–64) × 100."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m4-q05",
        question:
          "A new town contains **60,000 households**. A research team uses a systematic sample of **1 in 12** households. How many households are surveyed?",
        options: ["5,000 households", "7,200 households", "6,000 households", "500 households"],
        answerIndex: 0,
        explanation:
          "A 1 in 12 sample means dividing the total by 12: 60,000 ÷ 12 = 5,000 households (about 8.3%). Answering 7,200 is a classic slip — finding 12% of 60,000 instead of dividing by 12! Answering 6,000 uses 1 in 10 instead of 1 in 12.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["'1 in 12' means one out of every twelve households.", "Divide 60,000 by 12 rather than finding 12%."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m4-q06",
        question:
          "Why should a student avoid asking a **leading question** such as 'Don't you agree that private cars are bad for the city?' in a class census?",
        options: [
          "Because it takes too long to write down on a printed sheet",
          "Because it reveals the student's home address to the rest of the class",
          "Because the wording pushes people towards one answer, biasing the results",
          "Because yes/no questions can never be displayed in a frequency table",
        ],
        answerIndex: 2,
        explanation:
          "Phrasing a question as 'Don't you agree…?' nudges respondents to agree even if they feel differently, which biases the data and makes the survey unreliable. Yes/no questions CAN easily be tallied into a frequency table, so the problem is biased wording rather than tallying.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Read the phrase 'Don't you agree…' — is it neutral?", "How might classmates respond when a question hints at the 'right' answer?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m4-q07",
        question:
          "On a youthful (expansive) population pyramid, what do **steeply inward-sloping sides** indicate?",
        options: [
          "Very few babies are being born each year",
          "A fairly high death rate, with many people dying before reaching old age",
          "Almost everyone survives past the age of 80",
          "Large numbers of older people have moved into the country",
        ],
        answerIndex: 1,
        explanation:
          "Remember Base–Sides–Top = Births–Deaths–Lifespan: sides that slope sharply inwards mean each older cohort is much smaller than the one beneath it, showing a fairly high death rate as people die across younger and middle ages. A low birth rate would appear as a narrow base, not steeply sloping sides from a wide base.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Recall the three parts of a pyramid: base, sides and top.", "If each bar going upwards shrinks rapidly, what is happening to people as they age?"],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "demography-m4-q08",
        question:
          "How is Singapore responding to its ageing population and falling old-age support ratio?",
        options: [
          "Lowering the retirement age to 55 and banning foreign workers",
          "Ending its 10-yearly census to redirect funds into pensions",
          "Closing eldercare centres so families look after grandparents alone",
          "Raising the retirement age (63 in 2022, 64 in 2026, planned 65 by 2030), encouraging older people to keep working and admitting working-age immigrants",
        ],
        answerIndex: 3,
        explanation:
          "To counter an old-age support ratio that fell from over 10 around 1970 to about 4 in the early 2020s, Singapore is raising its retirement and re-employment ages (to 63 in 2022, 64 in 2026 and planned 65 by 2030), encouraging older workers to stay active, expanding eldercare and admitting working-age immigrants. Lowering the retirement age would shrink the workforce even further and make dependency pressure worse.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["To support more elderly citizens, a government needs to keep the working-age pool strong.", "Check the retirement-age timeline for Singapore in the guide."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m4-q09",
        question:
          "Singapore's Census 2020 showed that the **median age** of residents rose from about **37 in 2010** to about **41.5 in 2020**. What does this figure tell planners?",
        options: [
          "Half of Singapore's residents are now aged 65 or over",
          "No residents in Singapore are under the age of 37",
          "Half of Singapore's residents are now older than about 41.5, giving clear evidence of an ageing population",
          "The average family in Singapore now has 4.15 children",
        ],
        answerIndex: 2,
        explanation:
          "The median age divides a population into two equal halves: half older and half younger. A rise from about 37 to about 41.5 in ten years shows the resident population is ageing steadily, warning planners to expand healthcare and eldercare. Saying 'half are aged 65+' confuses the median age (41.5) with the threshold for elderly dependants (65).",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["What does 'median' mean in maths and demography?", "If the midpoint age moves up by 4.5 years in a decade, is the population getting younger or older?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m4-q10",
        question:
          "In Class 8C's frequency table (28 students), the percentages for the five transport methods are 32.1%, 25.0%, 21.4%, 14.3% and 7.1%, which add up to **99.9%** rather than 100.0%. Why has this happened?",
        options: [
          "Each percentage was rounded to 1 decimal place, leaving a small 0.1% rounding difference",
          "One student must have been left out of the tally table",
          "A frequency table can never add up to 100% when the class has fewer than 30 students",
          "The calculation used 360 instead of 100 for one of the categories",
        ],
        answerIndex: 0,
        explanation:
          "Check the frequencies first: 9 + 7 + 6 + 4 + 2 = 28 students, so nobody was left out! When several exact decimals (like 32.142…, 21.428…, 14.285…, 7.142…) are rounded down to 1 decimal place, their sum can land at 99.9% (or 100.1%). Assuming a student was missed without checking the frequency total is a common trap.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["9/28 = 32.142…%, 6/28 = 21.428…%, 2/28 = 7.142…%.", "What happens when several numbers all round slightly downwards?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m4-q11",
        question:
          "Japan's population pyramid has a sharp **notch** for people born in **1966** (the 'Fire Horse' year). What caused this sudden dip?",
        options: [
          "A major war that killed most children under 5 in 1966",
          "A one-year government law banning all marriages across Japan",
          "Mass emigration of 10-year-old children to Europe",
          "A superstition about girls born in that year, leading to roughly a quarter fewer births",
        ],
        answerIndex: 3,
        explanation:
          "In 1966 — Japan's 'Fire Horse' year — a traditional superstition about girls born that year caused couples to delay having children, producing about a quarter fewer births and leaving a clear notch that moves up Japan's pyramid every year. Although wars and emigration also cause notches in other countries, Japan was at peace in 1966.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Think of the cultural cause of a single-year birth dip in Japan in 1966.", "Was Japan at war in 1966, or did families choose to have fewer babies that year?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m4-q12",
        question:
          "A coastal district has **15,000** children aged 0–14, **50,000** adults aged 15–64 and **12,000** older residents aged 65+. What is the district's dependency ratio?",
        options: ["35.1", "54", "30", "185.2"],
        answerIndex: 1,
        explanation:
          "Dependants = 15,000 + 12,000 = 27,000. Dependency ratio = 27,000 ÷ 50,000 × 100 = 54 dependants for every 100 working-age residents. Answering 35.1 divides 27,000 by the TOTAL population (77,000) instead of the 50,000 working-age group; 30 counts only the young dependants (15,000 ÷ 50,000 × 100); and 185.2 flips the fraction upside down.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["Add the 0–14 and 65+ groups together first to get total dependants.", "Divide total dependants by the 15–64 group (50,000), then multiply by 100."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m4-q13",
        question:
          "Why can a well-chosen **random sample** represent an entire city's population even though most residents are not asked?",
        options: [
          "Because interviewers only select people who agree with each other",
          "Because random sampling always interviews at least 90% of the population",
          "Because official registers automatically correct any bias in a random sample",
          "Because every person has an equal chance of being chosen, so the mix of ages, jobs and backgrounds mirrors the whole population",
        ],
        answerIndex: 3,
        explanation:
          "When everyone has an equal chance of selection, no single group is favoured, so the proportions of different ages, jobs and languages in a reasonably large random sample mirror those of the whole population. Thinking you must ask 90% of people misses the point of sampling — even a 1-in-10 or smaller fair sample can represent millions accurately.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["What does 'random' guarantee about every individual's chance of being picked?", "If no group is favoured, what will the mix inside the sample look like?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m4-q14",
        question:
          "A class census of 24 students recorded how many countries each student has visited.\n\n| Countries visited | 1 | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|---|\n| Students | 3 | 7 | 6 | 4 | 3 | 1 |\n\nWhat is the **range** of countries visited?",
        options: ["6", "5", "2", "24"],
        answerIndex: 1,
        explanation:
          "The range is the highest data value minus the lowest data value: 6 − 1 = 5 countries. A very common slip is finding 6 by subtracting the smallest frequency from the largest frequency (7 − 1 = 6), or giving 2 (the mode) or 24 (the total number of students).",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Range = highest value − lowest value.", "Be sure to use the 'Countries visited' row, NOT the 'Students' frequency row."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m4-q15",
        question:
          "A student places Country X's pyramid (horizontal axis in **millions of people**) next to Country Y's pyramid (horizontal axis in **% of total population**) and concludes Country X has a higher birth rate because its bottom bar is longer. What mistake has the student made?",
        options: [
          "They read the top bar instead of the bottom bar",
          "They forgot that males are normally drawn on the left",
          "They compared two pyramids with different horizontal axis units as if they were on the same scale",
          "They assumed a population pyramid can show both age and sex at once",
        ],
        answerIndex: 2,
        explanation:
          "Always check the horizontal axis before comparing pyramids! A very populous country drawn in millions can have a huge bottom bar even if children are a small percentage of its population. Comparing millions directly with percentages treats completely different scales as equal.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Look closely at the label along the bottom of each pyramid.", "Can you directly compare a length measured in millions with one measured in percentages?"],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "demography-m4-q16",
        question:
          "Singapore already holds administrative records on births, deaths, identity cards and addresses for all residents. Why did SingStat still survey roughly **150,000 households** during Census 2020?",
        options: [
          "To collect details not held in basic government registers, such as language spoken at home, education and how people travel to work",
          "Because administrative records do not include people's ages or addresses",
          "Because Singapore stopped using a register-based census after 2010",
          "To check whether the median age is always equal to 50",
        ],
        answerIndex: 0,
        explanation:
          "Government registers keep basic facts like age, sex and address continuously up to date, but they only record what was on official forms — they do not capture social patterns like language spoken at home or daily commuting methods. The large sample survey (about 1 in 10 households) fills those exact gaps. Claiming registers omit age or address gets the two parts of a register-based census backwards.",
        difficulty: "challenge",
        guideRef: "what-is-demography",
        hints: ["Look back at what government records already know versus what they do NOT record.", "Think of everyday habits such as language spoken at home or transport to work."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m4-q17",
        question:
          "A class census of **36 students** is displayed as a pie chart. The sector for travelling mainly by **Bus** has an angle of **110°**. How many students travel mainly by bus?",
        options: ["10 students", "14 students", "11 students", "31 students"],
        answerIndex: 2,
        explanation:
          "With 36 students in a full 360° circle, each student is worth 360° ÷ 36 = 10°. So an angle of 110° represents 110° ÷ 10° = 11 students (equivalently, 110 ÷ 360 × 36 = 11). Answering 31 confuses the percentage of the circle (110 ÷ 360 × 100 ≈ 30.6%) with the number of students, while 10 gives the degrees per student instead of the student count.",
        difficulty: "challenge",
        guideRef: "class-census",
        hints: ["A full circle is 360° for all 36 students — how many degrees is 1 student worth?", "Divide 110° by the degrees per student."],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "demography-m4-q18",
        question:
          "A classmate claims: 'Because Singapore has an ageing population, its total population must already be shrinking.' Why is this claim incorrect?",
        options: [
          "Because an ageing population actually means the birth rate is rising rapidly",
          "Because Singapore's resident total fertility rate is above replacement level at 2.5",
          "Because nobody in Singapore lives past the age of 65",
          "Because ageing means the share of older people is rising, while total population can still grow through immigration",
        ],
        answerIndex: 3,
        explanation:
          "Ageing refers to a rising proportion of older people (for example, Singapore's resident median age rose from about 37 in 2010 to 41.5 in 2020, with resident TFR about 0.97 in 2023). Even with low births, net immigration can still increase total population size — unlike Japan, whose total population has been falling since around 2010. Assuming 'ageing' automatically means 'shrinking' is a classic misconception.",
        difficulty: "challenge",
        guideRef: "population-pyramids",
        hints: ["What does 'ageing' mean — total size falling, or the share of older people rising?", "What third demographic process besides births and deaths can add people to a country?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m4-q19",
        question:
          "Country X (a high-income economy) and Country Y (a low-income economy) both have a dependency ratio of **72**. Why might Country X cope with this ratio more easily than Country Y?",
        options: [
          "Because a dependency ratio of 72 is counted differently in high-income countries",
          "Because the dependency ratio ignores national wealth — a richer country earns more per worker and can fund services more easily",
          "Because Country X has no people aged 0–14 or 65+",
          "Because Country Y must have more people aged 15–64 than dependants",
        ],
        answerIndex: 1,
        explanation:
          "One key limitation of the dependency ratio is that it ignores wealth: high-income workers typically generate higher incomes, savings and tax revenue per worker, helping fund schools, hospitals and pensions even when the ratio is high. Thinking the formula changes for rich countries is false — the formula is identical everywhere, which is precisely why wealth differences are hidden.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Think about the limitations of the dependency ratio listed in the guide.", "If two countries have the same ratio of workers to dependants, what economic factor still separates them?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "demography-m4-q20",
        question:
          "When a country's birth rate falls steeply from a high level, its dependency ratio often **drops** for a few decades and then **rises again** later on. What explains this two-stage pattern?",
        options: [
          "First the young dependant group shrinks while large cohorts enter working age; decades later those large working cohorts retire and live longer, swelling the 65+ group",
          "First life expectancy collapses so the elderly disappear; later a sudden baby boom doubles the 0–14 group",
          "First every citizen aged 15–64 emigrates; later they all return at age 65",
          "First the formula divides by total population; decades later it switches to dividing by 15–64",
        ],
        answerIndex: 0,
        explanation:
          "When births drop, the 0–14 share shrinks quickly while earlier large cohorts move into 15–64, lowering the ratio (the demographic dividend window). Decades later, those same large generations pass age 65 and enjoy longer life expectancy while fewer young people replace them at work, pushing the ratio up again — the exact transition seen in Japan and Singapore. Claiming life expectancy collapses reverses what happens as countries develop.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Follow the big generation born before birth rates fell as they age over 50 years.", "Which dependent group shrinks first, and which dependent group grows decades later?"],
        strategy: "Cause → process → effect",
      },
    ],
  },
  // ======================================================================
  {
    id: "demography-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "demography-m5-q01",
        question: "According to Singapore's Census 2020, roughly how many **residents** (citizens and permanent residents) lived in Singapore?",
        options: ["About 1.50 million", "About 2.10 million", "About 4.04 million", "About 15.0 million"],
        answerIndex: 2,
        explanation:
          "Singapore's Census 2020 recorded about 4.04 million residents (citizens and permanent residents), alongside a median resident age of about 41.5. Answering 1.50 million confuses residents with households (Census 2020 recorded about 1.37 million resident households), while 2.10 million mixes up population size with the replacement fertility rate of 2.1.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["Think of Singapore's resident count (citizens plus permanent residents) in Census 2020 — just over 4 million."],
      },
      {
        kind: "mcq",
        id: "demography-m5-q02",
        question: "After tallying answers from a class census, why do you build a **frequency table**?",
        options: [
          "To turn tallies into clear counts for each category so you can check the total and work out percentages or charts",
          "To hide any unusual anomalies before drawing a bar chart",
          "To replace anonymous responses with every student's full name",
          "To prove that one class represents every student in the country",
        ],
        answerIndex: 0,
        explanation:
          "A frequency table converts five-bar gate tallies into neat numbers per category, letting you verify that all frequencies sum to the class size before calculating percentages, averages or chart angles. Anomalies should be noted (under TEA), never hidden.",
        difficulty: "warmup",
        guideRef: "class-census",
        hints: ["What step comes right after tallying, and what does it prepare you to calculate?"],
      },
      {
        kind: "mcq",
        id: "demography-m5-q03",
        question:
          "Which classic population pyramid shape best describes **Japan**, where about 29% of the population was aged 65+ in 2023 and the population has been falling since around 2010?",
        options: [
          "Expansive (wide base, narrow top)",
          "Migrant-bulge (huge excess of young working-age men)",
          "Triangular (rapidly expanding youthful base)",
          "Constrictive (narrow base, wide middle and top)",
        ],
        answerIndex: 3,
        explanation:
          "Japan has a constrictive (ageing) pyramid: a narrow base from low birth rates and a wide middle and top from low death rates and long life expectancy. An expansive or triangular pyramid describes a youthful country like Niger, while a huge male bulge aged 20–49 fits Gulf states such as Qatar.",
        difficulty: "warmup",
        guideRef: "population-pyramids",
        hints: ["Look at the word that means 'narrowing in' at the base."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m5-q04",
        question:
          "A country has a **young dependency ratio** of 32 and an **old-age dependency ratio** of 28. What is its **total dependency ratio**?",
        options: ["30", "60", "4", "100"],
        answerIndex: 1,
        explanation:
          "Both split ratios share the exact same denominator (working age 15–64), so Total DR = Young DR + Old-age DR = 32 + 28 = 60 dependants per 100 people of working age. A tempting mistake is averaging them to get 30, which cuts the true burden of dependants in half.",
        difficulty: "warmup",
        guideRef: "dependency-ratio",
        hints: ["Both ratios count dependants per 100 people aged 15–64 — how do young and elderly dependants combine?"],
      },
      {
        kind: "mcq",
        id: "demography-m5-q05",
        question:
          "A residential district contains **40,000 households**, and a survey team questions **2,500** of them. What is the **sampling fraction** expressed as a percentage?",
        options: ["16.0%", "25.0%", "2.5%", "6.25%"],
        answerIndex: 3,
        explanation:
          "Sampling fraction (%) = number sampled ÷ total population × 100 = 2,500 ÷ 40,000 × 100 = 6.25% (the same as 1 in 16 households). Answering 16.0% divides 40,000 by 2,500 upside down and treats '1 in 16' as 16%, while 2.5% simply turns 2,500 into a percentage without dividing by 40,000.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Use sampling fraction (%) = number sampled ÷ total × 100.", "Divide 2,500 by 40,000, then multiply by 100."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m5-q06",
        question:
          "Nadia ran her class travel survey on one unusually stormy morning and found 65% of her class arrived by car, far higher than on sunny days. What is the best way to make her investigation more reliable?",
        options: [
          "Remove all the car answers from her tally table so the numbers look normal",
          "Repeat the survey on several different days and include several classes or year groups",
          "Change her bar chart into a histogram with touching bars",
          "Ask the exact same class again on another stormy morning to double the tally",
        ],
        answerIndex: 1,
        explanation:
          "One unusual rainy day can skew travel data by pushing walkers and cyclists into cars. Repeating the survey across different weather days and surveying more classes or year groups improves reliability and representativeness. Deleting car answers falsifies primary data, and repeating on another stormy day repeats the exact same weather bias.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Think about why the results were skewed — both the single day's weather and the single class.", "Never alter genuine answers; improve how you collect the data."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m5-q07",
        question:
          "Study the simplified Japan-type illustrative pyramid data (% of total population):\n\n| Age | Male (%) | Female (%) |\n|---|---|---|\n| 80+ | 3.5 | 6.5 |\n| 70–79 | 6 | 7 |\n| 60–69 | 6 | 6 |\n| 50–59 | 7 | 7 |\n\nWhat percentage of the total population is aged **60–79**?",
        options: ["12%", "13%", "25%", "35%"],
        answerIndex: 2,
        explanation:
          "Add both sexes for the 60–69 and 70–79 bands: 60–69 = 6% + 6% = 12%, and 70–79 = 6% + 7% = 13%, giving 12% + 13% = 25%. Answering 12% counts only males (or only the 60–69 band), 13% counts only females (or only 70–79), and 35% mistakenly adds the 80+ group (10%) as well.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Which two rows cover ages 60–79?", "Remember to include BOTH males and females in each row."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m5-q08",
        question:
          "Niger's rounded 2023 age structure is **49%** aged 0–14, **48%** aged 15–64 and **3%** aged 65+. What is Niger's **young dependency ratio**, to the nearest whole number?",
        options: ["102", "108", "49", "98"],
        answerIndex: 0,
        explanation:
          "Young dependency ratio = (0–14) ÷ (15–64) × 100 = 49 ÷ 48 × 100 = 102.08…, which rounds to 102 — meaning even children alone outnumber working-age adults in Niger! Answering 108 calculates the total dependency ratio by including the 3% elderly, 49 simply quotes the percentage of the whole population, and 98 divides upside down (48 ÷ 49 × 100).",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["Use only the 0–14 group on top of the fraction.", "Calculate 49 ÷ 48 × 100 and round to the nearest whole number."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m5-q09",
        question:
          "In Singapore's Census 2020, SingStat surveyed roughly **150,000 households** — about **1 in 10** of all resident households. Roughly how many resident households were there in total?",
        options: ["About 15,000", "About 1.5 million", "About 4.04 million", "About 15 million"],
        answerIndex: 1,
        explanation:
          "If 150,000 households represent 1 in 10 (10%), multiplying by 10 gives roughly 1,500,000 (1.5 million) resident households in total. (The census itself recorded about 1.37 million, so the survey was really nearer 1 in 9.) Answering 4.04 million confuses the number of individual residents with the number of households, while 15,000 divides by 10 instead of multiplying.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["If 150,000 is one-tenth of all households, multiply by 10 to find the whole.", "Check the difference between households and individual people."],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "demography-m5-q10",
        question:
          "Class 8A tests the hypothesis: 'Most students in 8A speak at least three languages.' Their tally of 30 students finds 12 students speak three or more languages and 18 speak one or two. What should they conclude?",
        options: [
          "The hypothesis is supported because 12 is a large number of students",
          "The hypothesis is proved true for all students across Singapore",
          "The data must be wrong because the two groups are not equal",
          "The hypothesis is rejected for 8A, because only 40% (fewer than half) speak at least three languages",
        ],
        answerIndex: 3,
        explanation:
          "'Most' means more than half (over 50%). Here 12 ÷ 30 × 100 = 40%, which is less than half, so the evidence rejects the hypothesis for Class 8A. Treating 12 as enough to support 'most' ignores the total class size of 30, and rejecting a hypothesis is a completely valid scientific conclusion — it does not mean the data is wrong.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["What percentage is 12 out of 30?", "Does 'most' mean more than 50%, or fewer than 50%?"],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "demography-m5-q11",
        question:
          "China's famine of **1959–61** caused severe deaths and a sharp drop in births. What shape feature did this event leave on China's population pyramid?",
        options: [
          "A clear notch affecting both males and females born around 1959–61",
          "A huge bulge of male migrant workers aged 20–49",
          "A permanently wide expansive base throughout the 2000s",
          "Straight vertical sides across every age band from 0 to 90",
        ],
        answerIndex: 0,
        explanation:
          "War and famine sharply cut births and increase deaths in affected cohorts, carving an inward notch into both sides of the pyramid that moves upwards as those survivors age. A bulge comes from a baby boom or immigration — the opposite of a famine notch.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Did the famine add people to the 1959–61 cohort, or reduce its size?", "Recall the word for a narrower-than-expected bar on a pyramid."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m5-q12",
        question:
          "A town has 2,000 people aged 0–14, 10,000 aged 15–64 and 3,000 aged 65+. A student calculates its dependency ratio and writes **33.3**. What mistake did the student make?",
        options: [
          "They forgot to include the 65+ age group in the dependants",
          "They forgot to multiply their fraction by 100",
          "They divided the 5,000 dependants by the total population (15,000) instead of by the working-age group (10,000)",
          "They divided the working-age population by the dependants",
        ],
        answerIndex: 2,
        explanation:
          "Dependants = 2,000 + 3,000 = 5,000, and the correct dependency ratio is 5,000 ÷ 10,000 × 100 = 50. Dividing 5,000 by the TOTAL population of 15,000 gives 33.3% — the dependants' share of everyone, which is the single most common exam error in dependency-ratio questions. Forgetting to multiply by 100 would have given 0.5 instead.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["Work out the correct answer first: (2,000 + 3,000) ÷ 10,000 × 100.", "Now test how the student could have produced 33.3 from 5,000 and 15,000."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m5-q13",
        question:
          "Besides planning schools, hospitals and housing, why does a national census matter when a central government distributes funding across different regions?",
        options: [
          "It shows how many people live in each region so money and resources can be shared out fairly",
          "It guarantees every region receives the exact same amount of money regardless of population size",
          "It removes the need for local hospitals and clinics in rural regions",
          "It counts only regions that have experienced population decline",
        ],
        answerIndex: 0,
        explanation:
          "Because a full census gives a complete picture even for small areas, governments can allocate public funds fairly in proportion to where people actually live and what age groups need support. Giving every region identical money regardless of population size would underfund heavily populated regions.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Think of a city of 3 million people versus a rural region of 300,000 — what counts as a fair share?", "Recall the four reasons governments run a census in the guide."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m5-q14",
        question:
          "Twenty Year 8 students recorded how many after-school clubs they attend each week.\n\n| Clubs attended | 0 | 1 | 2 | 3 |\n|---|---|---|---|---|\n| Students | 3 | 8 | 6 | 3 |\n\nWhat is the **mean** number of clubs attended per student?",
        options: ["1.50", "5.00", "1.45", "1.00"],
        answerIndex: 2,
        explanation:
          "Multiply each value by its frequency and sum: (0 × 3) + (1 × 8) + (2 × 6) + (3 × 3) = 0 + 8 + 12 + 9 = 29 club memberships across 20 students. Mean = 29 ÷ 20 = 1.45 clubs. Answering 1.00 gives the mode instead of the mean, 1.50 averages the column headings 0, 1, 2, 3 while ignoring frequencies, and 5.00 divides 20 students by 4 categories.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Find total club attendances by multiplying (clubs × students) for each column and adding them up.", "Divide that total (29) by 20 students — don't forget to include the 3 students with 0 clubs in the 20!"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m5-q15",
        question:
          "Simplified classroom diagrams often group ages into 10-year bands (0–9, 10–19…). What age-band width do most **real national population pyramids** use?",
        options: [
          "1-month bands across the first year only",
          "5-year bands (0–4, 5–9, 10–14 … 100+)",
          "25-year bands (0–24, 25–49, 50–74, 75+)",
          "Three broad bands matching only 0–14, 15–64 and 65+",
        ],
        answerIndex: 1,
        explanation:
          "Real national population pyramids usually divide cohorts into 5-year bands (0–4, 5–9, 10–14 … up to 100+), giving enough detail to spot specific baby booms, war notches and single-decade shifts. Using just three broad bands (0–14, 15–64, 65+) is how stacked dependency bars are drawn, not a standard national pyramid.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Think of how narrow each cohort bar usually is on a real SingStat or UN pyramid.", "It is half the width of a simplified 10-year band."],
      },
      {
        kind: "mcq",
        id: "demography-m5-q16",
        question:
          "A survey team interviews **5,000 people** outside one busy MRT station during morning rush hour and claims that such a huge sample must accurately represent all of Singapore. Why is this reasoning flawed?",
        options: [
          "Because 5,000 is far too small — a sample must include at least 150,000 people to be valid",
          "Because only administrative records can ever collect information about commuters",
          "Because rush-hour commuters never answer closed questions truthfully",
          "Because a larger sample only improves accuracy if it is fair — interviewing at one MRT station at rush hour leaves out many groups and stays biased",
        ],
        answerIndex: 3,
        explanation:
          "Size cannot fix a biased sampling location! Interviewing at one MRT station at rush hour heavily over-represents working-age MRT commuters and misses young children, elderly retirees at home, car drivers and residents in other parts of Singapore. Assuming 'a bigger sample is always better' is one of the most common misconceptions in demography.",
        difficulty: "challenge",
        guideRef: "what-is-demography",
        hints: ["Who is standing at an MRT station at 8 a.m. — and who is NOT there?", "Does asking more people at the same biased spot remove the bias?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m5-q17",
        question:
          "A secondary school has **1,000 students**: 300 in Year 7, 300 in Year 8, 200 in Year 9 and 200 in Year 10. A team designs a **stratified sample of 100 students**. How many Year 9 students should they select?",
        options: ["25 students", "20 students", "50 students", "10 students"],
        answerIndex: 1,
        explanation:
          "Year 9 makes up 200 ÷ 1,000 = 20% of the school. In a stratified sample of 100 students, Year 9 must also make up 20% of the sample: 20% of 100 = 20 students. Answering 25 splits 100 equally across the four year groups (100 ÷ 4), which over-represents smaller year groups and fails to match the true proportions.",
        difficulty: "challenge",
        guideRef: "class-census",
        hints: ["Work out what fraction or percentage of the 1,000-student school is in Year 9.", "Take that exact same percentage of the 100-student sample."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m5-q18",
        question:
          "Singapore's **total** population pyramid has a noticeably wider bulge between ages **25 and 45** than its **resident** (citizens and permanent residents) pyramid. What explains this difference?",
        options: [
          "The total population includes large numbers of working-age foreign workers who are not citizens or permanent residents",
          "Singapore's resident birth rate jumped sharply above 5 children per woman 30 years ago",
          "Resident citizens aged 25–45 are left out of the resident population pyramid",
          "Foreign workers in Singapore are almost all under the age of 15 or over 65",
        ],
        answerIndex: 0,
        explanation:
          "Singapore's resident population counts citizens and permanent residents (~4.04 million in Census 2020), while its total population also includes non-residents — largely working-age foreign workers aged roughly 25–45. Planners need both pyramids: the resident pyramid shows long-term ageing among citizens, while the total pyramid shows everyone currently using MRT lines, clinics and housing.",
        difficulty: "challenge",
        guideRef: "population-pyramids",
        hints: ["Who is counted in Singapore's TOTAL population that is NOT counted in the RESIDENT population?", "Which age group mainly moves to another country for employment?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m5-q19",
        question:
          "Country X and Country Y both have a dependency ratio of **70** today. Country X's dependants are mostly under 15 (and its birth rate is now falling); Country Y's dependants are mostly aged 65+ (with a very low birth rate). Over the next 20 years, what is most likely to happen?",
        options: [
          "Both countries' dependency ratios will stay locked at exactly 70",
          "Country X's ratio will rise sharply while Country Y's ratio drops towards 40",
          "Both countries will see their 0–14 age groups double in size",
          "Country X's ratio is likely to fall as today's children enter working age, while Country Y's ratio rises as middle-aged workers retire into the 65+ group",
        ],
        answerIndex: 3,
        explanation:
          "Age structures move upwards over time! In Country X, today's large child cohorts will move into the 15–64 working-age group while fewer babies are born behind them, lowering the ratio. In Country Y, large middle-aged cohorts will pass age 65 and live longer while very few young people replace them at work, pushing the ratio higher. Thinking both ratios behave identically ignores WHO the dependants are.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Add 20 years to each country's biggest age cohorts.", "In Country X, where do today's children move? In Country Y, where do today's 45–64-year-olds move?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m5-q20",
        question:
          "A growing town has **4,000 dependants** (aged 0–14 and 65+) and **5,000 working-age residents** (aged 15–64), giving a dependency ratio of 80. If **1,400 working-age migrants** move in while the number of dependants stays unchanged, what is the town's **new** dependency ratio?",
        options: ["80.0", "108.0", "62.5", "38.5"],
        answerIndex: 2,
        explanation:
          "Adding 1,400 working-age migrants raises the 15–64 group from 5,000 to 6,400 while dependants remain 4,000. New dependency ratio = 4,000 ÷ 6,400 × 100 = 62.5. Answering 38.5 divides 4,000 by the new TOTAL population (10,400) instead of the working-age population, and 108.0 mistakenly adds the 1,400 migrants to the dependants instead of the working-age group.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Which group changes when working-age migrants arrive: dependants or 15–64?", "Calculate 4,000 ÷ (5,000 + 1,400) × 100."],
        strategy: "Cause → process → effect",
      },
    ],
  },
  // ======================================================================
  {
    id: "demography-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "demography-m6-q01",
        question: "In the **COUNT** mnemonic for remembering what defines a census (Compulsory, Official, Universal, Nationwide, Timed), what does **Universal** mean?",
        options: [
          "It aims to include every person living in the country, not just a sample",
          "It is carried out simultaneously on every continent in the world",
          "It asks every citizen the exact same open-ended essay question",
          "It is updated automatically every single day of the year",
        ],
        answerIndex: 0,
        explanation:
          "In a national census, 'Universal' means every person in the country is meant to be counted — unlike a sample survey that asks only a chosen subgroup. Thinking 'Universal' means the entire world is a common misunderstanding; each national census is nationwide, covering its own country.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["Think of the contrast between a census (everyone in the country) and a sample survey (only a chosen group)."],
      },
      {
        kind: "mcq",
        id: "demography-m6-q02",
        question: "When drawing a **bar chart** to compare discrete categories from a class census (such as MRT, Bus, Car and Walk), how should the bars be spaced?",
        options: [
          "Touching each other with no gaps at all",
          "Stacked one on top of another inside a single vertical column",
          "Separated by equal gaps between the bars",
          "Joined at their tops by a continuous straight line",
        ],
        answerIndex: 2,
        explanation:
          "A bar chart displays separate (discrete) categories, so there must be equal gaps between bars. Drawing bars touching with no gaps is a histogram, which is used for continuous numerical measurements such as height rather than discrete categories.",
        difficulty: "warmup",
        guideRef: "class-census",
        hints: ["Recall the visual difference between a bar chart (categories) and a histogram (continuous data)."],
      },
      {
        kind: "mcq",
        id: "demography-m6-q03",
        question: "Which country is given in the guide as an example of a **Gulf state** whose population pyramid has a huge bulge of male migrant workers aged about 20–49?",
        options: ["Niger", "Qatar", "Japan", "Nigeria"],
        answerIndex: 1,
        explanation:
          "Qatar (a Gulf state) attracts very large numbers of young male migrant workers, producing a dramatic male-only bulge aged roughly 20–49 on its population pyramid. Niger has a youthful expansive pyramid, Japan has a constrictive ageing pyramid, and Nigeria is highlighted for not having held a full census since 2006.",
        difficulty: "warmup",
        guideRef: "population-pyramids",
        hints: ["Which of the four countries is a Middle Eastern Gulf state?"],
      },
      {
        kind: "mcq",
        id: "demography-m6-q04",
        question: "What is the key difference between the **young dependency ratio** and the **old-age dependency ratio**?",
        options: [
          "The young ratio divides by the total population, whereas the old-age ratio divides by people aged 15–64",
          "The young ratio is expressed as a percentage of children, whereas the old-age ratio is expressed in millions",
          "The young ratio counts people aged 0–19, whereas the old-age ratio counts people aged 60+",
          "The young ratio compares people aged 0–14 to working age (15–64), whereas the old-age ratio compares people aged 65+ to working age (15–64)",
        ],
        answerIndex: 3,
        explanation:
          "Both split ratios divide by the exact same working-age group (15–64) and multiply by 100 — they differ only in which dependent group goes on top: 0–14 for the young dependency ratio and 65+ for the old-age dependency ratio. Assuming different denominators or different age cut-offs (0–19 or 60+) is a common slip.",
        difficulty: "warmup",
        guideRef: "dependency-ratio",
        hints: ["Check the two split formulas in the guide — what stays the same on the bottom, and what changes on top?"],
      },
      {
        kind: "mcq",
        id: "demography-m6-q05",
        question: "Why is a national census still valuable to planners in 2026 even though it was last held in 2020?",
        options: [
          "Because populations never change between census years",
          "Because it provides a complete baseline that yearly births, deaths and migration records can update between censuses",
          "Because sample surveys cannot be carried out unless a census happened the same month",
          "Because administrative records are deleted after every census",
        ],
        answerIndex: 1,
        explanation:
          "One of the four key uses of a census is providing an accurate baseline: demographers start from the full count and add yearly births, subtract deaths and adjust for net migration to estimate population in the years between censuses. Claiming populations never change between censuses is false — that drift is precisely why baselines eventually go out of date.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Think of the word 'baseline' — a reliable starting point.", "How do demographers estimate population in 2023 or 2026 without running a brand-new full census?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m6-q06",
        question: "In a class census, why might a student include **one** short **open question** sparingly alongside mostly closed tick-box questions?",
        options: [
          "Because open questions are much faster to tally in five-bar gates than tick boxes",
          "Because open questions automatically eliminate sample bias",
          "Because open questions are required by Singapore's Personal Data Protection Act",
          "Because open questions capture richer explanations in respondents' own words, even though they are harder to count",
        ],
        answerIndex: 3,
        explanation:
          "Closed tick-box questions are ideal for tallies, tables and graphs, but a single open question used sparingly can capture richer reasons or opinions that fixed boxes miss. A common misconception is thinking open questions are quick to tally — in fact, varied written answers are much harder to group and count.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Compare what tick-box questions give you (easy counts) with what a blank text box gives you (reasons in people's own words).", "Why does the guide say to use open questions *sparingly*?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m6-q07",
        question: "Look at Pyramid D. Which classic pyramid shape does Country D best represent, and what does it indicate?",
        diagram: PYRAMID_D_SVG,
        options: [
          "Stationary (column-like): low birth and death rates with a fairly stable population size",
          "Expansive (youthful): very high birth rate and short life expectancy",
          "Constrictive (rapidly shrinking): almost zero children and a sharp baby-boom bulge",
          "Migrant-imbalanced: huge excess of young male workers aged 20–49",
        ],
        answerIndex: 0,
        explanation:
          "Pyramid D's bars stay almost identical in width from 0–9 (5.5% each sex) right through 20–59 (6% each sex) and 60–69 (5.5% each sex), forming a column-like stationary shape typical of low birth rates, low death rates and little population change. Calling it expansive misses the fact that the base is no wider than the middle.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Trace the outer edges of Pyramid D from 0–9 up to 60–69 — do they slope steeply inwards or rise almost straight up?", "Match that column-like outline to the three classic shapes."],
        strategy: "Describe then explain",
      },
      {
        kind: "mcq",
        id: "demography-m6-q08",
        question:
          "A region has **3.6 million dependants** (aged 0–14 and 65+) and a dependency ratio of **75**. How large is its **working-age** population (aged 15–64)?",
        options: ["2.7 million", "6.0 million", "4.8 million", "8.4 million"],
        answerIndex: 2,
        explanation:
          "Since dependency ratio = dependants ÷ working age × 100, rearranging gives working age = dependants ÷ (ratio ÷ 100) = 3.6 million ÷ 0.75 = 4.8 million (check: 3.6 ÷ 4.8 × 100 = 75). Answering 2.7 million multiplies 3.6 × 0.75 instead of dividing (rearranging the formula backwards), while 8.4 million adds dependants and working-age people together to give the TOTAL population.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["A ratio of 75 means there are fewer dependants than working-age people, so working age must be larger than 3.6 million.", "Divide 3.6 million by 0.75 (or calculate 3.6 ÷ 75 × 100)."],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "demography-m6-q09",
        question: "Even when a census successfully reaches every household in a country, why can some of its recorded figures still be inaccurate?",
        options: [
          "Because censuses are prohibited from asking about age or sex",
          "Because frequency tables cannot be made for populations larger than 1 million",
          "Because register-based censuses never include permanent residents",
          "Because some people misunderstand questions, forget details, or choose not to answer truthfully",
        ],
        answerIndex: 3,
        explanation:
          "Wrong answers are a recognised limitation of census data: respondents may misread a question, misremember an exact date, or intentionally withhold truthful answers if they distrust officials or worry about privacy. Censuses definitely ask about age and sex, and Singapore's register-based census includes both citizens and permanent residents.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["Think about human error when real people fill out a questionnaire.", "Does reaching every front door guarantee every answer written inside is accurate?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "demography-m6-q10",
        question:
          "A student's class census asks: 'Which pet does your family own? Tick one: Dog / Cat / Fish.' Half the class owns no pet and two students own hamsters. What problem will this missing-category design cause?",
        options: [
          "The survey will become a national census instead of a class census",
          "Students without a matching box are left out or tick wrong choices, so totals will not match the class size and percentages will be wrong",
          "Every category will automatically overlap and double-count dog owners",
          "The class will have to use a histogram instead of a bar chart",
        ],
        answerIndex: 1,
        explanation:
          "Closed tick-box options must cover everyone — for example by adding 'None' and 'Other'. Without them, students are forced to skip the question or tick an inaccurate box, so the frequency total no longer equals the class size and every calculated percentage is distorted. Calling this 'overlap' mixes up missing categories with overlapping categories.",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Which box should a student with no pet or a hamster tick?", "What happens to the total count when half the class cannot tick any box?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m6-q11",
        question:
          "On Pyramid D, how does the combined share of young people aged **0–19** compare with the combined share of older adults aged **60+**?",
        diagram: PYRAMID_D_SVG,
        options: [
          "Young people aged 0–19 (30%) outnumber older adults aged 60+ (22%)",
          "Both age groups are equal at 11% each",
          "Older adults aged 60+ (30%) make up a larger share than young people aged 0–19 (22%)",
          "Older adults aged 60+ (16%) make up half the share of young people aged 0–19 (32%)",
        ],
        answerIndex: 2,
        explanation:
          "Add both sexes for each group: aged 0–19 = (5.5 + 5.5) + (5.5 + 5.5) = 11% + 11% = 22%. Aged 60+ = (5.5 + 5.5) + (5 + 5.5) + (3.5 + 5) = 11% + 10.5% + 8.5% = 30%. So older adults aged 60+ exceed young people aged 0–19 by 8 percentage points. Answering 'equal at 11%' compares only single age bands (0–9 = 5.5 + 5.5 and 60–69 = 5.5 + 5.5) instead of adding up all the bands in each group.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Add both males and females for 0–9 and 10–19 to get the 0–19 total.", "Now add both sexes across 60–69, 70–79 and 80+ to compare with 0–19."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "demography-m6-q12",
        question:
          "In some poorer countries many 12-year-olds work on family farms, while in wealthier countries many 70-year-olds continue working. How does this affect the standard dependency ratio?",
        options: [
          "It can overestimate the true burden of dependants, because the formula treats everyone under 15 and over 65 as non-earners",
          "It makes the dependency ratio drop to zero in every country",
          "It means children aged 12 are officially moved into the 15–64 column of the formula",
          "It proves that people aged 15–64 never have jobs",
        ],
        answerIndex: 0,
        explanation:
          "The standard dependency ratio uses fixed age bands (0–14 and 65+) as a rough stand-in for dependency. When children under 15 or adults over 65 actually earn or contribute labour, counting all of them as dependants overstates the true burden on working-age earners. The formula's age bands never shift automatically — that rigidity is why it is only a rough measure.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: ["Remember that the formula puts ALL 0–14s and ALL 65+s on top as dependants.", "If some of those people actually earn money, does the formula make the burden look bigger or smaller than reality?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m6-q13",
        question:
          "A classmate says: 'A census just counts how many people live in a country.' Why is this description incomplete?",
        options: [
          "Because a census only counts tourists visiting hotels on census night",
          "Because a census never counts the total number of people at all",
          "Because a census also records characteristics such as age, sex, household size, language, education, job and housing type — which make it useful for planning",
          "Because a census only records births and deaths from the previous century",
        ],
        answerIndex: 2,
        explanation:
          "Knowing only the total headcount cannot tell planners whether to build primary schools or eldercare homes, or where to locate HDB flats and clinics. Recording characteristics like age, sex, household size, language, education, job and housing type is what turns a census into a powerful planning toolkit. Thinking it merely counts heads is a classic misconception.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: ["If a government knew only that 4.04 million residents lived in Singapore, could it decide between building nurseries or care homes?", "List what extra characteristics a census records besides headcount."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "demography-m6-q14",
        question:
          "In a class census of **32 students**, 12 walk to school, 10 take the bus, 6 take the MRT and 4 come by car. What percentage of the class walks to school?",
        options: ["37.5%", "12.0%", "62.5%", "32.0%"],
        answerIndex: 0,
        explanation:
          "Percentage = frequency ÷ total × 100 = 12 ÷ 32 × 100 = 37.5%. Answering 12.0% confuses the raw frequency (12 students) with a percentage, while 62.5% is the percentage of students who do NOT walk (20 ÷ 32 × 100).",
        difficulty: "core",
        guideRef: "class-census",
        hints: ["Use percentage = frequency ÷ total × 100.", "Calculate 12 ÷ 32 × 100."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m6-q15",
        question:
          "After the Second World War, both Japan and Singapore experienced a surge in births. What lasting feature did this create on their population pyramids?",
        options: [
          "A deep notch that vanished completely after ten years",
          "An imbalance where only boys were born for two decades",
          "A permanent expansive triangle with a wide base in the 2020s",
          "A wide baby-boom bulge that has moved steadily upwards into the older age groups over the decades",
        ],
        answerIndex: 3,
        explanation:
          "A post-war baby boom creates a wider cohort (a bulge) at the base when the babies are born, and as each decade passes that same bulge climbs steadily upwards through working age and into retirement, adding to today's ageing pressure in both Japan and Singapore. A notch is caused by a dip in births or extra deaths, not a baby boom.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: ["Does a surge in births make a cohort bar wider (bulge) or narrower (notch)?", "Where on the pyramid is a cohort born in the late 1940s–1960s located today?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m6-q16",
        question:
          "In one year, Country Z recorded **50,000 births** and **62,000 deaths**, yet its total population **increased by 18,000**. What was Country Z's **net migration** that year?",
        options: ["+6,000", "+30,000", "−12,000", "+18,000"],
        answerIndex: 1,
        explanation:
          "Natural change = births − deaths = 50,000 − 62,000 = −12,000 (natural decrease). Since Total population change = natural change + net migration, +18,000 = −12,000 + net migration, so net migration = 18,000 + 12,000 = +30,000. Answering +6,000 wrongly subtracts 12,000 from 18,000 instead of realising migration had to cover the 12,000 loss AND add 18,000 more, while −12,000 gives natural change instead of net migration.",
        difficulty: "challenge",
        guideRef: "what-is-demography",
        hints: ["First find natural change: 50,000 − 62,000 = −12,000.", "How much positive net migration is needed to cancel −12,000 AND still leave a net gain of +18,000?"],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "demography-m6-q17",
        question:
          "In a Year 8 travel survey of **40 students**, 15 take the MRT, 9 take the bus, 10 come by car and 6 walk. If the results are drawn as a pie chart, what is the combined angle for **public transport (MRT and bus)**?",
        options: ["60°", "135°", "144°", "216°"],
        answerIndex: 3,
        explanation:
          "Public transport (MRT + bus) = 15 + 9 = 24 students out of 40. Angle = 24 ÷ 40 × 360° = 216° (each student is 360° ÷ 40 = 9°, and 24 × 9° = 216°). Answering 60° confuses the percentage (24 ÷ 40 × 100 = 60%) with degrees, 135° counts MRT only (15 × 9°), and 144° is the angle for car + walk (non-public transport).",
        difficulty: "challenge",
        guideRef: "class-census",
        hints: ["Add MRT and bus students together first (15 + 9).", "Use angle = frequency ÷ total × 360°."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "demography-m6-q18",
        question:
          "A country's **2020** population pyramid shows a wide **baby-boom bulge** at ages **50–59**. Assuming little migration, where will that same bulge appear on the **2040** pyramid, and what main service pressure will it create?",
        options: [
          "At ages 30–39, creating extra demand for primary schools",
          "At ages 70–79, creating greater pressure on healthcare, pensions and eldercare",
          "At ages 50–59, because bulges stay in the same row permanently",
          "At ages 0–9, because the baby boom repeats automatically every 20 years",
        ],
        answerIndex: 1,
        explanation:
          "Over 20 years (2020 to 2040), every survivor in the 50–59 cohort grows 20 years older, moving that bulge up to ages 70–79 — well past retirement age — increasing pressure on healthcare, pensions and eldercare. Choosing ages 30–39 subtracts 20 years instead of adding, and assuming a bulge stays fixed at 50–59 forgets that cohorts move upwards with time.",
        difficulty: "challenge",
        guideRef: "population-pyramids",
        hints: ["Add 20 years to the 50–59 age band to track where those same people are in 2040.", "Which public services are most needed by people in their 70s?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "demography-m6-q19",
        question:
          "Country S has roughly **4 working-age citizens** (aged 20–64) for every **1 elderly citizen** (aged 65+). Roughly how many elderly citizens aged 65+ does Country S have for every **100** citizens aged 20–64?",
        options: ["About 25", "About 4", "About 400", "About 20"],
        answerIndex: 0,
        explanation:
          "If there is 1 elderly citizen per 4 working-age citizens, then per 100 working-age citizens there are (1 ÷ 4) × 100 = 25 elderly citizens. Answering 'About 4' repeats the support ratio without inverting it; 'About 400' multiplies 4 × 100 upside down; and 'About 20' divides 100 by the total of 5 (4 + 1) instead of by the 4 working-age citizens.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Scale the ratio '1 elderly : 4 working-age' up until the working-age side reaches 100.", "Divide 100 by 4 (or compute 1 ÷ 4 × 100)."],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "demography-m6-q20",
        question:
          "Using Niger's rounded 2023 percentages (0–14 = 49%, 15–64 = 48%, 65+ = 3%), a student calculates `(49 + 3) ÷ 48` and writes down **1.08** as the dependency ratio. What error did the student make, and what is the correct figure?",
        options: [
          "They divided by the wrong age group; the correct ratio is 52",
          "They added the elderly twice; the correct ratio is 102",
          "They forgot to multiply by 100; the correct ratio is about 108 dependants per 100 working-age people",
          "They should have divided 1.08 by 100 to get 0.0108",
        ],
        answerIndex: 2,
        explanation:
          "The formula is (0–14 + 65+) ÷ (15–64) × 100. Stopping at 52 ÷ 48 = 1.08 gives dependants per ONE working-age person, forgetting the '× 100' step that expresses the standard ratio per 100 working-age people (about 108). Forgetting to multiply by 100 is listed in the guide as one of the top exam mistakes.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: ["Look at the final step of the dependency ratio formula: (0–14 + 65+) ÷ (15–64) × …", "How is 1.08 dependants per 1 worker written per 100 workers?"],
        strategy: "Spot the misconception",
      },
    ],
  },
];
