import type { Paper } from "../../types.ts";

// Resource diagrams (drawn exactly from the stated percentages).
const PYRAMID_A = `<svg viewBox="0 0 480 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid for Country A: ages 65+ 3% male 3% female; 40 to 64 8% and 8%; 15 to 39 15% and 15%; 0 to 14 24% and 24%"><rect width="480" height="226" fill="#ffffff"/><text x="240" y="20" font-size="14" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Country A (2024, simplified)</text><text x="120" y="34" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#334155">Male</text><text x="360" y="34" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#334155">Female</text><rect x="222" y="44" width="18" height="26" fill="#bae6fd" stroke="#334155"/><rect x="240" y="44" width="18" height="26" fill="#fecaca" stroke="#334155"/><text x="216" y="62" font-size="12" text-anchor="end" font-family="sans-serif" fill="#1f2937">3%</text><text x="264" y="62" font-size="12" font-family="sans-serif" fill="#1f2937">3%</text><text x="12" y="62" font-size="12" font-family="sans-serif" fill="#1f2937">65+</text><rect x="192" y="78" width="48" height="26" fill="#bae6fd" stroke="#334155"/><rect x="240" y="78" width="48" height="26" fill="#fecaca" stroke="#334155"/><text x="186" y="96" font-size="12" text-anchor="end" font-family="sans-serif" fill="#1f2937">8%</text><text x="294" y="96" font-size="12" font-family="sans-serif" fill="#1f2937">8%</text><text x="12" y="96" font-size="12" font-family="sans-serif" fill="#1f2937">40–64</text><rect x="150" y="112" width="90" height="26" fill="#bae6fd" stroke="#334155"/><rect x="240" y="112" width="90" height="26" fill="#fecaca" stroke="#334155"/><text x="144" y="130" font-size="12" text-anchor="end" font-family="sans-serif" fill="#1f2937">15%</text><text x="336" y="130" font-size="12" font-family="sans-serif" fill="#1f2937">15%</text><text x="12" y="130" font-size="12" font-family="sans-serif" fill="#1f2937">15–39</text><rect x="96" y="146" width="144" height="26" fill="#bae6fd" stroke="#334155"/><rect x="240" y="146" width="144" height="26" fill="#fecaca" stroke="#334155"/><text x="90" y="164" font-size="12" text-anchor="end" font-family="sans-serif" fill="#1f2937">24%</text><text x="390" y="164" font-size="12" font-family="sans-serif" fill="#1f2937">24%</text><text x="12" y="164" font-size="12" font-family="sans-serif" fill="#1f2937">0–14</text><line x1="240" y1="40" x2="240" y2="182" stroke="#1f2937"/><text x="240" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#334155">% of total population (bar length 6 px = 1%)</text></svg>`;
const PYRAMID_B = `<svg viewBox="0 0 480 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Population pyramid for Country B: ages 65+ 13% male 17% female; 40 to 64 16% and 16%; 15 to 39 13% and 13%; 0 to 14 6% and 6%"><rect width="480" height="226" fill="#ffffff"/><text x="240" y="20" font-size="14" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Country B (2024, simplified)</text><text x="120" y="34" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#334155">Male</text><text x="360" y="34" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#334155">Female</text><rect x="162" y="44" width="78" height="26" fill="#bae6fd" stroke="#334155"/><rect x="240" y="44" width="102" height="26" fill="#fecaca" stroke="#334155"/><text x="156" y="62" font-size="12" text-anchor="end" font-family="sans-serif" fill="#1f2937">13%</text><text x="348" y="62" font-size="12" font-family="sans-serif" fill="#1f2937">17%</text><text x="12" y="62" font-size="12" font-family="sans-serif" fill="#1f2937">65+</text><rect x="144" y="78" width="96" height="26" fill="#bae6fd" stroke="#334155"/><rect x="240" y="78" width="96" height="26" fill="#fecaca" stroke="#334155"/><text x="138" y="96" font-size="12" text-anchor="end" font-family="sans-serif" fill="#1f2937">16%</text><text x="342" y="96" font-size="12" font-family="sans-serif" fill="#1f2937">16%</text><text x="12" y="96" font-size="12" font-family="sans-serif" fill="#1f2937">40–64</text><rect x="162" y="112" width="78" height="26" fill="#bae6fd" stroke="#334155"/><rect x="240" y="112" width="78" height="26" fill="#fecaca" stroke="#334155"/><text x="156" y="130" font-size="12" text-anchor="end" font-family="sans-serif" fill="#1f2937">13%</text><text x="324" y="130" font-size="12" font-family="sans-serif" fill="#1f2937">13%</text><text x="12" y="130" font-size="12" font-family="sans-serif" fill="#1f2937">15–39</text><rect x="204" y="146" width="36" height="26" fill="#bae6fd" stroke="#334155"/><rect x="240" y="146" width="36" height="26" fill="#fecaca" stroke="#334155"/><text x="198" y="164" font-size="12" text-anchor="end" font-family="sans-serif" fill="#1f2937">6%</text><text x="282" y="164" font-size="12" font-family="sans-serif" fill="#1f2937">6%</text><text x="12" y="164" font-size="12" font-family="sans-serif" fill="#1f2937">0–14</text><line x1="240" y1="40" x2="240" y2="182" stroke="#1f2937"/><text x="240" y="200" font-size="11" text-anchor="middle" font-family="sans-serif" fill="#334155">% of total population (bar length 6 px = 1%)</text></svg>`;
const OPTIMUM_GRAPH = `<svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graph of standard of living against population size. The curve rises to a peak labelled Q, the optimum population, then falls. Point P is on the rising left side, point R on the falling right side."><rect width="480" height="270" fill="#ffffff"/><line x1="60" y1="220" x2="450" y2="220" stroke="#1f2937" stroke-width="2"/><line x1="60" y1="30" x2="60" y2="220" stroke="#1f2937" stroke-width="2"/><path d="M70 200 Q 255 -20 440 200" fill="none" stroke="#334155" stroke-width="3"/><line x1="255" y1="90" x2="255" y2="220" stroke="#334155" stroke-dasharray="5 4"/><circle cx="130" cy="140" r="6" fill="#c7d2fe" stroke="#1f2937"/><circle cx="255" cy="90" r="6" fill="#bbf7d0" stroke="#1f2937"/><circle cx="380" cy="140" r="6" fill="#fecaca" stroke="#1f2937"/><text x="118" y="132" font-size="14" text-anchor="end" font-family="sans-serif" fill="#1f2937">P</text><text x="255" y="78" font-size="14" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Q</text><text x="392" y="132" font-size="14" font-family="sans-serif" fill="#1f2937">R</text><text x="255" y="240" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937">Population size (resources and technology fixed) →</text><text x="22" y="125" font-size="12" text-anchor="middle" font-family="sans-serif" fill="#1f2937" transform="rotate(-90 22 125)">Standard of living per person →</text></svg>`;

