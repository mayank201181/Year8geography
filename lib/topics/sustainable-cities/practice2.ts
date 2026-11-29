// Sustainable Cities of the Future — Written Papers 3 and 4.
// Paper 3: urban global impact, Marina Barrage, ecological credit, COE, Las Vegas water loop, Vauban, HDB/City in Nature, Clark County growth, compact city and urban motorways.
// Paper 4: Venn overlaps, Curitiba schemes, footprint fairness maths, Green Plan 2030, third straw critique, Copenhagen 2025 lesson, misconception audit, desert % reduction, eco-city rubric upgrade and retrofitting vs new-builds.
import type { Paper } from "../../types.ts";

const CLARK_COUNTY_TABLE = `| Year | Approximate population (US Census) |
|---|---|
| 1970 | 270,000 |
| 1990 | 740,000 |
| 2000 | 1,380,000 |
| 2010 | 1,950,000 |
| 2020 | 2,270,000 |`;

const TEAM_HORIZON_TABLE = `| Criterion | Score (out of 3) |
|---|---|
| Transport | 3 |
| Energy | 2 |
| Water | 1 |
| Waste | 1 |
| Housing | 3 |
| Green space | 2 |
| Community | 2 |
| Economy | 1 |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "sustainable-cities-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "sustainable-cities-p3-q01",
        difficulty: "warmup",
        guideRef: "what-is-sustainable",
        question:
          "Explain why cities are central to solving global sustainability problems, using **two** pieces of geographical evidence. [2 marks]",
        marks: 2,
        modelAnswer:
          "First, more than half of humanity — about 57% in 2023 — lives in urban areas, and that share continues to climb, so urban choices shape billions of lives. Second, even though cities occupy roughly 2–3% of Earth's land, UN estimates show they consume most global energy and emit roughly 70% of the world's carbon dioxide, meaning greener urban planning tackles a massive share of climate change at once.",
        markScheme: [
          {
            point: "Over half / about 57% of the world's population lived in urban areas (2023) and the share is rising",
            keywords: ["57", "more than half", "over half", "urban areas", "billions"],
          },
          {
            point: "Despite covering only ~2–3% of land, cities use most global energy and produce roughly 70% of CO₂ emissions",
            keywords: ["70", "2–3", "2-3", "carbon dioxide", "energy", "emissions"],
          },
        ],
        commonError: "Stating vaguely that 'cities are big and polluted' without citing the population share (~57%) or emissions share (~70%).",
        hints: ["Include figures for the share of people living in cities and the share of global carbon dioxide emissions cities produce."],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q02",
        difficulty: "warmup",
        guideRef: "singapore-success",
        question:
          "Explain how **Marina Barrage** (opened in 2008) contributes to Singapore's sustainability in **two** ways. [2 marks]",
        marks: 2,
        modelAnswer:
          "First, damming the Marina Channel created a freshwater reservoir right in the city centre, boosting Singapore's local catchment tap so less rainwater runs unused into the sea. Second, the barrage acts as a tidal barrier that helps prevent flooding across low-lying parts of the city during heavy tropical storms.",
        markScheme: [
          {
            point: "Created a city-centre freshwater reservoir, increasing local catchment water supply",
            keywords: ["reservoir", "freshwater", "catchment", "marina channel", "rainwater"],
          },
          {
            point: "Helps prevent flooding in low-lying urban areas",
            keywords: ["flood", "flooding", "low-lying", "barrier", "storms"],
          },
        ],
        commonError: "Claiming Marina Barrage is a desalination plant or NEWater facility — it collects rain as part of the local catchment tap and controls floods.",
        hints: ["Think of one water-supply benefit and one weather-hazard benefit of damming a coastal channel."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q03",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        question:
          "Explain what geographers mean when they say humanity is living on **ecological credit**, using the terms **ecological footprint** and **biocapacity**. [3 marks]",
        marks: 3,
        modelAnswer:
          "An ecological footprint is the productive land and sea area (in global hectares per person) required to supply everything people consume and absorb their waste, including carbon dioxide. Biocapacity is the amount of resources Earth can naturally renew each year, roughly 1.5–1.6 gha per person. Because humanity currently uses roughly 1.7 Earths' worth of resources annually — catching fish faster than they breed, cutting trees faster than they regrow and releasing more CO₂ than nature absorbs — we are overshooting renewal rates and passing a shrinking natural stock to future generations.",
        markScheme: [
          {
            point: "Defines ecological footprint (area of productive land and sea to supply resources and absorb waste, in gha/person)",
            keywords: ["productive land", "land and sea", "absorb", "global hectares", "gha"],
          },
          {
            point: "Defines biocapacity (what Earth can renew each year, roughly 1.5–1.6 gha per person)",
            keywords: ["renew", "1.5", "1.6", "regenerate", "each year"],
          },
          {
            point: "Explains overshoot (~1.7 Earths): using resources / emitting CO₂ faster than nature replaces them, harming future generations",
            keywords: ["1.7", "faster", "overshoot", "regrow", "breed", "shrinking", "future generations"],
          },
        ],
        commonError: "Confusing ecological footprint with carbon footprint alone, or omitting the contrast between demand (footprint) and renewal rate (biocapacity).",
        hints: [
          "Define both key terms accurately, including the unit (gha per person) or approximate global figure.",
          "Explain why using roughly 1.7 Earths each year works like dipping into savings.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q04",
        difficulty: "core",
        guideRef: "singapore-success",
        question:
          "Explain how Singapore's **Certificate of Entitlement (COE)** system limits traffic congestion and supports sustainable urban travel. [3 marks]",
        marks: 3,
        modelAnswer:
          "Before buying a car in Singapore, a resident must win a 10-year Certificate of Entitlement through a competitive bidding auction. Because the government caps how many COEs are issued, prices rise very high — often above S$100,000 in recent years — which puts a clear limit on total car ownership and keeps roads less crowded. The funds and road space saved are channelled into a fast, affordable MRT and bus network so most people travel cleanly without needing a private vehicle.",
        markScheme: [
          {
            point: "Drivers must win a limited 10-year COE by bidding before owning a car, making ownership very expensive (often over S$100,000)",
            keywords: ["10-year", "10 year", "bidding", "auction", "limited", "100,000", "expensive"],
          },
          {
            point: "High cost and capped supply restrict total car numbers, keeping roads less congested",
            keywords: ["fewer cars", "ownership", "crowded", "cap", "limit", "less congested"],
          },
          {
            point: "Money and road space support a fast, affordable MRT and bus network",
            keywords: ["mrt", "bus", "public transport", "affordable", "network", "space"],
          },
        ],
        commonError: "Mixing up COE with ERP — COE controls *owning* a car for 10 years, whereas ERP charges drivers at gantries for *using* busy roads at peak times.",
        hints: [
          "Explain how a COE is obtained, how long it lasts, and why its price gets so high.",
          "Link fewer private cars to the alternative transport network Singapore invests in.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q05",
        difficulty: "core",
        guideRef: "las-vegas",
        question:
          "Explain how **return-flow credits** and **xeriscaping** work together to help Las Vegas reduce its net use of Colorado River water. [3 marks]",
        marks: 3,
        modelAnswer:
          "Almost all indoor wastewater from showers, sinks and toilets travels inside covered sewers out of the sun, gets cleaned at treatment works and flows back into Lake Mead via the Las Vegas Wash, earning return-flow credits so SNWA can withdraw that water again. By contrast, outdoor water sprayed on lawns evaporates rapidly in Mojave Desert temperatures above 40 °C or soaks away and is permanently lost. By paying residents rebates to adopt xeriscaping — replacing thirsty grass with drought-tolerant desert plants and drip irrigation — Las Vegas slashes the unrecoverable outdoor loss while continuing to recycle indoor supply.",
        markScheme: [
          {
            point: "Indoor water is piped to treatment works and returned to Lake Mead (via Las Vegas Wash), earning credits so it can be reused",
            keywords: ["indoor", "treated", "cleaned", "lake mead", "wash", "reused", "withdraw"],
          },
          {
            point: "Outdoor water evaporates in the hot dry Mojave climate (>40 °C) or soaks away and is lost permanently",
            keywords: ["outdoor", "evaporates", "evaporation", "40", "lost", "mojave"],
          },
          {
            point: "Xeriscaping replaces lawns with drought-tolerant desert plants / drip irrigation (encouraged by rebates), cutting unrecoverable outdoor water loss",
            keywords: ["lawns", "grass", "desert plants", "drought-tolerant", "rebates", "drip"],
          },
        ],
        commonError: "Describing xeriscaping and indoor recycling separately without explaining *why* cutting outdoor evaporation is essential alongside indoor reuse.",
        hints: [
          "Contrast what happens to water inside pipes indoors versus water sprayed onto grass in 40 °C desert air.",
          "Define xeriscaping clearly and mention how SNWA encourages homeowners to switch.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q06",
        difficulty: "core",
        guideRef: "eco-city-design",
        question:
          "Explain how **Vauban** in Freiburg (Germany) combines **housing**, **energy** and **transport** planning to keep its ecological footprint small. [3 marks]",
        marks: 3,
        modelAnswer:
          "For housing and land use, Vauban was built from the late 1990s on former army barracks — a brownfield site — housing around 5,000 people without destroying greenfield countryside. For energy, many dwellings meet super-insulated 'Passivhaus' standards and feature rooftop solar panels, with some solar homes generating more electricity than they consume. For transport, car owners park in shared garages at the district edge so residential streets stay safe for children, while a tram links Vauban directly to Freiburg's city centre.",
        markScheme: [
          {
            point: "Housing/land: built on former army barracks (brownfield site) for ~5,000 people, protecting greenfield land",
            keywords: ["barracks", "brownfield", "5,000", "greenfield", "reused"],
          },
          {
            point: "Energy: low-energy 'Passivhaus' homes and rooftop solar panels (some producing more energy than they use)",
            keywords: ["passivhaus", "solar", "insulated", "more energy", "more electricity", "low-energy"],
          },
          {
            point: "Transport: cars parked in garages at the edge (safe streets for children) and a tram link to the city centre",
            keywords: ["garages", "edge", "tram", "safe", "children", "car-free"],
          },
        ],
        commonError: "Saying Vauban bans cars completely — residents may own cars, but they park in edge garages so local streets stay largely car-free.",
        hints: [
          "Give one specific detail from Vauban for each of the three bold words: housing (site type), energy (building standard), transport (parking and transit).",
          "Recall what stood on Vauban's land before the late 1990s.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q07",
        difficulty: "core",
        guideRef: "singapore-success",
        question:
          "Explain how Singapore's **HDB new towns** and **City in Nature** strategy support **both** the social and environmental pillars of sustainability. [4 marks]",
        marks: 4,
        modelAnswer:
          "Socially, around 80% of Singapore residents live in HDB flats — most owning their home — in planned towns with schools, clinics and hawker centres nearby, ensuring fair access to decent housing and community services. Environmentally, compact high-rise towns built around MRT stations shorten journeys, reduce car emissions and save scarce land on the 735 km² island. Under City in Nature, over 300 km of park connectors, skyrise greenery and Gardens by the Bay cool urban streets and create wildlife corridors across a dense city (environmental). Those green paths and parks also give residents safe, free spaces to walk, cycle, exercise and meet neighbours (social).",
        markScheme: [
          {
            point: "HDB social benefit: affordable public flats (~80% of residents, mostly homeowners) with schools, clinics and hawker centres close by",
            keywords: ["80", "affordable", "own", "schools", "clinics", "hawker", "services"],
          },
          {
            point: "HDB environmental benefit: compact high-rise layout near MRT stations cuts car travel/emissions and saves land",
            keywords: ["high-rise", "compact", "mrt", "saves land", "save scarce land", "emissions", "shorter"],
          },
          {
            point: "City in Nature environmental benefit: >300 km park connectors / skyrise greenery / Gardens by the Bay cool streets and support wildlife",
            keywords: ["300", "park connectors", "skyrise", "gardens by the bay", "cool", "wildlife"],
          },
          {
            point: "City in Nature social benefit: safe green corridors and parks improve health, exercise and community life",
            keywords: ["health", "exercise", "walk", "cycle", "neighbours", "community"],
          },
        ],
        commonError: "Treating HDB as purely social and City in Nature as purely environmental — both strategies deliver benefits across both pillars.",
        hints: [
          "Cover two points for HDB new towns (one social, one environmental) and two points for City in Nature (one environmental, one social).",
          "Include specific facts: ~80% of residents, MRT stations, >300 km of park connectors, skyrise greenery.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q08",
        difficulty: "core",
        guideRef: "las-vegas",
        question: `Study the table showing the approximate population of Clark County (the Las Vegas area).\n\n${CLARK_COUNTY_TABLE}\n\n**Describe** the pattern of population growth from 1970 to 2020 and **explain two** reasons why this rapid growth happened. [4 marks]`,
        marks: 4,
        modelAnswer:
          "Overall, Clark County's population grew rapidly and continuously from about 270,000 in 1970 to about 2,270,000 in 2020 — more than an eight-fold rise over fifty years. Growth was fastest between 1990 and 2000, when roughly 640,000 people were added, before slowing to an addition of about 320,000 between 2010 and 2020. One key reason was strong job growth in tourism and casinos, with Las Vegas attracting around 40 million visitors a year. A second reason was Nevada's cheap desert land for low-density suburban housing alongside having no state income tax, pulling in workers and families.",
        markScheme: [
          {
            point: "Describes overall trend with start and end figures (~270,000 in 1970 to ~2,270,000 in 2020, >8× rise)",
            keywords: ["270,000", "2,270,000", "2.27", "eight", "8", "grew", "continuously"],
          },
          {
            point: "Notes a change in rate / peak decade (e.g. biggest jump 1990–2000 of ~640,000; slowed 2010–2020 to ~320,000)",
            keywords: ["640,000", "320,000", "fastest", "slowed", "slowing", "1990", "570,000"],
          },
          {
            point: "Explanation 1: employment opportunities in tourism and casinos (~40 million visitors/year)",
            keywords: ["tourism", "casinos", "jobs", "40 million", "hotels"],
          },
          {
            point: "Explanation 2: cheap desert land for suburbs and/or no state income tax in Nevada",
            keywords: ["cheap land", "cheap desert land", "income tax", "no state income", "suburbs"],
          },
        ],
        commonError: "Describing the numbers only (missing the 'explain two reasons' half of the question) or quoting the 2020 figure without noting how the pace of growth changed.",
        hints: [
          "Split your answer cleanly: two marks for describing the table (overall trend + figures + rate change) and two marks for explaining pull factors.",
          "Recall the three pull factors listed in the Las Vegas section: jobs, land cost and state tax.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q09",
        difficulty: "challenge",
        guideRef: "eco-city-design",
        question:
          "A Year 8 student claims: *\"Covering every rooftop with solar panels is the surest way to win the inter-class eco-city competition.\"* **Evaluate** this claim using the competition criteria and the idea of a **compact city**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Covering roofs with solar panels does help a team score well on the Energy criterion by generating clean electricity and cutting fossil-fuel emissions. However, the claim is flawed because judges mark designs across all eight criteria (Transport, Energy, Water, Waste, Housing, Green space, Community and Economy) out of 24, so a design strong only on Energy can still fail badly if it relies on cars, wastes water or lacks affordable homes. In a compact city, joined-up features multiply the benefits: placing homes, schools and shops near tram or BRT stops cuts car journeys, freeing parking and road land for cooling parks and flood-soaking wetlands, while good building insulation lowers energy demand so solar panels go further. Overall, I mostly disagree: solar panels are valuable, but a balanced, interconnected compact design across all eight criteria is what wins.",
        markScheme: [
          {
            point: "Acknowledges strength: solar roofs cut fossil-fuel emissions and earn marks on the Energy criterion",
            keywords: ["energy", "renewable", "emissions", "clean electricity", "fossil"],
          },
          {
            point: "Critiques single-feature focus: competition judges all eight criteria (out of 24), so car sprawl / poor water / weak community still lose marks",
            keywords: ["eight", "8", "24", "criteria", "transport", "water", "waste", "community"],
          },
          {
            point: "Explains compact-city reinforcement: homes near transit cut cars, freeing space for parks/wetlands (and insulation lowers energy need)",
            keywords: ["compact", "linked", "joined-up", "multiply", "reinforce", "freeing", "insulation", "parks"],
          },
          {
            point: "Reaches a clear justified evaluation / judgement",
            keywords: ["overall", "disagree", "balanced", "judgement", "however", "not enough"],
          },
        ],
        commonError: "Falling for the misconception that 'more solar panels automatically make the most sustainable city', or criticising solar panels without giving them any credit.",
        hints: [
          "Give brief credit to solar panels first, then explain why one strong criterion out of eight cannot win.",
          "Show how features reinforce each other in a compact city (short distances → fewer cars → more green space).",
          "Finish with a clear 'Overall…' judgement.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "sustainable-cities-p3-q10",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        question:
          "\"Building a wide new motorway into a busy city centre is never sustainable.\" **To what extent** do you agree? Refer to all **three pillars** of sustainability and **future generations**. [6 marks]",
        marks: 6,
        modelAnswer:
          "In the short term, supporters can point to economic gains: a new motorway may initially ease traffic bottlenecks, speed up goods deliveries and help city-centre shops and commuters save time. However, faster roads quickly tempt more people to choose cars over buses or trains, so traffic grows to fill the extra lanes and jams return worse than before — wiping out the early economic advantage.\n\nEnvironmentally, extra vehicle traffic burns more petrol and diesel, raising carbon dioxide emissions and worsening climate change while concreting over land or green space. Socially, heavy exhaust pollution harms residents' health — triggering more childhood asthma — and wide motorways create noisy, unsafe barriers that split neighbourhoods. Passing rising carbon emissions and poor air quality to children directly breaks the Brundtland (1987) test of protecting future generations' ability to meet their own needs. Investing that money in MRT, BRT (as in Curitiba), ERP/COE (as in Singapore) or safe cycle tracks (as in Copenhagen) moves far more people while succeeding on all three pillars.\n\nOverall, I strongly agree: short-lived economic relief cannot make an urban motorway sustainable when it undermines environmental quality, public health and future generations.",
        markScheme: [
          {
            point: "Notes short-term economic case (faster journeys, deliveries, helping businesses initially)",
            keywords: ["short term", "short-term", "businesses", "deliveries", "economic", "initially"],
          },
          {
            point: "Explains why congestion returns: faster roads attract/tempt more drivers so traffic fills the new space",
            keywords: ["tempt", "attract", "more people", "more cars", "fill", "jams return", "worse"],
          },
          {
            point: "Environmental harm: more fossil fuel burned, higher CO₂ emissions, loss of land/green space",
            keywords: ["emissions", "carbon", "co2", "fossil", "fuel", "green space"],
          },
          {
            point: "Social harm: air pollution worsens health (e.g. childhood asthma) and unsafe/noisy streets divide communities",
            keywords: ["asthma", "health", "air pollution", "noisy", "unsafe", "social"],
          },
          {
            point: "Links to Brundtland / future generations and/or contrasts with sustainable transit (MRT, BRT, cycling)",
            keywords: ["brundtland", "1987", "future generations", "mrt", "brt", "curitiba", "copenhagen", "singapore"],
          },
          {
            point: "Clear justified overall judgement weighing both sides",
            keywords: ["overall", "strongly agree", "mostly agree", "conclusion", "therefore", "to a large extent"],
          },
        ],
        commonError: "Writing only about air pollution (ignoring social health, short-term economic appeal, why jams return, and the final judgement).",
        hints: [
          "Start by acknowledging why businesses might welcome a new motorway for the first year or two.",
          "Explain what happens next when driving gets temporarily faster, then check Social, Economic and Environmental (SEE) impacts.",
          "Link explicitly to Brundtland's future-generations test and end with a clear judgement.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "sustainable-cities-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "sustainable-cities-p4-q01",
        difficulty: "warmup",
        guideRef: "what-is-sustainable",
        question:
          "Using the three pillars of sustainability, explain the difference between a city project that is **viable** and one that is truly **sustainable**. [2 marks]",
        marks: 2,
        modelAnswer:
          "A viable project succeeds on the economic and environmental pillars — meaning it can pay its way and protect nature — yet leaves out the social pillar, such as affordable access for ordinary people. A truly sustainable project sits at the centre where all three pillars (social, economic and environmental) overlap and succeed together.",
        markScheme: [
          {
            point: "Viable = economic + environmental pillars only (pays its way and protects nature, but misses the social pillar)",
            keywords: ["economic", "environmental", "misses", "leaves out", "without social", "two pillars"],
          },
          {
            point: "Truly sustainable = succeeds on all three pillars (social, economic and environmental) at once",
            keywords: ["all three", "social", "overlap", "centre", "together", "at once"],
          },
        ],
        commonError: "Using 'viable' and 'sustainable' as synonyms — on the three-pillars Venn diagram, viable covers only two circles and omits fairness to people.",
        hints: ["Recall the labels on the three-pillars Venn diagram: equitable, bearable, viable and sustainable."],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q02",
        difficulty: "warmup",
        guideRef: "eco-city-design",
        question:
          "Explain **two** ways Curitiba's **Green Exchange** and **floodplain parks** help make the Brazilian city more sustainable. [2 marks]",
        marks: 2,
        modelAnswer:
          "Curitiba's Green Exchange lets residents trade bags of sorted recyclable rubbish for fresh fruit and vegetables, which cuts litter and landfill waste while improving nutrition for lower-income families. Its parks built on river floodplains absorb heavy floodwater safely instead of letting floodwater damage homes, while also giving people green recreation space.",
        markScheme: [
          {
            point: "Green Exchange swaps recyclable waste for fresh fruit and vegetables, boosting recycling and helping lower-income families",
            keywords: ["recyclable", "rubbish", "fruit", "vegetables", "swap", "trade", "nutrition"],
          },
          {
            point: "Floodplain parks soak up / hold floodwater safely and provide green space",
            keywords: ["floodwater", "absorb", "soak up", "hold", "green space", "river"],
          },
        ],
        commonError: "Writing about Curitiba's BRT bus lanes instead — read carefully to make sure you explain the two schemes actually named in the question.",
        hints: ["Dedicate one clear sentence to the Green Exchange swap and one clear sentence to how floodplain parks deal with river water."],
        strategy: "Use the command word",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q03",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        question:
          "Country A has an average ecological footprint of **6.4 gha per person**, while Country B has **1.2 gha per person**. Using a global biocapacity of **1.6 gha per person**, calculate how many **Earths** each lifestyle would need and explain what this contrast reveals about global **fairness**. [3 marks]",
        marks: 3,
        modelAnswer:
          "Using footprint ÷ biocapacity, if everyone lived like Country A we would need 6.4 ÷ 1.6 = 4 Earths, massively overshooting what the planet can renew. If everyone lived like Country B we would need 1.2 ÷ 1.6 = 0.75 Earths, staying comfortably within Earth's annual biocapacity. This contrast shows deep global unfairness: wealthy, high-consuming nations use several times their fair share of land, resources and carbon absorption, while people in low-income nations consume far less yet still suffer global climate and ecological damage.",
        markScheme: [
          {
            point: "Correct calculation for Country A: 6.4 ÷ 1.6 = 4 Earths (severe overshoot)",
            keywords: ["4 earths", "4.0", "6.4", "overshoot"],
          },
          {
            point: "Correct calculation for Country B: 1.2 ÷ 1.6 = 0.75 Earths (within biocapacity)",
            keywords: ["0.75", "three-quarters", "3/4", "within"],
          },
          {
            point: "Explains global fairness issue: rich high-consuming countries use far more than their share while low-income countries use less yet share the harm",
            keywords: ["unfair", "fair share", "wealthy", "rich", "low-income", "unequal", "high-consuming"],
          },
        ],
        commonError: "Subtracting 1.6 instead of dividing by 1.6, or stopping after the maths without explaining the fairness point.",
        hints: [
          "Apply the formula: number of Earths = footprint per person ÷ biocapacity per person (divide both 6.4 and 1.2 by 1.6).",
          "After both calculations, compare who takes more than one Earth's share and who stays below it.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q04",
        difficulty: "core",
        guideRef: "singapore-success",
        question:
          "Explain how the **Singapore Green Plan 2030** (launched in 2021) aims to address Singapore's remaining environmental challenges. [3 marks]",
        marks: 3,
        modelAnswer:
          "The plan coordinates action across five pillars — City in Nature, Energy Reset, Sustainable Living, Green Economy and Resilient Future — to push sustainability further. Under City in Nature, Singapore targets planting 1 million more trees alongside green corridors to cool streets and support urban wildlife. Under Energy Reset and Sustainable Living, it aims to shift towards cleaner energy (reducing its ~95% dependence on imported natural gas) and cut the waste sent to landfill, easing pressure on Semakau Landfill.",
        markScheme: [
          {
            point: "Identifies the five-pillar framework (names at least two pillars such as City in Nature, Energy Reset, Sustainable Living, Green Economy, Resilient Future)",
            keywords: ["five pillars", "city in nature", "energy reset", "sustainable living", "green economy", "resilient future"],
          },
          {
            point: "Explains greenery target: planting 1 million more trees to cool the city and support wildlife",
            keywords: ["1 million", "one million", "trees", "cool", "wildlife"],
          },
          {
            point: "Explains energy/waste action: cutting waste sent to landfill (Semakau) and/or cleaner energy to cut ~95% natural gas reliance",
            keywords: ["landfill", "waste", "semakau", "natural gas", "95", "cleaner energy"],
          },
        ],
        commonError: "Mentioning only planting trees — include the five-pillar structure and energy or waste targets as well.",
        hints: [
          "Recall the five pillars of the Singapore Green Plan 2030.",
          "Pair one specific nature target (trees) with one energy or waste target (natural gas / landfill).",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q05",
        difficulty: "core",
        guideRef: "las-vegas",
        question:
          "Explain why engineering projects like Las Vegas's **'third straw'** (2015) and **low-lake-level pumping station** (2020) help in the short term, yet cannot guarantee long-term water security on their own. [3 marks]",
        marks: 3,
        modelAnswer:
          "In the short term, building a deeper intake pipe ('third straw') and low-level pumps lets SNWA keep drawing drinking water from near the bottom of Lake Mead even if drought drops levels below older intakes. However, deeper pipes do not create a single drop of new water — they simply let Las Vegas extract the last reserves of a shrinking reservoir. Because the Colorado River relies on Rocky Mountain snowmelt hit by warming winters, higher evaporation and heavy withdrawals by seven US states and Mexico, long-term security requires ongoing demand cuts rather than engineering alone.",
        markScheme: [
          {
            point: "Short-term benefit: deep intake/pumps keep water flowing even when Lake Mead drops below older intakes",
            keywords: ["deeper", "bottom", "older intakes", "keep drawing", "below"],
          },
          {
            point: "Core limit: engineering adds no new water — it only taps the remaining supply of a shrinking lake",
            keywords: ["no new water", "not create", "shrinking", "remaining", "last"],
          },
          {
            point: "Long-term river pressure: warming/drought, less Rocky Mountain snowmelt, evaporation and sharing across seven states and Mexico",
            keywords: ["rocky mountain", "snow", "drought", "evaporation", "seven", "mexico", "demand"],
          },
        ],
        commonError: "Claiming the third straw brings extra water into Lake Mead from elsewhere — it only draws deeper from the same shrinking lake.",
        hints: [
          "Think of pushing a drinking straw closer to the bottom of a glass: what does that solve, and what does it fail to solve?",
          "Mention why Lake Mead itself is still losing water (climate and other users).",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q06",
        difficulty: "core",
        guideRef: "eco-city-design",
        question:
          "Describe **two** sustainability strengths of **Copenhagen (Denmark)** and explain what geographers learn from the city admitting it would miss its **2025 carbon-neutral** goal. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, Copenhagen built separated cycle tracks and cycle superhighways so roughly half of all trips to work or study are made by bike, sharply cutting car emissions. Second, most homes are warmed efficiently by district heating, and the CopenHill waste-to-energy plant turns rubbish into power and heat while hosting a ski slope on its roof. The city's admission that it would miss its 2025 carbon-neutral target teaches geographers that eliminating the final share of urban emissions is extremely challenging even for world leaders, so sustainability requires continuous effort rather than quick fixes.",
        markScheme: [
          {
            point: "Strength 1: separated cycle tracks / cycle superhighways mean roughly half of work or study trips are by bike",
            keywords: ["cycle", "bike", "half", "superhighways", "separated"],
          },
          {
            point: "Strength 2: district heating warms most homes and/or CopenHill waste-to-energy plant (with rooftop ski slope)",
            keywords: ["district heating", "copenhill", "waste-to-energy", "ski slope", "warmed"],
          },
          {
            point: "Lesson from missing 2025 goal: reaching full carbon neutrality / cutting the last share of emissions is very difficult even for leading eco-cities",
            keywords: ["difficult", "challenging", "leaders", "final", "struggle", "continuous", "ongoing"],
          },
        ],
        commonError: "Arguing that missing the 2025 target means Copenhagen failed completely — a balanced answer highlights its real successes alongside how hard zero carbon is.",
        hints: [
          "Name two concrete Copenhagen features from the guide (transport plus heating/waste).",
          "Explain the realistic lesson about cutting the final stubborn share of carbon emissions.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q07",
        difficulty: "core",
        guideRef: "singapore-success",
        question:
          "A classmate writes: *\"Singapore gets over 2,000 mm of rain a year and NEWater already supplies 40% of its drinking tap water, so Singapore has no sustainability problems left.\"* Identify and correct **two errors** about water, and explain **two** other weaknesses Singapore still faces. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, heavy rainfall does not mean easy water security: Singapore is a tiny island (~735 km²) with no large rivers and limited storage space, which is why it needed all Four National Taps. Second, PUB states NEWater can meet up to about 40% of current water demand (a capacity, not an exact fixed share), and most NEWater goes to industry and air-conditioning cooling rather than directly out of kitchen taps. Beyond water, Singapore generates around 95% of its electricity from imported natural gas (a fossil fuel) alongside energy-hungry desalination, keeping carbon emissions high. It also imports most of its food and materials, creating a large ecological footprint and filling up offshore Semakau Landfill.",
        markScheme: [
          {
            point: "Corrects rainfall error: high rainfall is limited by tiny land area (~735 km²), no large rivers and scarce storage space",
            keywords: ["735", "small", "tiny", "storage", "no large rivers", "limited space"],
          },
          {
            point: "Corrects NEWater error: 'can meet up to about 40%' is a capacity, and most goes to industry/cooling rather than straight to taps",
            keywords: ["up to", "capacity", "industry", "cooling", "wafer", "reservoirs"],
          },
          {
            point: "Non-water weakness 1: around 95% of electricity comes from imported natural gas (fossil fuel) / energy-hungry desalination",
            keywords: ["95", "natural gas", "fossil", "electricity", "energy-hungry", "desalination"],
          },
          {
            point: "Non-water weakness 2: imports most food/materials, high ecological footprint and/or waste filling Semakau Landfill",
            keywords: ["food", "imports", "footprint", "landfill", "semakau", "waste"],
          },
        ],
        commonError: "Saying the 2,000 mm rainfall figure itself is false — Singapore really is wet; the error is assuming high rain automatically solves storage on a small island.",
        hints: [
          "Spot two specific water misconceptions from the guide: high rain vs storage space, and 'supplies 40% of tap water' vs PUB's exact wording.",
          "Then add two non-water weaknesses: energy supply (natural gas) and food/waste/footprint.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q08",
        difficulty: "core",
        guideRef: "las-vegas",
        question:
          "After lawn-removal rebates and sprinkler schedules, average daily water use in a fictional Mojave Desert neighbourhood fell from **500 litres** per person to **350 litres** per person. **Calculate** the percentage reduction and **explain** why cutting outdoor watering saves far more real supply than cutting indoor use here. [4 marks]",
        marks: 4,
        modelAnswer:
          "First find the reduction: 500 − 350 = 150 litres saved per person each day. Dividing by the original value gives 150 ÷ 500 × 100 = 30% reduction. Cutting outdoor watering matters most because water sprayed onto lawns meets hot, dry desert air exceeding 40 °C, evaporates quickly or soaks into the ground and never returns to the supply. By contrast, indoor water from sinks, toilets and showers stays inside pipes out of the sun, flows to treatment plants and returns to Lake Mead for reuse via return-flow credits.",
        markScheme: [
          {
            point: "Calculates daily water saved: 500 − 350 = 150 litres per person",
            keywords: ["150", "500 - 350", "500 − 350"],
          },
          {
            point: "Divides by the original value (500) to get 30% reduction (150 ÷ 500 × 100 = 30%)",
            keywords: ["30%", "30 percent", "original", "0.3"],
          },
          {
            point: "Outdoor water meets hot dry desert air (>40 °C), evaporates or soaks away and is permanently lost",
            keywords: ["evaporates", "evaporation", "soaks", "lost", "40", "desert air"],
          },
          {
            point: "Indoor water stays in pipes, is treated and returned to Lake Mead (return-flow credits) for reuse",
            keywords: ["pipes", "treated", "lake mead", "return-flow", "reused", "reuse"],
          },
        ],
        commonError: "Dividing 150 by the new value 350 (getting 42.9%) instead of dividing by the original value 500.",
        hints: [
          "Use % reduction = (old − new) ÷ old × 100 — always divide by the ORIGINAL figure (500).",
          "Compare the physical journey of water sprayed onto sunny desert grass with water flowing down indoor drains.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q09",
        difficulty: "challenge",
        guideRef: "eco-city-design",
        question: `Study Team Horizon's scoresheet for the inter-class eco-city competition (eight criteria scored 0–3, maximum 24).\n\n${TEAM_HORIZON_TABLE}\n\n**Calculate** Team Horizon's percentage score (to 1 decimal place), identify its **weakest** criteria, and propose **two linked improvements** backed by real case studies from the topic. [4 marks]`,
        marks: 4,
        modelAnswer:
          "Adding the eight scores gives 3 + 2 + 1 + 1 + 3 + 2 + 2 + 1 = 15 out of 24; as a percentage, 15 ÷ 24 × 100 = 62.5%. The team's weakest areas (all scoring 1) are Water, Waste and Economy. To boost Water while reinforcing Green space, they could add rainwater harvesting, recycled water (like Singapore's NEWater) and floodplain parks that safely soak up storm runoff (as in Curitiba). To upgrade Waste and Economy together, they could build a waste-to-energy and recycling hub inspired by Copenhagen's CopenHill or Curitiba's Green Exchange, cutting landfill while creating green local jobs and lowering city energy costs.",
        markScheme: [
          {
            point: "Correct total and percentage: 15 out of 24 = 62.5%",
            keywords: ["15", "62.5"],
          },
          {
            point: "Identifies weakest criteria scoring 1: Water, Waste and Economy",
            keywords: ["water", "waste", "economy"],
          },
          {
            point: "Proposes first specific improvement for a weak criterion backed by a named real example (e.g. Singapore NEWater/catchment or Curitiba floodplain parks)",
            keywords: ["singapore", "newater", "curitiba", "floodplain", "rainwater", "marina barrage"],
          },
          {
            point: "Proposes second linked improvement backed by a named real example (e.g. Copenhagen CopenHill / Curitiba Green Exchange linking waste, energy and green jobs)",
            keywords: ["copenhagen", "copenhill", "green exchange", "waste-to-energy", "green jobs", "linked", "together"],
          },
        ],
        commonError: "Converting 15/24 to 15% (forgetting to divide by 24) or suggesting vague upgrades ('recycle more') without linking criteria or naming real examples.",
        hints: [
          "Add all eight rows out of 24, then use score ÷ 24 × 100.",
          "Pick improvements that fix the criteria scoring 1 (Water, Waste, Economy) and connect each one to a real city from the guide (Singapore, Curitiba, Copenhagen or Vauban).",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "sustainable-cities-p4-q10",
        difficulty: "challenge",
        guideRef: "singapore-success",
        question:
          "\"Improving existing cities is a better path to urban sustainability than building brand-new eco-cities from scratch.\" **Discuss** this statement using named examples from the topic, and reach a **justified conclusion**. [6 marks]",
        marks: 6,
        modelAnswer:
          "There is a strong case for improving existing cities first. Most people alive in 2050 will live in urban areas that already exist today, so upgrading them cuts emissions and improves life for millions. Curitiba (about 1.8 million people) transformed travel cheaply from the 1970s by adding bus rapid transit lanes, tube stations, floodplain parks and its Green Exchange, while Copenhagen retrofitted separated cycle tracks, district heating and CopenHill so roughly half of work and study trips are made by bike. By contrast, Masdar City in Abu Dhabi — launched in 2006 as a brand-new zero-carbon city for 50,000 people — proved hugely expensive, was scaled back and delayed after the 2008 financial crisis, and houses far fewer residents than planned.\n\nHowever, building new districts from scratch still offers real value. Singapore's Tengah 'Forest Town' integrates a forest corridor, underground roads for a car-free centre and centralised cooling from day one without fighting tangled old streets, and Vauban in Freiburg reused old army barracks (a brownfield site) for ~5,000 people with Passivhaus solar homes and edge parking. Even Masdar tested useful passive desert cooling ideas — narrow shaded streets and a wind tower — that other hot cities can copy.\n\nOverall, I mostly agree: brand-new eco-towns are valuable testing grounds where land is available, yet upgrading existing cities like Curitiba and Copenhagen helps far more people more affordably and does the biggest good for the planet.",
        markScheme: [
          {
            point: "Evidence for upgrading existing cities: Curitiba (BRT/Green Exchange/floodplain parks) and/or Copenhagen (cycling/district heating) help large populations affordably",
            keywords: ["curitiba", "brt", "copenhagen", "cycling", "district heating", "millions", "cheaply"],
          },
          {
            point: "Scale argument: most urban residents in 2050 will live in cities that already exist today",
            keywords: ["2050", "already exist", "existing", "far more people"],
          },
          {
            point: "Warning against brand-new eco-cities: Masdar City (2006, 50,000 planned) was expensive, delayed and scaled back after the 2008 financial crisis",
            keywords: ["masdar", "2008", "scaled back", "delayed", "50,000", "expensive"],
          },
          {
            point: "Counter-argument — new districts planned cleanly from scratch: Singapore's Tengah (forest corridor, car-free centre, centralised cooling) and/or Vauban (brownfield barracks, Passivhaus)",
            keywords: ["tengah", "forest corridor", "centralised cooling", "vauban", "brownfield", "passivhaus"],
          },
          {
            point: "Testing-ground point: new projects (including Masdar's shaded streets and wind tower) trial ideas other cities can copy",
            keywords: ["testing", "shaded", "wind tower", "trial", "copy"],
          },
          {
            point: "Clear justified conclusion weighing both approaches",
            keywords: ["overall", "mostly agree", "conclusion", "therefore", "weighing", "however"],
          },
        ],
        commonError: "Arguing only one side (ignoring successful new-build districts like Tengah and Vauban, or ignoring Masdar's setbacks) or failing to reach a clear final judgement.",
        hints: [
          "Use Curitiba and Copenhagen for upgrading existing cities, and Masdar City for the risks of brand-new desert cities.",
          "Include the counter-side: where have newly planned districts like Tengah or Vauban worked well, and what useful ideas did Masdar still test?",
          "End with a balanced 'Overall…' conclusion explaining which approach helps the most people.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
