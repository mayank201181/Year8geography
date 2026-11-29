// Protecting Coral Reefs: The Great Barrier Reef — Written Papers 3 and 4 (20 written exam-style questions).
import type { Paper } from "../../types.ts";

const RESILIENCE_TABLE =
  "**Fictional reef survey before and after a marine heatwave (illustrative data)**\n\n| Survey reef | Local protection & water quality | Hard coral cover before (%) | Hard coral cover 1 year after (%) | Hard coral cover 5 years after (%) |\n|---|---|---|---|---|\n| Reef K | Green no-take zone; low farm run-off; starfish culled | 38 | 22 | 35 |\n| Reef L | Open to fishing; murky farm run-off; starfish outbreak | 38 | 20 | 14 |";

const SISTERS_FACT_BOX =
  "**Fact box: Sisters' Islands Marine Park, Singapore**\n\n- Announced by NParks in **2014**; covers about **40 hectares** around Big Sister's Island, Little Sister's Island, and the western reefs of St John's Island and Pulau Tekukor.\n- Around **60%** of Singapore's original reef area has been lost to land reclamation, yet remaining waters still hold **more than 250 species of hard coral**.\n- Collecting marine life is banned; guided intertidal walks and dive trails welcome visitors, while Little Sister's Island is kept mainly for conservation and research.\n- In **2024**, NParks launched an initiative aiming to plant about **100,000 corals** over roughly ten years.";

