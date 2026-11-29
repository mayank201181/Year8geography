import type { Paper } from "../../types.ts";

// Approximate summer water levels of Lake Mead (rounded; for interpretation practice).
const LAKE_MEAD_GRAPH = `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph of Lake Mead's approximate summer water level: about 370 m in 2000, 347 m in 2005, 332 m in 2010, 328 m in 2015, 331 m in 2020 and 317 m in 2022. A dashed line marks full at about 375 m."><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="245" y="22" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Lake Mead: approximate summer water level</text><line x1="60" y1="40" x2="60" y2="250" stroke="#334155"/><line x1="60" y1="250" x2="430" y2="250" stroke="#334155"/><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end"><text x="54" y="254">300</text><text x="54" y="204">320</text><text x="54" y="154">340</text><text x="54" y="104">360</text><text x="54" y="54">380</text></g><g stroke="#cbd5e1"><line x1="60" y1="200" x2="430" y2="200"/><line x1="60" y1="150" x2="430" y2="150"/><line x1="60" y1="100" x2="430" y2="100"/><line x1="60" y1="50" x2="430" y2="50"/></g><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="60" y="266">2000</text><text x="140" y="266">2005</text><text x="220" y="266">2010</text><text x="300" y="266">2015</text><text x="380" y="266">2020</text><text x="412" y="266">2022</text></g><line x1="60" y1="62.5" x2="430" y2="62.5" stroke="#334155" stroke-dasharray="5 4"/><text x="426" y="58" font-size="11" text-anchor="end" font-family="sans-serif" fill="#334155">full ≈ 375 m</text><polyline points="60,75 140,132.5 220,170 300,180 380,172.5 412,207.5" fill="none" stroke="#1f2937" stroke-width="2"/><g fill="#1f2937"><circle cx="60" cy="75" r="3.5"/><circle cx="140" cy="132.5" r="3.5"/><circle cx="220" cy="170" r="3.5"/><circle cx="300" cy="180" r="3.5"/><circle cx="380" cy="172.5" r="3.5"/><circle cx="412" cy="207.5" r="3.5"/></g><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="72" y="108">370</text><text x="140" y="122">347</text><text x="220" y="160">332</text><text x="300" y="196">328</text><text x="380" y="162">331</text><text x="412" y="224">317</text></g><text x="245" y="288" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Year</text><text x="18" y="150" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937" transform="rotate(-90 18 150)">Level (m above sea level)</text></svg>`;

const PILLARS_VENN = `<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Venn diagram of three overlapping circles labelled Social, Economic and Environmental. The small central area where all three overlap is shaded and marked with a question mark."><rect x="0" y="0" width="360" height="260" fill="#ffffff"/><circle cx="140" cy="100" r="78" fill="#fecaca" fill-opacity="0.6" stroke="#334155"/><circle cx="220" cy="100" r="78" fill="#c7d2fe" fill-opacity="0.6" stroke="#334155"/><circle cx="180" cy="168" r="78" fill="#bbf7d0" fill-opacity="0.6" stroke="#334155"/><text x="105" y="70" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Social</text><text x="255" y="70" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Economic</text><text x="180" y="225" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Environmental</text><circle cx="180" cy="125" r="14" fill="#fde68a" stroke="#1f2937"/><text x="180" y="130" font-size="14" text-anchor="middle" font-family="sans-serif" fill="#1f2937">?</text></svg>`;

const FOOTPRINT_BARS = `<svg viewBox="0 0 470 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of ecological footprint per person in four fictional cities: City A 6.2, City B 3.1, City C 1.2 and City D 2.4 global hectares. A dashed line marks Earth's biocapacity at about 1.6 global hectares per person."><rect x="0" y="0" width="470" height="300" fill="#ffffff"/><text x="235" y="22" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Ecological footprint per person (fictional cities)</text><line x1="60" y1="40" x2="60" y2="250" stroke="#334155"/><line x1="60" y1="250" x2="400" y2="250" stroke="#334155"/><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end"><text x="54" y="254">0</text><text x="54" y="224">1</text><text x="54" y="194">2</text><text x="54" y="164">3</text><text x="54" y="134">4</text><text x="54" y="104">5</text><text x="54" y="74">6</text><text x="54" y="44">7</text></g><g fill="#c7d2fe" stroke="#334155"><rect x="85" y="64" width="50" height="186"/><rect x="165" y="157" width="50" height="93"/><rect x="245" y="214" width="50" height="36"/><rect x="325" y="178" width="50" height="72"/></g><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="110" y="58">6.2</text><text x="190" y="151">3.1</text><text x="270" y="236">1.2</text><text x="350" y="172">2.4</text><text x="110" y="266">City A</text><text x="190" y="266">City B</text><text x="270" y="266">City C</text><text x="350" y="266">City D</text></g><line x1="60" y1="202" x2="400" y2="202" stroke="#1f2937" stroke-dasharray="5 4"/><text x="404" y="199" font-size="10" font-family="sans-serif" fill="#1f2937">biocapacity</text><text x="404" y="212" font-size="10" font-family="sans-serif" fill="#1f2937">≈ 1.6</text><text x="18" y="150" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937" transform="rotate(-90 18 150)">Global hectares per person</text></svg>`;

// Approximate population of Clark County, Nevada (US Census figures from the guide).
const CLARK_COUNTY_GRAPH = `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph of Clark County, Nevada approximate population: 0.27 million in 1970, 0.74 million in 1990, 1.38 million in 2000, 1.95 million in 2010 and 2.27 million in 2020."><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><text x="245" y="22" font-size="13" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Clark County (Las Vegas area): approximate population</text><line x1="70" y1="45" x2="70" y2="250" stroke="#334155"/><line x1="70" y1="250" x2="435" y2="250" stroke="#334155"/><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end"><text x="64" y="254">0.0</text><text x="64" y="214">0.5</text><text x="64" y="174">1.0</text><text x="64" y="134">1.5</text><text x="64" y="94">2.0</text><text x="64" y="54">2.5</text></g><g stroke="#cbd5e1"><line x1="70" y1="210" x2="435" y2="210"/><line x1="70" y1="170" x2="435" y2="170"/><line x1="70" y1="130" x2="435" y2="130"/><line x1="70" y1="90" x2="435" y2="90"/><line x1="70" y1="50" x2="435" y2="50"/></g><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="70" y="266">1970</text><text x="210" y="266">1990</text><text x="280" y="266">2000</text><text x="350" y="266">2010</text><text x="420" y="266">2020</text></g><polyline points="70,228.4 210,190.8 280,139.6 350,94 420,68.4" fill="none" stroke="#1f2937" stroke-width="2"/><g fill="#1f2937"><circle cx="70" cy="228.4" r="3.5"/><circle cx="210" cy="190.8" r="3.5"/><circle cx="280" cy="139.6" r="3.5"/><circle cx="350" cy="94" r="3.5"/><circle cx="420" cy="68.4" r="3.5"/></g><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="86" y="220">0.27</text><text x="210" y="180">0.74</text><text x="280" y="129">1.38</text><text x="350" y="83">1.95</text><text x="420" y="58">2.27</text></g><text x="250" y="288" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Year</text><text x="18" y="150" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937" transform="rotate(-90 18 150)">Population (millions)</text></svg>`;

