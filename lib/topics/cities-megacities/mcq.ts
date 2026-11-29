import type { Paper } from "../../types.ts";

// World urban share, UN World Urbanization Prospects 2018 (rounded). x = 50 + (year − 1950) × 3.3; y = 220 − % × 2.
const urbanShareGraph = `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Line graph of the percentage of the world's population living in urban areas: 30% in 1950, 38% in 1975, 47% in 2000, 55% in 2018 and a projected 68% in 2050"><rect width="420" height="260" fill="#ffffff"/><g font-family="sans-serif" font-size="11" fill="#1f2937"><line x1="50" y1="220" x2="395" y2="220" stroke="#334155"/><line x1="50" y1="20" x2="50" y2="220" stroke="#334155"/><g stroke="#e5e7eb"><line x1="50" y1="180" x2="390" y2="180"/><line x1="50" y1="140" x2="390" y2="140"/><line x1="50" y1="100" x2="390" y2="100"/><line x1="50" y1="60" x2="390" y2="60"/><line x1="50" y1="20" x2="390" y2="20"/></g><line x1="50" y1="120" x2="390" y2="120" stroke="#334155" stroke-dasharray="3 3"/><text x="392" y="116" font-size="10" text-anchor="end">50% line</text><text x="44" y="224" text-anchor="end">0</text><text x="44" y="184" text-anchor="end">20</text><text x="44" y="144" text-anchor="end">40</text><text x="44" y="104" text-anchor="end">60</text><text x="44" y="64" text-anchor="end">80</text><text x="44" y="24" text-anchor="end">100</text><text x="50" y="236" text-anchor="middle">1950</text><text x="132.5" y="236" text-anchor="middle">1975</text><text x="215" y="236" text-anchor="middle">2000</text><text x="297.5" y="236" text-anchor="middle">2025</text><text x="380" y="236" text-anchor="middle">2050</text><text x="215" y="254" text-anchor="middle">Year</text><text x="14" y="120" text-anchor="middle" transform="rotate(-90 14 120)">% of people living in urban areas</text><polyline points="50,160 132.5,144 215,126 274.4,110" fill="none" stroke="#1f2937" stroke-width="2.5"/><polyline points="274.4,110 380,84" fill="none" stroke="#1f2937" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="50" cy="160" r="3.5"/><circle cx="132.5" cy="144" r="3.5"/><circle cx="215" cy="126" r="3.5"/><circle cx="274.4" cy="110" r="3.5"/><circle cx="380" cy="84" r="3.5" fill="#ffffff" stroke="#1f2937"/><text x="56" y="176">30%</text><text x="132.5" y="160" text-anchor="middle">38%</text><text x="215" y="142" text-anchor="middle">47%</text><text x="274.4" y="100" text-anchor="middle">55% (2018)</text><text x="380" y="74" text-anchor="middle">68%</text><text x="300" y="200" font-size="10">dashed = projection</text></g></svg>`;

// Concentric land-use model (centre 140,140).
const landUseModel = `<svg viewBox="0 0 440 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concentric land-use model: zone A the CBD at the centre, zone B the inner city around it, zone C the suburbs, and zone D the rural–urban fringe on the outside"><rect width="440" height="280" fill="#ffffff"/><g stroke="#334155" stroke-width="1.5"><circle cx="140" cy="140" r="120" fill="#bbf7d0"/><circle cx="140" cy="140" r="88" fill="#c7d2fe"/><circle cx="140" cy="140" r="56" fill="#fecaca"/><circle cx="140" cy="140" r="26" fill="#e5e7eb"/></g><g font-family="sans-serif" font-size="14" font-weight="bold" fill="#1f2937" text-anchor="middle"><text x="140" y="145">A</text><text x="140" y="104">B</text><text x="140" y="73">C</text><text x="140" y="41">D</text></g><g font-family="sans-serif" font-size="12" fill="#1f2937"><text x="285" y="70" font-weight="bold">Key</text><rect x="285" y="80" width="14" height="14" fill="#e5e7eb" stroke="#334155"/><text x="305" y="92">A  CBD</text><rect x="285" y="104" width="14" height="14" fill="#fecaca" stroke="#334155"/><text x="305" y="116">B  Inner city</text><rect x="285" y="128" width="14" height="14" fill="#c7d2fe" stroke="#334155"/><text x="305" y="140">C  Suburbs</text><rect x="285" y="152" width="14" height="14" fill="#bbf7d0" stroke="#334155"/><text x="305" y="164">D  Rural–urban fringe</text></g></svg>`;

// Land value along a line from the city centre to the edge (no numbers — shape only).
const landValueGraph = `<svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of land value from the city centre to the edge: very high in the CBD, falling steeply through the inner city, then falling gently through the suburbs to its lowest at the rural–urban fringe"><rect width="420" height="240" fill="#ffffff"/><g font-family="sans-serif" font-size="11" fill="#1f2937"><line x1="50" y1="190" x2="400" y2="190" stroke="#334155"/><line x1="50" y1="20" x2="50" y2="190" stroke="#334155"/><g stroke="#94a3b8" stroke-dasharray="3 3"><line x1="90" y1="20" x2="90" y2="190"/><line x1="170" y1="20" x2="170" y2="190"/><line x1="310" y1="20" x2="310" y2="190"/></g><polyline points="50,30 90,110 150,145 250,165 400,178" fill="none" stroke="#1f2937" stroke-width="2.5"/><text x="44" y="34" text-anchor="end">High</text><text x="44" y="186" text-anchor="end">Low</text><text x="14" y="105" text-anchor="middle" transform="rotate(-90 14 105)">Land value</text><text x="70" y="206" text-anchor="middle">CBD</text><text x="130" y="206" text-anchor="middle">Inner city</text><text x="240" y="206" text-anchor="middle">Suburbs</text><text x="355" y="206" text-anchor="middle">Rural–urban fringe</text><text x="225" y="228" text-anchor="middle">Distance from the city centre →</text></g></svg>`;

// % urban by country, approx. 2023. Bar width = % × 3, starting x = 110.
const urbanByCountry = `<svg viewBox="0 0 460 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of the percentage of people living in urban areas, approximately 2023: Singapore 100%, Japan 92%, UK 84%, China 65%, Nigeria 54%, India 36%"><rect width="460" height="232" fill="#ffffff"/><g font-family="sans-serif" font-size="11" fill="#1f2937"><text x="230" y="13" text-anchor="middle" font-weight="bold">% of population living in urban areas (approx., 2023)</text><g fill="#e5e7eb" stroke="#334155"><rect x="110" y="24" width="300" height="22"/><rect x="110" y="54" width="276" height="22"/><rect x="110" y="84" width="252" height="22"/><rect x="110" y="114" width="195" height="22"/><rect x="110" y="144" width="162" height="22"/><rect x="110" y="174" width="108" height="22"/></g><g text-anchor="end"><text x="104" y="39">Singapore</text><text x="104" y="69">Japan</text><text x="104" y="99">UK</text><text x="104" y="129">China</text><text x="104" y="159">Nigeria</text><text x="104" y="189">India</text></g><text x="416" y="39">100</text><text x="392" y="69">92</text><text x="368" y="99">84</text><text x="311" y="129">65</text><text x="278" y="159">54</text><text x="224" y="189">36</text><line x1="110" y1="204" x2="410" y2="204" stroke="#334155"/><g text-anchor="middle"><text x="110" y="218">0</text><text x="185" y="218">25</text><text x="260" y="218">50</text><text x="335" y="218">75</text><text x="410" y="218">100</text></g></g></svg>`;

// World urban and rural population (billions, rounded, UN WUP 2018). Scale 40 px per billion, baseline y = 210.
const urbanRuralBars = `<svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of world population in billions: 1950 urban 0.8 and rural 1.8; 2018 urban 4.2 and rural 3.4"><rect width="360" height="260" fill="#ffffff"/><g font-family="sans-serif" font-size="11" fill="#1f2937"><line x1="50" y1="210" x2="320" y2="210" stroke="#334155"/><line x1="50" y1="30" x2="50" y2="210" stroke="#334155"/><g text-anchor="end"><text x="44" y="214">0</text><text x="44" y="174">1</text><text x="44" y="134">2</text><text x="44" y="94">3</text><text x="44" y="54">4</text></g><g stroke="#334155"><line x1="46" y1="170" x2="50" y2="170"/><line x1="46" y1="130" x2="50" y2="130"/><line x1="46" y1="90" x2="50" y2="90"/><line x1="46" y1="50" x2="50" y2="50"/></g><text x="14" y="120" text-anchor="middle" transform="rotate(-90 14 120)">Population (billions)</text><rect x="80" y="178" width="40" height="32" fill="#e5e7eb" stroke="#334155"/><rect x="125" y="138" width="40" height="72" fill="#bbf7d0" stroke="#334155"/><rect x="200" y="42" width="40" height="168" fill="#e5e7eb" stroke="#334155"/><rect x="245" y="74" width="40" height="136" fill="#bbf7d0" stroke="#334155"/><g text-anchor="middle"><text x="100" y="173">0.8</text><text x="145" y="133">1.8</text><text x="220" y="37">4.2</text><text x="265" y="69">3.4</text><text x="122.5" y="226">1950</text><text x="242.5" y="226">2018</text></g><rect x="80" y="238" width="12" height="12" fill="#e5e7eb" stroke="#334155"/><text x="96" y="248">Urban</text><rect x="150" y="238" width="12" height="12" fill="#bbf7d0" stroke="#334155"/><text x="166" y="248">Rural</text></g></svg>`;

const megaTable1 =
  "| City | 2018 (millions) | 2030 projection (millions) |\n|---|---|---|\n| Tokyo | 37.5 | 36.6 |\n| Delhi | 28.5 | 38.9 |\n| Dhaka | 19.6 | 28.1 |\n| Lagos | 13.5 | 20.6 |\n\n*Source: UN World Urbanization Prospects 2018, rounded. 2030 figures are projections.*";

const megaTable2 =
  "| City | 2018 (millions) | 2030 projection (millions) |\n|---|---|---|\n| Shanghai | 25.6 | 32.9 |\n| Cairo | 20.1 | 25.5 |\n| Mumbai | 20.0 | 24.6 |\n| Lagos | 13.5 | 20.6 |\n\n*Source: UN World Urbanization Prospects 2018, rounded. 2030 figures are projections.*";

const topNineTable =
  "| Rank | Urban agglomeration | Country | Population, 2018 (UN estimate, millions) |\n|---|---|---|---|\n| 1 | Tokyo | Japan | 37.5 |\n| 2 | Delhi | India | 28.5 |\n| 3 | Shanghai | China | 25.6 |\n| 4 | São Paulo | Brazil | 21.7 |\n| 5 | Mexico City | Mexico | 21.6 |\n| 6 | Cairo | Egypt | 20.1 |\n| 7 | Mumbai | India | 20.0 |\n| 8 | Beijing | China | 19.6 |\n| 9 | Dhaka | Bangladesh | 19.6 |\n\n*Source: UN World Urbanization Prospects 2018 estimates.*";

const countryUrban2023Table =
  "| Country | Income group | Urban population (about, 2023) |\n|---|---|---|\n| Japan | HIC | 92% |\n| United Kingdom | HIC | 84% |\n| China | NEE | 65% |\n| Nigeria | NEE | 54% |\n| India | NEE | 36% |\n| Niger | LIC | 17% |";