const NURSERY_TRIAL_TABLE =
  "**Fictional 12-month coral-gardening monitoring trial (illustrative data)**\n\n| Coral type tested | Fragments planted | Fragments alive after 12 months | Monitoring notes |\n|---|---|---|---|\n| Type A (fast-growing branching) | 100 | 85 | Grew rapidly, but bleached severely during a short warm spell |\n| Type B (slow-growing boulder) | 100 | 78 | Grew slowly, showed little bleaching during the same warm spell |";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "protecting-reefs-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "protecting-reefs-p3-q01",
        question:
          "State **two** reasons — one **environmental** and one **social** — why the Great Barrier Reef matters apart from its tourism income. [2 marks]",
        marks: 2,
        modelAnswer:
          "Environmentally, the reef supports extraordinary biodiversity — including more than 1,500 fish species, roughly 400 kinds of hard coral and six of the world's seven marine turtle species — while also breaking up ocean waves to shield Queensland's coast from erosion and storm damage. Socially, it is culturally vital as the Sea Country of more than 70 Aboriginal and Torres Strait Islander Traditional Owner groups who have cared for it for thousands of years.",
        markScheme: [
          {
            point: "Environmental reason: huge biodiversity (>1,500 fish, ~400 hard coral, 6 of 7 turtle species, dugongs/sharks/whales) or coastal wave protection",
            keywords: ["biodiversity", "1,500", "400", "turtle", "dugong", "waves", "erosion", "coastal protection"],
          },
          {
            point: "Social/cultural reason: Sea Country / culture and identity of Aboriginal and Torres Strait Islander Traditional Owners (>70 groups)",
            keywords: ["traditional owners", "sea country", "aboriginal", "torres strait", "culture", "culturally", "identity"],
          },
        ],
        commonError: "Giving two economic points (such as jobs and hotel spending) when the question specifically asks for environmental and social importance.",
        difficulty: "warmup",
        guideRef: "gbr-facts",
        hints: [
          "Use the SEE framework — you need the E (environmental) and S (social), skipping economic.",
          "Think about marine wildlife or wave protection for environmental, and Traditional Owners for social.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q02",
        question:
          "Distinguish between a **green (Marine National Park)** zone and a **pink (Preservation)** zone on the Great Barrier Reef. [2 marks]",
        marks: 2,
        modelAnswer:
          "A green Marine National Park zone is a no-take area covering about 33% of the park since 2004: fishing and collecting are banned, yet visitors are still allowed to boat, swim, snorkel and dive there. By contrast, a pink Preservation zone is strictly no-entry without a special permit, keeping tiny reference areas almost completely untouched.",
        markScheme: [
          {
            point: "Green zone = no-take (no fishing/collecting), but people may still visit to boat, swim, snorkel or dive",
            keywords: ["no-take", "no take", "no fishing", "snorkel", "dive", "visit", "33%"],
          },
          {
            point: "Pink zone = no entry at all without a permit (strictly untouched)",
            keywords: ["no entry", "no-entry", "permit", "cannot enter", "untouched"],
          },
        ],
        commonError: "Writing that nobody is allowed inside green zones — green means 'look but don't take', whereas pink means 'keep out without a permit'.",
        difficulty: "warmup",
        guideRef: "management-strategies",
        hints: [
          "Use the memory hook: 'Green = Grab nothing; Pink = Please keep out.'",
          "State clearly what visitors *can* do in a green zone that they *cannot* do in a pink zone.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q03",
        question:
          "Explain how green **no-take zones** can help **corals** stay healthy and also benefit **fishers** working outside the protected zone. [3 marks]",
        marks: 3,
        modelAnswer:
          "Banning fishing protects plant-eating fish such as parrotfish, which graze seaweed that would otherwise overgrow and smother young coral colonies, while predatory fish may also help eat young crown-of-thorns starfish and keep the food web balanced. Because fish inside the sanctuary are not caught, they grow much larger and produce far more eggs. Those larvae and adult fish then drift across the boundary to restock nearby fished reefs — a 'spillover' effect that can improve catches for fishers outside.",
        markScheme: [
          {
            point: "Grazing fish (e.g. parrotfish) keep seaweed from smothering young coral / balanced food web (or predators eating young starfish)",
            keywords: ["parrotfish", "graze", "seaweed", "smother", "food web", "predatory"],
          },
          {
            point: "Protected fish grow bigger and produce far more eggs inside the no-take sanctuary",
            keywords: ["bigger", "larger", "more eggs", "breed", "reproduce"],
          },
          {
            point: "Larvae or fish drift out to restock nearby fished areas ('spillover' effect), helping fishers",
            keywords: ["spillover", "spill over", "drift", "larvae", "restock", "catches"],
          },
        ],
        commonError: "Saying green zones protect coral simply because boats cannot enter them — boats and snorkellers can enter green zones, so the ecological mechanism works through fish and the food web.",
        difficulty: "core",
        guideRef: "management-strategies",
        hints: [
          "What do herbivorous reef fish like parrotfish eat that competes with young coral?",
          "How does leaving fish unfished change their body size and egg production?",
          "Recall the name of the process where larvae drift out into adjacent fishing grounds.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q04",
        question:
          "Explain the process of **coral bleaching**, and clarify why a bleached coral colony is **not** automatically dead. [3 marks]",
        marks: 3,
        modelAnswer:
          "Corals live near their upper temperature limit, so if sea water stays about 1 °C or more above the normal summer maximum for several weeks, the polyps become heat-stressed. The microscopic algae (zooxanthellae) inside their tissue begin releasing harmful chemicals, so the coral expels them, turning white as its skeleton shows through and starting to starve because those algae supplied most of its food. However, bleached coral is still alive: if water temperatures fall back soon enough, the algae can return and the colony recovers, though prolonged heat will kill it.",
        markScheme: [
          {
            point: "Trigger: sea water stays ~1 °C or more above normal summer maximum for several weeks",
            keywords: ["1 °c", "1°c", "summer maximum", "several weeks", "heat-stressed", "heat stress", "temperature"],
          },
          {
            point: "Mechanism: stressed zooxanthellae (algae) release harmful chemicals and are expelled, turning coral white and depriving it of food (starving)",
            keywords: ["zooxanthellae", "expel", "harmful chemicals", "white", "starve", "starving", "skeleton"],
          },
          {
            point: "Clarification: still alive initially — if water cools soon enough it can regain its algae and recover, otherwise it dies",
            keywords: ["still alive", "cools", "fall", "regain", "return", "recover"],
          },
        ],
        commonError: "Describing bleaching simply as 'hot water kills the coral white' — you must mention the expelled algae (zooxanthellae), starvation, and the fact that recovery is still possible if temperatures drop.",
        difficulty: "core",
        guideRef: "evaluating-management",
        hints: [
          "Start with the temperature trigger: how much hotter than normal summer maximum, and for how long?",
          "Name the tiny algae inside coral polyps and explain why the polyp expels them.",
          "Explain the difference between a starving coral that cools down quickly and one that stays overheated.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q05",
        question:
          "A coastal development project is planned near a fringing reef in Singapore's Southern Islands. Explain **how** land reclamation and dredging harm nearby corals, and explain why **rescuing and transplanting** corals before work starts is only a partial solution. [3 marks]",
        marks: 3,
        modelAnswer:
          "Land reclamation physically buries coastal reef habitat — around 60% of Singapore's original reef area has already been lost this way — while dredging and construction stir up thick plumes of sediment. That murky silt blocks sunlight so the microscopic algae (zooxanthellae) inside coral tissue cannot photosynthesise properly, and settling mud smothers living polyps. Moving coral fragments away to nurseries and transplanting them onto bare rock helps save some colonies, yet restoration is slow, small-scale and still vulnerable to marine heatwaves, so it cannot fully replace protecting healthy natural reefs in the first place.",
        markScheme: [
          {
            point: "Reclamation buries reef habitat (~60% of Singapore's original reef area lost) and dredging stirs up sediment plumes",
            keywords: ["buries", "60%", "habitat", "sediment", "plumes", "silt"],
          },
          {
            point: "Biological harm: murky water blocks sunlight needed by zooxanthellae/algae to photosynthesise, and settling mud smothers polyps",
            keywords: ["sunlight", "zooxanthellae", "photosynthesise", "smothers", "polyps", "murky"],
          },
          {
            point: "Why rescuing/transplanting is only partial: slow, small-scale, transplants still bleach in heatwaves, not a substitute for protecting healthy reefs",
            keywords: ["slow", "small-scale", "heatwaves", "bleach", "substitute", "protecting healthy"],
          },
        ],
        commonError: "Saying reclamation only removes space on land without explaining how sediment plumes in the water cut sunlight and smother nearby corals that are not directly buried.",
        difficulty: "core",
        guideRef: "protecting-reefs-elsewhere",
        hints: [
          "Think of TWO ways reclamation and dredging harm reefs: direct burial AND murky water travelling sideways.",
          "Connect murky sediment to sunlight and the algae living inside coral polyps.",
          "End by explaining why coral restoration cannot completely substitute for conserving intact reefs.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q06",
        question:
          "Using the **multiplier effect**, explain how the Great Barrier Reef generates wealth for coastal towns such as Cairns — and why this makes the local economy **fragile**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Tourists travel to Queensland to see a unique coral reef they cannot find elsewhere, spending money on dive boats, hotels, food, flights and guides; a 2017 Deloitte Access Economics study estimated the reef added about A$6.4 billion a year and supported roughly 64,000 jobs. Those tourism businesses pay wages to local crews, pilots and hotel workers, who spend their earnings in local shops and services, circulating and multiplying wealth across towns like Cairns. However, this reliance creates economic fragility because visitor demand depends on healthy, vibrant coral. If repeated bleaching or reef degradation kills the coral, tourist numbers drop and both direct tourism jobs and secondary local businesses collapse too.",
        markScheme: [
          {
            point: "Direct tourist spending on boats/hotels/food/guides (citing 2017 estimate: ~A$6.4 billion a year / ~64,000 jobs)",
            keywords: ["6.4", "billion", "64,000", "deloitte", "2017", "hotels", "boats"],
          },
          {
            point: "Multiplier mechanism: businesses employ local people who spend their wages again in local shops/services",
            keywords: ["wages", "spend", "local", "shops", "services", "multiplying", "circulating"],
          },
          {
            point: "Dependence on reef health: tourists pay specifically to see living, healthy coral",
            keywords: ["healthy", "vibrant", "unique", "depends", "attraction", "living"],
          },
          {
            point: "Fragility: if coral dies (e.g. from bleaching), tourism declines and jobs/local businesses collapse too",
            keywords: ["dies", "bleaching", "collapse", "drop", "lose jobs", "secondary"],
          },
        ],
        commonError: "Listing tourism jobs without explaining the second step of the multiplier (workers spending wages locally) or forgetting to explain why the economy is fragile.",
        difficulty: "core",
        guideRef: "gbr-facts",
        hints: [
          "Quote the dated 2017 Deloitte figures (~A$6.4 billion, ~64,000 jobs) to ground the direct spending.",
          "Trace what happens to the money AFTER a hotel or dive boat pays its staff.",
          "Then ask: what happens to the whole chain if the coral turns dead and grey?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q07",
        question:
          "Explain how **tourism management** on the Great Barrier Reef — using permits, public moorings, the Environmental Management Charge and **Eye on the Reef** — reduces harm while keeping the reef open to visitors. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, every commercial operator must hold a permit from GBRMPA, which limits how many boats use busy sites and enforces strict codes of conduct so popular reefs are not overcrowded or damaged. Second, public moorings give boats fixed buoys to tie onto instead of dropping heavy anchors and chains that smash slow-growing coral. Third, visitors on commercial trips pay a small Environmental Management Charge that passes to GBRMPA to help pay for patrols, research and park management. Finally, operators and visitors report sightings of coral health, bleaching or crown-of-thorns starfish through Eye on the Reef, giving managers vital daily monitoring across a huge park.",
        markScheme: [
          {
            point: "Permits from GBRMPA control operator numbers/locations and enforce rules to prevent overuse",
            keywords: ["gbrmpa", "limits", "how many", "codes of conduct", "overcrowded", "control"],
          },
          {
            point: "Public moorings let boats tie to fixed buoys instead of dropping anchors that break coral",
            keywords: ["fixed buoys", "tie", "anchors", "chains", "smash", "break"],
          },
          {
            point: "Environmental Management Charge raises money from visitors to fund patrols, research and management",
            keywords: ["fund", "pay for", "patrols", "research", "fee", "raises money"],
          },
          {
            point: "Eye on the Reef turns operators/visitors into monitors reporting bleaching, starfish or coral health",
            keywords: ["report", "sightings", "monitoring", "starfish", "bleaching", "data"],
          },
        ],
        commonError: "Simply naming the four tools without explaining HOW each one physically protects coral, raises funds or supplies monitoring data.",
        difficulty: "core",
        guideRef: "management-strategies",
        hints: [
          "Cover all four named tools — one clear sentence explaining *how* each one works.",
          "Connect moorings directly to anchor damage, and the visitor charge to funding park management.",
          "Think about why tour crews out on the water every day are valuable to GBRMPA scientists.",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q08",
        question:
          `Study the table for two neighbouring Great Barrier Reef sites.\n\n${RESILIENCE_TABLE}\n\nUsing figures from the table, explain what these results show about **local management** and **ecosystem resilience**. [4 marks]`,
        marks: 4,
        modelAnswer:
          "Both reefs suffered a sharp initial drop during the heatwave — Reef K fell from 38% to 22% coral cover and Reef L fell from 38% to 20% — which shows that green zones and local rules cannot keep warm water out or prevent coral bleaching. However, over the next four years Reef K bounced back strongly from 22% to 35%, because clear water, unfished grazing fish and starfish culling gave it high resilience to regrow quickly. By contrast, Reef L kept declining from 20% down to 14%, as murky farm run-off shaded surviving polyps and crown-of-thorns starfish ate the colonies that could have seeded recovery. Overall, local management does not stop global heatwaves, but it builds resilience and buys the reef vital time between events.",
        markScheme: [
          {
            point: "Both reefs dropped sharply in year 1 (38% → 22% at Reef K; 38% → 20% at Reef L), proving local rules cannot prevent marine heatwaves/bleaching",
            keywords: ["22%", "20%", "cannot", "prevent", "bleaching", "warm water"],
          },
          {
            point: "Reef K recovered strongly (22% → 35%) due to high resilience from clear water, grazing fish and starfish culling",
            keywords: ["35%", "bounced back", "recovered", "grazing", "clear water", "culling"],
          },
          {
            point: "Reef L continued to fall (20% → 14%) because run-off shaded coral and starfish ate surviving colonies",
            keywords: ["14%", "declining", "shaded", "ate", "surviving", "blocked"],
          },
          {
            point: "Overall synthesis: local management builds resilience / 'buys time' for recovery between heatwaves",
            keywords: ["buys", "time", "between", "overall", "resilience", "bounce back"],
          },
        ],
        commonError: "Looking only at the 5-year numbers and claiming green zones stopped bleaching — you must cite year 1 (38% down to 22%) to show Reef K STILL bleached before recovering.",
        difficulty: "challenge",
        guideRef: "evaluating-management",
        hints: [
          "Compare BOTH reefs in year 1 first: did the green zone stop Reef K from losing coral?",
          "Now compare what happened from year 1 to year 5 at Reef K (22% → 35%) versus Reef L (20% → 14%).",
          "Connect the difference in recovery directly to the idea of 'resilience' and 'buying time'.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q09",
        question:
          `Read the fact box.\n\n${SISTERS_FACT_BOX}\n\nUsing the fact box and your own knowledge, evaluate the **strengths** and **limitations** of Singapore's approach to protecting its coral reefs. [4 marks]`,
        marks: 4,
        modelAnswer:
          "A major strength is that Singapore protects remarkably rich biodiversity in a small footprint: despite losing around 60% of original reef area to reclamation, safeguarding over 250 hard coral species (roughly a third of the world's total) by banning collection and reserving Little Sister's Island mainly for conservation and research protects key refuges. Another strength is combining active restoration — rescuing corals from reclamation sites, growing them in NParks nurseries and aiming to plant 100,000 corals over a decade — with public guided walks and dive trails that educate city residents. However, the park's 40-hectare scale is tiny next to busy shipping lanes, dredging and sediment-heavy water, and restoration is slow and labour-intensive. Most importantly, transplanted corals still bleach when seas overheat, so Singapore's local work is valuable but cannot replace protecting healthy reefs and cutting global greenhouse gas emissions.",
        markScheme: [
          {
            point: "Strength — biodiversity & targeted protection (>250 species / ~third of world's hard coral protected; no collecting; Little Sister's for research/conservation)",
            keywords: ["third", "biodiversity", "refuges", "safeguarding", "banning", "research"],
          },
          {
            point: "Strength — active restoration & education (rescuing corals from reclamation, nurseries, 100,000 target, guided walks educating city residents)",
            keywords: ["rescuing", "nurseries", "educate", "residents", "active restoration", "100,000"],
          },
          {
            point: "Limitation — tiny scale (~40 ha) vs ongoing urban pressures (shipping, dredging, murky sediment; slow/small-scale restoration)",
            keywords: ["tiny", "shipping", "dredging", "sediment", "slow", "small-scale", "labour"],
          },
          {
            point: "Limitation/judgement — transplanted corals still bleach in warming seas, so restoration needs global emissions cuts and protecting existing reefs",
            keywords: ["bleach", "overheat", "global", "emissions", "cannot replace", "warming"],
          },
        ],
        commonError: "Simply copying the four bullet points from the fact box instead of grouping them into strengths versus limitations and adding a reasoned judgement.",
        difficulty: "challenge",
        guideRef: "protecting-reefs-elsewhere",
        hints: [
          "Do not just copy facts — explain WHY each fact is a strength or a limitation.",
          "Think about the threats outside the 40-hectare boundary: shipping, dredging, sediment, and ocean warming.",
          "End with a brief overall verdict on what Singapore's nurseries can and cannot achieve.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "protecting-reefs-p3-q10",
        question:
          "\"The Australian Government should immediately ban all commercial fishing and coal exports near the Great Barrier Reef, because protecting a UNESCO World Heritage Site matters more than money.\" To what extent do you agree with this statement? [6 marks]",
        marks: 6,
        modelAnswer:
          "There are strong environmental arguments in favour of the statement. Burning coal exported through Queensland ports adds to global carbon dioxide emissions, driving ocean acidification and the marine heatwaves behind five mass bleaching events from 2016 to 2024; port dredging beside the reef also threatens nearby coral, contributing to UNESCO considering an 'In Danger' listing in 2021. Extending bans on commercial fishing could likewise boost grazing fish such as parrotfish and lift resilience across all 2,900 reefs. However, an immediate total ban has major social and economic flaws. Sustainable management balances today's livelihoods with future conservation: zoning already makes about 33% of the park green no-take while letting fishers earn an income in regulated blue and yellow zones, and Australia's economy funds conservation while reef tourism itself adds roughly A$6.4 billion a year and 64,000 jobs (2017 estimate). Moreover, even halting Australia's coal exports alone would not cool the ocean unless other nations also cut emissions. Overall, I partly agree: Australia should phase down fossil fuel exports alongside global climate agreements, enforce the 2015 dredge-spoil dumping ban and tighten farm run-off rules, but a balanced zoning system is more sustainable than an outright total fishing ban.",
        markScheme: [
          {
            point: "Agrees (climate/ports): coal exports add to global CO₂ driving repeated bleaching (2016–2024) & acidification; port dredging risks coral / UNESCO 'In Danger' concern (2021)",
            keywords: ["carbon dioxide", "co2", "bleaching", "2016", "2024", "acidification", "dredging", "in danger"],
          },
          {
            point: "Agrees (biodiversity): stopping commercial fishing would boost fish stocks/grazers and reef resilience",
            keywords: ["parrotfish", "grazing", "resilience", "2,900", "fish stocks", "boost"],
          },
          {
            point: "Disagrees (sustainable balance/livelihoods): total fishing ban hurts fishers' livelihoods; zoning already protects ~33% green no-take while allowing regulated fishing",
            keywords: ["livelihoods", "sustainable", "33%", "no-take", "zoning", "balance"],
          },
          {
            point: "Disagrees (economic & global limits): economy funds management (and reef supports ~A$6.4bn / ~64,000 jobs, 2017); Australia alone cannot stop global warming without other countries cutting emissions",
            keywords: ["6.4", "64,000", "other nations", "other countries", "alone", "funds"],
          },
          {
            point: "Practical alternative/middle ground: international climate agreements, enforcing 2015 dredge-spoil ban, farm water-quality rules, phased transition",
            keywords: ["phase down", "climate agreements", "dredge-spoil", "2015", "farm", "run-off"],
          },
          {
            point: "Supported qualified judgement weighing both sides ('Overall, I partly agree…')",
            keywords: ["overall", "partly agree", "to some extent", "judgement", "therefore", "however"],
          },
        ],
        commonError: "Writing a one-sided essay that either ignores fishers' livelihoods and global scale or dismisses the climate link between Australia's coal exports and mass bleaching.",
        difficulty: "challenge",
        guideRef: "evaluating-management",
        hints: [
          "Paragraph 1: build the strongest environmental case for banning coal exports and fishing (bleaching years, UNESCO, resilience).",
          "Paragraph 2: challenge an immediate total ban using sustainable management (33% zoning, fishers' jobs, global scale of emissions).",
          "Paragraph 3: reach a qualified judgement ('Overall, I partly agree…') suggesting a realistic middle path.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "protecting-reefs-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "protecting-reefs-p4-q01",
        question:
          "Explain why geographers say the Great Barrier Reef is **not** \"one single giant reef\", supporting your answer with **two** figures from the case study. [2 marks]",
        marks: 2,
        modelAnswer:
          "Rather than one continuous wall of coral, it is a vast chain and system made up of about 2,900 separate individual reefs. Alongside those reefs lie roughly 900 islands, stretching about 2,300 km along Queensland across a Marine Park of roughly 344,000 km².",
        markScheme: [
          {
            point: "Identifies it as a chain/system of about 2,900 separate reefs",
            keywords: ["2,900", "2900", "separate", "chain", "system", "individual"],
          },
          {
            point: "Second accurate scale figure: ~900 islands, ~2,300 km long, or ~344,000 km² Marine Park",
            keywords: ["900", "islands", "2,300", "2300", "344,000", "344000"],
          },
        ],
        commonError: "Simply writing 'it is really big' without explaining that it consists of ~2,900 separate reefs and giving a second scale figure.",
        difficulty: "warmup",
        guideRef: "gbr-facts",
        hints: [
          "Recall the key misconception: it is a chain of separate reefs, not one continuous wall.",
          "Include at least two figures: ~2,900 reefs, ~900 islands, ~2,300 km or ~344,000 km².",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q02",
        question:
          "State **two** reasons why Singapore's remaining coral reefs manage to persist despite sitting beside one of the world's busiest ports. [2 marks]",
        marks: 2,
        modelAnswer:
          "First, many of Singapore's more than 250 hard coral species are naturally tough and adapted to surviving in cloudy, sediment-rich sea water. Second, conservation work by NParks — including protecting 40 hectares at Sisters' Islands Marine Park (2014) with a ban on collecting, rescuing corals ahead of reclamation, and growing fragments in nurseries — actively safeguards and restores remaining habitats.",
        markScheme: [
          {
            point: "Natural adaptation: many of Singapore's >250 hard coral species are tough / adapted to cloudy, sediment-rich water",
            keywords: ["adapted", "tough", "cloudy", "sediment", "murky", "250"],
          },
          {
            point: "Active human protection/restoration: Sisters' Islands Marine Park (2014, ~40 ha), NParks nurseries, rescuing corals before reclamation, ban on collecting",
            keywords: ["sisters", "nparks", "nurseries", "rescuing", "2014", "40 hectares", "collecting"],
          },
        ],
        commonError: "Claiming Singapore's sea water is crystal clear like remote Pacific islands — its waters are actually murky with sediment, which makes coral resilience and protection remarkable.",
        difficulty: "warmup",
        guideRef: "protecting-reefs-elsewhere",
        hints: [
          "Give one natural biological reason (how Singapore's corals cope with murky water).",
          "Give one human management reason (what NParks does at Sisters' Islands and reclamation sites).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q03",
        question:
          "Explain the link between **farm fertiliser run-off** and **crown-of-thorns starfish** outbreaks, and describe how divers control outbreaks on the Great Barrier Reef. [3 marks]",
        marks: 3,
        modelAnswer:
          "Heavy rain washes excess fertiliser off coastal farms into rivers and out into the reef lagoon, where extra nutrients trigger blooms of plankton. Because crown-of-thorns starfish larvae feed on plankton, far more larvae survive to adulthood and spark coral-eating outbreaks. To control outbreaks, trained divers locate individual starfish and give each one a single injection of bile salts or vinegar, which kills it without harming coral — focusing their efforts on priority reefs that matter most for tourism and supplying coral larvae to other reefs.",
        markScheme: [
          {
            point: "Nutrient chain: fertiliser washed via rivers creates plankton blooms, helping far more starfish larvae survive into outbreaks",
            keywords: ["nutrients", "plankton", "blooms", "larvae", "survive", "rivers"],
          },
          {
            point: "Diver culling method: trained divers inject each starfish once with bile salts or vinegar, killing it without harming coral",
            keywords: ["inject", "injection", "bile salts", "vinegar", "without harming"],
          },
          {
            point: "Prioritisation: culling focuses on key tourism reefs and reefs that supply coral larvae to other reefs",
            keywords: ["priority", "tourism", "supplying", "key reefs", "other reefs"],
          },
        ],
        commonError: "Saying fertiliser directly poisons coral or claiming divers spray poison across the whole reef — fertiliser acts through plankton blooms and larvae, and divers inject one starfish at a time.",
        difficulty: "core",
        guideRef: "management-strategies",
        hints: [
          "Trace the four-step chain: fertiliser → rivers → plankton → starfish larvae.",
          "Name the two harmless-to-coral substances divers inject.",
          "Explain WHICH reefs dive teams target first since they cannot cover all ~2,900 reefs.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q04",
        question:
          "Identify **three** stakeholder groups on the Great Barrier Reef (other than commercial fishers and tourism operators) and state what each group wants from the reef or its catchment. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, farmers (such as sugar cane, banana and cattle producers) in Queensland's river catchments want profitable crops and grazing land without heavy extra costs. Second, marine scientists from organisations like AIMS and universities want reliable monitoring data and protected study sites, often calling for stricter limits on users. Third, more than 70 Aboriginal and Torres Strait Islander Traditional Owner groups want to care for their Sea Country, keep traditional uses alive and have a stronger voice in reef decisions.",
        markScheme: [
          {
            point: "Farmers (sugar cane/cattle/banana): profitable crops and grazing in river catchments",
            keywords: ["farmers", "sugar cane", "cattle", "banana", "profitable", "crops", "grazing"],
          },
          {
            point: "Scientists (AIMS/universities): monitoring data and protected study sites / stricter limits",
            keywords: ["scientists", "aims", "monitoring", "study sites", "data", "research"],
          },
          {
            point: "Traditional Owners (care for Sea Country / voice in decisions) OR Governments/GBRMPA (protect reef & support jobs/exports) OR Ports/shipping/coal mining (export coal & ship goods)",
            keywords: ["traditional owners", "sea country", "governments", "gbrmpa", "ports", "shipping", "coal"],
          },
        ],
        commonError: "Naming only the stakeholder groups without stating what each group actually wants, or repeating fishers and tour operators when the question excluded them.",
        difficulty: "core",
        guideRef: "gbr-facts",
        hints: [
          "Check the question rule: skip commercial fishers and tourism operators.",
          "Pick three distinct groups from: catchment farmers, scientists (AIMS), Traditional Owners, governments/GBRMPA, or ports/shipping/coal companies.",
          "Give a clear goal ('what they want') for every group you name.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q05",
        question:
          "Explain how **ocean acidification** and **stronger cyclones** make it harder for the Great Barrier Reef to recover after marine heatwaves. [3 marks]",
        marks: 3,
        modelAnswer:
          "As the sea absorbs extra atmospheric carbon dioxide from global emissions, ocean acidification makes sea water more acidic, which slows down coral polyps as they try to build strong limestone skeletons. Meanwhile, stronger tropical cyclones generate powerful storm waves that physically snap and smash coral colonies, especially delicate fast-growing branching corals that grew back after earlier bleaching. Because both are global climate-driven pressures acting on top of frequent heatwaves, corals are weakened and broken faster than they can regrow during the short gaps between bleaching events.",
        markScheme: [
          {
            point: "Ocean acidification: sea absorbs extra CO₂, making water more acidic so corals struggle to build limestone skeletons",
            keywords: ["carbon dioxide", "co2", "acidic", "skeleton", "skeletons", "limestone"],
          },
          {
            point: "Stronger cyclones: intense storm waves physically break/smash fragile coral colonies",
            keywords: ["waves", "smash", "break", "snap", "fragile", "branching"],
          },
          {
            point: "Compounding effect: global climate threats slow regrowth and undo recovery between frequent bleaching events",
            keywords: ["global", "slow", "regrow", "gaps", "bleaching", "weakened"],
          },
        ],
        commonError: "Confusing ocean acidification with coral bleaching — bleaching is triggered by high temperature expelling algae, whereas acidification is caused by dissolved CO₂ weakening coral skeletons.",
        difficulty: "core",
        guideRef: "evaluating-management",
        hints: [
          "Start with the gas that causes ocean acidification and what it does to coral skeletons.",
          "Next explain the physical damage caused by stronger cyclones.",
          "Finish by linking both threats to why recovery between heatwaves becomes much slower.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q06",
        question:
          "Read the two stakeholder views about coastal ports beside the Great Barrier Reef.\n\n- **Port manager:** \"Queensland exports coal and cargo through our ports, bringing vital jobs and revenue, so shipping channels must stay deep enough for large vessels.\"\n- **Marine scientist:** \"Digging channels stirs up muddy plumes that cut sunlight, and dumping spoil inside the Marine Park smothers nearby reefs.\"\n\nExplain why these two groups disagree, and describe how the **Reef 2050 Plan** (2015) responded to this issue. [4 marks]",
        marks: 4,
        modelAnswer:
          "The port manager prioritises economic gains — keeping deep shipping lanes open so Queensland can export coal and sustain jobs and government revenue. The marine scientist prioritises reef ecology, because dredging stirs up murky sediment that blocks sunlight from zooxanthellae and can bury living coral polyps. Their interests clash directly because expanding port access generates export wealth while degrading water quality and coral habitat right beside the reef. Under the joint Australian and Queensland Reef 2050 Long-Term Sustainability Plan, dumping dredged sea-bed material from new port projects inside the Marine Park was banned in 2015, alongside long-term targets for water quality and biodiversity.",
        markScheme: [
          {
            point: "Port manager's priority: economic benefits of coal exports, shipping jobs and revenue",
            keywords: ["economic", "coal", "export", "jobs", "revenue", "shipping"],
          },
          {
            point: "Scientist's priority: protecting coral from murky sediment blocking sunlight for algae / smothering polyps",
            keywords: ["sediment", "murky", "sunlight", "zooxanthellae", "bury", "smother", "polyps"],
          },
          {
            point: "Explains the conflict: deepening ports boosts economic exports at the direct expense of reef habitats",
            keywords: ["clash", "conflict", "expense", "degrading", "priorities", "economic"],
          },
          {
            point: "Reef 2050 response: banned dumping dredged sea-bed material (dredge spoil) from new port projects inside the Marine Park in 2015 (and set long-term targets)",
            keywords: ["banned", "2015", "dredged", "sea-bed", "seabed", "targets", "australian and queensland"],
          },
        ],
        commonError: "Saying the Reef 2050 Plan closed Queensland's coal ports — it banned dumping dredge spoil from new port projects inside the Marine Park, not port exports themselves.",
        difficulty: "core",
        guideRef: "management-strategies",
        hints: [
          "Contrast the economic priority of the port with the environmental priority of the scientist.",
          "Explain clearly WHY expanding port channels harms coral biology (light and smothering).",
          "Name the specific 2015 rule introduced under the Reef 2050 Plan for new port projects.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q07",
        question:
          `Study the table showing results from a fictional coral-gardening trial.\n\n${NURSERY_TRIAL_TABLE}\n\nCalculate the survival percentage for each coral type, and explain why the **monitoring** step of coral gardening is vital before scaling up planting. [4 marks]`,
        marks: 4,
        modelAnswer:
          "After 12 months, Type A had an 85% survival rate (85 ÷ 100 × 100) while Type B had a 78% survival rate (78 ÷ 100 × 100). Although Type A grew faster and had slightly higher survival initially, monitoring revealed a crucial trade-off: Type A bleached badly during a warm spell, whereas slower-growing Type B tolerated the heat far better. Checking survival, growth and bleaching lets scientists learn which species and sites perform best, so the next round of transplanting can include more heat-tolerant corals instead of planting fragile colonies that die in the next heatwave. Monitoring also highlights restoration's real-world limit: if seas keep overheating, even carefully selected transplants remain at risk without global emissions cuts.",
        markScheme: [
          {
            point: "Correct survival percentages: Type A = 85% and Type B = 78%",
            keywords: ["85%", "78%"],
          },
          {
            point: "Identifies trade-off: Type A grew faster/higher survival but bleached severely, while Type B grew slower but tolerated heat better",
            keywords: ["trade-off", "tolerated", "bleached badly", "heat", "faster", "slower"],
          },
          {
            point: "Why monitoring matters: teaches scientists which species/sites survive best so future planting improves (e.g. using heat-tolerant corals)",
            keywords: ["learn", "which species", "next round", "heat-tolerant", "improves", "fragile"],
          },
          {
            point: "Caveat/limit: even monitored transplants still face overheating unless global warming / emissions are cut",
            keywords: ["overheating", "emissions", "global", "limit", "risk", "heatwave"],
          },
        ],
        commonError: "Recommending Type A alone simply because 85% is higher than 78%, ignoring the monitoring notes showing that Type A bleached severely.",
        difficulty: "core",
        guideRef: "protecting-reefs-elsewhere",
        hints: [
          "Work out both percentages first: (alive ÷ planted) × 100.",
          "Read the monitoring notes column carefully — why would planting ONLY Type A be risky?",
          "Link your answer to Step 4 of the coral gardening cycle ('learn which species do best').",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q08",
        question:
          "Explain why **UNESCO** considered listing the Great Barrier Reef as **'World Heritage in Danger'** (notably in 2021), why Australia lobbied against the listing, and whether such a listing alone could save the reef. [4 marks]",
        marks: 4,
        modelAnswer:
          "UNESCO considered an 'In Danger' listing because repeated mass bleaching events (2016, 2017, 2020, 2022 and 2024), climate threats and missed or slow farm water-quality targets put the reef's outstanding universal value at risk. Australia lobbied strongly against it because the label could harm its international reputation and tourism industry (estimated at about A$6.4 billion a year and 64,000 jobs in 2017), arguing it was already investing heavily through 33% green zones, the Reef 2050 Plan and roughly A$443 million given to the Great Barrier Reef Foundation in 2018; as a result, the reef has not been listed so far. Even if UNESCO did list it, an 'In Danger' status alone could not save the reef: it would raise global attention and political pressure, yet it cannot physically cool ocean temperatures or force all nations to cut greenhouse gas emissions.",
        markScheme: [
          {
            point: "Why UNESCO considered it: repeated mass bleaching (e.g. 2016–2024), climate threats and missed/slow water-quality targets threatening its World Heritage value",
            keywords: ["bleaching", "2016", "2024", "water-quality", "targets", "climate"],
          },
          {
            point: "Why Australia lobbied against it: feared harm to reputation/tourism (~A$6.4bn, ~64,000 jobs, 2017) and highlighted local investment (Reef 2050, 33% green zones, ~A$443m)",
            keywords: ["reputation", "tourism", "6.4", "64,000", "443", "reef 2050", "33%"],
          },
          {
            point: "Accurately states outcome: has NOT been listed as 'In Danger' so far",
            keywords: ["not been listed", "so far", "not listed", "avoided"],
          },
          {
            point: "Judgement on whether listing alone saves the reef: no — it adds global attention/pressure, but cannot physically cool seas or cut worldwide emissions alone",
            keywords: ["pressure", "attention", "cool", "emissions", "cannot", "worldwide"],
          },
        ],
        commonError: "Claiming UNESCO already put the Great Barrier Reef on the 'In Danger' list or removed its World Heritage status — it considered listing it, but has not done so far.",
        difficulty: "challenge",
        guideRef: "evaluating-management",
        hints: [
          "Break the question into three parts: (1) UNESCO's evidence, (2) Australia's reasons and the outcome, (3) what a listing can and cannot physically change.",
          "Double-check the factual status: has the reef actually been placed on the 'In Danger' list?",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q09",
        question:
          "Compare **crown-of-thorns starfish culling** by divers with **farm water-quality regulations** (such as Queensland's 2019 rules and wetland restoration) as strategies to reduce starfish damage on the Great Barrier Reef. [4 marks]",
        marks: 4,
        modelAnswer:
          "Starfish culling acts immediately on the symptom: trained divers inject each starfish once with bile salts or vinegar, protecting live coral on high-value tourism and larval-source reefs without harming surrounding wildlife. However, culling is slow, costly, can only cover selected priority reefs out of roughly 2,900, and must be repeated whenever new outbreaks arrive. By contrast, Queensland's farm regulations (strengthened in 2019 for sugar cane, banana and cattle farms) and wetland restoration tackle a root local cause by cutting fertiliser and soil run-off, reducing plankton blooms so fewer starfish larvae survive across wide areas. Yet farm rules take years to show results, cost farmers money and key water-quality targets have been missed — so both strategies work best together, with culling protecting priority reefs now while cleaner water reduces future outbreaks.",
        markScheme: [
          {
            point: "Culling strength (immediate/symptom): single injections of bile salts/vinegar immediately protect key tourism & larval-source reefs safely",
            keywords: ["symptom", "immediately", "bile salts", "vinegar", "priority", "tourism"],
          },
          {
            point: "Culling limitation: slow, costly, covers only selected reefs out of ~2,900, and must be repeated each outbreak",
            keywords: ["slow", "costly", "2,900", "repeated", "selected"],
          },
          {
            point: "Farm rules/wetlands strength (long-term/cause): cutting fertiliser/soil run-off from cane/banana/cattle farms reduces plankton blooms and starfish larvae across wide areas",
            keywords: ["cause", "fertiliser", "plankton", "larvae", "sugar cane", "cattle", "banana"],
          },
          {
            point: "Balanced comparison/verdict: farm rules are slower and targets have been missed/cost farmers, so combining both strategies works best",
            keywords: ["missed", "together", "combining", "whereas", "by contrast", "both"],
          },
        ],
        commonError: "Describing culling and farm rules in separate paragraphs without comparing 'symptom vs cause' or 'short-term vs long-term' trade-offs.",
        difficulty: "challenge",
        guideRef: "management-strategies",
        hints: [
          "Use comparison words ('by contrast', 'whereas', 'both') throughout your answer.",
          "Distinguish treating the *symptom* (killing adult starfish now) from tackling the *cause* (fewer plankton blooms for larvae).",
          "Give a limitation of EACH strategy before concluding why managers use both together.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "protecting-reefs-p4-q10",
        question:
          "\"Individual actions — such as using reef-safe sunscreen or taking the MRT — make too little difference to save coral reefs; only governments and international agreements really matter.\" To what extent do you agree with this statement? [6 marks]",
        marks: 6,
        modelAnswer:
          "There is real weight to the argument that governments and global agreements do the heavy lifting. Only national and state governments can enforce laws across vast areas — such as GBRMPA's 33% green zones, Queensland's 2019 farm rules, Singapore's Sisters' Islands Marine Park (2014) and NParks' 2024 plan to plant 100,000 corals — and only international climate agreements can cut global CO₂ emissions fast enough to slow the marine heatwaves causing mass bleaching. On their own, one student's MRT trip is tiny globally, and scientists still debate how large the impact of sunscreen chemicals like oxybenzone really is. However, dismissing individual action goes too far. Directly on the reef, keeping fins up, never touching or collecting coral and choosing eco-certified mooring operators protect fragile polyps immediately — especially on tiny 40-hectare parks like Sisters' Islands beside a big city. At home and globally, millions of shoppers choosing sustainably certified seafood reduce overfishing, collective energy savings lower demand for fossil fuels, and joining citizen science or public campaigns supplies data and pressures governments to pass stricter laws (such as sunscreen restrictions in Hawaii and Palau). Overall, I partly agree: governments and international agreements are indispensable for stopping ocean warming, yet individual choices protect local reefs today and build the public pressure that makes government action happen.",
        markScheme: [
          {
            point: "Agrees (government scale): governments enforce marine parks/laws/funding (e.g. GBRMPA 33% green zones, Queensland farm rules, Sisters' Islands 2014, NParks 100,000 corals)",
            keywords: ["gbrmpa", "33%", "sisters", "nparks", "100,000", "laws", "farm rules"],
          },
          {
            point: "Agrees (global scale & limits of 1 person): international agreements needed to cut global CO₂/bleaching; single person's share is tiny & oxybenzone impact still debated",
            keywords: ["co2", "bleaching", "tiny", "oxybenzone", "debated", "international"],
          },
          {
            point: "Disagrees (direct on-the-reef impact): keeping fins up, not touching/collecting coral & using eco-certified mooring operators protect fragile polyps right away (vital on 40-ha parks)",
            keywords: ["fins", "touching", "collecting", "mooring", "polyps", "40-hectare", "40 hectares"],
          },
          {
            point: "Disagrees (collective consumer & civic action): sustainable seafood cuts overfishing; collective energy savings add up; citizen science/campaigns supply data & push governments (e.g. Hawaii/Palau)",
            keywords: ["seafood", "overfishing", "citizen science", "campaigns", "pressure", "hawaii", "palau"],
          },
          {
            point: "Connects scales: reef protection works best across individual, national and global scales together",
            keywords: ["scales", "collective", "public pressure", "together", "indispensable"],
          },
          {
            point: "Supported qualified judgement weighing both sides ('Overall, I partly agree…')",
            keywords: ["overall", "partly agree", "to some extent", "however", "therefore", "judgement"],
          },
        ],
        commonError: "Either dismissing individual actions completely or exaggerating that sunscreen and recycling alone can stop marine heatwaves — strong answers link all three scales (individual, government, global).",
        difficulty: "challenge",
        guideRef: "protecting-reefs-elsewhere",
        hints: [
          "Paragraph 1: explain why governments and global climate treaties really are essential (cite GBR and Singapore examples).",
          "Paragraph 2: argue why individuals still matter at three scales — on the reef, at home (seafood/energy) and as campaigners/citizen scientists.",
          "Paragraph 3: end with a qualified verdict linking individual pressure to government action.",
        ],
        strategy: "Think at different scales",
      },
    ],
  },
];
