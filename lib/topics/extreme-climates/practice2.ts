// Extreme Environments & Their Climates — Written Papers 3 and 4.
// Written Paper 3: definitions, process chains, calculations and Singapore/polar/desert skills.
// Written Paper 4: climate-graph critique, regional case studies, feedbacks and evaluative essays.
import type { Paper } from "../../types.ts";

const TABLE_SINGAPORE =
  "| Month | J | F | M | A | M | J | J | A | S | O | N | D |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| Temp (°C) | 26.5 | 27.0 | 27.5 | 28.0 | 28.5 | 28.5 | 28.0 | 28.0 | 27.5 | 27.5 | 27.0 | 26.5 |\n| Rain (mm) | 240 | 115 | 175 | 165 | 170 | 155 | 155 | 170 | 145 | 170 | 255 | 320 |";

const TABLE_COASTAL_ANTARCTICA =
  "| Month | J | F | M | A | M | J | J | A | S | O | N | D |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| Temp (°C) | −3 | −9 | −18 | −21 | −22 | −23 | −26 | −26 | −25 | −19 | −10 | −4 |\n| Precip. (mm) | 15 | 20 | 20 | 15 | 15 | 15 | 15 | 10 | 10 | 10 | 10 | 15 |";

const TABLE_UNKNOWN_PLACES =
  "| Place | Latitude | Height | Annual precipitation | Warmest month | Coldest month |\n|---|---|---|---|---|---|\n| K | 24° N | 250 m | 18 mm | 35 °C | 13 °C |\n| L | 76° S | 3,100 m | 30 mm | −29 °C | −64 °C |\n| M | 29° N | 4,400 m | 380 mm | 10 °C | −9 °C |";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "extreme-climates-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "extreme-climates-p3-q01",
        question:
          "**Define** what a *desert* is in geography and **explain** why Antarctica qualifies as the world's largest desert. [2 marks]",
        marks: 2,
        modelAnswer:
          "In geography, a desert is defined by very low precipitation — under 250 mm a year — rather than by heat or sand dunes. Antarctica covers about 14 million km² and receives tiny amounts of snowfall (its interior gets under about 50 mm of water equivalent per year because bitterly cold air holds very little moisture), making it the largest desert on Earth.",
        markScheme: [
          {
            point: "Defines a desert by low precipitation (under 250 mm a year), not by heat or sand",
            keywords: ["250", "low precipitation", "low rainfall", "not heat", "not by heat"],
          },
          {
            point: "Links Antarctica's huge area (~14 million km²) with tiny precipitation (interior under ~50 mm/yr) as a cold/polar desert",
            keywords: ["50 mm", "14 million", "cold air", "little moisture", "polar desert", "tiny"],
          },
        ],
        commonError:
          "Defining a desert as 'a hot, sandy place' and therefore failing to explain how a frozen ice-covered continent counts as a desert.",
        difficulty: "warmup",
        guideRef: "what-is-extreme",
        hints: ["Focus on the single climate measurement (in mm per year) that defines every desert, hot or cold."],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q02",
        question:
          "**Explain** why climate graphs use **bars** to display monthly rainfall but a **joined line** to display monthly temperature. [2 marks]",
        marks: 2,
        modelAnswer:
          "Monthly rainfall is an accumulated total that piles up like a separate bucket for each month, so discrete bars show how much rain fell in that month. Temperature, by contrast, is continuous and changes smoothly from one month to the next, so plotting points in the middle of each month and connecting them shows the gradual seasonal rise and fall.",
        markScheme: [
          {
            point: "Rainfall is an accumulated monthly total / separate amount per month, which suits bars",
            keywords: ["total", "amount", "bucket", "piles up", "separate", "discrete"],
          },
          {
            point: "Temperature is continuous and varies smoothly between months, which suits a joined line",
            keywords: ["continuous", "smoothly", "gradual", "rise and fall"],
          },
        ],
        commonError:
          "Simply stating 'bars are for rain and the line is for temperature' without explaining the difference between discrete monthly totals and continuous measurements.",
        difficulty: "warmup",
        guideRef: "climate-graphs",
        hints: ["Compare how rain builds up inside a rain gauge each month with how air temperature shifts from one day and month to the next."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q03",
        question:
          "**Explain** three distinct reasons why extreme environments matter to the rest of the world, including named examples in your answer. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, they provide vital scientific climate records and early warnings: ice cores drilled at Dome C in Antarctica trap air bubbles from about 800,000 years ago, while melting polar ice and mountain glaciers reveal global warming early. Second, they supply major resources and renewable energy, such as oil and gas in Arctic Alaska and the Arabian Desert, plus solar power at Morocco's Noor Ouarzazate plant on the Sahara's edge. Third, they are home to indigenous peoples who have lived there for centuries — including the Tuareg, Inuit and Sherpa — and attract global tourism to places like Everest and Antarctica.",
        markScheme: [
          {
            point: "Scientific value or climate early warning (e.g. Antarctic ice cores ~800,000 years old, glaciers responding early to warming)",
            keywords: ["ice cores", "800,000", "dome c", "early warning", "glaciers", "climate record"],
          },
          {
            point: "Resources or energy with named example (oil/gas in Arabian Desert or Arctic Alaska, solar power at Noor Ouarzazate)",
            keywords: ["oil", "gas", "solar", "noor", "ouarzazate", "alaska", "minerals"],
          },
          {
            point: "Human/cultural importance or tourism with example (Tuareg, Inuit, Sámi, Sherpa; tourism to Everest, Sahara or Antarctica)",
            keywords: ["indigenous", "tuareg", "inuit", "sherpa", "sámi", "tourism", "everest"],
          },
        ],
        commonError:
          "Giving vague one-word answers like 'science, resources, people' without explaining *how* they matter or giving named examples.",
        difficulty: "core",
        guideRef: "what-is-extreme",
        hints: [
          "Think of three different angles: climate science, energy/minerals, and human communities or tourism.",
          "Anchor at least two of your points with a specific named place or group from the guide.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q04",
        question:
          "Apart from sinking air in the Hadley cell, **explain** two other causes that make certain hot deserts even drier. Support each cause with a named example. [3 marks]",
        marks: 3,
        modelAnswer:
          "One extra cause is a cold ocean current offshore: the Humboldt Current off Chile and the Benguela Current off Namibia chill the air near the sea surface, making it too dense and stable to rise into rain clouds, so coastal fog forms instead of rain. A second cause is distance from the sea (continentality), where winds crossing thousands of kilometres of land lose most of their moisture before reaching interiors such as the central Sahara or central Australia. Alternatively, a rain shadow occurs where mountains such as the Andes strip moisture from Amazon winds before they reach the Atacama.",
        markScheme: [
          {
            point: "Explains one additional cause with physical process (cold ocean current chilling stable air → fog; rain shadow blocking moist winds; OR continentality drying inland winds)",
            keywords: ["cold ocean", "cold current", "stable", "fog", "rain shadow", "continentality", "lost", "lose most"],
          },
          {
            point: "Explains a second distinct additional cause with physical process",
            keywords: ["thousands of kilometres", "inland", "distance from the sea", "chills", "chill", "strip moisture", "block"],
          },
          {
            point: "Uses accurate named desert/feature examples matched to the causes (e.g. Humboldt/Atacama, Benguela/Namib, Andes, central Sahara, central Australia)",
            keywords: ["humboldt", "benguela", "namib", "atacama", "central sahara", "central australia", "andes"],
          },
        ],
        commonError:
          "Spending the answer repeating the Hadley cell / sinking air explanation when the question explicitly asks for causes *apart from* sinking air.",
        difficulty: "core",
        guideRef: "hot-desert-climate",
        hints: [
          "Recall the HARC mnemonic and skip 'H' (High pressure from the Hadley cell).",
          "Pick two from Away from the sea, Rain shadow, and Cold currents, then name a desert for each.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q05",
        question:
          "**Compare** the Arctic and Antarctica in terms of their physical geography and human population, and **explain** why Antarctica is much colder. [4 marks]",
        marks: 4,
        modelAnswer:
          "The Arctic is a frozen ocean (floating sea ice) ringed by land such as Canada, Greenland, Russia, Alaska and Norway, whereas Antarctica is a solid continent surrounded by the Southern Ocean. Roughly 4 million people live permanently in the Arctic region, including Inuit and Sámi communities, whereas Antarctica has no permanent population — only a few thousand rotating scientists and support staff. Antarctica is far colder (reaching −89.2 °C at Vostok Station in 1983) mainly because its ice sheet is over 4 km thick in places, making it the highest continent on average so temperature falls sharply with altitude. By contrast, Arctic sea ice sits at sea level and the unfrozen ocean beneath releases stored heat.",
        markScheme: [
          {
            point: "Physical contrast: Arctic is frozen ocean surrounded by land, whereas Antarctica is a continent surrounded by the Southern Ocean",
            keywords: ["frozen ocean", "continent", "southern ocean", "ringed by land", "surrounded"],
          },
          {
            point: "Population contrast: ~4 million permanent residents in the Arctic (Inuit/Sámi) vs no permanent population in Antarctica (visiting scientists only)",
            keywords: ["4 million", "inuit", "sámi", "no permanent", "scientists"],
          },
          {
            point: "Altitude reason for Antarctica's extra cold: thick ice sheet (over 4 km in places, highest average continent) lowers temperature via lapse rate",
            keywords: ["4 km", "highest", "altitude", "height", "elevation", "−89.2", "-89.2"],
          },
          {
            point: "Ocean-warming contrast: Arctic sits at sea level and the ocean beneath the ice releases heat",
            keywords: ["sea level", "releases", "stored heat", "ocean beneath", "ocean under"],
          },
        ],
        commonError:
          "Assuming Antarctica is colder because it is further from the Sun, or claiming that nobody lives permanently in the Arctic either.",
        difficulty: "core",
        guideRef: "polar-climate",
        hints: [
          "Use comparative connectives ('whereas', 'by contrast') to pair ocean vs continent and population figures.",
          "Link Antarctica's thick ice sheet to height/lapse rate, and link the Arctic Ocean underneath the sea ice to heat release.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q06",
        question:
          "**Explain** how the **23.5° tilt** of Earth's axis creates **polar day** and **polar night** inside the polar circles (66.5° N and S). [3 marks]",
        marks: 3,
        modelAnswer:
          "Because Earth's axis leans at about 23.5°, each hemisphere takes turns tilting towards or away from the Sun during Earth's orbit. In a hemisphere's summer, its pole leans towards the Sun so places inside the 66.5° circle keep the Sun above the horizon for at least one full 24-hour day (polar day, or the midnight sun). In winter, that same pole leans away from the Sun, so inside 66.5° there is at least one day with no sunrise (polar night); right at the poles themselves, roughly six months of daylight are followed by six months of darkness, making winter temperatures plunge.",
        markScheme: [
          {
            point: "In summer a hemisphere's pole leans towards the Sun, giving at least one 24-hour day of continuous daylight (midnight sun) inside 66.5°",
            keywords: ["towards the sun", "24-hour", "24 hour", "midnight sun", "above the horizon"],
          },
          {
            point: "In winter that pole leans away from the Sun, causing at least one day with no sunrise (darkness) inside 66.5°",
            keywords: ["away from the sun", "no sunrise", "darkness", "winter"],
          },
          {
            point: "Notes the extreme at the poles themselves (~6 months daylight, ~6 months darkness) and resulting plunging winter temperatures",
            keywords: ["six months", "6 months", "plunge", "orbit"],
          },
        ],
        commonError:
          "Claiming polar night happens because Earth moves further away from the Sun in winter, or forgetting that 24-hour daylight only starts inside 66.5°.",
        difficulty: "core",
        guideRef: "polar-climate",
        hints: [
          "Start by stating which way the pole leans in summer versus winter.",
          "Contrast what happens at 66.5° (at least one day) with what happens right at 90° (roughly six months).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q07",
        question:
          "**Mount Kilimanjaro** in Tanzania stands only about **340 km** south of the Equator and rises to about **5,900 m**. The plains around its base sit at **1,000 m** and often average **25 °C**.\n\nUsing a lapse rate of **6.5 °C per 1,000 m**, **calculate** the estimated summit temperature (showing your working), and **explain** why permanent ice can exist so close to the Equator. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, find the height climbed from the plains to the summit: 5,900 − 1,000 = 4,900 m (4.9 km). Multiplying by the lapse rate gives a cooling drop of 4.9 × 6.5 = 31.85 °C (about 32 °C). Subtracting this drop from the plains temperature gives 25 − 31.85 = −6.85 °C (about −7 °C), which is well below freezing. Ice can survive so close to the Equator because altitude overrides latitude: the lower atmosphere is heated mainly from the warm ground below, and thinner, expanding air at high elevation holds far less heat.",
        markScheme: [
          {
            point: "Correct height difference: 5,900 − 1,000 = 4,900 m (4.9 km)",
            keywords: ["4,900", "4900", "4.9"],
          },
          {
            point: "Correct temperature drop: 4.9 × 6.5 = 31.85 °C (accept ~32 °C)",
            keywords: ["31.85", "32"],
          },
          {
            point: "Correct summit temperature: 25 − 31.85 = −6.85 °C (accept about −7 °C, below freezing)",
            keywords: ["-6.85", "-7", "below freezing", "below 0"],
          },
          {
            point: "Explains altitude beating latitude: air is heated from the ground below and thinner/expanding air holds less heat",
            keywords: ["heated", "ground", "thinner", "less heat", "overrides", "below"],
          },
        ],
        commonError:
          "Multiplying 5.9 × 6.5 instead of using the 4,900 m height *difference*, or forgetting to subtract the drop from 25 °C.",
        difficulty: "core",
        guideRef: "mountain-climate",
        hints: [
          "The plains are already at 1,000 m, not sea level — subtract first to find how far you climb.",
          "Convert the climb to thousands of metres, multiply by 6.5, subtract from 25 °C, then explain *why* air cools with height.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q08",
        question:
          "Apart from bitterly low temperatures, **explain** two atmospheric hazards faced by mountaineers climbing at or above **Everest Base Camp (about 5,400 m)**. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, air pressure falls sharply with height because less air presses down from above: by roughly 5,500 m pressure is about half its sea-level value (and only about one-third on Everest's 8,849 m summit). Although oxygen stays about 21% of the air, the thinner air puts far fewer oxygen molecules into every breath, causing breathlessness and dangerous altitude sickness. Second, thin high-altitude air filters out less ultraviolet (UV) radiation — UV rises by roughly 10% for every 1,000 m climbed — so mountaineers risk severe sunburn and eye damage even when the air is below freezing.",
        markScheme: [
          {
            point: "Lower air pressure / thinner air at height (~half sea-level pressure at ~5,500 m, ~one-third at 8,849 m)",
            keywords: ["half", "5,500", "5500", "one-third", "pressure", "thinner"],
          },
          {
            point: "Fewer oxygen molecules per breath leading to breathlessness / altitude sickness",
            keywords: ["oxygen", "altitude sickness", "breathless", "each breath", "every breath"],
          },
          {
            point: "Stronger UV radiation (increasing roughly 10% per 1,000 m) because thin air filters less UV, causing sunburn",
            keywords: ["ultraviolet", "uv", "10%", "sunburn", "filters less"],
          },
        ],
        commonError:
          "Writing that 'the percentage of oxygen drops to half' (it is the total air pressure/density that halves, not the 21% share) or forgetting UV radiation altogether.",
        difficulty: "core",
        guideRef: "mountain-climate",
        hints: [
          "Think about what changes when there is less weight of air above you — both for breathing and for sunlight.",
          "Include approximate figures from the guide (pressure fraction and UV increase per 1,000 m).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q09",
        question:
          "Study the approximate climate averages for **Singapore**:\n\n" +
          TABLE_SINGAPORE +
          "\n\nUsing the **TEA** structure (Trend, Evidence, Anomaly), **describe** Singapore's climate and **briefly explain** why its annual temperature range is so small. [4 marks]",
        marks: 4,
        modelAnswer:
          "Singapore is hot all year with almost no seasonal change: monthly temperatures stay between 26.5 °C (January and December) and 28.5 °C (May and June), giving a tiny annual range of just 2.0 °C. It is also very wet all year, totalling 2,235 mm with every month above 100 mm; rainfall is heaviest from November to January and peaks at 320 mm in December during the wet early phase of the Northeast Monsoon. A clear anomaly breaks this wet pattern in February, which drops sharply to only 115 mm. Singapore's tiny temperature range occurs because it sits about 1° north of the Equator, where the noon Sun stays high all year and day length stays close to 12 hours, so there is no real winter.",
        markScheme: [
          {
            point: "Temperature trend and evidence: hot all year, 26.5 °C (Jan/Dec) to 28.5 °C (May/Jun), tiny range of 2.0 °C",
            keywords: ["26.5", "28.5", "2.0", "2 °c", "range"],
          },
          {
            point: "Rainfall trend and evidence: wet all year, total 2,235 mm (all months > 100 mm), wettest Nov–Jan peaking in December at 320 mm (Northeast Monsoon)",
            keywords: ["2,235", "2235", "320", "december", "monsoon", "wettest"],
          },
          {
            point: "Anomaly identified with figure and month: February is much drier at 115 mm",
            keywords: ["february", "115", "drier"],
          },
          {
            point: "Brief explanation of tiny range: near the Equator (~1° N), noon Sun always high / ~12-hour days / no winter",
            keywords: ["equator", "noon sun", "high all year", "no real winter", "12 hours"],
          },
        ],
        commonError:
          "Leaving out the February anomaly (115 mm), forgetting to add the 12 rainfall figures (2,235 mm), or forgetting units and month names.",
        difficulty: "core",
        guideRef: "climate-graphs",
        hints: [
          "Cover temperature (highest, lowest, months, range) and rainfall (total, wettest spell/month) before spotting the single odd month out.",
          "Finish with one clear sentence linking Singapore's latitude (~1° N) to noon sun angle.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "written",
        id: "extreme-climates-p3-q10",
        question:
          "**Explain** how the **Hadley cell** causes BOTH the extreme aridity and the large **diurnal temperature range** of the Sahara Desert, and suggest one way people turn those clear skies into an economic opportunity. [5 marks]",
        marks: 5,
        modelAnswer:
          "Intense heating at the Equator forces warm, moist air to rise, cool and drop heavy rain over equatorial rainforests. Now dry, that air spreads poleward high in the troposphere and sinks back towards the surface around 30° N over the Sahara. As sinking air is compressed by air above, it warms and can hold more water vapour, so condensation stops and clouds cannot form — creating high pressure and under 250 mm of rain a year (just 20 mm at the central Sahara station). Because those same high-pressure skies are cloudless and the air is very dry, strong sunshine rapidly heats bare rock and sand past 40 °C on summer afternoons, while at night there is no cloud blanket to trap outgoing heat, so temperatures plunge and diurnal ranges often exceed 15–20 °C. People turn these reliably cloudless skies into clean energy, for example at Morocco's Noor Ouarzazate solar power complex on the edge of the Sahara.",
        markScheme: [
          {
            point: "Equatorial rising air loses moisture, flows poleward high up, and sinks around 30° N",
            keywords: ["equator", "rises", "poleward", "sinks", "30"],
          },
          {
            point: "Sinking air is compressed and warms → no condensation/clouds → high pressure and <250 mm rain",
            keywords: ["compressed", "warms", "condensation", "high pressure", "250"],
          },
          {
            point: "Daytime heating: cloudless skies let strong sunlight heat dry rock/sand rapidly (often over 40 °C)",
            keywords: ["40", "sunlight", "cloudless", "dry", "rock", "sand"],
          },
          {
            point: "Night-time cooling: no cloud blanket / little water vapour lets heat escape rapidly → large diurnal range (15–20 °C+)",
            keywords: ["blanket", "plunge", "escape", "radiate", "15–20", "15-20"],
          },
          {
            point: "Economic opportunity with named example: solar power generation, e.g. Morocco's Noor Ouarzazate plant",
            keywords: ["solar", "noor", "ouarzazate", "morocco", "renewable", "clean energy"],
          },
        ],
        commonError:
          "Treating dryness and daily temperature swings as unrelated facts instead of linking both back to cloudless high-pressure skies.",
        difficulty: "challenge",
        guideRef: "hot-desert-climate",
        hints: [
          "Trace the Hadley cell air loop from 0° to 30° N, making sure to include compression, warming and no condensation.",
          "Show how 'no clouds' causes scorching afternoons AND freezing/cool nights.",
          "Name the solar power project built on the Sahara's edge in Morocco.",
        ],
        strategy: "Cause → process → effect",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "extreme-climates-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "extreme-climates-p4-q01",
        question:
          "Study the illustrative climate data for three unknown places:\n\n" +
          TABLE_UNKNOWN_PLACES +
          "\n\n**Identify** the type of extreme environment for each place (K, L and M) and quote **data** from the table to justify every choice. [3 marks]",
        marks: 3,
        modelAnswer:
          "Place K is a hot desert: it receives only 18 mm of rain a year (far below the 250 mm threshold) and has scorching summers averaging 35 °C at 24° N, close to the Tropic of Cancer. Place L is a polar environment (and polar desert): at 76° S it lies beyond the Antarctic Circle (66.5° S), stays far below freezing all year (−29 °C to −64 °C), and gets just 30 mm of precipitation. Place M is a high mountain environment: even though 29° N sits in the hot-desert latitude belt, its 4,400 m altitude keeps the warmest month down at 10 °C and winter at −9 °C.",
        markScheme: [
          {
            point: "Identifies Place K as a hot desert using table figures (18 mm < 250 mm, 35 °C warmest, 24° N)",
            keywords: ["hot desert", "18 mm", "35", "24"],
          },
          {
            point: "Identifies Place L as polar / polar desert using table figures (76° S beyond 66.5° S, −29 °C to −64 °C, 30 mm)",
            keywords: ["polar", "76", "-29", "-64", "30 mm", "below freezing"],
          },
          {
            point: "Identifies Place M as a high mountain climate justified by 4,400 m height overriding 29° N latitude (warmest only 10 °C, coldest −9 °C)",
            keywords: ["high mountain", "4,400", "4400", "10", "-9", "altitude"],
          },
        ],
        commonError:
          "Labelling Place M as a hot desert just because its latitude is 29° N, without checking its 4,400 m altitude and 380 mm precipitation.",
        difficulty: "warmup",
        guideRef: "what-is-extreme",
        hints: ["Look for the standout clue in every row — especially check altitude in row M."],
        strategy: "Look for the anomaly",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q02",
        question:
          "In east–west valleys of the **Andes** in Chile (Southern Hemisphere), farmers often choose **north-facing** slopes rather than south-facing slopes for vineyards and orchards. **Explain** why. [2 marks]",
        marks: 2,
        modelAnswer:
          "This is caused by aspect — the direction a slope faces. In the Southern Hemisphere (south of the Tropic of Capricorn), the midday Sun shines from the northern sky, so north-facing slopes face the Sun directly, receiving steeper sunlight for longer each day. They therefore stay warmer and sunnier for growing crops, whereas south-facing slopes sit in shade and remain colder — the exact reverse of the Northern Hemisphere Alps.",
        markScheme: [
          {
            point: "Identifies aspect and explains that in the Southern Hemisphere the midday Sun is in the northern sky, so north-facing slopes face the Sun",
            keywords: ["aspect", "northern sky", "face the sun", "direct", "steeper"],
          },
          {
            point: "Links sunnier exposure to warmer temperatures better for crops (while south-facing slopes are shaded/colder)",
            keywords: ["warmer", "sunnier", "shade", "shaded", "colder"],
          },
        ],
        commonError:
          "Applying the Northern Hemisphere rule from the Alps by mistake and claiming that south-facing slopes are always warmer everywhere on Earth.",
        difficulty: "warmup",
        guideRef: "mountain-climate",
        hints: ["Ask yourself which compass direction the midday Sun sits in when you stand in Chile, south of the Equator."],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q03",
        question:
          "**Explain** how melting Arctic sea ice creates a **positive feedback loop** that speeds up Arctic warming. Include the term **albedo** and approximate percentages in your answer. [4 marks]",
        marks: 4,
        modelAnswer:
          "Albedo is the proportion of incoming sunlight that a surface reflects. Bright white snow and ice have a very high albedo, reflecting up to about 80–90% of sunlight back into space, whereas dark open ocean water has a very low albedo, reflecting under about 10% and absorbing the rest. As global warming melts floating Arctic sea ice, more dark ocean is uncovered, so the surface absorbs far more solar energy instead of bouncing it away. That extra absorbed heat warms the sea and air further, which melts even more ice in a self-reinforcing loop — helping explain why the Arctic has warmed roughly three to four times faster than the global average since 1979.",
        markScheme: [
          {
            point: "Defines albedo as the proportion of incoming sunlight reflected by a surface",
            keywords: ["proportion", "reflects", "reflect", "sunlight"],
          },
          {
            point: "Quotes approximate albedo figures: snow/ice ~80–90% vs dark ocean under ~10%",
            keywords: ["80–90", "80-90", "80%", "90%", "10%"],
          },
          {
            point: "Explains replacement step: melting ice exposes dark ocean, which absorbs far more solar energy",
            keywords: ["dark ocean", "uncovered", "exposed", "absorbs", "solar energy"],
          },
          {
            point: "Completes the self-reinforcing loop: extra heat warms sea/air and melts even more ice (~3–4× faster warming since 1979)",
            keywords: ["melts even more", "more ice", "reinforcing", "three to four", "3 to 4", "3–4", "1979"],
          },
        ],
        commonError:
          "Thinking 'positive feedback' means 'a good thing', or getting snow and ocean albedos the wrong way round.",
        difficulty: "core",
        guideRef: "polar-climate",
        hints: [
          "Define albedo first, then contrast fresh snow (~80–90%) with dark ocean (under ~10%).",
          "Show the closed cycle: warming → less ice → darker surface → more absorption → even more warming.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q04",
        question:
          "Using **named examples** from either the **Himalayas** or the **Andes**, **explain** how a mountain range produces heavy **relief rainfall** on one side and a dry **rain shadow** on the other. [4 marks]",
        marks: 4,
        modelAnswer:
          "In Asia, moist summer monsoon winds blow off the Indian Ocean and meet the southern, windward slopes of the Himalayas. Forced upwards, the air expands and cools, so its water vapour condenses into thick clouds and heavy relief rainfall on the southern slopes. The same process makes nearby hills in north-east India extremely wet: Bay of Bengal monsoon air is forced up the Khasi Hills (a separate range, not part of the Himalayas), giving Mawsynram and Cherrapunji roughly 11,000–12,000 mm a year. Once the air crosses the high peaks it has lost most of its moisture, and as it sinks down the northern leeward side it is compressed, warms up and dries out. Consequently, the Tibetan Plateau and Ladakh sit in a stark rain shadow, where Leh receives only around 100 mm a year.",
        markScheme: [
          {
            point: "Moist winds from an ocean/source forced to rise up the windward slope (Indian Ocean monsoon OR Pacific westerlies / Amazon air)",
            keywords: ["windward", "forced", "indian ocean", "monsoon", "pacific", "westerlies", "amazon"],
          },
          {
            point: "Rising air expands and cools → water vapour condenses → clouds and heavy relief rain",
            keywords: ["expands", "cools", "condenses", "condensation", "clouds"],
          },
          {
            point: "Depleted air crosses over and sinks down the leeward slope, compressing, warming and drying (few clouds)",
            keywords: ["leeward", "sinks", "descends", "compressed", "warms", "dries"],
          },
          {
            point: "Accurate paired named examples (Khasi Hills/Mawsynram/Cherrapunji ~11,000–12,000 mm vs Tibetan Plateau/Ladakh/Leh ~100 mm; OR southern Chile vs Patagonia; OR Amazon vs Atacama)",
            keywords: ["mawsynram", "cherrapunji", "khasi", "tibetan plateau", "ladakh", "leh", "patagonia", "chile", "atacama"],
          },
        ],
        commonError:
          "Swapping windward and leeward slopes, or claiming the mountain completely blocks the air instead of explaining sinking and warming on the far side.",
        difficulty: "core",
        guideRef: "mountain-climate",
        hints: [
          "Follow the parcel of air in order: ocean → forced up windward slope → cools & condenses → crosses summit → sinks & warms on leeward slope.",
          "Pair a named wet place with a named dry place on the opposite side of the same range.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q05",
        question:
          "Study the illustrative climate averages for a **coastal Antarctic station** (precipitation as water equivalent):\n\n" +
          TABLE_COASTAL_ANTARCTICA +
          "\n\n**Calculate** (a) the annual temperature range and (b) the total annual precipitation, then **describe** both the temperature and precipitation patterns using figures and months. [4 marks]",
        marks: 4,
        modelAnswer:
          "The annual temperature range is −3 − (−26) = 23 °C (warmest January minus coldest July and August). Adding all 12 months gives a total annual precipitation of 170 mm, which is below 250 mm so this station is a polar desert. Every single month stays below freezing, with summer warmth peaking in December (−4 °C) and January (−3 °C) and winter bottoming out at −26 °C in July and August — confirming a Southern Hemisphere location. Precipitation is low all year, ranging between 10 mm (August to November) and a modest peak of 20 mm in February and March.",
        markScheme: [
          {
            point: "Correct annual temperature range: −3 − (−26) = 23 °C",
            keywords: ["23", "-3 - (-26)", "−3 − (−26)"],
          },
          {
            point: "Correct total annual precipitation: 170 mm (under 250 mm → polar desert)",
            keywords: ["170", "polar desert", "250"],
          },
          {
            point: "Describes temperature pattern with months/figures: all months below 0 °C, warmest Dec/Jan (−4/−3 °C, Southern Hemisphere), coldest Jul/Aug (−26 °C)",
            keywords: ["below freezing", "below 0", "january", "december", "july", "august", "southern hemisphere", "-26"],
          },
          {
            point: "Describes precipitation pattern with months/figures: low all year (10–20 mm), peaking at 20 mm in February/March and lowest at 10 mm in August–November",
            keywords: ["20 mm", "february", "march", "10 mm", "november"],
          },
        ],
        commonError:
          "Calculating the negative range incorrectly as 29 °C (−3 − 26) or −23 °C, or quoting only the peak month (20 mm) instead of adding all 12 months.",
        difficulty: "core",
        guideRef: "climate-graphs",
        hints: [
          "Subtracting a negative adds: −3 − (−26) = −3 + 26.",
          "Add all 12 precipitation figures carefully, then describe both rows quoting specific months and units.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q06",
        question:
          "At midday, **Singapore (1° N)** and the **central Sahara (25° N)** both receive intense tropical sunshine, yet summer afternoons in the Sahara often pass **40 °C** whereas Singapore rarely tops **35 °C**. **Explain** why Singapore stays cooler, using the terms *cloud cover*, *water vapour* and *evaporation*. [3 marks]",
        marks: 3,
        modelAnswer:
          "Over Singapore, rising moist air builds frequent cloud cover that reflects and blocks part of the incoming midday sunshine, whereas sinking high-pressure air leaves the Sahara cloudless so full sunlight hits the ground. In addition, Singapore has abundant rainfall, wet surfaces and humid air rich in water vapour, so a large share of the Sun's energy is used up driving evaporation rather than heating the air directly. By contrast, bone-dry desert rock and sand have virtually no surface water to evaporate, so nearly all solar energy heats the surface and raises daytime air temperatures past 40 °C.",
        markScheme: [
          {
            point: "Cloud cover contrast: Singapore's clouds reflect/block part of incoming sunshine, whereas Sahara skies are clear/cloudless",
            keywords: ["cloud", "reflects", "blocks", "cloudless", "clear"],
          },
          {
            point: "Evaporation / water vapour cooling effect: solar energy in wet Singapore is spent evaporating moisture instead of heating the air directly",
            keywords: ["evaporation", "evaporating", "water vapour", "wet", "humid"],
          },
          {
            point: "Dry desert contrast: dry sand/rock have no water to evaporate, so sunlight heats the ground and air rapidly past 40 °C",
            keywords: ["bone-dry", "dry", "rock", "sand", "no water", "no surface water"],
          },
        ],
        commonError:
          "Claiming the Sahara is hotter because it lies closer to the Equator or closer to the Sun — Singapore (1° N) is actually much closer to the Equator!",
        difficulty: "core",
        guideRef: "hot-desert-climate",
        hints: [
          "First compare what sits in the sky above Singapore versus above the Sahara.",
          "Then explain what happens to sunlight energy when it hits wet ground and plants compared with bone-dry sand and rock.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q07",
        question:
          "At an equinox (around 21 March or 23 September), the noon Sun angle above the horizon is roughly **90° − latitude**.\n\n**Calculate** the equinox noon Sun angle for **Singapore (1° N)**, **London (51.5° N)** and **Longyearbyen, Svalbard (78° N)**, and **explain** (using the torch-beam idea) why this difference leaves the Arctic far colder than the Equator. [4 marks]",
        marks: 4,
        modelAnswer:
          "Subtracting each latitude from 90° gives an equinox noon Sun angle of 89° in Singapore (90 − 1), 38.5° in London (90 − 51.5) and only 12° in Longyearbyen (90 − 78). Shining a torch straight down produces a small, bright circle, whereas tilting it spreads the exact same light into a big, dim oval. In the same way, Earth's curved surface makes Singapore's nearly overhead beam concentrate its energy on a small patch of ground, while Longyearbyen's 12° beam spreads across roughly five times as much ground — delivering only about one-fifth as much heat per square metre. In addition, that slanted beam travels a longer path through the atmosphere, losing more energy before it even hits the snow and ice.",
        markScheme: [
          {
            point: "Correct equinox noon Sun angles: Singapore 89° and London 38.5°",
            keywords: ["89", "38.5"],
          },
          {
            point: "Correct equinox noon Sun angle for Longyearbyen: 12°",
            keywords: ["12"],
          },
          {
            point: "Applies torch/energy-spread mechanism: same beam spread over a much larger area (~5× ground / ~one-fifth energy per m²) at 12° vs concentrated on a small patch at 89°",
            keywords: ["larger", "oval", "five times", "one-fifth", "small patch", "concentrate", "spread"],
          },
          {
            point: "Adds secondary atmospheric loss: slanted polar beam travels a longer path through the atmosphere, losing more energy to absorption/scattering",
            keywords: ["longer path", "atmosphere", "losing more energy", "snow and ice"],
          },
        ],
        commonError:
          "Giving the latitude itself as the Sun angle (e.g. writing 78° for Longyearbyen instead of 90 − 78 = 12°), or blaming distance from the Sun instead of sun angle.",
        difficulty: "core",
        guideRef: "polar-climate",
        hints: [
          "Substitute each latitude into 90° − latitude — higher latitude must give a *lower* Sun angle.",
          "Explain what happens to a fixed beam of torchlight when you tilt the torch, then mention the longer path through air.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q08",
        question:
          "A student compares climate graphs of **Singapore** (rainfall axis 0–350 mm on the left; temperature axis °C on the right) and a **central Sahara station** (rainfall axis 0–10 mm on the left; temperature axis °C on the right) and makes three errors:\n\n1. Reading Singapore's December rainfall bar against the right-hand °C axis and writing '32 °C of rain'.\n2. Claiming December rainfall is almost equal at both stations because the December bars look nearly the same height.\n3. Plotting temperature dots on the vertical lines *between* months.\n\n**Explain** why each error is wrong and state the correct climate-graph rule for avoiding it. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, rainfall bars must always be read against the rainfall axis in mm — never the temperature axis in °C — because the two scales measure different quantities (Singapore's December bar actually shows 320 mm of rain, not 32 °C). Second, visually matching bar heights fails whenever two graphs use different y-axis scales: the Sahara's rainfall axis stops at just 10 mm, so its tall-looking December bar is only 4 mm compared with Singapore's 320 mm (eighty times wetter). Third, each monthly temperature represents the average for the entire month, so its dot must be plotted in the exact middle of that month column rather than on the boundary between months. Before reading or comparing any climate graphs, always check which side each axis sits on and inspect the numerical scale on both axes.",
        markScheme: [
          {
            point: "Corrects error 1: read rainfall bars against the rainfall (mm) axis, not the °C axis (Singapore December = 320 mm)",
            keywords: ["mm", "320", "different quantities", "rainfall axis"],
          },
          {
            point: "Corrects error 2: check y-axis scales before comparing — Sahara 0–10 mm (December only 4 mm) vs Singapore 0–350 mm (320 mm)",
            keywords: ["scales", "4 mm", "eighty", "80", "10 mm"],
          },
          {
            point: "Corrects error 3: plot temperature dots in the middle of each month column because each figure is a whole-month average",
            keywords: ["middle", "entire month", "whole month", "average"],
          },
          {
            point: "States general habit: always check axis labels (which side is mm vs °C) and numerical scales first",
            keywords: ["check", "labels", "which side", "inspect"],
          },
        ],
        commonError:
          "Spotting that the student is wrong without explaining *why* (for instance, failing to contrast 4 mm on a 0–10 mm scale with 320 mm on a 0–350 mm scale).",
        difficulty: "core",
        guideRef: "climate-graphs",
        hints: [
          "Tackle all three numbered errors one by one using the exact figures for December in Singapore (320 mm) and the Sahara (4 mm).",
          "End with a clear checking rule that prevents axis-reading and scale-comparison slips.",
        ],
        strategy: "Read the diagram first",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q09",
        question:
          "*'Tropical rainforests such as the Amazon should NOT be classed as extreme environments because they have abundant warmth and water.'*\n\n**Evaluate** this statement, considering arguments on both sides before reaching a reasoned conclusion. [6 marks]",
        marks: 6,
        modelAnswer:
          "An extreme environment is a place where one or more conditions — temperature, rainfall, altitude, wind or daylight — sit at the edge of what plants, animals and people can tolerate without special adaptations or technology.\n\nOn one hand, the statement has a strong case. Unlike hot deserts (under 250 mm of rain and scorching afternoons over 40 °C), frozen Antarctica (winters far below −20 °C and months of darkness), or high mountains like the Himalayas (thin air and cold), tropical rainforests provide abundant rain and steady warmth all year. As a result, the Amazon supports vast biodiversity rather than appearing barren.\n\nOn the other hand, 'extreme' does not only mean a shortage of heat or water — excess conditions can push life and human settlement to their limits too. Relentless heavy rain (often over 2,000 mm a year), stifling year-round humidity, dense forest canopy and difficult access make farming, transport and living in deep rainforest very challenging for people without adaptations. To decide objectively, geographers would measure rainfall totals, humidity levels, heat stress and how easily crops or settlements survive.\n\nOverall, I partly agree: tropical rainforests are far less hostile to plant and animal life than polar ice sheets or arid deserts, so they are not the classic textbook extreme, yet their excessive rain and humidity still make them extreme environments for human habitation.",
        markScheme: [
          {
            point: "Defines an extreme environment clearly (conditions at the edge/limits of tolerance requiring adaptations or technology)",
            keywords: ["limits", "edge", "tolerate", "adaptations", "technology"],
          },
          {
            point: "Argument agreeing: abundant rain and steady warmth support huge biodiversity (not scarce or barren)",
            keywords: ["biodiversity", "abundant", "steady", "barren", "plant and animal"],
          },
          {
            point: "Argument disagreeing: excess conditions (heavy year-round rain, stifling humidity, dense canopy/access) challenge human settlement and farming",
            keywords: ["humidity", "excess", "heavy rain", "dense", "farming", "settlement", "challenging"],
          },
          {
            point: "Contrasts rainforests with classic extreme environments using named examples/figures (Sahara/deserts <250 mm, Antarctica cold/dark, Himalayas thin air)",
            keywords: ["250", "antarctica", "himalayas", "sahara", "thin air", "darkness"],
          },
          {
            point: "Identifies what geographers would measure to decide (humidity, rainfall totals, heat stress, survival thresholds)",
            keywords: ["measure", "heat stress", "totals", "thresholds", "objectively"],
          },
          {
            point: "Reasoned final judgement weighing both sides",
            keywords: ["overall", "partly agree", "conclusion", "judgement", "however", "yet"],
          },
        ],
        commonError:
          "Writing a one-sided essay that only agrees or only disagrees, without defining 'extreme environment' or reaching a justified verdict.",
        difficulty: "challenge",
        guideRef: "what-is-extreme",
        hints: [
          "Start from the textbook definition of an extreme environment — notice it does NOT say 'dry' or 'cold' only.",
          "Give one paragraph arguing why rainforests seem non-extreme (rich life, water, warmth) and one arguing why they can still be extreme for people (excess rain, humidity, access).",
          "Mention what measurements would help decide, then state your balanced conclusion.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "extreme-climates-p4-q10",
        question:
          "*'Latitude is the single most important control on where Earth's extreme climates are found.'*\n\n**To what extent** do you agree? Use named examples of hot deserts, polar regions and high mountains in your answer. [6 marks]",
        marks: 6,
        modelAnswer:
          "Latitude sets the broad global pattern for two of the three main extreme environments. Beyond the Arctic and Antarctic Circles (66.5° N and S), high latitude produces low sun angles, longer atmospheric paths and 23.5° axial-tilt extremes of polar day and polar night, creating the frozen climates of Antarctica and the Arctic. Similarly, global Hadley circulation tied to latitude makes dry air sink around 15–30° N and S, generating high-pressure hot-desert belts that contain the Sahara, Arabian, Kalahari and Australian deserts.\n\nHowever, latitude alone cannot explain every extreme climate. High mountain environments are controlled by tectonic plate boundaries and altitude rather than latitude: Mount Kilimanjaro (about 5,900 m) holds ice only about 340 km from the Equator because temperature falls roughly 6.5 °C per 1,000 m, and the Andes span equatorial to southern latitudes while the Himalayas rise around 28° N. Even within desert and polar belts, regional controls intensify or override latitude: cold ocean currents (the Humboldt off Chile and Benguela off Namibia), rain shadows (the Andes drying the Atacama and Patagonia; the Himalayas drying Ladakh and the Tibetan Plateau), and continentality (central Sahara) create the driest deserts on Earth. Likewise, Antarctica is far colder than the sea-level Arctic at matching latitudes because its continental ice sheet rises over 4 km thick.\n\nOverall, I agree to a large extent: latitude establishes Earth's overarching polar and subtropical desert belts, yet altitude, tectonic relief, ocean currents and distance from the sea powerfully reshape — and in high mountains completely override — what latitude alone would predict.",
        markScheme: [
          {
            point: "Supports latitude for polar regions (>66.5° N/S: low sun angle, longer atmospheric path, polar day/night in Antarctica and Arctic)",
            keywords: ["66.5", "sun angle", "polar night", "antarctica", "arctic"],
          },
          {
            point: "Supports latitude for hot deserts (15–30° N/S: Hadley cell sinking air and high pressure in Sahara, Arabian, Kalahari or Australian deserts)",
            keywords: ["15–30", "15-30", "hadley", "sinking", "sahara", "arabian"],
          },
          {
            point: "Challenges latitude using high mountains/altitude (tectonic boundaries; Kilimanjaro ice ~340 km from Equator via 6.5 °C/1,000 m lapse rate; Andes/Himalayas)",
            keywords: ["kilimanjaro", "6.5", "tectonic", "altitude", "himalayas", "andes"],
          },
          {
            point: "Challenges latitude using regional desert controls (Humboldt/Benguela cold currents, Andean/Himalayan rain shadows, continentality)",
            keywords: ["humboldt", "benguela", "rain shadow", "continentality", "patagonia", "ladakh", "tibetan"],
          },
          {
            point: "Shows interaction of controls (e.g. Antarctica colder than sea-level Arctic at similar latitudes due to thick continental ice sheet)",
            keywords: ["sea-level", "sea level", "4 km", "ice sheet", "matching latitudes"],
          },
          {
            point: "Balanced, justified conclusion directly answering 'to what extent'",
            keywords: ["overall", "large extent", "to a large extent", "override", "overarching"],
          },
        ],
        commonError:
          "Agreeing completely and only listing polar and desert latitudes while ignoring high mountains (Kilimanjaro/Himalayas/Andes) and non-latitude desert causes.",
        difficulty: "challenge",
        guideRef: "hot-desert-climate",
        hints: [
          "First show where latitude DOES explain the world-map belts (poles beyond 66.5°, hot deserts at 15–30°).",
          "Then challenge latitude with mountains (altitude + plate boundaries, e.g. Kilimanjaro near the Equator) and HARC extra desert controls (cold currents, rain shadows, continentality).",
          "Finish with a clear 'to what extent' verdict weighing latitude against the other climate controls.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
