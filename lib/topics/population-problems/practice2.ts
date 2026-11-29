// Over-population, Under-population & Policies — Written Papers 3 and 4.
// Paper 3: definitions, theories, Singapore & Nigeria case studies, China's policy limits and consumption debate.
// Paper 4: demographic memory, carrying-capacity shifts, Japan/Niger/India/Kerala comparisons and extended evaluation.
import type { Paper } from "../../types.ts";

const P3_SINGAPORE_TFR = `**Resource: Singapore's resident total fertility rate (TFR, approximate) and main policies.**

| Year | Resident TFR | Policy context |
|---|---|---|
| 1960 | 5.8 | High post-war birth rate |
| 1970 | 3.1 | Family planning; 'Stop at Two' in the 1970s |
| 1980 | 1.8 | Below replacement level (2.1) |
| 1990 | 1.8 | 'Have Three or More (if you can afford it)' from 1987 |
| 2000 | 1.6 | Baby Bonus introduced in 2001 |
| 2010 | 1.2 | More parental leave and childcare subsidies |
| 2020 | 1.1 | Pro-natalist incentives expanded |
| 2023 | 0.97 | Among the lowest in the world |`;

const P4_VALORIA_TABLE = `**Resource: grain supply and population in Valoria (a fictional farming valley).**

| Year | Annual grain output (tonnes) | Grain needed per person (tonnes/year) | Actual population | Farming method |
|---|---|---|---|---|
| 1970 | 900 | 0.25 | 4,200 | Rain-fed traditional seeds |
| 2020 | 1,800 | 0.25 | 6,000 | Canal irrigation, fertilisers and high-yield seeds |`;

