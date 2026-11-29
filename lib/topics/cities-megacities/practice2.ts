// Cities & Megacities — Written Papers 3 and 4.
// Paper 3: threshold population & definitions, urban heat island, rural–urban fringe, cumulative causation,
//          perceived pull factors, natural increase calculations, world cities, counter-urbanisation, and SEE evaluation.
// Paper 4: settlement pyramid, SEE opportunities, Singapore 100% urban, percentage points vs % change,
//          UN megacity data & quoting rules, chain migration, LIC Burgess reversal, Dhaka vs Tokyo, 2023 country data, and 2050 outlook.
import type { Paper } from "../../types.ts";

const P3_CITY_E_TABLE = `**Resource: population growth in City E (a fictional fast-growing city) during one year.**

| Component of growth | Number of people |
|---|---|
| Total population growth | 600,000 |
| Growth from rural–urban migration | 240,000 |
| Growth from natural increase | ? |`;

const P4_MEGA_SIX_TABLE = `**Resource: six major urban agglomerations in 2018 (UN World Urbanization Prospects 2018 estimates, millions).**

| Urban agglomeration | Country | Continent | Population, 2018 (millions) |
|---|---|---|---|
| Tokyo | Japan | Asia | 37.5 |
| Delhi | India | Asia | 28.5 |
| Shanghai | China | Asia | 25.6 |
| São Paulo | Brazil | Latin America | 21.7 |
| Cairo | Egypt | Africa | 20.1 |
| Dhaka | Bangladesh | Asia | 19.6 |`;