export const mcqPapers: Paper[] = [
  // =========================================================================
  {
    id: "sustainable-cities-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q01",
        question: "The Brundtland Report (1987) gave the most widely used definition of **sustainable development**. Which statement matches it?",
        options: [
          "Development that makes a city as rich as possible as quickly as possible",
          "Development that stops all building so that nature is left untouched",
          "Development that meets the needs of the present without compromising the ability of future generations to meet their own needs",
          "Development that uses only renewable energy and no fossil fuels at all",
        ],
        answerIndex: 2,
        explanation:
          "Brundtland defined sustainable development as meeting today's needs **without compromising** future generations' ability to meet theirs. It is not about stopping development altogether — people still need homes and jobs — and it is broader than energy alone.",
        difficulty: "warmup",
        guideRef: "what-is-sustainable",
        hints: ["Look for the option that mentions both **now** and **the future**."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q02",
        question: "Which of these is one of Singapore's **Four National Taps**?",
        options: ["NEWater", "Groundwater from deep aquifers", "Melting glacier water", "Water from icebergs towed by ship"],
        answerIndex: 0,
        explanation:
          "The Four National Taps are local catchment water, imported water, NEWater and desalinated water. NEWater is high-grade reclaimed water. Singapore has no glaciers, and it does not rely on groundwater for its supply.",
        difficulty: "warmup",
        guideRef: "singapore-success",
        hints: ["One tap is Singapore's own brand name for recycled used water."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q03",
        question: "Las Vegas is a fast-growing city built in which desert?",
        options: ["The Sahara Desert", "The Atacama Desert", "The Gobi Desert", "The Mojave Desert"],
        answerIndex: 3,
        explanation:
          "Las Vegas is in the Mojave Desert in Nevada, USA, where rainfall is only about 100 mm a year. The Sahara is in Africa, the Atacama in South America and the Gobi in Asia.",
        difficulty: "warmup",
        guideRef: "las-vegas",
        hints: ["Las Vegas is in the south-west of the USA — which of these deserts is in North America?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q04",
        question: "The Brazilian city of **Curitiba** is famous among planners for which sustainable idea?",
        options: [
          "Building the world's longest underground metro",
          "A bus rapid transit (BRT) system with dedicated bus lanes and tube-shaped stations",
          "Banning all cars from the whole city",
          "Powering the whole city with nuclear energy",
        ],
        answerIndex: 1,
        explanation:
          "Curitiba built a bus rapid transit system from the 1970s: buses run in their own lanes and passengers pay before boarding at raised tube stations, so it works like a metro at a fraction of the cost. It did not ban cars or build a huge underground metro.",
        difficulty: "warmup",
        guideRef: "eco-city-design",
        hints: ["Curitiba chose a cheap alternative to an expensive underground railway."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q05",
        question: "A city passes a law protecting its mangroves and wetlands from new building. Which pillar of sustainability does this **mainly** support?",
        options: ["Economic", "Environmental", "Social", "Political"],
        answerIndex: 1,
        explanation:
          "Protecting mangroves and wetlands conserves habitats, stores carbon and reduces flooding — mainly the **environmental** pillar. It may cost the economy some building land, so it is not mainly economic. 'Political' is not one of the three pillars.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: ["What is being protected — people, money or nature?", "The three pillars are social, economic and environmental."],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q06",
        question: "How does Singapore's **Electronic Road Pricing (ERP)**, introduced in 1998, cut traffic congestion?",
        options: [
          "It bans all private cars from the city centre",
          "It gives drivers free parking if they arrive before 7 a.m.",
          "It sets a fixed yearly road tax that is the same for everyone",
          "It charges drivers to use busy roads, with higher charges at the most congested times",
        ],
        answerIndex: 3,
        explanation:
          "ERP gantries charge vehicles automatically when they use busy roads, and the charge is higher at peak times. This encourages people to travel at other times, choose other routes or take the MRT and buses. It does not ban cars, and a flat yearly tax would not change *when* people drive.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: ["'Pricing' is the clue — what changes behaviour?", "Why would a charge that changes during the day be useful?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q07",
        question: "Study the graph of Lake Mead's approximate summer water level. Which statement is **best supported** by the graph?",
        diagram: LAKE_MEAD_GRAPH,
        options: [
          "The level fell by about 53 m between 2000 and 2022, with a small rise between 2015 and 2020",
          "The level fell steadily every single year between 2000 and 2022",
          "The level fell by about 11 m between 2000 and 2022",
          "The lake was full in 2022",
        ],
        answerIndex: 0,
        explanation:
          "370 − 317 = 53 m, and the level rose slightly from about 328 m (2015) to about 331 m (2020) — an anomaly in the downward trend. It did not fall every year, about 11 m is only the 2015–2022 fall, and in 2022 it was far below the 'full' line (about 375 m).",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: ["Read the 2000 and 2022 values and subtract.", "Does the line go down between every pair of points?"],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q08",
        question: "In the Vauban district of Freiburg (Germany), how has car use been kept low?",
        options: [
          "Cars are allowed only on Sundays",
          "Every home has a free underground garage",
          "Most cars are parked in shared garages at the edge of the district, and a tram links it to the city centre",
          "Petrol is sold at three times the national price",
        ],
        answerIndex: 2,
        explanation:
          "Vauban's residential streets are largely car-free: car owners pay for a space in a garage at the edge, while a tram, cycling and walking make a car unnecessary for most trips. Giving every home its own free garage would *encourage* car use.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: ["Think about where the cars go if not outside each house.", "What makes it easy to live without a car?"],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q09",
        question: "What does a city's **ecological footprint** measure?",
        options: [
          "The area of the city covered by parks and trees",
          "The amount of carbon dioxide the city's cars give out",
          "The physical land area the city's buildings cover",
          "The area of land and sea needed to supply the resources its people use and absorb their waste",
        ],
        answerIndex: 3,
        explanation:
          "An ecological footprint is the area of productive land and sea needed to provide the resources people use (food, water, timber, energy) and absorb their waste, including carbon dioxide. A carbon footprint covers greenhouse gases only, and a footprint is usually far bigger than the built-up area itself.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: ["A footprint is about *demand* on nature, not the city's own size.", "It includes both what we take and the waste we produce."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q10",
        question: "Why has Singapore invested heavily in NEWater and desalination?",
        options: [
          "Because Singapore receives very little rain",
          "To reduce reliance on imported water before the 1962 Water Agreement with Malaysia ends in 2061",
          "Because they are the cheapest ways to make drinking water",
          "Because rainwater in Singapore is too polluted to use",
        ],
        answerIndex: 1,
        explanation:
          "Singapore gets plenty of rain (over 2,000 mm a year) but has little land to collect and store it, and its imported water depends on an agreement that ends in 2061. NEWater and desalination make supply more self-reliant and drought-resilient. They are **not** cheap — both use a lot of energy, desalination especially.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: ["Singapore is wet — so lack of rain is not the problem.", "Where does some of Singapore's water come from, and for how long?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q11",
        question: "In 2021 Nevada passed a law to save water in the Las Vegas area. What does it do?",
        options: [
          "Bans watering 'non-functional' decorative grass with Colorado River water, with the ban in force by the end of 2026",
          "Bans all swimming pools in the city",
          "Stops any new hotels being built on the Strip",
          "Limits each household to one shower a week",
        ],
        answerIndex: 0,
        explanation:
          "The 2021 law targets **non-functional turf** — decorative grass on road verges, office parks and in front of buildings that nobody uses — which must not be watered with Colorado River water after the end of 2026. Grass is thirsty in a desert, and lots of that water evaporates. The law did not ban pools or hotels.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: ["Outdoor water in a desert is mostly lost to evaporation.", "What kind of 'useless' greenery uses lots of water?"],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q12",
        question:
          "Three class teams entered the eco-city competition. Judges scored each design out of 5 for four criteria.\n\n| Design | Transport | Energy | Water | Green space |\n|---|---|---|---|---|\n| Team Mangrove | 5 | 1 | 2 | 4 |\n| Team Monsoon | 2 | 5 | 4 | 1 |\n| Team Merlion | 4 | 4 | 3 | 4 |\n\nWhich conclusion is best supported by the table?",
        options: [
          "Team Mangrove's design is best because it has the highest transport score",
          "Team Monsoon's design is best because it has the highest energy score",
          "Team Merlion's design is the most balanced and has the highest total",
          "All three designs are equally sustainable",
        ],
        answerIndex: 2,
        explanation:
          "Totals: Mangrove 5 + 1 + 2 + 4 = 12, Monsoon 2 + 5 + 4 + 1 = 12, Merlion 4 + 4 + 3 + 4 = 15. Merlion has no weak criterion and the highest total. A sustainable city must do well across **all** areas — one top score (as for Mangrove or Monsoon) cannot make up for a very weak one.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: ["Add up each row.", "Is one very high score enough if another score is 1?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q13",
        question: "Desalination gives a city a reliable supply of water even in droughts. Which pillar of sustainability is **most at risk** from relying heavily on it?",
        options: [
          "Social, because desalinated water is unsafe to drink",
          "Environmental, because it uses large amounts of energy and returns very salty brine to the sea",
          "Economic, because it creates no jobs at all",
          "None — desalination has no disadvantages",
        ],
        answerIndex: 1,
        explanation:
          "Desalination is energy-intensive (often powered by fossil fuels such as natural gas), adding to greenhouse gas emissions, and the salty brine it discharges can harm marine life — an environmental trade-off. Desalinated water meets drinking standards, so the 'unsafe' option is a misconception. Its high cost is an economic issue, but not because it creates no jobs.",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        hints: ["What does it take to push seawater through membranes?", "What is left over after the fresh water is removed?"],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q14",
        question:
          "Almost all water used **indoors** in Las Vegas is treated and returned to Lake Mead, so it can be used again. Which use of water is therefore the **biggest loss** to the city's supply?",
        options: ["Flushing toilets", "Washing dishes", "Showers in hotel rooms", "Watering lawns, gardens and golf courses outdoors"],
        answerIndex: 3,
        explanation:
          "Indoor water goes down the drain, is treated and returned to the lake, so it is largely recycled. Outdoor water soaks into the ground or evaporates in the desert heat and is lost — which is why Las Vegas targets lawns and turf. Showers and toilets *feel* wasteful, but that water comes back.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: ["Which water goes down a drain, and which does not?", "In a hot desert, what happens to water sprayed onto grass?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q15",
        question:
          "A fictional island city uses 400 million litres of water a day. Reservoirs supply 25%, imports 30% and recycled water 25%. Desalination supplies the rest. How much water does desalination supply each day?",
        options: ["80 million litres", "20 million litres", "100 million litres", "120 million litres"],
        answerIndex: 0,
        explanation:
          "25 + 30 + 25 = 80%, so desalination supplies 100 − 80 = 20%. 20% of 400 = 80 million litres. '20 million litres' confuses the percentage with the volume; 100 and 120 million litres are the reservoir/recycled and import volumes.",
        difficulty: "challenge",
        guideRef: "singapore-success",
        hints: ["First find what percentage is left for desalination.", "Then find that percentage of 400.", "100 − 80 = 20%, and 10% of 400 is 40."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q16",
        question:
          "A developer builds luxury eco-apartments with rooftop solar panels and rainwater tanks. The homes protect nature and make a strong profit, but local teachers and nurses cannot afford to live there. On the three-pillars Venn diagram, which overlap does this project fit?",
        options: [
          "Equitable — social and economic pillars only",
          "Bearable — social and environmental pillars only",
          "Viable — economic and environmental pillars only",
          "Sustainable — all three pillars at once",
        ],
        answerIndex: 2,
        explanation:
          "The overlap of economic (profitable) and environmental (solar panels and rainwater harvesting) is labelled **viable** (can last financially and environmentally), but excluding local workers means it fails the social pillar. Calling it sustainable falls into the common trap of thinking 'green plus profitable' is enough without fairness.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "List the two pillars that are succeeding here and the one pillar that is missing.",
          "Economic + environmental = viable; social + economic = equitable; social + environmental = bearable.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q17",
        question: "Opened in 2008 across the Marina Channel, **Marina Barrage** supports Singapore's sustainability in which two main ways?",
        options: [
          "Producing desalinated seawater and generating tidal electricity for HDB flats",
          "Purifying sewage into NEWater and carrying MRT trains across the bay",
          "Pumping water across the Causeway from Johor and reducing landfill waste",
          "Creating a city-centre freshwater reservoir for local catchment and helping prevent flooding in low-lying areas",
        ],
        answerIndex: 3,
        explanation:
          "Marina Barrage closed off the Marina Channel to form a freshwater reservoir in the heart of the city (adding to Singapore's 17 reservoirs and local catchment tap) while its crest gates and pumps help prevent flooding in low-lying districts. A common trap is confusing the barrage with a desalination or NEWater plant.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "A barrage is a dam across a coastal channel — what happens to the water trapped behind it?",
          "Think about both water storage and heavy tropical storms in a low-lying city.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q18",
        question: "The Colorado River is shared by seven US states and Mexico. Which statement accurately describes **Nevada's** legal share of the river?",
        options: [
          "Nevada receives the largest share because Las Vegas welcomes 40 million tourists a year",
          "Nevada receives the smallest share of the seven states, at 300,000 acre-feet a year",
          "Nevada shares the river only with California, splitting the flow equally",
          "Nevada has no legal limit and may draw as much water as Lake Mead holds",
        ],
        answerIndex: 1,
        explanation:
          "Under the Colorado River sharing rules, Nevada has the smallest allocation among the seven US states — just 300,000 acre-feet per year — which is a key reason Las Vegas cannot simply take more water as its population grows. Students often assume fast-growing Las Vegas gets the largest share or has no cap.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "When the river's water was divided up long ago, Las Vegas was still a tiny desert town.",
          "Because Nevada's allocation is capped so tightly, saving and recycling water became vital.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q19",
        question:
          "In the inter-class eco-city competition rubric (0–3 marks per criterion), Team Meranti writes for Energy: *\"Our city will have solar panels and wind turbines.\"* They give no explanation of how these work, no link to other features, and no real example. What score does this earn?",
        options: [
          "0 — not addressed at all",
          "2 — clear feature explained: how it works and why it helps",
          "1 — mentioned, but vague",
          "3 — detailed, linked to other features, backed by a real example and discussing a trade-off",
        ],
        answerIndex: 2,
        explanation:
          "Naming solar panels and wind turbines without explaining how they work or why they help matches Level **1** ('mentioned, but vague'). Students often expect Level 2 just for listing two renewable technologies, but Level 2 requires explaining how a feature works and why it reduces the city's footprint.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "They did address Energy, so it is above 0 — now check whether they actually explained *how* or *why*.",
          "Listing buzzwords without explanation sits at the lowest positive band of the rubric.",
        ],
        strategy: "Use the command word",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m1-q20",
        question:
          "The Global Footprint Network estimates humanity uses roughly **1.7 Earths' worth** of resources each year, when global biocapacity is about **1.6 gha per person**. Roughly what average ecological footprint per person does 1.7 Earths represent?",
        options: [
          "About 2.7 gha per person",
          "About 0.9 gha per person",
          "About 3.3 gha per person",
          "About 1.6 gha per person",
        ],
        answerIndex: 0,
        explanation:
          "Since number of Earths = footprint ÷ biocapacity, reversing the formula gives footprint = Earths × biocapacity = 1.7 × 1.6 = 2.72, or about **2.7 gha per person**. The trap of 3.3 comes from adding 1.7 + 1.6 instead of multiplying, while 0.9 comes from dividing 1.6 by 1.7.",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        hints: [
          "Start from the formula: Earths needed = footprint ÷ biocapacity.",
          "Rearrange it to find the footprint: multiply Earths needed by biocapacity.",
          "Calculate 1.7 × 1.6 (try 1.7 × 1 = 1.7 and 1.7 × 0.6 = 1.02, then add).",
        ],
        strategy: "Use figures from the source",
      },
    ],
  },
  // =========================================================================
  {
    id: "sustainable-cities-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q01",
        question: "Which of these is **not** one of the three pillars of sustainability?",
        options: ["Social", "Political", "Economic", "Environmental"],
        answerIndex: 1,
        explanation:
          "The three pillars are social (people), economic (money and jobs) and environmental (nature and resources). Governments and politics help deliver them, but 'political' is not one of the three pillars.",
        difficulty: "warmup",
        guideRef: "what-is-sustainable",
        hints: ["Think people, money and nature."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q02",
        question: "Roughly what share of Singapore's resident population lives in HDB (public housing) flats?",
        options: ["About 20%", "About 40%", "About 60%", "About 80%"],
        answerIndex: 3,
        explanation:
          "About 80% of Singapore residents live in HDB flats, most of which they own. This high-rise public housing lets millions live densely on little land, with schools, shops and MRT stations planned into each town.",
        difficulty: "warmup",
        guideRef: "singapore-success",
        hints: ["It is a large majority — most Singaporeans you know probably live in one."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q03",
        question: "Lake Mead, the main water source for Las Vegas, is a reservoir formed by which dam on the Colorado River?",
        options: ["Hoover Dam", "Three Gorges Dam", "Aswan High Dam", "Glen Canyon Dam"],
        answerIndex: 0,
        explanation:
          "Hoover Dam (completed in the 1930s) holds back the Colorado River to form Lake Mead. Glen Canyon Dam is also on the Colorado, but it forms Lake Powell further upstream. Three Gorges is in China and Aswan in Egypt.",
        difficulty: "warmup",
        guideRef: "las-vegas",
        hints: ["Two of these dams are not in the USA at all."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q04",
        question: "Copenhagen (Denmark) is often held up as a model sustainable city. What is it best known for?",
        options: [
          "The world's busiest motorway network",
          "Floating houses on every canal",
          "Cycling — separated bike lanes and cycle 'superhighways' mean a large share of commuters travel by bike",
          "Banning electricity at night",
        ],
        answerIndex: 2,
        explanation:
          "Copenhagen has invested in safe, separated cycle lanes, bike bridges and cycle superhighways into the suburbs, so roughly half of trips to work or study in the city are made by bike. It is not known for motorways — building more roads usually brings more traffic.",
        difficulty: "warmup",
        guideRef: "eco-city-design",
        hints: ["Think of the cheapest, cleanest way to move one person a few kilometres."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q05",
        question: "Why can a city be very successful economically but still **not** be sustainable?",
        options: [
          "Because rich cities always have high crime",
          "Because sustainability only measures how many trees a city has",
          "Because it may be using resources such as water and energy faster than they can be replaced, harming future generations",
          "Because economic growth is not part of sustainability",
        ],
        answerIndex: 2,
        explanation:
          "Sustainability needs all three pillars. A wealthy city can still drain its water supply or burn huge amounts of fossil fuel, leaving problems for the future. Economic success *is* one of the pillars — it just is not enough on its own. Tree numbers are only one small part of the environmental pillar.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: ["Remember the 'future generations' part of the definition.", "Does money in the bank refill a lake?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q06",
        question: "Tengah, Singapore's 'Forest Town' in the west, was planned to be more sustainable. Which feature does it include?",
        options: [
          "A car-free town centre, with traffic routed underground",
          "Large private gardens around detached houses",
          "No public transport, to keep the forest quiet",
          "A coal power station to supply cheap energy",
        ],
        answerIndex: 0,
        explanation:
          "Tengah's town centre is designed to be car-free at ground level, with roads running underground, so the surface is safer for walking and cycling. It also has a green 'forest corridor' and centralised cooling for some blocks. Detached houses would use far more land, which Singapore cannot spare.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: ["How could you free up the ground level for people?", "Singapore is short of land — would detached houses fit?"],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q07",
        question: "Why does Las Vegas use so much water even though it is in a desert?",
        options: [
          "Because it rains heavily in winter so water is never short",
          "Because desert cities need water only for drinking",
          "Because water there is free",
          "Because hot, dry weather causes high evaporation, and the city has many lawns, pools, fountains and golf courses",
        ],
        answerIndex: 3,
        explanation:
          "Summer temperatures often pass 40 °C, so evaporation is very high, and the city's lifestyle and tourist industry (pools, fountains, golf courses, green lawns) need a lot of water. Rainfall is only about 100 mm a year, so heavy winter rain is a misconception.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: ["Think about the climate AND the lifestyle.", "What do tourists expect to see at a desert resort?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q08",
        question: "Masdar City in Abu Dhabi was announced in 2006 as a planned zero-carbon, car-free eco-city. What has happened since?",
        options: [
          "It was finished on time and now houses millions of people",
          "It has been scaled back and delayed, with far fewer residents than planned",
          "It was flooded and abandoned",
          "It became the capital city of the UAE",
        ],
        answerIndex: 1,
        explanation:
          "Masdar has been scaled back: its completion date has been pushed back many years, the zero-carbon target was relaxed and the driverless 'pod' transport was built only on a small scale. It is a useful warning that eco-cities built from scratch are expensive and hard to deliver.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: ["Building a whole city from nothing is very expensive.", "Think about what often happens to ambitious plans when money runs short."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q09",
        question: "A city gives low-income families affordable homes close to schools, clinics and jobs. Which pillar does this **mainly** support?",
        options: ["Social", "Environmental", "Economic", "None of the pillars"],
        answerIndex: 0,
        explanation:
          "Fair access to housing, education and health care is about people's quality of life — the **social** pillar. Living near jobs may also help the economy and cut travel, but the main aim here is fairness and well-being.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: ["Who benefits most directly, and how?", "Social = people's quality of life and fairness."],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q10",
        question: "Which of Singapore's Four National Taps depends on rain falling **on Singapore itself**?",
        options: ["Imported water", "Desalinated water", "Local catchment water", "NEWater"],
        answerIndex: 2,
        explanation:
          "Local catchment water is rain collected by drains, canals and reservoirs across Singapore. Imported water also comes from rain, but rain falling in Johor (Malaysia). Desalination uses seawater and NEWater recycles used water, so both are largely independent of rainfall.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: ["'Catchment' means an area that collects rain.", "Imported water depends on rain too — but where?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q11",
        question:
          "Study the table (approximate population of Clark County, Nevada, which includes Las Vegas).\n\n| Year | Population |\n|---|---|\n| 1970 | about 273,000 |\n| 2020 | about 2,265,000 |\n\nBy roughly how many times did the population grow between 1970 and 2020?",
        options: ["About 2 times", "About 4 times", "About 12 times", "About 8 times"],
        answerIndex: 3,
        explanation:
          "2,265,000 ÷ 273,000 ≈ 8.3, so the population grew about 8 times. Every extra resident needs water, which is why rapid growth puts pressure on Lake Mead. '12 times' or '2 times' come from misreading the place values.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: ["'How many times' means divide the later figure by the earlier one.", "2,265,000 ÷ 273,000 — round both numbers first: about 2,300,000 ÷ 270,000."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q12",
        question: "Which eco-city design feature would do **most** to reduce people's need for cars?",
        options: [
          "A wider ring road around the city",
          "Mixed-use neighbourhoods where homes, shops, schools and jobs are close together, linked by frequent public transport",
          "A large free car park in the city centre",
          "Electric car charging points on every street",
        ],
        answerIndex: 1,
        explanation:
          "If daily needs are within walking or cycling distance, and buses or trains are frequent, people simply do not need a car. Charging points make cars cleaner but do not reduce car **use** or congestion; ring roads and free parking encourage more driving.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: ["Is the aim cleaner cars or fewer car journeys?", "What makes a trip short enough to walk?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q13",
        question: "Arjun says: \"Our city has planted thousands of trees, so it is now a sustainable city.\" What is the **biggest flaw** in his argument?",
        options: [
          "Trees do not absorb any carbon dioxide",
          "Trees make cities hotter",
          "Planting trees helps only one part of one pillar; a sustainable city must also deal with water, energy, waste, transport, housing and jobs",
          "Planting trees is too expensive for any city",
        ],
        answerIndex: 2,
        explanation:
          "Tree planting is good (shade, cooling, habitats, some carbon storage), but sustainability needs all three pillars across many systems. A city full of trees could still waste water, burn coal and leave people without affordable homes. Trees *do* absorb CO₂ and cool streets, so those options are wrong.",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        hints: ["Is the claim false, or just incomplete?", "List the systems a city needs to run sustainably."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q14",
        question: "Which is the strongest **social** criticism of road pricing schemes like ERP?",
        options: [
          "The same charge applies whatever a driver earns, so it takes a bigger share of a lower-income driver's money and can be less fair to them",
          "It increases air pollution in the city centre",
          "It raises no money for the government",
          "It makes the MRT more crowded than roads",
        ],
        answerIndex: 0,
        explanation:
          "A charge of a few dollars matters much more to a low-income driver than to a wealthy one, so road pricing can feel unfair — a social (equity) issue. It *reduces* congestion and pollution, and it does raise revenue, so those options are wrong. Busier trains are a possible effect, but not a fairness criticism.",
        difficulty: "challenge",
        guideRef: "singapore-success",
        hints: ["Social = fairness and people's lives.", "Who notices a $3 charge more?"],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q15",
        question:
          "A fictional Las Vegas household uses 600 litres of water a day, and 60% of it is used outdoors. They replace their lawn with desert plants, cutting **outdoor** use by 75%. Indoor use stays the same. What is their new daily use?",
        options: ["150 litres", "240 litres", "450 litres", "330 litres"],
        answerIndex: 3,
        explanation:
          "Outdoor = 60% of 600 = 360 L; indoor = 240 L. Cutting outdoor by 75% leaves 25% of 360 = 90 L. New total = 240 + 90 = 330 L. '150 litres' cuts 75% from the whole 600; '240 litres' removes all outdoor use.",
        difficulty: "challenge",
        guideRef: "las-vegas",
        hints: ["Split the 600 litres into outdoor and indoor first.", "75% cut means 25% of the outdoor water is left.", "Add the unchanged indoor water back on."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q16",
        question:
          "Why does Singapore use a 10-year **Certificate of Entitlement (COE)** bidding system alongside **Electronic Road Pricing (ERP)**?",
        options: [
          "COE collects petrol tax for power stations while ERP pays for desalination plants",
          "COE limits the total number of vehicles owned on the island, whereas ERP manages when and where drivers use busy roads",
          "COE applies only to delivery lorries and buses, whereas ERP applies only to private cars",
          "COE grants every HDB household one free car licence every ten years while ERP pays for parking",
        ],
        answerIndex: 1,
        explanation:
          "The two policies work as complementary price signals: the COE controls **car ownership** by capping how many 10-year certificates are auctioned, while ERP controls **road use** by charging drivers on congested routes at peak times. A common exam mistake is mixing up ERP and COE or assuming COE is free.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "Think about the difference between *owning* a car and *driving* it at rush hour.",
          "One policy caps the total fleet of vehicles; the other discourages peak-hour journeys.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q17",
        question: "When the Southern Nevada Water Authority pays Las Vegas homeowners to adopt **xeriscaping**, what change are they making to their gardens?",
        options: [
          "Replacing thirsty grass lawns with drought-tolerant desert plants, rocks and drip irrigation that need little or no watering",
          "Digging deeper backyard wells to pump groundwater for their swimming pools",
          "Installing rooftop tanks to catch heavy summer monsoon rainfall",
          "Covering garden turf with plastic sheets so sprinklers can run twice a day",
        ],
        answerIndex: 0,
        explanation:
          "**Xeriscaping** means landscaping with desert-adapted plants, rocks and minimal or drip irrigation so outdoor water loss to evaporation falls sharply. Students sometimes confuse xeriscaping with rainwater harvesting — a trap here, because Las Vegas gets only about 100 mm of rain a year.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "The prefix 'xeri-' comes from a Greek word meaning dry.",
          "Which garden design suits a hot desert receiving only about 100 mm of rain a year?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q18",
        question:
          "The Vauban eco-district in Freiburg (Germany) was built in the late 1990s on the site of old army barracks rather than open farmland. What sustainability term describes this type of site, and why do planners favour it?",
        options: [
          "A greenfield site, because virgin countryside is always quickest to pave",
          "A floodplain site, because seasonal river floods naturally irrigate gardens",
          "A brownfield site, because reusing land already built on protects greenfield countryside and habitats",
          "A catchment site, because former barracks automatically filter rainwater into reservoirs",
        ],
        answerIndex: 2,
        explanation:
          "A **brownfield site** is land previously developed (such as old barracks or factories) that is cleared and reused, saving undeveloped **greenfield** farmland and wildlife habitats from urban sprawl. A frequent mistake is swapping 'brownfield' and 'greenfield' — remember green = untouched green countryside.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Contrast untouched 'green' countryside with previously used urban land.",
          "Building on old barracks avoids clearing open fields or forest.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q19",
        question:
          "Cities cover only roughly **2–3%** of Earth's land area, yet geographers consider urban design central to tackling climate change. Which UN estimate best explains why?",
        options: [
          "Cities generate less than 15% of global carbon dioxide because most fuel is burned on farms",
          "Cities use most of the world's energy and produce roughly 70% of global carbon dioxide emissions",
          "Cities already house 95% of all people alive on Earth today",
          "Cities have completely stopped growing since 2023, making targets easy to meet",
        ],
        answerIndex: 1,
        explanation:
          "Although urban areas cover just 2–3% of Earth's land (housing about 57% of people in 2023), UN estimates suggest they consume most of the world's energy and produce roughly **70%** of global CO₂ emissions — so making cities cleaner tackles a huge share of the problem. Assuming 95% of humanity lives in cities overstates the real 2023 figure of 57%.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "Think about the contrast between the tiny land area cities occupy and their huge share of energy and CO₂.",
          "Check the 2023 global urban population share too — it is just over half, not almost everyone.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m2-q20",
        question:
          "In the inter-class eco-city competition (eight criteria scored 0–3, maximum 24), Team Coral earns: Transport 3, Energy 2, Water 2, Waste 3, Housing 2, Green space 1, Community 1, Economy 1. What is Team Coral's percentage score?",
        options: ["15%", "50%", "75%", "62.5%"],
        answerIndex: 3,
        explanation:
          "First add all eight scores: 3 + 2 + 2 + 3 + 2 + 1 + 1 + 1 = 15 out of 24. Then convert to a percentage: 15 ÷ 24 × 100 = 0.625 × 100 = **62.5%**. Giving 15% is the classic trap of forgetting to divide by 24 and multiply by 100, while 75% corresponds to 18 out of 24.",
        difficulty: "challenge",
        guideRef: "eco-city-design",
        hints: [
          "Add all eight scores to find the total out of 24.",
          "Use the rubric formula: percentage = score ÷ 24 × 100.",
          "15 ÷ 24 simplifies to 5 ÷ 8 — what is 5/8 as a percentage?",
        ],
        strategy: "Use figures from the source",
      },
    ],
  },
  // =========================================================================
  {
    id: "sustainable-cities-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q01",
        question: "A town builds new parks and park connectors so that residents can exercise and meet their neighbours. Which pillar is this **mainly** aimed at?",
        options: ["Economic", "Environmental", "None of the pillars", "Social"],
        answerIndex: 3,
        explanation:
          "The stated aim — exercise, health and meeting neighbours — is about people's well-being and community, the **social** pillar. Parks also help the environment, but that is not the main purpose described here.",
        difficulty: "warmup",
        guideRef: "what-is-sustainable",
        hints: ["Read the purpose in the question carefully: who benefits, and how?"],
        strategy: "Use the command word",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q02",
        question: "In which year did Singapore introduce Electronic Road Pricing (ERP)?",
        options: ["1975", "1998", "2010", "2021"],
        answerIndex: 1,
        explanation:
          "ERP began in 1998, replacing the Area Licensing Scheme of 1975, which used paper licences checked by officers. 2021 is the year the Singapore Green Plan 2030 was launched.",
        difficulty: "warmup",
        guideRef: "singapore-success",
        hints: ["It was the electronic replacement for a 1975 paper scheme, introduced in the late 1990s."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q03",
        question: "Roughly what share of Las Vegas's water comes from Lake Mead and the Colorado River?",
        options: ["About 10%", "About 40%", "About 90%", "About 60%"],
        answerIndex: 2,
        explanation:
          "About 90% of the Las Vegas area's water comes from Lake Mead (the Colorado River); most of the rest is local groundwater. That dependence on a single shrinking source is the core of its water problem.",
        difficulty: "warmup",
        guideRef: "las-vegas",
        hints: ["Almost all of it — Las Vegas gets very little rain of its own."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q04",
        question: "Masdar City, a planned eco-city, is being built in which country?",
        options: ["The United Arab Emirates", "Saudi Arabia", "Egypt", "Qatar"],
        answerIndex: 0,
        explanation: "Masdar City is near Abu Dhabi, the capital of the United Arab Emirates. Its hot desert setting makes it a test of low-energy design such as narrow, shaded streets and a wind tower.",
        difficulty: "warmup",
        guideRef: "eco-city-design",
        hints: ["It is near Abu Dhabi."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q05",
        question: "The diagram shows the three pillars of sustainability. What does the shaded area marked **?** represent?",
        diagram: PILLARS_VENN,
        options: [
          "Truly sustainable development, which benefits people, the economy and the environment together",
          "Development that is good for the economy only",
          "Development that harms all three pillars",
          "Development that is good for nature but bad for people",
        ],
        answerIndex: 0,
        explanation:
          "The centre is where all three circles overlap, so a project there meets social, economic **and** environmental goals at once — the definition of sustainable development. Areas inside only one circle meet only one pillar.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: ["How many circles cover the shaded area?", "Each circle is one pillar."],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q06",
        question: "How is NEWater produced?",
        options: [
          "By boiling seawater and collecting the steam",
          "By collecting rain from the roofs of HDB blocks",
          "By treating used water with advanced membranes (microfiltration and reverse osmosis) and ultraviolet disinfection",
          "By piping water from Johor across the Causeway",
        ],
        answerIndex: 2,
        explanation:
          "NEWater is used water that has been treated, then purified by microfiltration, reverse osmosis and ultraviolet light. Most of it goes to industry (such as wafer fabs) and air-conditioning cooling towers, with some added to reservoirs. Turning seawater into fresh water is desalination; water across the Causeway is imported water.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: ["'NEW' water is made from water that has already been used.", "Which option describes recycling rather than a new source?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q07",
        question: "The Southern Nevada Water Authority completed a new deep intake — nicknamed the 'third straw' — in Lake Mead in 2015, and added a pumping station for it in 2020. Why was it built?",
        options: [
          "To fill the lake with water from the Pacific Ocean",
          "So Las Vegas can keep drawing water even if the lake level falls below the older intakes",
          "To generate electricity for the casinos",
          "To send water from Las Vegas to California",
        ],
        answerIndex: 1,
        explanation:
          "As Lake Mead dropped, there was a risk that the upper intakes would end up above the water. The 'third straw' draws from much lower down. It protects supply but does **not** add any water — it just lets the city drink the last of a shrinking lake.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: ["Picture a straw in a glass as the drink level drops.", "Does a deeper straw make more water?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q08",
        question: "Which of these design choices shows a **trade-off** that eco-city designers must weigh up?",
        options: [
          "Solar panels on roofs produce clean electricity",
          "Cycle lanes make cycling safer",
          "Recycling bins reduce waste sent to landfill",
          "Dense high-rise housing saves land for nature but gives each family less private outdoor space",
        ],
        answerIndex: 3,
        explanation:
          "A trade-off means gaining one thing by giving up another. High-rise housing protects land (environmental gain) but can reduce private gardens and may feel crowded (a social cost). The other options describe benefits only, with no stated cost.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: ["A trade-off has a 'but' in it.", "Which option has both a gain and a loss?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q09",
        question:
          "The bar chart shows the ecological footprint per person in four fictional cities. The dashed line shows Earth's biocapacity — roughly how much productive land and sea there is per person (about 1.6 global hectares). Which city is living **within** Earth's means?",
        diagram: FOOTPRINT_BARS,
        options: ["City A", "City B", "City C", "City D"],
        answerIndex: 2,
        explanation:
          "Only City C (1.2 gha) is below the 1.6 gha line, so if everyone lived like its residents, Earth could supply them. City D (2.4) looks low but is still above the line. City A (6.2) would need almost four Earths (6.2 ÷ 1.6 ≈ 3.9).",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: ["'Within Earth's means' = footprint smaller than biocapacity.", "Which bars stay below the dashed line?"],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q10",
        question: "What is the main purpose of Singapore's **park connector network**?",
        options: [
          "To link parks and nature areas with green corridors for walking, jogging and cycling, which also help wildlife move",
          "To provide extra lanes for cars during rush hour",
          "To carry NEWater pipes between reservoirs",
          "To mark the border between HDB towns",
        ],
        answerIndex: 0,
        explanation:
          "Park connectors are green paths that join parks, reservoirs and nature reserves across the island, supporting the 'City in Nature' vision: people can walk or cycle between them, and green corridors help birds and other wildlife move. They are not roads for cars.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: ["The name says it — what is being connected?", "Who uses them: drivers, or walkers and cyclists?"],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q11",
        question: "Which piece of evidence most strongly suggests that Las Vegas's water supply is **not** sustainable?",
        options: [
          "The city has many hotels with swimming pools",
          "It relies on Lake Mead for about 90% of its water, and the lake fell to a record low in 2022",
          "The city gets about 40 million visitors in a typical year",
          "Some golf courses use recycled water",
        ],
        answerIndex: 1,
        explanation:
          "Depending on one source for about 90% of supply, while that source drops to a record low, is direct evidence that demand is outrunning supply. Pools and visitors explain *why* demand is high, but they are not evidence that supply is running out; golf courses using recycled water is a sign of improvement.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: ["Evidence of being unsustainable = resources running out.", "Which option shows the supply itself shrinking?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q12",
        question: "Why did Curitiba choose bus rapid transit (BRT) instead of an underground metro?",
        options: [
          "Because the city's rock is too hard to dig tunnels",
          "Because buses produce no emissions at all",
          "Because nobody in Curitiba wanted to use trains",
          "Because buses in dedicated lanes can move many people quickly for far less money than building tunnels",
        ],
        answerIndex: 3,
        explanation:
          "BRT gives metro-like speed (own lanes, pay-before-you-board tube stations, long articulated buses) for a fraction of the cost of tunnelling — ideal for a city with limited money. Diesel buses still produce emissions, just far fewer per passenger than cars.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: ["Think about cost for a city in a middle-income country.", "Do buses really produce *no* emissions?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q13",
        question:
          "A fictional city carried out a regeneration project. Study the data.\n\n| Measure | Before | After 5 years |\n|---|---|---|\n| Jobs in the area | 12,000 | 18,000 |\n| Average rent (% of a local income) | 30% | 45% |\n| CO₂ per person (tonnes/year) | 8.0 | 6.5 |\n\nWhich conclusion is **best supported** by the data?",
        options: [
          "The project helped the economic and environmental pillars, but housing became less affordable, so the social pillar may have suffered",
          "The project improved all three pillars equally",
          "The project made the city less sustainable in every way",
          "The project helped only the environment",
        ],
        answerIndex: 0,
        explanation:
          "Jobs rose by 6,000 (economic gain) and CO₂ per person fell from 8.0 to 6.5 tonnes (environmental gain), but rent rose from 30% to 45% of income, pricing out local people (a social loss). Saying all three improved ignores the rent data.",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        hints: ["Take each row in turn — is the change good or bad?", "Match each row to a pillar.", "Is higher rent good for local residents?"],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q14",
        question:
          "PUB says NEWater can meet up to about 40% of Singapore's current water demand, and desalination up to about 25%. If both ran at those maximums, what share of demand would still need to come from local catchment and imported water?",
        options: ["65%", "15%", "35%", "25%"],
        answerIndex: 2,
        explanation:
          "40% + 25% = 65% from NEWater and desalination, so 100% − 65% = 35% remains for local catchment and imported water. '65%' is the share the two 'weather-proof' taps could cover, not what is left.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: ["Add the two maximum shares together.", "Shares of demand add up to 100%."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q15",
        question: "Which is the **best-judged** conclusion about whether Las Vegas is a sustainable city?",
        options: [
          "It is completely sustainable because it recycles indoor water",
          "It is becoming more efficient — water use per person has fallen and indoor water is recycled — but relying on a shrinking Lake Mead in a desert means it is not yet sustainable",
          "It is completely unsustainable and nothing it does helps",
          "It cannot be judged because it is in a desert",
        ],
        answerIndex: 1,
        explanation:
          "A good judgement weighs both sides: real progress (turf removal, recycling, lower use per person) against the basic problem of a growing desert city relying on a river in long-term drought. The extreme options ignore one side of the evidence.",
        difficulty: "challenge",
        guideRef: "las-vegas",
        hints: ["Strong judgements weigh both sides.", "Which option mentions progress AND a remaining problem?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q16",
        question:
          "Despite Singapore's strong reputation for water and transport planning, which weakness makes it harder for the city-state to be **fully** sustainable?",
        options: [
          "It has almost no public housing, leaving most residents in sprawling low-density suburbs",
          "It relies on one desert river for 90% of its drinking water",
          "It has banned rooftop solar panels across all HDB towns",
          "It gets around 95% of its electricity from imported natural gas and imports most of its food",
        ],
        answerIndex: 3,
        explanation:
          "Singapore's main sustainability weaknesses include generating around **95%** of its electricity from imported natural gas (a fossil fuel), running energy-hungry desalination plants, and importing most of its food. A common trap is confusing Singapore's water situation with Las Vegas's 90% reliance on one desert river.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "Think about what a tiny, densely populated island lacks besides water storage space: energy fuel and farmland.",
          "Look for the real fossil-fuel and food-import weaknesses highlighted in the guide.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q17",
        question:
          "SNWA reports that the Las Vegas area now uses noticeably **less** Colorado River water than in the early 2000s, even though hundreds of thousands more people live there. Which change best explains how both can be true at once?",
        options: [
          "Cutting thirsty outdoor lawns saved water lost to evaporation, while indoor water is cleaned and returned to Lake Mead for reuse",
          "Annual rainfall in the Mojave Desert doubled after 2005, filling backyard tanks",
          "Las Vegas closed its hotels and stopped welcoming tourists after 2010",
          "Homes switched away from Lake Mead to seawater piped from the Pacific Ocean",
        ],
        answerIndex: 0,
        explanation:
          "Moving water use from **outdoors** (where hot dry air evaporates water permanently) to **indoors** (where wastewater is treated and returned to Lake Mead for return-flow credits) lets a growing population withdraw less net river water. Students often wrongly assume Las Vegas gets desalinated ocean water or far more rain.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Compare what happens to indoor water versus outdoor lawn water in the Mojave Desert.",
          "How can total people rise while *lost* water falls?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q18",
        question:
          "Copenhagen built the CopenHill waste-to-energy plant (with a ski slope on its roof) and aimed to be carbon-neutral by 2025, yet later admitted it would miss that target. What lesson does this best show geographers?",
        options: [
          "Waste-to-energy plants never work in northern European cities",
          "Separated cycle lanes fail to lower urban transport emissions",
          "Even world-leading eco-cities with strong cycling and district heating find cutting the final share of emissions very difficult",
          "Only cities built from scratch in hot deserts can cut carbon emissions",
        ],
        answerIndex: 2,
        explanation:
          "Copenhagen's admission shows that reaching true carbon neutrality is hard even for a city where roughly half of work and study trips are by bike and most homes use district heating — sustainability is an ongoing challenge. Conflating a missed deadline with complete failure is a classic all-or-nothing trap.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Does missing a very ambitious 2025 target mean Copenhagen's cycling and heating policies failed?",
          "Look for the balanced takeaway about how hard reaching zero carbon is in real cities.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q19",
        question:
          "A city builds a wide new motorway into its centre. For two years jams disappear and businesses boom, but then congestion returns worse than before and childhood asthma rises. Why does this motorway fail the sustainability test?",
        options: [
          "Because a sustainable project is never allowed to help local businesses",
          "Because faster roads only improve the environmental pillar",
          "Because any project that takes two years to show effects is unsustainable",
          "Because faster roads tempted more people to drive, wiping out short-term economic gains while harming health (social) and air quality (environmental) over time",
        ],
        answerIndex: 3,
        explanation:
          "Extra road space attracts more drivers, so traffic grows to fill the motorway, bringing worse congestion, higher emissions (environmental) and asthma (social) — failing both the three-pillars test and future generations. A common misconception is that economic gains automatically violate sustainability; they belong to the economic pillar, but cannot come at the long-term expense of the other two.",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        hints: [
          "Ask what happens when driving temporarily gets faster: do fewer people drive, or more?",
          "Check all three pillars (SEE) and whether the benefit lasts for future generations.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m3-q20",
        question:
          "Singapore houses about **6.0 million** people on roughly **735 km²** (a density of about **8,000 people per km²**). A fictional island houses **2.4 million** people on **600 km²**. How does Singapore's population density compare with the fictional island's?",
        options: [
          "Singapore is about half as dense",
          "Singapore is about twice as dense",
          "Both islands have roughly the same density",
          "Singapore is about four times as dense",
        ],
        answerIndex: 1,
        explanation:
          "Density = population ÷ area. For the fictional island, 2,400,000 ÷ 600 = **4,000 people per km²**. Comparing 8,000 with 4,000 shows Singapore is about **twice as dense** (8,000 ÷ 4,000 = 2). Choosing 'half as dense' flips the ratio, while 'four times' mistakes 2.4 million ÷ 600 for 2,000.",
        difficulty: "challenge",
        guideRef: "singapore-success",
        hints: [
          "Calculate the fictional island's density using population ÷ area.",
          "2,400,000 ÷ 600: divide both numbers by 100 first to get 24,000 ÷ 6.",
          "Now compare your result with Singapore's ~8,000 people per km².",
        ],
        strategy: "Use figures from the source",
      },
    ],
  },
  // =========================================================================
  {
    id: "sustainable-cities-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q01",
        question: "Roughly what share of the world's population lived in urban areas in **2023**?",
        options: ["About 25%", "About 57%", "About 85%", "About 40%"],
        answerIndex: 1,
        explanation:
          "About **57%** of humans lived in urban areas in 2023 — more than half, and still rising — which is why making cities sustainable matters so much globally. Students sometimes guess 85% (confusing rich urbanised nations with the world average) or 40% (forgetting the world passed 50% years ago).",
        difficulty: "warmup",
        guideRef: "what-is-sustainable",
        hints: ["More than half of all humans now live in cities, though not yet three-quarters."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q02",
        question: "Roughly what fraction of Singapore's land area acts as **water catchment**, collecting rain into its 17 reservoirs?",
        options: [
          "About one-tenth",
          "About one-quarter",
          "Almost none, because paved roads prevent rainwater collection",
          "About two-thirds",
        ],
        answerIndex: 3,
        explanation:
          "Drains and canals collect rain across roughly **two-thirds** of Singapore's land area and channel it into 17 reservoirs. A common misconception is that urban roads prevent catchment — in Singapore, urban drains are designed specifically to capture runoff from streets and rooftops.",
        difficulty: "warmup",
        guideRef: "singapore-success",
        hints: ["Because Singapore is small, PUB turned most of the island into a giant rain-collector."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q03",
        question: "Hot deserts receive under 250 mm of rain a year. Roughly how much rainfall does **Las Vegas** receive in a typical year?",
        options: ["About 100 mm", "About 600 mm", "About 1,200 mm", "About 2,000 mm"],
        answerIndex: 0,
        explanation:
          "Las Vegas lies in the Mojave Desert and receives only about **100 mm** of rain a year — far below the 250 mm desert threshold. By contrast, London receives about 600 mm and Singapore gets over 2,000 mm a year; mixing up Singapore's rainfall with Las Vegas's is a frequent slip.",
        difficulty: "warmup",
        guideRef: "las-vegas",
        hints: ["The question tells you hot deserts get under 250 mm — only one option is below 250 mm!"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q04",
        question:
          "Many homes in **Vauban** (Freiburg, Germany) are built to low-energy 'Passivhaus' standards with rooftop solar panels. What is notable about some of these solar homes?",
        options: [
          "They are heated entirely by imported natural gas boilers",
          "They rely on deep desert wells for summer air-conditioning",
          "They are so well insulated and efficient that they produce more energy than they use",
          "They are rebuilt every ten years using recycled concrete",
        ],
        answerIndex: 2,
        explanation:
          "Because 'Passivhaus' design cuts energy demand through super-insulation, some solar homes in Vauban actually generate **more** electricity than the household consumes. A tempting trap is thinking solar panels alone explain this, or assuming European eco-homes still rely mainly on gas boilers.",
        difficulty: "warmup",
        guideRef: "eco-city-design",
        hints: ["Combine very low energy use ('Passivhaus') with rooftop solar panels — what happens to the balance of energy?"],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q05",
        question: "When geographers compare a city's ecological footprint with Earth's **biocapacity**, what does biocapacity mean?",
        options: [
          "The amount of resources Earth (or an area) can renew each year and the waste it can absorb",
          "The total budget a city government can spend on green parks each year",
          "The maximum number of storeys allowed in a sustainable housing block",
          "The total area of concrete and asphalt inside a city's borders",
        ],
        answerIndex: 0,
        explanation:
          "**Biocapacity** is nature's annual 'income' — roughly 1.5–1.6 global hectares per person globally — measuring how much food, timber, fish and CO₂ absorption Earth can renew each year. Confusing biocapacity with urban building limits or city budgets misses that it is a biological supply measure.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "Break the word into two parts: 'bio-' (living nature) and 'capacity' (how much it can supply).",
          "It is the supply side we compare against human demand (ecological footprint).",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q06",
        question:
          "PUB states that NEWater can meet up to about **40%** of Singapore's current water demand. What share of water demand does PUB plan for NEWater to meet by **2060**?",
        options: ["Up to 15%", "Up to 25%", "Up to 100%", "Up to 55%"],
        answerIndex: 3,
        explanation:
          "PUB plans for NEWater to meet **up to 55%** of water demand by 2060 — just before the 1962 Johor Water Agreement expires in 2061. Picking 25% mixes up NEWater with desalination's current capacity, while 100% forgets Singapore maintains diversified taps rather than relying on a single source.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "The target rises above today's 40%, preparing for when the Johor agreement ends in 2061.",
          "It is just over half of total demand, not 100%.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q07",
        question: "Why do **warmer winters in the Rocky Mountains** hundreds of kilometres away threaten Las Vegas's water supply?",
        options: [
          "Warmer winters freeze the pipes linking Lake Mead to Las Vegas",
          "Less winter snow and higher evaporation mean less meltwater flows down the Colorado River into Lake Mead",
          "Warmer winters stop Las Vegas from recycling indoor shower water",
          "Las Vegas pumps its groundwater directly from glaciers in the Rocky Mountains",
        ],
        answerIndex: 1,
        explanation:
          "The Colorado River is fed mainly by snowmelt from the Rocky Mountains. Warmer winters bring less snowpack and faster evaporation, shrinking the river's inflow to Lake Mead regardless of how efficiently Las Vegas uses water. A common trap is assuming Las Vegas's water depends only on local Mojave weather.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Where does the water in the Colorado River originally come from?",
          "Connect warmer winter air to mountain snowfall and spring river flow.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q08",
        question: "Alongside its bus rapid transit and Green Exchange, how does **Curitiba** (Brazil) use its public parks to improve sustainability?",
        options: [
          "By paving park land into free city-centre car parks for commuters",
          "By turning parks into private golf courses watered from the river",
          "By building parks on river floodplains so they safely absorb floodwater during heavy rain",
          "By clearing floodplain parks to build low-density suburban villas",
        ],
        answerIndex: 2,
        explanation:
          "Instead of building concrete flood walls or allowing houses on risky low ground, Curitiba created parks on its river **floodplains** to soak up floodwater naturally while giving residents green space. Paving floodplains or building suburbs there increases runoff and flood damage.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Think about what happens to a river during heavy Brazilian downpours.",
          "How can green open space solve a water hazard cheaply?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q09",
        question: "A city builds a large solar farm on a rubbish tip that has been closed for years. Which reason best explains why this supports the **economic** pillar of sustainability?",
        options: [
          "It creates safe nesting ground for local birds and butterflies",
          "It cuts greenhouse gas emissions from coal power stations",
          "Cleaner air lowers asthma rates among nearby school pupils",
          "Sunlight is free so running costs stay low, and disused land earns money again",
        ],
        answerIndex: 3,
        explanation:
          "Low running costs (free sunlight once panels are built) and earning income from previously worthless land belong to the **economic** pillar. Cutting CO₂ and protecting birds are environmental benefits, and improved health is social — students often mix up the three pillars when a single project helps all three.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "All four options sound positive — match each one to Social, Economic or Environmental (SEE).",
          "Economic asks: can people earn a living, and does the project pay its way cheaply?",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q10",
        question: "How has Singapore's congestion-charging system developed since **1975**?",
        options: [
          "From the paper-based Area Licensing Scheme (1975), to gantry-based Electronic Road Pricing (1998), towards satellite-based ERP 2.0",
          "From free city-centre motorways (1975), to banning private cars outright (1998), to bringing back paper permits",
          "From underground trams (1975), to driverless pods (1998), to car-free suburbs everywhere",
          "From a flat yearly road tax introduced in 1975 that has never changed since",
        ],
        answerIndex: 0,
        explanation:
          "Singapore pioneered congestion pricing with the paper **Area Licensing Scheme (1975)**, upgraded to automatic gantries with **ERP (1998)**, and is introducing satellite-based **ERP 2.0**. Saying Singapore banned all cars or kept a flat annual tax ignores how flexible peak-time pricing actually works.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "Recall the 1975 paper scheme that ERP replaced in 1998.",
          "What newer technology is used in ERP 2.0?",
        ],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q11",
        question:
          "In July 2022, photographs of Lake Mead showed a striking white band — nicknamed the **'bathtub ring'** — high up the canyon walls. What created this white ring?",
        options: [
          "Unseasonal summer snow resting on the shaded canyon rim",
          "White reflective paint applied by engineers to cool the reservoir",
          "Pale mineral deposits left exposed on the rock walls as the water level dropped to about a quarter full",
          "Salt left behind after coastal desalination plants pumped seawater into the lake",
        ],
        answerIndex: 2,
        explanation:
          "As Lake Mead fell to a record low in July 2022 (only about a quarter full), dissolved minerals that had coated the submerged canyon rock were left exposed as a pale **'bathtub ring'**, visually proving how drastically the reservoir had shrunk. Lake Mead is freshwater inland — not connected to ocean desalination.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Picture what is left on the side of a real bathtub when soapy or mineral-rich water drains away.",
          "In July 2022, Lake Mead was only about a quarter full.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q12",
        question:
          "Curitiba's **'Green Exchange'** lets residents swap bags of sorted recyclable rubbish for fresh fruit and vegetables. Which two pillars of sustainability does this scheme most directly link?",
        options: [
          "Economic only, because supermarkets sell more packaged goods",
          "Environmental (reducing litter and boosting recycling) and social (improving healthy food access for lower-income families)",
          "Environmental and political, because only city officials may participate",
          "Social only, because food scraps are buried in riverbanks",
        ],
        answerIndex: 1,
        explanation:
          "The Green Exchange cleans up neighbourhoods and diverts waste from landfill (**environmental**) while providing nutritious fresh produce to families who need it (**social**). Choosing 'political' falls into the trap of naming a non-pillar, while choosing a single pillar misses the joined-up benefit.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Look at BOTH sides of the swap: what is being collected, and what are families receiving in return?",
          "Match cleaning up recyclable rubbish and gaining fresh food to the three pillars (SEE).",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q13",
        question: "Why do geographers describe global **ecological footprints** as an issue of **fairness** as well as the environment?",
        options: [
          "People in wealthy, high-consuming countries have far larger footprints per person than people in low-income countries, taking an unequal share of Earth's biocapacity",
          "Low-income countries consume far more global hectares per person than rich countries",
          "Every resident on Earth uses exactly 1.7 global hectares regardless of income",
          "Biocapacity is calculated only for European capital cities",
        ],
        answerIndex: 0,
        explanation:
          "High-income lifestyles (more flights, meat, electronics, heating/cooling and cars) create footprints several times Earth's 1.6 gha biocapacity, while many people in low-income countries live within it yet still face climate damage. Confusing humanity's 1.7-Earth average with an equal share for every person hides this huge inequality.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "Compare the consumption of a wealthy city dweller with someone in a low-income country.",
          "Does the 1.7 Earths global average mean everyone uses the exact same amount?",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q14",
        question: "Launched in 2021, the **Singapore Green Plan 2030** has five pillars. Which option names **only** genuine pillars of the plan?",
        options: [
          "Urban Sprawl, Car Expansion, Imported Fuel, Concrete Corridors and Deep Aquifers",
          "Free Parking, Coal Reset, Desert Living, Private Pools and Air Conditioning",
          "Zero Population, Closed Reservoirs, Golf Courses, Motorway Growth and Plastic Imports",
          "City in Nature, Energy Reset, Sustainable Living, Green Economy and Resilient Future",
        ],
        answerIndex: 3,
        explanation:
          "The five official pillars of the Singapore Green Plan 2030 are **City in Nature, Energy Reset, Sustainable Living, Green Economy and Resilient Future** — covering greenery, cleaner power, waste reduction, green jobs and climate resilience. The other lists mix in unsustainable ideas or features from Las Vegas.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "One pillar shares its name with Singapore's vision of parks and skyrise greenery.",
          "Eliminate any list that mentions coal, urban sprawl or desert pools.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q15",
        question: "Alongside cheap land and jobs in tourism and casinos, which economic pull factor helped draw so many new residents to **Clark County (Las Vegas)**?",
        options: [
          "A free underground metro linking every desert suburb",
          "No state income tax in Nevada",
          "Government payments to plant large green lawns",
          "Abundant free hydroelectricity from local rainfall",
        ],
        answerIndex: 1,
        explanation:
          "Cheap land, tourism and casino employment, and **no state income tax** pulled hundreds of thousands of residents into Clark County. The trap of 'payments to plant lawns' reverses reality — SNWA actually pays residents to *rip out* lawns, and Las Vegas has car-dependent sprawl rather than a free metro.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Think about what makes moving to Nevada financially attractive to workers and retirees.",
          "Check carefully — does SNWA pay people to *plant* lawns or *remove* them?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q16",
        question: "Why does a **compact city** with joined-up features beat a city that relies on a single impressive green gadget?",
        options: [
          "Compact cities ban all renewable energy so they cost less to maintain",
          "Compact cities force every resident to grow their own vegetables on motorways",
          "Keeping homes, shops and schools close together shortens trips, cuts car numbers and frees road and parking space for parks and wetlands",
          "Compact cities spread detached houses thinly over farmland so traffic never meets",
        ],
        answerIndex: 2,
        explanation:
          "In a compact city, benefits **multiply**: short journeys make walking, cycling and transit natural choices, cutting car use and freeing parking and road space for cooling parks and flood-soaking wetlands. Spreading detached homes across farmland describes urban sprawl — the exact opposite of a compact city.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Trace the chain reaction: short distances → less driving → less land needed for roads and car parks → what can go there instead?",
          "Make sure you do not confuse 'compact city' with 'urban sprawl'.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q17",
        question:
          "Using a global biocapacity of **1.6 gha per person**, City P has an ecological footprint of **4.0 gha per person** and City Q has **0.8 gha per person**. How many times larger is City P's 'number of Earths needed' than City Q's?",
        options: ["5 times larger", "2.5 times larger", "3.2 times larger", "2 times larger"],
        answerIndex: 0,
        explanation:
          "City P needs 4.0 ÷ 1.6 = 2.5 Earths; City Q needs 0.8 ÷ 1.6 = 0.5 Earths. Comparing the two: 2.5 ÷ 0.5 = **5 times larger** (equivalently 4.0 ÷ 0.8 = 5). Choosing 2.5 gives only City P's number of Earths, while 3.2 subtracts 4.0 − 0.8 instead of dividing.",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        hints: [
          "Work out the number of Earths needed for City P (4.0 ÷ 1.6) and for City Q (0.8 ÷ 1.6).",
          "'How many times larger' means divide City P's value by City Q's value.",
          "Check: 2.5 ÷ 0.5 — how many halves fit into 2.5?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q18",
        question: "Four Year 8 students write a sentence about **NEWater** in an assessment. Which student uses PUB's information **most accurately**?",
        options: [
          "\"NEWater supplies exactly 40% of the drinking water flowing out of Singapore's kitchen taps every day.\"",
          "\"NEWater removes salt from seawater using reverse osmosis to supply 25% of homes.\"",
          "\"PUB states NEWater can meet up to about 40% of current water demand, with much of it used by industry and for cooling.\"",
          "\"NEWater relies on rain falling over Johor, Malaysia, under the 1962 Water Agreement.\"",
        ],
        answerIndex: 2,
        explanation:
          "PUB states NEWater **can meet up to about 40%** of current demand (a capacity, not a fixed tap share) and most is used by industry (such as wafer fabs) and air-conditioning cooling, with some added to reservoirs. Claiming it is 'exactly 40% of kitchen tap water' is a named exam mistake; seawater treatment is desalination, and Johor supply is imported water.",
        difficulty: "challenge",
        guideRef: "singapore-success",
        hints: [
          "Watch out for exact wording: is 40% a capacity ('up to about') or an exact tap percentage?",
          "Check where most NEWater actually goes — homes or industry and cooling?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q19",
        question:
          "According to the US Census table in the guide, Clark County's approximate population grew from **270,000 in 1970** to **1,380,000 in 2000**. Calculate the approximate **percentage increase** from 1970 to 2000 (to the nearest whole number).",
        options: ["About 80%", "About 511%", "About 111%", "About 411%"],
        answerIndex: 3,
        explanation:
          "Increase = 1,380,000 − 270,000 = 1,110,000. Divide by the **original** 1970 population: 1,110,000 ÷ 270,000 × 100 = 411.11… ≈ **411%**. Getting 80% is the classic exam trap of dividing by the new value (1,110,000 ÷ 1,380,000), while 511% forgets to subtract the starting 270,000.",
        difficulty: "challenge",
        guideRef: "las-vegas",
        hints: [
          "Use % increase = (new − old) ÷ old × 100.",
          "First subtract: 1,380,000 − 270,000 = 1,110,000.",
          "Always divide by the ORIGINAL value (270,000), never the new value (1,380,000).",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m4-q20",
        question:
          "Most of the world's urban residents in **2050** will live in cities that already exist today. Comparing **Curitiba and Copenhagen** with **Masdar City**, which planning lesson is best supported?",
        options: [
          "Planners should abandon older cities and spend all funds building brand-new zero-carbon cities in deserts",
          "Upgrading transport, heating and waste inside existing cities generally helps far more people more affordably than building brand-new showcase cities from scratch",
          "Existing cities cannot lower their ecological footprints because their streets are already built",
          "Masdar City proves building from scratch is always quicker and cheaper than adding dedicated bus lanes",
        ],
        answerIndex: 1,
        explanation:
          "Curitiba's BRT and Copenhagen's cycling and district heating transformed everyday travel and energy for huge existing populations at manageable cost, whereas Masdar was hugely expensive, delayed and scaled back after 2008. Because most future city-dwellers will live in existing cities, retrofitting them delivers far greater impact.",
        difficulty: "challenge",
        guideRef: "eco-city-design",
        hints: [
          "Compare how many residents were helped by Curitiba and Copenhagen versus Masdar City.",
          "If most 2050 cities already exist, where will money make the biggest real difference?",
        ],
        strategy: "Compare and contrast",
      },
    ],
  },
  // =========================================================================
  {
    id: "sustainable-cities-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q01",
        question: "In what unit is a person's **ecological footprint** measured?",
        options: [
          "Kilometres travelled per day",
          "Litres of rainwater per month",
          "Global hectares (gha) per person",
          "Tonnes of concrete per flat",
        ],
        answerIndex: 2,
        explanation:
          "Because an ecological footprint measures the **area** of productive land and sea needed to supply resources and absorb waste, it uses **global hectares (gha) per person**. Choosing kilometres or litres confuses one single activity (travel or water) with an overall land-and-sea area measure.",
        difficulty: "warmup",
        guideRef: "what-is-sustainable",
        hints: ["An ecological footprint is an *area* of productive land and sea — which unit measures land area?"],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q02",
        question: "First produced in **2003**, where does most of Singapore's **NEWater** actually go?",
        options: [
          "To industry (such as wafer fabrication plants) and air-conditioning cooling, with some added to reservoirs",
          "Directly to water public parks and lawns across Johor, Malaysia",
          "Exported overseas by tanker ships to desert cities",
          "Pumped straight from sewage plants into kitchen taps without entering reservoirs",
        ],
        answerIndex: 0,
        explanation:
          "Although NEWater is ultra-clean, most of it is supplied to high-tech industry (like semiconductor wafer fabs) and commercial cooling towers, with a smaller share blended into reservoirs before regular water treatment. A common misconception is thinking people drink 40% straight NEWater out of kitchen taps.",
        difficulty: "warmup",
        guideRef: "singapore-success",
        hints: ["Remember PUB's warning: most NEWater serves commercial and industrial users rather than kitchen taps."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q03",
        question: "About 90% of Las Vegas's water comes from Lake Mead on the Colorado River. Where does **most of the remaining 10%** come from?",
        options: [
          "Seawater desalination piped inland from the Pacific Ocean",
          "Rainwater collected from casino rooftops during summer storms",
          "Glacial meltwater shipped south from Alaska",
          "Local groundwater pumped from beneath the valley",
        ],
        answerIndex: 3,
        explanation:
          "About 90% of Las Vegas's supply comes from Lake Mead and most of the rest (roughly 10%) is **local groundwater**. Because Las Vegas lies far inland in a desert getting only ~100 mm of rain a year, rooftop rainwater and ocean desalination are not its secondary source.",
        difficulty: "warmup",
        guideRef: "las-vegas",
        hints: ["Check the Las Vegas water-loop diagram in the guide: what secondary water source sits below ground?"],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q04",
        question: "Alongside its famous cycling network, how are most homes in **Copenhagen (Denmark)** warmed during cold winters?",
        options: [
          "Individual coal fireplaces inside each apartment",
          "A city-wide district heating system supplying hot water to homes",
          "Portable diesel generators placed on balconies",
          "Natural desert wind towers channelling warm breezes indoors",
        ],
        answerIndex: 1,
        explanation:
          "Most Copenhagen homes are warmed efficiently by **district heating** (sharing heat from combined power and waste-to-energy plants like CopenHill). Wind towers belong to Masdar City's desert cooling design, not northern European winter heating.",
        difficulty: "warmup",
        guideRef: "eco-city-design",
        hints: ["Think of a shared, city-wide network that pipes heat to many homes instead of separate boilers."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q05",
        question:
          "A coastal city establishes a spotless private nature reserve that protects rare birds, but sets an entry fee so expensive that ordinary local families can never visit. Which pillar of sustainability does this project **fail**?",
        options: [
          "Environmental, because birds cannot fly across boundary fences",
          "Economic, because charging high entry fees always loses money",
          "None — protecting wildlife alone makes a project completely sustainable",
          "Social, because local residents are unfairly excluded from enjoying nature",
        ],
        answerIndex: 3,
        explanation:
          "A nature reserve that nobody can afford to visit fails the **social** test (fairness and community access to green space). Assuming wildlife protection alone makes a project sustainable is the classic 'green-only' misconception that ignores the social pillar.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "Ask who is losing out in this scenario: nature, the owner's bank balance, or local people?",
          "Fair access for ordinary residents belongs to which pillar?",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q06",
        question: "Why is **centralised cooling** in parts of Singapore's **Tengah** 'Forest Town' more sustainable than every flat running its own separate air-conditioner?",
        options: [
          "It cools blocks using sea ice shipped in from polar oceans",
          "It prevents humid air from entering the western side of Singapore",
          "Chilling water in one shared plant uses less electricity overall than thousands of individual units running separately",
          "It removes the need for roofs or insulation on HDB blocks",
        ],
        answerIndex: 2,
        explanation:
          "Centralised cooling chills water efficiently at a shared plant and pipes it to flats, reducing overall electricity consumption (and emissions from natural-gas power stations) compared with every flat running an individual compressor. It does not change Singapore's outdoor climate or use shipped ice.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "Compare one efficient shared cooling plant against hundreds of separate air-conditioning units.",
          "Think about energy efficiency — how does sharing equipment affect total electricity used?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q07",
        question: "What milestone event occurred on the **Colorado River in 2021**, increasing pressure on desert cities like Las Vegas?",
        options: [
          "The first-ever official water shortage was declared on the river, cutting the water some states could take",
          "Hoover Dam was closed permanently to restore fish migration",
          "Lake Mead rose above full capacity for the first time since 1936",
          "Mexico stopped using water from the Colorado River altogether",
        ],
        answerIndex: 0,
        explanation:
          "After more than two decades of historic drought, the **first-ever official shortage** on the Colorado River was declared in **2021**, triggering mandatory cuts for some states (and Nevada also passed its 2021 non-functional turf law). Students sometimes mix up the 2021 shortage declaration with the July 2022 record-low water level.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "This happened one year before Lake Mead hit its July 2022 record low.",
          "When a shared river drops below legal trigger levels, what official action is declared?",
        ],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q08",
        question:
          "Although **Masdar City** in Abu Dhabi was scaled back, which passive cooling features did it test to reduce air-conditioning demand in the hot desert?",
        options: [
          "Wide eight-lane ring roads bordered by watered grass lawns",
          "Narrow shaded streets and a wind tower that directs cooler air down to street level",
          "Glass-walled skyscrapers heated by underground natural gas",
          "Open freshwater canals fed by mountain snowmelt",
        ],
        answerIndex: 1,
        explanation:
          "Masdar City drew on traditional desert architecture — **narrow shaded streets** that block fierce sun and a **wind tower** that funnels breezes downward — reducing cooling loads alongside solar power. Wide sunny roads and glass towers trap heat rather than cooling it.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Think of low-energy architectural tricks that keep pedestrians cool in fierce desert sun.",
          "One feature blocks direct sunlight; the other captures moving air above the rooftops.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q09",
        question:
          "Why does the study guide compare humanity's ecological overshoot (roughly 1.7 Earths a year) to **'spending more than you earn and dipping into your savings'**?",
        options: [
          "Taking fish and timber and releasing CO₂ faster than nature can renew or absorb them shrinks Earth's natural stock each year, leaving future generations with the debt",
          "City councils have to take out bank loans every year to plant street trees",
          "Countries store too much freshwater in reservoirs instead of letting rivers flow",
          "High-income cities automatically shrink their footprints once savings run out",
        ],
        answerIndex: 0,
        explanation:
          "Nature renews resources at a fixed annual rate ('income'). Using resources faster than fish breed, trees regrow or forests and oceans absorb CO₂ drains the 'savings' (natural stock), passing an ecological debt to future generations. The comparison is about natural regeneration rates, not bank loans.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "In this analogy, what represents 'income' and what represents 'savings' in nature?",
          "Connect overfishing, deforestation and excess CO₂ to what future generations inherit.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q10",
        question:
          "Many people assume **high population density** is automatically bad for sustainability. Why do Singapore's planned **HDB new towns** challenge that assumption?",
        options: [
          "High-rise flats require no electricity or drinking water once built",
          "Every HDB household is given a private lawn and two free parking spaces",
          "HDB towns are sited far from shops so residents take fewer journeys",
          "Grouping flats closely around schools, clinics, hawker centres and MRT stations shortens trips, supports public transport and saves land for green space",
        ],
        answerIndex: 3,
        explanation:
          "Well-planned high density makes frequent MRT and bus routes viable, puts daily services within walking distance, and avoids sprawling over forests and catchments — a key misconception correction in the guide. Claiming high-rise flats need no energy or water is unrealistic.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "Compare a compact HDB town next to an MRT station with a sprawling suburb of detached houses.",
          "How does living close to schools, clinics and trains affect travel distance and land use?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q11",
        question: "Beyond its shrinking water supply, which two urban-planning challenges make **Las Vegas** harder to sustain?",
        options: [
          "High-rise housing blocking tropical rain and constant winter flooding",
          "Low-density car-dependent sprawl causing long journeys, and concrete surfaces intensifying desert heat through the urban heat island",
          "A collapsing tourist economy and rapid population decline since 2000",
          "Too many separated cycle superhighways crowding out local buses",
        ],
        answerIndex: 1,
        explanation:
          "Las Vegas grew mostly as low-density **urban sprawl** where nearly everyone drives (raising fuel use and emissions), while heat-absorbing roads and roofs worsen desert temperatures via the **urban heat island**, boosting air-conditioning demand. Population grew rapidly rather than shrinking.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Think about how Las Vegas's suburbs are laid out and how people travel between them.",
          "What happens to extreme desert heat when you replace open land with dark roads and concrete?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q12",
        question: "The eco-city guide notes that **'renewable energy works best when buildings are well insulated.'** Why?",
        options: [
          "Wall insulation directly converts sunlight into mains electricity",
          "Solar panels will not generate power unless fitted above foam insulation",
          "Well-insulated buildings lose less heat or coolness, so they need far less energy in the first place and renewables can meet demand more easily",
          "Good insulation eliminates the need for water recycling or public transport",
        ],
        answerIndex: 2,
        explanation:
          "Cutting energy demand first through good insulation means buildings stay warm in winter or cool in summer using much less power, so rooftop solar or wind turbines can cover a far bigger share (as in Vauban's Passivhaus homes). Insulation saves energy — it does not generate electricity itself.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Think about energy demand versus energy supply: what does insulation reduce?",
          "Why is it easier for rooftop solar to power an energy-efficient home than a leaky one?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q13",
        question:
          "A neighbourhood runs a free community food-growing park and clean-air walking club that improves health and supports local wildlife, but the town council cannot afford upkeep and local shops are closing for lack of jobs. On the three-pillars Venn diagram, which overlap describes this situation?",
        options: [
          "Viable — economic and environmental pillars only",
          "Equitable — social and economic pillars only",
          "Sustainable — all three pillars working together",
          "Bearable — social and environmental pillars only",
        ],
        answerIndex: 3,
        explanation:
          "Health, community life (social) and wildlife/clean air (environmental) are succeeding, while jobs and funding (economic) are failing — the overlap of social and environmental is labelled **bearable** (liveable, yet unable to pay its way). Confusing 'bearable' with 'equitable' (social + economic) or 'viable' (economic + environmental) is a common vocabulary trap.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "Identify which two pillars are working here and which one is missing.",
          "Check the three Venn overlap labels from the guide: equitable, bearable, viable.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q14",
        question:
          "What core planning principle explains why Singapore invested in **four** separate National Taps rather than relying solely on the cheapest one?",
        options: [
          "Diversification — spreading risk across rain-fed and weather-proof sources so if drought or a political dispute hits one tap, the others keep water flowing",
          "Urban sprawl — spreading reservoirs across low-density suburbs",
          "Xeriscaping — replacing tropical rainforest trees with desert cactuses",
          "Return-flow credits — pumping treated wastewater back across the Causeway into Johor",
        ],
        answerIndex: 0,
        explanation:
          "**Diversification** reduces vulnerability: relying on one water source exposes a city to drought or expiring agreements (like the 1962–2061 Johor treaty), whereas combining catchment, imports, NEWater and desalination spreads the risk. Xeriscaping and return-flow credits belong to Las Vegas, not Singapore's Four National Taps.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "Think of the saying 'don't put all your eggs in one basket' — what is the geographical term for spreading risk across multiple sources?",
          "Watch out for terms borrowed from the Las Vegas case study!",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q15",
        question: "How does water used **indoors** in Las Vegas (showers, sinks and toilets) return to Lake Mead so SNWA earns **return-flow credits**?",
        options: [
          "It evaporates into desert clouds and falls back as rain over Hoover Dam",
          "Water tankers drive treated bathwater from hotels to the dam each night",
          "It flows through enclosed sewers out of the sun to treatment works, and cleaned water is returned to Lake Mead via the Las Vegas Wash",
          "It drains onto residential lawns and filters down through desert sand into the Colorado River",
        ],
        answerIndex: 2,
        explanation:
          "Indoor wastewater stays inside covered pipes (protected from desert evaporation), goes to wastewater treatment plants, and is released back into Lake Mead via the **Las Vegas Wash**, earning return-flow credits so SNWA can withdraw it again. Water poured onto lawns evaporates rapidly and never earns credits.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Why does indoor water NOT evaporate before reaching the treatment plant?",
          "Recall the channel shown in the guide's Las Vegas water-loop diagram that carries cleaned water back to Lake Mead.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q16",
        question:
          "Two teams enter the inter-class eco-city competition (eight criteria scored 0–3, maximum 24).\n\n| Criterion | Team Hornbill | Team Otter |\n|---|---|---|\n| Transport | 1 | 3 |\n| Energy | 3 | 2 |\n| Water | 2 | 3 |\n| Waste | 1 | 2 |\n| Housing | 2 | 2 |\n| Green space | 2 | 3 |\n| Community | 2 | 2 |\n| Economy | 2 | 1 |\n\nWhich team scores higher overall, and which single criterion should the **winning** team improve first?",
        options: [
          "Team Hornbill wins (18/24) and should improve Energy",
          "Team Otter wins (18/24) and should improve Economy",
          "Team Otter wins (15/24) and should improve Green space",
          "Both teams tie on 16/24 and need to improve Housing",
        ],
        answerIndex: 1,
        explanation:
          "Team Hornbill totals 1 + 3 + 2 + 1 + 2 + 2 + 2 + 2 = 15/24; Team Otter totals 3 + 2 + 3 + 2 + 2 + 3 + 2 + 1 = **18/24** (75%). Team Otter wins, and its lowest criterion is **Economy (1)**, so adding local green jobs and lower running costs is its quickest upgrade. Mixing up the two totals (15 vs 18) is an easy table-reading slip.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Add up each team's column carefully out of 24.",
          "Look down the winning team's column to find its lowest score (1).",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q17",
        question:
          "Study the ecological footprints of four fictional cities (world biocapacity = **1.6 gha per person**).\n\n| Fictional city | Ecological footprint (gha/person) |\n|---|---|\n| Solaria | 1.4 |\n| Ironport | 4.8 |\n| Greendale | 2.4 |\n| Suncrest | 3.2 |\n\nWhich statement is **accurately supported** by the table?",
        options: [
          "Greendale is living within Earth's biocapacity because its footprint is below 3.0 gha",
          "If everyone lived like Suncrest residents, humanity would need 3.2 Earths",
          "Ironport's footprint is twice Greendale's, meaning Ironport needs 4.0 Earths",
          "Only Solaria lives within Earth's biocapacity, while Suncrest would need 2.0 Earths and Ironport 3.0 Earths",
        ],
        answerIndex: 3,
        explanation:
          "Divide each footprint by 1.6 gha: Solaria = 1.4 ÷ 1.6 = 0.875 (< 1 Earth, within biocapacity), Greendale = 2.4 ÷ 1.6 = 1.5 Earths, Suncrest = 3.2 ÷ 1.6 = **2.0 Earths**, Ironport = 4.8 ÷ 1.6 = **3.0 Earths**. Claiming Suncrest needs 3.2 Earths confuses raw global hectares with the number of Earths — a classic calculation trap.",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        hints: [
          "To live within Earth's biocapacity, a city's footprint must be 1.6 gha or less.",
          "Convert each city's footprint to Earths by dividing by 1.6 (e.g. 3.2 ÷ 1.6 and 4.8 ÷ 1.6).",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q18",
        question:
          "PUB states Singapore currently uses about **440 million gallons** of water a day, and plans for NEWater to meet up to **55%** of demand by 2060. If total daily demand remained 440 million gallons, what is the maximum volume NEWater could supply at 55%?",
        options: [
          "242 million gallons a day",
          "176 million gallons a day",
          "110 million gallons a day",
          "198 million gallons a day",
        ],
        answerIndex: 0,
        explanation:
          "55% of 440 = 0.55 × 440 = **242 million gallons a day** (50% = 220, plus 5% = 22 → 242). The distractors match common slips: 176 is today's 40% NEWater capacity, 110 is today's 25% desalination capacity, and 198 is 45% (the share *not* met by NEWater).",
        difficulty: "challenge",
        guideRef: "singapore-success",
        hints: [
          "Break 55% into easy pieces: 50% of 440 plus 5% of 440.",
          "50% of 440 = 220; 10% of 440 = 44, so 5% = 22.",
          "Add those two pieces together carefully.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q19",
        question:
          "Study Clark County's approximate population (US Census figures from the guide).\n\n| Year | Population |\n|---|---|\n| 1990 | 740,000 |\n| 2000 | 1,380,000 |\n| 2010 | 1,950,000 |\n| 2020 | 2,270,000 |\n\nIn which ten-year period did Clark County add the **largest number** of extra residents, and roughly how many?",
        options: [
          "2010–2020, adding about 2,270,000 residents",
          "1990–2000, adding about 640,000 residents",
          "2000–2010, adding about 570,000 residents",
          "2010–2020, adding about 320,000 residents",
        ],
        answerIndex: 1,
        explanation:
          "Subtract consecutive decades: 1990–2000 = 1,380,000 − 740,000 = **+640,000**; 2000–2010 = 1,950,000 − 1,380,000 = +570,000; 2010–2020 = 2,270,000 − 1,950,000 = +320,000. Picking 2010–2020 with 2,270,000 confuses the total population in 2020 with the decade's increase.",
        difficulty: "challenge",
        guideRef: "las-vegas",
        hints: [
          "Find the increase for each 10-year gap by subtracting the start year from the end year.",
          "Compare 1,380,000 − 740,000, 1,950,000 − 1,380,000 and 2,270,000 − 1,950,000.",
          "Do not confuse the highest total population (2020) with the biggest decade jump.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m5-q20",
        question:
          "On the eco-city competition rubric, **Level 3** requires a feature to be *detailed, linked to other features, backed by a real example, and discuss a trade-off*. Which Transport entry meets **all** Level 3 requirements?",
        options: [
          "\"Our city will build bus lanes and cycle tracks so more residents leave their cars at home.\"",
          "\"Our city copies Copenhagen's separated cycle lanes so roughly half of trips are by bike, cutting carbon emissions.\"",
          "\"Our city uses dedicated-lane BRT with pay-before-boarding tube stations like Curitiba, linked to compact flats near stops so car parks become flood-soaking parks; the trade-off is narrower lanes for private drivers.\"",
          "\"Our city bans every motor vehicle overnight and replaces all transport with free solar monorails across every street.\"",
        ],
        answerIndex: 2,
        explanation:
          "That entry hits every Level 3 element: detail (dedicated lanes, pay-before-boarding tube stations), a real example (Curitiba), a link to other criteria (compact housing + flood-soaking parks), and an explicit trade-off (narrower lanes for drivers). The Copenhagen entry is a strong Level 2 because it lacks a link to other criteria and a trade-off.",
        difficulty: "challenge",
        guideRef: "eco-city-design",
        hints: [
          "Check every entry against a 4-point checklist: detail, real example, link to another feature, and trade-off.",
          "One plausible entry names Copenhagen accurately — check whether it includes a link and a trade-off!",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
  // =========================================================================
  {
    id: "sustainable-cities-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q01",
        question: "What was the title of the **1987 Brundtland Report**, published by the UN World Commission on Environment and Development?",
        options: [
          "Our Common Future",
          "The Eco-City Handbook",
          "Living in a Desert World",
          "Singapore Green Plan",
        ],
        answerIndex: 0,
        explanation:
          "The Brundtland Report (1987) was titled ***Our Common Future***, reflecting its call to share Earth's resources fairly between present and future generations. Confusing it with national action plans such as the Singapore Green Plan (2021) mixes up the global UN definition with a single country's policy.",
        difficulty: "warmup",
        guideRef: "what-is-sustainable",
        hints: ["The title emphasises a shared tomorrow for everyone on Earth."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q02",
        question: "Roughly how many kilometres of green **park connectors** currently link parks and nature areas across Singapore?",
        options: [
          "About 30 km",
          "About 100 km",
          "More than 300 km",
          "More than 3,000 km",
        ],
        answerIndex: 2,
        explanation:
          "Singapore has built **more than 300 km** of park connectors — green walking and cycling paths linking parks, reservoirs and nature reserves under its 'City in Nature' vision. Choosing 3,000 km exaggerates the scale of an island that is only about 735 km² in area.",
        difficulty: "warmup",
        guideRef: "singapore-success",
        hints: ["Think of a figure in the hundreds of kilometres — big for a small island, but well below a thousand."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q03",
        question: "In addition to its permanent population of about 2.27 million (Clark County, 2020), roughly how many **visitors** does Las Vegas welcome each year?",
        options: [
          "Around 4 million visitors",
          "Around 40 million visitors",
          "Around 400,000 visitors",
          "Around 400 million visitors",
        ],
        answerIndex: 1,
        explanation:
          "Las Vegas welcomes around **40 million visitors a year**, driving its huge hotel, casino, pool and air-conditioning demand on top of local residents. Students often underestimate the figure at 4 million or overshoot by a factor of ten to 400 million.",
        difficulty: "warmup",
        guideRef: "las-vegas",
        hints: ["It is nearly twenty times the permanent population of Clark County."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q04",
        question:
          "Curitiba (about 1.8 million people) pioneered bus rapid transit (BRT) from the 1970s. Which other South American city is named in the guide as having copied Curitiba's BRT model?",
        options: ["Lima", "Buenos Aires", "Santiago", "Bogotá"],
        answerIndex: 3,
        explanation:
          "Cities across the world copied Curitiba's dedicated bus lanes and fast-boarding tube stations, with **Bogotá** (Colombia) named in the guide as a prominent example. Picking another South American capital is a common guess when students do not revise the specific case-study detail.",
        difficulty: "warmup",
        guideRef: "eco-city-design",
        hints: ["It is the capital city of Colombia, beginning with B."],
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q05",
        question: "Why does the study guide explain that sustainability is fundamentally about **time**?",
        options: [
          "Because every sustainable city must be built from scratch in under five years",
          "Because solar panels only produce electricity during afternoon peak hours",
          "Because nature renews resources at a fixed rate, so taking resources or dumping waste faster than they regenerate leaves a shrinking stock for future generations",
          "Because ecological footprints are measured in hours spent commuting each week",
        ],
        answerIndex: 2,
        explanation:
          "Forests regrow, fish breed and rain refills reservoirs at fixed speeds over **time**. Overshooting that renewal rate feels fine briefly, but gradually empties the 'cupboard' for future generations — connecting directly to Brundtland's definition. Speed of construction or daylight hours miss this long-term renewal mechanism.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "Think about how fast fish breed, forests regrow and reservoirs refill compared with how fast cities consume them.",
          "Link 'time' back to the Brundtland phrase 'future generations'.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q06",
        question: "How do the duration and bidding limit of Singapore's **Certificate of Entitlement (COE)** discourage private car ownership?",
        options: [
          "A COE lasts 10 years and only a capped number are sold by bidding, pushing prices often over S$100,000 so many residents choose MRT and buses instead",
          "A COE lasts for life and costs a tiny fixed fee, making private cars cheaper than train fares",
          "A COE lasts one month and is issued free to drivers who own electric vehicles",
          "A COE places no cap on total vehicles, charging drivers only when they cross the Causeway",
        ],
        answerIndex: 0,
        explanation:
          "Because the government caps how many 10-year COEs are released and allocates them by bidding, prices have often risen above **S$100,000** in recent years — a powerful price signal keeping car numbers down while funding and protecting road space for MRT and buses. Confusing COE with a free permit or a Causeway toll misses how it limits ownership.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "What happens to price in a bidding system when the supply of 10-year certificates is tightly capped?",
          "How does a very high upfront price change a resident's choice between buying a car and taking the MRT?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q07",
        question:
          "Alongside turf-removal rebates and the 2021 non-functional turf law, which other rules does the **Las Vegas** area use to cut water waste?",
        options: [
          "Shutting off water pipes to every hotel during July and August",
          "Banning residents from taking more than one shower every week",
          "Importing freshwater by rail tankers from Canada every month",
          "Enforcing sprinkler watering schedules, sending water-waste inspectors who can fine offenders, charging heavy users higher prices, and limiting new home pool sizes",
        ],
        answerIndex: 3,
        explanation:
          "Las Vegas combines incentives (lawn rebates) with strict rules: **watering schedules**, **water-waste inspectors** who issue fines, **higher prices for heavy users**, and **size limits on new home swimming pools**. Extreme claims about shutting off hotels or banning showers miss why indoor water is recycled while outdoor water is policed.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Look for practical rules that target sprinklers, big outdoor pools and heavy users.",
          "Eliminate extreme bans that would ignore indoor recycling or shut down the tourist economy.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q08",
        question:
          "The inter-class eco-city competition scores designs on eight criteria. Alongside Transport, Energy, Water, Waste, Housing, Green space and Economy, what is the **eighth** criterion?",
        options: [
          "Motorway capacity — wider roads and free city-centre parking",
          "Community — schools, clinics, places to meet, safe streets and residents having a say",
          "Luxury tourism — resorts, fountains and golf courses",
          "Fossil-fuel reserves — natural gas storage terminals",
        ],
        answerIndex: 1,
        explanation:
          "The eighth criterion is **Community** (schools, clinics, safe streets, meeting places and resident voice), ensuring the **social** pillar is built right into the eco-city rubric. Students sometimes overlook Community because they think eco-cities are only about green technology.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Use the guide's mnemonic: *The Eagle Watches Wild Herons Grow Calm Everywhere* — what does the 'C' stand for?",
          "Which criterion directly tests the social pillar of sustainability?",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q09",
        question: "Why does the study guide argue that a city **cannot** treat the three pillars of sustainability as separate boxes?",
        options: [
          "Because environmental protection always guarantees higher profits within a week",
          "Because social services such as schools never interact with jobs or energy use",
          "Because the pillars are interconnected: damaging the environment (polluting air or draining water) eventually harms human health (social) and jobs (economic) too",
          "Because cities are only allowed to spend money on one pillar per decade",
        ],
        answerIndex: 2,
        explanation:
          "The three pillars reinforce or undermine each other: polluting air causes illness (social) and lost working days (economic), while draining a river threatens tourism and jobs as well as wildlife. Treating the economy as completely separate from nature is a major trap that leads to short-term thinking.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "Think about what happens to people's health and businesses if a city runs out of clean air or water.",
          "Look for the option that shows a cause-and-effect link across all three pillars.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q10",
        question:
          "Why has Singapore been able to place HDB flats, schools, clinics, hawker centres, parks and MRT stations in joined-up locations from the very start of each new town?",
        options: [
          "Because the government owns most land and plans HDB new towns from scratch, rather than trying to fix unplanned sprawl afterwards",
          "Because Singapore banned private construction companies before 2000",
          "Because HDB new towns are built without roads, buses or commercial shops",
          "Because Singapore has plenty of empty desert land surrounding the city centre",
        ],
        answerIndex: 0,
        explanation:
          "Public ownership of most land lets Singapore's planners integrate high-density housing, transit stations, schools, clinics, hawker centres and parks together **from day one** instead of retrofitting sprawling suburbs later. Describing Singapore as having abundant empty land reverses its core challenge of land scarcity (~735 km²).",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "Who owns most of the land in Singapore, and how does that help long-term planning?",
          "Contrast planning homes and MRT stations together from day one with trying to add trains to sprawl later.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q11",
        question:
          "SNWA finished a deep **'third intake'** ('third straw') in Lake Mead in 2015 and added a low-lake-level pumping station in 2020. Why do geographers say this engineering does **not** make Las Vegas's water supply sustainable?",
        options: [
          "Because the deep intake draws salty seawater instead of freshwater",
          "Because the pumping station stopped operating during the 2021 shortage",
          "Because the intake can pump water only during rare desert flash floods",
          "Because reaching deeper down lets Las Vegas draw water longer, but adds zero new water to a shrinking reservoir",
        ],
        answerIndex: 3,
        explanation:
          "A deeper straw prevents intakes from running dry as Lake Mead drops, buying time for Las Vegas, but it **adds no extra water** to the Colorado River basin — it only allows the city to pump deeper into a shrinking lake. Mistaking better pumping infrastructure for an expanded water supply is a classic trap.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Imagine pushing a straw closer to the bottom of a shrinking drink: does that refill the glass?",
          "Distinguish between *accessing* remaining water and *renewing* the supply.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q12",
        question:
          "**Vauban** in Freiburg (Germany) houses about **5,000 people** on old army barracks, while **Curitiba** (Brazil) houses about **1.8 million**. What important caution should planners keep in mind when applying Vauban's model to a huge megacity?",
        options: [
          "Vauban has no public tram link, so its transport model fails completely",
          "Vauban allows cars to park on every street, making it unsuitable for children",
          "Ideas built cleanly for a small district of 5,000 people on one cleared site are much harder and costlier to roll out across a sprawling city of millions",
          "Vauban burns imported coal for heating, so it cannot be copied cleanly",
        ],
        answerIndex: 2,
        explanation:
          "**Scale** matters in geography: Vauban proves Passivhaus solar homes and edge-garaged car-free streets work brilliantly for ~5,000 people on a brownfield barracks site, yet scaling that up across a city of millions costs far more and faces existing street layouts. Claiming Vauban lacks a tram or burns coal contradicts the case study.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Compare the population numbers given in the question: 5,000 versus 1.8 million.",
          "Think at different scales: what is easy on one brownfield site can be much harder across an entire megacity.",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q13",
        question:
          "Singapore's built-up land area per resident is tiny, yet its **ecological footprint per person** is large. Which explanation best accounts for this apparent contradiction?",
        options: [
          "Singapore's 17 reservoirs count three times each in footprint calculations",
          "An ecological footprint includes the overseas farmland, energy resources and sea areas needed to supply imported food, natural gas and goods — not just land inside city borders",
          "High-rise HDB flats always have larger footprints than detached suburban houses",
          "Planting park connectors and skyrise greenery raises a city's carbon footprint",
        ],
        answerIndex: 1,
        explanation:
          "A city's ecological footprint extends far beyond its political border: Singapore imports most of its food, materials and natural gas (~95% of electricity), so the productive land and sea required to supply those goods and absorb CO₂ count toward its footprint. Assuming a compact physical area automatically means a tiny footprint is a classic misconception.",
        difficulty: "core",
        guideRef: "what-is-sustainable",
        hints: [
          "Where are Singapore's food, building materials and natural gas produced?",
          "Remember the definition of ecological footprint: ALL land and sea needed to supply what you use and absorb waste.",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q14",
        question: "Which statement accurately compares Singapore's **NEWater** and **desalination** taps?",
        options: [
          "Both are drought-resistant and use reverse-osmosis membranes, but NEWater cleans used water (up to about 40% of current demand) whereas desalination removes salt from seawater (up to about 25%) and uses a lot of energy",
          "Both depend heavily on rain falling across Johor, Malaysia, and shut down during dry spells",
          "Desalination cleans household sewage with ultraviolet light, while NEWater filters salt from ocean tides",
          "NEWater is far more energy-hungry than desalination and supplies less than 5% of current demand",
        ],
        answerIndex: 0,
        explanation:
          "Both NEWater and desalination are weather-proof taps using reverse-osmosis membranes, protecting Singapore during droughts, yet they treat different inputs — used water vs seawater — with PUB capacities of up to ~40% (NEWater) and ~25% (desalination), and desalination is especially energy-hungry. Swapping their inputs (seawater vs used water) is a very common error.",
        difficulty: "core",
        guideRef: "singapore-success",
        hints: [
          "Check what raw water enters each plant: used water or seawater?",
          "Check PUB's maximum current demand shares: ~40% vs ~25%.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q15",
        question:
          "Study the line graph of Clark County's approximate population from **1970 to 2020**. Which statement is **best supported** by the graph?",
        diagram: CLARK_COUNTY_GRAPH,
        options: [
          "Population fell between 2010 and 2020 because of the Colorado River drought",
          "Population grew by the exact same number of people every single decade from 1970 to 2020",
          "Population more than doubled between 2000 and 2020",
          "Population grew continuously over the 50 years, with the steepest rise from 1990 to 2000 and slower growth between 2010 and 2020",
        ],
        answerIndex: 3,
        explanation:
          "The line climbs throughout from 0.27 million (1970) to 2.27 million (2020), steepest between 1990 and 2000 (+0.64 million in 10 years) and gentler from 2010 to 2020 (+0.32 million). Claiming it doubled from 2000 to 2020 is false: double 1.38 million would be 2.76 million, well above 2.27 million.",
        difficulty: "core",
        guideRef: "las-vegas",
        hints: [
          "Use TEA: check the overall trend, then compare the steepness of the line between 1990–2000 and 2010–2020.",
          "Test the 'doubled' claim numerically: what is 2 × 1.38 million?",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q16",
        question: "Which comparison between **Copenhagen (Denmark)** and **Masdar City (Abu Dhabi)** is most accurate?",
        options: [
          "Both were planned from scratch after 2006 in hot desert climates",
          "Copenhagen upgraded an existing city via cycling and district heating to serve hundreds of thousands of daily trips, whereas Masdar was a costly desert new-build scaled back after the 2008 financial crisis",
          "Masdar reached its 50,000 resident target early while Copenhagen removed its cycle superhighways",
          "Both cities became famous mainly for bus rapid transit tube stations built in the 1970s",
        ],
        answerIndex: 1,
        explanation:
          "Copenhagen shows the power of retrofitting an existing city (separated bike tracks, district heating, CopenHill), whereas Masdar shows the financial risks and delays of building a brand-new desert city from scratch (scaled back after 2008 with far fewer than 50,000 residents). Bus rapid transit tube stations belong to Curitiba, not Copenhagen or Masdar.",
        difficulty: "core",
        guideRef: "eco-city-design",
        hints: [
          "Ask: which city already existed and adapted, and which was planned from scratch in 2006?",
          "Watch out for the option that mixes in Curitiba's 1970s BRT!",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q17",
        question:
          "A city council promotes a new waterfront district as '100% sustainable'. Study the project evidence.\n\n| Indicator | Project outcome |\n|---|---|\n| Rooftop solar electricity | Supplies 80% of district power |\n| Coastal wetland cleared | 12 hectares drained for luxury villas |\n| Public transport link | None; access via a new 6-lane road |\n| Affordable housing share | 0% |\n\nWhich evaluation is **most accurate**?",
        options: [
          "The district is genuinely sustainable because generating 80% solar power outweighs every other factor",
          "The district fails only the economic pillar because building luxury villas never creates jobs",
          "Despite strong rooftop solar generation, draining wetlands, building car-only roads and providing zero affordable homes mean it fails both environmental and social tests",
          "The district succeeds on the social pillar because wealthy residents gain clean rooftop power",
        ],
        answerIndex: 2,
        explanation:
          "True sustainability requires all three pillars and joined-up features. Here, strong solar power is undercut by habitat destruction (12 ha of drained wetland), car-dependent emissions (6-lane road, no transit) and total social exclusion (0% affordable housing). Treating solar panels alone as proof of sustainability is one of the topic's key misconceptions.",
        difficulty: "challenge",
        guideRef: "what-is-sustainable",
        hints: [
          "Check every row of the table against the three pillars (SEE) rather than stopping at the solar row.",
          "Remember: one impressive green gadget cannot rescue a car-dependent, socially exclusive design.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q18",
        question:
          "A fictional island city modelled on Singapore uses **500 million litres** of water a day, and reclaimed water can currently meet **40%** of demand. Ten years later, daily demand grows to **600 million litres** and reclaimed water capacity expands to meet **55%** of the new demand. By how many million litres per day does reclaimed water capacity increase?",
        options: [
          "75 million litres per day",
          "90 million litres per day",
          "330 million litres per day",
          "130 million litres per day",
        ],
        answerIndex: 3,
        explanation:
          "Current reclaimed capacity = 40% of 500 = 200 million litres/day. Future capacity = 55% of 600 = 330 million litres/day. Increase = 330 − 200 = **130 million litres per day**. Traps: 75 takes 15% of 500 (ignoring demand growth), 90 takes 15% of 600 (using the wrong base for today), and 330 gives the new total instead of the increase.",
        difficulty: "challenge",
        guideRef: "singapore-success",
        hints: [
          "Work out today's reclaimed volume first: 40% of 500.",
          "Work out the future reclaimed volume second: 55% of 600.",
          "Finally subtract today's volume from the future volume to find the increase.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q19",
        question:
          "A fictional Las Vegas resort uses **800,000 litres** of water in one day: **70%** is used indoors (of which **95%** is treated and returned to Lake Mead for return-flow credits) and **30%** is used outdoors on lawns and pools (all lost to evaporation). How many litres of water are **returned to Lake Mead** that day?",
        options: [
          "532,000 litres",
          "760,000 litres",
          "240,000 litres",
          "560,000 litres",
        ],
        answerIndex: 0,
        explanation:
          "Indoor use = 70% of 800,000 = 560,000 litres. Water returned = 95% of 560,000 = 560,000 − (5% of 560,000) = 560,000 − 28,000 = **532,000 litres**. Traps: 760,000 takes 95% of the entire 800,000 (forgetting outdoor water evaporates and is lost), 560,000 skips the 95% step, and 240,000 is the outdoor water lost.",
        difficulty: "challenge",
        guideRef: "las-vegas",
        hints: [
          "Step 1: find the indoor volume (70% of 800,000) — only indoor water can be returned.",
          "Step 2: find 95% of that indoor volume (hint: find 5% and subtract it from the indoor total).",
          "10% of 560,000 is 56,000, so 5% is 28,000.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "sustainable-cities-m6-q20",
        question:
          "In the eco-city competition (maximum 24 marks), Team Banyan scores **16 out of 24** on its first draft. After adding floodplain wetlands and improving recycling, its score rises to **20 out of 24**. By what **percentage** did Team Banyan's score increase relative to its first draft?",
        options: ["20%", "25%", "17%", "4%"],
        answerIndex: 1,
        explanation:
          "Score increase = 20 − 16 = 4 marks. Divide by the **original** draft score (16): 4 ÷ 16 × 100 = 0.25 × 100 = **25%**. Choosing 20% falls into the classic exam trap of dividing by the new score (4 ÷ 20), 17% divides by the maximum 24 (16.7 percentage points), and 4% confuses raw marks with percentage.",
        difficulty: "challenge",
        guideRef: "eco-city-design",
        hints: [
          "Use % increase = (new − original) ÷ original × 100.",
          "Find the raw gain (20 − 16 = 4) and divide by the FIRST draft score (16), not the new score (20).",
          "4 ÷ 16 simplifies to 1/4 — what is 1/4 as a percentage?",
        ],
        strategy: "Use figures from the source",
      },
    ],
  },
];
