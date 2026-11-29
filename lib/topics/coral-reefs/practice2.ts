// Coral Reefs & Their Threats — Written Papers 3 and 4 (20 written exam-style questions).
import type { Paper } from "../../types.ts";

const SITE_SURVEY_TABLE =
  "**Coastal survey data for three tropical sites (illustrative data)**\n\n| Site | Sea temp range (°C) | Depth (m) | Salinity (ppt) | Water & sea bed |\n|---|---|---|---|---|\n| J | 25–28 | 9 | 35 | Clear, low nutrients, rocky shelf |\n| K | 26–29 | 6 | 18 | Muddy river plume, soft silt |\n| L | 13–21 | 12 | 35 | Clear, cold western ocean current, rocky |";

const RECOVERY_SURVEY_TABLE =
  "**Reef bleaching survey before and after a marine heatwave (illustrative data)**\n\n| Reef | Living coral cover before (%) | Living coral cover 1 year after (%) | Heatwave above summer max |\n|---|---|---|---|\n| Alpha | 40 | 24 | +1.5 °C for 6 weeks |\n| Beta | 25 | 15 | +1.0 °C for 5 weeks |";

const WAVE_ENERGY_TABLE =
  "**Storm wave energy reaching two stretches of a low-lying atoll coast (illustrative data)**\n\n| Stretch of coast | Reef condition | Incoming storm wave energy (units) | Share of wave energy absorbed by reef (%) |\n|---|---|---|---|\n| Coast A | Healthy fringing reef | 500 | 97 |\n| Coast B | Degraded reef (bleached and anchor-damaged) | 500 | 70 |";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "coral-reefs-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "coral-reefs-p3-q01",
        question: "State **two** reasons why scientists classify coral as an **animal** rather than a plant or a rock. [2 marks]",
        marks: 2,
        modelAnswer:
          "First, a coral is built by tiny soft-bodied polyps that are closely related to jellyfish and sea anemones, not plants or minerals. Second, each polyp has a central mouth ringed by tentacles with stinging cells that stretch out at night to catch tiny drifting animals (zooplankton) for food, whereas it is the microscopic algae living inside its tissue that photosynthesise.",
        markScheme: [
          {
            point: "Built by living soft-bodied polyps related to jellyfish / sea anemones (not plants/rocks)",
            keywords: ["polyp", "jellyfish", "anemone", "soft-bodied", "soft bodied"],
          },
          {
            point: "Polyps have a mouth and stinging tentacles to catch zooplankton (do not photosynthesise themselves)",
            keywords: ["tentacles", "mouth", "stinging", "zooplankton", "catch"],
          },
        ],
        commonError: "Saying coral is an animal simply because it is alive — plants are alive too, so you must give animal features such as polyps, mouths, tentacles or catching zooplankton.",
        difficulty: "warmup",
        guideRef: "what-are-reefs",
        hints: ["Think about what a polyp looks like and which sea creatures it is related to.", "How does a polyp feed itself at night?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q02",
        question:
          "Explain why reef-building corals need both **low-nutrient water** and a **hard sea-floor surface** to grow well. [2 marks]",
        marks: 2,
        modelAnswer:
          "Corals need low-nutrient water because extra nutrients from fertiliser or sewage help fast-growing seaweed and algae bloom, overgrowing and shading the coral. They also need a hard surface such as rock or old reef because young polyps must attach firmly to begin building skeletons and cannot settle on soft, shifting mud.",
        markScheme: [
          {
            point: "Low nutrients stop fast-growing seaweed/algae from overgrowing and shading coral",
            keywords: ["seaweed", "overgrow", "shade", "shading", "bloom", "smother"],
          },
          {
            point: "Hard surface (rock/old reef) lets young polyps attach/settle, unlike soft mud",
            keywords: ["attach", "settle", "rock", "old reef", "soft mud", "shifting"],
          },
        ],
        commonError: "Assuming high nutrients are good for coral polyps — in fact corals thrive in clean, low-nutrient sea water while extra nutrients favour seaweed.",
        difficulty: "warmup",
        guideRef: "where-reefs-grow",
        hints: ["What competes with coral when nutrients such as fertiliser are added to sea water?", "Why can a young coral larva not anchor itself onto loose mud?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q03",
        question:
          "Coral is an animal, yet reef-building corals depend on shallow, sunlit water. Explain why an animal needs sunlight, and explain how this same requirement shapes a reef growing around a slowly sinking volcanic island. [3 marks]",
        marks: 3,
        modelAnswer:
          "Coral polyps need sunlight because microscopic algae called zooxanthellae live inside their tissue and photosynthesise, passing sugars that provide up to about 90% of the coral's food. Around a slowly sinking (subsiding) volcanic island, polyps dragged too deep into darker water lose light and die, leaving dead limestone foundations below. Meanwhile, living coral near the sunlit surface thrives and keeps adding new calcium carbonate layers upwards, turning a fringing reef into a barrier reef and finally an atoll ring once the island disappears.",
        markScheme: [
          {
            point: "Zooxanthellae (algae) inside coral tissue need sunlight to photosynthesise and provide most (~90%) of the polyp's food",
            keywords: ["zooxanthellae", "photosynthesise", "photosynthesis", "90%", "sugars", "food"],
          },
          {
            point: "As the island sinks, deeper coral dragged out of the sunlight dies and leaves limestone foundations",
            keywords: ["dies", "dark", "too deep", "foundations", "dead"],
          },
          {
            point: "Living coral near the sunlit surface keeps growing upwards (fringing → barrier → atoll)",
            keywords: ["upwards", "surface", "calcium carbonate", "barrier", "atoll", "fringing"],
          },
        ],
        commonError: "Saying that coral polyps carry out photosynthesis themselves, or claiming the coral reef sinks down with the island instead of growing upwards towards the light.",
        difficulty: "core",
        guideRef: "what-are-reefs",
        hints: ["Which microscopic partner living inside the polyp actually uses sunlight?", "What happens to coral dragged into dark water as the island subsides?", "Where do new living polyps keep adding limestone?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q04",
        question:
          "Using a coral reef **food web**, explain how overfishing **parrotfish** can harm the coral itself and affect **predators** higher up the web. [3 marks]",
        marks: 3,
        modelAnswer:
          "Parrotfish are important grazers that scrape seaweed and turf algae off the reef. If too many parrotfish are caught, seaweed grows unchecked and spreads over the coral, blocking sunlight and smothering polyps. As coral dies and loses its complex shelter and food supply, top predators such as reef sharks, groupers and moray eels lose both prey and habitat, causing their populations to decline and upsetting the whole food web.",
        markScheme: [
          {
            point: "Identifies parrotfish as grazers that eat seaweed / turf algae",
            keywords: ["grazer", "seaweed", "turf algae", "scrape"],
          },
          {
            point: "Fewer grazers → seaweed spreads, shades and smothers the coral",
            keywords: ["spread", "smother", "shade", "overgrow", "blocking sunlight"],
          },
          {
            point: "Knock-on effect on named predators (reef sharks, groupers, moray eels): less prey/habitat, food web upset",
            keywords: ["shark", "grouper", "moray", "prey", "habitat", "decline", "upset"],
          },
        ],
        commonError: "Saying parrotfish eat coral polyps or protect coral by chasing starfish — parrotfish protect coral by grazing seaweed, and reef sharks eat parrotfish.",
        difficulty: "core",
        guideRef: "value-of-reefs",
        hints: ["What is the parrotfish's job in the reef food web?", "What takes over the reef when grazers disappear?", "Name a predator at the top of the reef food web and trace what happens to its food and shelter."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q05",
        question:
          SITE_SURVEY_TABLE +
          "\n\nIdentify which site is best for a coral reef, and explain why the other **two** sites are unsuitable. Use figures from the table. [4 marks]",
        marks: 4,
        modelAnswer:
          "Site J is best because its sea temperature (25–28 °C) sits inside the ideal 18–29 °C range, it is shallow enough for sunlight (9 m, well inside the top 25 m), its salinity (35 ppt) is normal sea water (32–42 ppt), and it has clear, low-nutrient water over a hard rocky shelf. Site K is unsuitable because fresh river water drops its salinity to 18 ppt, stressing polyps, and its muddy plume blocks sunlight for zooxanthellae while soft silt stops young polyps settling and smothers them. Site L is unsuitable because a cold western current pulls winter temperatures down to 13 °C, below the 18 °C minimum so coral grows too slowly or dies.",
        markScheme: [
          {
            point: "Selects Site J with supporting figures (25–28 °C, 9 m, 35 ppt, clear/rocky/low nutrients)",
            keywords: ["site j", "25–28", "25-28", "35 ppt", "rocky"],
          },
          {
            point: "Site K fails due to low salinity (18 ppt, below 32–42 ppt) from fresh river water",
            keywords: ["18 ppt", "fresh", "32", "low salinity", "stress"],
          },
          {
            point: "Site K also fails due to mud/sediment blocking light or soft silt preventing attachment/smothering",
            keywords: ["blocks", "sunlight", "smother", "settle", "silt", "sediment"],
          },
          {
            point: "Site L fails because 13 °C is below the ~18 °C minimum due to the cold current",
            keywords: ["13", "below", "too cold", "18 °c", "18°c", "grows too slowly"],
          },
        ],
        commonError: "Identifying Site J correctly but forgetting to quote the actual numbers from the table or missing the salinity failure at Site K.",
        difficulty: "core",
        guideRef: "where-reefs-grow",
        hints: ["Test each site against the coral growth checklist: 18–29 °C, top 25 m, 32–42 ppt, clear, low nutrients, hard surface.", "Quote exact figures for all three sites.", "Notice that Site K breaks more than one condition."],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q06",
        question:
          "Explain the difference between a **bleached** coral and a **dead** coral, and state what decides which outcome happens after a marine heatwave. [3 marks]",
        marks: 3,
        modelAnswer:
          "A bleached coral is stressed and starving after expelling its zooxanthellae, so its white limestone skeleton shows through clear tissue, yet the polyps are still alive. By contrast, a dead coral has starved completely, leaving only an empty skeleton that gets overgrown by seaweed and slowly crumbles. The decisive factor is how long the high temperature lasts: if the sea cools quickly, zooxanthellae can move back in and the coral recovers, whereas if the heat drags on for weeks the coral dies.",
        markScheme: [
          {
            point: "Bleached coral is still alive (stressed/starving after expelling zooxanthellae, white skeleton shows through)",
            keywords: ["still alive", "expel", "zooxanthellae", "clear tissue", "starving"],
          },
          {
            point: "Dead coral cannot recover and its bare skeleton is overgrown by seaweed / crumbles",
            keywords: ["seaweed", "overgrown", "crumbles", "empty", "cannot recover"],
          },
          {
            point: "Duration of heat decides: cools quickly → algae return and recover; heat lasts → starves and dies",
            keywords: ["cools quickly", "return", "recover", "how long", "heat lasts", "duration"],
          },
        ],
        commonError: "Writing that bleached coral is already dead, instead of clearly contrasting living stressed polyps with dead coral skeletons.",
        difficulty: "core",
        guideRef: "coral-bleaching",
        hints: ["Use a contrast word like 'whereas' or 'by contrast' to compare bleached and dead coral.", "Think of the two branches on the bleaching flow diagram: 'cools quickly' versus 'heat lasts'."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q07",
        question:
          "Explain **two** different ways that **farming** inland beside a coast (such as sugar-cane and cattle farms near the Great Barrier Reef) can harm offshore coral reefs. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, heavy rain erodes bare soil from farmland into rivers, which carry muddy plumes out to sea. The suspended sediment clouds the water so less sunlight reaches the zooxanthellae for photosynthesis, and settling mud can smother living polyps. Second, fertiliser washed off fields adds excess nutrients to reef waters. These nutrients fuel blooms of fast-growing seaweed that overgrow and shade corals, and they also increase plankton so more crown-of-thorns starfish larvae survive, triggering outbreaks that eat large areas of coral.",
        markScheme: [
          {
            point: "Soil erosion/sediment washes into rivers and forms cloudy plumes over inshore reefs",
            keywords: ["soil", "sediment", "rivers", "plume", "cloudy", "murky"],
          },
          {
            point: "Sediment blocks sunlight for zooxanthellae / slows photosynthesis or smothers polyps",
            keywords: ["sunlight", "light", "photosynthesis", "smother", "zooxanthellae"],
          },
          {
            point: "Fertiliser run-off adds nutrients that cause seaweed/algae to bloom and shade coral",
            keywords: ["fertiliser", "nutrients", "seaweed", "overgrow", "shade", "bloom"],
          },
          {
            point: "Extra nutrients boost plankton so more crown-of-thorns starfish larvae survive, leading to outbreaks",
            keywords: ["plankton", "crown-of-thorns", "crown of thorns", "larvae", "outbreak", "starfish"],
          },
        ],
        commonError: "Writing vaguely that 'farm pollution kills coral' without separating soil (sediment blocking light) from fertiliser (nutrients feeding seaweed and starfish larvae).",
        difficulty: "core",
        guideRef: "local-threats",
        hints: ["Split farm run-off into two specific substances washed off fields by rain: soil and fertiliser.", "Use cause → process → effect for each substance.", "Link extra nutrients to both seaweed and a coral-eating starfish."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q08",
        question:
          "‘Even though Singapore's coral reefs are tiny and sit beside one of the world's busiest ports, they are still well worth protecting.’ Explain **two** reasons that support this view, using specific Singapore facts. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, Singapore's reefs still hold remarkable biodiversity for their size: despite losing about 60% of original reef area to reclamation, more than 250 species of hard coral survive on fringing and patch reefs around Southern Islands such as Pulau Hantu, Kusu Island and the Sisters' Islands, sheltering young fish and giant clams. Second, they are valuable for education, conservation and research: Sisters' Islands Marine Park (established in 2014, covering about 40 hectares) runs guided intertidal walks, dive trails and coral nurseries. Studying these hardy corals that cope with murky, low-light water also helps scientists learn how reefs may survive stress in changing oceans.",
        markScheme: [
          {
            point: "Gives Singapore biodiversity evidence: more than 250 hard coral species on Southern Islands (e.g. Pulau Hantu, Kusu Island, Sisters' Islands)",
            keywords: ["250", "southern islands", "pulau hantu", "kusu", "hard coral"],
          },
          {
            point: "Explains ecological value: shelters young fish / giant clams / fringing and patch reef habitat",
            keywords: ["young fish", "clams", "sheltering", "habitat", "biodiversity"],
          },
          {
            point: "Gives Sisters' Islands Marine Park (2014 / ~40 ha) conservation and education example (walks, dive trails, coral nurseries)",
            keywords: ["sisters' islands", "sisters islands", "2014", "40 hectares", "intertidal", "dive trails", "nurseries"],
          },
          {
            point: "Explains research/resilience value: hardy corals adapted to murky low-light water help scientists study survival under stress",
            keywords: ["hardy", "murky", "low-light", "low light", "research", "scientists", "survive"],
          },
        ],
        commonError: "Giving generic global reasons (like the Maldives or Great Barrier Reef jobs) instead of using specific Singapore case-study facts.",
        difficulty: "challenge",
        guideRef: "value-of-reefs",
        hints: ["Include exact Singapore facts: species count (>250), named Southern Islands, and the 2014 Marine Park.", "Think about biodiversity/shelter, education/nurseries, and scientific research on hardy corals in murky water."],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q09",
        question:
          RECOVERY_SURVEY_TABLE +
          "\n\nCalculate the **Degree Heating Weeks (DHW)** and the **percentage decrease** in coral cover for **both** reefs, and explain why comparing percentage points alone would be misleading. [4 marks]",
        marks: 4,
        modelAnswer:
          "For Reef Alpha, DHW = 1.5 × 6 = 9.0 DHW (above 8 DHW, linked to widespread death); for Reef Beta, DHW = 1.0 × 5 = 5.0 DHW (above 4 DHW, significant bleaching). Reef Alpha fell by 40 − 24 = 16 percentage points, so its percentage decrease is 16 ÷ 40 × 100 = 40%. Reef Beta fell by 25 − 15 = 10 percentage points, so its percentage decrease is 10 ÷ 25 × 100 = 40%. Comparing percentage points alone is misleading because Alpha dropped by 16 points versus Beta's 10 points simply because Alpha started with more coral — in reality both reefs lost the exact same proportion (40%) of their original coral.",
        markScheme: [
          {
            point: "Calculates DHW for both reefs: Alpha = 9 (or 9.0) DHW and Beta = 5 (or 5.0) DHW",
            keywords: ["9.0", "9 dhw", "5.0", "5 dhw"],
          },
          {
            point: "Calculates percentage decrease for Reef Alpha: 16 ÷ 40 × 100 = 40%",
            keywords: ["16 ÷ 40", "16/40", "40%"],
          },
          {
            point: "Calculates percentage decrease for Reef Beta: 10 ÷ 25 × 100 = 40%",
            keywords: ["10 ÷ 25", "10/25", "10 percentage points"],
          },
          {
            point: "Explains why percentage points mislead: Alpha started higher so lost more points (16 vs 10), yet both lost the same share (40%) of original coral",
            keywords: ["started higher", "started with more", "same proportion", "same share", "original coral", "16 points"],
          },
        ],
        commonError: "Reporting 16% and 10% as the percentage decreases instead of dividing each drop by that reef's original starting cover.",
        difficulty: "challenge",
        guideRef: "coral-bleaching",
        hints: ["DHW = °C above summer maximum × weeks (both +1.5 °C and +1.0 °C are at least 1 °C above, so all weeks count).", "Percentage decrease = (change ÷ original cover) × 100 for each reef separately.", "Compare your two percentage-point falls (16 vs 10) with your two percentage decreases."],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "coral-reefs-p3-q10",
        question:
          "‘Protecting coral reefs around the **Coral Triangle** is more about helping people than about saving wildlife.’ To what extent do you agree? Use named examples and figures in your answer. [6 marks]",
        marks: 6,
        modelAnswer:
          "There is a strong case that reef protection directly supports people. Across South-East Asia and the Pacific, reef fish and shellfish are a vital protein supply and source of income, and roughly half a billion people worldwide depend on reefs for food, livelihoods or coastal protection. Healthy reefs also absorb up to about 97% of incoming wave energy, shielding villages and beaches from erosion and storms, while tourism and medicines (such as a painkiller from cone-snail venom) add further human value.\n\nHowever, saving wildlife is equally vital. The Coral Triangle — spanning Indonesia, Malaysia, the Philippines, Papua New Guinea, Timor-Leste and the Solomon Islands — holds about three-quarters (roughly 600) of the world's reef-building coral species, and globally reefs cover under 1% of the sea floor yet support around 25% of marine species. Local threats such as illegal blast fishing in parts of Indonesia, the Philippines and Sabah (Malaysia), plus cyanide fishing, smash coral into rubble and wipe out habitats that take decades to recover.\n\nIn practice, helping people and saving wildlife cannot be separated: the Coral Triangle Initiative (since 2009) works across all six countries because healthy food webs, parrotfish grazers and intact coral habitats are exactly what sustain fisheries and wave barriers for coastal communities. Overall, I only partly agree — protecting reefs helps both equally, because if the wildlife collapses, the benefits for people disappear too.",
        markScheme: [
          {
            point: "Human benefit — food/income/livelihoods with figure (e.g. protein in SE Asia/Pacific; ~half a billion people globally)",
            keywords: ["protein", "half a billion", "500 million", "livelihoods", "income"],
          },
          {
            point: "Second human benefit — coastal protection (~97% wave energy), tourism or medicine (cone-snail painkiller)",
            keywords: ["97%", "wave energy", "erosion", "tourism", "cone-snail", "painkiller"],
          },
          {
            point: "Wildlife/biodiversity value with Coral Triangle facts (names countries, ~three-quarters / ~600 coral species, or <1% area / 25% marine species)",
            keywords: ["three-quarters", "600", "25%", "indonesia", "philippines", "papua new guinea", "solomon"],
          },
          {
            point: "Names regional threat harming both habitat and people (e.g. blast fishing in Indonesia/Philippines/Sabah, cyanide fishing, overfishing)",
            keywords: ["blast fishing", "cyanide", "rubble", "sabah", "overfishing"],
          },
          {
            point: "Links people and wildlife together (healthy ecosystems/Coral Triangle Initiative 2009 sustain fisheries and coastal protection)",
            keywords: ["cannot be separated", "initiative", "2009", "food web", "sustain", "disappear"],
          },
          {
            point: "Balanced, justified conclusion answering 'to what extent'",
            keywords: ["overall", "partly agree", "on balance", "conclusion", "both equally"],
          },
        ],
        commonError: "Arguing only one side (only human jobs OR only biodiversity) instead of showing how human livelihoods depend on intact wildlife and giving a clear judgement.",
        difficulty: "challenge",
        guideRef: "local-threats",
        hints: ["Plan three paragraphs: why protection helps people (with figures), why it saves wildlife (with Coral Triangle facts), and how the two depend on each other.", "Name specific Coral Triangle countries and local threats such as blast or cyanide fishing.", "Finish with a clear 'to what extent' judgement and justify it."],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "coral-reefs-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "coral-reefs-p4-q01",
        question: "Describe how a single coral **polyp** builds part of a reef and how it feeds at **night**. [2 marks]",
        marks: 2,
        modelAnswer:
          "Each polyp extracts dissolved calcium and carbonate from sea water to build a hard cup of calcium carbonate (limestone) around its base, which stays behind after it dies for new polyps to grow on. At night, it stretches out a ring of tentacles armed with stinging cells around its central mouth to catch tiny drifting animals called zooplankton.",
        markScheme: [
          {
            point: "Takes dissolved calcium and carbonate from sea water to build a hard calcium carbonate (limestone) cup",
            keywords: ["calcium carbonate", "limestone", "dissolved", "cup"],
          },
          {
            point: "Stretches out stinging tentacles around its mouth at night to catch zooplankton",
            keywords: ["tentacles", "stinging", "zooplankton", "mouth", "catch"],
          },
        ],
        commonError: "Saying polyps build skeletons out of sand grains, or forgetting zooplankton feeding because zooxanthellae provide most food during daylight.",
        difficulty: "warmup",
        guideRef: "what-are-reefs",
        hints: ["What chemical compound makes up the polyp's hard cup, and where do the ingredients come from?", "How do polyps use their tentacles once the sun goes down?"],
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q02",
        question: "Explain how coral reefs contribute to both **new medicines** and **tropical white beaches**. [2 marks]",
        marks: 2,
        modelAnswer:
          "Many reef animals make unusual chemicals that scientists study to develop medicines — for example, a powerful painkiller was developed from cone-snail venom. Reefs also build white beaches and low atoll islands because grazing parrotfish grind up coral limestone skeletons and excrete fine white coral sand that washes ashore.",
        markScheme: [
          {
            point: "Reef animals produce unusual chemicals studied for medicines (e.g. painkiller from cone-snail venom)",
            keywords: ["chemicals", "cone-snail", "cone snail", "venom", "painkiller"],
          },
          {
            point: "Parrotfish grind up coral limestone into fine coral sand that forms white beaches / atoll islands",
            keywords: ["parrotfish", "grind", "coral sand", "limestone", "atoll islands"],
          },
        ],
        commonError: "Saying beach sand comes solely from cliffs or rivers, or writing 'reefs make medicine' without explaining how animals like cone snails provide useful chemicals.",
        difficulty: "warmup",
        guideRef: "value-of-reefs",
        hints: ["Think of a venomous reef shellfish studied by medical researchers.", "Which grazing reef fish turns hard coral into fine sand?"],
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q03",
        question:
          "A reef grows upwards at an average rate of **4 mm per year**. Calculate how many years it takes to build a **2 m** thick layer of limestone, and explain why this slow growth rate makes physical damage such as **boat anchors** or **blast fishing** so serious. [3 marks]",
        marks: 3,
        modelAnswer:
          "First convert 2 m to millimetres: 2 m = 2,000 mm. Dividing by the growth rate gives 2,000 ÷ 4 = 500 years. Because a single boat anchor or homemade bomb can shatter coral that took centuries to build into loose rubble in seconds, recovery takes decades to centuries — and shifting rubble makes it hard for young coral polyps to settle and start regrowing.",
        markScheme: [
          {
            point: "Converts 2 m to 2,000 mm and calculates 2,000 ÷ 4 = 500 years",
            keywords: ["2,000", "2000", "500"],
          },
          {
            point: "Contrasts centuries of growth with instant shattering/destruction by anchors or explosives",
            keywords: ["centuries", "seconds", "shatter", "rubble", "smashes"],
          },
          {
            point: "Explains slow recovery: takes decades to centuries / unstable rubble stops young polyps settling",
            keywords: ["decades", "settle", "recover", "unstable", "regrow"],
          },
        ],
        commonError: "Forgetting to convert metres to millimetres (getting 0.5 years or 50 years) or stopping after the calculation without explaining why physical damage is so serious.",
        difficulty: "core",
        guideRef: "what-are-reefs",
        hints: ["Convert 2 m into millimetres first (1 m = 1,000 mm).", "Years = total height (mm) ÷ growth per year (mm).", "Compare the time taken to grow the reef with the time taken for an anchor or blast to break it."],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q04",
        question:
          "The mouth of the **Amazon River** lies right on the Equator (0°), yet it leaves a wide gap in the world's coral reef map, whereas **Bermuda** lies outside the 30°N line at about 32°N yet has coral reefs. Explain this contrast. [3 marks]",
        marks: 3,
        modelAnswer:
          "Even though the Equator is warm, the Amazon pours vast amounts of fresh water into the Atlantic, dropping salinity well below the normal sea-water range (32–42 ppt) that corals need. It also discharges huge clouds of muddy sediment that block sunlight for zooxanthellae, smother polyps and leave soft mud where young polyps cannot attach. By contrast, Bermuda lies in the path of the warm Gulf Stream ocean current, which carries tropical water north-east and keeps sea temperatures above about 18 °C all year in clear, salty water.",
        markScheme: [
          {
            point: "Amazon pours fresh water into the sea, lowering salinity below the 32–42 ppt corals tolerate",
            keywords: ["fresh water", "freshwater", "salinity", "32", "salty"],
          },
          {
            point: "Amazon carries heavy sediment/mud that blocks sunlight, smothers polyps or prevents attachment",
            keywords: ["sediment", "mud", "sunlight", "smother", "attach", "zooxanthellae"],
          },
          {
            point: "Bermuda is kept warm enough (above ~18 °C) all year by the warm Gulf Stream ocean current",
            keywords: ["gulf stream", "warm current", "18", "ocean current"],
          },
        ],
        commonError: "Assuming latitude alone decides where reefs grow, or mentioning only one of the two places without explaining both the Amazon gap and the Bermuda anomaly.",
        difficulty: "core",
        guideRef: "where-reefs-grow",
        hints: ["Which coral growth conditions are broken right outside a huge muddy river mouth?", "What ocean current keeps sea water around Bermuda warm enough even at 32°N?"],
        strategy: "Look for the anomaly",
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q05",
        question:
          "Describe the location and biodiversity of the **Coral Triangle**, naming at least **three** of its countries, and explain **one** reason why international teamwork (such as the Coral Triangle Initiative) is important there. [4 marks]",
        marks: 4,
        modelAnswer:
          "The Coral Triangle lies in the tropical seas of South-East Asia and the western Pacific Ocean. Its six countries are Indonesia, Malaysia, the Philippines, Papua New Guinea, Timor-Leste and the Solomon Islands. Nicknamed the 'Amazon of the seas', it holds roughly three-quarters (about 600) of the world's reef-building coral species. Teamwork through the Coral Triangle Initiative (set up in 2009) is vital because ocean currents, fish stocks and threats like overfishing or blast fishing cross national borders, so protecting reefs and coastal food security requires all six nations to act together.",
        markScheme: [
          {
            point: "Locates it in South-East Asia and the western Pacific Ocean (tropics)",
            keywords: ["south-east asia", "southeast asia", "western pacific", "tropical"],
          },
          {
            point: "Names at least three Coral Triangle countries (Indonesia, Malaysia, Philippines, PNG, Timor-Leste, Solomon Islands)",
            keywords: ["indonesia", "malaysia", "philippines", "papua new guinea", "timor-leste", "solomon"],
          },
          {
            point: "States its biodiversity: roughly three-quarters (~600) of reef-building coral species / richest reef region",
            keywords: ["three-quarters", "three quarters", "600", "richest", "amazon of the seas"],
          },
          {
            point: "Explains cross-border need for teamwork (Coral Triangle Initiative 2009): fish stocks, currents and threats cross borders to protect fisheries/food security",
            keywords: ["borders", "fisheries", "food security", "2009", "currents", "joint", "together"],
          },
        ],
        commonError: "Including Australia in the list of Coral Triangle countries — Australia's Great Barrier Reef lies south of the Coral Triangle.",
        difficulty: "core",
        guideRef: "where-reefs-grow",
        hints: ["Give the ocean/region first, then name at least three of the six countries (avoid Australia!).", "Include the share (~three-quarters) or number (~600) of coral species.", "Why can one country alone not protect migratory reef fish and shared seas?"],
        strategy: "Think at different scales",
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q06",
        question:
          "Explain why scientists were especially alarmed when the Great Barrier Reef suffered mass bleaching in **2016**, **2017**, **2020**, **2022**, **2024** and **2025** — including during a **La Niña** year in 2022. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, the gaps between these six events were only 1 to 3 years, which is far shorter than the decade or more a badly damaged reef needs to regrow, so losses kept piling up before corals could recover. For instance, roughly 30% of shallow-water corals died in 2016 (mostly in the north), and 2017 struck back-to-back with almost no recovery time. Second, 2022 was the first mass bleaching during a normally cooler La Niña year, proving that long-term global warming has raised baseline sea temperatures so close to the bleaching limit that reefs no longer need an El Niño to suffer severe heat stress.",
        markScheme: [
          {
            point: "Short gaps (1–3 years) are much shorter than ~10-year recovery time, so damage accumulates",
            keywords: ["1 to 3", "1–3", "decade", "ten years", "10 years", "recover", "piling up"],
          },
          {
            point: "Uses specific GBR evidence (e.g. ~30% shallow corals died in 2016 / back-to-back 2016–2017 / sixth in ten years)",
            keywords: ["30%", "back-to-back", "back to back", "north", "ten years"],
          },
          {
            point: "Explains significance of 2022: La Niña is usually cooler, showing baseline warming has pushed oceans near the bleaching limit",
            keywords: ["usually cooler", "normally cooler", "baseline", "global warming", "el niño", "el nino"],
          },
        ],
        commonError: "Simply repeating the dates from the question without comparing the 1–3 year gaps with the ~10-year recovery period or explaining why La Niña normally brings cooler water.",
        difficulty: "core",
        guideRef: "coral-bleaching",
        hints: ["Calculate the gaps between those five years and compare them with how long a damaged reef needs to regrow (~10 years).", "What was special about 2016 and 2017 happening consecutively?", "Why is mass bleaching during a La Niña year an ominous warning?"],
        strategy: "Look for the anomaly",
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q07",
        question:
          "Explain how **land reclamation** and **dredging** (for example around Singapore's coast) harm nearby coral reefs, and state **one** way Singapore's surviving corals cope with the remaining murky water. [3 marks]",
        marks: 3,
        modelAnswer:
          "Dumping sand and rock to build new land for ports, industry and housing directly buries reefs beneath concrete and fill — an estimated 60% of Singapore's original reef area has been lost this way. Meanwhile, dredging the sea floor stirs up huge clouds of sediment that make coastal water murky, blocking sunlight for zooxanthellae and smothering living polyps on neighbouring reefs. Despite this, over 250 hard coral species still survive around Southern Islands such as Pulau Hantu, Kusu Island and the Sisters' Islands because many are hardy species able to cope with low light on shallow fringing and patch reefs.",
        markScheme: [
          {
            point: "Dumping sand/fill directly buries reefs (about 60% of Singapore's original reef lost)",
            keywords: ["buries", "bury", "60%", "ports", "sand", "fill"],
          },
          {
            point: "Dredging stirs up sediment → cloudy water blocks sunlight for zooxanthellae and smothers polyps",
            keywords: ["sediment", "blocks sunlight", "photosynthesis", "smother", "clouds"],
          },
          {
            point: "Surviving corals (>250 species around Southern Islands) include hardy species adapted to low light on shallow reefs",
            keywords: ["hardy", "low light", "250", "southern islands", "shallow"],
          },
        ],
        commonError: "Mentioning only burial of reefs under new land and forgetting the sediment plume stirred up by dredging that harms reefs further offshore.",
        difficulty: "core",
        guideRef: "local-threats",
        hints: ["Give two separate impacts: what happens right where sand is dumped, and what happens to neighbouring reefs from stirred-up mud?", "Include how Singapore's hardy corals cope around the Southern Islands."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q08",
        question:
          WAVE_ENERGY_TABLE +
          "\n\nCalculate how many units of wave energy reach the beach at **Coast A** and **Coast B**, find how many **times** more wave energy hits Coast B than Coast A, and explain the likely impact on Coast B's shoreline. [4 marks]",
        marks: 4,
        modelAnswer:
          "At Coast A, 100% − 97% = 3% of wave energy gets through: 0.03 × 500 = 15 units reach the beach. At Coast B, 100% − 70% = 30% gets through: 0.30 × 500 = 150 units reach the beach. Therefore Coast B receives 150 ÷ 15 = 10 times as much wave energy as Coast A. Because far more powerful waves now break directly on the shore, Coast B will suffer much faster beach erosion and a far greater risk of storm waves flooding low-lying homes, villages and hotels.",
        markScheme: [
          {
            point: "Calculates Coast A beach energy: 3% of 500 = 15 units",
            keywords: ["15 units", "15", "3%"],
          },
          {
            point: "Calculates Coast B beach energy: 30% of 500 = 150 units",
            keywords: ["150 units", "150", "30%"],
          },
          {
            point: "Finds multiplier: 150 ÷ 15 = 10 times as much wave energy",
            keywords: ["10 times", "ten times", "150 ÷ 15", "150/15"],
          },
          {
            point: "Explains shoreline impact: faster beach erosion and higher flood risk for low-lying villages/homes/hotels",
            keywords: ["erosion", "erode", "flood", "villages", "homes", "powerful waves"],
          },
        ],
        commonError: "Calculating 97% and 70% (the energy *absorbed*, 485 and 350 units) instead of the 3% and 30% that *reaches the beach*, or subtracting 97 − 70 = 27 instead of dividing 150 by 15.",
        difficulty: "challenge",
        guideRef: "value-of-reefs",
        hints: ["First work out the percentage that *reaches the beach* (100% minus the share absorbed).", "Calculate 3% of 500 and 30% of 500.", "Divide Coast B's beach energy by Coast A's, then explain what stronger waves do to a low atoll island."],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q09",
        question:
          "A student says: *'Ocean acidification means sea water has turned into a strong acid that bleaches corals white.'* Identify **two** mistakes in this statement and explain what ocean acidification actually does to coral reefs. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, sea water has NOT turned into a strong acid: its average pH has fallen from about 8.2 to about 8.1 since before the Industrial Revolution, so the sea is still slightly alkaline, though that drop means about 30% more acidity. Second, acidification does not cause mass coral bleaching — mass bleaching is triggered by marine heatwaves making polyps expel their zooxanthellae. What ocean acidification actually does is absorb roughly a quarter of human carbon dioxide emissions to form weak carbonic acid, leaving less dissolved carbonate in sea water. With fewer carbonate building blocks, polyps use more energy to build calcium carbonate skeletons, so corals grow more slowly and reefs become weaker and easier to erode.",
        markScheme: [
          {
            point: "Corrects mistake 1: sea water is still slightly alkaline (pH ~8.1, down from ~8.2 — about 30% more acidity, not acidic)",
            keywords: ["alkaline", "8.1", "8.2", "30%", "not acidic"],
          },
          {
            point: "Corrects mistake 2: mass bleaching is caused by marine heatwaves / heat stress expelling algae, not acidification",
            keywords: ["heatwave", "heat stress", "expel", "zooxanthellae", "temperature"],
          },
          {
            point: "Explains real chemistry: ocean absorbs ~a quarter of human CO₂ → forms weak carbonic acid → leaves less carbonate",
            keywords: ["carbon dioxide", "co2", "carbonic acid", "less carbonate", "fewer carbonate", "quarter"],
          },
          {
            point: "Explains effect on reefs: polyps build calcium carbonate skeletons more slowly, leaving weaker reefs easier to erode",
            keywords: ["weaker", "more slowly", "slower", "skeleton", "erode", "calcium carbonate"],
          },
        ],
        commonError: "Correcting only one mistake (for example saying the sea is still alkaline) while agreeing that acidification causes bleaching, or forgetting to mention reduced carbonate for skeletons.",
        difficulty: "challenge",
        guideRef: "coral-bleaching",
        hints: ["Check the pH scale: is pH 8.1 acidic or slightly alkaline?", "What actually causes mass coral bleaching?", "Trace CO₂ → carbonic acid → less carbonate → effect on coral skeletons."],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "coral-reefs-p4-q10",
        question:
          "‘Strict local marine parks and fishing bans are enough to save the world's coral reefs.’ To what extent do you agree? Use named examples in your answer. [6 marks]",
        marks: 6,
        modelAnswer:
          "Local marine parks and fishing bans certainly achieve a great deal. Stopping illegal blast fishing (for example in parts of Indonesia, the Philippines and Sabah in Malaysia), cyanide fishing, careless boat anchoring and overfishing of grazing parrotfish protects coral skeletons directly and keeps seaweed under control. For example, Singapore's Sisters' Islands Marine Park (set up in 2014, about 40 hectares) safeguards reefs, runs guided trails and supports coral nurseries, while the six-nation Coral Triangle Initiative (since 2009) improves regional fisheries management. By cutting local stress such as sewage and farm run-off, protected reefs stay healthier and recover much faster after disturbances.\n\nHowever, local management on its own is NOT enough. Mass coral bleaching and ocean acidification are global threats caused by rising greenhouse gas (CO₂) emissions worldwide, and no park boundary can cool an overheated ocean or raise sea-water pH. Even strictly managed parts of Australia's Great Barrier Reef suffered six mass bleaching events in ten years (2016, 2017, 2020, 2022, 2024 and 2025), and after NOAA and ICRI declared the fourth global bleaching event in April 2024, bleaching-level heat reached more than 80% of the world's reef area by 2025.\n\nOverall, I disagree with the statement: local marine parks and fishing bans are essential to boost reef resilience and recovery, but saving reefs in the long run requires *both* strong local protection and rapid global cuts in carbon dioxide emissions.",
        markScheme: [
          {
            point: "Explains what local protection achieves (stops blast/cyanide fishing, anchoring, or protects parrotfish grazers to control seaweed)",
            keywords: ["blast fishing", "cyanide", "parrotfish", "grazers", "anchoring", "seaweed"],
          },
          {
            point: "Names a local or regional conservation example (e.g. Sisters' Islands Marine Park 2014 / Coral Triangle Initiative 2009)",
            keywords: ["sisters' islands", "sisters islands", "2014", "coral triangle initiative", "2009", "nurseries"],
          },
          {
            point: "Explains resilience benefit: lower local stress helps healthy reefs recover faster after damage",
            keywords: ["recover", "resilience", "healthier", "bounce back", "clean water"],
          },
          {
            point: "Explains why local parks cannot stop global threats: greenhouse gas/CO₂ warming and acidification cross park boundaries",
            keywords: ["global", "emissions", "carbon dioxide", "co2", "acidification", "cannot cool", "boundary"],
          },
          {
            point: "Uses global bleaching evidence (GBR 2016/2017/2020/2022/2024/2025 or April 2024 fourth global event / >80% reef area)",
            keywords: ["great barrier reef", "2016", "2024", "fourth global", "80%", "noaa"],
          },
          {
            point: "Clear justified conclusion: disagrees — needs BOTH global emission cuts and local management",
            keywords: ["overall", "disagree", "both", "conclusion", "on balance", "not enough"],
          },
        ],
        commonError: "Agreeing that local parks can stop bleaching, OR dismissing local parks as useless — strong answers explain why reefs need both global emission cuts and local management.",
        difficulty: "challenge",
        guideRef: "local-threats",
        hints: ["Paragraph 1: What threats CAN marine parks and fishing bans stop? Use a named example like Sisters' Islands Marine Park or the Coral Triangle Initiative.", "Paragraph 2: What threats can a marine park NOT stop? Quote Great Barrier Reef or 2024 global bleaching evidence.", "Conclusion: Weigh both scales (local and global) and state how far you agree."],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