const P4_JAPAN_NIGER_TABLE = `**Resource: rounded age structure of Japan and Niger (early-to-mid 2020s).**

| Country | Aged 0–14 | Aged 15–64 | Aged 65+ |
|---|---|---|---|
| Japan | 11% | 60% | 29% |
| Niger | 49% | 48% | 3% |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "population-problems-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "population-problems-p3-q01",
        question:
          "Distinguish between **optimum population** and **carrying capacity**. [2 marks]",
        marks: 2,
        modelAnswer:
          "Optimum population is the number of people that produces the highest standard of living per person with current resources and technology. Carrying capacity is the largest population an area can support sustainably without damaging its resources for future generations, which is usually higher than the optimum.",
        markScheme: [
          {
            point: "Optimum population: size giving the highest standard of living per person (with available resources/technology)",
            keywords: ["highest standard", "standard of living", "best standard", "per person", "resources"],
          },
          {
            point: "Carrying capacity: maximum/largest population supported sustainably without harming future resources",
            keywords: ["maximum", "largest", "sustainab", "without damaging", "future"],
          },
        ],
        commonError: "Treating 'optimum' (best living standard) and 'maximum' (most people supported) as if they mean the same thing.",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["Think of the key word for each term: 'best' living standard versus 'maximum' sustainable headcount."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-problems-p3-q02",
        question:
          "Define **total fertility rate (TFR)** and explain what Singapore's resident TFR of about **0.97** (2023) means compared with the replacement level of **2.1**. [2 marks]",
        marks: 2,
        modelAnswer:
          "Total fertility rate is the average number of children a woman is expected to have across her lifetime. Because 0.97 is far below the 2.1 needed to replace parents, each new generation of Singapore residents will be less than half the size of its parents' generation unless immigration tops up the population.",
        markScheme: [
          {
            point: "Defines TFR: average number of children a woman is expected to have in her lifetime",
            keywords: ["average", "children", "woman", "lifetime"],
          },
          {
            point: "Interprets 0.97 vs 2.1: far below replacement → each generation shrinks / ageing population unless immigration offsets it",
            keywords: ["below", "shrink", "smaller", "half", "replace", "ageing", "immigration"],
          },
        ],
        commonError: "Confusing TFR (children per woman over a lifetime) with the crude birth rate (births per 1,000 people per year).",
        difficulty: "warmup",
        guideRef: "population-policies",
        hints: ["Remember TFR is measured *per woman* over her lifetime, then compare 0.97 with the 2.1 needed to replace two parents."],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-problems-p3-q03",
        question:
          "Explain why countries such as **Canada** or **Australia** are often given as examples of **under-population**, referring to **two** problems under-population can bring. [3 marks]",
        marks: 3,
        modelAnswer:
          "Canada and Australia have vast land areas and rich resources such as minerals, energy and farmland, yet relatively few people to develop them fully. One problem is labour shortages, leaving jobs unfilled and farmland or resources underused. A second problem is that essential services like roads, railways and hospitals cost far more per person to build and run when taxpayers are spread thinly.",
        markScheme: [
          {
            point: "Links Canada/Australia to huge area and rich resources with relatively too few people to use them fully",
            keywords: ["rich resources", "vast", "huge", "too few", "develop", "minerals", "farmland"],
          },
          {
            point: "Problem 1: labour shortages / unfilled jobs / empty or underused farmland",
            keywords: ["labour shortage", "worker shortage", "unfilled", "empty farmland", "few workers"],
          },
          {
            point: "Problem 2: public services (roads, schools, hospitals) cost too much per person to run",
            keywords: ["cost", "services", "tax", "per person", "expensive", "roads", "hospitals"],
          },
        ],
        commonError: "Describing under-population simply as 'having a small population' without linking it to unused resources or per-person service costs.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Compare the scale of Canada's or Australia's resources with the size of its population.",
          "Think about workers on farms/mines and the cost of running public services across huge distances.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "population-problems-p3-q04",
        question:
          "Compare **Thomas Malthus's (1798)** view of population and food supply with **Ester Boserup's (1965)** view, and explain which one has been better supported globally since the 1960s. [4 marks]",
        marks: 4,
        modelAnswer:
          "Malthus argued that population doubles geometrically (1, 2, 4, 8) while food rises only arithmetically (1, 2, 3, 4), so population outruns food until famine, disease or war checks it. By contrast, Boserup believed 'necessity is the mother of invention', meaning population pressure drives farmers to invent better methods so food output grows to match demand. Since the 1960s, Boserup's optimistic view has matched global evidence better because the Green Revolution — high-yield seeds, chemical fertilisers and irrigation — allowed world food production to rise faster than population. However, Malthus's warning still describes some local famines in poor or drought-hit areas.",
        markScheme: [
          {
            point: "Malthus: geometric population vs arithmetic food growth → checked by famine, disease or war",
            keywords: ["geometric", "arithmetic", "famine", "disease", "war", "check", "doubl"],
          },
          {
            point: "Boserup: pressure sparks invention / better farming raises food supply to meet demand",
            keywords: ["invention", "necessity", "invent", "pressure", "better", "innovat"],
          },
          {
            point: "Global evidence favours Boserup: 1960s Green Revolution (high-yield seeds, fertilisers, irrigation) raised food faster than population",
            keywords: ["green revolution", "high-yield", "fertiliser", "irrigation", "global", "faster"],
          },
          {
            point: "Direct comparison word (whereas/by contrast) or nuance that Malthus still fits some local famines",
            keywords: ["by contrast", "whereas", "however", "local famine", "local"],
          },
        ],
        commonError: "Swapping Malthus and Boserup, or claiming Malthus predicted food production would shrink rather than grow too slowly.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Use the mnemonic: Malthus = Misery (checks); Boserup = Brains (invention).",
          "Name the 1960s agricultural breakthrough that lifted global food output per person.",
          "Include a contrast phrase such as 'whereas' or 'by contrast'.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-problems-p3-q05",
        question:
          "Roughly 1 in 5 citizens in **Singapore** is aged 65+, heading for about 1 in 4 by 2030. Explain **two** ways Singapore is responding to this ageing population, and explain **one** opportunity an ageing society can bring. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, Singapore has raised its retirement and re-employment ages in steps (reaching 64 and 69 in 2026) so healthy older adults can stay in jobs longer, easing workforce shortages and boosting tax revenue. Second, it relies on CPF savings to help citizens fund their own retirement and healthcare, and builds senior-friendly HDB flats designed for older residents. Ageing also brings opportunities: active retirees volunteer, look after grandchildren so parents can work, and spend savings on travel, healthcare and assistive technology — creating jobs in the 'silver economy'.",
        markScheme: [
          {
            point: "Response 1: raising retirement and re-employment ages (to 64 and 69 in 2026) to keep older workers in employment",
            keywords: ["retirement", "re-employment", "64", "69", "2026", "work longer"],
          },
          {
            point: "Response 2: CPF savings for retirement/healthcare OR HDB flats designed for older residents",
            keywords: ["cpf", "savings", "hdb", "flats", "senior", "healthcare"],
          },
          {
            point: "Explains how at least one response reduces pressure (e.g. eases labour shortages / funds medical bills / supports independent living)",
            keywords: ["shortage", "fund", "pay", "workforce", "tax", "independent", "pressure"],
          },
          {
            point: "Opportunity: silver economy (spending on leisure/care/tech) OR volunteering / childcare for grandchildren",
            keywords: ["silver economy", "volunteer", "grandchildren", "childcare", "travel", "spending"],
          },
        ],
        commonError: "Describing only the Baby Bonus (a pro-natalist birth policy) instead of Singapore's direct adaptations to an ageing society, or forgetting the opportunity.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Recall three Singapore adaptations: working ages (64 and 69), compulsory savings (CPF), and housing (HDB).",
          "Do not forget the final part of the question — name an *opportunity*, such as the silver economy or grandparent care.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "population-problems-p3-q06",
        question:
          "**Nigeria** has over 220 million people (2024), a huge young workforce and a booming tech and music scene in Lagos. Explain what Nigeria needs in order to turn this youthful population into a **demographic dividend**, and what could happen if those conditions are missing. [3 marks]",
        marks: 3,
        modelAnswer:
          "To capture a demographic dividend, Nigeria needs strong investment in education, skills training and healthcare so its large generation of young people becomes a healthy, productive workforce. It also needs enough jobs created alongside gradually falling birth rates, leaving many employed adults supporting relatively few dependants and driving fast economic growth. If schools and job creation fail to keep up, however, millions reaching working age face high youth unemployment, poverty and pressure to migrate elsewhere.",
        markScheme: [
          {
            point: "Condition 1: investment in education/skills and healthcare for young people",
            keywords: ["education", "school", "skills", "training", "healthcare", "healthy"],
          },
          {
            point: "Condition 2: job creation and falling birth rates so many employed workers support fewer dependants (economic growth)",
            keywords: ["jobs", "employ", "birth rate", "fewer dependants", "economic growth", "workers"],
          },
          {
            point: "Risk if missing: rising youth unemployment, poverty or emigration/migration",
            keywords: ["unemployment", "migrat", "emigrat", "poverty", "no work", "jobless"],
          },
        ],
        commonError: "Assuming a huge number of young people automatically guarantees fast economic growth without education, health and employment.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "A demographic dividend is *potential*, not automatic — what three things must young adults have to boost the economy?",
          "End by explaining the downside if millions reach working age when jobs are scarce.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-problems-p3-q07",
        question:
          P3_SINGAPORE_TFR +
          "\n\nDescribe the overall trend shown in the table, and explain why Singapore's **1970s** anti-natalist drive lowered fertility quickly whereas its **post-2001** Baby Bonus has not lifted fertility back up. [4 marks]",
        marks: 4,
        modelAnswer:
          "Singapore's resident TFR dropped steeply from about 5.8 in 1960 to 1.8 in 1980 (below replacement level), stayed at 1.8 in 1990, and then kept sliding from 1.6 in 2000 down to about 0.97 by 2023. The 1970s 'Stop at Two' campaign worked rapidly because it pushed in the same direction as wider social change — rising female education, careers, urbanisation and higher living costs were already encouraging smaller families. By contrast, post-2001 Baby Bonus cash gifts push against those powerful economic forces: a cash payment cannot outweigh decades of expensive housing, childcare, school tuition and long working hours.",
        markScheme: [
          {
            point: "Describes overall downward trend using figures (e.g. 5.8 in 1960 → 1.8 in 1980 → 0.97 in 2023)",
            keywords: ["5.8", "0.97", "1.8", "dropped", "fell", "declined", "steep"],
          },
          {
            point: "Notes plateau/continued fall below 2.1 even after 1987/2001 pro-natalist policies",
            keywords: ["below", "2.1", "1.6", "kept", "continued", "stayed"],
          },
          {
            point: "1970s policy worked fast because it went WITH social/economic change (women's education, careers, urban costs)",
            keywords: ["same direction", "went with", "education", "careers", "social change", "development"],
          },
          {
            point: "Post-2001 cash pushes AGAINST real long-term costs (housing, childcare, school/tuition, long working hours)",
            keywords: ["against", "housing", "childcare", "hours", "expensive", "outweigh", "costs"],
          },
        ],
        commonError: "Just listing numbers from the table without explaining the push-with versus push-against social-change mechanism.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Quote at least three figures (start, middle, end) to describe the trend clearly.",
          "Think about which way economic development pushes family size: did 'Stop at Two' work *with* or *against* development?",
          "Compare a cash gift with the real 20-year cost of raising a child in Singapore.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "written",
        id: "population-problems-p3-q08",
        question:
          "Explain why it is **incorrect** to say that China's One-Child Policy applied equally to every family, giving **three** exceptions to the rule. [3 marks]",
        marks: 3,
        modelAnswer:
          "Enforcement varied widely across China and several large groups were legally permitted more than one child. First, in many rural areas a couple could have a second child if their first-born was a girl, partly because farms relied on labour and son preference was strong. Second, many ethnic minority groups were exempt and allowed two or more children. Third, later in the policy era, couples where both partners were themselves only children were allowed to have two children to soften the 4-2-1 care load.",
        markScheme: [
          {
            point: "Exception 1: rural families allowed a second child if the first child was a girl",
            keywords: ["rural", "countryside", "farm", "first", "girl", "daughter"],
          },
          {
            point: "Exception 2: many ethnic minorities were allowed more than one child",
            keywords: ["ethnic", "minorit"],
          },
          {
            point: "Exception 3: couples where both parents were only children could later have two children",
            keywords: ["both", "only children", "only child", "two children", "4-2-1"],
          },
        ],
        commonError: "Claiming wealthy city families were exempt — in reality, city residents and state workers faced the strictest enforcement.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Think of three distinct groups: countryside families, non-Han cultural groups, and adult only children marrying each other.",
          "Remember that enforcement was strictest in *cities*, not rural areas.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "population-problems-p3-q09",
        question:
          "Explain why China's total population **fell in 2022** (and again in 2023 and 2024) even though China introduced a **Two-Child Policy (2016)** and a **Three-Child Policy (2021)**. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, 35 years of strict birth limits created reverse population momentum: each new generation was smaller than the last, leaving far fewer young women of childbearing age today to have babies even after rules loosened. Second, small one-child or child-free families have become normal in modern urban China, and the high costs of housing, education and careers keep fertility around 1.0–1.2 children per woman — far below replacement level (2.1). Third, because China's population is ageing rapidly (about 15% aged 65+ in 2024), annual deaths are rising while annual births stay low, creating a natural decrease where deaths outnumber births.",
        markScheme: [
          {
            point: "Reverse population momentum: decades of one-child rules shrank the number of young adults / women of childbearing age",
            keywords: ["momentum", "fewer women", "fewer parents", "smaller generation", "childbearing"],
          },
          {
            point: "High costs (housing, education, careers) and small-family norms keep TFR low (about 1.0–1.2, below 2.1)",
            keywords: ["expensive", "cost", "housing", "education", "1.0", "1.2", "normal", "norm"],
          },
          {
            point: "Ageing population (about 15% aged 65+ in 2024) means total annual deaths are rising",
            keywords: ["ageing", "elderly", "15", "65+", "deaths rise", "more deaths"],
          },
          {
            point: "Deaths outnumber births → natural decrease / total population shrinks",
            keywords: ["deaths outnumber", "natural decrease", "more deaths than births", "births below deaths"],
          },
        ],
        commonError: "Assuming that raising the legal limit to three children automatically makes couples have three children right away.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "Think about *both* sides of natural change: why are births still so low, and why are deaths rising?",
          "Use the concept of **population momentum working in reverse**: how large is today's generation of young parents?",
          "Include specific evidence such as TFR ~1.0–1.2 or ~15% aged 65+.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-problems-p3-q10",
        question:
          "'High consumption in rich countries is a far bigger threat to the Earth's resources than rapid population growth in poor countries.' To what extent do you agree? [6 marks]",
        marks: 6,
        modelAnswer:
          "There is strong evidence supporting this claim. Resource strain depends heavily on how much each individual uses: around 2022, an average person in the USA accounted for roughly 14–15 tonnes of CO₂ per year, compared with roughly 0.1 tonnes for an average person in Niger — over 100 times less. That means a single extra resident in a wealthy, high-energy economy can put greater pressure on global climate and resources than dozens of people living in a low-income country.\n\nHowever, population numbers cannot be ignored completely. Rapidly growing countries such as Niger (where UN projections suggest population could roughly double by 2050) still face sharp local pressures on farmland, water, schools and jobs, and more people globally raises total demand even if per-person use is small. Furthermore, as poorer countries develop and living standards rise, per-person consumption grows too, multiplying total impact.\n\nTechnology also changes the equation: cleaner energy, desalination and high-yield farming can reduce resource pressure per person.\n\nOverall, I agree to a large extent that rich-world consumption currently drives the greatest *global* resource and carbon pressure, yet numbers still matter — especially locally and as developing nations grow richer. The fairest geographical judgement is that planetary pressure comes from numbers × consumption × technology acting together.",
        markScheme: [
          {
            point: "Supports claim: rich-country consumption per person is far higher than in poor countries",
            keywords: ["per person", "footprint", "energy", "wealthy", "rich", "use far more"],
          },
          {
            point: "Specific evidence: USA ~14–15 tonnes CO₂ vs Niger ~0.1 tonnes (~2022), over 100 times higher",
            keywords: ["usa", "14", "15", "0.1", "niger", "100 times"],
          },
          {
            point: "Counter-argument: population numbers still raise total demand and local pressure on food/water/jobs",
            keywords: ["total demand", "local", "water", "food", "double", "2050", "numbers still matter"],
          },
          {
            point: "Notes that rising living standards in developing nations will increase their consumption too",
            keywords: ["develop", "richer", "living standards", "rises", "future"],
          },
          {
            point: "Brings in technology's role or the combined formula numbers × consumption × technology",
            keywords: ["technology", "numbers × consumption", "together", "efficient", "clean"],
          },
          {
            point: "Clear, justified final judgement stating 'to what extent'",
            keywords: ["overall", "to a large extent", "partly", "judgement", "fairest", "agree"],
          },
        ],
        commonError: "Blaming only rich countries or only poor countries without quoting USA vs Niger figures or synthesizing numbers × consumption × technology.",
        difficulty: "challenge",
        guideRef: "over-under-population",
        hints: [
          "Compare per-person CO₂ figures for the USA (14–15 tonnes) and Niger (0.1 tonnes).",
          "Give the counter-argument: why do geographers say total numbers *still* matter, especially locally?",
          "Bring in the third factor: how does **technology** fit into numbers × consumption × technology?",
          "Finish with 'Overall, I agree to a … extent because…'.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "population-problems-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "population-problems-p4-q01",
        question:
          "Explain what geographers mean when they say a country's age structure acts as a **'memory'** of its past birth and death rates. [2 marks]",
        marks: 2,
        modelAnswer:
          "Because people age one year at a time and cannot change their age, past decades of high or low births and better healthcare stay visible as wide or narrow bars moving up a population pyramid for 60 to 80 years. As a result, past trends lock in future worker numbers and elderly care needs, forcing governments to plan decades ahead.",
        markScheme: [
          {
            point: "Past high/low births and survival rates stay locked in cohorts moving up the pyramid for 60–80 years",
            keywords: ["60", "80", "decades", "cohort", "generation", "pyramid", "cannot change"],
          },
          {
            point: "Consequence: locks in future schools/workforce/elderly pressures so governments must plan far ahead",
            keywords: ["plan", "future", "ahead", "lock", "decades ahead", "long term"],
          },
        ],
        commonError: "Saying 'memory' means people remember history, rather than explaining how age cohorts persist across a 60–80 year lifespan.",
        difficulty: "warmup",
        guideRef: "ageing-youthful",
        hints: ["Think of how a large or small group of babies moves up a population pyramid over 60–80 years."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-problems-p4-q02",
        question:
          "Explain **two** reasons why China's leaders decided to roll out the **One-Child Policy** nationwide in **1980**. [2 marks]",
        marks: 2,
        modelAnswer:
          "By 1980 China already had nearly 1 billion people, and leaders feared that rapid population growth would hold back economic development and keep living standards low. They also worried the country would struggle to supply enough food, housing and jobs for millions of extra citizens every year.",
        markScheme: [
          {
            point: "Rapid growth (nearly 1 billion by 1980) threatened to block economic development / keep China poor",
            keywords: ["1 billion", "billion", "economic", "development", "poor", "living standard"],
          },
          {
            point: "Feared shortages of essential resources and services (food, jobs, housing)",
            keywords: ["food", "jobs", "housing", "shortage", "enough", "water"],
          },
        ],
        commonError: "Saying China introduced the policy because its population was ageing — ageing was a later *effect*, not the 1980 *reason*.",
        difficulty: "warmup",
        guideRef: "china-one-child",
        hints: ["Remember China's size in 1980 (nearly 1 billion) and what leaders worried would run short."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-problems-p4-q03",
        question:
          P4_VALORIA_TABLE +
          "\n\nUsing calculations from the table, explain how **technology** changed Valoria's food carrying capacity between 1970 and 2020, and judge whether the valley remained over-populated in terms of food in 2020. [4 marks]",
        marks: 4,
        modelAnswer:
          "In 1970, Valoria's food carrying capacity was 900 ÷ 0.25 = 3,600 people, so with 4,200 residents it was over-populated by 600 people on food alone. By 2020, canal irrigation, fertilisers and high-yield seeds doubled grain output to 1,800 tonnes, doubling carrying capacity to 1,800 ÷ 0.25 = 7,200 people. Even though population climbed to 6,000, the valley was now 1,200 people below its carrying capacity and no longer over-populated for grain. This illustrates Ester Boserup's idea that carrying capacity is not fixed and can be lifted by farming innovation.",
        markScheme: [
          {
            point: "1970 calculation: 900 ÷ 0.25 = 3,600 carrying capacity → over-populated by 600 people",
            keywords: ["3,600", "3600", "600", "over-populated"],
          },
          {
            point: "2020 calculation: 1,800 ÷ 0.25 = 7,200 carrying capacity (doubled)",
            keywords: ["7,200", "7200", "doubled"],
          },
          {
            point: "Judgement for 2020: 6,000 is 1,200 below carrying capacity → no longer over-populated for food",
            keywords: ["1,200", "1200", "below", "no longer", "not over-populated", "enough"],
          },
          {
            point: "Links to technology (irrigation, fertilisers, high-yield seeds) raising carrying capacity / Boserup",
            keywords: ["irrigation", "fertiliser", "high-yield", "boserup", "not fixed", "innovation"],
          },
        ],
        commonError: "Multiplying tonnes by 0.25 instead of dividing by 0.25, or assuming 2020 must be worse simply because population grew from 4,200 to 6,000.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Use carrying capacity = grain output ÷ 0.25 for BOTH 1970 and 2020.",
          "Compare each carrying capacity with that year's actual population.",
          "Which thinker's theory matches technology raising food output ahead of population?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-problems-p4-q04",
        question:
          P4_JAPAN_NIGER_TABLE +
          "\n\nCalculate the **dependency ratio** (`(0–14 + 65+) ÷ 15–64 × 100`, to the nearest whole number) for both **Japan** and **Niger**, and explain why the two governments must spend public money on **very different** services. [4 marks]",
        marks: 4,
        modelAnswer:
          "Japan's dependency ratio is (11 + 29) ÷ 60 × 100 = 67 dependants per 100 working-age people. Niger's dependency ratio is (49 + 3) ÷ 48 × 100 = 108 — significantly higher than Japan's, even though only 3% of Niger's population is elderly. Because 29% of Japanese are 65+, Tokyo must spend heavily on state pensions, hospitals, long-term care homes and assistive robots, funded by a shrinking tax base. By contrast, almost half (49%) of Niger's people are under 15, so its government must prioritise primary schools, teachers, maternal and infant healthcare, and creating jobs for millions entering working age.",
        markScheme: [
          {
            point: "Japan dependency ratio correctly calculated: (11 + 29) ÷ 60 × 100 ≈ 67",
            keywords: ["67", "66.7", "40"],
          },
          {
            point: "Niger dependency ratio correctly calculated: (49 + 3) ÷ 48 × 100 ≈ 108",
            keywords: ["108", "108.3", "52"],
          },
          {
            point: "Japan spending focus: pensions, hospitals, care homes for elderly (29% aged 65+)",
            keywords: ["pension", "care home", "elderly", "hospital", "medical", "robot"],
          },
          {
            point: "Niger spending focus: schools, teachers, maternal/baby healthcare and job creation for youth (49% aged 0–14)",
            keywords: ["school", "teacher", "maternal", "babies", "jobs", "children"],
          },
        ],
        commonError: "Dividing working age by dependants (getting 150 and 92), or assuming Japan's dependency ratio must be higher than Niger's.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Always put dependants (0–14 plus 65+) on TOP and working age (15–64) on the BOTTOM, then × 100.",
          "Check which country actually ends up with the higher number!",
          "Match each government's budget to the specific dependant group that dominates its data.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-problems-p4-q05",
        question:
          "About 29% of **Japan's** population is aged 65+ (2024) and its fertility rate is about 1.2. Explain **two** ways Japan is coping with its shrinking workforce, and suggest **one** limitation of these responses. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, Japan has encouraged companies to keep employing older workers up to age 65 and beyond, retaining experienced staff and keeping tax contributions flowing. Second, it is trialling robots and automation in care homes (for lifting, reminders and companionship) and factories, and opened new work visas from 2019 to bring overseas staff into shortage industries. However, these measures have clear limits: robots are costly and cannot fully replace human empathy in nursing, older workers eventually face health limits and must retire, and limited visa numbers cannot fully offset a long-term drop in Japan's total population.",
        markScheme: [
          {
            point: "Response 1: keeping older workers employed up to 65 and beyond",
            keywords: ["65", "older workers", "beyond", "employ", "retire later", "experienced"],
          },
          {
            point: "Response 2: trialling care-home/factory robots (automation) OR opening new work visas (from 2019)",
            keywords: ["robot", "automation", "visa", "2019", "foreign", "overseas"],
          },
          {
            point: "Explains how the responses ease worker shortages (replaces/retains labour or supports taxes)",
            keywords: ["shortage", "labour", "tax", "replace", "staff", "lifting", "companionship"],
          },
          {
            point: "Limitation: robots costly/lack human care, older people face health limits, or visas too small/politically sensitive",
            keywords: ["limit", "costly", "expensive", "health", "empathy", "cannot replace", "eventually"],
          },
        ],
        commonError: "Naming strategies like 'robots' or 'visas' as single words without explaining how they help or identifying a clear limitation.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Recall three Japanese measures: employing people past 65, care-home robots, and work visas introduced from 2019.",
          "Explain *why* each measure eases labour shortages, not just *what* it is.",
          "For the limitation, think about cost, human care quality, or the health limits of working into old age.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "population-problems-p4-q06",
        question:
          "Compare **coercive** and **voluntary** anti-natalist approaches, using **India's Emergency (1975–77)** and the state of **Kerala** as evidence. [4 marks]",
        marks: 4,
        modelAnswer:
          "Coercive policies force or heavily pressure people into limiting births: during India's Emergency (1975–77), millions were sterilised, many under pressure, which violated human rights and caused a severe public backlash that made family planning unpopular for years. By contrast, voluntary approaches empower families to choose fewer children through education, healthcare and accessible contraception. In Kerala, high female literacy and strong healthcare brought fertility down to replacement level by about 1990 without force, and India's national TFR eventually fell to about 2.0 (2019–21). Thus voluntary methods preserve trust and rights while still cutting fertility effectively.",
        markScheme: [
          {
            point: "Coercive approach with India's Emergency (1975–77) evidence: millions sterilised under pressure",
            keywords: ["sterilis", "pressure", "force", "millions", "1975", "1977"],
          },
          {
            point: "Impact of coercion: violated human rights and triggered backlash/distrust against family planning",
            keywords: ["backlash", "unpopular", "trust", "distrust", "human rights", "anger"],
          },
          {
            point: "Voluntary approach with Kerala evidence: high female literacy/education and healthcare → replacement level by ~1990",
            keywords: ["literacy", "education", "healthcare", "1990", "replacement", "2.0"],
          },
          {
            point: "Direct comparison showing voluntary methods achieve lasting falls without damaging rights or trust",
            keywords: ["by contrast", "whereas", "without force", "choose", "empower", "lasting"],
          },
        ],
        commonError: "Describing China's One-Child Policy instead of the named Indian evidence requested in the question.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Use the exact Indian case studies named: Emergency sterilisations (1975–77) versus Kerala (~1990).",
          "Mention *why* the Emergency backfired and *what* drove Kerala's voluntary drop.",
          "Use contrast words ('by contrast', 'whereas') to compare the two approaches directly.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-problems-p4-q07",
        question:
          "Explain why average family size usually shrinks **on its own** as a country develops economically, contrasting a **farming society** with a **wealthy urban society**. [3 marks]",
        marks: 3,
        modelAnswer:
          "In a rural farming society with no state pensions, children are economic assets who help with farm labour and care for parents in old age, so couples want large families. As a country develops and urbanises, children shift from helpers to major expenses — requiring years of schooling, housing and childcare rather than earning wages. At the same time, girls gain education, careers and access to contraception, while better healthcare lowers child deaths, so couples naturally choose smaller families.",
        markScheme: [
          {
            point: "Farming society: children provide farm labour and old-age security where pensions are absent",
            keywords: ["farm", "labour", "pensions", "old-age", "security", "assets", "help"],
          },
          {
            point: "Wealthy urban society: children become costly (housing, school fees, years of education, childcare)",
            keywords: ["expensive", "cost", "school", "housing", "childcare", "fees"],
          },
          {
            point: "Social change: women's education, careers, contraception or lower child mortality lead couples to choose fewer children",
            keywords: ["women", "girls", "education", "career", "contraception", "healthcare"],
          },
        ],
        commonError: "Assuming family size only falls when a government passes a strict law banning large families.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Weigh the benefits and costs of children in each type of economy.",
          "Think about pensions, farm chores, schooling costs, and women's education and careers.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-problems-p4-q08",
        question:
          "Explain how China's **One-Child Policy** interacted with cultural traditions and medical technology to create a **gender imbalance**, and describe **one** social consequence of this imbalance. [4 marks]",
        marks: 4,
        modelAnswer:
          "Traditional Chinese families strongly preferred sons because boys carried on the family name and were expected to support parents in old age. When the one-child rule concentrated every hope into a single permitted birth, the spread of ultrasound scans let parents identify the baby's sex before birth and led to sex-selective abortion of female foetuses. As a result, China's sex ratio at birth climbed to about 117 boys per 100 girls in 2000 and 118 in 2010 — far above the natural level of 105 — leaving around 35 million more males than females by the 2020 census. One serious social consequence is that millions of men may never be able to marry, while some daughters born outside the rules went unregistered and lacked an official identity.",
        markScheme: [
          {
            point: "Cultural tradition: preference for sons (carry family name, care for ageing parents)",
            keywords: ["son", "family name", "care for parents", "preference", "old age"],
          },
          {
            point: "Medical technology + policy: single-child limit + ultrasound scans → sex-selective abortion",
            keywords: ["ultrasound", "scan", "sex-selective", "abortion"],
          },
          {
            point: "Data evidence: sex ratio ~117–118 boys per 100 girls (vs natural 105) or ~35 million more males (2020)",
            keywords: ["117", "118", "105", "35 million", "120"],
          },
          {
            point: "Social consequence: millions of men unable to find a wife OR unregistered children without official identity",
            keywords: ["marry", "wife", "unregistered", "identity", "wives", "single"],
          },
        ],
        commonError: "Blaming the One-Child Policy alone without explaining the role of traditional son preference and ultrasound scans, or giving no figures.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Link three pieces together: cultural tradition (why sons?), medical technology (which scan?), and strict birth limits.",
          "Include at least one census figure (117, 118, natural 105, or 35 million more males).",
          "End with a clear human consequence for adult men or unregistered children.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-problems-p4-q09",
        question:
          "**Singapore** imports more than 90% of its food yet enjoys a high standard of living at ~8,000 people per km², whereas **Niger** has only ~20 people per km² yet struggles to feed its people. Discuss how far **trade and technology** remove the risk of over-population for places like Singapore. [5 marks]",
        marks: 5,
        modelAnswer:
          "Trade and technology greatly stretch a city-state's carrying capacity. Even with almost no farmland and ~8,000 people per km², Singapore uses economic wealth to import over 90% of its food, secures water via NEWater and desalination, and houses citizens in high-rise HDB towns, achieving a high living standard. By contrast, Niger's low density (~20 per km²) cannot prevent shortages because drought, poor soils and limited farming technology keep local food output low.\n\nHowever, trade and technology do not eliminate risk altogether. Relying on overseas suppliers for over 90% of food leaves Singapore vulnerable if global trade routes are disrupted by wars, export bans or climate shocks, while desalination requires heavy energy use and ongoing wealth to maintain.\n\nOverall, trade and technology remove the *immediate* threat of over-population as long as a country stays wealthy and global supply chains stay open, but they create a hidden dependence on outside resources that requires careful planning.",
        markScheme: [
          {
            point: "How Singapore stretches carrying capacity: wealth + food imports (>90%) + technology (NEWater, desalination, HDB)",
            keywords: ["newater", "desalination", "wealth", "hdb", "stretches", "carrying capacity"],
          },
          {
            point: "Contrasts with Niger: low density still struggles due to droughts, poor soils and weak technology",
            keywords: ["drought", "poor soil", "soils", "limited technology", "struggle", "low density"],
          },
          {
            point: "Vulnerability of trade: dependence on imports means disruption (war, export bans, shocks) could cause shortages",
            keywords: ["vulnerab", "disrupt", "cut off", "trade", "war", "supply", "depend"],
          },
          {
            point: "Limits/costs of technology: desalination/imports require constant wealth, energy or maintenance",
            keywords: ["energy", "cost", "expensive", "money", "maintain", "rich"],
          },
          {
            point: "Balanced overall judgement: removes immediate risk while wealthy/connected, but does not remove vulnerability completely",
            keywords: ["overall", "however", "to some extent", "immediate", "does not eliminate", "judgement"],
          },
        ],
        commonError: "Either claiming Singapore is over-populated just because it is dense, or claiming trade makes it completely immune to global shocks.",
        difficulty: "challenge",
        guideRef: "over-under-population",
        hints: [
          "Explain how Singapore overcomes tiny land area (imports, NEWater, desalination, high-rise HDB).",
          "Contrast with Niger's resource and climate limits despite low density.",
          "Think critically: what happens if global food trade is cut off or energy gets expensive?",
          "Conclude with a clear balanced judgement ('how far').",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "population-problems-p4-q10",
        question:
          "'Voluntary family planning and girls' education are always better than strict legal limits like China's One-Child Policy.' To what extent do you agree? [6 marks]",
        marks: 6,
        modelAnswer:
          "There is a compelling case for agreeing. Voluntary approaches protect human rights and public trust while still cutting fertility sharply: India's state of Kerala reached replacement level by about 1990 through high female literacy and healthcare, Thailand cut births rapidly with voluntary family planning, and India as a whole reached a TFR of about 2.0 by 2019–21. Even inside China, fertility had already plunged from about 6 to under 3 during the 1970s under the voluntary 'Later, Longer, Fewer' campaign before 1980. Meanwhile, strict legal limits caused severe harm — forced abortions and sterilisations, a skewed sex ratio (~118 boys per 100 girls in 2010), unregistered children, the 4-2-1 burden and rapid ageing.\n\nOn the other hand, defenders of China's 1980 decision argue that voluntary change can feel too slow during an urgent crisis: with nearly 1 billion people in 1980, leaders feared rapid growth would trap the country in poverty and cause food or job shortages. Enforcing a strict limit guaranteed faster reductions, freed more investment per child (helping many urban only-child girls gain better schooling) and supported rapid economic growth.\n\nOverall, I strongly agree with the statement — although 'always' may be slightly too sweeping for moments of extreme fear in poor nations, the evidence from Kerala, Thailand and China's own 1970s drop shows voluntary education and healthcare work almost as fast without the devastating human-rights and demographic costs of coercion.",
        markScheme: [
          {
            point: "Agree — voluntary success evidence: Kerala (~1990, female literacy), Thailand, or India reaching TFR ~2.0",
            keywords: ["kerala", "thailand", "literacy", "1990", "2.0", "voluntary"],
          },
          {
            point: "Agree — China's own pre-1980 evidence: fertility already fell from ~6 to under 3 in the 1970s ('Later, Longer, Fewer')",
            keywords: ["1970s", "later, longer, fewer", "later longer fewer", "under 3", "before 1980", "already"],
          },
          {
            point: "Agree — severe costs of strict legal limits: human-rights abuses, gender imbalance (~118), 4-2-1, rapid ageing",
            keywords: ["human rights", "forced", "118", "gender", "sex ratio", "4-2-1", "unregistered"],
          },
          {
            point: "Counter-argument: strict limits worked fast in an urgent 1980 crisis (~1 billion people, food/jobs/poverty fears)",
            keywords: ["1 billion", "urgent", "faster", "poverty", "food", "jobs", "slow"],
          },
          {
            point: "Counter-argument: economic growth / more investment per child (including urban only-child girls' education)",
            keywords: ["economic growth", "investment", "urban", "girls", "schooling", "per child"],
          },
          {
            point: "Justified final judgement weighing criteria and addressing 'always' / 'to what extent'",
            keywords: ["overall", "strongly agree", "largely agree", "always", "outweigh", "judgement"],
          },
        ],
        commonError: "Writing only about China's negatives without using voluntary comparisons (Kerala, Thailand, 1970s China) or testing the absolute word 'always'.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "Challenge the word 'always' — why did China's leaders think voluntary change might be too slow in 1980?",
          "Use named voluntary case studies from the guide: Kerala, Thailand, and China's own 1970s campaign.",
          "Weigh the short-term economic/speed arguments against human-rights, gender-ratio and 4-2-1 costs.",
          "End with a clear judgement stating how far you agree and why.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