export const mcqPapers: Paper[] = [
  // =========================== MCQ PAPER 1 ===========================
  {
    id: "population-problems-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "population-problems-m1-q01",
        question: "What is meant by **optimum population**?",
        options: [
          "The largest number of people that can physically fit onto a country's land",
          "The number of people that gives the highest standard of living per person, using the resources and technology available",
          "A population with exactly equal numbers of males and females",
          "A population that has stopped growing because the birth rate equals the death rate",
        ],
        answerIndex: 1,
        explanation:
          "Optimum population is about **balance** between people and resources (with today's technology): it gives the best standard of living per person. It is not the most people you can squeeze in, and a population that has stopped growing (zero growth) could still be over- or under-populated.",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["Think 'best', not 'biggest' — what is being made as high as possible?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q02",
        question: "A government policy that tries to **increase** the birth rate is called…",
        options: ["anti-natalist", "family planning", "emigration control", "pro-natalist"],
        answerIndex: 3,
        explanation:
          "*Pro* means 'for' and *natal* means 'birth', so a **pro-natalist** policy encourages births (e.g. Singapore's Baby Bonus). Anti-natalist is the opposite — it tries to reduce births, like China's One-Child Policy. Family planning usually helps people have *fewer* children.",
        difficulty: "warmup",
        guideRef: "population-policies",
        hints: ["Break the word up: pro = for, natal = birth."],
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q03",
        question: "In which year did China's **Two-Child Policy** replace the One-Child Policy?",
        options: ["2016", "1980", "2021", "2000"],
        answerIndex: 0,
        explanation:
          "The One-Child Policy ran from 1980 to 2015; the Two-Child Policy began in **2016**. 1980 is when the One-Child Policy started, and 2021 is when China moved again, to a Three-Child Policy.",
        difficulty: "warmup",
        guideRef: "china-one-child",
        hints: ["The One-Child Policy ended in 2015 — the change came into force the next year."],
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q04",
        question: "Which of these is a typical problem caused by an **ageing** population?",
        options: [
          "Not enough school places for children",
          "Too many young people looking for their first job",
          "Rising pension and healthcare costs paid for by fewer workers",
          "A very high birth rate",
        ],
        answerIndex: 2,
        explanation:
          "An ageing population has a large share of people aged 65+, so pensions and healthcare cost more while the share of tax-paying workers shrinks. Shortages of school places and jobs for school-leavers are problems of a **youthful** population, not an ageing one.",
        difficulty: "warmup",
        guideRef: "ageing-youthful",
        hints: ["Which age group grows in an ageing population — and what does that group need?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q05",
        question:
          "Singapore has about 8,000 people per km² — one of the highest densities in the world. Why is it **not** usually described as over-populated?",
        options: [
          "Its population is falling quickly",
          "It has large areas of farmland to feed its people",
          "Wealth, trade and technology (such as NEWater and imported food) let it support its people at a high standard of living",
          "Over-population is measured only by total population, not density",
        ],
        answerIndex: 2,
        explanation:
          "Over-population means too many people **for the resources and technology available**. Singapore's wealth lets it import food and energy and use technology (NEWater, desalination, high-rise HDB towns), so its people enjoy a high standard of living. It has very little farmland, and its total population is still growing slowly, not falling.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Over-population is about people compared with *what*?",
          "Where does Singapore get most of its food and water from?",
          "High density ≠ over-population if resources and technology keep up.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q06",
        question: "Study the population pyramid for Country B. Which description is correct?",
        diagram: PYRAMID_B,
        options: [
          "It has an ageing population: 30% are aged 65+ and only 12% are aged 0–14",
          "It has a youthful population: most people are under 15",
          "Men outnumber women in the 65+ age group",
          "The birth rate must be very high because the base is wide",
        ],
        answerIndex: 0,
        explanation:
          "Add both sides of each bar: 65+ = 13% + 17% = 30%; 0–14 = 6% + 6% = 12%. A narrow base and wide top show an **ageing** population with a low birth rate. In the 65+ bar, women (17%) outnumber men (13%) — women usually live longer.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Read the key: left = male, right = female. Add both sides of a bar.",
          "Is the base (0–14) wide or narrow?",
          "65+: 13 + 17 = ?",
        ],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q07",
        question: "Which of these was a common **exception** to China's One-Child Policy?",
        options: [
          "Families in big cities such as Shanghai could have three children",
          "Couples who paid no tax could have any number of children",
          "Every family could have a second child if the first was a boy",
          "In many rural areas, families could have a second child if their first child was a girl",
        ],
        answerIndex: 3,
        explanation:
          "The rules were enforced most strictly in cities. In many rural provinces a second child was allowed if the first was a girl (reflecting the need for farm labour and a strong preference for sons), and many ethnic minorities were exempt. City families were the *least* likely to get exceptions.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Was the policy strictest in the city or the countryside?",
          "Think about which families needed extra help on the farm — and which sex of child many parents hoped for.",
        ],
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q08",
        question:
          "Singapore's population policy changed direction in the 1980s. Which slogan marked the switch from **anti-natalist** to **pro-natalist**?",
        options: [
          "Stop at Two",
          "Have Three or More (if you can afford it)",
          "Later, Longer, Fewer",
          "Speak Mandarin",
        ],
        answerIndex: 1,
        explanation:
          "In 1987 Singapore replaced its 1970s 'Stop at Two' (anti-natalist) campaign with 'Have Three or More (if you can afford it)' because the birth rate had fallen well below replacement level. 'Later, Longer, Fewer' was China's 1970s anti-natalist campaign, and 'Speak Mandarin' was a language campaign, not a population policy.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "'Stop at Two' was the 1970s policy — was it trying to raise or lower births?",
          "A pro-natalist slogan would ask for *more* children.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q09",
        question: "What is meant by the **carrying capacity** of an area?",
        options: [
          "The maximum number of people the area's resources can support sustainably",
          "The number of people that can fit into the area's public transport at rush hour",
          "The average number of children born per woman",
          "The number of people living in each square kilometre",
        ],
        answerIndex: 0,
        explanation:
          "Carrying capacity is the largest population an area's resources (food, water, energy, land) can support **without being damaged** over time. People per km² is population density — a different idea — and children per woman is the fertility rate.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: ["Think of the area 'carrying' its people on its resources.", "The word 'sustainably' matters — can it keep going for ever?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q10",
        question:
          "Niger has one of the highest fertility rates in the world (roughly 6 children per woman in recent estimates). Which problem is it **most** likely to face?",
        options: [
          "A shortage of children to fill its schools",
          "A very high pension bill for its elderly",
          "Not enough school places, healthcare and jobs for a fast-growing number of young people",
          "A shrinking total population",
        ],
        answerIndex: 2,
        explanation:
          "A very high fertility rate creates a **youthful** population: about half of Niger's people are under 15, so demand for schools, healthcare and (later) jobs grows fast. Big pension bills and shrinking populations are problems of ageing countries such as Japan.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: ["Lots of births today means lots of what in 5, 10 and 20 years' time?", "Which needs belong to children and young adults?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q11",
        question: "What does the **4-2-1 problem** in China describe?",
        options: [
          "Four children sharing two bedrooms in one flat",
          "One only child who may have to support two parents and four grandparents in old age",
          "Four boys born for every two girls in one village",
          "A ratio of four workers to every two children and one pensioner",
        ],
        answerIndex: 1,
        explanation:
          "After decades of one-child families, many young adults have no brothers or sisters to share the care of their **2 parents and 4 grandparents** — a top-heavy family tree. It is not a sex ratio (no region had 4 boys per 2 girls) and not a worker ratio.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: ["Draw a family tree with one child at the bottom.", "How many parents and grandparents does that one child have?"],
        strategy: "Sketch it",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q12",
        question:
          "Why do pro-natalist cash bonuses often have only a **small** effect on birth rates in rich countries?",
        options: [
          "Most people in rich countries never hear about the bonuses",
          "Governments in rich countries rarely pay the bonuses",
          "Death rates in rich countries are rising quickly",
          "The main reasons for small families — housing and childcare costs, long working hours and careers — matter far more than a one-off payment",
        ],
        answerIndex: 3,
        explanation:
          "Raising a child costs far more than any bonus, and choices about marriage, careers, housing and childcare drive family size. So bonuses may nudge the *timing* of births but rarely raise fertility much. The schemes are widely publicised and are paid, so the other options don't explain the weak effect.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: ["Compare the size of a bonus with the cost of raising a child for 20 years.", "What else makes couples decide to have fewer children?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q13",
        question:
          "The graph shows how standard of living changes with population size when resources and technology stay the same. A country moves from point Q to point R. Which statement explains the change?",
        diagram: OPTIMUM_GRAPH,
        options: [
          "New technology has increased the resources available",
          "The population has fallen below the optimum",
          "Emigration has reduced the number of people",
          "The population has grown beyond the optimum, so there are fewer resources per person",
        ],
        answerIndex: 3,
        explanation:
          "Q is the peak — the **optimum population**. Moving right to R means *more* people sharing the same resources, so standard of living falls: over-population. New technology would raise the whole curve, not move along it; a falling population or emigration would move the country *left*, not right.",
        difficulty: "challenge",
        guideRef: "over-under-population",
        hints: [
          "What does moving to the right along the x-axis mean?",
          "Which point is the peak, and what is that peak called?",
          "If technology changed, would the country move along the curve or would the curve itself shift?",
        ],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q14",
        question:
          "In some Chinese provinces in the 2000s, about 118 boys or more were born for every 100 girls. Naturally, about 105 boys are born for every 100 girls. What explanation do most geographers give for the gap?",
        options: [
          "Boys are naturally more likely to survive birth in China",
          "A strong preference for sons, combined with strict limits on family size, led some families to use sex-selective abortion or not register baby girls",
          "The One-Child Policy allowed only boys to be registered",
          "Death rates were higher among adult women",
        ],
        answerIndex: 1,
        explanation:
          "With only one (or two) children allowed, some families who wanted a son used ultrasound scans and sex-selective abortion, or didn't register daughters. The policy never banned registering girls, and adult death rates cannot change the ratio **at birth**. Exact figures vary by source and region, so treat them as estimates.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "The data are about the ratio **at birth** — so which options can't affect it?",
          "If you could only have one child and felt strong pressure to have a son, what might happen?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q15",
        question:
          "A country has a fertility rate of 1.1, a fast-ageing population and strong public opposition to large-scale immigration. Which policy mix is **most** likely to slow the shrinking of its workforce over the next 10 years?",
        options: [
          "Raise the retirement age, help more women and older people into work, and use automation",
          "Pay a large Baby Bonus and do nothing else",
          "Introduce an anti-natalist policy to reduce the number of dependants",
          "Lower the retirement age so young people can find jobs",
        ],
        answerIndex: 0,
        explanation:
          "The key phrase is **'next 10 years'**. A baby born now won't work for about 20 years, so a Baby Bonus alone is too slow. Keeping older people in work, helping more women into jobs and using robots act **immediately**. Lowering the retirement age shrinks the workforce, and an anti-natalist policy would make long-term ageing worse.",
        difficulty: "challenge",
        guideRef: "population-policies",
        hints: [
          "Underline the time frame in the question.",
          "How old is a baby born today in 10 years' time?",
          "Which option adds workers *now* without needing immigration?",
        ],
        strategy: "Use the command word",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q16",
        question:
          "What was the main argument made by the economist **Ester Boserup (1965)** about population growth and food supply?",
        options: [
          "Population always grows faster than food until famine, disease or war reduces the number of people",
          "Governments must impose strict one-child laws before farmland runs out",
          "Population pressure pushes people to invent better farming methods, so food supply rises to meet demand",
          "Food supply is fixed by nature and cannot be increased by new technology",
        ],
        answerIndex: 2,
        explanation:
          "Ester Boserup summed up her optimistic view with 'necessity is the mother of invention': when more mouths need feeding, farmers adopt better techniques such as irrigation, fertilisers and high-yield seeds to raise output. A common trap is confusing Boserup with Thomas Malthus (1798), who predicted that food cannot keep up and that famine, disease or war will check population growth.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Remember the pairing: Malthus = Misery, Boserup = Brains.",
          "Think about the saying 'necessity is the mother of invention' — how do farmers respond when demand rises?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q17",
        question:
          "Roughly 1 in 5 Singapore citizens is now aged 65 or over, heading for about 1 in 4 by 2030. Which combination of measures is Singapore using to adapt to this **ageing** population?",
        options: [
          "Raising retirement and re-employment ages in steps (to 64 and 69 in 2026), using CPF savings for retirement and healthcare, and building senior-friendly HDB flats",
          "Lowering the retirement age to 55, closing hospitals and introducing an anti-natalist 'Stop at Two' campaign",
          "Banning all foreign workers and ending CPF contributions so young families have extra spending money",
          "Building more primary schools and cutting healthcare budgets because fewer babies are being born",
        ],
        answerIndex: 0,
        explanation:
          "Singapore is adapting across work, finance and housing: raising retirement and re-employment ages (to 64 and 69 in 2026) keeps experienced workers active, CPF savings help fund retirement and medical bills, and senior-friendly HDB flats support ageing residents. A common student trap is mixing up Singapore's 1970s 'Stop at Two' campaign (anti-natalist) with its modern ageing responses, or suggesting lower retirement ages, which would shrink the workforce faster.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Think about three areas affected when more citizens reach 65+: working life, paying for retirement/healthcare, and housing.",
          "Does Singapore want older citizens to stop working earlier, or be able to stay in work longer?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q18",
        question:
          "**Replacement level fertility** is about **2.1** children per woman rather than exactly **2.0**. Why is the extra 0.1 needed?",
        options: [
          "To make sure the total population doubles every 25 years",
          "Because every family needs at least three children to pay for pensions",
          "Because immigration automatically reduces the number of births each year",
          "To allow for the fact that some children will not survive to adulthood or have children of their own",
        ],
        answerIndex: 3,
        explanation:
          "Two children would only replace their two parents if every single child survived into adulthood and went on to become a parent. Setting replacement level at about **2.1** accounts for child mortality and slightly more boys being born than girls. A frequent trap is thinking 2.1 is designed to grow the population rapidly — in fact, 2.1 simply keeps population size roughly stable in the long run (ignoring migration).",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Two parents need two children to replace themselves — what could prevent every baby from replacing a parent?",
          "Replacement level keeps a population stable rather than doubling it.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q19",
        question:
          "In the debate over China's One-Child Policy, what unexpected **benefit** did many only-child **girls in cities** experience?",
        options: [
          "City families were automatically allowed three children whenever their first child was a daughter",
          "With no brothers competing for family money, parents invested more heavily in their only daughter's education",
          "The sex ratio at birth in cities fell far below the natural level of 105 boys per 100 girls",
          "Only-child daughters did not have to care for ageing parents under the 4-2-1 structure",
        ],
        answerIndex: 1,
        explanation:
          "One argument used by supporters in the One-Child Policy debate is that smaller families meant more investment per child — and in cities especially, only-child girls received far better schooling because parents did not save education money exclusively for sons. Watch out for the trap of confusing urban rules with rural exceptions: it was *rural* areas where a second child was often allowed if the first was a girl, not big cities.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Think about how a household spends its education budget when there is only one child instead of several.",
          "Remember where the 'second child if the first is a girl' exception applied — rural areas or big cities?",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-problems-m1-q20",
        question:
          "Over 20 years, a country's **dependency ratio** rises from **60** to **85** even though its share of children aged 0–14 **falls** from 22% to 12%. Which demographic shift explains this change?",
        options: [
          "A baby boom doubled the number of children needing primary school places",
          "Large-scale immigration of young adults greatly expanded the working-age 15–64 group",
          "The share of elderly people aged 65+ rose sharply while the working-age group (15–64) shrank, raising the pension and care load",
          "Life expectancy dropped steeply, reducing the share of retired people",
        ],
        answerIndex: 2,
        explanation:
          "The dependency ratio is `(0–14 + 65+) ÷ 15–64 × 100`. If the child share *fell* by 10 percentage points yet the ratio still jumped from 60 to 85, the **65+ elderly group must have grown rapidly** while the working-age share shrank — classic population ageing. A common trap is assuming a rising dependency ratio always means more babies; ageing populations push the ratio up from the *top* of the pyramid.",
        difficulty: "challenge",
        guideRef: "ageing-youthful",
        hints: [
          "Recall the two dependent age groups in the numerator: 0–14 and 65+.",
          "If 0–14 went *down*, what must have gone *up* for the dependency ratio to rise so sharply?",
          "Check what happens to the denominator (15–64) when a society ages rapidly.",
        ],
        strategy: "Cause → process → effect",
      },
    ],
  },
  // =========================== MCQ PAPER 2 ===========================
  {
    id: "population-problems-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "population-problems-m2-q01",
        question: "A country with **too few people** to make full use of its resources is described as…",
        options: ["over-populated", "densely populated", "under-populated", "at its optimum population"],
        answerIndex: 2,
        explanation:
          "**Under-population** means there are not enough people to develop the resources fully (Canada and Australia are classic textbook examples). 'Densely populated' only describes people per km² — it says nothing about resources.",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["'Too few' — which prefix means 'not enough'?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q02",
        question: "China's One-Child Policy is an example of…",
        options: ["an anti-natalist policy", "a pro-natalist policy", "an immigration policy", "a pension policy"],
        answerIndex: 0,
        explanation:
          "It aimed to **reduce** births, so it was **anti-natalist** (anti = against, natal = birth). Pro-natalist policies, such as Singapore's Baby Bonus, try to raise births.",
        difficulty: "warmup",
        guideRef: "china-one-child",
        hints: ["Was China trying to have more babies or fewer?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q03",
        question: "Roughly what percentage of Japan's population was aged 65 or over in the mid-2020s?",
        options: ["About 5%", "About 12%", "About 50%", "About 29%"],
        answerIndex: 3,
        explanation:
          "Japan is the world's most aged large country: **about 29%** of its people are 65+ (roughly 3 in 10). About 12% is closer to the share of Japan's *children* (0–14), a common mix-up; 50% is far too high.",
        difficulty: "warmup",
        guideRef: "ageing-youthful",
        hints: ["Think 'nearly 3 in every 10 people'."],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q04",
        question: "In which year did Singapore introduce the **Baby Bonus** scheme?",
        options: ["1965", "2001", "1972", "2021"],
        answerIndex: 1,
        explanation:
          "The Baby Bonus began in **2001**, giving cash gifts and savings support to parents. 1965 is the year of Singapore's independence, and the early 1970s were the anti-natalist 'Stop at Two' years.",
        difficulty: "warmup",
        guideRef: "population-policies",
        hints: ["It started at the turn of the millennium."],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q05",
        question: "Study the population pyramid for Country A. What percentage of the population is aged 0–14?",
        diagram: PYRAMID_A,
        options: ["24%", "48%", "15%", "6%"],
        answerIndex: 1,
        explanation:
          "The 0–14 bar shows 24% male **and** 24% female: 24 + 24 = **48%**. Choosing 24% means you read only one side of the pyramid. 6% is the 65+ total (3 + 3).",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: ["Each bar has two halves — what do the left and right sides show?", "Add the male and female values for the 0–14 bar."],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q06",
        question:
          "Which statement best supports the argument that **consumption**, not just the number of people, puts pressure on the Earth's resources?",
        options: [
          "Niger's population is growing fast, so it must use most of the world's resources",
          "Every country with a high population density is over-populated",
          "Population size and resource use are unrelated",
          "An average person in a rich country such as the USA uses many times more energy and resources than an average person in Niger",
        ],
        answerIndex: 3,
        explanation:
          "If one rich person uses as much energy as many people in a poor country, then *how* people live matters as much as *how many* there are. Niger's fast growth does not mean it uses most resources — its use per person is tiny. Density alone never proves over-population.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: ["'Consumption' = how much each person uses.", "Which option compares use **per person**?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q07",
        question: "Which of these was an **incentive** (reward) used under China's One-Child Policy?",
        options: [
          "One-child families could receive benefits such as extra payments and priority for housing, schooling or healthcare",
          "Large fines for having a second child",
          "Free land for families with three children",
          "Exemption from the policy for all city families",
        ],
        answerIndex: 0,
        explanation:
          "Couples who signed a one-child pledge could receive rewards such as cash bonuses and better access to housing, schools and healthcare. Fines were a **penalty**, not an incentive. City families were the strictest-controlled, not exempt.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: ["Incentive = carrot; penalty = stick.", "Which option *rewards* families for having one child?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q08",
        question: "France is often given as an example of long-running **pro-natalist** policy. Which measure does it use?",
        options: [
          "Fines for families with more than two children",
          "Free sterilisation for parents with two children",
          "Family allowances and tax benefits that become more generous for larger families",
          "A complete ban on immigration",
        ],
        answerIndex: 2,
        explanation:
          "France gives family allowances (from the second child), tax breaks that grow with family size, and subsidised childcare. Fines and sterilisation are **anti-natalist** tools, and France has not banned immigration.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: ["Pro-natalist policies *reward* having children.", "Which option makes a bigger family cheaper?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q09",
        question: "Which piece of evidence would **best** support the claim that a region is over-populated?",
        options: [
          "It has a high population density",
          "It contains a very large city",
          "It has a high birth rate",
          "Many people lack enough food, water, jobs or housing even though its resources are already fully used",
        ],
        answerIndex: 3,
        explanation:
          "Over-population is a **mismatch between people and resources**, so the best evidence is shortages despite resources being used fully. High density (think Singapore), a big city or a high birth rate on their own do not prove there are too many people for the resources.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: ["What is over-population measured against?", "Which option mentions resources running short?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q10",
        question: "China's population **fell** in 2022 for the first time in about six decades. What was the main reason?",
        options: [
          "A sudden rise in emigration to Singapore",
          "Deaths outnumbered births, after decades of low fertility",
          "The One-Child Policy was brought back in 2021",
          "A war reduced the population",
        ],
        answerIndex: 1,
        explanation:
          "Births had fallen to a record low while deaths rose in an ageing population, giving a **natural decrease**. In 2021 China moved to a *Three*-Child Policy — it did not restore the One-Child Policy — and migration is far too small to shrink a population of about 1.4 billion.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: ["Population change = births − deaths ± migration. Which part is biggest for China?", "What happens when births fall below deaths?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q11",
        question: "Which of these is an **opportunity** that an ageing population can bring?",
        options: [
          "More young workers paying tax",
          "A higher birth rate",
          "Healthy retired people can volunteer, look after grandchildren and spend money in the 'silver economy'",
          "Lower healthcare costs",
        ],
        answerIndex: 2,
        explanation:
          "Many older people are active: they volunteer, provide free childcare for grandchildren and spend their savings on leisure, travel and care services (the 'silver economy'). An ageing population means *fewer* young workers and *higher* healthcare costs, not lower.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: ["An opportunity is a benefit — which option is actually good news *and* true?", "What can retired people do with their time and savings?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q12",
        question: "Which is an example of an **immigration** policy used to tackle a population problem?",
        options: [
          "Singapore granting work passes and citizenship to some foreigners to support its workforce while its birth rate stays low",
          "China fining couples who had a second child",
          "France paying family allowances",
          "India's sterilisation campaign in the 1970s",
        ],
        answerIndex: 0,
        explanation:
          "Immigration policies change population by controlling who can move **into** a country. Singapore uses work passes and new citizens to top up its workforce. China's fines and India's sterilisation campaign were anti-natalist; France's allowances are pro-natalist.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: ["Immigration = people moving in.", "Which option is about people from other countries?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q13",
        question:
          "Use the pyramid for Country B. The dependency ratio = (people aged 0–14 + people aged 65+) ÷ people aged 15–64 × 100. What is Country B's dependency ratio?",
        diagram: PYRAMID_B,
        options: ["About 72", "About 42", "About 138", "About 30"],
        answerIndex: 0,
        explanation:
          "Dependants = 0–14 (6 + 6 = 12%) + 65+ (13 + 17 = 30%) = 42%. Working age = 100 − 42 = 58%. 42 ÷ 58 × 100 ≈ **72**. 42 forgets to divide by the workers; 138 divides the wrong way round (58 ÷ 42); 30 counts only the elderly.",
        difficulty: "challenge",
        guideRef: "ageing-youthful",
        hints: [
          "First add up the dependants: both young and old, both sexes.",
          "Working-age % = 100 − dependants %.",
          "Divide dependants by workers, then × 100.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q14",
        question:
          "Which is the **strongest** criticism of the claim 'The One-Child Policy alone caused China's birth rate to fall'?",
        options: [
          "China's population is still over 1 billion",
          "The policy ended in 2015",
          "China's fertility had already fallen sharply in the 1970s — from about 6 to under 3 children per woman — before the policy began",
          "Other countries have higher birth rates than China",
        ],
        answerIndex: 2,
        explanation:
          "If fertility was already falling fast **before 1980** (thanks to the 1970s 'Later, Longer, Fewer' campaign, better healthcare and education), the policy cannot be the *only* cause. A large total population, the end date, or other countries' birth rates don't test the claim about causes.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "To prove something is not the *only* cause, what evidence would you need?",
          "Look for an option about what happened **before** 1980.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q15",
        question:
          "Between 1960 and 2020 the world's population more than doubled (from about 3 billion to nearly 8 billion), yet average food production per person **rose**. Which conclusion is best supported?",
        options: [
          "Population growth can never cause food shortages",
          "The world as a whole is under-populated",
          "Nobody in the world goes hungry any more",
          "Technology such as high-yield seeds, fertilisers and irrigation raised the number of people the Earth can feed",
        ],
        answerIndex: 3,
        explanation:
          "Food per person rose because **technology increased carrying capacity** (the Green Revolution). That does not prove shortages can *never* happen, nor that hunger has ended — hundreds of millions are still undernourished, often because of poverty and conflict. 'Never' and 'nobody' are over-generalisations.",
        difficulty: "challenge",
        guideRef: "over-under-population",
        hints: [
          "Watch out for absolute words such as 'never' and 'nobody'.",
          "What must have changed for more people to get more food each?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q16",
        question:
          "In **1798**, **Thomas Malthus** predicted that population growth would eventually outrun food supply. Why did he believe a crisis was unavoidable?",
        options: [
          "Food production would shrink every decade while birth rates remained zero",
          "Population grows geometrically (1, 2, 4, 8…) while food supply grows only arithmetically (1, 2, 3, 4…), until famine, disease or war checks it",
          "Farmers would refuse to adopt new seeds or irrigation even when food ran short",
          "Rich countries would always import all the food produced by poorer countries",
        ],
        answerIndex: 1,
        explanation:
          "Malthus argued that unchecked population doubles in geometric steps (1, 2, 4, 8…) whereas food output can only rise in steady arithmetic steps (1, 2, 3, 4…), so population outstrips food until 'checks' such as famine, disease or war bring numbers back down. A common trap is thinking Malthus said food supply shrinks — he said it grows, just *too slowly* to keep pace with doubling population.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Compare the two number patterns Malthus used: 1, 2, 4, 8… versus 1, 2, 3, 4…",
          "Which 'checks' did Malthus predict would cut population back down once food ran short?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q17",
        question:
          "The Indian state of **Kerala** reached replacement-level fertility by about **1990** without strict birth limits or coercion. What was the main reason for its success?",
        options: [
          "Heavy fines on families who had more than one child",
          "A mass sterilisation campaign enforced by local officials",
          "Banning couples from marrying before the age of 35",
          "High female literacy, widespread girls' education and good access to healthcare",
        ],
        answerIndex: 3,
        explanation:
          "Kerala shows that voluntary social investment can lower fertility dramatically: educated women tend to marry later, use family planning and have smaller, healthier families, while good healthcare reduces infant deaths so parents feel less need for large families. A common trap is confusing Kerala's voluntary approach with India's 1975–77 Emergency sterilisations or China's fines.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Kerala is praised as a *voluntary* success story — rule out any coercive punishments.",
          "Which social factors empower women to choose smaller families?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q18",
        question:
          "Which major milestone in global population rankings took place in **2023**, right after China's population began to shrink in 2022?",
        options: [
          "India overtook China to become the world's most populous country",
          "Japan overtook China as Asia's fastest-growing population",
          "Niger's population became larger than China's population",
          "China's population jumped back above 1.6 billion because of the Three-Child Policy",
        ],
        answerIndex: 0,
        explanation:
          "China's population fell in 2022 (its first decline in about six decades) and continued falling in 2023 and 2024; in **2023**, India — with a much younger population structure — overtook China as the world's most populous nation. A common misconception is assuming China's 2021 Three-Child Policy caused births to bounce back immediately; in reality, fertility stayed around 1.0–1.2.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Which Asian neighbour had a population close to China's and was still growing?",
          "Remember that China's population fell in 2022, 2023 and 2024 despite the Three-Child Policy.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q19",
        question:
          "Singapore's resident total fertility rate fell from about **5.8** in 1960 to about **3.1** in 1970. What was the **percentage change**, to the nearest whole per cent?",
        options: ["+47%", "−87%", "−47%", "−2.7%"],
        answerIndex: 2,
        explanation:
          "Percentage change = `(new − old) ÷ old × 100 = (3.1 − 5.8) ÷ 5.8 × 100 = −2.7 ÷ 5.8 × 100 = −46.6%`, which rounds to **−47%**. Watch out for three classic exam traps: omitting the minus sign (`+47%`), dividing by the *new* value 3.1 instead of the original 5.8 (`−87%`), or writing the raw drop (`−2.7%`) without converting to a percentage.",
        difficulty: "challenge",
        guideRef: "population-policies",
        hints: [
          "Use the formula: (new − old) ÷ old × 100.",
          "Always divide by the **original** (1960) figure, not the 1970 figure.",
          "Check the sign: did the fertility rate increase or decrease?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m2-q20",
        question:
          "Using rounded early-2020s figures, **Japan's** dependency ratio is about **67** while **Niger's** is about **108** — even though only about 3% of Niger's population is aged 65+. Why is Niger's dependency ratio so much higher?",
        options: [
          "Most working-age people in Niger retire at age 40",
          "Nearly half (about 49%) of Niger's population are children aged 0–14, so young dependants outnumber its working-age group (about 48%)",
          "Japan excludes elderly people from its dependency ratio calculation",
          "Niger has a higher life expectancy than Japan, creating more elderly dependants",
        ],
        answerIndex: 1,
        explanation:
          "The dependency ratio counts **both** young dependants (0–14) and elderly dependants (65+) divided by working-age people (15–64). For Niger, `(49 + 3) ÷ 48 × 100 ≈ 108`, whereas Japan's is `(11 + 29) ÷ 60 × 100 ≈ 67`. A frequent misconception is thinking only ageing countries have high dependency ratios; youthful countries with very high birth rates can have even higher ratios because of huge numbers of children.",
        difficulty: "challenge",
        guideRef: "ageing-youthful",
        hints: [
          "Which two age groups count as dependants in the dependency ratio formula?",
          "Compare the size of the 0–14 group in Niger (about 49%) with its working-age 15–64 group (about 48%).",
        ],
        strategy: "Compare and contrast",
      },
    ],
  },
  // =========================== MCQ PAPER 3 ===========================
  {
    id: "population-problems-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "population-problems-m3-q01",
        question: "A population with a high proportion of people aged under 15 is described as…",
        options: ["ageing", "optimum", "under-populated", "youthful"],
        answerIndex: 3,
        explanation:
          "A **youthful** population has a large share of children and young people (e.g. Niger). Ageing is the opposite. Under-populated and optimum describe people compared with resources, not age.",
        difficulty: "warmup",
        guideRef: "ageing-youthful",
        hints: ["Which word describes age structure, and which describes people versus resources?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q02",
        question: "Which country is most often used in textbooks as an example of **under-population**?",
        options: ["Bangladesh", "Singapore", "Canada", "India"],
        answerIndex: 2,
        explanation:
          "**Canada** has vast resources (land, minerals, energy, fresh water) and relatively few people, so it actively recruits immigrants to develop them. Singapore and Bangladesh are densely populated; India is the world's most populous country.",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["Which country has huge resources and a small population for its size?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q03",
        question: "In 2021 China changed its policy again. Couples were then allowed up to…",
        options: ["two children", "three children", "one child", "four children"],
        answerIndex: 1,
        explanation:
          "The **Three-Child Policy** was announced in 2021. Two children had been allowed since 2016, and the One-Child Policy ended in 2015.",
        difficulty: "warmup",
        guideRef: "china-one-child",
        hints: ["1980: one; 2016: two; 2021: …?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q04",
        question: "Singapore's 'Stop at Two' campaign in the 1970s was…",
        options: ["anti-natalist", "pro-natalist", "an immigration policy", "a retirement policy"],
        answerIndex: 0,
        explanation:
          "'Stop at Two' tried to **limit** family size, so it was anti-natalist. Singapore only switched to pro-natalist policies in 1987.",
        difficulty: "warmup",
        guideRef: "population-policies",
        hints: ["Is 'stop' asking for more babies or fewer?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q05",
        question: "Which was a **penalty** often used to enforce China's One-Child Policy?",
        options: [
          "Large fines for an unauthorised extra child",
          "Free education for an only child",
          "Longer maternity leave",
          "Priority for housing",
        ],
        answerIndex: 0,
        explanation:
          "Families who broke the rules could face large fines (often several times a year's income) and could lose jobs or benefits. Free education and priority housing were **incentives** — rewards for obeying.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: ["Penalty = punishment.", "Which option would a family *not* want?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q06",
        question: "Japan has an ageing population. Which response helps Japan cope with fewer workers **without** relying on a higher birth rate?",
        options: [
          "Building more primary schools",
          "Using robots and automation in care homes and factories, and encouraging older people to keep working",
          "Introducing an anti-natalist policy",
          "Lowering the retirement age",
        ],
        answerIndex: 1,
        explanation:
          "Automation replaces missing workers and longer working lives keep experienced people in jobs. Lowering the retirement age would *remove* workers, an anti-natalist policy would make ageing worse, and Japan already has spare school places as its number of children falls.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: ["Which option adds workers or replaces them?", "Check each option: does it make the worker shortage better or worse?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q07",
        question:
          "Study the simplified table.\n\n| Country | Population (millions) | Food it can produce (enough for … million people) |\n|---|---|---|\n| P | 20 | 60 |\n| Q | 50 | 50 |\n| R | 80 | 55 |\n\nUsing only this table, which country appears **over-populated**?",
        options: ["Country P", "Country Q", "Country R", "None of them can be judged without each country's area"],
        answerIndex: 2,
        explanation:
          "Country R has 80 million people but food for only 55 million — more people than its resources support. P has far more food than people (under-population) and Q is balanced. You do not need area: over-population compares people with **resources**, not with land area.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: ["For each country, compare the two numbers.", "Which country has more people than its food can support?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q08",
        question: "Why is a pro-natalist policy described as a **slow** way to fix a shortage of workers?",
        options: [
          "Babies are not counted in the census",
          "Pro-natalist policies usually reduce birth rates",
          "Families cannot claim bonuses until their child turns 20",
          "A baby born today will not join the workforce for around 18–20 years",
        ],
        answerIndex: 3,
        explanation:
          "Even if a bonus raises births straight away, those children only start work about two decades later. That's why ageing countries also use immigration, automation and later retirement. Babies *are* counted in censuses, and Singapore's Baby Bonus is paid in the child's early years.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: ["How old are people when they start full-time work?", "Think about the time lag between birth and work."],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q09",
        question: "Which statement about **youthful** populations is correct?",
        options: [
          "Their main problem is paying pensions",
          "They have a narrow base on a population pyramid",
          "They can bring a 'demographic dividend' if young people get education and jobs",
          "They are found mainly in Europe and Japan",
        ],
        answerIndex: 2,
        explanation:
          "If birth rates fall and a large young generation gets good schooling and jobs, a country gains many workers and relatively few dependants — the **demographic dividend**. Youthful populations have a *wide* base and are found mainly in sub-Saharan Africa; pensions are an ageing-population problem.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: ["Picture a youthful pyramid — wide or narrow at the bottom?", "Which option describes a possible benefit?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q10",
        question: "Why did China move to a **Two-Child Policy** in 2016?",
        options: [
          "To reduce the number of elderly people",
          "Because the population was growing too fast",
          "Because the United Nations ordered it to",
          "To slow population ageing and the shrinking of the working-age population",
        ],
        answerIndex: 3,
        explanation:
          "Decades of low fertility meant fewer young workers and a fast-growing elderly population. Allowing two children aimed to raise births and ease ageing. Growth was already slow, so 'growing too fast' would call for *stricter* limits, not looser ones.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: ["Allowing more children is a move towards raising or lowering births?", "What problem do extra births solve in the long run?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q11",
        question: "Which is the best definition of **over-population**?",
        options: [
          "When there are too many people for the available resources and technology to support at a decent standard of living",
          "When a country has more than 100 million people",
          "When population density is above 1,000 people per km²",
          "When the birth rate is higher than the death rate",
        ],
        answerIndex: 0,
        explanation:
          "Over-population is a **relationship** between people and resources. A fixed number of people or a density threshold can't define it: Singapore is far denser than 1,000 per km² yet supports its people well. A birth rate above the death rate just means the population is growing.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: ["Is over-population a number, or a comparison?", "Test each option against Singapore."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q12",
        question: "India's past family-planning campaigns are often discussed critically. What happened during the **Emergency of 1975–77**?",
        options: [
          "India introduced a Baby Bonus",
          "Millions of people were sterilised, many under pressure or by force, causing a backlash against family planning",
          "India banned immigration",
          "India brought in a strict One-Child Policy",
        ],
        answerIndex: 1,
        explanation:
          "During the Emergency, sterilisation targets led to millions of operations, many forced or pressured. The anger it caused made family planning unpopular for years — an example of how **coercive** anti-natalist policies can backfire. India never had a One-Child Policy; that was China.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: ["India was trying to reduce births — so which options are pro-natalist and can be ruled out?", "Which option was China's policy, not India's?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q13",
        question:
          "Study the pyramid for Country A. Which **policy priority** best fits its population structure over the next 20 years?",
        diagram: PYRAMID_A,
        options: [
          "Building more care homes and raising pension ages",
          "Expanding schools and training, creating jobs, and improving access to family planning",
          "Paying a large Baby Bonus",
          "Recruiting foreign workers to fill job vacancies",
        ],
        answerIndex: 1,
        explanation:
          "Country A is **youthful**: 48% are aged 0–14 and only 6% are 65+. Its children need schools now and jobs soon, and family planning can slow growth. Care homes and a Baby Bonus suit an ageing country; with so many young people about to reach working age, A is unlikely to need foreign workers.",
        difficulty: "challenge",
        guideRef: "ageing-youthful",
        hints: [
          "First describe the pyramid: wide or narrow base? What % are 0–14?",
          "In 20 years, today's 0–14s will be how old?",
          "Which option prepares for lots of young adults?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q14",
        question:
          "A student writes: 'China's gender imbalance proves that the One-Child Policy was a complete failure.' What is the **main weakness** of this argument?",
        options: [
          "It judges the policy on one side-effect and ignores its main aim — slowing population growth — which it did achieve to some extent",
          "China has never had a gender imbalance",
          "Gender imbalance is caused only by migration",
          "The policy was never enforced",
        ],
        answerIndex: 0,
        explanation:
          "To judge success you must test a policy against its **aims**. The gender imbalance is a serious side-effect, but population growth did slow (even if fertility was already falling before 1980). The other options are factually wrong: China did have a high sex ratio at birth, and the policy was enforced, often harshly.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: ["What was the policy *trying* to do?", "Can one negative side-effect alone prove 'complete failure'?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q15",
        question:
          "Singapore's resident fertility rate was about 0.97 in 2023, despite the Baby Bonus and other incentives since 2001. What does this **best** suggest?",
        options: [
          "The Baby Bonus caused the birth rate to fall",
          "Singapore should switch to an anti-natalist policy",
          "Money incentives alone cannot outweigh deeper factors such as housing and childcare costs, work pressure and later marriage",
          "Singapore's total population must be falling quickly",
        ],
        answerIndex: 2,
        explanation:
          "Fertility kept falling *despite* incentives, so other forces are stronger. That doesn't mean the bonus **caused** the fall (correlation is not causation), and Singapore's total population has kept growing slowly because of immigration. Switching to anti-natalism would make ageing worse.",
        difficulty: "challenge",
        guideRef: "population-policies",
        hints: [
          "Two things happening together doesn't mean one caused the other.",
          "Does a low birth rate always mean a falling total population? Think about migration.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q16",
        question:
          "A farming basin produces **1,200 tonnes** of grain a year, and each person needs **0.3 tonnes** of grain a year. The basin currently has **3,200 people**. In terms of food alone, which statement is correct?",
        options: [
          "It is over-populated by 2,000 people because 3,200 is greater than 1,200",
          "It is over-populated by 2,840 people because 1,200 × 0.3 = 360",
          "It is exactly at its optimum population because grain output is positive",
          "Its food carrying capacity is 4,000 people, so it is 800 people below carrying capacity",
        ],
        answerIndex: 3,
        explanation:
          "Food carrying capacity = total grain ÷ grain needed per person = `1,200 ÷ 0.3 = 4,000` people. Because only 3,200 people live there, the basin is **800 people below** its food carrying capacity. A common calculation trap is multiplying `1,200 × 0.3 = 360` instead of dividing by `0.3`, or directly comparing 3,200 people with 1,200 tonnes without converting tonnes into people fed.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Carrying capacity = total food produced ÷ food needed per person.",
          "Dividing by 0.3 makes the number *bigger*, not smaller: 1,200 ÷ 0.3 = ?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q17",
        question:
          "Roughly **3 in 10** people living in Singapore are non-residents (2024), and new citizens and permanent residents are taken in each year. How does this help explain Singapore's overall population trend?",
        options: [
          "It proves that Singapore's resident total fertility rate has climbed back above 2.1",
          "Immigration tops up the workforce and total population, preventing a sudden drop despite a resident TFR of about 0.97",
          "It shows that Singapore has abolished its Baby Bonus and switched back to 'Stop at Two'",
          "Non-residents are mainly retirees aged 65+, which doubles Singapore's pension bill",
        ],
        answerIndex: 1,
        explanation:
          "With resident TFR at about 0.97 (2023), natural births alone would shrink the workforce rapidly; **immigration** (work passes, PRs and new citizens) brings in working-age adults who keep total population and the economy growing. A common misconception is assuming that a very low birth rate automatically means a country's total population must be falling — migration can offset low fertility.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Total population change depends on births, deaths *and* migration.",
          "Why does Singapore grant work passes, permanent residence and new citizenship alongside its Baby Bonus?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q18",
        question:
          "In **Japan**, adult nappies have been reported to outsell baby nappies, whereas in **Niger** about half of all people are under 15. What would worry each country's finance minister **most**?",
        options: [
          "Japan's minister worries about too few workers funding pensions and hospital beds; Niger's worries about funding enough schools now and jobs later",
          "Japan's minister worries about overcrowded primary schools; Niger's worries about paying rising pensions for retirees",
          "Both ministers worry mainly about shrinking total populations caused by low fertility",
          "Neither country faces budget pressure because working-age adults make up over 80% of both populations",
        ],
        answerIndex: 0,
        explanation:
          "Japan and Niger face opposite age-structure pressures: Japan's **ageing** population (~29% aged 65+) strains pensions and healthcare paid for by fewer workers, whereas Niger's **youthful** population (~49% aged 0–14) strains schools, maternal healthcare and future job creation. A frequent exam mistake is swapping the spending pressures of ageing and youthful countries.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Match each country to its dominant dependant group: elderly (65+) in Japan versus children (0–14) in Niger.",
          "What public services does each of those age groups need most?",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q19",
        question:
          "China allowed two children in **2016**, three children in **2021**, and announced a national childcare subsidy in **2025** — yet its fertility rate stayed around **1.0–1.2** and its population fell in 2022, 2023 and 2024. Which geographical process **best** explains why births did not bounce back?",
        options: [
          "China reintroduced heavy fines on families having a second child after 2021",
          "Life expectancy in China fell sharply below 50 years, cutting the number of adults",
          "Reverse population momentum (far fewer women of childbearing age after decades of one-child rules) combined with high child-rearing costs and small-family norms",
          "Massive emigration removed more than 100 million people from China every year",
        ],
        answerIndex: 2,
        explanation:
          "Shrinking each generation for 35 years left far fewer young women of childbearing age — **population momentum working in reverse** — while modern housing, education and career costs made small families the norm even after legal limits were lifted. A frequent misconception is assuming that relaxing a law immediately restores old birth rates; demographic structure and family expectations change much more slowly.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "After 35 years of one-child families, how large is the group of young adults now old enough to become parents?",
          "Even if couples *can* legally have three children, why might they still choose one or none?",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m3-q20",
        question:
          "Suppose a severe multi-year **drought and soil erosion** reduce farmland output across a country while its population stays the same. How does this change the country's **optimum population curve**?",
        diagram: OPTIMUM_GRAPH,
        options: [
          "The curve shifts up and to the right because people automatically invent new crops overnight",
          "The curve stays identical and the country simply slides left from Q to P",
          "The curve becomes a flat horizontal line because resources no longer affect living standards",
          "The entire curve shifts down and to the left, giving a lower optimum population and a lower standard of living per person",
        ],
        answerIndex: 3,
        explanation:
          "The optimum population is **not fixed**: while better technology shifts the curve *up and right*, drought, soil erosion or war shrink available resources, shifting the entire curve **down and left** so fewer people can be supported well. A classic exam trap is sliding a dot *along* the fixed curve when resources themselves change — sliding along the curve only shows population changing while resources and technology stay fixed.",
        difficulty: "challenge",
        guideRef: "over-under-population",
        hints: [
          "Look at the x-axis label: the drawn curve assumes resources and technology are **fixed**.",
          "If resources are damaged by drought, does the same number of people get a higher or lower standard of living?",
          "Compare this with better technology (which moves the peak up and right) — drought does the opposite.",
        ],
        strategy: "Read the key first",
      },
    ],
  },
  // =========================== MCQ PAPER 4 ===========================
  {
    id: "population-problems-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "population-problems-m4-q01",
        question:
          "Alongside Canada, which country is most frequently used by geographers as an example of **under-population**?",
        options: ["Japan", "Niger", "Australia", "Singapore"],
        answerIndex: 2,
        explanation:
          "**Australia** (like Canada) has a vast land area and abundant mineral, energy and agricultural resources relative to its population size, so it can support more people to develop those resources fully. A common misconception is picking Niger simply because it has a low population density — Niger's droughts, poor soils and limited technology mean it struggles to support its people, so low density does not equal under-population.",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["Look for a huge, resource-rich country with relatively few people."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q02",
        question: "Which **two** changes work together to create an **ageing population**?",
        options: [
          "Low birth rates and high life expectancy",
          "High birth rates and low life expectancy",
          "High birth rates and high infant mortality",
          "Falling life expectancy and rapid immigration of children",
        ],
        answerIndex: 0,
        explanation:
          "Low birth rates shrink the share of children at the base of the pyramid, while **high life expectancy** means more people live past 65, widening the top. A frequent trap is naming *only* longer life expectancy or mixing up the causes with a youthful population (high birth rates).",
        difficulty: "warmup",
        guideRef: "ageing-youthful",
        hints: ["Think of both ends of a population pyramid: what shrinks the bottom, and what widens the top?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q03",
        question: "Which country launched the **world's first national family-planning programme** in **1952**?",
        options: ["China", "Singapore", "France", "India"],
        answerIndex: 3,
        explanation:
          "**India** launched the world's first national family-planning programme in **1952** to slow rapid population growth. Many students mistakenly pick China because of the fame of the One-Child Policy, but China's One-Child Policy did not begin until 1979–80 (after its 1970s 'Later, Longer, Fewer' drive).",
        difficulty: "warmup",
        guideRef: "population-policies",
        hints: ["This South Asian country started its national family-planning programme nearly 30 years before China's One-Child Policy."],
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q04",
        question:
          "Roughly how large was **China's** population by **1980**, when leaders rolled out the One-Child Policy nationwide?",
        options: ["About 300 million", "Nearly 1 billion", "About 2 billion", "About 124 million"],
        answerIndex: 1,
        explanation:
          "By **1980**, China had **nearly 1 billion people**, and leaders feared further rapid growth would block economic development and cause shortages of food, jobs and housing. Watch out for mixing up 1980 China with Japan's mid-2020s population (about 124 million) or exaggerating China's total to 2 billion (even at its peak it was around 1.4 billion).",
        difficulty: "warmup",
        guideRef: "china-one-child",
        hints: ["China's population peaked around 1.4 billion in the early 2020s — it was already close to a major round number in 1980."],
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q05",
        question:
          "In the **pizza analogy** for over-, under- and optimum population, what does a **bigger oven** that bakes a larger pizza represent?",
        options: [
          "Better technology, which increases available resources so more people can live well",
          "A sudden increase in the birth rate that creates more mouths to feed",
          "An anti-natalist policy that reduces the number of people sharing the pizza",
          "Emigration that removes diners from the table",
        ],
        answerIndex: 0,
        explanation:
          "A bigger oven makes a larger pizza so more people can share a full meal — just as **new technology** (irrigation, high-yield seeds, desalination) raises resources and optimum population. Students sometimes mistake the bigger oven for adding more people or removing people, which changes the *diners* rather than the *size of the pizza*.",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["In the analogy, diners = people and pizza = resources. What makes the pizza bigger?"],
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q06",
        question:
          "In early-2020s rounded figures, about half (49%) of **Niger's** population is aged 0–14. Roughly what percentage of Niger's population is aged **65 and over**?",
        options: ["About 29%", "About 15%", "About 48%", "About 3%"],
        answerIndex: 3,
        explanation:
          "Only **about 3%** of Niger's people are aged 65+ (with ~49% aged 0–14 and ~48% aged 15–64), giving it an extremely narrow pyramid top. Common traps are picking 29% (Japan's 65+ share), 15% (China's 2024 65+ share), or 48% (Niger's *working-age* share).",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Niger has a classic wide-base, very narrow-top youthful pyramid.",
          "Remember that 49% are 0–14 and 48% are 15–64 — what is left out of 100%?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q07",
        question:
          "Which of these was a **disincentive** used during Singapore's 1970s **'Stop at Two'** campaign?",
        options: [
          "Cash gifts of S$13,000 for families having a third child",
          "Priority for HDB flats for couples with four or more children",
          "Higher hospital delivery fees and lower priority in primary-school registration for third and later children",
          "Compulsory sterilisation for all couples with one child",
        ],
        answerIndex: 2,
        explanation:
          "'Stop at Two' used financial and practical **disincentives** — such as higher hospital delivery fees and lower priority in primary-school registration — to make third and later children less attractive. A common trap is confusing these 1970s disincentives with today's pro-natalist incentives (Baby Bonus cash gifts and HDB priority) or with coercive sterilisations used during India's Emergency.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "A disincentive makes having an extra child more costly or less convenient.",
          "Rule out modern Baby Bonus rewards and coercive measures from other countries.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q08",
        question:
          "Besides rural families whose first child was a girl and many ethnic minorities, which other group was **later** allowed to have **two children** under China's One-Child Policy?",
        options: [
          "All government workers in Beijing and Shanghai",
          "Couples where both parents were themselves only children",
          "Any couple whose first child was a boy",
          "Families who refused to register their first child",
        ],
        answerIndex: 1,
        explanation:
          "To ease the growing 4-2-1 burden on single-child generations, China later granted an exception allowing **couples who were both only children** to have two children. Watch out for the misconception that government workers in big cities had looser rules — state workers in cities actually faced the strictest enforcement, including possible job loss.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Think about the 4-2-1 problem: which couples would otherwise pass that burden straight to one child?",
          "Remember that city state workers faced the *strictest* enforcement, not exemptions.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q09",
        question: "Which of these is a typical sign or problem of **under-population**?",
        options: [
          "Overcrowded shanty towns and severe water shortages",
          "Very high unemployment because too many people chase too few jobs",
          "Farmland stripped bare by too many subsistence farmers",
          "Labour shortages, empty farmland and public services that cost too much per person to run",
        ],
        answerIndex: 3,
        explanation:
          "An **under-populated** area has too few workers to develop its resources fully, leaving empty farmland, unfilled job vacancies and high per-person costs for running roads, railways and hospitals. The other three descriptions — overcrowding, mass unemployment and overused land — are classic signs of **over-population**, not under-population.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "What happens to the cost of building a road or hospital per taxpayer when very few people live in a huge region?",
          "Three of the options describe shortages caused by *too many* people.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q10",
        question: "What do geographers mean by the **'silver economy'** in an ageing country?",
        options: [
          "Goods and services — such as healthcare, travel and assistive technology — bought by older consumers",
          "Mining precious metals to pay for state pensions",
          "Taxes collected exclusively from young workers aged 15–24",
          "The fall in house prices when rural villages empty out",
        ],
        answerIndex: 0,
        explanation:
          "The **silver economy** is an *opportunity* of an ageing population: healthy retirees spend savings on leisure travel, healthcare and assistive technology, creating businesses and jobs. A common trap is reading 'silver' literally as metal mining or assuming every term linked to ageing describes a problem.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "'Silver' refers to grey/silver hair — which age group is spending money?",
          "Is the silver economy listed as a problem or an opportunity of ageing?",
        ],
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q11",
        question:
          "For births from **2023**, how does Singapore's **Baby Bonus cash gift** encourage families to have a third child rather than stopping at two?",
        options: [
          "It pays nothing for the first two children and only begins at the third child",
          "It gives about S$11,000 for the first child, then cuts the payment in half for each later child",
          "It gives about S$11,000 for each of the first two children and a larger gift of about S$13,000 from the third child onwards",
          "It fines parents who stop at one or two children",
        ],
        answerIndex: 2,
        explanation:
          "For births from 2023, Singapore's Baby Bonus cash gift provides **about S$11,000** for each of the first two children and steps up to **about S$13,000** from the third child onwards, rewarding bigger families alongside Child Development Account top-ups. A common trap is confusing pro-natalist rewards with penalties or thinking payments shrink for larger families (which would act like an anti-natalist disincentive).",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "A pro-natalist policy wants to encourage *larger* families — should the gift for a third child be smaller or larger?",
          "Singapore's Baby Bonus uses incentives (rewards), never fines.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q12",
        question:
          "Why did many families in China traditionally have a strong **preference for sons** during the One-Child Policy era?",
        options: [
          "Daughters were legally barred from attending school in China",
          "Sons traditionally carried on the family name and were expected to care for parents in old age",
          "One-child certificates were only awarded to families with a son",
          "Boys received free university places whereas girls paid double fees",
        ],
        answerIndex: 1,
        explanation:
          "Traditionally, **sons carried the family name and supported their parents in old age**, whereas daughters joined their husband's family after marriage — so when strict birth limits allowed only one child, pressure to have a son intensified. Watch out for the misconception that the law itself banned girls from school or certificates; in fact, only-child girls in cities often gained *better* access to education.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Think about family traditions and who looked after elderly parents when pensions were limited.",
          "Were girls legally barred from certificates, or was son preference a cultural tradition?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q13",
        question:
          "Around **2022**, an average person in the **USA** was responsible for roughly **14–15 tonnes** of CO₂ a year, compared with roughly **0.1 tonnes** for an average person in **Niger**. Roughly how many times larger is the USA's per-person CO₂ footprint?",
        options: [
          "Over 100 times larger (about 140–150 times)",
          "About 14 times larger",
          "About twice as large",
          "About 10 times smaller because the USA has fewer children per woman",
        ],
        answerIndex: 0,
        explanation:
          "Dividing `14 ÷ 0.1 = 140` and `15 ÷ 0.1 = 150` shows an average person in the USA emits **over 100 times** as much CO₂ as an average person in Niger. A common numeracy trap is dividing `14 ÷ 1 = 14` instead of `14 ÷ 0.1 = 140`, which understates the consumption gap tenfold.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Calculate 14 ÷ 0.1 and 15 ÷ 0.1 carefully.",
          "Remember that dividing by 0.1 is the same as multiplying by 10.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q14",
        question: "Since roughly which year has **Japan's** total population been **falling**?",
        options: ["About 1960", "About 1980", "About 2010", "About 2022"],
        answerIndex: 2,
        explanation:
          "Japan's total population has been **falling since about 2010** due to decades of low fertility (about 1.2 in 2023) and a huge elderly share (about 29% aged 65+ in 2024). A frequent exam trap is mixing up Japan's ~2010 turning point with **2022**, which is when *China's* population began to fall.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Japan began shrinking roughly a decade *before* China did.",
          "2022 was China's turning point — which date is about 12 years earlier?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q15",
        question:
          "Why did families in traditional **farming societies** without state pensions often choose to have **many children**?",
        options: [
          "Governments paid generous Baby Bonuses to farming families",
          "Raising children in rural areas was legally required to avoid fines",
          "High urbanisation and long university courses encouraged large families",
          "Children helped with farm work and provided old-age security for their parents",
        ],
        answerIndex: 3,
        explanation:
          "In farming societies without state pensions, children were an economic benefit — they provided labour on the farm and cared for parents in old age. As countries develop, the balance flips: children become costly (housing, school fees, years of education) and women gain careers, so families shrink on their own. Students sometimes confuse the incentives of farming societies with modern urban pro-natalist schemes.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Weigh the benefits and costs of children when there are no pensions and lots of farm chores.",
          "Why do family sizes shrink once countries urbanise and build pension systems?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q16",
        question:
          "In one Chinese district during the 2000s, **12,000 boys** and **10,000 girls** were born in a year. What was the **sex ratio at birth** (boys per 100 girls), and how does it compare with the natural level?",
        options: [
          "55 boys per 100 girls — far below the natural level of about 105",
          "120 boys per 100 girls — 15 above the natural level of about 105",
          "83 boys per 100 girls — 22 below the natural level of about 105",
          "105 boys per 100 girls — exactly at the natural level",
        ],
        answerIndex: 1,
        explanation:
          "Sex ratio at birth = `boys ÷ girls × 100 = 12,000 ÷ 10,000 × 100 = 120` boys per 100 girls, which is **15 above** the natural baseline of about 105 (matching some yearly estimates in China in the 2000s). Common traps are dividing boys by *all* babies (`12,000 ÷ 22,000 ≈ 55%`) or dividing upside down (`10,000 ÷ 12,000 × 100 ≈ 83`).",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "Formula: sex ratio at birth = boys ÷ girls × 100.",
          "Be sure to divide by the number of girls (10,000), not by the total number of babies (22,000).",
          "Compare your result with the natural level of about 105.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q17",
        question:
          "In **Thomas Malthus's** model, population doubles every **25 years** while food rises by **1 unit** every 25 years. Starting from 1 unit of each, what are the population and food units after **75 years**?",
        options: [
          "Population 4 units, food 4 units",
          "Population 6 units, food 4 units",
          "Population 8 units, food 4 units",
          "Population 16 units, food 5 units",
        ],
        answerIndex: 2,
        explanation:
          "75 years = **3 periods** of 25 years. Population doubles three times (`1 → 2 → 4 → 8` units), while food adds 1 three times (`1 → 2 → 3 → 4` units). Watch out for two classic traps: multiplying `2 × 3 = 6` instead of doubling repeatedly, or computing 4 periods (`100 years` → 16 and 5) by miscounting the starting value.",
        difficulty: "challenge",
        guideRef: "over-under-population",
        hints: [
          "How many 25-year periods fit into 75 years?",
          "Trace each period carefully from the starting 1: Population doubles each step; Food adds 1 each step.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q18",
        question:
          "In a fictional ageing country called **Taldor**, **6 million** people are aged 0–14, **24 million** are aged 15–64, and **18 million** are aged 65+. How many dependants are there for every 100 people of working age?",
        options: ["100", "24", "75", "25"],
        answerIndex: 0,
        explanation:
          "Total dependants = `6 + 18 = 24 million`, and working-age adults = `24 million`. Dividing gives `24 ÷ 24 × 100 = 100` dependants per 100 working-age people (one dependant per worker). Common mistakes are giving the raw total of dependants in millions (`24`), counting only elderly dependants (`18 ÷ 24 × 100 = 75`), or counting only children (`6 ÷ 24 × 100 = 25`).",
        difficulty: "challenge",
        guideRef: "ageing-youthful",
        hints: [
          "Add *both* dependent age groups first: 0–14 (6 million) and 65+ (18 million).",
          "Divide total dependants by the 15–64 working-age group (24 million), then multiply by 100.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q19",
        question:
          "Why did Singapore's 1970s **'Stop at Two'** campaign cut fertility rapidly, whereas its pro-natalist **Baby Bonus** (since 2001) has not lifted fertility back towards 2.1?",
        options: [
          "Singaporeans in the 1970s did not know what replacement level fertility was, whereas modern couples do",
          "'Stop at Two' worked *with* social changes (rising living costs, women's education and careers), whereas the Baby Bonus pushes *against* those same forces",
          "The Baby Bonus is actually an anti-natalist policy designed to keep TFR below 1.0",
          "Singapore stopped paying hospital subsidies after 2001, cancelling out the Baby Bonus",
        ],
        answerIndex: 1,
        explanation:
          "Population policies work fastest when they **go with** wider social and economic change: in the 1970s, rising housing/school costs and growing female education already pushed couples towards smaller families, so 'Stop at Two' accelerated the drop. By contrast, a cash gift pushes *against* decades of childcare, housing and career costs. Calling the Baby Bonus anti-natalist is a classic exam mistake.",
        difficulty: "challenge",
        guideRef: "population-policies",
        hints: [
          "How does economic development (education, careers, high living costs) naturally affect family size?",
          "Compare whether each policy was pushing in the *same* direction as those forces or the *opposite* direction.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-problems-m4-q20",
        question:
          "China's **2020 census** recorded roughly **35 million more males than females** across the population. Which long-term social consequence is most directly linked to this imbalance?",
        options: [
          "China's total fertility rate automatically climbed above 2.1",
          "China's dependency ratio fell to zero because men do not retire",
          "The 4-2-1 problem disappeared because families had more sons",
          "Millions of men may never be able to find a wife, especially in poorer rural areas",
        ],
        answerIndex: 3,
        explanation:
          "Decades of elevated sex ratios at birth (around 117–118 boys per 100 girls in the 2000 and 2010 censuses) left about **35 million more males than females** by 2020, meaning millions of men may never marry — which also further reduces future births. A common trap is thinking more males raises fertility; in fact, *fewer women* of childbearing age lowers total births further.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "When adult men outnumber adult women by tens of millions, what happens to marriage prospects?",
          "Check whether having fewer women of childbearing age raises or lowers future births.",
        ],
        strategy: "Cause → process → effect",
      },
    ],
  },
  // =========================== MCQ PAPER 5 ===========================
  {
    id: "population-problems-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "population-problems-m5-q01",
        question:
          "What name is given to the **1960s** farming breakthrough (high-yield crops, fertilisers and irrigation) that let world food output grow faster than population, supporting Boserup's view globally?",
        options: [
          "The Demographic Dividend",
          "The Green Revolution",
          "The Silver Economy",
          "The Industrial Check",
        ],
        answerIndex: 1,
        explanation:
          "The **Green Revolution** of the 1960s introduced high-yield seeds, chemical fertilisers and expanded irrigation, raising food output per person worldwide and making Boserup's optimistic view look closer to global reality than Malthus's prediction. A common trap is mixing up the Green Revolution with the *demographic dividend* (which is an economic boost from a large working-age share, not a farming breakthrough).",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["Think of a 'revolution' named after the colour of growing crops."],
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q02",
        question:
          "Roughly what was **Japan's** total fertility rate in **2023**, far below the replacement level of 2.1?",
        options: [
          "About 5.8 children per woman",
          "About 6.0 children per woman",
          "About 2.1 children per woman",
          "About 1.2 children per woman",
        ],
        answerIndex: 3,
        explanation:
          "Japan's fertility rate was **about 1.2 children per woman** (2023), well below replacement level (2.1), contributing to its rapid ageing and shrinking population. Watch out for confusing Japan with Niger (about 6) or with Singapore in 1960 (about 5.8).",
        difficulty: "warmup",
        guideRef: "ageing-youthful",
        hints: ["Japan's rate is well below replacement (2.1), and slightly higher than Singapore's 0.97."],
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q03",
        question:
          "Alongside its cash gift, which savings scheme in **Singapore's** pro-natalist package receives government top-ups to help parents pay for childcare and medical costs?",
        options: [
          "The Child Development Account",
          "The One-Child Certificate",
          "The Emergency Family Fund",
          "The Silver Economy Pass",
        ],
        answerIndex: 0,
        explanation:
          "Singapore's Baby Bonus includes both a cash gift and a **Child Development Account (CDA)** with government top-ups to offset early-childhood expenses. A common trap is confusing it with China's *one-child certificate*, which was an **anti-natalist** reward for stopping at one child.",
        difficulty: "warmup",
        guideRef: "population-policies",
        hints: ["It is a dedicated bank account opened in the child's name that the government tops up."],
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q04",
        question: "Roughly what percentage of **China's** population was aged **65 and over** in **2024**?",
        options: ["About 3%", "About 29%", "About 15%", "About 49%"],
        answerIndex: 2,
        explanation:
          "By **2024**, **about 15%** of China's people were aged 65+ and rising quickly, reflecting decades of low fertility and longer life expectancy. Common traps are picking 29% (Japan's 65+ share), 3% (Niger's 65+ share), or 49% (Niger's *under-15* share).",
        difficulty: "warmup",
        guideRef: "china-one-child",
        hints: ["China is ageing fast, roughly halfway to Japan's 29% aged 65+."],
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q05",
        question:
          "**Niger** struggles to feed many of its families because of droughts, poor soils and limited technology, yet its population density is low. Roughly how many people live per km² in Niger?",
        options: [
          "About 8,000 people per km²",
          "About 1,000 people per km²",
          "About 500 people per km²",
          "About 20 people per km²",
        ],
        answerIndex: 3,
        explanation:
          "Niger has only **about 20 people per km²** (compared with Singapore's ~8,000 per km²), disproving the misconception that a huge, sparsely populated country cannot experience resource strain. Students often assume any country facing food shortages must have a very high density like 1,000 or 8,000 per km².",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["Compare Niger's vast dry territory with Singapore's ~8,000 people per km²."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q06",
        question:
          "In **Singapore**, roughly what share of citizens is aged **65 and over** today, and what is it projected to reach by **2030**?",
        options: [
          "Roughly 1 in 20 today, rising to about 1 in 10 by 2030",
          "Roughly 1 in 5 today, heading for about 1 in 4 by 2030",
          "Roughly 1 in 2 today, falling to about 1 in 3 by 2030",
          "Roughly 1 in 50 today, staying unchanged until 2030",
        ],
        answerIndex: 1,
        explanation:
          "Roughly **1 in 5** Singapore citizens (about 20%) is aged 65+ today, heading towards **about 1 in 4** (25%) by 2030 — one of the fastest ageing transitions in the world. Watch out for underestimating Singapore's pace of ageing (1 in 20 is far too low) or assuming half the country is already elderly (1 in 2 is far too high).",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Convert fractions to percentages: 1 in 5 = 20%; 1 in 4 = 25%.",
          "Singapore is ageing rapidly and approaching Japan's 29% aged 65+.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q07",
        question:
          "Alongside cash payments and childcare subsidies, which **housing** measure does Singapore use to encourage couples to start and grow families?",
        options: [
          "Giving priority for HDB flats to families",
          "Charging higher property taxes on families with three children",
          "Banning couples without children from renting apartments",
          "Giving free farmland to couples who move out of the city",
        ],
        answerIndex: 0,
        explanation:
          "Because housing cost and availability are major barriers to starting a family in Singapore, the government offers **priority for HDB flats** for families alongside the Baby Bonus, CDA top-ups and longer paternity leave. A common trap is picking punitive measures like extra taxes or bans — Singapore's modern policy relies on *incentives*, not penalties.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "What is the main form of public housing in Singapore?",
          "Pro-natalist policies reward families rather than punishing childless couples.",
        ],
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q08",
        question:
          "Under China's One-Child Policy, what happened to some children born **outside** the rules when parents hid the birth or could not afford the fines?",
        options: [
          "They automatically received a one-child certificate and free university education",
          "They were sent abroad under China's immigration policy",
          "They were never officially registered, leaving them without an official identity",
          "They were counted twice in China's national census",
        ],
        answerIndex: 2,
        explanation:
          "To avoid harsh fines or punishment, some parents did not register unauthorised extra children, leaving those children **without an official identity** and making access to schooling, healthcare and legal rights very difficult. A common misconception is thinking unauthorised children still qualified for one-child benefits — those certificates were strictly for couples who obeyed the one-child limit.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "If a family hides an extra birth to avoid fines, what official document does the child lack?",
          "Rule out options that claim rule-breakers received policy rewards.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q09",
        question:
          "Geographers summarise human pressure on Earth's resources as **numbers × consumption × technology**. What does this summary show?",
        options: [
          "Resource pressure depends on population size, how much each person consumes, and how efficiently technology uses resources — all acting together",
          "Only total population size determines whether a country damages its environment",
          "High-consumption countries put zero pressure on the planet if their birth rate is low",
          "Technology always increases pollution and can never reduce resource pressure",
        ],
        answerIndex: 0,
        explanation:
          "Multiplying **numbers × consumption × technology** captures both sides of the debate: rich countries with huge consumption per person (like the USA at ~14–15 tonnes of CO₂/year) create heavy pressure even with slower population growth, while total population numbers and cleaner or more efficient technology also matter. A common trap is choosing an extreme view that blames *only* numbers or *only* consumption.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Why are all three words joined by multiplication signs rather than picking just one?",
          "Reject any option that claims one of the three factors does not matter at all.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q10",
        question:
          "Alongside keeping older workers employed beyond 65 and trialling care-home robots, what policy step did **Japan** take from **2019** to ease labour shortages?",
        options: [
          "Cutting its retirement age from 65 to 55",
          "Introducing a strict 'Stop at Two' campaign",
          "Closing rural hospitals to save government funds",
          "Opening new work visas to bring in overseas workers",
        ],
        answerIndex: 3,
        explanation:
          "From **2019**, Japan opened **new work visas** to help fill acute worker shortages in sectors such as care and construction, complementing longer working lives and robotics. A frequent mistake is assuming Japan completely refuses all foreign workers — while large-scale immigration has been sensitive, Japan has gradually opened targeted work visas.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Which option brings working-age adults into Japan relatively quickly?",
          "Rule out anti-natalist rules and lower retirement ages, which would worsen worker shortages.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q11",
        question:
          "**France's** long-running pro-natalist policies helped keep its TFR around **2.0** in 2010 — among Europe's highest. Roughly what had France's TFR fallen to by **2023–24**?",
        options: [
          "About 3.5 children per woman",
          "About 1.6–1.7 children per woman",
          "About 0.5 children per woman",
          "About 2.8 children per woman",
        ],
        answerIndex: 1,
        explanation:
          "Even with generous allowances, tax cuts and subsidised crèches, France's TFR dipped from about 2.0 (2010) to **about 1.6–1.7** in 2023–24 — still well above Singapore's 0.97, yet below the 2.1 replacement level. A common exam trap is assuming France's pro-natalist policies have pushed its fertility *above* 2.1.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Has France's fertility stayed above replacement level (2.1), or slipped slightly below it?",
          "It remains noticeably higher than Singapore's 0.97 and Japan's 1.2.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q12",
        question:
          "China's government claimed the One-Child Policy prevented **about 400 million births**, yet many demographers dispute this figure. What is their main reason?",
        options: [
          "China had no way to count total population before 2020",
          "China's birth rate actually rose during the 1980s and 1990s",
          "Fertility had already fallen from about 6 to under 3 in the 1970s under voluntary measures and development, so many of those births would not have happened anyway",
          "The policy only ran for five years before being cancelled",
        ],
        answerIndex: 2,
        explanation:
          "The 400 million estimate assumes fertility would have stayed very high without the 1980 law — ignoring that China's TFR had already dropped dramatically in the 1970s under 'Later, Longer, Fewer' and wider economic change, just as fertility fell voluntarily in Thailand and Kerala. Students often accept the 400 million claim uncritically without checking the pre-1980 trend.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "To estimate how many births a policy *prevented*, what do you have to guess about what would have happened without it?",
          "Recall how much China's TFR had already dropped during the 1970s.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q13",
        question:
          "Why is a country's **optimum population** usually **lower** than its maximum **carrying capacity**?",
        options: [
          "Carrying capacity only counts adults aged 15–64, whereas optimum population counts everyone",
          "Optimum population means the smallest population a country can possibly have",
          "Carrying capacity ignores food and water, whereas optimum population only counts farmland",
          "Optimum population gives the highest standard of living per person, whereas carrying capacity stretches resources to the largest number of people that can be supported sustainably",
        ],
        answerIndex: 3,
        explanation:
          "At **optimum population**, each person enjoys the *highest possible standard of living* from available resources and technology. Pushing up to maximum **carrying capacity** packs in the largest sustainable headcount, meaning resources are shared more thinly per person. A classic misconception is treating 'optimum' (best) and 'maximum' (most) as synonyms.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Compare the key word in each definition: 'highest standard of living' versus 'largest population sustainably supported'.",
          "Think of sharing a pizza: does the largest crowd that avoids starving get as many slices each as the ideal group size?",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q14",
        question:
          "According to **UN projections**, what could happen to **Niger's** total population by around **2050**?",
        options: [
          "It could roughly double, rapidly raising demand for schools, food, water and jobs",
          "It could fall by half because of an ageing population",
          "It will stay completely unchanged because fertility is at replacement level",
          "It will fall below Japan's population because of low birth rates",
        ],
        answerIndex: 0,
        explanation:
          "With a fertility rate of about 6 children per woman and nearly half its people under 15, UN projections show Niger's population could **roughly double by about 2050**, sharply increasing demand for schools, maternal healthcare, jobs, food and water. A common trap is confusing Niger's rapid growth with ageing countries like Japan, whose populations are already falling.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Niger has one of the highest fertility rates in the world (~6 children per woman).",
          "What happens to a country's size over 25–30 years when birth rates stay very high?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q15",
        question:
          "After decades of spreading education, healthcare and voluntary family planning, roughly what was **India's** national total fertility rate in **2019–21**?",
        options: [
          "About 6.0 children per woman",
          "About 2.0 children per woman",
          "About 0.97 children per woman",
          "About 4.5 children per woman",
        ],
        answerIndex: 1,
        explanation:
          "India's national TFR reached **about 2.0** in 2019–21 — right around replacement level — showing that voluntary family planning and rising female education can bring fertility down without a one-child law. Many students mistakenly assume India still has a very high fertility rate like Niger (~6.0) because its total population is still growing due to a young age structure.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "India overtook China in total population, yet its *fertility rate* has fallen close to replacement level.",
          "Recall that replacement level is about 2.1 children per woman.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q16",
        question:
          "In **2025**, China announced a national childcare subsidy of **about 3,600 yuan a year** per child under three. Based on evidence from Singapore and China's earlier U-turns, why is this measure unlikely to cause a rapid baby boom?",
        options: [
          "Because China still fines couples who have a second or third child",
          "Because Chinese parents are not allowed to spend childcare subsidies on babies",
          "Because modest cash payments rarely outweigh high housing, education and career costs, and decades of one-child rules left far fewer young women of childbearing age",
          "Because China's fertility rate is already above 2.1, so families do not want extra children",
        ],
        answerIndex: 2,
        explanation:
          "Just as Singapore's much larger Baby Bonus did not lift TFR above 0.97, a modest subsidy of about 3,600 yuan a year covers only a tiny fraction of raising a child, while **reverse population momentum** means smaller cohorts of young adults exist to become parents. Watch out for the trap of thinking China still fines second or third children — the Three-Child Policy has been in place since 2021.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "Compare a subsidy for children under three with the total cost of raising a child through school and university.",
          "Remember both economic costs *and* the smaller number of young parents left after 35 years of one-child families.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q17",
        question:
          "Study the graph of standard of living against population size (resources and technology fixed). A country at point **P** welcomes a wave of skilled immigrants. How does it move along the curve, and why?",
        diagram: OPTIMUM_GRAPH,
        options: [
          "Rightwards from P towards Q, raising standard of living because extra workers unlock underused resources and share the cost of services",
          "Leftwards away from Q, lowering standard of living because immigrants always reduce living standards",
          "Straight past Q to R automatically, causing immediate famine",
          "Off the curve entirely because immigration changes technology rather than population size",
        ],
        answerIndex: 0,
        explanation:
          "Point **P** lies on the **under-populated** left slope: adding people moves the country **rightwards towards Q** (the optimum peak), so standard of living per person *rises* as labour shortages ease and services become cheaper per head. A common trap is thinking adding people always harms living standards — that only applies *beyond* Q, on the over-populated right slope.",
        difficulty: "challenge",
        guideRef: "over-under-population",
        hints: [
          "Which side of peak Q is point P on — under-populated or over-populated?",
          "Adding immigrants increases population size, so move *right* along the x-axis and watch whether the curve goes up or down.",
        ],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q18",
        question:
          "Study the age-structure table for two fictional countries.\n\n| Age group | Country X | Country Y |\n|---|---|---|\n| 0–14 | 45% | 15% |\n| 15–64 | 50% | 55% |\n| 65+ | 5% | 30% |\n\nUsing `dependency ratio = (0–14 + 65+) ÷ 15–64 × 100`, which statement is correct?",
        options: [
          "Country Y has the higher dependency ratio (about 122 vs 100) because it has more elderly people",
          "Both countries have the exact same dependency ratio of 50",
          "Country X has a dependency ratio of 50 and Country Y has a dependency ratio of 45",
          "Country X has the higher dependency ratio (100 vs about 82) because its huge youth share leaves a smaller working-age share",
        ],
        answerIndex: 3,
        explanation:
          "Country X: `(45 + 5) ÷ 50 × 100 = 50 ÷ 50 × 100 = 100`. Country Y: `(15 + 30) ÷ 55 × 100 = 45 ÷ 55 × 100 ≈ 82`. So **Country X** actually has the higher overall dependency ratio (mostly children), whereas Country Y's ratio of 82 is driven mostly by elderly dependants. Classic traps include forgetting to divide by the working-age group (giving 50 and 45) or dividing upside down (`55 ÷ 45 × 100 ≈ 122`).",
        difficulty: "challenge",
        guideRef: "ageing-youthful",
        hints: [
          "For each country, add 0–14 and 65+ first to find total dependants.",
          "Divide dependants by the 15–64 working-age percentage, then multiply by 100.",
          "Check that you put dependants on top and workers on the bottom.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q19",
        question:
          "Singapore's resident total fertility rate fell from about **1.8** in 1990 to about **1.2** in 2010. Calculate the **percentage change** to 1 decimal place.",
        options: ["+33.3%", "−50.0%", "−33.3%", "−0.6%"],
        answerIndex: 2,
        explanation:
          "Percentage change = `(new − old) ÷ old × 100 = (1.2 − 1.8) ÷ 1.8 × 100 = −0.6 ÷ 1.8 × 100 = −33.3%`. Watch out for dividing by the *new* value 1.2 (`−50.0%`), dropping the negative sign (`+33.3%`), or leaving the raw subtraction (`−0.6%`) instead of finding the percentage.",
        difficulty: "challenge",
        guideRef: "population-policies",
        hints: [
          "Find `new − old`: 1.2 − 1.8 = ?",
          "Divide that change by the **original** (1990) value of 1.8, then multiply by 100.",
          "Keep the minus sign to show a decrease.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m5-q20",
        question:
          "In the debate against China's One-Child Policy, which **two places** are cited as evidence that **voluntary** policies could cut fertility sharply without strict legal limits?",
        options: [
          "Japan and Australia",
          "Thailand and Kerala",
          "Niger and Nigeria",
          "Canada and France",
        ],
        answerIndex: 1,
        explanation:
          "Critics of China's One-Child Policy point to **Thailand** and the Indian state of **Kerala**, both of which achieved steep fertility declines through voluntary family planning, girls' education and healthcare — suggesting China did not need coercive limits. A common trap is picking Japan and France (which have pro-natalist concerns) or Niger and Nigeria (which still have high fertility rates).",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "Look for two Asian places that lowered high birth rates sharply using education and voluntary family planning.",
          "Rule out countries that are currently under-populated, youthful, or trying to raise births.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
  // =========================== MCQ PAPER 6 ===========================
  {
    id: "population-problems-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "population-problems-m6-q01",
        question:
          "Which event would **lower** a farming region's optimum population and carrying capacity?",
        options: [
          "Introducing high-yield seeds and modern fertilisers",
          "Building new irrigation canals across dry farmland",
          "Opening trade links to import affordable grain",
          "Prolonged drought, soil erosion or war damaging farmland and water supplies",
        ],
        answerIndex: 3,
        explanation:
          "Optimum population and carrying capacity rise with better technology and trade, but fall when **drought, soil erosion or war** destroys crops, soils or water supplies. A common mistake is thinking optimum population is fixed forever — it moves up with innovation and down when resources are damaged.",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["Three options *increase* food supply — pick the one that *shrinks* available resources."],
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q02",
        question:
          "**Nigeria** has one of the world's largest young workforces and a thriving tech and music scene in Lagos. Roughly how large was Nigeria's total population in **2024**?",
        options: [
          "About 25 million",
          "Over 220 million",
          "About 6 million",
          "Over 1.4 billion",
        ],
        answerIndex: 1,
        explanation:
          "Nigeria's population was **over 220 million** in 2024 — Africa's most populous country — creating huge economic potential if enough jobs and schooling keep pace with young job-seekers. Students sometimes confuse Nigeria with *Niger* (a much smaller neighbouring country of about 25–27 million) or with China and India (over 1.4 billion).",
        difficulty: "warmup",
        guideRef: "ageing-youthful",
        hints: ["Do not confuse **Nigeria** (Africa's most populous nation) with its smaller northern neighbour **Niger**."],
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q03",
        question:
          "Which country offers **family allowances from the second child**, tax cuts for bigger families, subsidised crèches and special discounts for families with **three or more** children?",
        options: ["China", "India", "France", "Niger"],
        answerIndex: 2,
        explanation:
          "**France** runs one of Europe's longest-standing pro-natalist policies, combining family allowances from the second child, growing tax cuts, subsidised crèches and discounts for 3+ child families. A common trap is confusing France with anti-natalist case studies like India or China's One-Child era.",
        difficulty: "warmup",
        guideRef: "population-policies",
        hints: ["Look for the European pro-natalist case study — notice the French word 'crèches'."],
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q04",
        question:
          "In China's **4-2-1 family** structure, how many **older relatives** (parents plus grandparents) might one working adult eventually have to help support?",
        options: ["6", "3", "7", "4"],
        answerIndex: 0,
        explanation:
          "The one child has **2 parents and 4 grandparents**, making `2 + 4 = 6` older relatives with no brothers or sisters to share the care and financial load. A common careless error is adding all three numbers (`4 + 2 + 1 = 7`), which accidentally includes the child themselves, or counting only the 4 grandparents.",
        difficulty: "warmup",
        guideRef: "china-one-child",
        hints: ["Add the parents (2) and the grandparents (4) — do not count the child themselves."],
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q05",
        question:
          "Roughly what share of its **food** does **Singapore** import, showing how global trade stretches carrying capacity?",
        options: [
          "Less than 10%",
          "More than 90%",
          "Exactly 50%",
          "About 25%",
        ],
        answerIndex: 1,
        explanation:
          "Singapore has almost no farmland and imports **more than 90%** of its food, using wealth, trade and water technology (NEWater, desalination) to support a high living standard at ~8,000 people per km². A common misconception is assuming any well-fed country must grow most of its own food locally.",
        difficulty: "warmup",
        guideRef: "over-under-population",
        hints: ["Singapore is a tiny, highly urbanised island city-state with very little farmland."],
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q06",
        question:
          "What visible **geographical effect** is Japan's ageing, shrinking population having on parts of its countryside?",
        options: [
          "Some rural Japanese villages are emptying as young people leave and deaths outnumber births",
          "Thousands of new rural primary schools are being built every year to handle overcrowded classes",
          "Rural areas are experiencing severe land shortages due to surging birth rates",
          "Most retired Japanese citizens are emigrating permanently to Niger",
        ],
        answerIndex: 0,
        explanation:
          "With a shrinking population (since about 2010) and only about 11% aged 0–14, many **rural Japanese villages are emptying** and rural schools are closing. Students sometimes confuse Japan's countryside trends with youthful countries like Niger, where overcrowded schools and rapid rural growth are the main pressure.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "In Japan, young adults tend to move to cities while fewer babies are born each year.",
          "What happens to small country villages when deaths outnumber births for decades?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q07",
        question:
          "Why has **Singapore** added **longer paternity leave** and **childcare subsidies** alongside its Baby Bonus cash gift?",
        options: [
          "To punish couples who decide to have a third child",
          "Because cash gifts are illegal under international law",
          "To stop citizens from emigrating to Canada and Australia",
          "To make it easier for both parents to share childcare and keep their careers, tackling ongoing pressures that a cash gift alone cannot solve",
        ],
        answerIndex: 3,
        explanation:
          "Cash gifts alone rarely change family decisions because parents worry about **long working hours, careers and childcare costs** across 18+ years. Longer paternity leave and childcare subsidies address those everyday barriers directly. A common trap is assuming cash gifts are the *only* pro-natalist tool governments can use.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "What non-cash worries stop working couples from having another baby?",
          "How do paternity leave and affordable childcare help working mothers and fathers?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q08",
        question:
          "Which medical technology, combined with traditional son preference and China's strict birth limit, enabled **sex-selective abortion** to push the sex ratio at birth far above 105?",
        options: [
          "Vaccination programmes for newborns",
          "Desalination and water purification plants",
          "Ultrasound scans that revealed a baby's sex before birth",
          "Assistive care-home robotics",
        ],
        answerIndex: 2,
        explanation:
          "When **ultrasound scans** became widely available, parents who felt intense pressure to have a son under the one-child rule could identify the sex of a foetus before birth, leading to sex-selective abortion and sex ratios reaching ~117–118 boys per 100 girls. Notice that **vaccinations** affect child survival *after* birth, not the sex ratio *at* birth.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Which medical scan allows parents to find out whether an unborn baby is a boy or a girl?",
          "Only something that acts *before* birth can change the sex ratio **at birth**.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q09",
        question:
          "Although Ester Boserup's view fits the global rise in food per person since the 1960s, why do geographers still say **Thomas Malthus's** ideas remain relevant today?",
        options: [
          "Because world food production per person has fallen every year since 1960",
          "Because Malthus's warning still describes some local famines where rapid growth meets drought, poverty or weak farming technology",
          "Because no new farming technology has been invented since 1798",
          "Because Boserup proved that global population stopped growing in 1965",
        ],
        answerIndex: 1,
        explanation:
          "Globally, the Green Revolution supported Boserup's optimism, yet **at a local scale** Malthus's model still describes some local famines where fast population growth coincides with drought, soil degradation, conflict or lack of funds for modern farming. Watch out for the all-or-nothing trap of claiming *world* food per person fell since 1960 — it rose overall, even though local shortages persist.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Think at different scales: global versus local!",
          "Can global food production rise while specific poor or drought-hit areas still suffer famine?",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q10",
        question:
          "As Singapore's population ages, which national savings system helps citizens fund their own **retirement and healthcare**?",
        options: [
          "The Baby Bonus cash gift",
          "The Green Revolution fund",
          "The Child Development Account",
          "CPF (Central Provident Fund) savings",
        ],
        answerIndex: 3,
        explanation:
          "Singapore uses **CPF savings** to help citizens save during their working years for retirement and healthcare, easing pressure on future taxpayers as the 65+ share climbs towards 1 in 4 by 2030. A frequent mistake is mixing up CPF (retirement/healthcare savings) with the Baby Bonus or CDA (pro-natalist schemes for young children).",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Rule out pro-natalist schemes designed for babies and young children.",
          "Which three-letter Singapore savings scheme funds retirement and medical bills?",
        ],
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q11",
        question:
          "Why did **India's** family-planning programme lose public trust for many years after **1977**?",
        options: [
          "Millions of people were sterilised — many under pressure — during the 1975–77 Emergency, causing widespread anger and backlash",
          "India replaced family planning with a pro-natalist Baby Bonus in 1977",
          "Female literacy in Kerala dropped to zero after 1977",
          "India banned all hospitals from offering contraception in 1977",
        ],
        answerIndex: 0,
        explanation:
          "During the **Emergency (1975–77)**, coercive sterilisation targets violated people's rights and triggered a lasting backlash that made family planning unpopular for years — illustrating that coercion damages trust even if it cuts births fast. Students sometimes wrongly think India abandoned anti-natalist goals for a Baby Bonus; instead, India shifted back towards voluntary education and healthcare.",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "What coercive practice happened across India between 1975 and 1977?",
          "How do citizens react when a government forces medical procedures on them?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q12",
        question:
          "Under China's One-Child Policy, which group of employees was **especially** at risk of losing their jobs if they had an unauthorised second child?",
        options: [
          "Farmers in remote rural areas whose first child was a girl",
          "Ethnic-minority families living in autonomous regions",
          "Government (state) workers in cities",
          "Retired grandparents living in the countryside",
        ],
        answerIndex: 2,
        explanation:
          "Enforcement was strictest in cities and among **government workers**, who faced job loss alongside large fines and lost benefits if they broke the one-child rule. By contrast, rural families with a first-born daughter and many ethnic minorities were the groups most likely to qualify for legal exceptions.",
        difficulty: "core",
        guideRef: "china-one-child",
        hints: [
          "Remember who qualified for exceptions (rural families with a girl first, ethnic minorities) and rule them out.",
          "Whose employer *was* the government enforcing the rule?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q13",
        question:
          "A country of 10 million people grows enough grain for 12 million. After population rises to 15 million, farmers build irrigation canals and plant high-yield seeds, raising grain output enough to feed 18 million. Which thinker's idea does this **best** illustrate?",
        options: [
          "Thomas Malthus, because famine automatically reduced the population",
          "Ester Boserup, because population pressure spurred technological innovation that raised food supply",
          "Thomas Malthus, because food output always shrinks when population grows",
          "Neither thinker, because irrigation cannot change carrying capacity",
        ],
        answerIndex: 1,
        explanation:
          "When population climbed from 10 to 15 million — threatening to outrun the old food limit of 12 million — farmers responded with irrigation and high-yield seeds to raise output to 18 million, a textbook example of **Ester Boserup's** 'necessity is the mother of invention'. Malthus predicted famine checks rather than food jumping ahead through innovation.",
        difficulty: "core",
        guideRef: "over-under-population",
        hints: [
          "Did population pressure end in famine (Malthus) or in farming invention (Boserup)?",
          "Notice that food output rose from feeding 12 million to feeding 18 million *after* population grew.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q14",
        question:
          "Look at the top bar (ages **65+**) on the population pyramid for Country B: women aged 65+ make up **17%** of the total population, whereas men aged 65+ make up **13%**. What is the main geographical explanation for this difference?",
        diagram: PYRAMID_B,
        options: [
          "More girls than boys are naturally born in Country B",
          "All men emigrate permanently when they turn 65",
          "Men are not counted in the 65+ bar of a population pyramid",
          "Women typically have a higher life expectancy than men, so more women survive into old age",
        ],
        answerIndex: 3,
        explanation:
          "In ageing societies, **women live longer on average than men**, so even though slightly more boys are born naturally (~105 per 100 girls), women outnumber men in the 65+ bar (17% vs 13% in Country B). A common trap is thinking more girls are born naturally — the opposite is true at birth.",
        difficulty: "core",
        guideRef: "ageing-youthful",
        hints: [
          "Does the imbalance appear in the 0–14 bar (6% vs 6%) or only in the 65+ bar?",
          "Which group tends to live longer into their 70s, 80s and 90s?",
        ],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q15",
        question:
          "An ageing country introduces two policies: **(1)** free subsidised crèches for families with young children; **(2)** work passes for overseas nurses to staff its hospitals. How should these two policies be classified?",
        options: [
          "(1) is pro-natalist; (2) is an immigration policy",
          "(1) is anti-natalist; (2) is pro-natalist",
          "Both (1) and (2) are anti-natalist policies",
          "(1) is an immigration policy; (2) is an anti-natalist policy",
        ],
        answerIndex: 0,
        explanation:
          "Subsidised crèches lower childcare costs to encourage births — a **pro-natalist** policy (as in France and Singapore) — while issuing work passes to overseas nurses brings in working-age adults from abroad — an **immigration policy**. Students often mix up pro-natalist (encouraging *births*) with immigration (controlling *who moves in*).",
        difficulty: "core",
        guideRef: "population-policies",
        hints: [
          "Ask for each measure: does it aim to raise births, reduce births, or control who moves into the country?",
          "Bringing in nurses from overseas does not directly change how many babies local couples have.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q16",
        question:
          "A student is planning a 6-mark **'To what extent was China's One-Child Policy justified?'** essay. Which approach is **most** likely to earn top marks for reaching a judgement?",
        options: [
          "Listing every negative side-effect and ignoring why China introduced the policy in 1980",
          "Writing equal facts for both sides and ending with 'there are arguments for and against' without deciding",
          "Setting clear criteria (aims met, human cost, long-term effects and voluntary alternatives), weighing evidence on both sides, and stating clearly how far the policy was justified",
          "Giving a strong personal opinion in one sentence without quoting any dates or census data",
        ],
        answerIndex: 2,
        explanation:
          "Top-mark geographical evaluations set explicit **criteria** (Did it meet its aim? At what cost? Were voluntary alternatives like Thailand and Kerala already working? Short vs long term?), weigh evidence on **both** sides, and conclude clearly **to what extent** they agree. Two classic exam traps are writing a one-sided rant or sitting on the fence with no clear final judgement.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "Check the exam mistakes list: what two errors lose marks on 'to what extent' questions?",
          "A strong judgement states *criteria*, weighs *both* sides with evidence, and reaches a clear verdict.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q17",
        question:
          "A farming valley produces **1,600 tonnes** of grain a year, and each person needs **0.25 tonnes** of grain a year. Currently **7,000 people** live in the valley. By how many people does the population **exceed** its food carrying capacity?",
        options: [
          "6,400 people",
          "5,400 people",
          "6,600 people",
          "600 people",
        ],
        answerIndex: 3,
        explanation:
          "First find carrying capacity: `1,600 ÷ 0.25 = 6,400` people. Then find the excess above carrying capacity: `7,000 − 6,400 = 600` people. Watch out for three tempting traps: stopping at the carrying capacity itself (`6,400`), subtracting tonnes directly from people (`7,000 − 1,600 = 5,400`), or multiplying `1,600 × 0.25 = 400` instead of dividing (`7,000 − 400 = 6,600`).",
        difficulty: "challenge",
        guideRef: "over-under-population",
        hints: [
          "Step 1: carrying capacity = 1,600 ÷ 0.25 (dividing by 0.25 is the same as multiplying by 4).",
          "Step 2: subtract the carrying capacity from the actual population of 7,000.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q18",
        question:
          "A youthful country's age structure shifts over 25 years as birth rates fall and children grow into adults:\n\n| Period | 0–14 | 15–64 | 65+ |\n|---|---|---|---|\n| Today | 44% | 52% | 4% |\n| In 25 years | 24% | 68% | 8% |\n\nWhat happens to its **dependency ratio**, and what opportunity opens up?",
        options: [
          "The dependency ratio doubles from about 47 to 92, causing an immediate pension crisis",
          "The dependency ratio drops sharply from about 92 to about 47, opening a window for a demographic dividend if young adults have education and jobs",
          "The dependency ratio stays unchanged at 48 because total population always equals 100%",
          "The dependency ratio rises from 52 to 68 because more people are of working age",
        ],
        answerIndex: 1,
        explanation:
          "Today's dependency ratio = `(44 + 4) ÷ 52 × 100 ≈ 92`. In 25 years = `(24 + 8) ÷ 68 × 100 ≈ 47`. With far more working-age adults (68%) supporting relatively few dependants (32%), the country can enjoy a **demographic dividend** — *if* it invests in schooling, healthcare and jobs. A common error is mistaking the rising working-age share (52% → 68%) for a *rising* dependency ratio.",
        difficulty: "challenge",
        guideRef: "ageing-youthful",
        hints: [
          "Calculate `(0–14 + 65+) ÷ 15–64 × 100` for Today and for In 25 years.",
          "When the working-age share grows from 52% to 68%, does the burden per worker go up or down?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q19",
        question:
          "Compare **India's Emergency (1975–77)** with **Kerala's fertility decline** up to about **1990**. What main lesson do geographers draw for designing anti-natalist policies?",
        options: [
          "Voluntary policies backed by girls' education, female literacy and healthcare achieve lasting fertility falls without the human-rights abuses and public distrust caused by coercion",
          "Coercive sterilisation is the only method capable of lowering a country's fertility rate to replacement level",
          "Population policies only work if they push against social changes such as education and healthcare",
          "Female literacy raises birth rates, so governments must rely on fines instead",
        ],
        answerIndex: 0,
        explanation:
          "India's Emergency showed that coercive sterilisations damage human rights and provoke a backlash that harms family planning for years, whereas **Kerala** reached replacement level (~2.1) by about 1990 through high female literacy and healthcare — proving policies succeed best when they **go with** voluntary social progress. Assuming only coercion lowers fertility ignores Kerala, Thailand and India's broader drop to ~2.0 (2019–21).",
        difficulty: "challenge",
        guideRef: "population-policies",
        hints: [
          "Contrast *how* each approach tried to reduce births: pressure/force versus education and healthcare.",
          "Which approach lasted and protected human rights?",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-problems-m6-q20",
        question:
          "In a Chinese county during the 2000s, **20,000 girls** and **23,600 boys** were born. Naturally, about **105 boys** are born for every 100 girls. Roughly how many **more boys** were born than the natural ratio would predict?",
        options: [
          "3,600 more boys",
          "1,000 more boys",
          "2,600 more boys",
          "118 more boys",
        ],
        answerIndex: 2,
        explanation:
          "At the natural ratio of 105 boys per 100 girls, 20,000 girls would normally be matched by `20,000 × 105 ÷ 100 = 21,000` boys. The actual total of 23,600 is therefore `23,600 − 21,000 = 2,600` more boys than nature predicts. Watch out for three subtle traps: assuming the natural ratio is 100:100 (`23,600 − 20,000 = 3,600`), computing only the natural excess (`21,000 − 20,000 = 1,000`), or giving the sex ratio (`118`) instead of the number of extra boys.",
        difficulty: "challenge",
        guideRef: "china-one-child",
        hints: [
          "First find how many boys would be expected *naturally* for 20,000 girls: `20,000 × 105 ÷ 100`.",
          "Remember the natural ratio is 105 per 100 — NOT 100 per 100!",
          "Subtract the expected natural number of boys from 23,600.",
        ],
        strategy: "Use figures from the source",
      },
    ],
  },
];
