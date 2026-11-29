// Studying Demography — Written Papers 3 and 4 (exam-style written questions).
import type { Paper } from "../../types.ts";

const PYRAMID_D_SVG = `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid D with nearly vertical column-like sides from 0–9 (5.5% each sex) through 20–59 (6% each sex per band), narrowing gently at 70–79 and 80+ (3.5% males, 5% females)"><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="230" y="15" font-size="13" font-weight="bold" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Pyramid D — Country D (illustrative data)</text><text x="115" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Males</text><text x="345" y="33" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Females</text><text x="230" y="33" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Age</text><line x1="182.5" y1="40" x2="182.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="277.5" y1="40" x2="277.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="160" y1="40" x2="160" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="300" y1="40" x2="300" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="137.5" y1="40" x2="137.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="322.5" y1="40" x2="322.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="115" y1="40" x2="115" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="345" y1="40" x2="345" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="92.5" y1="40" x2="92.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="367.5" y1="40" x2="367.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="70" y1="40" x2="70" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="390" y1="40" x2="390" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="47.5" y1="40" x2="47.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="412.5" y1="40" x2="412.5" y2="256" stroke="#e2e8f0" stroke-width="1"/><line x1="25" y1="40" x2="25" y2="256" stroke="#94a3b8" stroke-width="1"/><line x1="435" y1="40" x2="435" y2="256" stroke="#94a3b8" stroke-width="1"/><rect x="126.25" y="42" width="78.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="42" width="112.5" height="20" fill="#fecaca" stroke="#334155"/><text x="123.25" y="56" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">3.5</text><text x="370.5" y="56" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5</text><text x="230" y="56" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">80+</text><rect x="92.5" y="66" width="112.5" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="66" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="89.5" y="80" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5</text><text x="381.75" y="80" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="80" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">70–79</text><rect x="81.25" y="90" width="123.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="90" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="78.25" y="104" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5.5</text><text x="381.75" y="104" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="104" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">60–69</text><rect x="70" y="114" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="114" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="128" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="128" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="128" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">50–59</text><rect x="70" y="138" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="138" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="152" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="152" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="152" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">40–49</text><rect x="70" y="162" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="162" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="176" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="176" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="176" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">30–39</text><rect x="70" y="186" width="135" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="186" width="135" height="20" fill="#fecaca" stroke="#334155"/><text x="67" y="200" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">6</text><text x="393" y="200" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">6</text><text x="230" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">20–29</text><rect x="81.25" y="210" width="123.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="210" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="78.25" y="224" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5.5</text><text x="381.75" y="224" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="224" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">10–19</text><rect x="81.25" y="234" width="123.75" height="20" fill="#bae6fd" stroke="#334155"/><rect x="255" y="234" width="123.75" height="20" fill="#fecaca" stroke="#334155"/><text x="78.25" y="248" font-size="10" text-anchor="end" font-family="sans-serif" fill="#1f2937">5.5</text><text x="381.75" y="248" font-size="10" text-anchor="start" font-family="sans-serif" fill="#1f2937">5.5</text><text x="230" y="248" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0–9</text><line x1="205" y1="40" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="40" x2="255" y2="256" stroke="#1f2937"/><line x1="25" y1="256" x2="205" y2="256" stroke="#1f2937"/><line x1="255" y1="256" x2="435" y2="256" stroke="#1f2937"/><text x="205" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="255" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">0</text><text x="160" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="300" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">2</text><text x="115" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="345" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">4</text><text x="70" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="390" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">6</text><text x="25" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="435" y="270" font-size="10" text-anchor="middle" font-family="sans-serif" fill="#1f2937">8</text><text x="115" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text><text x="345" y="288" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#1f2937">% of total population</text></svg>`;

const P3_LANG_TABLE = `| Languages spoken | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Students | 4 | 15 | 8 | 3 |`;