const P4_URBAN_2023_TABLE = `**Resource: approximate percentage of population living in urban areas, 2023.**

| Country | Income group | Urban population (about, 2023) |
|---|---|---|
| Japan | HIC | 92% |
| United Kingdom | HIC | 84% |
| China | NEE | 65% |
| Nigeria | NEE | 54% |
| India | NEE | 36% |
| Niger | LIC | 17% |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "cities-megacities-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "cities-megacities-p3-q01",
        question:
          "Define **threshold population** and explain how it links to a settlement's **sphere of influence**. [2 marks]",
        marks: 2,
        modelAnswer:
          "Threshold population is the minimum number of regular customers a service needs in order to stay open. High-order services such as big hospitals and universities require hundreds of thousands of people, so they can only survive in large cities; people therefore travel long distances from surrounding areas to reach them, giving big settlements a wide sphere of influence.",
        markScheme: [
          {
            point: "Defines threshold population: minimum number of people/customers needed to keep a service open",
            keywords: ["minimum", "customers", "stay open", "survive", "support"],
          },
          {
            point: "Links to sphere of influence: high-order services sit only in large settlements, so people travel further to use them, creating a wider catchment/sphere",
            keywords: ["high-order", "travel", "further", "distances", "large", "hospital", "university"],
          },
        ],
        commonError:
          "Swapping the two definitions — threshold population is a minimum number of customers, whereas sphere of influence is the surrounding geographic area people travel from.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: [
          "Compare how many regular customers a small corner shop needs with how many a major hospital or university needs.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q02",
        question:
          "Using named examples, explain why there is no single world-wide definition of what counts as a **city** or an **urban** area. [2 marks]",
        marks: 2,
        modelAnswer:
          "Each country sets its own official population rules: Denmark counts a cluster of as few as 200 people as urban, whereas Japan requires tens of thousands of residents before a place can call itself a city. In addition, some countries base city status on history or royal status rather than size — St Davids in Wales has fewer than 2,000 residents yet is officially a city.",
        markScheme: [
          {
            point: "Different countries set different population cut-offs (e.g. Denmark 200 vs Japan tens of thousands)",
            keywords: ["denmark", "200", "japan", "own", "rules", "different", "threshold"],
          },
          {
            point: "Some places are cities because of official/royal/historic status rather than size (e.g. St Davids in Wales, <2,000 people)",
            keywords: ["st davids", "wales", "2,000", "status", "monarch", "royal", "history"],
          },
        ],
        commonError:
          "Claiming that a city is universally defined by one fixed population cut-off such as 100,000 people.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: [
          "Recall how Denmark, Japan and St Davids in Wales show that size rules and official status vary between countries.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q03",
        question:
          "Explain what the **urban heat island** effect is, what causes it, and why the temperature gap is usually clearest at **night**. [3 marks]",
        marks: 3,
        modelAnswer:
          "The urban heat island means that built-up cities are several °C warmer than the surrounding countryside. Concrete, glass, tarmac and heavy traffic absorb sunshine and release extra heat across the city. The contrast is sharpest after dark because concrete and buildings release their stored daytime heat slowly, whereas rural soil and vegetation cool down much faster.",
        markScheme: [
          {
            point: "Definition: cities are several °C warmer than the surrounding countryside",
            keywords: ["warmer", "hotter", "countryside", "rural", "several"],
          },
          {
            point: "Causes: concrete, glass, tarmac/buildings and traffic absorb or generate extra heat",
            keywords: ["concrete", "glass", "tarmac", "traffic", "absorb"],
          },
          {
            point: "Night-time explanation: urban materials release stored heat slowly after sunset while countryside cools faster",
            keywords: ["slowly", "release", "stored", "cool", "sunset", "after dark"],
          },
        ],
        commonError:
          "Defining the term without explaining *why* concrete and traffic trap heat or *why* the gap widens at night.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Start by comparing city temperatures with nearby countryside temperatures.",
          "Name the building materials and human activities that trap or add heat, then think about cooling after sunset.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q04",
        question:
          "Explain why land-hungry developments such as airports, business parks and retail parks usually locate in the **rural–urban fringe**, and outline **one** conflict or problem this creates. [3 marks]",
        marks: 3,
        modelAnswer:
          "Land values fall outwards from the city centre, so land in the rural–urban fringe is far cheaper per square metre than in the CBD or inner city. The edge also offers large plots of flat, open land with room for runways, warehouses and car parks near main roads. However, building there puts farmland and green space under pressure, and out-of-town retail parks increase car journeys, exhaust emissions and competition for traditional CBD shops.",
        markScheme: [
          {
            point: "Cheaper land than in the CBD or inner city",
            keywords: ["cheaper", "cheap", "lower land", "less expensive", "fall outwards"],
          },
          {
            point: "Plenty of open/flat space available for large sites (runways, warehouses, parking) and good road access",
            keywords: ["open", "space", "flat", "large plots", "room", "car parks", "roads"],
          },
          {
            point: "Identifies one problem/conflict (e.g. loss of farmland/green space, extra car traffic/pollution, or taking trade from CBD shops)",
            keywords: ["farmland", "green space", "pressure", "car", "emissions", "pollution", "cbd shops", "trade"],
          },
        ],
        commonError:
          "Listing features found in the rural–urban fringe without explaining *why* they locate there (cheaper land + large open plots) or forgetting the problem mark.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Think about two advantages of fringe land compared with the CBD: cost and space.",
          "For the third mark, consider what is lost when fields are paved over, or how shoppers travel to retail parks.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q05",
        question:
          "Explain what **cumulative causation** means and how this process helps turn a growing city into a megacity. [3 marks]",
        marks: 3,
        modelAnswer:
          "Cumulative causation is a self-reinforcing cycle where urban growth triggers even faster growth. As a city expands, its large market and workforce attract more factories, offices and investment, creating additional jobs. Those new jobs pull in even more rural migrants, whose spending and labour attract still more businesses, pushing the population rapidly past 10 million.",
        markScheme: [
          {
            point: "Defines cumulative causation as a self-reinforcing cycle / positive feedback loop of growth",
            keywords: ["self-reinforcing", "cycle", "feedback", "snowball", "feeds", "faster growth"],
          },
          {
            point: "Growing city attracts more businesses/investment, creating more jobs",
            keywords: ["businesses", "companies", "factories", "offices", "investment", "jobs"],
          },
          {
            point: "More jobs attract even more migrants (and customers), who in turn attract still more businesses",
            keywords: ["migrants", "attract", "more businesses", "spending", "workforce", "10 million"],
          },
        ],
        commonError:
          "Giving a one-step answer ('cities have jobs') instead of showing the repeating loop where businesses, jobs and migrants continually pull in one another.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Break the cycle into links: bigger city → what moves in next? → what does that create? → who arrives next?",
          "Make sure your explanation closes the loop back to even more businesses and growth.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q06",
        question:
          "Explain why geographers describe pull factors as often **perceived**, and describe **two** hardships newly arrived rural migrants may actually encounter in a fast-growing lower-income city. [3 marks]",
        marks: 3,
        modelAnswer:
          "Pull factors are called perceived because migrants *expect* higher wages, modern homes and a much better life before arriving, yet those hopes often fail to match reality at first. One hardship is struggling to find formal employment, leaving newcomers unemployed or doing low-paid, irregular work in the informal sector. A second hardship is high formal rent, forcing families into overcrowded informal settlements that lack clean water, sanitation and legal tenure.",
        markScheme: [
          {
            point: "Explains 'perceived': migrants imagine/expect a better life, which often differs from reality at first",
            keywords: ["expect", "hope", "imagine", "reality", "think", "believe"],
          },
          {
            point: "Hardship 1: unemployment or low-paid, insecure informal-sector work",
            keywords: ["unemployed", "unemployment", "informal sector", "informal work", "low-paid", "irregular"],
          },
          {
            point: "Hardship 2: unaffordable housing forcing newcomers into informal settlements/slums lacking clean water, sanitation or secure tenure",
            keywords: ["informal settlement", "slum", "rent", "clean water", "sanitation", "tenure", "overcrowded"],
          },
        ],
        commonError:
          "Simply listing pull factors (like jobs and hospitals) without explaining the gap between migrants' expectations and reality.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Define what 'perceived' means in everyday terms: expectation versus reality.",
          "Think about the two biggest shocks for a poor newcomer: work and housing.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q07",
        question:
          "Study the table.\n\n" +
          P3_CITY_E_TABLE +
          "\n\nCalculate the number of people and the **percentage** of City E's growth that came from **natural increase**, then explain why City E would continue growing even if rural–urban migration stopped completely. [4 marks]",
        marks: 4,
        modelAnswer:
          "Natural increase equals total growth minus migration: 600,000 − 240,000 = 360,000 people. As a share of total growth, 360,000 ÷ 600,000 × 100 = 60%. Even if nobody else migrated in, City E would keep expanding for years because most migrants who arrived earlier are young adults. They marry and start families in the city, so births continue to outnumber deaths.",
        markScheme: [
          {
            point: "Calculates natural increase = 360,000 (600,000 − 240,000)",
            keywords: ["360,000", "360000", "360 thousand"],
          },
          {
            point: "Calculates share from natural increase = 60% (360,000 ÷ 600,000 × 100)",
            keywords: ["60%", "60 percent", "0.6"],
          },
          {
            point: "Identifies age profile: migrants already in the city are mostly young adults",
            keywords: ["young", "youthful", "twenties", "working age"],
          },
          {
            point: "Links to births exceeding deaths: young adults start families so births greatly outnumber deaths",
            keywords: ["families", "children", "babies", "births", "outnumber", "deaths"],
          },
        ],
        commonError:
          "Giving 40% (the migration percentage, 240,000 ÷ 600,000) instead of 60%, or claiming growth would freeze once migration stops.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Subtract 240,000 from 600,000 first, then divide by 600,000 and multiply by 100.",
          "For the explanation, think about the age group of people who already moved into City E and what happens next.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q08",
        question:
          "Explain why **London** (about 9 million) and **Singapore** (about 6 million) are major **world cities** even though neither is a megacity, and contrast how Singapore's population changes with a fast-growing megacity such as **Dhaka**. [4 marks]",
        marks: 4,
        modelAnswer:
          "A megacity requires at least 10 million people, so London and Singapore both fall below that threshold. However, population size is not the same as global influence: both are powerful world cities acting as major centres for international finance, ports, trade and company headquarters. Because Singapore is a 100% urban city-state with no countryside inside its borders, its population changes through natural increase and international migration rather than rural–urban migration. In contrast, Dhaka lies in largely rural Bangladesh and grows rapidly through large-scale internal rural–urban migration alongside natural increase.",
        markScheme: [
          {
            point: "States megacity threshold (10 million+) so neither London nor Singapore qualifies",
            keywords: ["10 million", "threshold", "below", "under"],
          },
          {
            point: "Size ≠ importance: both are major global hubs for finance, trade, ports or business",
            keywords: ["influence", "importance", "finance", "financial", "port", "trade", "headquarters"],
          },
          {
            point: "Singapore has no countryside (100% urban city-state), so it changes through natural increase and international migration",
            keywords: ["city-state", "no countryside", "international", "100%", "natural increase"],
          },
          {
            point: "Contrasts with Dhaka: rural Bangladesh feeds large-scale internal rural–urban migration (plus natural increase)",
            keywords: ["whereas", "in contrast", "bangladesh", "rural-urban", "internal", "rural"],
          },
        ],
        commonError:
          "Calling London or Singapore megacities because they are wealthy, or forgetting to contrast *how* Singapore and Dhaka change in population.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "First state the 10 million megacity rule and explain why influence does not depend solely on headcount.",
          "Then ask: can Singapore experience internal rural–urban migration? Compare directly with Bangladesh and Dhaka.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q09",
        question:
          "Explain **four** reasons why **counter-urbanisation** has become common in high-income countries such as the **UK** since the 1960s–70s. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, high city house prices, traffic congestion and air pollution push families to look for quieter, better-value homes outside big cities. Second, wider car ownership and improved roads and railways made commuting from small towns and villages much easier. Third, fast broadband and the surge in remote working — especially after the COVID-19 pandemic — allow office staff to do city jobs from rural homes. Fourth, many older people retire to peaceful villages or coastal towns once they no longer need daily access to city workplaces.",
        markScheme: [
          {
            point: "City push factors: high house prices/rents, congestion or air pollution in big cities",
            keywords: ["house prices", "congestion", "pollution", "crowded", "expensive", "noise"],
          },
          {
            point: "Transport: car ownership and better roads/railways make commuting from small towns and villages practical",
            keywords: ["car", "roads", "motorways", "commut", "transport", "rail"],
          },
          {
            point: "Technology & remote work: fast broadband and home/remote working (expanded after COVID-19) remove the need to live near offices",
            keywords: ["broadband", "internet", "remote", "covid", "work from home", "home working"],
          },
          {
            point: "Retirement / lifestyle: people retiring to the countryside or seeking quieter surroundings and space",
            keywords: ["retir", "quieter", "peaceful", "space", "garden", "countryside"],
          },
        ],
        commonError:
          "Confusing counter-urbanisation with rural–urban migration, or listing four slight rewordings of the same reason (e.g. 'quiet', 'peaceful', 'less noise', 'calm').",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Cover four distinct angles: problems in big cities, transport, internet/working patterns, and stage of life.",
          "Mention a specific recent trend from the 2020s that made living far from an office easier.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "cities-megacities-p3-q10",
        question:
          "'Rapidly growing megacities in lower-income countries face mainly **environmental** problems, not social or economic ones.' To what extent do you agree with this statement? Use the **SEE** framework and named examples. [6 marks]",
        marks: 6,
        modelAnswer:
          "Environmental challenges are certainly severe in fast-growing lower-income megacities. Vehicle exhaust, industry, construction dust and crop burning trapped in still winter air give Delhi some of the world's worst smog, while concrete and traffic create urban heat islands and waste builds up faster than councils can clear it.\n\nHowever, social and economic problems are just as serious. Socially, UN-Habitat estimates that over 1 billion people globally live in informal settlements — such as slums in Dhaka and Lagos — lacking clean water, sanitation and secure tenure, while extreme inequality places wealthy neighbourhoods directly beside deep poverty. Economically, severe congestion wastes vast amounts of fuel and working time, high formal rents price out newcomers, and many migrants rely on irregular, low-paid informal work.\n\nMoreover, these categories overlap: Delhi's environmental air pollution triggers social health problems like asthma, and traffic jams are both an economic drag and a pollution source. Overall, I largely disagree with the statement — environmental damage is huge, but social and economic pressures are equally pressing and closely connected.",
        markScheme: [
          {
            point: "Develops an environmental problem with detail/example (e.g. Delhi's winter smog, urban heat island, waste/air pollution)",
            keywords: ["smog", "delhi", "heat island", "air pollution", "exhaust", "waste"],
          },
          {
            point: "Develops a social problem (e.g. informal settlements lacking water/sanitation, inequality, disease/asthma)",
            keywords: ["informal settlement", "slum", "sanitation", "clean water", "inequality", "asthma"],
          },
          {
            point: "Develops an economic problem (e.g. congestion wasting fuel/time, unaffordable rents, informal low-paid work)",
            keywords: ["fuel", "working time", "rent", "informal work", "low-paid", "unemploy"],
          },
          {
            point: "Explains links/interconnections between SEE impacts (e.g. smog harming health, congestion causing both cost and fumes)",
            keywords: ["overlap", "connect", "link", "health", "both", "trigger"],
          },
          {
            point: "Uses accurate named examples / facts (e.g. Delhi, Dhaka, Lagos, UN-Habitat 1 billion)",
            keywords: ["dhaka", "lagos", "1 billion", "un-habitat", "delhi"],
          },
          {
            point: "Clear, justified evaluative judgement ('largely disagree' / 'only partly agree' because all three SEE dimensions matter equally)",
            keywords: ["overall", "disagree", "partly agree", "equally", "judgement", "on balance"],
          },
        ],
        commonError:
          "Writing only about air pollution or forgetting to weigh social and economic challenges against environmental ones before giving a clear judgement.",
        difficulty: "challenge",
        guideRef: "characteristics-of-cities",
        hints: [
          "Structure three short paragraphs: Environmental (agree side), Social & Economic (disagree side), then links + Overall judgement.",
          "Include named cities such as Delhi, Dhaka or Lagos and the UN-Habitat slum figure.",
          "Show how one issue — such as smog or traffic jams — crosses between SEE categories.",
        ],
        strategy: "Weigh both sides then judge",
        solutions: [
          {
            label: "Disagree — all three SEE challenges are equally severe and linked",
            steps: [
              "Environmental: Delhi's winter smog, urban heat island and uncollected waste.",
              "Social & economic: >1 billion in informal settlements worldwide (e.g. Dhaka, Lagos), stark inequality, lost time/fuel from congestion, unaffordable rents.",
              "Judgement: disagree, because social, economic and environmental problems reinforce each other.",
            ],
          },
          {
            label: "Partly agree — environmental hazards hit every resident, including the rich",
            steps: [
              "Unlike housing shortages, severe smog (e.g. Delhi) and heat islands affect the whole metropolitan area at once.",
              "Yet poverty, informal housing and congestion remain massive economic and social barriers.",
              "Judgement: partly agree on wide reach, but social and economic crises are equally urgent.",
            ],
          },
        ],
      },
    ],
  },
  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "cities-megacities-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "cities-megacities-p4-q01",
        question:
          "Explain why geographers draw the **settlement hierarchy** as a **pyramid** rather than a rectangle. [2 marks]",
        marks: 2,
        modelAnswer:
          "The width of each layer represents how many settlements exist at that level: there are huge numbers of tiny hamlets and villages at the wide base, and very few conurbations or megacities at the narrow top. That happens because a country's population can only meet the high threshold needed to support a few giant centres, whereas plenty of room and customers exist for thousands of small places offering basic services.",
        markScheme: [
          {
            point: "Many small settlements (hamlets/villages) at the bottom and far fewer large ones (cities/megacities) at each step up",
            keywords: ["many", "fewer", "hamlets", "villages", "base", "narrow", "top"],
          },
          {
            point: "Links to threshold population / population capacity: only enough people to support a few giant centres with high-order services",
            keywords: ["threshold", "support", "high-order", "customers", "services", "basic"],
          },
        ],
        commonError:
          "Saying the top is narrower because cities are smaller in population — in fact, the top has the *biggest* populations, just the *fewest* settlements.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: [
          "Check what gets *smaller* as you go up the pyramid: population size, or the *number of settlements*?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q02",
        question:
          "Using the **SEE** framework, explain **one economic opportunity** and **one social opportunity** that attract people to large cities. [2 marks]",
        marks: 2,
        modelAnswer:
          "Economically, offices, factories, ports and shops cluster together in cities, offering a much wider choice of jobs and higher average wages than rural farming. Socially, cities concentrate hospitals, universities, specialist schools, museums and sports venues, giving families better access to healthcare, education and culture.",
        markScheme: [
          {
            point: "Economic opportunity explained: clustering of businesses/factories/offices provides more jobs and higher wages",
            keywords: ["jobs", "wages", "cluster", "businesses", "offices", "factories", "ports"],
          },
          {
            point: "Social opportunity explained: concentrated hospitals, universities, schools, culture or public transport improve health/education/quality of life",
            keywords: ["hospitals", "universities", "schools", "healthcare", "education", "museums", "culture"],
          },
        ],
        commonError:
          "Naming two economic benefits (e.g. 'more jobs' and 'higher pay') instead of one economic and one social benefit.",
        difficulty: "warmup",
        guideRef: "characteristics-of-cities",
        hints: [
          "Match Economic with money, work and business, and Social with health, education and community life.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q03",
        question:
          "A student claims: *'Singapore is 100% urban, so there cannot be any forests, parks or farms anywhere on the island.'* Explain why the student is mistaken, using specific facts about **Singapore**. [3 marks]",
        marks: 3,
        modelAnswer:
          "The percentage urban formula measures the proportion of *people* living in urban areas, not the percentage of land covered by concrete and buildings. Singapore is counted as 100% urban because it is a city-state — about 6 million people (2024) on roughly 735 km² — where every resident is classed as urban. Even so, large parts of the island remain green or unbuilt, including the Bukit Timah and Central Catchment nature reserves, reservoirs, the rustic island of Pulau Ubin, and farms around Lim Chu Kang.",
        markScheme: [
          {
            point: "Clarifies that % urban counts *people* (residents), not land covered by concrete/buildings",
            keywords: ["people", "residents", "proportion", "not land", "not the percentage of land", "concrete"],
          },
          {
            point: "Explains Singapore's status as a city-state (~6 million people on ~735 km²) where the whole country is one urban area",
            keywords: ["city-state", "6 million", "735", "whole country", "one city"],
          },
          {
            point: "Names real green/unbuilt spaces in Singapore (e.g. Bukit Timah, Central Catchment, reservoirs, Pulau Ubin, Lim Chu Kang farms)",
            keywords: ["bukit timah", "central catchment", "pulau ubin", "lim chu kang", "reservoirs", "nature reserves"],
          },
        ],
        commonError:
          "Agreeing with the student or saying 'Singapore has parks' without explaining the crucial difference between measuring *people* versus *land area*.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Look at the formula `% urban = urban population ÷ total population × 100` — what is being counted?",
          "Name at least two real nature reserves, islands or farming areas inside Singapore.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q04",
        question:
          "The world's urban share grew from about **30%** in 1950 to about **57%** in 2023. A student writes: *'The urban share increased by 27%.'* Explain why the student's wording is wrong and calculate the true **percentage increase**. [3 marks]",
        marks: 3,
        modelAnswer:
          "Subtracting 30% from 57% gives a rise of 27 **percentage points**, not 27% — saying '27%' is wrong because 27% of 30 is only about 8. To find the real percentage increase, divide the change by the original 1950 value: 27 ÷ 30 × 100. That equals **90%**, showing that the world's urban share nearly doubled between 1950 and 2023.",
        markScheme: [
          {
            point: "Identifies the unit error: 57 − 30 = 27 percentage points (not 27%)",
            keywords: ["percentage points", "27 percentage", "unit", "not 27%"],
          },
          {
            point: "Shows correct % change method dividing change (27) by the original/old value (30)",
            keywords: ["27 ÷ 30", "27 / 30", "original", "old value", "divide by 30"],
          },
          {
            point: "Gives the accurate relative increase: 90% (nearly doubled)",
            keywords: ["90%", "90 percent", "nearly doubled"],
          },
        ],
        commonError:
          "Dividing 27 by the *new* value (57) to get 47%, instead of always dividing by the *original* value (30).",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "What is the proper unit when you subtract one percentage from another?",
          "Apply `(new − old) ÷ old × 100` using 30 as the old value.",
        ],
        strategy: "Sense check your answer",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q05",
        question:
          "Study the table.\n\n" +
          P4_MEGA_SIX_TABLE +
          "\n\nDescribe **two** clear patterns shown in the table (using figures), and explain why exam answers quoting city populations should always include **'about'**, a **year** and a **source**. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, Asian megacities dominate the largest rankings: four of the six — including the top three, Tokyo (37.5 million), Delhi (28.5 million) and Shanghai (25.6 million) — are in Asia. Second, Tokyo is dramatically larger than the lower-ranked cities, holding 17.4 million more people than Cairo (20.1 million) and 17.9 million more than Dhaka (19.6 million), and all six are at least about double the 10 million threshold (even the smallest, Dhaka, has 19.6 million). Exam answers must include 'about', a year and a source because city populations change constantly and totals depend on where boundaries are drawn — for example, a newer UN 2025 boundary method put Jakarta first ahead of Tokyo.",
        markScheme: [
          {
            point: "Pattern 1 with figures (e.g. Asia dominates — 4 of 6 / top 3: Tokyo 37.5M, Delhi 28.5M, Shanghai 25.6M)",
            keywords: ["four", "top three", "37.5", "28.5", "25.6", "dominate"],
          },
          {
            point: "Pattern 2 with figures (e.g. wide gap — Tokyo has 17.4M more than Cairo / 17.9M more than Dhaka, or all exceed 19 million across three continents)",
            keywords: ["17.4", "17.9", "20.1", "19.6", "double", "nearly double", "gap"],
          },
          {
            point: "Explains quoting rule: populations shift over time and depend on how boundaries are drawn (different methods/years give different totals)",
            keywords: ["change", "boundar", "method", "jakarta", "2025", "estimate", "depend"],
          },
        ],
        commonError:
          "Describing patterns without quoting any numbers from the table, or forgetting to mention boundary definitions when explaining why the source and year matter.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Look at which continent appears most often at the top, and compare the biggest figure with the smallest.",
          "Remember why UN 2018 and UN 2025 lists disagree about the world's largest city.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q06",
        question:
          "Explain how **chain migration** works and identify **two obstacles** that can prevent rural families from moving to a city even when push and pull factors are strong. [3 marks]",
        marks: 3,
        modelAnswer:
          "In chain migration, pioneers who settle in a city send news, advice and money back to their home village, which lowers the risk and encourages younger relatives and friends to follow them into the same city. Even when city wages look attractive, one major obstacle is the financial cost of the journey and setting up in a new place, which very poor families cannot afford. A second obstacle is the personal tie of leaving behind elderly family members, one's home and family farmland.",
        markScheme: [
          {
            point: "Explains chain migration: settled migrants send news/money home, encouraging relatives/friends to follow",
            keywords: ["news", "money", "relatives", "friends", "follow", "encourage"],
          },
          {
            point: "Obstacle 1: financial cost of travel/journey or moving expenses",
            keywords: ["cost", "journey", "travel", "fare", "afford", "expensive"],
          },
          {
            point: "Obstacle 2: emotional or practical ties — leaving family, home or farmland behind",
            keywords: ["leaving", "family", "home", "land", "farmland", "ties"],
          },
        ],
        commonError:
          "Confusing intervening obstacles (which hold people back) with push factors (which drive people to leave the village).",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Think about how a cousin already working in Delhi or Dhaka makes the move easier for the next person.",
          "Recall the two obstacles shown at the bottom of a push–pull migration diagram.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q07",
        question:
          "Explain why land-use zones in many **lower-income cities** partly **reverse** Ernest Burgess's 1925 concentric model, with wealthy residents near the centre and the poorest newcomers on the outer edge. [4 marks]",
        marks: 4,
        modelAnswer:
          "In Burgess's 1925 Chicago model, older, poorer housing sits in the inner city while wealthier families move outwards to spacious suburbs with gardens. In many lower-income cities, however, roads are severely congested and reliable public transport is limited, making long commutes from the edge slow and costly. Wealthy households therefore pay high land prices near the centre to stay close to jobs, piped water, electricity, good schools and hospitals. Meanwhile, poor rural migrants cannot afford central rents and settle on cheaper or unused open land at the outer edge, creating sprawling informal settlements.",
        markScheme: [
          {
            point: "Contrasts with Burgess's model (poorer dense inner city, wealthier outer suburbs)",
            keywords: ["chicago", "inner city", "suburbs", "gardens", "outwards"],
          },
          {
            point: "Transport/commuting factor: congested roads and limited public transport make long outer commutes slow or expensive",
            keywords: ["congested", "public transport", "commut", "roads", "slow"],
          },
          {
            point: "Wealthy near centre: richer households pay high central prices to stay close to jobs, services and piped utilities",
            keywords: ["close to jobs", "high land", "services", "piped", "central", "pay"],
          },
          {
            point: "Poor on outer edge: low-income migrants cannot afford central rents and build informal settlements on cheaper/unused edge land",
            keywords: ["cannot afford", "unused", "cheaper", "informal settlement", "slum", "rents"],
          },
        ],
        commonError:
          "Describing the classic Burgess rings for the UK or USA without explaining *why* transport and land prices flip the pattern in lower-income cities.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Start by stating where rich and poor live in the classic 1925 Burgess model.",
          "Now think about transport and land prices in a rapidly growing lower-income city: who can afford to live close to jobs and utilities, and where is open land left?",
        ],
        strategy: "Apply a model to a new place",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q08",
        question:
          "Explain why **Dhaka** is growing rapidly while **Tokyo** is projected to shrink slightly, referring to **both** rural–urban migration and natural increase. [4 marks]",
        marks: 4,
        modelAnswer:
          "Dhaka grows rapidly through heavy rural–urban migration because much of Bangladesh is still rural: floods, river erosion and rural poverty push villagers off farms, while Dhaka's garment industry pulls workers in. Because Bangladesh also has a young population and most migrants are young adults, births in Dhaka far outnumber deaths, creating high natural increase. By contrast, Japan industrialised much earlier and is already about 92% urban, leaving almost no rural reservoir of migrants to feed Tokyo. On top of that, Japan's population is ageing with low birth rates, so natural increase has stalled and the UN expects Tokyo to shrink slightly.",
        markScheme: [
          {
            point: "Dhaka migration: largely rural Bangladesh; rural pushes (floods, river erosion, poverty) and city pulls (garment industry jobs)",
            keywords: ["bangladesh", "floods", "erosion", "poverty", "garment", "rural"],
          },
          {
            point: "Dhaka natural increase: young population / young migrants start families → births greatly exceed deaths",
            keywords: ["young", "births", "outnumber", "exceed", "families"],
          },
          {
            point: "Tokyo migration: Japan is already ~92% urban (industrialised earlier), so its rural reservoir of migrants is used up",
            keywords: ["92%", "already", "reservoir", "industrialised", "few rural"],
          },
          {
            point: "Tokyo natural increase: Japan's population is ageing with low birth rates → stalled growth / slight decline",
            keywords: ["ageing", "aging", "low birth", "stalled", "shrink", "decline"],
          },
        ],
        commonError:
          "Explaining only migration for both cities and forgetting to contrast Bangladesh's young population with Japan's ageing population.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Use a 2×2 grid: Dhaka (migration + natural increase) versus Tokyo (migration + natural increase).",
          "Mention Bangladesh's rural hazards and garment jobs, and Japan's 92% urban share and ageing population.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q09",
        question:
          "Study the table.\n\n" +
          P4_URBAN_2023_TABLE +
          "\n\nDescribe the relationship between **income group** and **urban share**, using figures from the table, and explain why **India** still has far more urban residents than the **United Kingdom** despite having a much lower percentage urban. [4 marks]",
        marks: 4,
        modelAnswer:
          "Higher-income countries have much higher urban shares than lower-income countries: HICs sit at the top (Japan 92% and the UK 84%), NEEs occupy the middle range (China 65%, Nigeria 54% and India 36%), and the LIC (Niger) is lowest at just 17% — a 67 percentage-point gap below the UK. However, a percentage shows only a *proportion*, not the absolute number of city dwellers. Because India's total population is vastly bigger than the UK's (well over 1 billion people), 36% of India equals hundreds of millions of urban residents — many times larger than the UK's entire population.",
        markScheme: [
          {
            point: "Describes clear positive relationship: HICs highest urban share, NEEs in the middle, LICs lowest",
            keywords: ["hic", "nee", "lic", "highest", "lowest", "middle", "higher-income"],
          },
          {
            point: "Quotes accurate paired figures from the table (e.g. Japan 92% / UK 84% vs Niger 17% / India 36%)",
            keywords: ["92%", "84%", "65%", "54%", "36%", "17%", "67"],
          },
          {
            point: "Distinguishes percentage (proportion/share) from total headcount (number of people)",
            keywords: ["proportion", "share", "not the", "absolute", "number of", "headcount"],
          },
          {
            point: "Applies to India vs UK: India's vastly larger total population (>1 billion) means 36% is hundreds of millions of urban dwellers",
            keywords: ["billion", "total population", "hundreds of millions", "vastly", "much bigger", "entire"],
          },
        ],
        commonError:
          "Reading India's 36% as meaning 'fewer urban people than the UK's 84%' — confusing a percentage with a total count.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Group the table by HIC, NEE and LIC first and quote specific percentages.",
          "Then remember what a percentage hides: the *total population* of each country!",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "cities-megacities-p4-q10",
        question:
          "'The world's projected shift to about **43 megacities by 2030** and about **68% urban by 2050** is mostly an opportunity, not a crisis.' Discuss this view, referring to both **high-income** and **lower-income** cities. [6 marks]",
        marks: 6,
        modelAnswer:
          "Rapid urbanisation offers major opportunities. Clustering businesses, ports and workers drives economic growth, creating jobs and higher wages — for example, Dhaka's garment industry lifts many rural migrants' incomes. High population density also makes high-order services (hospitals, universities) and efficient mass public transport viable, as seen in Singapore's MRT and Tokyo's rail network, reducing travel costs and emissions per passenger.\n\nYet the 2050 shift also risks deep crises, especially in fast-growing lower-income and NEE megacities such as Dhaka, Lagos, Delhi and Kinshasa. When newcomers arrive faster than governments can build homes, pipes and drains, informal settlements expand — UN-Habitat already estimates over 1 billion people worldwide live in slums without clean water or sanitation. Rapid, unplanned growth also worsens traffic congestion, Delhi's severe winter smog, urban heat islands and stark inequality between rich and poor.\n\nThe contrast between high-income and lower-income cities is decisive: wealthy, well-planned cities like Singapore (using self-contained HDB new towns around Raffles Place and Marina Bay) or slow-growing Tokyo can absorb high density cleanly, whereas LIC and NEE megacities face huge inflows with limited funds. Overall, whether a 68% urban world becomes an opportunity or a crisis depends not on city size alone, but on investment, planning and governance.",
        markScheme: [
          {
            point: "Opportunity 1 (economic): clustering of businesses creates jobs, higher wages and development (e.g. Dhaka's garment industry)",
            keywords: ["jobs", "wages", "cluster", "garment", "economic growth", "incomes"],
          },
          {
            point: "Opportunity 2 (services/transport): density supports hospitals, universities and efficient public transport (e.g. Singapore's MRT, Tokyo's rail)",
            keywords: ["mrt", "rail", "public transport", "hospitals", "universities", "density"],
          },
          {
            point: "Crisis 1 (housing/infrastructure): rapid growth outpaces homes and services, expanding informal settlements (>1 billion worldwide, lacking water/sanitation)",
            keywords: ["informal settlement", "slum", "1 billion", "clean water", "sanitation", "outpace"],
          },
          {
            point: "Crisis 2 (environment/inequality): congestion, severe air pollution (e.g. Delhi's winter smog), urban heat island or sharp inequality",
            keywords: ["smog", "delhi", "congestion", "heat island", "inequality", "pollution"],
          },
          {
            point: "Explicit HIC vs LIC/NEE contrast with examples (e.g. planned Singapore HDB towns / slow-growing Tokyo vs fast-growing Dhaka / Lagos / Kinshasa)",
            keywords: ["hdb", "singapore", "tokyo", "lagos", "kinshasa", "contrast", "planned"],
          },
          {
            point: "Justified balanced judgement (opportunity vs crisis depends on planning, investment and governance, not size alone)",
            keywords: ["overall", "depends", "planning", "investment", "governance", "management", "balance"],
          },
        ],
        commonError:
          "Arguing only one side (all positive or all doom) or forgetting to compare well-funded high-income cities with rapidly growing lower-income megacities.",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "Balance two developed opportunities (jobs + dense services/transport) against two developed crises (slums/infrastructure + pollution/congestion).",
          "Explicitly compare HIC examples (Singapore, Tokyo) with fast-growing LIC/NEE examples (Dhaka, Delhi, Lagos, Kinshasa).",
          "End with 'Overall…' explaining what decides whether 2050 is an opportunity or a crisis.",
        ],
        strategy: "Weigh both sides then judge",
        solutions: [
          {
            label: "Mostly an opportunity — if managed with planning and public transport",
            steps: [
              "Urban clustering boosts jobs, wages, education and healthcare.",
              "High density supports MRT/rail systems like Singapore and Tokyo, lowering per-person land and transport footprints.",
              "Conclusion: growth is an opportunity when cities invest ahead of demand.",
            ],
          },
          {
            label: "Risk of crisis in fast-growing LICs/NEEs without major investment",
            steps: [
              "Most of the 10 new megacities by 2030 and urban growth to 2050 will happen in Asia and Africa.",
              "Slums (>1 billion globally), winter smog (Delhi) and severe inequality worsen where funding lags.",
              "Conclusion: whether 2050 is opportunity or crisis depends on wealth, planning and governance.",
            ],
          },
        ],
      },
    ],
  },
];