export const mcqPapers: Paper[] = [
  // =========================================================================
  {
    id: "cities-megacities-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "cities-megacities-m1-q01",
        question: "Which list puts settlements in order from **smallest to largest**?",
        options: [
          "Hamlet → village → town → city → megacity",
          "Village → hamlet → town → city → megacity",
          "Hamlet → town → village → megacity → city",
          "Village → town → hamlet → city → megacity",
        ],
        answerIndex: 0,
        explanation:
          "A hamlet is the smallest settlement (a handful of homes), then a village, a town, a city and finally a megacity of 10 million or more. Putting the village before the hamlet is the usual slip — a village is bigger and has at least a few services.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: ["Which is smaller: a hamlet or a village?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q02",
        question: "Which is the best definition of **urbanisation**?",
        options: [
          "The growth in the number of buildings in a city",
          "An increase in the proportion of a country's people living in urban areas",
          "The movement of people from cities to the countryside",
          "The building of new roads and railways between towns",
        ],
        answerIndex: 1,
        explanation:
          "Urbanisation is about the **share** (proportion) of people who are urban rising. More buildings in a city does not prove urbanisation — if the countryside grows just as fast, the urban share stays the same. People moving from cities to the countryside is counter-urbanisation, the opposite.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: ["Look for the option that talks about a proportion, not just size."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q03",
        question: "A **megacity** is an urban area with a population of at least…",
        options: ["1 million people", "5 million people", "10 million people", "50 million people"],
        answerIndex: 2,
        explanation:
          "The UN defines a megacity as an urban area of 10 million or more people. Cities of 1 million or more are often called 'million cities' — big, but not megacities.",
        difficulty: "warmup",
        guideRef: "megacities",
        hints: ["Singapore has about 6 million people and is NOT a megacity."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q04",
        question: "Which zone of a city usually has the **highest land values** and the tallest office buildings?",
        options: ["The suburbs", "The rural–urban fringe", "The inner city", "The central business district (CBD)"],
        answerIndex: 3,
        explanation:
          "The CBD is the most accessible part of the city, so shops and offices compete for very little land. That pushes land values to their highest, so firms build upwards. The inner city is close by but has older, lower buildings and cheaper land.",
        difficulty: "warmup",
        guideRef: "characteristics-of-cities",
        hints: ["Where do roads and railway lines meet?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q05",
        question: "Which of these is a **pull** factor attracting people to a city?",
        options: [
          "Drought causing crops to fail in the countryside",
          "Better-paid factory and office jobs in the city",
          "Few schools in rural villages",
          "Conflict in rural areas",
        ],
        answerIndex: 1,
        explanation:
          "A pull factor is something good about the **destination** that draws people in — such as better-paid jobs in the city. Drought, few schools and conflict are all bad things about the place people leave, so they are push factors.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: ["Pull = an attraction of the place people move TO.", "Three of these describe problems in the countryside. Which one describes the city?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q06",
        question: "Study the graph. Between which years did the share of the world's population living in urban areas **first pass 50%**?",
        diagram: urbanShareGraph,
        options: ["Between 2000 and 2018", "Between 1975 and 2000", "Between 1950 and 1975", "After 2018"],
        answerIndex: 0,
        explanation:
          "In 2000 the line is at 47% (below the 50% line) and by 2018 it is at 55% (above it), so it crossed 50% between those years — the UN puts it at around 2007–08. 'After 2018' is wrong because 55% is already more than half.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: ["Find the dashed 50% line first.", "Which plotted point is the last one below 50%, and which is the first above it?"],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q07",
        question: "Study the land-use model. What would you most expect to find in **zone B** (the inner city)?",
        diagram: landUseModel,
        options: [
          "Large detached houses with big gardens",
          "Farmland, golf courses and out-of-town retail parks",
          "Glass office towers and department stores",
          "Older, high-density terraced housing and former factories",
        ],
        answerIndex: 3,
        explanation:
          "The inner city grew around the old centre when factories were built, so it has older, tightly packed terraced housing and (often former) industry. Glass office towers belong in the CBD (zone A); large detached houses are typical of the suburbs (zone C); golf courses and retail parks are typical of the rural–urban fringe (zone D).",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: ["Zone B is just outside the CBD — it was built early, as the city first grew.", "In the 1800s, workers needed to live close to the factories where they worked."],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q08",
        question: "**Natural increase** in a city's population happens when…",
        options: [
          "more people move into the city than leave it",
          "the city's boundary is extended outwards",
          "the birth rate is higher than the death rate",
          "the death rate is higher than the birth rate",
        ],
        answerIndex: 2,
        explanation:
          "Natural increase = births minus deaths, so it happens when the birth rate is higher than the death rate. More people moving in than leaving is net in-migration — a different cause of growth.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: ["'Natural' means nothing to do with people moving.", "Which two things add people and take people away without anyone travelling?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q09",
        question: "Study the table.\n\n" + megaTable1 + "\n\nWhich statement is supported by the table?",
        options: [
          "Every city in the table is projected to grow between 2018 and 2030",
          "Lagos is projected to be the largest city in the table by 2030",
          "Tokyo is projected to shrink slightly, while Delhi is projected to grow by more than 10 million",
          "Dhaka was already larger than Delhi in 2018",
        ],
        answerIndex: 2,
        explanation:
          "Tokyo falls from 37.5 to 36.6 million (a small decrease), while Delhi rises from 28.5 to 38.9 million — an increase of 10.4 million. 'Every city grows' is wrong because of Tokyo. Lagos (20.6 million) is still the smallest in 2030, and Dhaka (19.6) was smaller than Delhi (28.5) in 2018.",
        difficulty: "core",
        guideRef: "megacities",
        hints: ["Check each statement against the numbers one at a time.", "Work out Delhi's change: 38.9 − 28.5."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q10",
        question: "Which of these is an **environmental** challenge of city life?",
        options: [
          "Air pollution from traffic and industry",
          "High house prices",
          "A shortage of well-paid jobs",
          "Crime in some neighbourhoods",
        ],
        answerIndex: 0,
        explanation:
          "Air pollution damages the natural environment (and health), so it is environmental. High house prices and a lack of good jobs are economic problems; crime is a social problem.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: ["Use SEE: social, economic, environmental.", "Which one is about air, water, land or wildlife?"],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q11",
        question: "What is **counter-urbanisation**?",
        options: [
          "Rural people moving into the city centre",
          "People moving out of large cities to smaller towns and rural areas",
          "A rise in the birth rate in cities",
          "Building new skyscrapers in the CBD",
        ],
        answerIndex: 1,
        explanation:
          "'Counter' means against: counter-urbanisation is the movement of people **out** of big cities to small towns and the countryside, common in HICs since the 1960s–70s. Rural people moving into the city is rural–urban migration, which drives urbanisation instead.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: ["'Counter' means 'against' or 'opposite'.", "What is the opposite direction to rural–urban migration?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q12",
        question: "Singapore is often described as **100% urban**. What does this mean?",
        options: [
          "Every part of Singapore is covered by buildings",
          "Singapore has no parks or nature reserves",
          "Singapore's population is not growing",
          "All of Singapore's residents are counted as living in an urban area",
        ],
        answerIndex: 3,
        explanation:
          "'100% urban' describes **people**, not land: every resident is counted as living in an urban area. Singapore still has plenty of green space — the Bukit Timah and Central Catchment nature reserves, and the rustic island of Pulau Ubin — so 'every part is covered by buildings' is the misconception.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: ["Urbanisation statistics count people, not land.", "Think of Pulau Ubin or the Central Catchment Nature Reserve — are they built-up?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q13",
        question:
          "Study the data for Country P.\n\n| Year | Urban population (millions) | Rural population (millions) |\n|---|---|---|\n| 2000 | 10 | 40 |\n| 2020 | 15 | 60 |\n\nWhich statement is correct?",
        options: [
          "Its cities grew, but it did not urbanise — the urban share stayed at 20%",
          "It urbanised, because its urban population grew by 5 million",
          "It urbanised, because its urban population grew by 50%",
          "It counter-urbanised, because its rural population grew by more than its urban population",
        ],
        answerIndex: 0,
        explanation:
          "Urban share in 2000 = 10 ÷ 50 = 20%. In 2020 = 15 ÷ 75 = 20%. The cities grew by 50%, but the countryside grew by 50% too, so the **proportion** urban did not change — no urbanisation. 'Grew by 5 million' or 'by 50%' are the classic trap: bigger cities alone are not urbanisation. It is not counter-urbanisation either, because the urban share did not fall.",
        difficulty: "challenge",
        guideRef: "what-is-a-city",
        hints: [
          "Urbanisation is about the share of people who are urban, not the number.",
          "Find the total population in each year first.",
          "Urban share = urban ÷ total × 100. Compare 2000 with 2020.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q14",
        question: "Two reports give different numbers of megacities in the world. Which is the **most likely** reason?",
        options: [
          "Some countries use 1 million people as the megacity threshold instead of 10 million",
          "Megacities only count people who were born in the city",
          "The reports draw city boundaries differently — city proper, urban agglomeration or metropolitan area — so the same place can have very different populations",
          "Megacity populations are counted only once every 50 years",
        ],
        answerIndex: 2,
        explanation:
          "The 10 million threshold is standard; what changes is **where the edge of the city is drawn**. Tokyo's 23 central wards hold about 10 million people, but the whole continuous built-up area is about 37 million (UN, 2018). Draw the boundary differently and cities move above or below 10 million. The '1 million threshold' option confuses megacities with million cities.",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "The number 10 million stays the same — so what else could change?",
          "Where exactly does a city end? At the city council boundary, or where the built-up area stops?",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q15",
        question: "Most of the world's urban growth today is in Asia and Africa. Which is the **best** explanation?",
        options: [
          "Asian and African cities are richer than European cities, so they attract more migrants",
          "Many people there still live in rural areas, and cities grow through both rural–urban migration and natural increase among young populations",
          "Natural increase has stopped in HIC cities, so all their urban growth has reversed",
          "Most HICs are still mostly rural, so they have little urban growth to come",
        ],
        answerIndex: 1,
        explanation:
          "In much of Asia and Africa a large share of people are still rural, so there are many potential migrants; migrants are mostly young adults, so they also add high natural increase. HICs are not mostly rural: they are already mostly urban (often 80%+), which is why their urbanisation has slowed. The 'richer cities' option is false — wages are usually higher in European cities.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Where are there still lots of rural people who could move?",
          "Cities grow in two ways — name both.",
          "Check each wrong option for a false fact about HICs.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q16",
        question:
          "A small village shop can stay open with a few hundred regular customers, whereas a specialist hospital needs hundreds of thousands of people. What is the geographical term for the **minimum number of customers** a service needs to stay open?",
        options: [
          "Sphere of influence",
          "Settlement hierarchy",
          "Urban agglomeration",
          "Threshold population",
        ],
        answerIndex: 3,
        explanation:
          "The **threshold population** is the minimum number of customers needed for a service to survive financially — small for a village shop, huge for a university or major hospital. A common slip is picking 'sphere of influence', which instead means the surrounding geographic area people travel in from.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Think of a word that means a minimum limit or starting point.",
          "Don't confuse the *number of customers needed* with the *area people travel from*.",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q17",
        question:
          "On a calm night, thermometers record 26 °C in a city centre and 22 °C in the surrounding countryside 15 km away. Which urban feature best explains this temperature difference?",
        options: [
          "The urban heat island, caused by concrete, glass and traffic trapping and releasing extra heat",
          "Counter-urbanisation moving heated houses out into rural villages",
          "The rural–urban fringe preventing warm air from entering the city",
          "High CBD land values forcing factories to run only at midnight",
        ],
        answerIndex: 0,
        explanation:
          "Concrete, tarmac, glass and traffic make cities several °C warmer than the nearby countryside, especially at night — the **urban heat island** effect. Choosing 'counter-urbanisation' is a common mix-up: moving people out of cities is a migration trend, not a cause of warmer night-time city centres.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "What do dark roads, concrete towers and heavy traffic do to heat during the day and night?",
          "Recall the environmental challenge that makes cities warmer than surrounding rural areas.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q18",
        question:
          "London has about 9 million people and Singapore has about 6 million. How should a geographer classify them?",
        options: [
          "Both are megacities because they are major global financial centres",
          "Neither is an important global city because both fall below 10 million people",
          "Neither is a megacity, yet both are major world cities for finance and trade",
          "London is a megacity because it is a capital, while Singapore is a town",
        ],
        answerIndex: 2,
        explanation:
          "A megacity must have **10 million or more** people, so neither London (about 9 million) nor Singapore (about 6 million) qualifies. However, size is not the same as importance: both are powerful **world cities** for finance and trade. Calling them megacities because they are rich or famous confuses global influence with population size.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Check the exact population threshold for a megacity.",
          "Ask yourself: does a city need 10 million people to be globally influential?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q19",
        question:
          "After finding work in a megacity, migrants often send news and money home to their village, encouraging younger relatives to move to the same city. What is this process called?",
        options: [
          "Counter-urbanisation",
          "Natural increase",
          "Cumulative causation",
          "Chain migration",
        ],
        answerIndex: 3,
        explanation:
          "When settled migrants send back money and advice so friends and relatives follow them link by link, geographers call it **chain migration**. 'Cumulative causation' is a tempting trap — that describes the wider cycle of businesses attracting jobs, jobs attracting migrants and migrants attracting more businesses, rather than relatives following one another.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Picture one migrant linking to the next, then the next.",
          "Distinguish relatives following each other from businesses and jobs multiplying together.",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m1-q20",
        question:
          "The world's urban share rose from about **30%** in 1950 to about **57%** in 2023. Which statement describes this rise accurately?",
        options: [
          "The urban share increased by 27%, because 57 minus 30 equals 27",
          "The urban share rose by about 27 percentage points, which is a 90% relative increase",
          "The world's urban population grew by 27 million people between 1950 and 2023",
          "More than half the world already lived in urban areas in 1950",
        ],
        answerIndex: 1,
        explanation:
          "Subtracting two percentages (57% − 30%) gives **27 percentage points**; as a relative percentage increase it is 27 ÷ 30 × 100 = **90%** (the urban share nearly doubled). Writing 'increased by 27%' is one of the most frequent exam mistakes, because 27% of 30 is only about 8.",
        difficulty: "challenge",
        guideRef: "what-is-a-city",
        hints: [
          "What unit do you use when you subtract one percentage from another?",
          "To find the percentage increase, divide the change (27) by the original 1950 value (30) and multiply by 100.",
        ],
        strategy: "Spot the misconception",
      },
    ],
  },
  // =========================================================================
  {
    id: "cities-megacities-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "cities-megacities-m2-q01",
        question: "Which describes a **rural** area?",
        options: [
          "A built-up area with high population density",
          "A place with many shops, offices and a CBD",
          "The countryside, with low population density and land used mainly for farming or nature",
          "A city with more than 10 million people",
        ],
        answerIndex: 2,
        explanation:
          "Rural means countryside: few people per km² and land mostly used for farming, forest or nature. A built-up, dense area with shops, offices and a CBD is urban.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: ["Rural is the opposite of urban."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q02",
        question: "Which of these is a **push** factor that might make someone leave a rural village?",
        options: [
          "Crop failure caused by drought",
          "Hospitals and clinics in the city",
          "Friends and family already living in the city",
          "The 'bright lights' and entertainment of the city",
        ],
        answerIndex: 0,
        explanation:
          "A push factor is a problem in the place people **leave** — crop failure in the village. Hospitals, family in the city and the 'bright lights' are attractions of the destination, so they are pull factors.",
        difficulty: "warmup",
        guideRef: "causes-of-urbanisation",
        hints: ["Push = a problem that pushes you OUT of where you live now."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q03",
        question: "In which continent are **most** of the world's megacities found?",
        options: ["Europe", "North America", "Africa", "Asia"],
        answerIndex: 3,
        explanation:
          "More than half of the world's megacities are in Asia — for example Tokyo, Delhi, Shanghai, Mumbai and Dhaka. Africa has a few (such as Cairo, Lagos and Kinshasa) and they are growing fast, but Asia has far more.",
        difficulty: "warmup",
        guideRef: "megacities",
        hints: ["Which continent has the world's two most populous countries?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q04",
        question: "What is the **rural–urban fringe**?",
        options: [
          "The oldest part of the city, next to the CBD",
          "The zone at the edge of a city where built-up land meets the countryside",
          "The main shopping street in the city centre",
          "An area of informal housing built by migrants",
        ],
        answerIndex: 1,
        explanation:
          "A fringe is an edge: the rural–urban fringe is where the city meets the countryside, with a mix of farms, business parks, golf courses and new housing. The oldest part next to the CBD is the inner city.",
        difficulty: "warmup",
        guideRef: "characteristics-of-cities",
        hints: ["A 'fringe' is the edge of something."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q05",
        question: "As you move **up** the settlement hierarchy (from hamlet towards city), which change happens?",
        options: [
          "There are fewer settlements, and each offers a wider range of services",
          "There are more settlements, and each offers a wider range of services",
          "There are fewer settlements, and each offers fewer services",
          "There are more settlements, and each offers fewer services",
        ],
        answerIndex: 0,
        explanation:
          "The hierarchy is shaped like a pyramid: thousands of hamlets and villages, few cities. Bigger settlements have more people to support more services (hospitals, universities, department stores). So going up: fewer settlements, more services each. 'More settlements' is wrong — there are far fewer cities than villages.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: ["Are there more villages or more cities in a country?", "Where would you go to find a university hospital — a village or a city?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q06",
        question: "The graph shows land value along a line from the city centre to the edge. Which is the **best explanation** of the pattern?",
        diagram: landValueGraph,
        options: [
          "The centre has the least traffic, so land there is cheap",
          "Land is cheaper in the centre because the buildings there are the oldest",
          "The centre is the most accessible place, so many businesses compete for a small amount of land, pushing prices up",
          "There is more space towards the edge, so land value rises steadily outwards",
        ],
        answerIndex: 2,
        explanation:
          "Land value is highest in the CBD and falls outwards. Roads and rail lines meet in the centre, so it is the easiest place for most people to reach; shops and offices compete for that limited land and bid the price up. The graph shows land value **falling**, not rising, towards the edge, so the idea that it rises outwards misreads it.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: ["First describe the line: where is it highest?", "Why would a shop pay more to be in the centre?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q07",
        question: "Why does rural–urban migration often lead to **high natural increase** in cities?",
        options: [
          "Migrants are mostly elderly, which raises the death rate",
          "Migrants are mostly young adults, who are at the age when people start families",
          "Cities have higher death rates than rural areas",
          "Migrants usually move back to their village to have children",
        ],
        answerIndex: 1,
        explanation:
          "People who move for work are mostly aged about 15–35, so they have children after arriving — births rise in the city. Elderly migrants would raise the death rate, which would *lower* natural increase.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: ["Who usually moves to find work — teenagers and young adults, or grandparents?", "What do many people in their twenties and thirties do next?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q08",
        question:
          "UN figures (2018) project that Tokyo will shrink slightly by 2030, while Dhaka will grow quickly. Which is the **best** explanation?",
        options: [
          "Tokyo has run out of land for new buildings",
          "Dhaka's birth rate is lower than Tokyo's",
          "Tokyo is a capital city, and capital cities stop growing",
          "Japan is already mostly urban and its population is ageing, while Bangladesh still has many rural migrants and a young population",
        ],
        answerIndex: 3,
        explanation:
          "Over 90% of Japanese people already live in urban areas and Japan's population is ageing and falling, so there are few new migrants and few births. Bangladesh is still largely rural with a young population, so both migration and natural increase keep Dhaka growing. 'Dhaka's birth rate is lower' is the reverse of the truth, and Dhaka is a capital too.",
        difficulty: "core",
        guideRef: "megacities",
        hints: ["What are the two ways a city grows?", "For each city, ask: are there many rural people left to move, and is the population young or old?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q09",
        question: "Study the bar chart. Which statement is correct?",
        diagram: urbanByCountry,
        options: [
          "India has fewer people living in urban areas than the UK does",
          "Nigeria is more urbanised than China",
          "Japan is 100% urban",
          "More than half of Nigeria's people live in urban areas",
        ],
        answerIndex: 3,
        explanation:
          "Nigeria's bar is at 54%, which is more than half. The trap is India: only 36% of its people are urban, but because India has about 1.4 billion people, that is roughly 500 million urban dwellers — far more than the UK's whole population. A **percentage** is not a **number** of people. China (about 65%) is more urbanised than Nigeria, and Japan is 92%, not 100%.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: ["Read each bar carefully against its value.", "Does the chart tell you the NUMBER of urban people, or the PERCENTAGE?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q10",
        question: "Which of these is an **economic** advantage of living in a city?",
        options: [
          "Cleaner air than in the countryside",
          "A wider choice of jobs and higher average wages",
          "Less traffic congestion",
          "Cheaper housing than in rural areas",
        ],
        answerIndex: 1,
        explanation:
          "Cities concentrate businesses, so there are more and better-paid jobs — an economic benefit. City air is usually *dirtier*, traffic is worse and housing is usually *more* expensive, so the other three are false.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: ["Economic = money and jobs.", "Check whether each statement is actually true of cities."],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q11",
        question:
          "From the 1970s, many people in the UK moved out of large cities to villages and small towns, often commuting back to work. This is an example of…",
        options: ["counter-urbanisation", "urbanisation", "rural–urban migration", "natural increase"],
        answerIndex: 0,
        explanation:
          "Moving from large cities to smaller towns and the countryside is counter-urbanisation. Rural–urban migration is the opposite direction (countryside to city), which drives urbanisation.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: ["Which direction are these people moving?", "Which term means the opposite of urbanisation?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q12",
        question: "About what percentage of the world's people lived in urban areas in 2023?",
        options: ["About 30%", "About 45%", "About 57%", "About 80%"],
        answerIndex: 2,
        explanation:
          "The UN estimates about 57% of the world's people were urban in 2023 — the world passed the 50% mark around 2007–08. About 30% was the figure in 1950, and about 80% is typical of HICs such as the UK, not the whole world.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: ["The world became more than half urban around 2007–08.", "So the answer must be a bit more than 50%."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q13",
        question: "A student says, 'The concentric land-use model describes every city perfectly.' Which is the **strongest** criticism of this claim?",
        options: [
          "The model puts the CBD in the centre",
          "Real cities rarely form neat rings: coasts, rivers, hills, transport routes and government planning all distort the pattern",
          "The model does not include the suburbs",
          "The model only works for cities with more than 10 million people",
        ],
        answerIndex: 1,
        explanation:
          "Models simplify. Real cities are bent out of shape by physical features (a coastline cuts a city in half), by roads and railways (growth stretches along them) and by planning (Singapore built high-density new towns far from the centre). The model does include the suburbs, and it was based on a city (Chicago in the 1920s) of a few million, not a megacity.",
        difficulty: "challenge",
        guideRef: "characteristics-of-cities",
        hints: [
          "A model is a simplification. What does a simplification leave out?",
          "Think of a coastal city — can it have a complete ring around its centre?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q14",
        question:
          "Study the table.\n\n" + megaTable2 + "\n\nWhich city is projected to have the largest **percentage** increase between 2018 and 2030?",
        options: ["Shanghai", "Cairo", "Mumbai", "Lagos"],
        answerIndex: 3,
        explanation:
          "Percentage increase = increase ÷ 2018 value × 100. Lagos: 7.1 ÷ 13.5 × 100 ≈ 53%. Shanghai: 7.3 ÷ 25.6 × 100 ≈ 29%. Cairo ≈ 27%, Mumbai = 23%. Shanghai is the trap — it has the largest increase in **millions** (7.3), but it started from a much bigger base, so its percentage growth is smaller.",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "Work out the increase in millions for each city first.",
          "Now divide each increase by that city's 2018 population.",
          "The biggest increase in millions is not necessarily the biggest percentage.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q15",
        question:
          "A city grows from 2 million to 3 million people in 10 years. Two-thirds of the extra people were born in the city (minus deaths) and one-third were migrants. Which statement is correct?",
        options: [
          "Natural increase added about twice as many people as migration",
          "Migration was the main cause of the city's growth",
          "The growth was caused by counter-urbanisation",
          "Natural increase and migration added the same number of people",
        ],
        answerIndex: 0,
        explanation:
          "The city gained 1 million people: about 667,000 from natural increase and about 333,000 from migration — natural increase added twice as many. Many people assume migration is always the main cause, but in many fast-growing cities natural increase is now the bigger part.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: ["How many extra people altogether?", "Split 1 million into thirds.", "Compare two-thirds with one-third."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q16",
        question:
          "Several neighbouring towns and cities expand outwards over decades until their built-up areas merge into one continuous urban region of several million people. What is this level of the settlement hierarchy called?",
        options: [
          "A hamlet",
          "A city-state",
          "A conurbation",
          "A rural–urban fringe",
        ],
        answerIndex: 2,
        explanation:
          "A **conurbation** sits between a city and a megacity in the settlement hierarchy: it forms when several towns and cities grow and merge into one continuous urban area of millions. Picking 'city-state' is a common slip — a city-state such as Singapore is a single independent country made up of one city, not merged neighbouring towns.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Look at the level between 'city' and 'megacity' in the settlement hierarchy.",
          "Which term specifically describes separate towns and cities merging together?",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q17",
        question:
          "Singapore's CBD is around Raffles Place and Marina Bay, yet planners also built self-contained **HDB new towns** such as Tampines, Jurong and Punggol, each with its own town centre and MRT links. How does this affect how well the Burgess concentric model fits Singapore?",
        options: [
          "It makes Singapore match Burgess's rings perfectly because every new town is a neat circle",
          "It gives Singapore many mini-centres around the island rather than neat concentric rings around one centre",
          "It removes the CBD from Raffles Place and Marina Bay completely",
          "It pushes all residential housing into a single rural–urban fringe",
        ],
        answerIndex: 1,
        explanation:
          "Because planners deliberately spread self-contained HDB new towns (Tampines, Jurong, Punggol) across the island, Singapore works as **many mini-centres** rather than one central ring pattern, so residents do not all need to commute to the CBD. Thinking 'it matches Burgess's rings perfectly' ignores how government planning bends any simplified urban model.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "In the Burgess model, how many main commercial centres does a city have?",
          "If Tampines, Jurong and Punggol each have their own town centre, does Singapore look like one set of rings?",
        ],
        strategy: "Apply a model to a new place",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q18",
        question:
          "Geographers note that pull factors drawing rural migrants to megacities are often **perceived**. What does this mean?",
        options: [
          "Only national censuses can record pull factors",
          "Migrants are legally ordered to move to cities by the government",
          "Pull factors operate only in high-income countries such as the UK",
          "Migrants expect good jobs and homes, but in reality may first face unemployment, informal work or informal housing",
        ],
        answerIndex: 3,
        explanation:
          "'Perceived' means how migrants *imagine* or *expect* city life will be. Many newcomers hope for well-paid formal jobs and decent homes, yet at first find low-paid informal work and informal settlements. Assuming every migrant automatically secures a good job and home is a major misconception.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "What is the difference between what you *expect* and what you *actually* experience?",
          "Think about what many newly arrived migrants find first in a fast-growing city.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q19",
        question:
          "Using its 2018 method, the UN counted about **33** megacities in 2018 and projected about **43** by 2030. What is the projected **percentage increase**, to the nearest whole number?",
        options: ["30%", "23%", "10%", "77%"],
        answerIndex: 0,
        explanation:
          "Percentage increase = (new − old) ÷ old × 100 = (43 − 33) ÷ 33 × 100 = 10 ÷ 33 × 100 ≈ 30.3%, which rounds to **30%**. Getting 23% is the classic exam error of dividing by the *new* value (10 ÷ 43 × 100) instead of the original 2018 figure, while 10% forgets to divide at all.",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "Find the increase first: 43 − 33.",
          "Always divide the change by the ORIGINAL (2018) value, not the 2030 value.",
          "Calculate 10 ÷ 33 × 100 and round to the nearest whole number.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m2-q20",
        question:
          "A city's population grew by **800,000** in one year. Of this growth, **320,000** came from rural–urban migration and the rest came from natural increase. What percentage of the city's growth came from **natural increase**?",
        options: ["32%", "40%", "60%", "48%"],
        answerIndex: 2,
        explanation:
          "First find natural increase: 800,000 − 320,000 = 480,000. Then divide by total growth: 480,000 ÷ 800,000 × 100 = **60%**. Choosing 40% is the classic read-the-question trap — 40% (320,000 ÷ 800,000) is the share from *migration*, not natural increase; 48% wrongly turns 480,000 straight into a percentage without dividing by 800,000.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Subtract migration (320,000) from total growth (800,000) to find natural increase.",
          "Divide natural increase by the total growth (800,000), then multiply by 100.",
        ],
        strategy: "Sense check your answer",
      },
    ],
  },
  // =========================================================================
  {
    id: "cities-megacities-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "cities-megacities-m3-q01",
        question: "Which is the **smallest** type of settlement?",
        options: ["Village", "Hamlet", "Town", "Conurbation"],
        answerIndex: 1,
        explanation:
          "A hamlet is just a few houses, usually with no services at all. A village is larger and has a few basic services such as a shop; a conurbation is several towns and cities that have grown into one another.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: ["It may be just a handful of houses with no shop."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q02",
        question: "In which zone of a city would you most expect to find **newer, larger houses with gardens and garages**?",
        options: ["The CBD", "The inner city", "Old industrial docklands", "The suburbs"],
        answerIndex: 3,
        explanation:
          "The suburbs were built later, further out, where land is cheaper — so houses are larger, with gardens and space for cars. The inner city has older, tightly packed housing because land near the centre was in demand when it was built.",
        difficulty: "warmup",
        guideRef: "characteristics-of-cities",
        hints: ["Where is land cheap enough for big gardens?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q03",
        question: "What is **rural–urban migration**?",
        options: [
          "People moving from the countryside to towns and cities",
          "People moving from cities to the countryside",
          "People moving from one country to another",
          "People moving from one part of a city to another",
        ],
        answerIndex: 0,
        explanation:
          "Rural–urban migration is the move from rural areas (countryside) to urban areas (towns and cities) — the name gives the direction: from rural to urban. City to countryside is counter-urbanisation.",
        difficulty: "warmup",
        guideRef: "causes-of-urbanisation",
        hints: ["Read the name in order: from ___ to ___."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q04",
        question: "Which of these cities is a **megacity**?",
        options: ["Singapore", "Oslo", "Delhi", "Perth"],
        answerIndex: 2,
        explanation:
          "Delhi's urban area had about 28.5 million people in 2018 (UN) — far above the 10 million threshold. Singapore is a big, dense city but has about 6 million people, so it is not a megacity. Oslo and Perth are much smaller.",
        difficulty: "warmup",
        guideRef: "megacities",
        hints: ["A megacity needs 10 million people or more. Singapore has about 6 million."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q05",
        question: "Why are buildings in the CBD usually very **tall**?",
        options: [
          "Planning laws ban low buildings in the CBD",
          "Tall buildings are cheaper to build than low ones",
          "The ground is softer in the city centre",
          "Land is so expensive that firms build upwards to get more floor space from each plot",
        ],
        answerIndex: 3,
        explanation:
          "CBD land is the most expensive in the city, so building upwards makes the most of every square metre. Tall buildings are actually *more* expensive to build per floor — they are only worth it because the land is so valuable.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: ["Think about the price of land in the centre.", "If land is expensive, how do you get more space without buying more land?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q06",
        question: "Study the bar chart of world population. Which statement does it support?",
        diagram: urbanRuralBars,
        options: [
          "The rural population fell between 1950 and 2018",
          "By 2018, more people lived in urban areas than in rural areas",
          "The urban population roughly doubled between 1950 and 2018",
          "In 1950, most people lived in urban areas",
        ],
        answerIndex: 1,
        explanation:
          "In 2018 the urban bar (4.2 billion) is taller than the rural bar (3.4 billion). The rural population actually *grew* (1.8 → 3.4 billion), and the urban population rose about five times (0.8 → 4.2 billion), not two. In 1950 rural (1.8) was much bigger than urban (0.8).",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: ["Read the value on top of each bar.", "Check each statement with the numbers — don't trust it until you have."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q07",
        question: "Farmers in a region start using tractors and harvesting machines. How does this mainly affect migration?",
        options: [
          "It is a pull factor, because machines make the city more attractive",
          "It causes counter-urbanisation",
          "It is a push factor, because fewer farm workers are needed",
          "It increases natural increase in the countryside",
        ],
        answerIndex: 2,
        explanation:
          "Mechanisation means one machine can do the work of many labourers, so farm jobs disappear and workers are pushed to look for work in cities. It happens in the countryside, so it is a push, not a pull, factor.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: ["Where are the machines — in the city or the countryside?", "What happens to farm labourers' jobs?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q08",
        question: "Which is a typical challenge for **fast-growing megacities in lower-income countries**?",
        options: [
          "Many migrants live in informal settlements without proper water supply or sanitation",
          "There are too few people to fill the available jobs",
          "There is a shortage of young workers",
          "Housing in the city centre stands empty",
        ],
        answerIndex: 0,
        explanation:
          "When people arrive faster than homes, pipes and drains can be built, many build their own homes on unused land — informal settlements (slums) often lacking clean water and sanitation. Fast-growing cities have many young people and more workers than formal jobs, so the other options are the reverse.",
        difficulty: "core",
        guideRef: "megacities",
        hints: ["What happens if people arrive faster than the city can build homes?", "Fast-growing cities have lots of young migrants — so which options must be false?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q09",
        question: "Which is the best example of a **social** benefit of city life?",
        options: [
          "Access to hospitals, universities and cultural venues",
          "Higher tax income for the government",
          "Less pollution than in rural areas",
          "Lower land prices",
        ],
        answerIndex: 0,
        explanation:
          "Social benefits are about people's health, education and way of life — hospitals, universities, museums and theatres. Higher tax income is economic; cities usually have *more* pollution and *higher* land prices, so those are false.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: ["Social = people's health, education, culture and community.", "Is each statement even true of cities?"],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q10",
        question: "In most high-income countries (HICs), urbanisation is now **slow**. Why?",
        options: [
          "HICs have banned people from moving into cities",
          "Most cities in HICs are shrinking quickly",
          "Most people in HICs already live in urban areas, so there are few rural people left to move",
          "HIC birth rates are higher than those in LICs",
        ],
        answerIndex: 2,
        explanation:
          "HICs such as the UK and Japan urbanised during and after industrialisation and are now over 80% urban, so the urban share has little room left to rise. HIC birth rates are generally *lower* than those in LICs, not higher.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: ["What percentage of people in the UK or Japan are already urban?", "If almost everyone is already urban, how much more can the share rise?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q11",
        question: "A city has a much larger **sphere of influence** than a village. What does this mean?",
        options: [
          "The city covers a larger area of land",
          "The city has more parks and open spaces",
          "The city has more people per km²",
          "People travel from a much wider surrounding area to use the city's services",
        ],
        answerIndex: 3,
        explanation:
          "The sphere of influence is the area **around** a settlement whose people come to use its services. People will travel a long way for a city's hospital, airport or university, but only a short way for a village shop. It is not about the settlement's own area or density.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: ["'Influence' — over whom?", "How far would you travel to a village shop? To a big hospital?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q12",
        question: "Morning rush-hour traffic jams around a CBD are mainly caused by…",
        options: [
          "people leaving the CBD to shop in the suburbs",
          "many commuters travelling in from the suburbs to work in the same small area",
          "farm vehicles bringing produce into the city",
          "tourists arriving at weekends",
        ],
        answerIndex: 1,
        explanation:
          "Most jobs are concentrated in the small CBD while most people live in the suburbs, so in the morning huge numbers travel inwards at the same time. Shoppers leaving the CBD would be travelling the other way, and weekend tourists don't explain a weekday rush hour.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: ["Where do most people live, and where are most office jobs?", "What happens when they all travel at the same time?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q13",
        question: "A country has 40 million people, and 22 million of them live in urban areas. What percentage of its population is urban?",
        options: ["22%", "45%", "55%", "18%"],
        answerIndex: 2,
        explanation:
          "Urban share = 22 ÷ 40 × 100 = 55%. 45% is the **rural** share (18 ÷ 40), 18% comes from subtracting 22 from 40, and 22% simply copies the number of millions.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: ["Percentage = part ÷ whole × 100.", "Which number is the part and which is the whole?", "22 ÷ 40 = 0.55"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q14",
        question:
          "In the UN's 2018 figures Tokyo was the world's largest urban area, but some newer estimates rank Jakarta or Dhaka higher. What is the **most likely** reason?",
        options: [
          "The newer estimates draw the urban area's boundary in a different way, so different areas and people are counted",
          "Tokyo's population halved after 2018",
          "Jakarta only became a megacity after 2018",
          "The newer estimates count only people under 65",
        ],
        answerIndex: 0,
        explanation:
          "Rankings of the biggest cities depend heavily on where each city's edge is drawn. Using a different, consistent method for every country can add or remove millions of people. Tokyo did not halve (its population changed only slightly), and Jakarta was already counted as a megacity in the UN's 2018 figures.",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "Is it likely that a city of over 30 million changed size dramatically in a few years?",
          "So what else could make the numbers change?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q15",
        question: "Which change would **definitely** increase a country's level of urbanisation?",
        options: [
          "Its urban population grows by 10%",
          "Its rural population grows by 10%",
          "Both its urban and rural populations grow by 10%",
          "Its urban population grows by 10% while its rural population stays the same",
        ],
        answerIndex: 3,
        explanation:
          "Urbanisation is a rise in the urban **share**. If the urban population grows and the rural population stays the same, the share must rise. 'Urban grows by 10%' alone is not enough — if the rural population grows faster, the urban share would fall. If both grow by 10%, the share stays the same.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Urbanisation means the urban SHARE rises.",
          "For each option, ask: could the rural population be growing even faster?",
          "Try numbers: urban 10, rural 10. Apply each change.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q16",
        question:
          "Which combination of factors best explains why **Delhi** regularly suffers some of the world's worst winter smog?",
        options: [
          "Strong sea breezes blowing salt spray inland from the ocean",
          "Vehicle exhaust, industry, construction dust and crop burning in neighbouring states trapped by still winter air",
          "Melting mountain glaciers flooding central streets each December",
          "High CBD rents forcing every resident to commute by bicycle",
        ],
        answerIndex: 1,
        explanation:
          "Delhi's severe winter smog comes from vehicle exhaust, industry, construction dust and crop burning in neighbouring states building up in still winter air, harming breathing and causing asthma. Mentioning sea breezes is factually wrong because Delhi is far inland, and cycling reduces rather than causes smog.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Think of the human sources of air pollution in and around a huge Indian megacity.",
          "Why is the smog especially severe during winter rather than windy weather?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q17",
        question:
          "As a megacity grows, it attracts more companies, which create more jobs, which draw in more migrants, who in turn attract still more businesses. What do geographers call this self-reinforcing cycle?",
        options: [
          "Counter-urbanisation",
          "Natural increase",
          "Cumulative causation",
          "Urban regeneration",
        ],
        answerIndex: 2,
        explanation:
          "**Cumulative causation** is the positive feedback loop where growth feeds further growth — businesses, jobs and migrants continually attract one another. Confusing it with 'urban regeneration' is a common slip: regeneration is rebuilding run-down inner-city areas rather than a self-fuelling growth spiral.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Think of a word related to 'accumulate' — growth piling on top of growth.",
          "Notice that one cause triggers an effect that becomes the next cause.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q18",
        question:
          "**St Davids** in Wales has fewer than 2,000 residents yet is officially a city, while **Denmark** counts clusters of 200 people as 'urban' and **Japan** requires tens of thousands for city status. What does this show?",
        options: [
          "Each country sets its own rules or historic status for 'urban' and 'city', so there is no single world-wide definition",
          "Any settlement with a shop and a primary school is automatically a city everywhere",
          "European settlements are always counted using higher population thresholds than Asian ones",
          "Geographers classify cities strictly by land area rather than population or services",
        ],
        answerIndex: 0,
        explanation:
          "There is no universal population cut-off for 'urban' or 'city': countries set very different rules (Denmark 200 vs Japan tens of thousands), and some grant official city status for historical or royal reasons (St Davids in Wales). Assuming a single global number defines a city everywhere is a classic misconception.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Compare the numbers for Denmark, St Davids and Japan — do they agree?",
          "Why is tiny St Davids officially called a city in the UK?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q19",
        question:
          "Suppose that from tomorrow nobody else moved from rural Bangladesh into **Dhaka**. What would most likely happen to Dhaka's population over the next ten years?",
        options: [
          "It would immediately stop growing because migration is the only cause of urban growth",
          "It would shrink to half its size as buildings emptied",
          "It would stay fixed at its exact 2018 population",
          "It would keep growing through natural increase, because its many young adults have far more births than deaths",
        ],
        answerIndex: 3,
        explanation:
          "Even without new arrivals, Dhaka's young population (including young adult migrants who already moved there) would keep having children, so births would greatly exceed deaths (**natural increase**). Picking 'immediately stop growing' is the common misconception that cities grow *only* through migration.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Name the *second* way a city's population grows besides migration.",
          "Think about the age of most people already living in Dhaka.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m3-q20",
        question:
          "According to **UN-Habitat** estimates, roughly how many people worldwide live in slums or informal settlements, and what best describes an informal settlement?",
        options: [
          "About 10 million people, living in planned suburban estates with gardens",
          "Over 1 billion people, living in housing built without legal permission that often lacks clean water, sanitation and secure tenure",
          "About 50 million people, living in converted inner-city factories",
          "Over 4 billion people, covering every resident of the world's megacities",
        ],
        answerIndex: 1,
        explanation:
          "UN-Habitat estimates that **over 1 billion people** worldwide live in slums or informal settlements — areas built without legal permission that often lack clean water, sanitation and secure tenure. Assuming 'over 4 billion' wrongly equates *all* urban dwellers with slum residents, while 10 million greatly underestimates the global scale.",
        difficulty: "challenge",
        guideRef: "characteristics-of-cities",
        hints: [
          "Think of the global UN-Habitat figure for people in slums — it is far larger than a single megacity.",
          "What makes housing 'informal' rather than formal?",
        ],
      },
    ],
  },
  // =========================================================================
  {
    id: "cities-megacities-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "cities-megacities-m4-q01",
        question:
          "Which pair of services would you normally expect to find **only** at the top of the settlement hierarchy (in a large city or megacity) rather than in a village?",
        options: [
          "A post box and a small corner shop",
          "A primary school and a village hall",
          "A stock exchange and an international airport",
          "A single bus stop and a local bakery",
        ],
        answerIndex: 2,
        explanation:
          "A **stock exchange** and an **international airport** are very high-order services needing millions of users and global links, so they appear at the top of the hierarchy (megacities and major cities). A primary school or corner shop are low-order services with a small threshold population, typical of villages.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: ["Which services need millions of customers and global connections to operate?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q02",
        question:
          "Who proposed the classic concentric-ring model of urban land use in **1925**, and which city was it based on?",
        options: [
          "Ernest Burgess, based on studying Chicago",
          "UN demographers, based on studying Tokyo",
          "Singapore planners, based on studying Marina Bay",
          "British surveyors, based on studying St Davids",
        ],
        answerIndex: 0,
        explanation:
          "In **1925**, sociologist **Ernest Burgess** suggested from studying **Chicago** that cities grow outwards in concentric rings. Confusing it with Singapore or Tokyo misses why the model is an older simplification from 1920s North America rather than a modern map of every city.",
        difficulty: "warmup",
        guideRef: "characteristics-of-cities",
        hints: ["The concentric-ring model is often named after this 1920s sociologist."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q03",
        question:
          "Using its 2018 method, roughly how many **megacities** did the UN count worldwide in **2018**?",
        options: ["About 10", "About 20", "About 68", "About 33"],
        answerIndex: 3,
        explanation:
          "Using its 2018 method, the UN counted about **33** megacities in 2018 (up from about 10 in 1990, with about 43 projected by 2030). Picking 'about 10' gives the 1990 figure, 'about 20' is roughly the number in Asia alone, and 'about 68' confuses megacity count with the UN's projected 2050 global urban percentage (68%).",
        difficulty: "warmup",
        guideRef: "megacities",
        hints: ["There were about 10 in 1990 and roughly 20 in Asia alone by 2018 — so the world total in 2018 must be bigger than 20."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q04",
        question:
          "Which of these is a **pull** factor that encourages rural families to move into a city?",
        options: [
          "Worn-out soil producing smaller harvests on the family farm",
          "Reliable electricity, piped water and clinics in the city",
          "Severe floods washing away village homes and livestock",
          "New harvesting machines leaving seasonal farm labourers out of work",
        ],
        answerIndex: 1,
        explanation:
          "Electricity, piped water and clinics are attractions of the **destination** (the city), making them **pull** factors. Worn-out soil, floods and farm mechanisation are all problems driving people out of rural areas — push factors.",
        difficulty: "warmup",
        guideRef: "causes-of-urbanisation",
        hints: ["Ask which option describes something attractive in the city rather than a hardship in the countryside."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q05",
        question:
          "Why is the **settlement hierarchy** drawn in the shape of a **pyramid**?",
        options: [
          "Because large cities are always built on hills higher than villages",
          "Because hamlets provide a wider range of high-order services than cities",
          "Because there are many small settlements at the base and far fewer large ones at each step up",
          "Because population density gets lower as you move from a hamlet to a megacity",
        ],
        answerIndex: 2,
        explanation:
          "The width of the pyramid shows the **number of settlements** at each level: there are huge numbers of hamlets and villages (broad base), but only enough people to support a few huge cities and megacities (narrow tip). Thinking hamlets have more services reverses how threshold populations work.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "What does the width of each layer in the settlement hierarchy diagram represent?",
          "Compare how many villages exist in a country with how many megacities exist.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q06",
        question:
          "As you travel outwards from the CBD towards the rural–urban fringe in the Burgess-style model, which combination of changes occurs?",
        options: [
          "Land values rise and green space decreases",
          "Buildings get older and housing density rises",
          "Land values rise and buildings get much taller",
          "Land values and building density fall, buildings get newer, and green space increases",
        ],
        answerIndex: 3,
        explanation:
          "Moving outwards from the CBD, land is less accessible so **land values and building density fall**; because cities grew outwards over time, **buildings get newer** and **green space increases** (gardens, parks, farmland). Saying buildings get older outwards forgets that the inner city near the centre was built first.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Check each variable as you leave the CBD: land price, density, building age and green space.",
          "Remember that cities expand outwards over time, so the newest estates sit near the edge.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q07",
        question:
          "Which group lists **only** African megacities?",
        options: [
          "Cairo, Lagos and Kinshasa",
          "Mumbai, Dhaka and Karachi",
          "São Paulo, Mexico City and Buenos Aires",
          "Tokyo, Manila and Jakarta",
        ],
        answerIndex: 0,
        explanation:
          "**Cairo** (Egypt), **Lagos** (Nigeria) and **Kinshasa** (DR Congo) are all African megacities. Mumbai, Dhaka and Karachi are in South Asia; São Paulo, Mexico City and Buenos Aires are in Latin America; and Tokyo, Manila and Jakarta are in East and Southeast Asia.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Check the country for each city in the list.",
          "Which list includes cities in Egypt, Nigeria and the DR Congo?",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q08",
        question:
          "A young farmer wants to move from a poor rural district to a distant megacity for work, but cannot afford the travel fare and does not want to leave elderly parents behind. How would a geographer classify these barriers?",
        options: [
          "Pull factors attracting the farmer to the city",
          "Obstacles between the rural area and the city that can prevent migration",
          "Examples of counter-urbanisation",
          "Examples of natural increase",
        ],
        answerIndex: 1,
        explanation:
          "Migration is a decision where people weigh push and pull factors against **obstacles in between** — such as the cost of the journey and leaving home, family or land behind. Calling them pull factors is the reverse of their role, because they hold people back rather than attracting them to the city.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Do travel costs and leaving family encourage the move, or get in the way of it?",
          "Recall what lies between the rural box and the city box on a push–pull diagram.",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q09",
        question:
          "Country M has **18 million** people living in urban areas and **42 million** living in rural areas. What percentage of Country M's population is urban?",
        options: ["43%", "18%", "70%", "30%"],
        answerIndex: 3,
        explanation:
          "First find the **total** population: 18 + 42 = 60 million. Then calculate % urban = 18 ÷ 60 × 100 = **30%**. Getting 43% is the classic trap of dividing urban by rural (18 ÷ 42 × 100) instead of by the total population, while 70% gives the *rural* share (42 ÷ 60 × 100).",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Add urban and rural populations together first to find the total population.",
          "Use % urban = urban ÷ total × 100.",
        ],
        strategy: "Sense check your answer",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q10",
        question:
          "Why can dense cities such as **Singapore** (MRT) and **Tokyo** (rail network) run frequent, efficient public transport systems that rural villages cannot?",
        options: [
          "Rural areas are always too mountainous for railway tracks",
          "Land for train stations is cheaper in dense cities than in the countryside",
          "A high concentration of passengers along busy routes provides enough fares and demand to support frequent trains",
          "Residents of dense cities are banned from owning private cars",
        ],
        answerIndex: 2,
        explanation:
          "High population density puts huge numbers of passengers close to stations and routes, meeting the threshold needed to run frequent, efficient mass transit like Singapore's MRT or Tokyo's rail network. Claiming city station land is cheaper is backwards — urban land is far *more* expensive.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Think about how many riders live near each train station in a city versus a village.",
          "Connect dense populations with the idea of a service needing enough customers.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q11",
        question:
          "Study the table.\n\n" +
          topNineTable +
          "\n\nHow many more people lived in **Delhi** than in **Mumbai** in 2018 (UN estimates)?",
        options: [
          "About 8.5 million",
          "About 9.0 million",
          "About 17.5 million",
          "About 48.5 million",
        ],
        answerIndex: 0,
        explanation:
          "Delhi was estimated at 28.5 million and Mumbai at 20.0 million, so 28.5 − 20.0 = **about 8.5 million** more people. Getting 9.0 million subtracts Delhi from Tokyo (37.5 − 28.5), 17.5 million compares Tokyo with Mumbai, and 48.5 million adds the two cities instead of finding the difference.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Locate both Indian cities in the table and read their 2018 figures carefully.",
          "Subtract Mumbai's population from Delhi's population.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q12",
        question:
          "Unlike India or Nigeria, **Singapore** does not grow through rural–urban migration. Why, and how does its population change instead?",
        options: [
          "Rural–urban migration is banned by law, so Singapore grows only through counter-urbanisation",
          "Singapore is a 100% urban city-state with no countryside to migrate from, so it changes through natural increase and international migration",
          "Singapore's population stopped changing altogether once it reached 6 million",
          "All of Singapore's population growth comes from farmers moving off Pulau Ubin",
        ],
        answerIndex: 1,
        explanation:
          "Because Singapore is a **city-state** (100% urban) with no rural hinterland inside the country to migrate from, its population changes through **natural increase** and **international migration** instead. Suggesting counter-urbanisation is wrong because counter-urbanisation moves people *out* of cities into countryside.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Does Singapore have a countryside inside its borders for internal migrants to leave?",
          "If people cannot move from rural Singapore, what two other ways can its population change?",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q13",
        question:
          "Two kilometres from a city centre, a student records old closely packed terraces beside a disused brick factory that is being converted into modern apartments. What process is taking place at the factory site?",
        options: [
          "Counter-urbanisation",
          "Urban heat island formation",
          "Rural–urban fringe expansion",
          "Inner-city regeneration",
        ],
        answerIndex: 3,
        explanation:
          "Old dense housing and former factories sit in the **inner city** (around the CBD); converting a disused factory into modern flats is **inner-city regeneration** — renewing run-down older urban areas. Picking 'rural–urban fringe expansion' puts the change at the wrong end of the transect (the outer edge, not 2 km from the CBD).",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Which zone of the city lies just outside the CBD and contains old factories?",
          "What term describes improving and reusing run-down inner-city buildings?",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q14",
        question:
          "Four students write a sentence in an exam quoting Delhi's population. Which sentence follows **best geographical practice**?",
        options: [
          "UN 2018 estimates put Delhi's urban agglomeration at about 28.5 million people.",
          "Delhi has an exact population of 28,500,000 people.",
          "Delhi is definitely the largest city on Earth by every measurement.",
          "Delhi has had 28 million people every year since 1990.",
        ],
        answerIndex: 0,
        explanation:
          "City populations constantly change and depend on where boundaries are drawn, so examiners expect you to say **'about'** and quote both the **source** and the **year** (UN 2018 estimates). Writing an exact figure with no year or source is a classic exam mistake, and claiming one city is 'definitely' the largest ignores boundary differences (e.g. UN 2025 putting Jakarta first).",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Recall the three things you should always include when quoting a city's population in an exam.",
          "Can any city population be known to the exact single person with no date?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q15",
        question:
          "During which historical period did high-income countries such as the **United Kingdom** experience their main wave of rapid urbanisation?",
        options: [
          "After the COVID-19 pandemic in the 2020s",
          "Between 1990 and 2018",
          "Mainly in the 19th century, during and after the Industrial Revolution",
          "Before 1600, when almost everyone worked in farming",
        ],
        answerIndex: 2,
        explanation:
          "HICs such as the UK urbanised early — mainly in the **19th century** during and after the **Industrial Revolution**, when factories pulled workers into towns and cities. Confusing this with 1990–2018 mixes up HIC history with the recent megacity boom in Asia and Africa.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Think about when steam factories and railways drew rural workers into British industrial cities.",
          "In the 2020s, the UK was already about 84% urban — so its main wave happened much earlier.",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q16",
        question:
          "The UN projects that about **68%** of the world's population will live in urban areas by 2050, compared with about **57%** in 2023. How much higher is the 2050 projection than the 2023 share?",
        options: [
          "About 19 percentage points higher",
          "About 11 percentage points higher",
          "About 38 percentage points higher",
          "About 11% higher",
        ],
        answerIndex: 1,
        explanation:
          "Subtracting two percentages gives **percentage points**: 68 − 57 = **11 percentage points**. Writing '11% higher' uses the wrong unit (as a relative % increase it is 11 ÷ 57 × 100 ≈ 19%, not 11%), while 38 percentage points compares 2050 with 1950 (68 − 30) instead of 2023.",
        difficulty: "challenge",
        guideRef: "what-is-a-city",
        hints: [
          "Subtract 57 from 68.",
          "Be careful with the unit: subtracting two percentages gives percentage points, NOT '%'.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q17",
        question:
          "Why are new **airports, business parks and out-of-town retail parks** usually built in the **rural–urban fringe** rather than in the CBD?",
        options: [
          "They require huge areas of flat, cheaper land that would be unavailable or far too expensive in the CBD",
          "Land values are highest in the rural–urban fringe, so firms make higher profits there",
          "The rural–urban fringe has the highest population density in the entire city",
          "Planning rules prohibit shops and offices from operating in the CBD",
        ],
        answerIndex: 0,
        explanation:
          "Airports, retail parks and business parks are land-hungry uses that need wide plots for runways, warehouses and car parks. Land in the **rural–urban fringe** is far cheaper and more open than in the packed CBD. Saying fringe land values are highest reverses the urban land-value gradient.",
        difficulty: "challenge",
        guideRef: "characteristics-of-cities",
        hints: [
          "Compare how much land an airport or retail park needs with the cost of 1 m² in the CBD.",
          "Where in the urban model is open, relatively cheap land still available?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q18",
        question:
          "A newer UN report (**2025**) ranked **Jakarta** first (roughly 40 million people), **Dhaka** second and **Tokyo** third, whereas the UN's **2018** list ranked Tokyo first (about 37.5 million). Which conclusion is most accurate?",
        options: [
          "The 2018 UN report contained a major counting mistake and cannot be used",
          "Tokyo lost more than 20 million residents in just seven years",
          "Jakarta did not pass 10 million people until 2025",
          "Neither list is 'wrong' — the 2025 report draws city boundaries using a different, more consistent method, which changes totals and rankings",
        ],
        answerIndex: 3,
        explanation:
          "City rankings depend heavily on **where boundaries are drawn**. The 2025 UN report used a different, more consistent boundary definition across countries, putting Jakarta (~40 million) and Dhaka ahead of Tokyo. Neither list is wrong; claiming Tokyo lost 20 million people or that one report blundered ignores how boundary definitions shift totals.",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "Can a city of 37 million really lose half its people in seven years?",
          "What changes when two UN reports use different rules for where a city ends?",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q19",
        question:
          "Study the table.\n\n" +
          countryUrban2023Table +
          "\n\nHow many percentage points higher is the UK's urban share than Niger's, and what does this suggest about future urbanisation?",
        options: [
          "67 percentage points; the UK's urban share will now rise much faster than Niger's",
          "67 percentage points; Niger has far more rural people left, so its urban share can rise much faster than the UK's",
          "47 percentage points; both countries are already more than half urban",
          "67%; Niger has already completed its urbanisation",
        ],
        answerIndex: 1,
        explanation:
          "84 − 17 = **67 percentage points**. Because the UK is already 84% urban, its urban share can rise only slowly, whereas Niger (17% urban, 83% rural) starts from a low base with a huge rural population, so its urban share has room to rise much faster. Writing '67%' uses the wrong unit, and predicting faster UK urbanisation confuses high *level* with high *rate* of urbanisation.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Subtract Niger's percentage (17%) from the UK's (84%) and check the unit.",
          "Which country still has over four-fifths of its people living in rural areas?",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m4-q20",
        question:
          "In many lower-income cities, wealthy families live near the centre while the poorest newcomers live in informal settlements on the outer edge — partly reversing the Burgess model. Which is the **best** explanation?",
        options: [
          "The outer edge always has the highest land prices and fastest underground trains",
          "Poor migrants choose the outer edge because they enjoy long daily commutes",
          "Wealthy residents pay high central prices to stay close to jobs, services and transport, while poor newcomers settle on cheaper or unused land at the edge",
          "City governments ban houses from being built anywhere near the centre",
        ],
        answerIndex: 2,
        explanation:
          "Where roads are congested and public transport is limited, staying near the centre saves hours and gives access to jobs and piped services — so wealthy households outbid others for central land, pushing low-income newcomers onto cheaper or unused peripheral land. Saying the edge has the highest land prices contradicts how urban land values work.",
        difficulty: "challenge",
        guideRef: "characteristics-of-cities",
        hints: [
          "In a lower-income city with slow, congested transport, who benefits most from living close to jobs and services?",
          "Where can newcomers with very little money find open space to build shelters?",
        ],
        strategy: "Apply a model to a new place",
      },
    ],
  },
  // =========================================================================
  {
    id: "cities-megacities-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "cities-megacities-m5-q01",
        question:
          "Which set of services is most typical of a **village** in the settlement hierarchy?",
        options: [
          "A stock exchange, a university and an international airport",
          "A primary school, a small shop and a place of worship",
          "Usually no services at all, perhaps only a post box",
          "Department stores, a specialist hospital and several banks",
        ],
        answerIndex: 1,
        explanation:
          "A **village** (hundreds of people) typically supports basic low-order services such as a primary school, a small shop and a place of worship. Having no services at all (perhaps a post box) describes a smaller **hamlet**, while hospitals, universities and stock exchanges belong to cities and megacities.",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: ["A village sits just above a hamlet and below a town — think of everyday local services."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q02",
        question:
          "Which statement about the **Central Business District (CBD)** is accurate?",
        options: [
          "It is the zone where most of the city's families live in houses with gardens",
          "It has the cheapest land per square metre in the city",
          "It sits on the outer edge of the city next to open farmland",
          "It is the commercial heart packed with offices, banks and large shops, with very few homes",
        ],
        answerIndex: 3,
        explanation:
          "The **CBD** is the commercial centre with offices, shops, banks, tall buildings and the highest land values — and **very few homes**, because ordinary housing cannot compete with commercial rents. Describing the CBD as where most residents live is a very common exam mistake.",
        difficulty: "warmup",
        guideRef: "characteristics-of-cities",
        hints: ["Remember what 'Business District' tells you about who can afford CBD land."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q03",
        question:
          "Which pair of cities are both examples of **slow-growing megacities in high-income countries (HICs)**?",
        options: [
          "Tokyo and New York",
          "Dhaka and Kinshasa",
          "Lagos and Delhi",
          "London and Singapore",
        ],
        answerIndex: 0,
        explanation:
          "**Tokyo** and **New York** (like Osaka) are HIC megacities that grew mainly in the 20th century and now grow slowly or stall. Picking 'London and Singapore' is a clever trap — both are HIC world cities, but with about 9 million and 6 million people respectively, **neither is a megacity**! Dhaka, Kinshasa, Lagos and Delhi are fast-growing LIC/NEE megacities.",
        difficulty: "warmup",
        guideRef: "megacities",
        hints: ["Check TWO conditions: both cities must be in HICs AND both must have 10 million+ people."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q04",
        question:
          "Which change in the 2020s gave an extra boost to **counter-urbanisation** in high-income countries such as the UK?",
        options: [
          "A sudden rise in rural crop failures across Britain",
          "The closing of all motorways around big cities",
          "The spread of remote working from home after the COVID-19 pandemic",
          "A ban on building houses outside city centres",
        ],
        answerIndex: 2,
        explanation:
          "Remote working grew sharply after the **COVID-19 pandemic**, allowing office workers with fast broadband to move out of pricey, congested cities into smaller towns and villages without commuting every day. Rural crop failures are a push factor for *rural–urban* migration, the opposite direction.",
        difficulty: "warmup",
        guideRef: "causes-of-urbanisation",
        hints: ["What major change in how people do office jobs happened after 2020?"],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q05",
        question:
          "People rarely travel more than a few kilometres to buy bread, yet they may travel 80 km to reach a specialist hospital or university. Why?",
        options: [
          "High-order services need a huge threshold population, so there are only a few of them in large cities, giving them a wide sphere of influence",
          "Small food shops are always located at the rural–urban fringe",
          "Universities and hospitals are low-order services found in every village",
          "Shoppers prefer travelling long distances whenever they buy everyday items",
        ],
        answerIndex: 0,
        explanation:
          "A specialist hospital or university is a **high-order service** requiring hundreds of thousands of people (**threshold population**) to stay open. Because only large settlements can support them, there are few of them and people travel far to reach them — creating a wide **sphere of influence**. Calling universities 'low-order services' swaps high-order and low-order definitions.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Compare the threshold population of a small local shop with that of a university.",
          "If only a few big cities have a specialist hospital, how far must patients travel?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q06",
        question:
          "Severe traffic jams delay delivery lorries and cause commuters to waste fuel and hours of working time every week. Using the **SEE** framework, how is this impact best classified?",
        options: [
          "Mainly a social benefit",
          "Mainly an economic challenge",
          "Mainly an environmental benefit",
          "Mainly a rural push factor",
        ],
        answerIndex: 1,
        explanation:
          "Wasted fuel, late deliveries and lost working hours cost businesses and workers money, making this an **economic challenge** (while exhaust fumes from the same jams create an *environmental* challenge). Calling congestion a 'benefit' misses that delays harm productivity, and calling it a 'rural push factor' puts a city problem in the countryside.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Use SEE: Social, Economic, Environmental.",
          "Does losing fuel, deliveries and working hours mainly affect money and business?",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q07",
        question:
          "**Dhaka** in Bangladesh is one of the world's fastest-growing megacities. Which combination of factors from geographical case studies best explains why so many rural migrants move there?",
        options: [
          "Generous farm subsidies in the countryside and empty apartments in Dhaka",
          "Freezing winters in rural villages and winter-sports jobs in Dhaka",
          "An ageing rural population and closing factories in Dhaka",
          "Floods, river erosion and rural poverty pushing people out, and garment industry jobs pulling them in",
        ],
        answerIndex: 3,
        explanation:
          "Rural Bangladeshis are pushed off farmland by **floods, river erosion and rural poverty**, and pulled to Dhaka by jobs in its huge **garment industry** (as well as informal work). Claiming Bangladesh has an ageing population confuses it with an HIC like Japan.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Separate the rural hazards in Bangladesh (push) from Dhaka's main factory sector (pull).",
          "Bangladesh is a low-lying river delta country with a young population.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q08",
        question:
          "A student writes: *'High rents in the city are a push factor causing rural–urban migration.'* Why is this statement mistaken?",
        options: [
          "High city rents are actually a pull factor attracting poorer migrants",
          "Rents in big cities are always cheaper than housing in rural villages",
          "Push factors belong to the place people are leaving (rural areas), whereas high city rents are a disadvantage of the destination",
          "Housing costs never influence migration decisions",
        ],
        answerIndex: 2,
        explanation:
          "**Push factors** drive people away from the place they are *leaving* — in rural–urban migration, that means problems in the **countryside**, not in the city. High city rents are a drawback of the destination (which could even discourage migrants or push existing city dwellers into counter-urbanisation). Putting a push factor in the destination is a frequent exam mistake.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Where are migrants *leaving* during rural–urban migration?",
          "Remember: PUSH = problems where you are; PULL = attractions where you are going.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q09",
        question:
          "Country B has **25 million** people altogether, and **15 million** of them live in towns and cities. A student calculates `25 ÷ 15 × 100 = 167%`. What mistake did the student make, and what is the correct percentage urban?",
        options: [
          "They forgot to multiply by 100; the correct answer is 1.67%",
          "They divided total population by urban population instead of urban by total; the correct answer is 60%",
          "They divided by the rural population instead of the total; the correct answer is 40%",
          "They subtracted instead of dividing; the correct answer is 10%",
        ],
        answerIndex: 1,
        explanation:
          "The formula is `% urban = urban ÷ total × 100`, with **urban on top**: `15 ÷ 25 × 100 = 60%`. Putting total on top gives an impossible 167% (more than 100% of the population!) — a classic upside-down division error that a quick sense check catches immediately. Getting 40% calculates the *rural* percentage (10 ÷ 25 × 100).",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Can more than 100% of a country's people live in cities?",
          "Put the urban population (15) on top and the total population (25) on the bottom.",
        ],
        strategy: "Sense check your answer",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q10",
        question:
          "In many fast-growing cities, luxury high-rise apartments with private security sit directly beside overcrowded informal settlements without piped water. Which urban challenge does this directly illustrate?",
        options: [
          "Inequality",
          "Counter-urbanisation",
          "The urban heat island",
          "Cumulative causation",
        ],
        answerIndex: 0,
        explanation:
          "Very rich and very poor neighbourhoods sitting side by side is a striking example of urban **inequality**. Confusing it with 'cumulative causation' misses the focus: cumulative causation explains why businesses and migrants cluster, whereas inequality describes the sharp gap in wealth and living standards.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Focus on the stark contrast between very wealthy and very poor residents living next door.",
          "Which key challenge of city life names the gap between rich and poor?",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q11",
        question:
          "Using its 2018 method, the UN counted about **33** megacities worldwide, and roughly **20** of them were in Asia. Approximately what **percentage** of the world's megacities were in Asia in 2018?",
        options: ["About 20%", "About 33%", "About 61%", "About 80%"],
        answerIndex: 2,
        explanation:
          "Share in Asia = 20 ÷ 33 × 100 = 60.6%, which rounds to **about 61%** (just over three-fifths). Picking 'about 20%' simply reads the raw count of 20 Asian megacities as if it were already a percentage, while 33% copies the world total instead of dividing.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Use part ÷ whole × 100.",
          "20 is more than half of 33 — so the percentage must be above 50%.",
        ],
        strategy: "Sense check your answer",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q12",
        question:
          "Study the table.\n\n" +
          countryUrban2023Table +
          "\n\nWhich statement is supported by these approximate 2023 figures?",
        options: [
          "More than half of India's population already lives in towns and cities",
          "China is more urbanised than Japan",
          "Niger has already passed the 50% urban milestone",
          "More than four-fifths of Niger's population still lives in rural areas, whereas over nine-tenths of Japan's lives in urban areas",
        ],
        answerIndex: 3,
        explanation:
          "Niger is 17% urban, meaning **83%** (more than four-fifths, 80%) is still rural; Japan is **92%** urban (over nine-tenths, 90%). India (36%) is still below half urban, China (65%) is less urbanised than Japan (92%), and Niger (17%) is far below 50%.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Subtract Niger's urban share (17%) from 100% to find its rural share.",
          "Check every statement directly against the percentages in the table.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q13",
        question:
          "A student walks along a transect across a city following the Burgess-style model. Which observation would be **most surprising** to record inside the **suburbs**?",
        options: [
          "Two-storey semi-detached houses with front and back gardens",
          "Dense clusters of 40-storey bank headquarters with almost no homes",
          "Public parks and quieter residential roads",
          "Commuters setting off towards the CBD on weekday mornings",
        ],
        answerIndex: 1,
        explanation:
          "Dense clusters of 40-storey bank headquarters with almost no homes belong in the **CBD** at the city centre, where land values are highest — not in the lower-density residential **suburbs**. Houses with gardens, parks and commuters are all hallmark features of the suburbs.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Remember what kind of buildings are typical in the suburbs versus the CBD.",
          "Three of the observations fit quiet, outer residential zones; which one belongs in the commercial centre?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q14",
        question:
          "According to the UN's **2018 projections**, around which year was fast-growing **Delhi** expected to overtake **Tokyo** as the world's largest urban agglomeration?",
        options: ["Around 1990", "Around 2007", "Around 2028", "Around 2050"],
        answerIndex: 2,
        explanation:
          "The UN's 2018 projections expected Delhi (growing rapidly from 28.5 million in 2018 to a projected 38.9 million in 2030) to overtake slowly shrinking Tokyo around **2028**. Choosing 2007 mixes up Delhi overtaking Tokyo with the world passing 50% urban (2007–2008), while 2050 is the UN's 68% global urban projection.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "In 2018 Tokyo (37.5M) was still ahead of Delhi (28.5M), and by 2030 Delhi (38.9M) was projected to pass Tokyo (36.6M).",
          "So the crossover year must fall between 2018 and 2030.",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q15",
        question:
          "In **counter-urbanisation**, a family leaves a crowded, polluted city with sky-high house prices to move to a quieter village with fast broadband. In *this* move, how are city congestion and high city house prices classified?",
        options: [
          "Push factors, because they drive the family away from the city they are leaving",
          "Pull factors, because they relate to the city rather than the village",
          "Natural increase, because the family is relocating together",
          "Urbanisation, because city house prices are going up",
        ],
        answerIndex: 0,
        explanation:
          "A **push factor** always belongs to the place people are *leaving*. In counter-urbanisation people leave the city, so high city house prices, congestion and pollution act as push factors (while quiet countryside and broadband act as pull factors). Labelling them 'pull factors' just because they are in a city is a mechanical rule-memorisation trap.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Ask: which place is the family LEAVING in counter-urbanisation?",
          "Problems in the place you leave are always push factors — even if that place is a city!",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q16",
        question:
          "Country N has a total population of **80 million**, and **65%** of its people live in urban areas. How many million people live in **rural** areas?",
        options: ["52 million", "35 million", "65 million", "28 million"],
        answerIndex: 3,
        explanation:
          "If 65% of people are urban, then `100% − 65% = 35%` are **rural**. `35% of 80 million = 0.35 × 80 = 28 million`. Picking 52 million (`0.65 × 80`) is the classic read-carefully trap — that is the *urban* population, not the rural one, while 35 million copies the rural percentage without multiplying by 80 million.",
        difficulty: "challenge",
        guideRef: "what-is-a-city",
        hints: [
          "Find the percentage of people who live in RURAL areas first (100% − 65%).",
          "Now calculate 35% of 80 million (or find 65% of 80 million and subtract from 80).",
        ],
        strategy: "Sense check your answer",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q17",
        question:
          "Using its 2018 method, the UN counted about **10** megacities in 1990, about **33** in 2018, and projected about **43** by 2030. Which statement accurately describes the 1990–2030 change?",
        options: [
          "The count rose by 23% between 1990 and 2018, and by 10% between 2018 and 2030",
          "The count doubled between 1990 and 2018, then fell slightly towards 2030",
          "Between 1990 and 2018 the count more than tripled — a 230% increase — adding 23 megacities, with a further 10 projected by 2030",
          "Between 1990 and 2018 the count rose by about 70%, because 23 divided by 33 is 0.70",
        ],
        answerIndex: 2,
        explanation:
          "From 1990 to 2018 the count rose by 23 megacities (`33 − 10`), and dividing by the **old** 1990 figure gives `23 ÷ 10 × 100 = 230%` (more than tripling, since tripling is +200%), followed by 10 more projected by 2030. Calling it '23%' treats the raw addition as a percentage, while '70%' is the classic exam trap of dividing by the *new* value (33) instead of the original 1990 value (10).",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "Calculate `(33 − 10) ÷ 10 × 100` — remember to divide by the ORIGINAL 1990 value.",
          "Sense check: doubling is +100% and tripling is +200%, so moving from 10 to 33 must exceed 200%.",
        ],
        strategy: "Sense check your answer",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q18",
        question:
          "Why is the **urban heat island** effect usually most noticeable at **night**?",
        options: [
          "Concrete, tarmac and buildings absorb heat during the day and release it slowly after sunset, while rural soil and vegetation cool down faster",
          "City streetlights give off more heat than midday sunshine",
          "Traffic and factories operate only between midnight and sunrise",
          "Cities are always located closer to the Equator than the countryside around them",
        ],
        answerIndex: 0,
        explanation:
          "Urban materials such as concrete, tarmac and glass store heat all day and release it slowly at night (alongside heat from traffic and buildings), whereas open rural fields and trees lose heat rapidly after dark — widening the night-time temperature gap. Claiming traffic runs only at night or streetlights beat the sun is unrealistic.",
        difficulty: "challenge",
        guideRef: "characteristics-of-cities",
        hints: [
          "Compare how quickly a concrete car park cools after sunset with how quickly a grassy field cools.",
          "Think about stored daytime heat being released slowly at night.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q19",
        question:
          "Study the data for Country Q.\n\n| Year | Urban population (millions) | Rural population (millions) |\n|---|---|---|\n| 2000 | 40 | 10 |\n| 2020 | 38 | 12 |\n\nWhat happened to Country Q's **urban share** between 2000 and 2020?",
        options: [
          "It stayed at 80%, because total population stayed at 50 million",
          "It rose from 76% to 80%, showing rapid urbanisation",
          "It fell by 2 percentage points, from 80% to 78%",
          "It fell by 4 percentage points, from 80% to 76%, consistent with counter-urbanisation",
        ],
        answerIndex: 3,
        explanation:
          "Total population is 50 million in both years. In 2000, urban share = 40 ÷ 50 × 100 = **80%**. In 2020, urban share = 38 ÷ 50 × 100 = **76%**. That is a fall of **4 percentage points**, consistent with counter-urbanisation. Picking '2 percentage points' confuses the drop of 2 million people with 2 percentage points (out of 50 million, 2 million is 4%, not 2%).",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Find the total population in 2000 and in 2020 first.",
          "Calculate % urban for 2000 (40 ÷ 50 × 100) and for 2020 (38 ÷ 50 × 100).",
          "Subtract to find the change in percentage points.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m5-q20",
        question:
          "Which set of **three** factors combines to make megacities in countries like India, Bangladesh and Nigeria grow much faster than megacities in Japan or the USA?",
        options: [
          "An ageing national population, low birth rates and strict bans on factories",
          "A large national population that is still largely rural, a young population, and cumulative causation",
          "A 100% urban population, counter-urbanisation and sky-high CBD land prices",
          "Very few rural people left to migrate, shrinking industry and falling birth rates",
        ],
        answerIndex: 1,
        explanation:
          "Fast-growing megacities combine a **large, still largely rural population** (a big reservoir of potential migrants), a **young population** (high natural increase in the city), and **cumulative causation** (businesses, jobs and migrants attracting one another). Ageing populations and having few rural people left describe slow-growing HIC megacities like Tokyo instead.",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "Think of the two population conditions (rural reservoir + age) plus the economic feedback loop.",
          "Eliminate any option that describes Japan's ageing or already-urban population.",
        ],
        strategy: "Compare and contrast",
      },
    ],
  },
  // =========================================================================
  {
    id: "cities-megacities-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "cities-megacities-m6-q01",
        question: "What is a **city-state**, such as Singapore?",
        options: [
          "Any urban area with more than 10 million people",
          "The central business district inside a capital city",
          "Several towns and cities that have merged across two continents",
          "An independent country made up of a single city",
        ],
        answerIndex: 3,
        explanation:
          "A **city-state** is an independent country consisting of a single city — such as Singapore, which is counted as 100% urban. Describing it as 'more than 10 million people' confuses a city-state with a megacity (Singapore has about 6 million people).",
        difficulty: "warmup",
        guideRef: "what-is-a-city",
        hints: ["Put the two words together: a 'city' that is also an entire 'state' (country)."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q02",
        question:
          "Museums, sports stadiums, festivals and universities are examples of which category of urban opportunity?",
        options: [
          "Environmental opportunities",
          "Social and cultural opportunities",
          "Rural push factors",
          "Informal-sector challenges",
        ],
        answerIndex: 1,
        explanation:
          "Education, sport, museums and festivals enrich people's community life, learning and leisure, so they are **social and cultural opportunities**. Labelling them 'environmental' confuses human culture with air, water and nature, and calling them 'rural push factors' puts city attractions in the countryside.",
        difficulty: "warmup",
        guideRef: "characteristics-of-cities",
        hints: ["Use SEE: do museums, festivals and universities belong under Social, Economic or Environmental?"],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q03",
        question: "What do geographers mean by an **urban agglomeration**?",
        options: [
          "Only the historic central district inside an official city wall",
          "A rural farming village surrounded by open fields",
          "A continuous built-up urban area, including a city and its suburbs, even if it crosses official administrative boundaries",
          "A scattered group of tiny hamlets separated by forests",
        ],
        answerIndex: 2,
        explanation:
          "An **urban agglomeration** counts the entire continuous built-up urban area — the central city plus its adjoining suburbs — even where it crosses official municipal lines. Restricting the count to only the historic centre describes the much smaller 'city proper', which is why population totals vary across reports.",
        difficulty: "warmup",
        guideRef: "megacities",
        hints: ["Think about counting every connected built-up neighbourhood, ignoring council lines."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q04",
        question:
          "Which **two** linked processes together explain why a city's population grows?",
        options: [
          "Rural–urban migration and natural increase",
          "Counter-urbanisation and urban regeneration",
          "Farm mechanisation and the urban heat island",
          "Threshold population and sphere of influence",
        ],
        answerIndex: 0,
        explanation:
          "Cities grow in two linked ways: **rural–urban migration** (people moving in from the countryside) and **natural increase** (more births than deaths inside the city, boosted because migrants are mostly young adults). Counter-urbanisation moves people *out* of cities, reducing urban growth rather than driving it.",
        difficulty: "warmup",
        guideRef: "causes-of-urbanisation",
        hints: ["One adds newcomers moving in from outside; the other adds babies born inside the city."],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q05",
        question:
          "Singapore has about **6 million** people (2024) on roughly **735 km²**, yet preserves Bukit Timah Nature Reserve, reservoirs and farms around Lim Chu Kang. Why is it still counted as **100% urban**?",
        options: [
          "Because every reserve and farm is counted as part of the CBD",
          "Because % urban measures the proportion of residents counted as living in urban areas, not the percentage of land covered by concrete",
          "Because any country smaller than 1,000 km² is automatically labelled 100% urban",
          "Because nature reserves have higher population density than HDB towns",
        ],
        answerIndex: 1,
        explanation:
          "The `% urban` statistic measures **people** (`urban population ÷ total population × 100`), not land cover. Every resident of the city-state of Singapore is counted as urban, even though green reserves, reservoirs and Pulau Ubin remain unbuilt. Assuming '100% urban' means 100% concrete is a classic misconception.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Look back at the formula for % urban: does it measure km² of concrete or numbers of people?",
          "Can a 100% urban city-state still protect forests and reservoirs?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q06",
        question:
          "In the Burgess-style urban model, why are homes in the **inner city** older than homes in the **suburbs**?",
        options: [
          "Cities grew outwards over time, so dense housing around the original centre and early factories was built first, while outer suburbs were built later",
          "Inner-city flats were built recently in an antique style to attract tourists",
          "Suburban houses are knocked down and rebuilt every decade",
          "Land near the centre was always cheaper than land at the edge of the city",
        ],
        answerIndex: 0,
        explanation:
          "As cities expanded outwards from their historic core, tightly packed terraced housing and factories were built early around the centre (forming the **inner city**), while **suburbs** were added later on cheaper outer land. Saying central land was cheaper reverses the land-value pattern.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Picture a city expanding like rings on a tree trunk — which rings are oldest?",
          "Where did early industrial workers have to live before cars and suburban trains were common?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q07",
        question:
          "Which pair of megacities is located in **Latin America**?",
        options: [
          "New York and Los Angeles",
          "Moscow and Paris",
          "São Paulo and Mexico City",
          "Cairo and Kinshasa",
        ],
        answerIndex: 2,
        explanation:
          "**São Paulo** (Brazil) and **Mexico City** (Mexico) — along with Buenos Aires — are major Latin American megacities. New York and Los Angeles are in North America, Moscow and Paris are in Europe, and Cairo and Kinshasa are in Africa.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Check which continent each pair belongs to.",
          "Look for the megacities in Brazil and Mexico.",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q08",
        question:
          "Which combination of reasons best explains why **counter-urbanisation** has become noticeable in HICs such as the UK since the 1960s–70s?",
        options: [
          "Droughts in rural Britain, crop failure and a lack of village schools",
          "Rapidly rising birth rates in the CBD and falling rural broadband speeds",
          "New heavy factories opening inside the CBD and bans on private cars",
          "High city house prices, congestion and pollution, combined with car ownership, better roads, fast broadband and retirement to the countryside",
        ],
        answerIndex: 3,
        explanation:
          "Counter-urbanisation in HICs is driven by city push factors (high house prices, congestion, pollution) and enabling/pull factors (car ownership, better roads, fast broadband, remote working and retiring to quieter countryside). Drought and crop failure drive rural–urban migration in LICs, not UK counter-urbanisation.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Think of BOTH what makes people want to leave big HIC cities AND what makes living in a village practical.",
          "Eliminate rural push factors that belong to LIC farming regions.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q09",
        question:
          "Study the graph. By how many **percentage points** did the share of the world's population living in urban areas rise between **1950** and **2000**?",
        diagram: urbanShareGraph,
        options: [
          "17 percentage points",
          "25 percentage points",
          "38 percentage points",
          "47 percentage points",
        ],
        answerIndex: 0,
        explanation:
          "In 1950 the line sits at **30%**, and in 2000 it reaches **47%**, so the rise is `47 − 30 = 17 percentage points`. Choosing 47 percentage points reads the 2000 level without subtracting 1950; choosing 25 compares 2018 (55%) with 1950; choosing 38 reads the 1975 value.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Read the labelled percentage at 1950 and the labelled percentage at 2000.",
          "Subtract the 1950 percentage from the 2000 percentage.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q10",
        question:
          "Along a straight transect from a city centre to its edge, Priya records four sites:\n\n- **Site W**: open fields, a golf course and a new out-of-town retail park\n- **Site X**: 35-storey office towers, banks and department stores\n- **Site Y**: low-density detached houses with gardens and a park\n- **Site Z**: old terraced streets and a former warehouse converted into flats\n\nWhich order runs from the **city centre outwards to the edge**?",
        options: [
          "W → Y → Z → X",
          "X → Y → Z → W",
          "Z → X → Y → W",
          "X → Z → Y → W",
        ],
        answerIndex: 3,
        explanation:
          "Site **X** is the CBD (tall offices, banks), Site **Z** is the inner city (old terraces and a regenerated warehouse), Site **Y** is the suburbs (detached homes with gardens), and Site **W** is the rural–urban fringe (fields, golf course, retail park). Putting Y before Z (`X → Y → Z → W`) swaps the inner city and the suburbs.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Match each site to one of the four zones: CBD, inner city, suburbs, rural–urban fringe.",
          "Check which residential zone is older and closer to the CBD: terraces and warehouses, or detached houses with gardens?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q11",
        question:
          "Study the table.\n\n" +
          topNineTable +
          "\n\nHow many of these nine largest urban agglomerations are in **Asia**, and which two are tied in population?",
        options: [
          "4 in Asia; São Paulo and Mexico City are tied",
          "6 in Asia; Beijing and Dhaka are tied at 19.6 million",
          "7 in Asia; Cairo and Mumbai are tied at 20.0 million",
          "5 in Asia; Delhi and Shanghai are tied",
        ],
        answerIndex: 1,
        explanation:
          "Six of the top nine are in Asia: **Tokyo, Delhi, Shanghai, Mumbai, Beijing and Dhaka** (while São Paulo and Mexico City are in Latin America and Cairo is in Africa). **Beijing** and **Dhaka** are tied at **19.6 million**. Miscounting Cairo (Egypt, Africa) as Asian leads to the wrong count of 7.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Check the continent of each country in the table — remember Egypt is in Africa.",
          "Scan the population column for two identical numbers.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q12",
        question:
          "In 2023, about **65%** of China's population lived in urban areas compared with about **36%** of India's. What is the main geographical implication of this contrast?",
        options: [
          "India has fewer total urban residents than the UK",
          "China has finished growing because it is already 100% urban",
          "China is already mostly urban, whereas nearly two-thirds of India's people are still rural, leaving huge potential for further rural–urban migration",
          "India is a high-income country that urbanised mainly in the 19th century",
        ],
        answerIndex: 2,
        explanation:
          "At 65%, nearly two-thirds of China's people already live in urban areas; at 36%, roughly **64%** (nearly two-thirds) of India's vast population still lives in rural areas, giving India a huge rural reservoir for continuing urbanisation. Claiming India has fewer urban residents than the UK confuses a lower *percentage* with a smaller *headcount*.",
        difficulty: "core",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Find the rural percentage left in India (100% − 36%).",
          "Watch out for confusing percentage urban with total number of urban people.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q13",
        question:
          "A settlement has 25,000 residents, a secondary school, two supermarkets, a doctors' surgery and a bank, but residents travel 40 km away for a university or major hospital. Where does this settlement sit in the **settlement hierarchy**?",
        options: ["Town", "Hamlet", "Conurbation", "Megacity"],
        answerIndex: 0,
        explanation:
          "Thousands to tens of thousands of people with a secondary school, supermarkets, doctors and banks — but without top high-order services like a university or major hospital — matches a **town**. A hamlet has just a few houses, while a conurbation or megacity has millions of people and full high-order services.",
        difficulty: "core",
        guideRef: "what-is-a-city",
        hints: [
          "Check both the population (25,000) and the level of services provided.",
          "Which level sits between a village (hundreds) and a city (hundreds of thousands)?",
        ],
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q14",
        question:
          "A large city sits on a straight coastline with a wide river valley and a motorway heading inland. How will these features most likely change its land-use layout compared with Burgess's concentric rings?",
        options: [
          "The rings will continue out across the sea so the CBD sits underwater",
          "Land values will become identical across every part of the city",
          "The rural–urban fringe will move directly into the city centre beside the river",
          "The coast cuts the rings in half, while industry, suburbs and business parks stretch unevenly along the river and motorway",
        ],
        answerIndex: 3,
        explanation:
          "Physical geography (coasts, rivers, hills) and transport corridors (motorways, railways) distort concentric rings: a coast removes half the circles, and development extends outwards along rivers and fast roads. Thinking land values become identical ignores that accessibility still varies hugely across the city.",
        difficulty: "core",
        guideRef: "characteristics-of-cities",
        hints: [
          "Can urban rings wrap all the way around a city on the sea?",
          "How do factories, housing and business parks respond to fast transport routes like motorways?",
        ],
        strategy: "Apply a model to a new place",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q15",
        question:
          "Which statement best contrasts **Tokyo** and **Lagos** as megacities?",
        options: [
          "Tokyo is growing much faster than Lagos because Japan has a younger population",
          "Tokyo is an older HIC megacity with an extensive rail network whose growth has stalled as Japan ages, whereas Lagos is a fast-growing NEE megacity where housing and services struggle to keep up",
          "Lagos already had a larger population than Tokyo in the UN's 2018 estimates",
          "Neither city is near the coast, so both lack port trade",
        ],
        answerIndex: 1,
        explanation:
          "**Tokyo** is a slow-growing HIC megacity with an extensive rail network and an ageing national population (projected to shrink slightly from 37.5M to 36.6M by 2030), whereas **Lagos** is a fast-growing NEE megacity (13.5M in 2018 to a projected 20.6M in 2030) facing rapid-growth pressures such as informal housing. Saying Tokyo grows faster reverses HIC and NEE growth patterns.",
        difficulty: "core",
        guideRef: "megacities",
        hints: [
          "Classify Japan (HIC) vs Nigeria (NEE) and compare their population age structures.",
          "Check the 2018 UN sizes: Tokyo was about 37.5 million, while Lagos was about 13.5 million.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q16",
        question:
          "In Country J, **30%** of the population lives in towns and cities, and the urban population is **15 million**. What is Country J's **total** population?",
        options: ["4.5 million", "35 million", "50 million", "45 million"],
        answerIndex: 2,
        explanation:
          "If 30% equals 15 million, then 10% equals 5 million (`15 ÷ 3`), so 100% (the total population) is `5 × 10 = 50 million` (check: `15 ÷ 50 × 100 = 30%`). Getting 4.5 million multiplies `0.30 × 15` instead of working backwards — impossible because the total population must be *larger* than the urban population! Getting 35 million finds the *rural* population (`50 − 15`), and 45 million simply adds `15 + 30`.",
        difficulty: "challenge",
        guideRef: "what-is-a-city",
        hints: [
          "If 30% of the country is 15 million people, how many million is 10%?",
          "Multiply your 10% figure by 10 to reach 100% (the total population), then sense-check that total > urban.",
        ],
        strategy: "Sense check your answer",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q17",
        question:
          "A city's annual demographic report logs **45,000 births**, **15,000 deaths**, **50,000 newcomers arriving** and **20,000 residents moving away**. What was the city's **total population increase** that year, and what share came from **net migration**?",
        options: [
          "95,000 total; 53% from net migration",
          "30,000 total; 100% from net migration",
          "80,000 total; 62.5% from net migration",
          "60,000 total; 50% from net migration",
        ],
        answerIndex: 3,
        explanation:
          "Natural increase = `45,000 − 15,000 = 30,000`. Net migration = `50,000 − 20,000 = 30,000`. Total increase = `30,000 + 30,000 = 60,000`, so net migration supplied `30,000 ÷ 60,000 × 100 = 50%`. Getting 95,000 adds births and arrivals while forgetting to subtract deaths and departures; getting 80,000 forgets to subtract the 20,000 residents leaving.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Calculate natural increase first (births − deaths).",
          "Calculate net migration next (arrivals − departures), then add the two together.",
          "Divide net migration by total population increase × 100.",
        ],
        strategy: "Sense check your answer",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q18",
        question:
          "City Alpha has **6 million** people inside its official municipal boundary and **7 million** more in continuous built-up suburbs just outside that line. City Beta has **11 million** inside a very wide municipal boundary and **1 million** in adjoining suburbs. Which statement is correct?",
        options: [
          "City Beta is larger under every method of counting",
          "Using official city boundaries only City Beta is a megacity, but using urban agglomerations City Alpha (13 million) is larger than City Beta (12 million)",
          "Neither city qualifies as a megacity under the urban agglomeration method",
          "Urban agglomerations always produce smaller totals than official municipal boundaries",
        ],
        answerIndex: 1,
        explanation:
          "Inside official municipal lines, City Beta (11M) passes the 10 million megacity threshold while City Alpha (6M) does not. Counting the whole continuous built-up **urban agglomeration**, however, flips the ranking: City Alpha reaches **13 million** (`6 + 7`) while City Beta reaches **12 million** (`11 + 1`). Assuming one city is larger under every method misses why UN 2018 and UN 2025 rankings differ.",
        difficulty: "challenge",
        guideRef: "megacities",
        hints: [
          "Compare the two cities using ONLY official municipal boundaries first.",
          "Now add the continuous built-up suburbs to each city to find the urban agglomeration.",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q19",
        question:
          "A council approves a huge new out-of-town retail park with free parking on farmland at the **rural–urban fringe**. Which statement best weighs the **SEE** impacts?",
        options: [
          "It creates economic jobs and convenient shopping on cheaper land, but causes environmental loss of farmland and extra car emissions, and can take trade away from CBD shops",
          "It removes all city traffic congestion and cuts car emissions to zero",
          "It intensifies the urban heat island only inside the CBD while leaving the fringe unaffected",
          "It turns the rural–urban fringe into a hamlet with no services",
        ],
        answerIndex: 0,
        explanation:
          "Out-of-town retail parks bring **economic** benefits (cheaper land, construction and retail jobs, free parking) but create **environmental** costs (paving over farmland, extra car journeys and exhaust) and can draw shoppers away from traditional CBD shops. Claiming free car parking reduces car emissions to zero contradicts how car-dependent out-of-town retail parks operate.",
        difficulty: "challenge",
        guideRef: "characteristics-of-cities",
        hints: [
          "Weigh at least one economic gain against an environmental or CBD impact.",
          "Think about how most shoppers travel to a fringe retail park with free parking.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "cities-megacities-m6-q20",
        question:
          "Study the data for Country W.\n\n| Year | Urban population (millions) | Rural population (millions) |\n|---|---|---|\n| 2000 | 12 | 38 |\n| 2020 | 27 | 33 |\n\nBy how many **percentage points** did Country W's urban share rise between 2000 and 2020?",
        options: [
          "15 percentage points",
          "10 percentage points",
          "21 percentage points",
          "88 percentage points",
        ],
        answerIndex: 2,
        explanation:
          "In 2000, total population = `12 + 38 = 50 million`, so urban share = `12 ÷ 50 × 100 = 24%`. In 2020, total population = `27 + 33 = 60 million`, so urban share = `27 ÷ 60 × 100 = 45%`. The rise is `45 − 24 = 21 percentage points`. Getting 15 confuses the increase in urban millions (`27 − 12`) with percentage points, while 88% (`21 ÷ 24 × 100 ≈ 87.5%`) is the relative percentage increase rather than percentage points.",
        difficulty: "challenge",
        guideRef: "causes-of-urbanisation",
        hints: [
          "Find the total population for 2000 (12 + 38) and for 2020 (27 + 33).",
          "Calculate % urban in 2000 and in 2020 separately.",
          "Subtract the 2000 percentage from the 2020 percentage.",
        ],
        strategy: "Use figures from the source",
      },
    ],
  },
];
