// Where Do People Live? — Written Papers 3 and 4 (10 written exam-style questions each).
// Written Paper 3: Core concepts, map/data literacy, physical & human explanations and case studies.
// Written Paper 4: Scale, cumulative causation, multi-step calculations and extended evaluation.
import type { Paper } from "../../types.ts";

const VALORIA_TABLE = `**Resource: District population data for the imaginary coastal country of Valoria.**

| District | Terrain and climate | Population | Area (km²) |
|---|---|---|---|
| River Port | Flat river delta on the coast, major port | 480,000 | 400 |
| Foothills | Gentle hills, moderate rainfall | 90,000 | 1,500 |
| Dry Steppe | Flat inland plain, 180 mm rain/year | 12,000 | 3,000 |
| Highland | Steep mountains averaging 2,800 m | 6,000 | 2,000 |`;

const OREFIELD_DATA = `**Resource: Population change in the imaginary mining town of Orefield.**

| Year | Event | Population |
|---|---|---|
| 2015 | Before railway link and mine expansion | 40,000 |
| 2025 | Ten years after railway opened and mine expanded | 54,000 |`;

const SAHARIA_TABLE = `**Resource: Population and land zones in the imaginary desert country of Saharia (total population: 25,000,000; total area: 500,000 km²).**

| Zone | Share of population | Share of land area |
|---|---|---|
| River Oasis Zone | 88% | 4% |
| Open Desert Zone | 12% | 96% |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "population-distribution-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "population-distribution-p3-q01",
        question:
          "**Distinguish** between **population distribution** and **population density**, giving a brief geographical example of each. [2 marks]",
        marks: 2,
        modelAnswer:
          "Distribution describes the spatial pattern of where people live across an area — for instance, Egypt's uneven clustering along the River Nile. Density is a calculated average measuring the number of people per km² (total people divided by land area), such as Singapore's roughly 8,160 people per km².",
        markScheme: [
          {
            point: "Defines distribution as the pattern of where people live across an area, with an example (e.g. uneven, clustered along coasts/Nile)",
            keywords: ["pattern", "where", "spread", "clustered", "uneven", "nile"],
          },
          {
            point: "Defines density as average number of people per km² (population ÷ area), with an example (e.g. Singapore ~8,160 or Australia ~3.5 per km²)",
            keywords: ["per km", "km²", "average", "divided", "8,160", "8000", "3.5", "singapore"],
          },
        ],
        commonError:
          "Treating distribution and density as synonyms, or quoting only a country's total population instead of people per km².",
        difficulty: "warmup",
        guideRef: "world-distribution",
        hints: [
          "One term asks *where* on a map; the other asks *how many* in each square kilometre.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q02",
        question:
          "**Explain** why geographers divide total population by land area when judging how crowded two countries are, rather than comparing total populations alone. [2 marks]",
        marks: 2,
        modelAnswer:
          "Looking only at headcount ignores how much room each country has, because a huge nation can hold many citizens while remaining thinly peopled. Dividing by square kilometres produces a fair scale of people per km² so tiny city-states like Singapore (735 km²) and vast nations like Canada or Australia can be compared directly.",
        markScheme: [
          {
            point: "Total population alone ignores land size / space available",
            keywords: ["ignores", "room", "space", "size", "land size", "huge"],
          },
          {
            point: "Dividing gives people per km², enabling fair comparison between countries of different sizes (with or without named examples)",
            keywords: ["fair", "scale", "compare", "per km", "singapore", "canada", "australia", "india"],
          },
        ],
        commonError:
          "Assuming the country with the most people is automatically the most crowded — India has about 1.44 billion people, yet Singapore (~6 million on 735 km²) is far denser.",
        difficulty: "warmup",
        guideRef: "population-density",
        hints: [
          "Compare Bangladesh (173 million) and Canada (41 million), or India and Singapore — what extra piece of information makes the comparison fair?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q03",
        question:
          "The **Himalayas** are among the most sparsely populated regions on Earth. **Explain** how **relief** and **altitude** discourage dense settlement there, including the approximate rate at which temperature changes with height. [3 marks]",
        marks: 3,
        modelAnswer:
          "Steep mountain slopes make ploughing fields, constructing buildings and laying roads very difficult, while rainwater and gravity wash soil downhill leaving thin, infertile ground. As height rises, temperatures drop by roughly 6.5 °C for every 1,000 m climbed. Freezing cold and thin air severely shorten the growing season, so farmers can produce very little food to support large populations.",
        markScheme: [
          {
            point: "Steep slopes make building, roads and farming hard, and soil erodes downhill leaving thin soils",
            keywords: ["steep", "slopes", "building", "roads", "thin", "downhill"],
          },
          {
            point: "Quotes the lapse rate: temperature falls by about 6.5 °C per 1,000 m gained in height",
            keywords: ["6.5", "1,000", "1000", "lapse"],
          },
          {
            point: "Cold conditions / thin air shorten the growing season, limiting crops and food supply",
            keywords: ["growing season", "cold", "freezing", "thin air", "crops", "food"],
          },
        ],
        commonError:
          "Just writing 'it is mountainous and cold' without explaining *how* steep slopes and cold affect building, soils and crop growing seasons — or forgetting the 6.5 °C per 1,000 m rule.",
        difficulty: "core",
        guideRef: "physical-factors",
        hints: [
          "Separate the two ideas: steep shape of the land (relief) and great height above sea level (altitude).",
          "Quote how many degrees Celsius temperature drops for each 1,000 m you climb, then link cold to farming.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q04",
        question:
          "**Explain** why the **Amazon rainforest** is sparsely populated even though it has warm temperatures and abundant rainfall all year. [4 marks]",
        marks: 4,
        modelAnswer:
          "Thick forest vegetation is hard to clear for farms and makes building roads or travelling across land very difficult, leaving communities isolated from markets and services. Although lush trees grow there, constant heavy downpours wash dissolved nutrients out of the ground — a process called leaching — because most nutrients sit in the plants rather than the earth, so cleared land quickly loses fertility. In addition, the hot, humid forest has historically harboured diseases such as malaria, further discouraging large-scale settlement.",
        markScheme: [
          {
            point: "Dense forest is difficult to clear for farming or build roads/transport through",
            keywords: ["dense", "thick", "clear", "roads", "travel", "access"],
          },
          {
            point: "Heavy rain washes nutrients out of the soil (leaching)",
            keywords: ["leach", "washes", "wash", "nutrients", "heavy"],
          },
          {
            point: "Most nutrients are stored in plants/trees, so cleared farmland quickly becomes infertile",
            keywords: ["plants", "trees", "fertility", "infertile", "poor soil"],
          },
          {
            point: "Isolation / poor transport access OR historical diseases such as malaria discourage settlement",
            keywords: ["malaria", "disease", "isolated", "isolation", "services", "markets"],
          },
        ],
        commonError:
          "Claiming the Amazon must have fertile soil because giant trees grow there — in reality, heavy rain leaches minerals away once the forest canopy is removed.",
        difficulty: "core",
        guideRef: "physical-factors",
        hints: [
          "Challenge the misconception about rainforest soils: where are most of the nutrients stored, and what does heavy rain do to exposed soil?",
          "Add transport/clearance challenges and health risks mentioned in the guide.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q05",
        question:
          "Approximate 2024 shares of the world's ~8.1 billion people are: **Asia 59%, Africa 18%, Europe 9%, Latin America & Caribbean 8%, Northern America 5%, Oceania 1%**. **Describe** this global distribution using figures, and note the combined share of **India** and **China**. [3 marks]",
        marks: 3,
        modelAnswer:
          "Humanity is spread very unevenly across world regions, with Asia dominating at 59% — well over half of everyone alive. Africa comes a distant second at 18%, whereas Europe (9%), Latin America & Caribbean (8%), Northern America (5%) and especially Oceania (just 1%) hold far smaller proportions. Within Asia, India (roughly 1.44 billion, having overtaken China in 2023) and China (roughly 1.41 billion) together account for more than one third of all people on Earth.",
        markScheme: [
          {
            point: "States uneven pattern with Asia dominating at 59% (over half of humanity)",
            keywords: ["uneven", "dominat", "59%", "over half", "more than half"],
          },
          {
            point: "Quotes comparative figures for at least two other regions (e.g. Africa 18%, Europe 9%, Oceania 1%)",
            keywords: ["18%", "9%", "8%", "5%", "1%", "oceania", "africa"],
          },
          {
            point: "Notes India (~1.44 billion) and China (~1.41 billion) hold more than a third of humanity (or India overtook China in 2023)",
            keywords: ["1.44", "1.41", "third", "2023", "overtook", "more than a third", "more than one third"],
          },
        ],
        commonError:
          "Explaining *why* Asia has so many people instead of *describing* the pattern with figures — remember 'describe' means say where and how much, not why.",
        difficulty: "core",
        guideRef: "world-distribution",
        hints: [
          "Start with the headline pattern (even or uneven?) and the biggest region with its exact percentage.",
          "Compare smaller regions using exact figures, then add the guide's facts about India and China.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q06",
        question:
          "**Compare** a **choropleth map** and a **dot map** as ways of showing population across a large country such as Egypt or Australia. Include one strength and one weakness of each method. [4 marks]",
        marks: 4,
        modelAnswer:
          "A choropleth map shades whole regions by density class, making overall patterns quick to read and easy to compare at a glance. However, it applies one average shade across an entire territory, hiding internal clusters — for instance, shading Australia pale despite crowded coastal cities — and creates abrupt jumps along borders. By contrast, a dot map places each dot where residents actually live, clearly revealing clusters such as Egypt's narrow Nile ribbon or Australia's coastal fringe. Its drawback is that exact density per km² cannot be read straight off the map, and dots can merge together in tightly packed cities.",
        markScheme: [
          {
            point: "Choropleth strength: quick to read / easy to compare overall density classes at a glance",
            keywords: ["quick", "glance", "easy", "compare", "overall"],
          },
          {
            point: "Choropleth weakness: one average shade hides internal variation/clusters (or sudden jumps at borders / hides exact numbers)",
            keywords: ["average", "hides", "internal", "borders", "jumps", "same shade"],
          },
          {
            point: "Dot map strength: reveals where people actually cluster inside an area (e.g. coastal cities / Nile strip)",
            keywords: ["cluster", "actually", "narrow", "nile", "coastal", "inside"],
          },
          {
            point: "Dot map weakness: harder to read exact density per km² (or dots overlap/merge in crowded cities)",
            keywords: ["exact", "per km", "merge", "overlap", "count", "drawback"],
          },
        ],
        commonError:
          "Only evaluating choropleth maps and forgetting to give both a strength and a weakness for dot maps.",
        difficulty: "core",
        guideRef: "population-density",
        hints: [
          "Structure your answer in two balanced halves — one strength + one weakness for choropleth maps, then the same for dot maps.",
          "Use contrast words like 'however' and 'by contrast' and refer to Egypt or Australia.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q07",
        question:
          "**Explain** how **land reclamation** and **HDB new town planning** allow Singapore to support about 6 million people at roughly 8,000 people per km² while keeping daily life liveable. [4 marks]",
        marks: 4,
        modelAnswer:
          "By filling coastal sea and wetlands with sand, soil and rock, Singapore expanded its territory from roughly 580 km² in the 1960s to about 735 km² today, creating vital extra space for homes, ports and industry. Founded in 1960, the Housing & Development Board constructs high-rise public flats housing over three-quarters of resident households, fitting large populations onto a compact footprint. Planned new towns including Tampines, Punggol and Woodlands integrate an MRT station and bus interchange right in the hub so workers commute rapidly across the island, and newer towns such as Tengah are being built around future MRT lines. Surrounding neighbourhood centres place schools, clinics, libraries, parks and park connectors within walking distance, preserving green space and short everyday trips despite extreme density.",
        markScheme: [
          {
            point: "Land reclamation created new land from sea/wetlands (growing Singapore from ~580 km² in 1960s to ~735 km²)",
            keywords: ["580", "735", "sea", "sand", "expanded", "extra space"],
          },
          {
            point: "HDB (1960) builds high-rise flats housing more than three-quarters of resident households on a small footprint",
            keywords: ["high-rise", "three-quarters", "1960", "public flats", "footprint"],
          },
          {
            point: "Planned new towns (Tampines, Punggol, Woodlands, Tengah) include MRT stations and bus interchanges linking residents to jobs",
            keywords: ["mrt", "bus", "tampines", "punggol", "woodlands", "tengah", "commute"],
          },
          {
            point: "Town/neighbourhood centres provide schools, clinics, shops, parks and park connectors within walking distance for green space and short journeys",
            keywords: ["parks", "green space", "schools", "clinics", "walking", "short"],
          },
        ],
        commonError:
          "Stopping at 'Singapore builds tall flats' without mentioning reclamation area figures (580 to 735 km²), MRT connectivity, services or parks.",
        difficulty: "core",
        guideRef: "human-factors",
        hints: [
          "Cover BOTH parts of the prompt: first growing the land area, then how each HDB town is laid out.",
          "Include specific facts: 580 km² → 735 km², HDB (1960), more than three-quarters of households, named new towns, MRT and parks.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q08",
        question:
          "Governments sometimes build **new planned capital cities** to reshape national population distribution. **Explain** how this works, referring to **Brasília** and **Nusantara**. [3 marks]",
        marks: 3,
        modelAnswer:
          "Relocating a capital shifts government ministries, public-sector jobs, roads, airports and investment into a sparsely populated region, creating human pull factors that attract workers, businesses and services there. In 1960, Brazil opened Brasília deep in its interior to pull residents and development inland away from crowded south-east coastal cities like São Paulo and Rio de Janeiro. Similarly, Indonesia has begun constructing Nusantara on the island of Borneo partly to ease severe crowding and pressure on Java.",
        markScheme: [
          {
            point: "Explains mechanism: moving a capital brings government jobs, transport links, services and investment that attract settlers",
            keywords: ["jobs", "roads", "investment", "services", "pull", "ministries"],
          },
          {
            point: "Brasília (1960) built in Brazil's interior to draw people away from the crowded south-east coast",
            keywords: ["1960", "interior", "coast", "brazil", "são paulo", "rio"],
          },
          {
            point: "Nusantara being built on Borneo to relieve population pressure on crowded Java (Indonesia)",
            keywords: ["borneo", "java", "indonesia", "pressure", "crowding"],
          },
        ],
        commonError:
          "Naming Brasília and Nusantara without explaining *how* a new capital draws residents (jobs, transport and investment) or mixing up which island Nusantara is on.",
        difficulty: "core",
        guideRef: "human-factors",
        hints: [
          "First explain WHY moving government offices pulls ordinary families to a new area.",
          "Give accurate locations and aims for both Brasília (1960) and Nusantara (Borneo/Java).",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q09",
        question:
          VALORIA_TABLE +
          "\n\n**Calculate** the population density of **River Port** and **Dry Steppe** (include units). Then **explain** how both physical and human factors account for the stark contrast between them. [4 marks]",
        marks: 4,
        modelAnswer:
          "River Port's density is 480,000 ÷ 400 = 1,200 people per km², whereas Dry Steppe's density is 12,000 ÷ 3,000 = 4 people per km². Physically, River Port sits on a flat coastal delta with reliable river water and fertile alluvial silt for farming and easy construction, whereas Dry Steppe gets just 180 mm of rain a year — below the 250 mm desert threshold — leaving scarce water for crops or towns. Human factors sharpen this gap: River Port's harbour brings shipping trade, transport links, jobs and urban services that pull in newcomers, while Dry Steppe is inland and remote with few jobs or facilities.",
        markScheme: [
          {
            point: "Correct density for River Port: 1,200 people per km² (480,000 ÷ 400)",
            keywords: ["1,200", "1200", "people per km"],
          },
          {
            point: "Correct density for Dry Steppe: 4 people per km² (12,000 ÷ 3,000)",
            keywords: ["4 people", "4 per km", "= 4"],
          },
          {
            point: "Physical contrast: flat fertile delta/water at River Port vs arid <250 mm rain (180 mm) and water scarcity at Dry Steppe",
            keywords: ["fertile", "alluvi", "250", "180", "water", "arid", "desert"],
          },
          {
            point: "Human contrast: port, trade, transport links, jobs and services in River Port vs isolation / few jobs in Dry Steppe",
            keywords: ["trade", "jobs", "transport", "services", "harbour", "shipping", "remote"],
          },
        ],
        commonError:
          "Forgetting the units 'people per km²', dividing area by population, or giving only physical reasons without explaining the human advantage of the port.",
        difficulty: "challenge",
        guideRef: "explaining-distribution",
        hints: [
          "Use density = population ÷ area for each district and write 'people per km²'.",
          "Notice Dry Steppe gets 180 mm of rain — compare that with the 250 mm desert threshold.",
          "Include BOTH a physical reason (water/delta vs aridity) AND a human reason (port/trade/jobs).",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-distribution-p3-q10",
        question:
          "\"Natural hazards always make areas sparsely populated.\" To what extent do you agree with this statement? Use named examples and figures to support your judgement. [6 marks]",
        marks: 6,
        modelAnswer:
          "Frequent hazards such as severe floods, cyclones, earthquakes and volcanic eruptions can destroy homes, roads and harvests and threaten lives, so in some exposed or marginal places risk genuinely discourages settlement.\n\nHowever, major global clusters prove hazards rarely keep everyone away. Bangladesh suffers regular monsoon floods and tropical cyclones, yet around 173 million people live on roughly 148,000 km² — about 1,170 people per km² — because flat delta relief and fertile alluvium deposited by the Ganges and Brahmaputra enable intensive rice farming. Similarly, the Indonesian island of Java has many active volcanoes yet remains one of the densest islands on Earth (roughly 1,150 people per km²) because weathered volcanic ash forms mineral-rich soils that yield multiple crops each year. Human factors and engineering also keep residents in hazard zones: long histories of settlement, jobs and flood-control schemes like Egypt's Aswan High Dam (completed in 1970) reduce risk or provide economic rewards people are unwilling to leave.\n\nOverall, I strongly disagree with the word 'always'. While hazards act as a negative factor, physical and human factors combine and often cancel out risk: where fertile soil, water and jobs offer reliable livelihoods, very dense populations still thrive.",
        markScheme: [
          {
            point: "Agree point: hazards (floods, cyclones, earthquakes, eruptions) risk lives and damage homes/farms, discouraging some settlement",
            keywords: ["destroy", "damage", "threaten", "risk", "discourage", "earthquakes"],
          },
          {
            point: "Disagree — Bangladesh example with figures (~173 million / ~1,170 per km²) explaining fertile alluvial delta + rice despite floods/cyclones",
            keywords: ["bangladesh", "1,170", "1170", "173", "alluvium", "delta", "rice"],
          },
          {
            point: "Disagree — Java example explaining active volcanoes weather into fertile mineral-rich soils supporting high density (~1,150 per km²)",
            keywords: ["java", "volcan", "ash", "mineral", "fertile", "1,150", "1150"],
          },
          {
            point: "Human / technology factor: jobs, history or engineering (e.g. Aswan High Dam 1970) keep people in hazardous zones",
            keywords: ["jobs", "history", "aswan", "1970", "dam", "engineering", "livelihood"],
          },
          {
            point: "Explicitly notes factors combine / outweigh or cancel out hazard risk",
            keywords: ["combine", "cancel", "outweigh", "benefit", "despite"],
          },
          {
            point: "Clear, justified final judgement responding to 'to what extent'",
            keywords: ["overall", "disagree", "partly", "conclusion", "judgement", "therefore"],
          },
        ],
        commonError:
          "Agreeing completely without testing the claim against counter-examples like Bangladesh and Java, or omitting a concluding judgement.",
        difficulty: "challenge",
        guideRef: "explaining-distribution",
        hints: [
          "Acknowledge briefly why hazards CAN discourage people.",
          "Bring in two strong counter-examples where dense populations live alongside real hazards: Bangladesh and Java.",
          "Explain how benefits (fertile alluvium, volcanic soil, jobs, dams) outweigh risk, then finish with 'Overall, I disagree because…'",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "population-distribution-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "population-distribution-p4-q01",
        question:
          "Roughly **90%** of humanity lives in the Northern Hemisphere and roughly **40%** lives within about 100 km of the sea. **State** one geographical reason for each of these two global patterns. [2 marks]",
        marks: 2,
        modelAnswer:
          "Most people inhabit the northern half of Earth mainly because around two-thirds of the planet's land mass — including almost all of Asia, Europe and North America — lies north of the Equator, whereas the southern half is mostly ocean. So many people cluster near coasts because coastal lowlands offer flat ground, milder climates, fish and harbours for shipping trade and jobs.",
        markScheme: [
          {
            point: "Northern Hemisphere: most of the world's land (including Asia, Europe, North America) lies north of the Equator",
            keywords: ["land", "two-thirds", "equator", "ocean", "asia", "europe"],
          },
          {
            point: "Near the sea: flat coastal plains, milder/wetter climates, ports/harbours for trade, fishing or jobs",
            keywords: ["ports", "harbours", "trade", "flat", "mild", "fishing", "jobs"],
          },
        ],
        commonError:
          "Claiming the Southern Hemisphere is empty because it is all ice or uninhabitable — dense clusters exist in Java and south-east Brazil, and the main reason is simply that most land is in the north.",
        difficulty: "warmup",
        guideRef: "world-distribution",
        hints: [
          "For the Northern Hemisphere, compare the amount of LAND north versus south of 0° latitude; for coasts, think about ports and flat plains.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q02",
        question:
          "A Himalayan valley village sits at **1,200 m** above sea level with a temperature of **21 °C**. Using a lapse rate of **6.5 °C per 1,000 m**, **calculate** the approximate temperature at a mountain pass at **3,200 m**, showing your working. [2 marks]",
        marks: 2,
        modelAnswer:
          "First find the height gain: 3,200 m − 1,200 m = 2,000 m, which is 2 × 1,000 m. Temperature therefore drops by 2 × 6.5 °C = 13 °C. Subtracting this drop from the starting figure gives 21 °C − 13 °C = 8 °C.",
        markScheme: [
          {
            point: "Correct height difference (2,000 m) and temperature drop (2 × 6.5 = 13 °C)",
            keywords: ["2,000", "2000", "13"],
          },
          {
            point: "Correct final temperature: 8 °C (21 − 13)",
            keywords: ["8 °c", "8°c", "= 8"],
          },
        ],
        commonError:
          "Multiplying 3.2 × 6.5 = 20.8 °C without subtracting the starting altitude of 1,200 m, or adding 13 °C instead of subtracting.",
        difficulty: "warmup",
        guideRef: "physical-factors",
        hints: [
          "Subtract the starting altitude from the pass altitude first to get the height gained, then apply 6.5 °C per 1,000 m.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q03",
        question:
          "**Mongolia** has about 3.5 million people on 1,564,000 km² (roughly 2.2 people per km²), yet nearly half its citizens live in one city, **Ulaanbaatar**. **Explain** why Mongolia's national average density is misleading, referring to one physical and one human factor. [3 marks]",
        marks: 3,
        modelAnswer:
          "The tiny average of 2.2 people per km² assumes citizens are scattered evenly, hiding the stark gap between a crowded capital holding almost half the nation and vast rural expanses that are virtually empty. Physically, Mongolia's cold, dry continental winters and short grass seasons across steppe and desert can only support thinly spread nomadic herding rather than dense crop farming. In human terms, Ulaanbaatar concentrates paid jobs, schools, hospitals, shops and housing, pulling families in from the countryside.",
        markScheme: [
          {
            point: "Average assumes even spread, hiding that nearly half the population crowds into one city while countryside is nearly empty",
            keywords: ["hiding", "hides", "evenly", "crowded", "empty", "gap"],
          },
          {
            point: "Physical factor: cold, dry continental climate / short grass seasons support only sparse herding, not dense farming",
            keywords: ["cold", "dry", "continental", "steppe", "grass", "herding"],
          },
          {
            point: "Human factor: Ulaanbaatar offers jobs, schools, hospitals, services and housing",
            keywords: ["jobs", "schools", "hospitals", "services", "housing", "pull"],
          },
        ],
        commonError:
          "Guessing that Ulaanbaatar must have a warm climate because so many Mongolians live there — it is actually extremely cold, and human pull factors explain the urban cluster.",
        difficulty: "core",
        guideRef: "population-density",
        hints: [
          "Start by stating what the average figure (2.2 per km²) hides about internal crowding.",
          "Explain why rural Mongolia is sparse (physical) and why Ulaanbaatar draws people in (human).",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q04",
        question:
          OREFIELD_DATA +
          "\n\n**Calculate** the **percentage increase** in Orefield's population between 2015 and 2025, showing your working. Then **explain** how two human factors drove this growth. [3 marks]",
        marks: 3,
        modelAnswer:
          "Population rose by 54,000 − 40,000 = 14,000 residents. Dividing this gain by the original 2015 total gives 14,000 ÷ 40,000 × 100 = 35%. First, expanding the mine created well-paid jobs, attracting workers and families just as mining employment sustains Kalgoorlie and Fort McMurray. Second, the new railway improved transport links, making it far cheaper and easier to ship minerals out, bring supplies in and commute, which encouraged shops and services to open.",
        markScheme: [
          {
            point: "Correct percentage increase: (54,000 − 40,000) ÷ 40,000 × 100 = 35%",
            keywords: ["35%", "14,000", "14000", "35"],
          },
          {
            point: "Jobs: mine expansion created employment/income attracting workers and families",
            keywords: ["jobs", "employment", "workers", "wages", "income"],
          },
          {
            point: "Transport links: railway eased movement of minerals, supplies and commuters, encouraging businesses and services",
            keywords: ["transport", "railway", "ship", "supplies", "commute", "businesses", "services"],
          },
        ],
        commonError:
          "Dividing the increase (14,000) by the *new* population (54,000) to get 25.9% instead of dividing by the *original* population (40,000).",
        difficulty: "core",
        guideRef: "human-factors",
        hints: [
          "Percentage increase = (new − original) ÷ original × 100 — divide by 40,000, NOT 54,000.",
          "Look at the two events in the table (mine expansion and railway link) and explain how each pulls people in.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q05",
        question:
          "**Explain** the uneven population distribution of **Brazil**, referring to both physical and human factors and naming specific places. [4 marks]",
        marks: 4,
        modelAnswer:
          "Most Brazilians live clustered along the south-east Atlantic coast in major cities such as São Paulo and Rio de Janeiro, leaving the Amazon interior very sparsely populated. Physically, the Amazon basin is covered by dense rainforest that is hard to clear or cross, while heavy rainfall leaches nutrients out of the soil so cleared ground rapidly becomes poor for farming. In human terms, European colonial ports were established along the coast for overseas trade and later attracted industry, jobs, transport links and services. To counterbalance coastal crowding, Brazil's government opened a planned inland capital, Brasília, in 1960 to pull roads, investment and residents into the interior.",
        markScheme: [
          {
            point: "Describes pattern with named places: dense south-east coast (São Paulo, Rio de Janeiro) vs sparse Amazon interior",
            keywords: ["são paulo", "sao paulo", "rio", "south-east", "coast", "amazon"],
          },
          {
            point: "Physical reasons for sparse Amazon: dense rainforest, heavy rain leaching soils / poor fertility, difficult land access",
            keywords: ["rainforest", "leach", "nutrients", "clear", "access", "poor"],
          },
          {
            point: "Human reasons for dense coast: colonial ports, trade, later industry, jobs and services",
            keywords: ["colonial", "ports", "trade", "industry", "jobs", "services"],
          },
          {
            point: "Government planning: Brasília opened inland in 1960 to draw people and investment away from the coast",
            keywords: ["brasília", "brasilia", "1960", "inland", "capital", "government"],
          },
        ],
        commonError:
          "Only explaining why the Amazon is empty without explaining why the south-east coast is densely populated, or leaving out named Brazilian cities.",
        difficulty: "core",
        guideRef: "explaining-distribution",
        hints: [
          "Open by naming both the crowded region (with cities) and the empty region.",
          "Explain the empty interior with physical factors, then the crowded coast and Brasília (1960) with human factors.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q06",
        question:
          "**Explain** what geographers mean by the **snowball effect** (or **cumulative causation**) in population distribution, using **Cairo** or **Sydney** as an example. [3 marks]",
        marks: 3,
        modelAnswer:
          "Cumulative causation describes how success attracts further success over time. First, favourable physical factors — such as the Nile's reliable water and fertile alluvium at Cairo, or Sydney's sheltered natural harbour — decide where early settlers build a town for food or shipping. Once established, that settlement develops human advantages including roads, ports, markets, government offices, universities and jobs. Later generations and migrants keep moving there for these economic and social opportunities even when the original physical reason matters much less, keeping the city dominant.",
        markScheme: [
          {
            point: "Physical factors start the initial settlement (e.g. Nile water/silt at Cairo or natural harbour at Sydney)",
            keywords: ["initial", "early", "first", "water", "harbour", "alluvium"],
          },
          {
            point: "Settlement builds up human advantages: ports, roads, jobs, markets, offices, universities or services",
            keywords: ["roads", "ports", "markets", "jobs", "services", "universities", "offices"],
          },
          {
            point: "Self-reinforcing cycle ('success attracts more success'): later migrants move for human opportunities, keeping Cairo/Sydney dominant",
            keywords: ["success", "later", "migrants", "dominant", "opportunities", "cycle", "keep"],
          },
        ],
        commonError:
          "Only stating why the city started originally without explaining the self-reinforcing chain of jobs, transport and later migration.",
        difficulty: "core",
        guideRef: "world-distribution",
        hints: [
          "Trace the chain in three steps: (1) why people settled FIRST, (2) what human facilities grew next, (3) why newcomers STILL go there today.",
          "Anchor your chain to Cairo (Nile, capital/jobs) or Sydney (1788 port, jobs/services).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q07",
        question:
          "**Canada** has about 41 million people across 9.98 million km² (roughly 4.1 people per km²), with most living near its southern border. **Explain** why northern Canada is sparsely populated while southern cities such as **Toronto** are densely populated, using both physical and human factors. [4 marks]",
        marks: 4,
        modelAnswer:
          "Northern Canada endures long, bitterly cold winters, permanently frozen ground (permafrost) and an extremely short growing season, which make growing crops and constructing buildings very difficult. By contrast, southern Canada enjoys milder temperatures and a longer growing season suited to farming and comfortable towns. On the human side, major southern cities such as Toronto, Montreal and Vancouver provide plentiful jobs, universities, services and strong trade links with the neighbouring USA, pulling in residents and migrants. Meanwhile, the far north has sparse roads and rail links — apart from isolated resource hubs like Fort McMurray's oil sands — discouraging large settlements.",
        markScheme: [
          {
            point: "Northern physical limits: long very cold winters, permafrost and very short growing season hinder farming and building",
            keywords: ["cold", "permafrost", "frozen", "short", "growing season", "winters"],
          },
          {
            point: "Southern physical advantages: milder climate and longer growing season suit farming and settlement",
            keywords: ["milder", "mild", "longer", "farming", "warmer"],
          },
          {
            point: "Southern human pull: cities (Toronto, Montreal, Vancouver) offer jobs, services and US trade links",
            keywords: ["jobs", "trade", "usa", "services", "montreal", "vancouver", "migrants"],
          },
          {
            point: "Northern human barriers: poor transport/few roads and remoteness (except mining/oil sands hubs like Fort McMurray)",
            keywords: ["roads", "rail", "remote", "transport", "fort mcmurray", "oil"],
          },
        ],
        commonError:
          "Writing only about freezing temperatures in the north without adding southern human factors (jobs, services and US trade links).",
        difficulty: "core",
        guideRef: "physical-factors",
        hints: [
          "Contrast north versus south across BOTH physical factors (cold/permafrost vs milder climate) and human factors (remoteness vs jobs and US trade).",
          "Name southern cities or northern resource hubs from the guide to strengthen evidence.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q08",
        question:
          "Geographers study population distribution at **global**, **national** and **local** scales. **Explain** how the main causes of dense and sparse areas differ when shifting from the **global scale** down to the **local scale inside Singapore**. [3 marks]",
        marks: 3,
        modelAnswer:
          "At the global scale, broad physical environments dominate: humanity crowds into warm-temperate and tropical lowlands with reliable water (such as monsoon Asia and Europe) while avoiding polar ice sheets, hot deserts and high mountains. Zooming down to the local scale inside Singapore, climate and relief barely change across the small island, so density contrasts arise mainly from government planning decisions. Planners concentrate high-rise housing in HDB new towns such as Tampines, Punggol and Tengah while keeping areas like the Central Catchment Nature Reserve, military land and Pulau Ubin sparse through zoning and conservation rules.",
        markScheme: [
          {
            point: "Global scale: mainly broad physical zones (temperate/tropical lowlands with water vs deserts, polar cold, high mountains)",
            keywords: ["lowlands", "deserts", "mountains", "temperate", "polar", "broad", "physical"],
          },
          {
            point: "Local scale in Singapore: physical variation is tiny, so planning/zoning decisions dominate (HDB new towns vs Central Catchment Nature Reserve, military land, Pulau Ubin)",
            keywords: ["planning", "zoning", "central catchment", "military", "pulau ubin", "hdb", "tampines", "punggol", "tengah"],
          },
          {
            point: "Explicit comparison linking scale to shifting importance of physical versus human causes",
            keywords: ["whereas", "barely change", "small", "shift", "contrasts", "differ", "human"],
          },
        ],
        commonError:
          "Claiming physical barriers such as deserts or steep mountains explain empty areas inside Singapore — Singapore's sparse patches exist mainly due to deliberate land-use planning.",
        difficulty: "core",
        guideRef: "human-factors",
        hints: [
          "First describe what drives global patterns (whole continents and climate belts).",
          "Then name specific dense and sparse places INSIDE Singapore and state who decides how each patch of land is used.",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q09",
        question:
          SAHARIA_TABLE +
          "\n\n**Calculate** (a) Saharia's national average density, (b) the density of the River Oasis Zone, and (c) the density of the Open Desert Zone (to 1 decimal place). Then **explain** what your answers show about national averages. [4 marks]",
        marks: 4,
        modelAnswer:
          "(a) National average: 25,000,000 ÷ 500,000 = 50 people per km². (b) River Oasis Zone holds 88% × 25,000,000 = 22,000,000 residents on 4% × 500,000 = 20,000 km², giving 22,000,000 ÷ 20,000 = 1,100 people per km². (c) Open Desert Zone holds 12% × 25,000,000 = 3,000,000 residents on 96% × 500,000 = 480,000 km², giving 3,000,000 ÷ 480,000 = 6.25, or 6.3 people per km² to 1 decimal place. These results demonstrate that a single national figure (50 per km²) completely masks extreme internal clustering — nobody actually lives at 50 per km², echoing how Egypt's average of 110 hides roughly 2,090 per km² along the Nile.",
        markScheme: [
          {
            point: "Correct national average: 50 people per km² (25,000,000 ÷ 500,000)",
            keywords: ["50 people", "50 per km", "= 50"],
          },
          {
            point: "Correct River Oasis Zone density: 1,100 people per km² (22,000,000 ÷ 20,000)",
            keywords: ["1,100", "1100", "22,000,000", "20,000"],
          },
          {
            point: "Correct Open Desert Zone density: 6.3 (or 6.25) people per km² (3,000,000 ÷ 480,000)",
            keywords: ["6.3", "6.25", "480,000", "3,000,000"],
          },
          {
            point: "Explains that the national average hides huge internal inequality/clustering (neither zone matches 50, like Egypt)",
            keywords: ["hides", "masks", "internal", "clustering", "neither", "egypt"],
          },
        ],
        commonError:
          "Dividing the River Oasis population (22,000,000) by the *whole* 500,000 km² instead of 4% of the area (20,000 km²), or swapping the population and land percentages.",
        difficulty: "challenge",
        guideRef: "population-density",
        hints: [
          "For (b), calculate BOTH 88% of 25,000,000 people AND 4% of 500,000 km² before dividing.",
          "For (c), calculate 12% of 25,000,000 people AND 96% of 500,000 km², then round 6.25 to 1 decimal place.",
          "Compare all three densities: does either zone look anything like 50 per km²?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-distribution-p4-q10",
        question:
          "\"High population density always causes poverty and poor living conditions.\" To what extent do you agree with this statement? Support your answer with named case studies and figures. [6 marks]",
        marks: 6,
        modelAnswer:
          "Singapore strongly refutes this claim. With roughly 6.0 million residents on about 735 km² — around 8,160 people per km² — it is one of the densest countries on Earth, yet it is wealthy, clean and well managed. Good governance and careful planning make high crowding succeed: HDB high-rise towns (such as Tampines, Punggol and Tengah) pair compact homes with MRT lines, schools, clinics, parks, land reclamation and secure water through Singapore's Four National Taps including desalination.\n\nAt the same time, high density can create serious pressures where wealth or planning are limited. Bangladesh (~1,170 people per km²) faces acute land pressure and vulnerability to monsoon floods and cyclones, while severe urban crowding in Cairo and on Java (~1,150 per km²) has pushed Egypt and Indonesia to build new capitals (the New Administrative Capital and Nusantara). Moreover, sparse density does not guarantee prosperity either: Mongolia averages just 2.2 people per km² yet is far less wealthy than Singapore. Living standards depend on over-population — the balance between people and resources, jobs and infrastructure — not density alone.\n\nOverall, I strongly disagree with the statement. High density does not automatically bring poverty; wealth, governance, technology and urban planning determine whether crowded places thrive or struggle.",
        markScheme: [
          {
            point: "Counter-example of Singapore with figures (~6.0 million / ~735 km² / ~8,160 or 8,000 per km²) showing dense AND wealthy",
            keywords: ["singapore", "8,160", "8160", "8,000", "8000", "735", "wealthy"],
          },
          {
            point: "Explains how Singapore manages high density: HDB new towns, MRT, parks, services, land reclamation or desalination/Four National Taps",
            keywords: ["hdb", "mrt", "parks", "reclamation", "desalination", "tampines", "punggol"],
          },
          {
            point: "Acknowledges crowding pressures elsewhere with named examples (e.g. Bangladesh ~1,170 per km² flood vulnerability, or crowding in Cairo / Java prompting new capitals)",
            keywords: ["bangladesh", "1,170", "1170", "cairo", "java", "nusantara", "pressure"],
          },
          {
            point: "Notes sparse density does not automatically mean wealth (e.g. Mongolia ~2.2 per km²)",
            keywords: ["mongolia", "2.2", "sparse", "guarantee", "low density"],
          },
          {
            point: "Distinguishes high density from over-population (people vs resources, wealth and planning)",
            keywords: ["over-population", "overpopulation", "resources", "planning", "governance", "balance"],
          },
          {
            point: "Clear, justified judgement directly answering 'to what extent'",
            keywords: ["overall", "strongly disagree", "disagree", "conclusion", "determine", "therefore"],
          },
        ],
        commonError:
          "Equating high population density with over-population or poverty, or arguing solely with Singapore without acknowledging real crowding pressures in Bangladesh, Cairo or Java.",
        difficulty: "challenge",
        guideRef: "explaining-distribution",
        hints: [
          "Test the claim immediately with Singapore: dense (~8,160 per km²) yet rich — explain HOW planning makes it work.",
          "Show balance: mention where high density creates real pressures (Bangladesh, Cairo, Java) AND note that low density (Mongolia) is not automatically rich.",
          "Distinguish density from over-population (people vs resources), then end with a clear 'Overall…' judgement.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