const P4_PYRAMID_TABLE = `| Age | Niger-type M (%) | Niger-type F (%) | Japan-type M (%) | Japan-type F (%) |
|---|---|---|---|---|
| 80+ | 0.5 | 0.5 | 3.5 | 6.5 |
| 70–79 | 0.5 | 0.5 | 6 | 7 |
| 60–69 | 1 | 1.5 | 6 | 6 |
| 50–59 | 2 | 2 | 7 | 7 |
| 40–49 | 3.5 | 3.5 | 7 | 7 |
| 30–39 | 5 | 5 | 5.5 | 5.5 |
| 20–29 | 8 | 8 | 5 | 5 |
| 10–19 | 12 | 12 | 4.5 | 4.5 |
| 0–9 | 17.5 | 17 | 3.5 | 3.5 |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "demography-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "demography-p3-q01",
        question:
          "Define **natural change** and **net migration**, and explain how they combine to give overall population change. [2 marks]",
        marks: 2,
        modelAnswer:
          "Natural change is the difference between births and deaths (births minus deaths), while net migration is the difference between people moving in and moving out (immigrants minus emigrants). Adding natural change and net migration together gives the overall change in population size.",
        markScheme: [
          { point: "Defines natural change as births minus deaths", keywords: ["births", "deaths", "minus", "difference"] },
          { point: "Defines net migration as immigrants minus emigrants and states they are added together", keywords: ["immigrants", "emigrants", "adding", "added", "sum"] },
        ],
        commonError: "Forgetting to subtract emigrants from immigrants, or leaving migration out of population change altogether.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["Write out the formula: (births − deaths) + (immigrants − emigrants)."],
        strategy: "Use the command word",
      },
      {
        kind: "written",
        id: "demography-p3-q02",
        question:
          "Explain the difference between **random**, **systematic** and **stratified** sampling, giving one short example of how a town survey could use one of them. [3 marks]",
        marks: 3,
        modelAnswer:
          "In a random sample, every resident has an equal chance of selection, whereas in a systematic sample, researchers follow a fixed interval such as picking every 10th household on a street list. By contrast, a stratified sample divides the population into subgroups (such as age bands or neighbourhoods) and chooses people in proportion to each subgroup's size — for example, picking 20% of the sample from a district that holds 20% of the town's residents.",
        markScheme: [
          { point: "Random: equal chance for everyone to be chosen", keywords: ["equal chance", "by chance", "every resident", "everyone"] },
          { point: "Systematic: picking at regular intervals (e.g. every nth or 10th household)", keywords: ["interval", "every 10th", "nth", "regular", "list"] },
          { point: "Stratified: choosing in proportion to subgroups (e.g. ages/regions), plus a valid town example", keywords: ["proportion", "subgroups", "groups", "regions", "age", "district"] },
        ],
        commonError: "Confusing systematic sampling (picking every nth item) with random sampling (pure chance).",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: [
          "Focus on HOW respondents are picked in each method.",
          "Think of 'every 10th household' for systematic and 'in proportion to groups' for stratified.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "demography-p3-q03",
        question:
          "Compare **administrative records** and a **sample survey** as methods of gathering population data, giving one strength and one weakness of each. [4 marks]",
        marks: 4,
        modelAnswer:
          "Administrative records draw on existing registrations such as births, deaths, identity cards and addresses without questioning anyone, so they are cheap and kept continuously up to date; however, their weakness is that they only contain details already written on official forms, missing topics like home language or travel habits. A sample survey asks a chosen subgroup directly, so it is quicker and cheaper than a full census and can be repeated often to capture detailed social information; however, its weakness is that the chosen group might not accurately represent the entire population.",
        markScheme: [
          { point: "Administrative records strength: cheap / continuously up to date / nobody needs to be asked", keywords: ["cheap", "up to date", "continuously", "existing", "registrations"] },
          { point: "Administrative records weakness: only holds what official forms recorded (misses details like language/travel)", keywords: ["forms", "only contain", "only holds", "missing", "language", "travel"] },
          { point: "Sample survey strength: quicker / cheaper than a full census / repeatable often / asks specific questions", keywords: ["quicker", "cheaper", "repeated", "often", "detailed"] },
          { point: "Sample survey weakness: chosen group might not represent everyone / risk of sampling bias", keywords: ["represent", "bias", "unrepresentative", "entire population"] },
        ],
        commonError: "Writing only about censuses instead of comparing administrative records directly with sample surveys.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: [
          "Recall the three-method comparison table in the guide.",
          "Make sure you give BOTH a strength AND a weakness for each of the two methods.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "demography-p3-q04",
        question:
          "Class 8E collected two sets of results: (a) each student's main transport method to school, and (b) each student's height in centimetres grouped into 10 cm bands. Name the most suitable chart for each and explain why the bars look different. [3 marks]",
        marks: 3,
        modelAnswer:
          "For (a) transport method, the best graph is a bar chart (or pie chart for proportions), because transport modes are separate discrete categories so the bars are drawn with equal gaps between them. For (b) height in centimetres, the best graph is a histogram, because height is continuous numerical data so the bars touch each other with no gaps.",
        markScheme: [
          { point: "Transport method: bar chart (with gaps) because categories are separate / discrete", keywords: ["bar chart", "categories", "discrete", "gaps"] },
          { point: "Height: histogram because height is continuous numerical data", keywords: ["histogram", "continuous", "measurement", "numerical"] },
          { point: "Clear visual contrast: bar chart has gaps between bars whereas histogram bars touch with no gaps", keywords: ["no gaps", "touch", "equal gaps", "without gaps"] },
        ],
        commonError: "Saying both datasets use the same type of bar chart, or forgetting why gaps are kept for categories and removed for continuous data.",
        difficulty: "core",
        guideRef: "class-census",
        hints: [
          "Decide which dataset is discrete categories and which is continuous measurements.",
          "Link discrete vs continuous directly to whether bars have gaps or touch.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "demography-p3-q05",
        question:
          "Class 8B (30 students) recorded how many languages each student speaks:\n\n" +
          P3_LANG_TABLE +
          "\n\nCalculate the **mode**, **median** and **mean** (to 1 decimal place), then write one **TEA** (Trend, Evidence, Anomaly) sentence describing the results. [4 marks]",
        marks: 4,
        modelAnswer:
          "The mode is 2 languages (the highest frequency, with 15 students). Putting the 30 values in order, the 15th and 16th values both fall in the 2-language column (values 5 to 19), so the median is 2 languages. Total languages = (1 × 4) + (2 × 15) + (3 × 8) + (4 × 3) = 4 + 30 + 24 + 12 = 70, giving a mean of 70 ÷ 30 = 2.3 languages (1 d.p.). Using TEA: most students in 8B are bilingual or multilingual, with 26 of 30 (86.7%) speaking at least two languages and half (15) speaking two, though a small anomaly of 3 students (10%) speak four languages.",
        markScheme: [
          { point: "Mode correctly identified as 2 languages (not the frequency 15)", keywords: ["mode is 2", "mode = 2", "2 languages"] },
          { point: "Median correctly identified as 2 languages (between 15th and 16th values)", keywords: ["median is 2", "median = 2", "15th", "16th"] },
          { point: "Mean correctly calculated as 2.3 (from 70 ÷ 30)", keywords: ["2.3", "70"] },
          { point: "Valid TEA summary quoting a trend, specific figure(s) and an anomaly (e.g. 3 students / 10% speaking 4 languages, or 4 speaking only 1)", keywords: ["86.7", "50%", "half", "26", "anomaly", "10%", "bilingual"] },
        ],
        commonError: "Giving the highest frequency (15) as the mode, or averaging the column labels (1+2+3+4)/4 = 2.5 instead of multiplying value × frequency.",
        difficulty: "core",
        guideRef: "class-census",
        hints: [
          "Mode = value with the largest student count; median = midpoint between the 15th and 16th ordered values.",
          "For the mean, multiply each number of languages by its student frequency first, then divide by 30.",
          "For TEA, mention the overall pattern, quote exact counts or percentages, and point out an unusual extreme.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "written",
        id: "demography-p3-q06",
        question:
          "Using Pyramid D, describe the shape of Country D's population pyramid with supporting figures, and state what this shape indicates about its birth rate and death rate. [3 marks]",
        diagram: PYRAMID_D_SVG,
        marks: 3,
        modelAnswer:
          "Pyramid D has an almost vertical, column-like (stationary) outline, with 11% of people aged 0–9 (5.5% each sex) and 12% in every band from 20–29 up to 50–59 (6% each sex). The bars stay wide right into older ages (11% aged 60–69 and 8.5% aged 80+, with 5% females vs 3.5% males). This stationary shape indicates low birth rates and low death rates, producing long life expectancy and little overall change in population size.",
        markScheme: [
          { point: "Describes column-like / vertical / stationary shape accurately", keywords: ["stationary", "column", "vertical", "similar widths", "straight"] },
          { point: "Quotes accurate supporting figures from Pyramid D (e.g. 11% / 5.5% at 0–9, 12% / 6% across 20–59, 8.5% at 80+)", keywords: ["11%", "5.5", "12%", "6%", "8.5", "3.5"] },
          { point: "Links shape to low birth rate, low death rate and stable population / long life expectancy", keywords: ["low birth", "low death", "stable", "little overall change", "life expectancy"] },
        ],
        commonError: "Quoting only one side of a bar (e.g. saying 5.5% of the total population are aged 0–9 instead of 11%) or describing without giving figures.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: [
          "Add male and female percentages when quoting a whole age group.",
          "Match the nearly straight sides to one of the three classic pyramid shapes, then state what it implies for births and deaths.",
        ],
        strategy: "Describe then explain",
      },
      {
        kind: "written",
        id: "demography-p3-q07",
        question:
          "Explain why a **youthful** population pyramid tapers sharply to a pointed top, whereas an **ageing** pyramid stays wide into old age — including why the oldest bar is usually longer on the female side. [4 marks]",
        marks: 4,
        modelAnswer:
          "As a cohort gets older, it can only stay the same size or shrink (without migration), because people die at every age while nobody is born at age 40. In a youthful country, high birth rates create a very broad base while a higher death rate means many people die before reaching old age, so each bar above is much narrower than the one below, forming a pointed triangle. In an ageing country, low birth rates produce a narrow base while low death rates and good healthcare let almost everyone survive to old age, so bars barely shrink upwards and the top stays broad. At 80+, women outnumber men because females have a longer average life expectancy than males.",
        markScheme: [
          { point: "Cohorts only shrink or stay similar as they age because deaths remove people (nobody is born older)", keywords: ["shrink", "die", "cohort", "born at age"] },
          { point: "Youthful pyramid: high births widen the base and higher deaths narrow each higher bar rapidly", keywords: ["high birth", "broad base", "wide base", "higher death", "pointed", "triangle"] },
          { point: "Ageing pyramid: low births keep base narrow while low deaths / high survival keep upper bars wide", keywords: ["low birth", "low death", "survive", "healthcare", "barely shrink", "broad"] },
          { point: "Female 80+ bar is longer because women have a higher average life expectancy than men", keywords: ["women", "females", "longer", "life expectancy", "outnumber"] },
        ],
        commonError: "Saying there are more older women because 'more baby girls are born' — in reality slightly more boys are born, and the female lead at 80+ comes from women living longer.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: [
          "Think about why a cohort bar cannot grow bigger on its own as people age.",
          "Contrast birth rates and survival rates between youthful and ageing countries, then explain the male–female gap at 80+.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "demography-p3-q08",
        question:
          "Japan's rounded 2023 age structure is **11%** aged 0–14, **60%** aged 15–64 and **29%** aged 65+. Calculate both Japan's **young** dependency ratio and **old-age** dependency ratio (to 1 decimal place), and explain why splitting the total ratio is helpful for planners. [3 marks]",
        marks: 3,
        modelAnswer:
          "Japan's young dependency ratio is 11 ÷ 60 × 100 = 18.3, while its old-age dependency ratio is 29 ÷ 60 × 100 = 48.3 (together making a total ratio of about 66.7). Splitting the ratio matters because the combined figure hides who the dependants actually are: showing that nearly three-quarters of Japan's dependants are elderly tells planners to prioritise funding for pensions, hospitals and care homes rather than building extra primary schools.",
        markScheme: [
          { point: "Young dependency ratio accurately calculated as 18.3", keywords: ["18.3"] },
          { point: "Old-age dependency ratio accurately calculated as 48.3", keywords: ["48.3"] },
          { point: "Explains planning value: reveals whether spending must target elderly care/pensions/hospitals vs schools", keywords: ["pensions", "hospitals", "care homes", "schools", "hides", "who"] },
        ],
        commonError: "Dividing 11 or 29 by 100 (total population) instead of by 60 (working-age share), or forgetting to explain why splitting helps planners.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: [
          "Use (0–14) ÷ (15–64) × 100 for young, and (65+) ÷ (15–64) × 100 for old-age.",
          "Think about what services 18.3 young dependants need compared with 48.3 elderly dependants.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "demography-p3-q09",
        question:
          "Describe how Singapore's **old-age support ratio** has changed since 1970, and explain **two** policies Singapore is using to manage this demographic shift. [4 marks]",
        marks: 4,
        modelAnswer:
          "Singapore's old-age support ratio — the number of citizens aged 20–64 for each citizen aged 65+ — fell sharply from well over 10 around 1970 to about 4 in the early 2020s, meaning far fewer working-age citizens support each older person. First, the government is raising the retirement and re-employment ages (retirement age rose to 63 in 2022 and 64 in 2026, and is planned to reach 65 by 2030) and encouraging older people to keep working, which keeps experienced earners contributing taxes and reduces pension pressure. Second, Singapore admits working-age immigrants to boost the workforce and expands eldercare facilities to meet rising healthcare and care needs.",
        markScheme: [
          { point: "Describes change with figures: fell from well over 10 (around 1970) to about 4 (early 2020s)", keywords: ["10", "4", "fell", "dropped", "20–64", "20-64"] },
          { point: "Policy 1: raising retirement / re-employment ages (with dates/ages: 63 in 2022, 64 in 2026, 65 by 2030) or encouraging older workers", keywords: ["retirement", "63", "64", "65", "2030", "older people", "keep working"] },
          { point: "Policy 2: admitting working-age immigrants or expanding eldercare / healthcare facilities", keywords: ["immigrants", "working-age", "eldercare", "healthcare", "workforce"] },
          { point: "Explains how the policies reduce pressure (keeps workforce/tax base larger or supports rising care needs)", keywords: ["taxes", "pressure", "boost", "care needs", "contributing"] },
        ],
        commonError: "Describing the old-age support ratio rising instead of falling — remember a FALLING support ratio means FEWER workers per elderly citizen.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: [
          "Recall the 1970 figure (over 10) and the early 2020s figure (about 4).",
          "Name two concrete actions Singapore is taking and explain HOW each relieves pressure.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "demography-p3-q10",
        question:
          "Nigeria has not held a full national census since **2006**, leaving estimates of its population (roughly **220–230 million** in 2023) uncertain. Evaluate the planning problems this creates, and assess how far sample surveys and administrative records could fill the gap. [6 marks]",
        marks: 6,
        modelAnswer:
          "Without a full census for nearly two decades, planners lack an accurate baseline of where people live and their age structure. First, public services suffer: fast-growing towns may run short of primary schools, hospital beds and clean water while slower-growing areas are misjudged. Second, sharing government budgets fairly between regions becomes disputed because regional population totals are uncertain and politically sensitive.\n\nSample surveys can partly help because they are cheaper, faster and can be repeated regularly to estimate fertility rates, health needs and urban growth. Administrative records such as birth and death registrations are also cheap and continuous once established.\n\nHowever, neither method completely replaces a full census in Nigeria. Sample surveys rely on an accurate population baseline to make sure samples are truly representative, and they lose precision for small local areas. Administrative records can be incomplete in remote or conflict-affected regions where births and deaths go unregistered, leading to serious undercounting.\n\nOverall, while sample surveys and administrative records provide useful interim estimates, they cannot fully solve the problem on their own — a credible nationwide census is still needed as a reliable baseline for fair funding and long-term service planning.",
        markScheme: [
          { point: "Service-planning problem: cannot judge how many schools, clinics or beds are needed and where", keywords: ["schools", "hospital", "clinics", "services", "where"] },
          { point: "Fair-funding / baseline problem: sharing money fairly between regions becomes uncertain or disputed", keywords: ["fairly", "budgets", "money", "regions", "baseline", "disputed"] },
          { point: "How sample surveys help: cheaper, quicker, repeatable for updating trends", keywords: ["cheaper", "quicker", "faster", "repeated", "trends"] },
          { point: "How administrative records help: continuous, cheap tracking of births/deaths once set up", keywords: ["continuous", "births", "deaths", "registrations"] },
          { point: "Limitations of alternatives: samples lack small-area detail / need a baseline; registers miss remote or conflict areas (undercounting)", keywords: ["small", "undercounting", "remote", "conflict", "unregistered", "incomplete"] },
          { point: "Justified overall judgement weighing both sides", keywords: ["overall", "however", "interim", "cannot fully", "reliable baseline", "credible"] },
        ],
        commonError: "Only listing problems of Nigeria's missing census without evaluating BOTH how surveys/records help AND where they fall short.",
        difficulty: "challenge",
        guideRef: "what-is-demography",
        hints: [
          "Cover two sides: (1) planning and fair-funding problems without a census, and (2) strengths AND limits of sample surveys and administrative records.",
          "Think about remote or conflict areas and small-area accuracy when judging limits.",
          "End with a clear overall judgement.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "demography-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "demography-p4-q01",
        question:
          "Define **median age** and state how Singapore's resident median age changed between the 2010 and 2020 censuses. [2 marks]",
        marks: 2,
        modelAnswer:
          "Median age is the midpoint age that splits a population into two equal halves, with half older and half younger. Between 2010 and 2020, Singapore's resident median age rose from about 37 to about 41.5, showing clear ageing.",
        markScheme: [
          { point: "Defines median age as the age splitting the population into two equal halves (half older, half younger)", keywords: ["two equal halves", "half", "midpoint", "older", "younger"] },
          { point: "Quotes the rise from about 37 (in 2010) to about 41.5 (in 2020)", keywords: ["37", "41.5"] },
        ],
        commonError: "Confusing median age with life expectancy (how long people live on average) or forgetting to quote both 2010 and 2020 figures.",
        difficulty: "warmup",
        guideRef: "what-is-demography",
        hints: ["Think of the maths meaning of 'median', then recall Singapore's Census 2020 figures."],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "demography-p4-q02",
        question:
          "Explain why tick-box categories in a class census must **not overlap** and must **cover everyone**, using an example to show what happens to totals and percentages if they fail. [3 marks]",
        marks: 3,
        modelAnswer:
          "Every respondent must fit into exactly one box so that frequencies add up to the exact number of people surveyed. If boxes overlap — for instance offering both 'MRT' and 'Public transport' — one student can be counted twice, pushing the tally total above the class size. If a category is missing — for example leaving out 'Walk' or 'Other' — students are omitted, making the total too small; either mistake makes every percentage calculated afterwards inaccurate.",
        markScheme: [
          { point: "No overlap explained with example (e.g. 'MRT' & 'Public transport' or '0–2' & '2–4') causing double-counting", keywords: ["counted twice", "double", "mrt", "public transport", "0–2", "2–4"] },
          { point: "Covering everyone explained with example (e.g. adding 'Other' or missing a mode) so nobody is left out", keywords: ["other", "omitted", "left out", "missing", "exactly one"] },
          { point: "Consequence: totals no longer match the class size, making every calculated percentage wrong", keywords: ["inaccurate", "wrong", "totals", "percentages", "class size"] },
        ],
        commonError: "Saying overlapping categories are 'confusing' without explaining the mathematical effect on totals and percentages.",
        difficulty: "core",
        guideRef: "class-census",
        hints: [
          "Give one concrete example of overlap (like 'MRT' and 'Public transport') and one of a missing box.",
          "Explain what happens to the total frequency and every percentage when someone is counted twice or left out.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "demography-p4-q03",
        question:
          "A new HDB town has **32,000 households**. Researchers conduct a systematic sample of **1 in 8** households. Calculate the number of households surveyed and the sampling fraction as a percentage, then explain one limitation of using a sample rather than a full census. [3 marks]",
        marks: 3,
        modelAnswer:
          "Dividing 32,000 by 8 gives 4,000 households surveyed. As a percentage, the sampling fraction is 4,000 ÷ 32,000 × 100 = 12.5%. One limitation is that even a systematic sample might miss small local pockets or fail to represent every subgroup accurately, so the results are estimates rather than a complete picture of every block.",
        markScheme: [
          { point: "Correctly calculates 4,000 households surveyed (32,000 ÷ 8)", keywords: ["4,000", "4000"] },
          { point: "Correctly calculates sampling fraction as 12.5%", keywords: ["12.5"] },
          { point: "Valid limitation: may not represent every subgroup or small local area / gives estimates rather than a complete count", keywords: ["represent", "estimates", "small", "subgroup", "complete", "miss"] },
        ],
        commonError: "Multiplying by 8% instead of dividing by 8 — remember 1 in 8 equals 12.5%, not 8%.",
        difficulty: "core",
        guideRef: "what-is-demography",
        hints: [
          "1 in 8 means divide total households by 8.",
          "Sampling fraction (%) = number sampled ÷ total × 100, then recall the weakness of sample surveys in the guide.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "demography-p4-q04",
        question:
          "A Year 8 team wants to find out how students across their **whole secondary school** travel to school, after realising that surveying only Class 8C on one rainy Monday skewed the results. Explain **two** weaknesses of that original survey and **two** specific improvements they should make. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, asking just one class of about 28 students gives a tiny, unrepresentative sample — students of one age group or from one tutor group may live closer to an MRT line than other year groups. Second, collecting data on a single rainy Monday skews travel habits because students who normally walk or cycle switch to cars or buses in bad weather.\n\nTo improve reliability, the team should take a larger stratified sample drawn proportionally from every year group across the whole school, and repeat the survey across several different days (both dry and wet) so one unusual day does not distort the findings.",
        markScheme: [
          { point: "Weakness 1: small sample / one class or single age group does not represent the whole school", keywords: ["small", "tiny", "unrepresentative", "one age", "tutor group", "28"] },
          { point: "Weakness 2: single rainy day skews choices (walkers/cyclists switch to cars/buses)", keywords: ["rainy", "weather", "walk", "cycle", "cars", "distort"] },
          { point: "Improvement 1: survey several classes or use a stratified sample across all year groups", keywords: ["stratified", "year group", "several classes", "larger", "proportionally"] },
          { point: "Improvement 2: repeat on several different days (varying weather) to get typical habits", keywords: ["repeat", "different days", "dry", "several days", "typical"] },
        ],
        commonError: "Only saying 'ask more people' without specifying HOW to make the sample representative (stratified across year groups) and fixing the one-day weather bias.",
        difficulty: "core",
        guideRef: "class-census",
        hints: [
          "Identify TWO distinct flaws: who was asked, and when they were asked.",
          "Match each flaw with a specific improvement from Section 2 (Evaluate).",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "demography-p4-q05",
        question:
          "Study the simplified illustrative data (% of total population):\n\n" +
          P4_PYRAMID_TABLE +
          "\n\nCompare the **Niger-type** and **Japan-type** pyramids in terms of their base, their oldest cohort (80+) and their overall shape classification, using figures for both. [4 marks]",
        marks: 4,
        modelAnswer:
          "At the base (0–9), the Niger-type pyramid is extremely wide at 34.5% of the total population (17.5% males and 17% females), whereas the Japan-type base is very narrow at just 7% (3.5% of each sex). At the very top (80+), the pattern reverses: only 1% of the Niger-type population is aged 80+ (0.5% each sex), compared with 10% in the Japan-type pyramid — where women (6.5%) nearly double men (3.5%). Overall, Niger-type is an expansive (youthful) pyramid tapering rapidly from high births and shorter lives, whereas Japan-type is a constrictive (ageing) pyramid widest in middle age (14% at 40–49 and 14% at 50–59) due to low births and long life expectancy.",
        markScheme: [
          { point: "Base comparison with figures: Niger-type wide at 34.5% (17.5% + 17%) vs Japan-type narrow at 7% (3.5% + 3.5%)", keywords: ["34.5", "17.5", "7%", "3.5", "wide", "narrow"] },
          { point: "Top (80+) comparison with figures: Niger-type tiny at 1% (0.5% + 0.5%) vs Japan-type wide at 10% (3.5% M, 6.5% F)", keywords: ["1%", "0.5", "10%", "6.5", "reverses", "nearly double"] },
          { point: "Classifies Niger-type as expansive (youthful) and Japan-type as constrictive (ageing)", keywords: ["expansive", "youthful", "constrictive", "ageing", "aging"] },
          { point: "Uses explicit comparative language linking both countries (e.g. whereas / compared with / reverses)", keywords: ["whereas", "compared with", "by contrast", "while", "reverses"] },
        ],
        commonError: "Describing Niger in one paragraph and Japan in another with no comparative words, or forgetting to add male and female sides together.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: [
          "Add both males and females for 0–9 and for 80+ in each country.",
          "Pair each feature directly using words like 'whereas' and 'compared with', then name both shape types.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "demography-p4-q06",
        question:
          "Explain how sudden historical or cultural events can create a **notch** on a population pyramid, using **China's 1959–61 famine** and **Japan's 1966 'Fire Horse' year** as examples. [4 marks]",
        marks: 4,
        modelAnswer:
          "A notch is an inward dent where one age cohort is noticeably smaller than the bars immediately above and below it, and it travels steadily up the pyramid as that generation grows older. During China's famine of 1959–61, widespread food shortages caused high mortality and a sharp fall in births, shrinking both male and female cohorts born around those years. In Japan's 1966 'Fire Horse' year, a cultural superstition about girls born in that year led many couples to postpone having children, producing roughly a quarter fewer births and carving a narrow single-year notch into the pyramid.",
        markScheme: [
          { point: "Explains what a notch is (a noticeably narrower cohort bar than those above and below that moves up with age)", keywords: ["smaller", "narrower", "dent", "inward", "moves up", "travels"] },
          { point: "China 1959–61 famine: severe deaths / food shortages and fewer births shrank that cohort", keywords: ["1959", "1961", "food", "deaths", "mortality", "fewer births", "fall in births"] },
          { point: "Japan 1966 Fire Horse year: superstition about girls born that year made couples delay births", keywords: ["superstition", "girls", "postpone", "delay", "couples"] },
          { point: "Quotes Japan's impact accurately: roughly a quarter fewer births in 1966", keywords: ["quarter", "25%", "fewer births", "single-year"] },
        ],
        commonError: "Confusing a notch with a bulge, or claiming Japan's 1966 notch was caused by war rather than a cultural superstition.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: [
          "Define a notch clearly first and note how it moves up the pyramid over time.",
          "Give the specific mechanism for China's famine (deaths and fewer births) and for Japan's 1966 dip (superstition about girls, roughly a quarter fewer births).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "demography-p4-q07",
        question:
          "Singapore's **total** population pyramid (including non-residents) has a bigger bulge of adults aged roughly 25–45 than its **resident** pyramid (citizens and permanent residents). Explain why this bulge appears and why planners need to examine **both** pyramids. [3 marks]",
        marks: 3,
        modelAnswer:
          "The extra bulge at ages 25–45 appears in the total pyramid because Singapore admits large numbers of working-age foreign workers (non-residents) to fill jobs across the economy, and most arrive as young or middle-aged adults rather than children or retirees. Planners must check the total pyramid to build enough MRT capacity, clinics and daily utilities for everyone currently living in Singapore. At the same time, they need the resident pyramid to track long-term citizen ageing — since many temporary workers eventually leave — so they can plan future pensions, eldercare centres and HDB housing.",
        markScheme: [
          { point: "Explains bulge: immigration of working-age foreign workers (non-residents) concentrated at ages 25–45", keywords: ["foreign workers", "migrant", "non-residents", "jobs", "working-age"] },
          { point: "Use of total pyramid: planning immediate services used by everyone (MRT, utilities, clinics)", keywords: ["mrt", "transport", "utilities", "clinics", "everyone", "currently"] },
          { point: "Use of resident pyramid: planning long-term ageing needs for citizens/PRs (eldercare, pensions, HDB) as temporary workers may leave", keywords: ["ageing", "aging", "eldercare", "pensions", "hdb", "leave", "long-term"] },
        ],
        commonError: "Forgetting that foreign workers are counted in the total population but NOT in the resident population, or explaining only one of the two pyramids.",
        difficulty: "core",
        guideRef: "population-pyramids",
        hints: [
          "Remember who makes up Singapore's residents (citizens and PRs) versus non-residents.",
          "Think of one service everyone in Singapore uses right now, and one long-term need tied specifically to ageing citizens.",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "written",
        id: "demography-p4-q08",
        question:
          "Explain **two** reasons why the standard dependency ratio is only a rough measure of the real economic pressure on a country. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, the formula relies purely on age bands (0–14, 15–64, 65+) rather than who actually earns an income. Many 15–64-year-olds — such as university students, full-time carers and unemployed people — do not earn wages, while many over-65s still work and in some poorer countries children under 15 also work, so the ratio miscounts the true balance of earners and dependants.\n\nSecond, the dependency ratio completely ignores national wealth. A wealthy country with high wages, savings and tax revenue per worker can fund schools, hospitals and pensions far more easily than a low-income country with the exact same dependency ratio.",
        markScheme: [
          { point: "Reason 1: age bands do not match actual employment (students, unemployed or carers aged 15–64 do not earn)", keywords: ["students", "unemployed", "carers", "age bands", "actually earn"] },
          { point: "Development of reason 1: many people over 65 still work, or children under 15 work in poorer countries", keywords: ["over 65", "over-65", "still work", "children work", "under 15"] },
          { point: "Reason 2: ignores national wealth / income differences between countries", keywords: ["wealth", "wealthy", "rich", "income", "poorer"] },
          { point: "Development of reason 2: richer workers generate higher taxes/savings to fund services more easily at the same ratio", keywords: ["taxes", "savings", "fund", "wages", "services"] },
        ],
        commonError: "Simply repeating the formula instead of explaining WHY age cut-offs and missing wealth data make it only a rough guide.",
        difficulty: "core",
        guideRef: "dependency-ratio",
        hints: [
          "Recall the three limitations of the dependency ratio in Section 4.",
          "Give two distinct reasons and develop each with concrete examples (such as students/retirees and rich vs poor countries).",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "demography-p4-q09",
        question:
          "Country X (0–14: 36%, 15–64: 60%, 65+: 4%) and Country Y (0–14: 12%, 15–64: 60%, 65+: 28%) both have a dependency ratio of **66.7** today. If Country X's birth rate is now falling while Country Y's stays very low, predict and explain how **each** country's dependency ratio will change over the next 20 years, and link Country X's change to the **demographic dividend**. [5 marks]",
        marks: 5,
        modelAnswer:
          "Over the next 20 years, Country X's dependency ratio is likely to fall. Its large 0–14 group (36%) will age into the 15–64 working-age band, while falling births keep the new 0–14 cohort smaller and the 65+ group (starting at just 4%) stays relatively small — shrinking the numerator and enlarging the working-age denominator.\n\nThis creates a window of opportunity called the demographic dividend: with a large workforce supporting fewer dependants, Country X's economy can grow rapidly provided those young workers receive education and find jobs (as seen in East Asia and Singapore).\n\nBy contrast, Country Y's dependency ratio is likely to rise. Large middle-aged cohorts will pass age 65 and live longer, swelling the already high 28% elderly group, while the small 12% child cohort is too small to replace retiring workers — shrinking the 15–64 group and increasing pressure on pensions and healthcare.",
        markScheme: [
          { point: "Predicts Country X's ratio will fall", keywords: ["fall", "drop", "decrease", "lower"] },
          { point: "Explains Country X: large child cohort enters 15–64 while falling births shrink 0–14", keywords: ["36%", "working-age", "smaller", "enters", "age into"] },
          { point: "Links Country X to demographic dividend: fast economic growth IF educated and employed", keywords: ["window", "educated", "education", "jobs", "grow rapidly", "east asia"] },
          { point: "Predicts Country Y's ratio will rise", keywords: ["rise", "increase", "higher", "grow"] },
          { point: "Explains Country Y: middle-aged workers retire into 65+ (28% grows) while few children (12%) replace them", keywords: ["retire", "28%", "12%", "replace", "pensions", "healthcare"] },
        ],
        commonError: "Claiming both ratios will stay equal because they start at 66.7, or forgetting the key condition (education and jobs) for a demographic dividend.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: [
          "Move today's biggest age groups forward by 20 years in both countries.",
          "In Country X, watch what happens to the 36% child cohort; in Country Y, watch today's 45–64-year-olds retiring.",
          "Remember the condition needed for a demographic dividend to boost growth.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "demography-p4-q10",
        question:
          "'Singapore's ageing population means its total population must soon shrink, and the country will inevitably run out of workers.' Using evidence from Singapore's Census 2020, fertility rate and demographic policies, evaluate how far you agree with this statement. [6 marks]",
        marks: 6,
        modelAnswer:
          "There is clear evidence behind the concern about ageing and workforce pressure. Singapore's Census 2020 showed the median resident age rose from about 37 in 2010 to about 41.5 in 2020, and its resident total fertility rate dropped to about 0.97 in 2023 — far below the 2.1 replacement level. As a result, its old-age support ratio fell from well over 10 around 1970 to about 4 in the early 2020s, creating a constrictive pyramid with fewer young residents entering work.\n\nHowever, the statement is wrong to claim that an ageing population MUST shrink or inevitably run out of workers. Ageing means the share of older people is rising, not automatically that total numbers fall: unlike Japan (falling since around 2010), Singapore's total population can still grow through net immigration of working-age people. Furthermore, Singapore is actively countering worker shortages by raising its retirement age (63 in 2022, 64 in 2026 and planned 65 by 2030), raising re-employment ages and encouraging older residents to stay in work.\n\nOverall, I disagree with the absolute claim. Ageing is a major long-term challenge for Singapore's healthcare and support ratio, but population decline and running out of workers are not inevitable as long as immigration and later-retirement policies keep the workforce active.",
        markScheme: [
          { point: "Evidence of ageing: Census 2020 median age rose from ~37 (2010) to ~41.5 (2020), or constrictive pyramid", keywords: ["37", "41.5", "constrictive", "4.04"] },
          { point: "Evidence of low births / support pressure: resident TFR ~0.97 (2023, below 2.1) or old-age support ratio fell from >10 to ~4", keywords: ["0.97", "2.1", "support ratio", "10", "4"] },
          { point: "Challenges 'must shrink' misconception: ageing means a rising elderly share, while immigration can still grow total population", keywords: ["share", "immigration", "net migration", "grow", "japan"] },
          { point: "Policy counter-evidence 1: raising retirement / re-employment ages (63 in 2022, 64 in 2026, planned 65 by 2030)", keywords: ["retirement", "63", "64", "65", "2030", "re-employment"] },
          { point: "Policy counter-evidence 2: admitting working-age immigrants / encouraging older residents to keep working", keywords: ["working-age", "older residents", "older workers", "stay in work", "keep working"] },
          { point: "Justified balanced judgement concluding how far they agree", keywords: ["overall", "disagree", "partly", "not inevitable", "challenge", "however"] },
        ],
        commonError: "Agreeing completely by falling for the misconception that 'ageing population' always equals 'shrinking population', or omitting specific Singapore figures.",
        difficulty: "challenge",
        guideRef: "dependency-ratio",
        hints: [
          "First give real Singapore statistics showing why ageing is a serious pressure (median age, TFR, support ratio).",
          "Then challenge BOTH parts of the quote: ageing vs shrinking (immigration), and running out of workers (retirement age & older workers).",
          "Finish with a clear, justified judgement.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
