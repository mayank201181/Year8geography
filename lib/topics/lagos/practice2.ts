// Lagos: A Growing Megacity — Written Papers 3 and 4.
// Paper 3: site & situation, chain migration, harbour momentum, natural increase, informal economy, waste/floods, okada ban, density uncertainty, water/power inequality, Makoko upgrading vs demolition.
// Paper 4: NEE status, Eko Atlantic case, creative/tech economy, perceived 'bright lights', obstacles & ECOWAS, linked urban system, BRT vs Rail, Abuja capital move, Olusosun SEE dilemma, Singapore comparison & megaprojects evaluation.
import type { Paper } from "../../types.ts";

const P3_DENSITY_TABLE = `**Resource: two population density estimates for Lagos State (area roughly 3,600 km²).**

| Estimate | Population (approx.) | Density (people per km², approx.) |
|---|---|---|
| Lower estimate | 15 million | 4,167 |
| Higher estimate | 21 million | 5,833 |`;

const P4_LINKED_SYSTEM_TABLE = `**Resource: four urban challenges in Lagos.**

| Challenge | Everyday symptom in Lagos |
|---|---|
| Housing shortage | Over half of residents live in unplanned informal settlements, including lagoon edges and wetlands |
| Go-slow congestion | Commuters spend hours gridlocked on approaches to only three main bridges to Lagos Island |
| Uncollected waste | Collection lags behind growth; rubbish builds up in streets, canals and the 40-hectare Olusosun dump |
| Seasonal flooding | Heavy rainy-season downpours submerge low-lying roads and homes |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "lagos-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "lagos-p3-q01",
        question:
          "Distinguish between the **site** and the **situation** of Lagos, using one geographical feature of Lagos for each. [2 marks]",
        marks: 2,
        modelAnswer:
          "Site is the actual physical land a settlement occupies: Lagos sits on low-lying coastal land, islands (such as Lagos Island, Ikoyi and Victoria Island) and around the sheltered Lagos Lagoon. Situation is a settlement's wider position relative to surrounding places: Lagos lies in south-west Nigeria on the Gulf of Guinea (Bight of Benin), acting as a coastal trade gateway near the border with Benin.",
        markScheme: [
          {
            point: "Defines site (actual land built on) with a Lagos feature (lagoon, islands, low-lying coast, sheltered harbour)",
            keywords: ["actual", "physical", "built on", "occupies", "lagoon", "islands", "harbour", "low-lying"],
          },
          {
            point: "Defines situation (position relative to surroundings) with a Lagos feature (Gulf of Guinea / Bight of Benin / south-west Nigeria / gateway / Benin border)",
            keywords: ["relative", "surroundings", "gulf of guinea", "bight of benin", "south-west", "gateway", "benin"],
          },
        ],
        commonError: "Swapping the two definitions — giving Gulf of Guinea or nearness to Benin as Lagos's site instead of its situation.",
        difficulty: "warmup",
        guideRef: "lagos-location-growth",
        hints: ["Site = the ground right underneath the city; situation = its position compared with nearby seas, countries and trade routes."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "lagos-p3-q02",
        question:
          "Define **chain migration** and explain one way it helps newcomers settle in Lagos. [2 marks]",
        marks: 2,
        modelAnswer:
          "Chain migration is when migrants follow relatives or friends who have already moved to a city. Those existing contacts help new arrivals settle by offering somewhere to stay and linking them to jobs, such as work at a market stall or in the port.",
        markScheme: [
          {
            point: "Defines chain migration: following relatives or friends already living in the city",
            keywords: ["follow", "relatives", "family", "friends", "already", "network"],
          },
          {
            point: "Explains practical help for newcomers (finding housing / accommodation or finding work / jobs)",
            keywords: ["housing", "stay", "room", "accommodation", "jobs", "work", "market stall"],
          },
        ],
        commonError: "Describing chain migration as daily commuting or saying migrants simply travel in groups, rather than following established family or friend networks.",
        difficulty: "warmup",
        guideRef: "push-pull",
        hints: ["Think about who is already waiting in Lagos before a younger relative leaves the village."],
      },
      {
        kind: "written",
        id: "lagos-p3-q03",
        question:
          "Explain how Lagos's coastal **harbour** started a self-reinforcing cycle of urban growth, and why the city continued growing after Nigeria moved its capital to **Abuja** in 1991. [3 marks]",
        marks: 3,
        modelAnswer:
          "Lagos Lagoon provided a sheltered natural harbour, allowing a major port to grow and handle Nigeria's imports and exports. Port trade created jobs in shipping, factories and markets, attracting migrants whose demand then sparked even more businesses and services in a self-reinforcing cycle. Although government ministries moved to Abuja in 1991, Lagos kept its commercial and financial dominance — banks, the stock exchange, company head offices and ports such as Apapa, Tin Can Island and Lekki (2023) — so its economy kept expanding on its own momentum.",
        markScheme: [
          {
            point: "Sheltered lagoon harbour allowed a major trading port to develop",
            keywords: ["sheltered", "natural harbour", "port", "trade", "imports", "exports", "shipping"],
          },
          {
            point: "Cumulative cycle: trade created jobs → attracted people → sparked more businesses and services",
            keywords: ["jobs", "attracted", "migrants", "businesses", "services", "cycle", "demand"],
          },
          {
            point: "Post-1991 momentum: remained commercial/financial capital (banks, stock exchange, ports, headquarters) despite losing government offices",
            keywords: ["commercial", "financial", "banks", "stock exchange", "momentum", "head offices", "apapa", "lekki"],
          },
        ],
        commonError: "Stating that Lagos grew because it was the capital without explaining either the harbour-to-jobs cycle or why growth did not stop in 1991.",
        difficulty: "core",
        guideRef: "lagos-location-growth",
        hints: [
          "Trace the chain step by step: harbour → port → trade → jobs → people → more services.",
          "Ask what Lagos actually lost in 1991 (government offices) versus what stayed behind (ports, banks, markets).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "lagos-p3-q04",
        question:
          "Explain why **natural increase** would cause Lagos's population to keep growing even if migration stopped. Include Nigeria's approximate birth and death rates in your answer. [3 marks]",
        marks: 3,
        modelAnswer:
          "Most migrants who arrive in Lagos are young adults of child-bearing age, so they marry and start families inside the city. Across Nigeria, the birth rate is roughly 35 per 1,000 people per year while the death rate is roughly 11 per 1,000, meaning births far outnumber deaths. That leaves a natural increase of about 24 per 1,000 — or 2.4% per year — so Lagos expands from within even without fresh arrivals.",
        markScheme: [
          {
            point: "Migrants are mostly young adults who start families in the city, raising births",
            keywords: ["young", "child-bearing", "families", "children", "babies"],
          },
          {
            point: "Quotes approximate Nigerian birth rate (~35 per 1,000) and death rate (~11 per 1,000)",
            keywords: ["35", "11", "per 1,000", "per 1000", "outnumber", "exceed"],
          },
          {
            point: "Correctly converts natural increase (~24 per 1,000 = ~2.4% per year) and links to internal growth",
            keywords: ["24", "2.4%", "2.4", "within", "even without"],
          },
        ],
        commonError: "Converting 24 per 1,000 wrongly as 24% instead of dividing by 10 to get 2.4%, or forgetting to link the young age of migrants to higher birth numbers.",
        difficulty: "core",
        guideRef: "push-pull",
        hints: [
          "Start with the age group of most people who migrate to Lagos.",
          "Recall Nigeria's approximate birth rate (35 per 1,000) and death rate (11 per 1,000), then divide the difference by 10 to get a percentage.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "lagos-p3-q05",
        question:
          "Explain **one** advantage and **two** disadvantages of Lagos's large **informal economy** for workers and the city government. [3 marks]",
        marks: 3,
        modelAnswer:
          "A major advantage is that informal work — such as street hawking in the go-slow, tailoring, mechanics or recycling — provides flexible jobs and income for millions of enterprising residents with very little start-up money. However, one disadvantage for workers is that pay is low and unreliable, with no written contracts, sick pay, pensions or workplace safety rules. A second disadvantage hits the city government: because informal businesses are unregistered and untaxed, Lagos State collects far less tax revenue to fund piped water, roads, drains and schools.",
        markScheme: [
          {
            point: "Advantage: flexible jobs/income for millions needing little start-up money (with Lagos example)",
            keywords: ["flexible", "start-up", "startup", "income", "millions", "enterprise", "hawking", "tailor", "mechanics"],
          },
          {
            point: "Worker disadvantage: low/unreliable pay and no sick pay, pensions, contracts or safety rules",
            keywords: ["low", "unreliable", "sick pay", "pension", "safety", "contract", "insecure"],
          },
          {
            point: "Government disadvantage: unregistered/untaxed work means lost tax revenue to pay for public services",
            keywords: ["tax", "revenue", "unregistered", "untaxed", "public services", "fund", "pay for"],
          },
        ],
        commonError: "Claiming that informal work means illegal crime, or listing only disadvantages for workers while missing the loss of tax revenue for the city government.",
        difficulty: "core",
        guideRef: "lagos-challenges",
        hints: [
          "Give one positive point for ordinary workers trying to earn a living quickly.",
          "Split your two disadvantages cleanly: one affecting workers' security, and one affecting the city's tax budget.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "lagos-p3-q06",
        question:
          "Explain how inadequate **waste management** in Lagos causes serious problems both at the **Olusosun** dumpsite and in low-lying neighbourhoods during the rainy season. [4 marks]",
        marks: 4,
        modelAnswer:
          "Rapid population growth has far outpaced municipal waste collection, leaving massive volumes of rubbish piled at open dumps or discarded in streets and canals. At Olusosun in Ojota — a 40-hectare dump where thousands of waste pickers sort recyclables — rotting waste produces methane gas, toxic leachate that pollutes ground and water, and dangerous fires such as the major 2018 blaze, harming respiratory health. Across residential neighbourhoods, uncollected rubbish clogs storm drains and drainage channels. During Lagos's heavy rainy-season downpours, rainwater cannot drain away from flat, low-lying land, triggering flash floods that damage homes and spread water-borne disease.",
        markScheme: [
          {
            point: "Waste collection cannot keep up with rapid growth, so rubbish goes to open dumps or streets/canals",
            keywords: ["outpaced", "keep up", "collection", "uncollected", "dumped", "canals"],
          },
          {
            point: "Olusosun hazards: methane, toxic leachate and fires (e.g. 2018) on the ~40-hectare Ojota site harming health",
            keywords: ["methane", "leachate", "fires", "2018", "40", "ojota", "smoke", "health"],
          },
          {
            point: "Street/drain process: rubbish blocks storm drains and canals",
            keywords: ["blocks", "blocked", "clogs", "clogged", "drains", "drainage"],
          },
          {
            point: "Flood effect: heavy rainwater cannot escape flat low-lying streets, causing floods and spreading disease",
            keywords: ["rainwater", "escape", "flood", "flooding", "disease", "homes"],
          },
        ],
        commonError: "Writing only about Olusosun OR only about blocked drains — full marks require explaining both locations and linking blocked drains to rainy-season flooding.",
        difficulty: "core",
        guideRef: "lagos-challenges",
        hints: [
          "Split your answer into two parts: first the hazards at Olusosun (Ojota), then the chain from street rubbish to rainy-season floods.",
          "Use exact terms from the guide: methane, toxic leachate, 2018 fire, blocked drains.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "lagos-p3-q07",
        question:
          "Explain why Lagos State restricted **okada** (motorcycle taxis) on major highways and central districts from **2020**, and explain **two** negative impacts of the ban. [4 marks]",
        marks: 4,
        modelAnswer:
          "From 2020, Lagos State banned okada from major highways, bridges and several central districts mainly to improve road safety and reduce the high rate of serious motorcycle accidents. One major negative impact was economic: thousands of okada riders worked in the informal economy and suddenly lost their daily livelihood, leaving families with no safety net or sick pay. A second negative impact hit ordinary commuters, who lost a cheap, flexible way to weave past gridlocked traffic or reach main bus and rail stations. Together, these effects made commuting slower and pushed financial hardship onto low-income households.",
        markScheme: [
          {
            point: "Reason for ban: cut motorcycle road accidents and make major roads safer",
            keywords: ["safety", "safer", "accidents", "crashes", "collisions"],
          },
          {
            point: "Negative impact 1 (riders): informal riders lost their jobs / income / livelihood",
            keywords: ["riders", "livelihood", "income", "lost", "informal", "unemployed"],
          },
          {
            point: "Negative impact 2 (passengers): lost a cheap, flexible way through the go-slow (or to reach transit)",
            keywords: ["passengers", "commuters", "cheap", "flexible", "weave", "go-slow", "stations"],
          },
          {
            point: "Developed consequence: longer journeys or severe hardship for poor families without formal support",
            keywords: ["slower", "hardship", "low-income", "poor", "families", "safety net"],
          },
        ],
        commonError: "Stating only that 'people got annoyed' without naming the safety goal AND explaining concrete impacts on both okada riders and ordinary passengers.",
        difficulty: "core",
        guideRef: "lagos-solutions",
        hints: [
          "First state the safety aim behind the 2020 restrictions.",
          "Then think about TWO groups harmed: the riders themselves and the commuters who relied on them.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "lagos-p3-q08",
        question:
          P3_DENSITY_TABLE +
          "\n\nUsing the table, explain why a **40% gap** between estimated densities creates serious practical difficulties for Lagos's city planners. [4 marks]",
        marks: 4,
        modelAnswer:
          "The table shows that choosing 21 million rather than 15 million raises Lagos State's density from about 4,167 to about 5,833 people per km² — a difference of 6 million residents and roughly 1,666 extra people on every square kilometre. If planners budget using the lower estimate when actual numbers are higher, new piped water networks, electricity grids, clinics and schools are built far too small and break down under demand. Housing and mass transit (such as BRT corridors and rail lines) also lag behind real commuting loads, pushing more people into informal settlements and worsening the go-slow. Finally, because funding and political representation often depend on official counts — and sprawl spills into neighbouring Ogun State — arguments over figures delay fair investment.",
        markScheme: [
          {
            point: "Quotes and manipulates table data (4,167 vs 5,833 people/km², or 6 million / ~1,666 per km² gap)",
            keywords: ["4,167", "4167", "5,833", "5833", "6 million", "1,666", "1,667"],
          },
          {
            point: "Under-sizing essential utilities/services (water pipes, electricity grid, schools, clinics overwhelmed)",
            keywords: ["water", "electricity", "schools", "clinics", "hospitals", "too small", "overwhelmed"],
          },
          {
            point: "Housing and transport planning fall behind, driving informal settlements or worse congestion",
            keywords: ["housing", "informal", "transport", "brt", "rail", "go-slow", "congestion"],
          },
          {
            point: "Links uncertainty to budgets/funding disputes or cross-border sprawl into Ogun State",
            keywords: ["funding", "budget", "money", "politics", "dispute", "ogun"],
          },
        ],
        commonError: "Explaining WHY the estimates differ (2006 census, boundaries) without answering how that 40% density gap actually disrupts planners' decisions.",
        difficulty: "challenge",
        guideRef: "lagos-location-growth",
        hints: [
          "Quote both density figures from the table and work out the gap in people (21m − 15m).",
          "Imagine designing water pipes, schools or BRT capacity for 15 million people when 21 million actually turn up.",
          "Think also about funding allocation and sprawl crossing into Ogun State.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "lagos-p3-q09",
        question:
          "Explain why unreliable **water** and **electricity** supplies in Lagos place a much heavier burden on poorer households than on wealthy districts. [4 marks]",
        marks: 4,
        modelAnswer:
          "Lagos's piped water and electricity networks are too small and poorly maintained for a megacity of 15–20+ million, so mains water reaches only a minority of homes and power cuts happen frequently. Poorer households without piped connections must rely on boreholes, wells or private water vendors, paying high unit prices for water that still carries contamination and disease risks. Wealthy districts and private enclaves such as Eko Atlantic can pay for independent power and water systems or run petrol and diesel generators whenever the grid fails, whereas low-income families struggle to afford generator fuel. In crowded neighbourhoods, widespread generator use also produces constant noise and exhaust pollution that further harms residents' health.",
        markScheme: [
          {
            point: "Supply networks too small/poorly maintained → few homes have piped water and power cuts are frequent",
            keywords: ["minority", "few", "poorly maintained", "too small", "power cuts", "frequent"],
          },
          {
            point: "Poor households rely on boreholes, wells or water vendors → high cost and contamination/disease risk",
            keywords: ["boreholes", "wells", "vendors", "sellers", "expensive", "price", "contaminated", "disease"],
          },
          {
            point: "Wealthy areas/Eko Atlantic afford private utilities or generators, whereas poor families struggle with fuel costs",
            keywords: ["eko atlantic", "private", "generators", "petrol", "diesel", "fuel", "afford"],
          },
          {
            point: "Additional environmental/social burden of generators: noise and air pollution from fumes in dense areas",
            keywords: ["noise", "air pollution", "fumes", "exhaust", "health"],
          },
        ],
        commonError: "Writing 'there is no electricity grid in Lagos at all' (it exists but is unreliable) or failing to contrast how rich and poor residents cope differently.",
        difficulty: "challenge",
        guideRef: "lagos-challenges",
        hints: [
          "Address BOTH water and electricity clearly.",
          "Contrast how a low-income family copes (vendors, boreholes, fuel costs) with wealthy districts like Victoria Island or Eko Atlantic.",
          "Remember the hidden health/environmental side effects of petrol and diesel generators.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "lagos-p3-q10",
        question:
          "**'Community-led upgrading is a better way to improve life in informal settlements such as Makoko than demolishing them.'** To what extent do you agree with this statement? [6 marks]",
        marks: 6,
        modelAnswer:
          "Forced clearance causes severe social and economic harm without fixing the housing shortage. In July 2012, Lagos State partly demolished Makoko with only a few days' notice, leaving thousands homeless, and waterfront communities such as Otodo-Gbame were cleared in 2016–17. Demolition destroys residents' shelter and disconnects them from established livelihoods in fishing, fish smoking, timber and trading, pushing displaced families into other informal areas.\n\nCommunity-led upgrading takes a bottom-up approach instead: residents and NGOs draw up regeneration plans requesting clean water points, toilets, schools, safer walkways and secure homes without eviction. This is far cheaper than bulldozing and rebuilding, keeps social ties and jobs intact, and targets basic health needs directly — as shown by World Bank–supported projects upgrading drains, roads and street lighting in several low-income Lagos neighbourhoods.\n\nHowever, upgrading also faces real limitations. Bottom-up schemes are small and local in scale, depend heavily on government funding and secure land rights to expand, and low-lying lagoon sites like Makoko remain exposed to heavy rain, storm surges and lack of mains sewers. Critics may argue that the most flood-prone sections still need planned relocation.\n\nOverall, I agree to a very large extent. Upgrading directly benefits some of Lagos's poorest residents socially and economically while avoiding the trauma of eviction, though it will only succeed at city scale if the state government backs residents with funding, drainage and legal land security.",
        markScheme: [
          {
            point: "Evidence against demolition: July 2012 Makoko partial demolition (or 2016–17 Otodo-Gbame) left thousands homeless and broke livelihoods",
            keywords: ["2012", "demolished", "homeless", "otodo-gbame", "eviction", "fishing", "timber", "livelihoods"],
          },
          {
            point: "Explains how community-led upgrading works: bottom-up plans by residents/NGOs for water, toilets, schools, walkways, secure homes",
            keywords: ["bottom-up", "ngo", "water", "toilets", "schools", "walkways", "secure", "regeneration"],
          },
          {
            point: "Strengths of upgrading: cheaper, keeps communities/jobs together, improves health (e.g. World Bank drains/roads/lighting)",
            keywords: ["cheaper", "together", "health", "world bank", "drains", "lighting", "social ties"],
          },
          {
            point: "Limitations / counter-argument: small local scale, needs state money/land rights, or ongoing flood/storm surge risk over lagoon",
            keywords: ["small", "scale", "funding", "government support", "flood", "storm surge", "sewer", "limitation"],
          },
          {
            point: "Evaluates fairness / who benefits (reaches the poorest residents directly)",
            keywords: ["poorest", "low-income", "who benefits", "socially", "economically"],
          },
          {
            point: "Justified overall judgement answering 'to what extent'",
            keywords: ["overall", "extent", "agree", "judgement", "conclusion", "provided", "therefore"],
          },
        ],
        commonError: "Giving only praise for upgrading without acknowledging its limitations (small scale, need for funding, flood hazards), or forgetting specific dates and names such as July 2012 and Otodo-Gbame.",
        difficulty: "challenge",
        guideRef: "lagos-solutions",
        hints: [
          "Use real Lagos evidence on demolition (July 2012 Makoko, 2016–17 Otodo-Gbame) before contrasting it with bottom-up upgrading.",
          "To score top marks on 'To what extent', include at least one limitation of upgrading too.",
          "End with a clear judgement stating *how far* you agree and what upgrading needs from the state.",
        ],
        strategy: "Weigh both sides then judge",
        solutions: [
          {
            label: "Demolition vs Upgrading comparison",
            steps: [
              "Demolition: July 2012 Makoko / 2016–17 Otodo-Gbame → homelessness, lost fishing/timber livelihoods, no affordable replacement.",
              "Upgrading: bottom-up NGO + resident plans (water, toilets, schools, World Bank drains/lights) → cheaper, keeps community intact.",
              "Limits of upgrading: small scale, needs state funds & land rights, lagoon flood risk remains.",
              "Judgement: agree to a large extent, provided state backing scales it up.",
            ],
          },
          {
            label: "SEE + WHO evaluation",
            steps: [
              "Social: keeps families, schools and community ties together (+), avoids eviction trauma (+).",
              "Economic: protects fishing/timber/trading livelihoods (+), cheaper than mass clearance (+), needs public budget (−).",
              "Environmental: safer toilets/drains cut sewage pollution (+), though low-lying lagoon exposure to storm surges stays hard (−).",
              "Who benefits & judgement: directly helps the poorest residents, so far superior to demolition when supported by the state.",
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
    id: "lagos-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "lagos-p4-q01",
        question:
          "UK GCSE geography courses usually describe **Nigeria** as a **newly emerging economy (NEE)**. Explain **two** features of Nigeria's economy and wealth that justify this label. [2 marks]",
        marks: 2,
        modelAnswer:
          "Nigeria is classed as an NEE because its economy is growing quickly and shifting away from farming towards manufacturing, oil and services such as banking, telecoms and Nollywood. However, wealth is distributed very unequally and millions still live in poverty, so it does not have the broad high living standards of a high-income country.",
        markScheme: [
          {
            point: "Rapidly growing economy shifting from farming towards industry/manufacturing and services",
            keywords: ["shifting", "farming", "industry", "manufacturing", "services", "growing", "banking", "oil"],
          },
          {
            point: "Wealth shared very unequally / many people remain poor, so not yet a high-income country",
            keywords: ["unequal", "inequality", "poor", "poverty", "not yet", "living standards"],
          },
        ],
        commonError: "Writing that NEE means 'a rich country' or 'a country with no farming left' — NEEs have fast growth alongside major inequality and ongoing agriculture.",
        difficulty: "warmup",
        guideRef: "lagos-location-growth",
        hints: ["Explain how Nigeria's economy is changing compared with a low-income country, AND why it is not yet a high-income country."],
      },
      {
        kind: "written",
        id: "lagos-p4-q02",
        question:
          "State **two** reasons why supporters argue that **Eko Atlantic** will benefit Lagos. [2 marks]",
        marks: 2,
        modelAnswer:
          "Supporters argue that Eko Atlantic's long sea wall protects Victoria Island's coastline from coastal erosion and Atlantic storm surges. They also argue that the new district attracts international investment and businesses while creating construction and service jobs.",
        markScheme: [
          {
            point: "Long sea wall protects Victoria Island's coastline from erosion and storm surges",
            keywords: ["sea wall", "erosion", "storm surges", "victoria island", "protect", "coast"],
          },
          {
            point: "Attracts investment / international businesses and creates construction or service jobs (or adds land)",
            keywords: ["investment", "businesses", "jobs", "construction", "economy", "new land"],
          },
        ],
        commonError: "Giving criticisms of Eko Atlantic (expensive, enclave for the rich) when the question specifically asks for *supporters'* arguments.",
        difficulty: "warmup",
        guideRef: "lagos-solutions",
        hints: ["Think of one coastal protection benefit and one economic benefit."],
      },
      {
        kind: "written",
        id: "lagos-p4-q03",
        question:
          "Beyond its ports and banks, explain how Lagos's **creative and technology sectors** challenge the stereotype that Lagos is only a city of urban problems. Include at least **two** named examples. [3 marks]",
        marks: 3,
        modelAnswer:
          "Lagos is a global cultural hub: Nollywood — one of the world's biggest film industries by number of films made — and Afrobeats music, whose artists perform in stadiums worldwide, create thousands of jobs, export Nigerian culture and bring income to the city (alongside fashion and huge markets such as Balogun). In technology, the mainland district of Yaba ('Yabacon Valley') hosts booming start-ups, shown when Lagos payments firm Paystack (founded 2015) was bought by US company Stripe in 2020 for over US$200 million. Together, these industries prove Lagos is full of enterprise, innovation and global investment alongside its infrastructure shortages.",
        markScheme: [
          {
            point: "Named creative example (Nollywood, Afrobeats, fashion, Balogun Market) linked to jobs, income or global reach",
            keywords: ["nollywood", "afrobeats", "film", "music", "balogun", "fashion", "jobs", "worldwide"],
          },
          {
            point: "Named technology example: Yaba ('Yabacon Valley') start-ups or Paystack (bought by Stripe in 2020 for >US$200m)",
            keywords: ["yaba", "yabacon", "start-up", "startup", "paystack", "stripe", "200 million"],
          },
          {
            point: "Explicitly challenges the stereotype: shows enterprise, creativity and investment alongside real problems",
            keywords: ["enterprise", "innovation", "inventive", "investment", "balanced", "not only", "culture"],
          },
        ],
        commonError: "Simply naming Nollywood or Yaba without explaining what they contribute economically or culturally to counter the negative stereotype.",
        difficulty: "core",
        guideRef: "lagos-location-growth",
        hints: [
          "Pick one creative example (Nollywood or Afrobeats) and one tech example (Yaba / Paystack).",
          "Link each named example to jobs, money or international reputation.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "lagos-p4-q04",
        question:
          "Explain why many rural migrants stay in Lagos even when the **'bright lights'** turn out to be harder than they expected. [3 marks]",
        marks: 3,
        modelAnswer:
          "Pull factors are often perceived hopes shaped by overly positive stories, so newcomers frequently face crowded informal housing and low-paid informal jobs rather than easy formal wealth. Even so, irregular city earnings can still beat low, uncertain rural farm incomes and allow migrants to send remittances home to support relatives. In addition, cities offer better access to schools and clinics for children, while continuing drought, floods, poverty or insecurity in rural Nigeria makes returning home an unattractive option.",
        markScheme: [
          {
            point: "Notes gap between perceived 'bright lights' hopes and tough city reality (crowded informal housing/jobs)",
            keywords: ["perceived", "stories", "hopes", "informal", "crowded", "reality", "tough"],
          },
          {
            point: "Economic motive to stay: city earnings can still beat rural farming and fund remittances sent home",
            keywords: ["remittances", "send money", "farm", "wages", "earnings", "income", "beat"],
          },
          {
            point: "Social/push motive to stay: children's schooling/clinics in Lagos, or ongoing drought/conflict/poverty back home",
            keywords: ["school", "schooling", "clinics", "drought", "conflict", "poverty", "left behind"],
          },
        ],
        commonError: "Assuming migrants only stay because they cannot buy a bus ticket back, rather than comparing city remittances and schooling against rural conditions.",
        difficulty: "core",
        guideRef: "push-pull",
        hints: [
          "Start by distinguishing between *perceived* pull factors and reality.",
          "Think of three reasons to stay: money sent home (remittances), children's education, and what awaits them back in the village.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "lagos-p4-q05",
        question:
          "Explain how **intervening obstacles** and regional links under **ECOWAS** shape who migrates to Lagos. [4 marks]",
        marks: 4,
        modelAnswer:
          "Intervening obstacles — such as the cost of transport, long distances (around 1,000 km from northern Nigeria) and the emotional barrier of leaving family behind — can slow migration or stop some rural residents from moving. Because overcoming travel costs and uncertainty is easier for fit, independent workers, most migrants who reach Lagos are young adults rather than elderly or destitute villagers. At the same time, Lagos draws international migrants as well as Nigerians, helped by free movement within the West African regional bloc ECOWAS. This agreement makes it much easier for traders and workers from neighbouring countries such as Benin and across West Africa to move to Lagos for jobs.",
        markScheme: [
          {
            point: "Identifies intervening obstacles (travel cost, distance, leaving family behind)",
            keywords: ["cost", "travel", "distance", "1,000", "leaving family", "fare"],
          },
          {
            point: "Explains how obstacles shape who moves (slows migration; favours young adults rather than elderly/poorest)",
            keywords: ["slow", "young adults", "elderly", "barrier", "afford", "stop"],
          },
          {
            point: "Explains ECOWAS: free movement within the West African regional bloc",
            keywords: ["free movement", "west african", "regional", "bloc", "border"],
          },
          {
            point: "Links ECOWAS to international migrants arriving from neighbouring countries (e.g. Benin) for trade/work",
            keywords: ["neighbouring", "international", "benin", "other countries", "traders", "work"],
          },
        ],
        commonError: "Confusing obstacles with push factors (like drought), or forgetting that Lagos attracts cross-border West African migrants under ECOWAS as well as rural Nigerians.",
        difficulty: "core",
        guideRef: "push-pull",
        hints: [
          "Define intervening obstacles (barriers during the journey) and consider which age group can overcome them most easily.",
          "Remember what ECOWAS allows across borders in West Africa.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "lagos-p4-q06",
        question:
          P4_LINKED_SYSTEM_TABLE +
          "\n\nUsing the table, explain why geographers view Lagos's challenges as a **linked system** driven by rapid growth outpacing infrastructure. Explain at least **two** specific links between challenges. [4 marks]",
        marks: 4,
        modelAnswer:
          "Building formal housing, sewers, roads and power lines is slow and expensive, whereas migrants and natural increase add hundreds of thousands of residents every year — so shortages reinforce each other rather than existing in isolation. First, the shortage of affordable formal housing pushes low-income families to build on wetlands and lagoon edges such as Makoko; paving wetlands stops rainwater soaking into the ground, while unsewered lagoon homes face severe flooding and disease. Second, weak waste collection leaves rubbish dumped in streets and canals, clogging storm drains so heavy rainy-season downpours cannot escape and flood roads — which in turn worsens traffic bottlenecks along the three main bridges. Tackling one problem such as flooding therefore requires fixing connected issues like waste collection and housing at the same time.",
        markScheme: [
          {
            point: "Root cause: population arrives far faster than slow, expensive formal infrastructure can be built",
            keywords: ["slow", "expensive", "faster", "infrastructure", "outpacing", "shortage"],
          },
          {
            point: "Link 1 explained clearly (e.g. housing shortage → building on wetlands/lagoon → reduced infiltration / higher flood & sewage risk)",
            keywords: ["wetlands", "makoko", "soak", "infiltration", "lagoon", "housing shortage", "sewage"],
          },
          {
            point: "Link 2 explained clearly (e.g. uncollected waste → blocked drains → worse flooding, OR limited transit → jammed bridges/go-slow)",
            keywords: ["drains", "clog", "blocked", "rubbish", "bridges", "bottleneck", "flood"],
          },
          {
            point: "System conclusion: one shortage feeds the next, so solutions work best when tackling connected causes together",
            keywords: ["feeds", "reinforce", "connected", "together", "isolation", "root"],
          },
        ],
        commonError: "Describing the four rows of the table separately as a list without showing how ONE challenge actively triggers or worsens ANOTHER.",
        difficulty: "core",
        guideRef: "lagos-challenges",
        hints: [
          "Start with the common root cause behind all four rows: fast population growth versus slow, expensive infrastructure.",
          "Draw arrows in your mind between rows: waste → floods, housing on wetlands → floods, floods → go-slow.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "lagos-p4-q07",
        question:
          "Compare the **BRT (Bus Rapid Transit)** system and the **Lagos Rail Mass Transit (Blue and Red Lines)** as ways of tackling the go-slow. [4 marks]",
        marks: 4,
        modelAnswer:
          "Lagos's first BRT corridor opened in 2008 (about 20 km from Mile 12 to CMS) using dedicated road lanes, whereas the Lagos Rail Mass Transit is much newer, with the Blue Line (Marina to Mile 2, 13 km) opening in 2023 and the Red Line (Agbado to Oyingbo via Ikeja and Yaba) opening in 2024. A key advantage of rail over BRT is that trains run on completely separate tracks, so they cannot be delayed by private cars invading the lane — a frequent problem on BRT routes. However, BRT is cheaper and faster to expand, already serving a larger, growing share of ordinary commuters across more routes, while the rail network still covers only two corridors. Both schemes cut road congestion by moving large numbers per vehicle, yet both face limits: overcrowding and station queues on BRT, and small coverage plus affordability concerns on rail.",
        markScheme: [
          {
            point: "Accurate dates/details for both (BRT 2008 Mile 12–CMS dedicated lanes; Blue Line 2023 Marina–Mile 2 & Red Line 2024 Agbado–Oyingbo)",
            keywords: ["2008", "mile 12", "2023", "2024", "marina", "agbado", "dedicated"],
          },
          {
            point: "Advantage of rail over BRT: separate tracks immune to cars/other vehicles invading bus lanes",
            keywords: ["separate tracks", "invading", "invade", "unaffected", "blocked"],
          },
          {
            point: "Advantage of BRT over rail: cheaper/faster to roll out, larger existing reach for ordinary commuters",
            keywords: ["cheaper", "larger", "more routes", "ordinary", "faster to expand", "small network"],
          },
          {
            point: "Direct comparison of shared strength (high capacity/faster) or contrasting limitations (crowding/queues vs small coverage/fares)",
            keywords: ["both", "whereas", "however", "crowded", "queues", "fares", "capacity"],
          },
        ],
        commonError: "Describing BRT in one paragraph and rail in another with zero direct comparison words ('whereas', 'both', 'however') or mixing up their opening dates.",
        difficulty: "core",
        guideRef: "lagos-solutions",
        hints: [
          "Include exact dates and routes for each scheme to earn case-study credit.",
          "Use comparison words ('whereas', 'unlike', 'both') to contrast cost, scale, lane invasion and crowding.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "lagos-p4-q08",
        question:
          "In **1991**, Nigeria replaced coastal Lagos with **Abuja**, a planned city in the centre of the country, as its national capital. Suggest **two** reasons why Nigeria chose a central, purpose-built capital, and explain what Lagos **lost** and what it **kept**. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, Abuja's central location makes the capital more accessible and politically neutral for a vast, diverse country of 220–230 million people than Lagos tucked into the far south-west corner near Benin. Second, building Abuja from scratch on inland space avoided Lagos's severe overcrowding, narrow island geography and gridlocked bridges, allowing modern government districts to be planned properly. In 1991 Lagos lost its official status as political capital along with many federal government ministries and administrative offices. However, it kept its role as Nigeria's commercial and financial powerhouse — holding the stock exchange, major banks, company headquarters, Apapa, Tin Can Island and Lekki (2023) ports, plus Nollywood, Afrobeats and Yaba's tech scene.",
        markScheme: [
          {
            point: "Reason 1 for Abuja: central position is more accessible/neutral for the whole country than far south-west Lagos",
            keywords: ["central", "middle", "accessible", "neutral", "south-west", "diverse"],
          },
          {
            point: "Reason 2 for Abuja: planned from scratch with room to grow, avoiding Lagos's overcrowding/congestion/cramped islands",
            keywords: ["planned", "scratch", "overcrowding", "congestion", "space", "room to grow"],
          },
          {
            point: "What Lagos lost: political capital status and federal government offices/ministries",
            keywords: ["government offices", "ministries", "political capital", "administrative", "lost"],
          },
          {
            point: "What Lagos kept: commercial/financial hub — banks, stock exchange, ports, headquarters, Nollywood/tech",
            keywords: ["commercial", "financial", "banks", "stock exchange", "ports", "nollywood", "tech"],
          },
        ],
        commonError: "Claiming Lagos is still the capital, or saying Lagos lost its economy when the government relocated to Abuja.",
        difficulty: "challenge",
        guideRef: "lagos-location-growth",
        hints: [
          "Look at Nigeria's map: compare Abuja in the centre with Lagos in the far south-west corner.",
          "Separate political functions (ministries, parliament) from economic functions (ports, banks, Nollywood).",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "lagos-p4-q09",
        question:
          "The **Olusosun** dumpsite in Ojota damages health and the environment, yet thousands of people earn their living there. Explain the **social, economic and environmental (SEE)** dilemma facing planners deciding its future, and suggest **one** fairer way forward. [4 marks]",
        marks: 4,
        modelAnswer:
          "Environmentally, the 40-hectare Olusosun site releases methane gas and toxic leachate into soil and water, and suffers hazardous fires such as the major blaze in 2018. Socially, thick smoke, fumes and unsafe working conditions harm the lungs and safety of waste pickers and surrounding Ojota residents. Economically, however, thousands of informal waste pickers rely on sorting and selling plastics and metals there to feed their families — while also performing vital recycling — so shutting the site overnight would destroy livelihoods and leave city rubbish piling into drains. A fairer solution is to phase out open dumping alongside expanded household recycling (such as LAWMA's Blue Box and Wecyclers) while training and employing former waste pickers in safer, formalised sorting and recycling centres with protective equipment.",
        markScheme: [
          {
            point: "Environmental harm: ~40-hectare dump produces methane, toxic leachate and major fires (e.g. 2018)",
            keywords: ["methane", "leachate", "2018", "fires", "40", "pollutes", "environmental"],
          },
          {
            point: "Social harm: smoke, toxic fumes and unsafe conditions damage health of pickers and nearby residents",
            keywords: ["health", "smoke", "fumes", "lungs", "unsafe", "residents", "social"],
          },
          {
            point: "Economic dilemma: thousands of waste pickers depend on sorting recyclables for income, so sudden closure destroys livelihoods",
            keywords: ["livelihoods", "income", "waste pickers", "plastics", "metals", "recyclables", "economic"],
          },
          {
            point: "Fairer way forward: combine cleaner waste/recycling schemes (LAWMA/Wecyclers) with safer formalised jobs/protective gear",
            keywords: ["wecyclers", "lawma", "blue box", "safer", "formal", "protective", "training", "phase out"],
          },
        ],
        commonError: "Saying 'just close Olusosun immediately' without explaining the economic loss to thousands of waste pickers or proposing how to protect their livelihoods.",
        difficulty: "challenge",
        guideRef: "lagos-challenges",
        hints: [
          "Structure the dilemma explicitly around **E**nvironmental, **S**ocial and **E**conomic points.",
          "Think of how planners can protect BOTH the environment AND the waste pickers' incomes (using LAWMA or Wecyclers as inspiration).",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "lagos-p4-q10",
        question:
          "Compare how reclaimed land is used in **Eko Atlantic (Lagos)** and **Singapore**, and evaluate this statement: **'Large top-down megaprojects are less effective at improving life for ordinary Lagosians than smaller, more affordable schemes.'** [6 marks]",
        marks: 6,
        modelAnswer:
          "Both Singapore and Lagos have reclaimed land from the sea, yet they put it to very different uses. Singapore expanded by roughly a quarter since the 1960s and dedicated much of its reclaimed land to public housing, parks, industry and port terminals serving ordinary citizens, whereas Eko Atlantic (~10 km² beside Victoria Island, behind a sea wall) focuses on luxury offices and apartments for roughly 250,000 wealthy residents and investors.\n\nThis supports the statement that smaller, affordable schemes often help ordinary Lagosians more directly. Expanding BRT bus lanes (first opened 2008), household recycling via LAWMA's Blue Box and Wecyclers' cargo bikes (founded 2012), and bottom-up community upgrading in places like Makoko or World Bank–supported drain and lighting projects are cheaper, keep communities together and target everyday needs for low- and middle-income people.\n\nHowever, not all large top-down projects exclude ordinary residents. Mass-transit rail megaprojects — the Blue Line (2023, Marina–Mile 2) and Red Line (2024, Agbado–Oyingbo) — and the Lekki Deep Sea Port (2023) tackle huge city-wide traffic and trade bottlenecks that small local schemes cannot solve alone, while Eko Atlantic's sea wall does defend Victoria Island from erosion and storm surges (though critics warn it may push erosion elsewhere). Meanwhile, bottom-up schemes remain small in scale without state backing.\n\nOverall, I agree to a large extent when comparing *elite* megaprojects like Eko Atlantic with affordable schemes, because who benefits matters most. Yet Lagos cannot rely on small projects alone: the fairest, most sustainable path combines affordable mass-transit megaprojects (rail and BRT) with wider recycling and state-funded community upgrading.",
        markScheme: [
          {
            point: "Compares land reclamation: Singapore used much reclaimed land for public housing/parks/port, whereas Eko Atlantic (~10 km², ~250,000) focuses on luxury private property",
            keywords: ["singapore", "public housing", "parks", "250,000", "10 km", "luxury", "wealthy"],
          },
          {
            point: "Case for smaller/affordable schemes: BRT (2008), Wecyclers/LAWMA recycling and community upgrading (Makoko/World Bank) reach ordinary/poor residents cheaply",
            keywords: ["brt", "2008", "wecyclers", "lawma", "upgrading", "makoko", "world bank", "affordable"],
          },
          {
            point: "Case for top-down megaprojects: Blue Line (2023), Red Line (2024), Lekki Port (2023) or sea wall tackle city-scale bottlenecks/erosion/investment",
            keywords: ["blue line", "2023", "red line", "2024", "lekki", "sea wall", "bottleneck"],
          },
          {
            point: "Limitation of small/bottom-up schemes: stay small in scale and reach limited areas without government money",
            keywords: ["small", "scale", "limited", "government", "funding", "state backing"],
          },
          {
            point: "Applies evaluation criteria (WHO benefits / SEE sustainability, e.g. erosion shift or affordability)",
            keywords: ["who benefits", "sustainable", "erosion", "ordinary", "enclave", "fairest"],
          },
          {
            point: "Nuanced, justified judgement distinguishing elite megaprojects from public-benefit mass transit + local upgrading",
            keywords: ["overall", "agree", "extent", "combine", "both", "judgement", "conclusion"],
          },
        ],
        commonError: "Treating ALL megaprojects as identical — lumping public rail lines (Blue and Red Lines) in with luxury real estate (Eko Atlantic) instead of asking WHO benefits from each.",
        difficulty: "challenge",
        guideRef: "lagos-solutions",
        hints: [
          "Open by contrasting how Singapore used its reclaimed land versus how Eko Atlantic uses its 10 km².",
          "Ask whether *every* large top-down project is bad for ordinary people — think about the Blue and Red rail lines versus Eko Atlantic.",
          "Finish with a balanced judgement weighing WHO benefits and scale.",
        ],
        strategy: "Weigh both sides then judge",
        solutions: [
          {
            label: "Who benefits + scale approach",
            steps: [
              "Reclamation contrast: Singapore (public housing, parks, port for wide public) vs Eko Atlantic (~10 km², ~250,000 wealthy residents).",
              "Small/affordable schemes: BRT (2008), Wecyclers/LAWMA, Makoko/World Bank upgrading → high fairness, lower cost, but small local scale.",
              "Large top-down schemes: Blue/Red rail lines (2023/2024) & Lekki Port (2023) tackle megacity scale; Eko Atlantic protects coast but excludes most.",
              "Judge: agree strongly for elite megaprojects, but Lagos needs BOTH public-transit megaprojects and bottom-up upgrading.",
            ],
          },
          {
            label: "SEE sustainability approach",
            steps: [
              "Social: community upgrading & BRT/rail reach ordinary/poor residents (+), Eko Atlantic deepens inequality (−).",
              "Economic: Lekki Port & mass transit cut congestion costs (+); Wecyclers creates local income (+); small schemes lack funding (−).",
              "Environmental: recycling & mass transit cut waste/emissions (+); Eko Atlantic sea wall protects Victoria Island (+) but risks shifting erosion (−).",
              "Judge overall based on combining scale with fairness.",
            ],
          },
        ],
      },
    ],
  },
];
