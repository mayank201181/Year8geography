// How Has the World's Population Grown? — Written Papers 3 and 4.
// Paper 3: historical drivers, demographic rates, DTM comparisons and momentum.
// Paper 4: medical breakthroughs, compound growth, transition speed, forecasts and evaluation.
import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "population-growth-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "population-growth-p3-q01",
        question:
          "Explain how **clean water and sanitation** — such as London's sewer network built after the 'Great Stink' of 1858 — helped speed up population growth in the 19th century. [2 marks]",
        marks: 2,
        modelAnswer:
          "Piped drinking supplies and underground sewers separated waste from drinking water, cutting deadly waterborne illnesses such as cholera. Because fewer residents died young while families still had many children, the death rate fell below the high birth rate and natural increase sped up.",
        markScheme: [
          {
            point: "Separating sewage from drinking water cut deadly waterborne diseases such as cholera",
            keywords: ["cholera", "waterborne", "sewage", "illnesses", "disease"],
          },
          {
            point: "This lowered the death rate while birth rates stayed high, increasing natural growth",
            keywords: ["death rate", "birth rate", "natural increase", "fewer residents died", "survived"],
          },
        ],
        commonError:
          "Stating 'clean water made people healthier' without linking it explicitly to waterborne diseases like cholera and a falling death rate.",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["Name a deadly waterborne disease cut by sewers, then link it to the death rate."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-growth-p3-q02",
        question:
          "Explain why geographers measure birth and death rates **per 1,000 people per year** rather than using raw national totals. [2 marks]",
        marks: 2,
        modelAnswer:
          "Raw figures depend heavily on how huge or tiny a country's total population is — a massive nation automatically records far more births than a small city-state even with tiny families. Expressing births and deaths as a standard proportion puts places of very different sizes, such as Japan and Niger, on the same scale for a fair comparison.",
        markScheme: [
          {
            point: "Raw totals depend on total population size (large countries automatically have more births and deaths)",
            keywords: ["population size", "huge", "massive", "total population", "automatically"],
          },
          {
            point: "Using a rate per 1,000 puts countries of different sizes on the same scale for a fair comparison",
            keywords: ["fair comparison", "compare", "same scale", "proportion", "different sizes"],
          },
        ],
        commonError:
          "Saying rates per 1,000 are 'easier to count' — the real reason is enabling fair comparisons between countries with very different population sizes.",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["Think about comparing Singapore (about 6 million) with India (over 1.4 billion)."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-growth-p3-q03",
        question:
          "Explain why **replacement-level fertility** is about **2.1** children per woman rather than exactly **2.0**, and why it is even higher in some lower-income countries. [3 marks]",
        marks: 3,
        modelAnswer:
          "Two children are needed to replace both parents, but not every child survives into adulthood to have families of their own. Slightly more boys than girls are also born, so the extra 0.1 ensures each generation replaces itself. In poorer nations where infant and child mortality remain high, more children die young, so women must have a higher average number of births for two children to reach parenthood.",
        markScheme: [
          {
            point: "Two children replace both parents, but some children die before reaching adulthood",
            keywords: ["replace both parents", "survives", "adulthood", "before reaching", "die young"],
          },
          {
            point: "The extra 0.1 also allows for slightly more boys than girls being born",
            keywords: ["boys", "girls", "0.1", "extra"],
          },
          {
            point: "In lower-income countries with higher child/infant mortality, more children die young so replacement requires a TFR above 2.1",
            keywords: ["infant", "mortality", "poorer", "higher average", "reach parenthood"],
          },
        ],
        commonError:
          "Claiming 2.1 is needed 'so the population keeps growing slightly' — replacement level means keeping population size stable, not growing.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Think about how many parents each child has, and whether every newborn grows up to become a parent.",
          "Recall the second biological reason mentioned in the guide (boys versus girls).",
          "Connect the final mark to higher child mortality in poorer countries.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-growth-p3-q04",
        question:
          "Study the milestone table below.\n\n| Milestone | 1 bn | 2 bn | 3 bn | 4 bn | 8 bn |\n|---|---|---|---|---|---|\n| Year | ~1804 | 1927 | 1960 | 1974 | 2022 |\n\nCompare the **doubling time** from 1 billion to 2 billion with the doubling times from 2 to 4 billion and from 4 to 8 billion, and state what this pattern reveals about global growth rates. [3 marks]",
        marks: 3,
        modelAnswer:
          "Moving from 1 to 2 billion took 123 years (1804 to 1927), whereas doubling from 2 to 4 billion shrank dramatically to just 47 years (1927 to 1974) — less than half as long. The next doubling from 4 to 8 billion took 48 years (1974 to 2022), almost identical to the previous one. This shows that although global growth accelerated rapidly until the mid-20th century, the annual percentage rate has since stopped speeding up and begun slowing down.",
        markScheme: [
          {
            point: "Quotes and compares 1→2 bn (123 years) with 2→4 bn (47 years), showing sharp acceleration",
            keywords: ["123", "47", "shrank", "faster", "less than half"],
          },
          {
            point: "Calculates 4→8 bn as 48 years — almost identical to 47 years",
            keywords: ["48", "identical", "almost the same", "similar"],
          },
          {
            point: "Concludes that the percentage growth rate stopped speeding up and is now slowing down",
            keywords: ["stopped speeding up", "slowing", "percentage", "peaked"],
          },
        ],
        commonError:
          "Confusing the time to add 1 billion (11–14 years) with the **doubling time** (47–48 years), or claiming growth is still speeding up.",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Subtract the milestone years for all three doublings: 1→2, 2→4 and 4→8 billion.",
          "Compare the jump from 123 to 47 with the change from 47 to 48.",
        ],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "written",
        id: "population-growth-p3-q05",
        question:
          "Using named improvements from the topic, explain why the **death rate falls rapidly** during **Stage 2** of the Demographic Transition Model while total population climbs quickly. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, farming advances such as the Agricultural Revolution and later the Green Revolution boosted harvests of crops like wheat and rice, making famines rarer and improving nutrition. Second, clean piped water and proper sewers reduced waterborne diseases such as cholera. Third, medical breakthroughs including vaccinations (such as Jenner's smallpox vaccine) and antibiotics like penicillin cut deaths from infectious illnesses, especially among young children. Because fertility remains high while mortality plunges, a wide natural increase gap opens and total population expands rapidly.",
        markScheme: [
          {
            point: "Farming improvements (e.g. Agricultural Revolution / Green Revolution) boost food supply, cutting famine and improving nutrition",
            keywords: ["farming", "agricultural", "green revolution", "famine", "nutrition", "harvests"],
          },
          {
            point: "Clean water and sanitation/sewers reduce waterborne diseases such as cholera",
            keywords: ["clean water", "piped water", "sewers", "sanitation", "cholera"],
          },
          {
            point: "Medicine — vaccinations and antibiotics (e.g. smallpox vaccine, penicillin) — cuts deaths from infectious diseases",
            keywords: ["vaccin", "antibiotic", "penicillin", "smallpox", "infectious", "clinics"],
          },
          {
            point: "Links falling mortality to high birth rates creating a wide natural increase gap and rapid total population growth",
            keywords: ["natural increase", "gap", "high", "remains high", "expands rapidly"],
          },
        ],
        commonError:
          "Writing a bare list ('food, water, medicine') without explaining **how** each improvement lowers deaths, or forgetting to mention that birth rates stay high.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Give three distinct improvements (farming, sanitation, medicine) and explain how each saves lives.",
          "Finish by explaining why total population booms even though only one line is dropping.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-growth-p3-q06",
        question:
          "Study the annual figures for **Country L** (total population **10 million**).\n\n| Component | Annual figure |\n|---|---|\n| Live births | 90,000 |\n| Deaths | 120,000 |\n| Immigrants | 65,000 |\n| Emigrants | 15,000 |\n\nShow your working to find Country L's (a) natural change and RNI (%), (b) net migration, and (c) overall population change, then explain what this case demonstrates about natural decrease. [4 marks]",
        marks: 4,
        modelAnswer:
          "(a) Natural change = 90,000 − 120,000 = −30,000 people. With 10 million residents (10,000 groups of 1,000), the birth rate is 9 and death rate is 12 per 1,000, so RNI = (9 − 12) ÷ 10 = −0.3%. (b) Net migration = 65,000 − 15,000 = +50,000. (c) Overall change = −30,000 + 50,000 = +20,000 residents. This demonstrates that a country experiencing more deaths than births does not inevitably shrink, because strong positive immigration — as seen in Singapore — can outweigh natural loss and keep total numbers rising.",
        markScheme: [
          {
            point: "Correct natural change (−30,000) and RNI (−0.3%)",
            keywords: ["-30,000", "-0.3%", "-0.3"],
          },
          {
            point: "Correct net migration (+50,000)",
            keywords: ["50,000"],
          },
          {
            point: "Correct overall population change (+20,000)",
            keywords: ["20,000"],
          },
          {
            point: "Explains that natural decrease does not force total population to shrink if immigration outweighs natural loss (e.g. Singapore)",
            keywords: ["immigration", "outweigh", "singapore", "does not inevitably shrink", "still grow"],
          },
        ],
        commonError:
          "Leaving out the minus sign on −30,000 or −0.3%, or forgetting to add net migration when finding total population change.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "For (a), compute births − deaths, and convert 90,000 and 120,000 out of 10 million into rates per 1,000.",
          "For (b) and (c), use net migration = immigrants − emigrants, then add natural change + net migration.",
          "For the final mark, connect Country L's result to a real-world example from the guide such as Singapore.",
        ],
        strategy: "Show your working",
      },
      {
        kind: "written",
        id: "population-growth-p3-q07",
        question:
          "Compare **Stage 1 (high stationary)** and **Stage 4 (low stationary)** of the Demographic Transition Model, giving **one similarity** and **two differences**. [3 marks]",
        marks: 3,
        modelAnswer:
          "Similarity: in both stages, births and deaths are roughly balanced, so natural change is tiny and total population remains relatively stable. First difference: Stage 1 has very high, strongly fluctuating rates (around 40 per 1,000) due to famine and disease, whereas Stage 4 has low rates (around 10 per 1,000) thanks to healthcare and contraception. Second difference: Stage 1 has a low total population with no entire nations there today, while Stage 4 has a high total population found in developed nations such as the UK and USA.",
        markScheme: [
          {
            point: "Similarity: in both stages birth and death rates are close together, so total population stays roughly stable",
            keywords: ["stable", "balanced", "close together", "stationary", "slow"],
          },
          {
            point: "Difference in rates: Stage 1 has high fluctuating birth/death rates whereas Stage 4 has low birth/death rates",
            keywords: ["high", "fluctuating", "low rates", "10 per 1,000", "40 per 1,000"],
          },
          {
            point: "Difference in population size / real-world examples: Stage 1 has a low total population (no entire countries today) vs Stage 4 high total population (e.g. UK, USA)",
            keywords: ["low total", "high total", "uk", "usa", "no entire"],
          },
        ],
        commonError:
          "Writing only about Stage 1 and then Stage 4 separately without making direct comparative links ('whereas', 'in both').",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Why do both stage names include the word 'stationary'?",
          "Contrast both the height of the birth/death lines AND the level of the total population line (plus examples).",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-growth-p3-q08",
        question:
          "Explain how **population momentum** will keep the world's total growing for roughly another **60 years**, even though global TFR (about **2.25** in 2024) is already close to replacement level. [4 marks]",
        marks: 4,
        modelAnswer:
          "Population momentum is continued expansion caused by huge numbers of young people born in earlier decades reaching child-bearing age. Youthful regions such as sub-Saharan Africa — including Niger and Nigeria — contain vast cohorts of children who have not yet become parents. Even if each young couple has fewer children than their parents did, having so many future parents keeps annual global births higher than annual deaths for a generation or two. Total growth only stops (projected around 10.3 billion in the mid-2080s) once those large youthful cohorts age and global births fall to match deaths.",
        markScheme: [
          {
            point: "Defines population momentum: continued growth from a large existing cohort of young people entering child-bearing age",
            keywords: ["young people", "child-bearing", "parenthood", "cohorts", "earlier decades"],
          },
          {
            point: "Links to youthful regions/examples such as sub-Saharan Africa (Niger, Nigeria) with many children yet to become parents",
            keywords: ["sub-saharan africa", "niger", "nigeria", "youthful", "children"],
          },
          {
            point: "Explains that even with smaller families per couple, so many parents keep total births above deaths",
            keywords: ["smaller families", "fewer children", "births higher", "outnumber deaths", "future parents"],
          },
          {
            point: "Growth only ceases (projected mid-2080s peak ~10.3 bn) once those large generations age and births match deaths",
            keywords: ["mid-2080s", "2080s", "10.3", "age", "match deaths"],
          },
        ],
        commonError:
          "Claiming global TFR is still high everywhere — the whole point of momentum is that growth continues **even after** fertility falls near replacement level.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Start by defining population momentum clearly in your own words.",
          "Think about how many children already alive in Niger or Nigeria will become parents over the next 20–40 years.",
          "Explain what must happen to those generations before the projected mid-2080s peak is reached.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-growth-p3-q09",
        question:
          "Explain why a **Stage 2** country and a **Stage 4** country can share almost the **same crude death rate**, and explain why the **death rate edges upwards in Stage 5** despite excellent hospitals. [4 marks]",
        marks: 4,
        modelAnswer:
          "A Stage 2 country like Niger (death rate about 9 per 1,000) has already cut infectious deaths through vaccines and basic healthcare, and its population is very youthful, so relatively few residents are elderly. A Stage 4 nation like the UK (also about 9 per 1,000) enjoys longer life expectancy and superior medicine, yet has a much larger proportion of older people, which raises its overall deaths per 1,000 to a similar level. In Stage 5 (such as Japan, death rate about 13), decades of very low fertility produce a strongly ageing society where nearly 3 in 10 residents are aged 65 or over. Because the crude rate counts deaths across all ages per 1,000 residents, a larger elderly share inevitably lifts the rate slightly even with world-class care.",
        markScheme: [
          {
            point: "Stage 2 country (e.g. Niger, DR ~9) has a very youthful population so few residents are elderly, keeping crude death rate low",
            keywords: ["niger", "youthful", "young", "few", "9"],
          },
          {
            point: "Stage 4 country (e.g. UK, DR ~9) has better healthcare/longer life expectancy but a larger share of older residents",
            keywords: ["uk", "life expectancy", "healthcare", "older", "proportion"],
          },
          {
            point: "In Stage 5 (e.g. Japan, DR ~13), prolonged low fertility produces an ageing population with many elderly residents",
            keywords: ["japan", "13", "ageing", "aging", "elderly", "65"],
          },
          {
            point: "Crude death rate is measured across all ages per 1,000 people, so a high elderly share creates more deaths per 1,000 despite good medicine",
            keywords: ["all ages", "per 1,000", "age structure", "elderly share", "more deaths"],
          },
        ],
        commonError:
          "Assuming a higher crude death rate always means worse healthcare — crude death rates are heavily shaped by **age structure**.",
        difficulty: "challenge",
        guideRef: "demographic-transition",
        hints: [
          "Compare Niger (Stage 2) and the UK (Stage 4): both have a death rate of about 9 per 1,000, but how do their age profiles differ?",
          "Then turn to Japan (Stage 5, death rate ~13): who is most likely to die in any single year?",
          "Remember what crude death rate measures — deaths per 1,000 of the **whole** population.",
        ],
        strategy: "Look for the anomaly",
      },
      {
        kind: "written",
        id: "population-growth-p3-q10",
        question:
          "'**East Asia's** shrinking populations are a harder problem for governments to manage than **sub-Saharan Africa's** rapid growth.' To what extent do you agree? Use named countries and figures. [6 marks]",
        marks: 6,
        modelAnswer:
          "There is a strong case that East Asia's demographic decline is uniquely difficult to reverse. Japan (birth rate 6, death rate 13, RNI −0.7%, TFR about 1.2) is already shrinking, China's total fell in 2022 for the first time in six decades, and South Korea's TFR hit a world-low 0.72 in 2023. Similarly, Singapore's resident TFR dropped to 0.97 despite pro-natalist schemes like the Baby Bonus, forcing reliance on immigration. Ageing societies face shrinking workforces and fewer taxpayers supporting rising pension and healthcare bills, and governments have struggled to lift ultra-low fertility back toward 2.1.\n\nHowever, sub-Saharan Africa's rapid expansion poses immense immediate pressures too. Niger (birth rate 45, death rate 9, RNI +3.6%, TFR around 6) could double in roughly 19 years, while Nigeria, the Democratic Republic of the Congo and Ethiopia are projected to grow substantially thanks to strong population momentum. Governments must rapidly build schools, clinics, clean water systems, housing and jobs faster than numbers multiply, or poverty and unemployment deepen.\n\nOverall, I partly agree: East Asia's decline may prove harder to **reverse** because financial incentives rarely restore replacement fertility, yet sub-Saharan Africa's rapid growth demands far faster **infrastructure and service** expansion right now. Both regions face severe — though opposite — planning challenges.",
        markScheme: [
          {
            point: "Uses East Asian case-study evidence (e.g. Japan BR 6/DR 13/RNI −0.7%/TFR 1.2, South Korea TFR 0.72, China fell in 2022)",
            keywords: ["japan", "south korea", "0.72", "china", "2022", "-0.7"],
          },
          {
            point: "Explains challenges of shrinking/ageing populations (shrinking workforce, fewer taxpayers, care/pension strain, difficulty raising fertility e.g. Singapore Baby Bonus/0.97)",
            keywords: ["workforce", "ageing", "aging", "taxpayers", "pensions", "baby bonus", "reverse"],
          },
          {
            point: "Uses sub-Saharan African case-study evidence (e.g. Niger BR 45/RNI +3.6%/TFR 6/doubling ~19 years; Nigeria, DRC, Ethiopia)",
            keywords: ["niger", "3.6", "19 years", "nigeria", "ethiopia", "congo"],
          },
          {
            point: "Explains challenges of rapid youthful growth (funding schools, clinics, housing, clean water and jobs fast enough; strong momentum)",
            keywords: ["schools", "clinics", "housing", "jobs", "momentum", "infrastructure"],
          },
          {
            point: "Considers both sides with clear balance and comparison",
            keywords: ["however", "both", "opposite", "on the other hand", "whereas"],
          },
          {
            point: "Reaches a justified overall judgement ('to what extent')",
            keywords: ["overall", "agree", "disagree", "conclusion", "judgement"],
          },
        ],
        commonError:
          "Discussing only one region or writing general opinions without quoting specific countries and figures from the topic.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Build paragraph 1 around East Asia (Japan, South Korea, China — and you can note Singapore's Baby Bonus/immigration).",
          "Build paragraph 2 around sub-Saharan Africa (Niger's 3.6% RNI and ~19-year doubling time, Nigeria, DRC, Ethiopia).",
          "Finish with a clear 'to what extent' judgement comparing which pressures are harder to solve.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "population-growth-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "population-growth-p4-q01",
        question:
          "Explain how **Edward Jenner's smallpox vaccine (1796)** and the **mass production of penicillin (from the 1940s)** contributed to the global population explosion. [2 marks]",
        marks: 2,
        modelAnswer:
          "Jenner's vaccine prevented deadly smallpox outbreaks while penicillin cured bacterial infections that had previously killed millions. Together these medical breakthroughs slashed mortality — especially among children — so death rates dropped rapidly while birth rates remained high, causing total numbers to surge.",
        markScheme: [
          {
            point: "Prevented or cured deadly infectious diseases (smallpox and bacterial infections)",
            keywords: ["infectious", "bacterial", "prevented", "cured", "outbreaks", "diseases"],
          },
          {
            point: "Lowered death rates rapidly while birth rates remained high, driving rapid population growth",
            keywords: ["death rates", "mortality", "birth rates", "remained high", "surge"],
          },
        ],
        commonError:
          "Saying vaccines or penicillin 'made people have more babies' — medical advances accelerated growth by lowering **death rates**, not raising birth rates.",
        difficulty: "warmup",
        guideRef: "growth-over-time",
        hints: ["Link both breakthroughs to infectious diseases first, then explain their effect on the death rate."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-growth-p4-q02",
        question:
          "Define **infant mortality rate** and explain why geographers treat it as a powerful clue to a country's level of development. [2 marks]",
        marks: 2,
        modelAnswer:
          "Infant mortality rate is the number of deaths of babies under one year old per 1,000 live births per year. Because newborn survival depends closely on trained midwives, clinics, vaccinations, clean water and good nutrition, a very low figure (such as Singapore's rate of about 2) strongly signals advanced healthcare and high development.",
        markScheme: [
          {
            point: "Accurate definition: deaths of babies under 1 year old per 1,000 live births per year",
            keywords: ["under one", "under 1", "1,000 live births", "1000 live births"],
          },
          {
            point: "Links baby survival to healthcare, clean water, sanitation or nutrition (e.g. Singapore ~2)",
            keywords: ["healthcare", "midwives", "clinics", "clean water", "nutrition", "singapore"],
          },
        ],
        commonError:
          "Writing 'per 1,000 people' instead of 'per 1,000 **live births**', or defining deaths under age five (child mortality) instead of under one.",
        difficulty: "warmup",
        guideRef: "birth-death-rates",
        hints: ["Include both the exact age group (under one) and the exact unit (per 1,000 live births)."],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "population-growth-p4-q03",
        question:
          "Using the compound-growth example (**2% of 1 billion = 20 million**, whereas **2% of 8 billion = 160 million**), explain why the world population graph curves sharply upwards into a **J-shape** rather than climbing in a straight line. [3 marks]",
        marks: 3,
        modelAnswer:
          "Population expands like money earning compound interest: every year's percentage gain is applied to a larger starting base than the year before. Once falling death rates allowed far more children to reach adulthood and become parents themselves, the base total swelled rapidly. Consequently, even a steady percentage rate adds vastly more individuals each year — 160 million instead of 20 million — bending the line ever steeper into a J-curve instead of a constant straight slope.",
        markScheme: [
          {
            point: "Each year's percentage increase applies to a bigger starting base (compound interest effect)",
            keywords: ["compound", "interest", "base", "larger starting"],
          },
          {
            point: "More children surviving to adulthood and having children of their own keeps expanding the base",
            keywords: ["surviving", "adulthood", "parents", "children of their own", "falling death"],
          },
          {
            point: "Even a steady percentage adds much bigger absolute numbers each year, making the slope steeper and steeper rather than straight",
            keywords: ["steeper", "absolute", "160 million", "20 million", "straight slope"],
          },
        ],
        commonError:
          "Assuming the curve bends upward only because the **percentage rate** keeps rising — even a constant 2% rate creates a steep upward curve!",
        difficulty: "core",
        guideRef: "growth-over-time",
        hints: [
          "Think about what a straight line on a graph means (adding the same number every year).",
          "Use the compound-interest idea to show why adding the same **percentage** adds bigger and bigger numbers.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-growth-p4-q04",
        question:
          "Using the **Rule of 70** (doubling time ≈ 70 ÷ growth rate %), compare how long it would take **Niger** (RNI about **3.6%**) and the **world average** (RNI about **0.9%**) to double in size, and give **one reason** why actual doubling times may differ from these figures. [3 marks]",
        marks: 3,
        modelAnswer:
          "For Niger, 70 ÷ 3.6 ≈ 19.4, so its population would double in roughly 19 years. For the world average, 70 ÷ 0.9 ≈ 77.8, giving roughly 78 years — about four times longer than Niger. Actual doubling times may turn out quite different because the Rule of 70 assumes the percentage growth rate stays fixed, whereas fertility rates are falling in most countries (and unexpected events such as migration, wars or pandemics can also alter growth).",
        markScheme: [
          {
            point: "Calculates Niger's doubling time as roughly 19 years (70 ÷ 3.6 ≈ 19.4)",
            keywords: ["19", "19.4", "20 years"],
          },
          {
            point: "Calculates world doubling time as roughly 78 years (70 ÷ 0.9 ≈ 77.8) and compares (about four times longer)",
            keywords: ["78", "77.8", "four times", "longer", "slower"],
          },
          {
            point: "Explains why actual time may differ: assumes constant growth rate, whereas fertility is falling (or migration/wars/pandemics can change rates)",
            keywords: ["constant", "fixed", "fertility", "falling", "migration", "pandemics"],
          },
        ],
        commonError:
          "Multiplying 70 by 3.6 instead of dividing, or forgetting to state the limitation that the Rule of 70 assumes the growth rate stays unchanged.",
        difficulty: "core",
        guideRef: "birth-death-rates",
        hints: [
          "Divide 70 by 3.6 for Niger, and divide 70 by 0.9 for the world average.",
          "Compare the two answers, then ask: will Niger's and the world's growth rates really stay exactly the same for decades?",
        ],
        strategy: "Show your working",
      },
      {
        kind: "written",
        id: "population-growth-p4-q05",
        question:
          "Explain why the **speed** of transition through the Demographic Transition Model varies hugely between countries, comparing the **UK** with **South Korea** or **Singapore**. [4 marks]",
        marks: 4,
        modelAnswer:
          "The UK took roughly 200 years to move through Stages 2 to 4, whereas South Korea and Singapore completed a similar shift in just a few decades (about 60 years for Singapore). Countries that industrialised earlier had to invent clean-water engineering, vaccines and modern medicines slowly over centuries. Nations developing later could import proven antibiotics, immunisation programmes and contraception rapidly all at once, slashing death rates quickly. Rapid urbanisation, fast gains in girls' education and active government policies — such as Singapore's 1970s 'Stop at Two' campaign — then brought birth rates down far faster than in 19th-century Britain.",
        markScheme: [
          {
            point: "Quotes contrasting timescales: UK ~200 years vs South Korea / Singapore in a few decades (~60 years)",
            keywords: ["200", "decades", "60 years", "faster"],
          },
          {
            point: "Later-developing nations could import already-invented vaccines, antibiotics, sanitation and contraception rapidly rather than waiting centuries",
            keywords: ["import", "invent", "vaccines", "antibiotics", "contraception", "already"],
          },
          {
            point: "Rapid urbanisation, economic growth and girls' education lowered desired family size quickly",
            keywords: ["urbanisation", "education", "girls", "careers", "cities"],
          },
          {
            point: "Government family-planning policies (e.g. Singapore's 'Stop at Two') accelerated fertility decline",
            keywords: ["policy", "policies", "stop at two", "government", "campaign"],
          },
        ],
        commonError:
          "Only stating that South Korea/Singapore were faster without giving approximate timescales or explaining **why** later transitions happen more quickly.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Quote the contrasting timescales from the guide (about 200 years for the UK versus a few decades).",
          "Think about imported medicine/contraception, rapid urbanisation/education, and government policy.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-growth-p4-q06",
        question:
          "Compare the **UN WPP 2024** global projection with the **2020 IHME study in *The Lancet***, and explain why two respected research groups reach different totals. [4 marks]",
        marks: 4,
        modelAnswer:
          "The UN's 2024 medium variant projects world population peaking at about 10.3 billion in the mid-2080s before edging down to about 10.2 billion in 2100. By contrast, the 2020 IHME study projected an earlier and lower peak of about 9.7 billion in the 2060s — roughly 600 million fewer people and two decades sooner. They differ primarily over fertility assumptions: IHME assumed birth rates will drop faster as girls stay longer in school and contraception spreads more rapidly. Because forecasts show 'what happens if chosen assumptions hold', small differences in assumed children per woman compound into billions over several generations.",
        markScheme: [
          {
            point: "States UN WPP 2024 forecast: peak ~10.3 billion in mid-2080s (and ~10.2 billion in 2100)",
            keywords: ["10.3", "mid-2080s", "2080s", "10.2"],
          },
          {
            point: "States IHME (2020) forecast: earlier, lower peak of ~9.7 billion in the 2060s",
            keywords: ["9.7", "2060s", "earlier", "lower"],
          },
          {
            point: "Explains the key driver: IHME assumes faster fertility decline due to better girls' education and contraception access",
            keywords: ["fertility", "education", "girls", "contraception", "faster"],
          },
          {
            point: "Explains conditional nature of projections: based on assumptions, where small fertility shifts compound into huge gaps over decades",
            keywords: ["assumptions", "compound", "generations", "if", "forecast"],
          },
        ],
        commonError:
          "Treating one study as 'right' and the other as a mistake — both are conditional projections built on different assumptions about future fertility.",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Quote the exact peak size and decade for both the UN (2024) and the IHME (2020).",
          "Identify which assumption (fertility, mortality or migration) mainly separates them, and why small differences grow over time.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-growth-p4-q07",
        question:
          "Explain how **government policies** and **major diseases** can disrupt the smooth five-stage pathway of the Demographic Transition Model. Use two named examples. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, direct state intervention can force fertility to shift much faster than economic change alone. China's One-Child Policy (1980–2015) restricted family size by law, driving its birth rate down sharply and accelerating ageing far ahead of the classic European pattern (Singapore's 'Stop at Two' also sped up fertility decline). Second, severe epidemics break the DTM's one-way assumption that death rates always stay low once they drop. During the 1990s, HIV/AIDS spread across parts of southern Africa, pushing crude death rates back up and slashing life expectancy.",
        markScheme: [
          {
            point: "Names a valid policy example (China's One-Child Policy 1980–2015, or Singapore's 'Stop at Two' / Baby Bonus)",
            keywords: ["china", "one-child", "1980", "2015", "stop at two"],
          },
          {
            point: "Explains how policy disrupts the model by forcing birth rates down (or trying to lift them) faster than gradual development",
            keywords: ["birth rate", "fertility", "faster", "law", "restricted", "force"],
          },
          {
            point: "Names the disease example: HIV/AIDS in parts of southern Africa (1990s)",
            keywords: ["hiv", "aids", "southern africa", "1990s"],
          },
          {
            point: "Explains how disease disrupts the model by pushing death rates back up and cutting life expectancy, breaking the one-way drop",
            keywords: ["death rates", "back up", "life expectancy", "rise", "one-way"],
          },
        ],
        commonError:
          "Naming China or HIV/AIDS without explaining **which line** of the DTM each example disrupted and why that contradicts the model.",
        difficulty: "core",
        guideRef: "demographic-transition",
        hints: [
          "Recall the two named disruptors in the DTM limitations section: China (1980–2015) and southern Africa (1990s).",
          "For each example, state clearly whether it disrupted the birth rate or the death rate.",
        ],
        strategy: "Apply a model to a new place",
      },
      {
        kind: "written",
        id: "population-growth-p4-q08",
        question:
          "Study the 2023–2024 Asian demographic summary below.\n\n| Country | Key demographic fact |\n|---|---|\n| India | Overtook China as most populous in 2023; TFR near replacement level (~2.1) |\n| China | Population fell in 2022 for the first time in ~6 decades |\n| South Korea | TFR about 0.72 in 2023 (lowest in the world) |\n| Singapore | Resident TFR 0.97 (2023), yet total population (~6.0 million in 2024) still growing |\n\nCompare the population trajectories of **South Asia (India)** and **East/Southeast Asia (China, South Korea, Singapore)**, explaining the main reasons behind these contrasts. [4 marks]",
        marks: 4,
        modelAnswer:
          "India is still expanding — overtaking China in 2023 — though growth has slowed because its TFR has dropped near replacement level. It continues adding residents mainly through population momentum from a large youthful generation reaching parenthood. By contrast, East Asian nations such as China (which began shrinking in 2022 after decades of low fertility and its One-Child Policy) and South Korea (world-lowest TFR of 0.72) are already contracting or poised for steep decline as ageing raises deaths above births. Singapore shares ultra-low resident fertility (0.97) with East Asia, yet unlike China or Japan its overall total keeps expanding because sustained immigration more than offsets its low resident birth rate.",
        markScheme: [
          {
            point: "India (South Asia) is still growing slowly despite near-replacement fertility due to population momentum from a young age structure",
            keywords: ["momentum", "youthful", "still growing", "still expanding", "parenthood"],
          },
          {
            point: "East Asia (China, South Korea) is shrinking or faces steep decline due to ultra-low fertility (0.72; past One-Child Policy) and ageing",
            keywords: ["shrinking", "contracting", "steep decline", "one-child", "ultra-low", "ageing"],
          },
          {
            point: "Notes Singapore shares very low resident fertility (0.97) with East Asia",
            keywords: ["0.97", "resident fertility", "below replacement", "shares"],
          },
          {
            point: "Explains Singapore's contrast: positive net migration / immigration keeps total numbers growing despite low resident births",
            keywords: ["immigration", "migration", "offsets", "keeps total"],
          },
        ],
        commonError:
          "Simply repeating facts from the table without explaining **why** India still grows (momentum), why East Asia shrinks (ultra-low fertility/ageing), and why Singapore still grows (immigration).",
        difficulty: "core",
        guideRef: "future-population",
        hints: [
          "Do not just copy the table — explain the geographical **process** behind each country's trend.",
          "Think of three key concepts: population momentum (India), below-replacement ageing (China/South Korea), and immigration (Singapore).",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-growth-p4-q09",
        question:
          "Study the data for **Country Q**.\n\n| Year | Birth rate (per 1,000) | Death rate (per 1,000) | RNI (%) |\n|---|---|---|---|\n| 1970 | 44 | 16 | +2.8% |\n| 1995 | 27 | 8 | +1.9% |\n| 2020 | 11 | 9 | +0.2% |\n\nUsing figures from the table, trace Country Q's movement through the DTM from 1970 to 2020, and explain **two** reasons why its birth rate fell so steeply over these 50 years. [4 marks]",
        marks: 4,
        modelAnswer:
          "In 1970 Country Q was in Stage 2 (early expanding), with a very high birth rate (44), a falling death rate (16) and rapid natural increase (+2.8%). By 1995 it had moved into Stage 3 (late expanding): mortality was low (8) and births had dropped to 27, slowing RNI to +1.9%. By 2020 it reached Stage 4 (low stationary), with both rates low (11 and 9) and very slow natural growth (+0.2%). One reason births fell steeply is that girls stayed longer in school and entered careers, marrying later and choosing smaller families with reliable contraception. A second reason is urbanisation and lower infant mortality: in cities children are costly to house and educate rather than working on farms, and parents no longer needed extra babies as insurance.",
        markScheme: [
          {
            point: "Identifies Stage 2 in 1970 (BR 44, DR 16, RNI +2.8%) moving into Stage 3 by 1995 (BR 27, DR 8, RNI +1.9%)",
            keywords: ["stage 2", "stage 3", "44", "27", "2.8", "1.9"],
          },
          {
            point: "Identifies arrival in Stage 4 by 2020 (both rates low: BR 11, DR 9, slow RNI +0.2%)",
            keywords: ["stage 4", "low stationary", "11", "9", "0.2"],
          },
          {
            point: "Developed reason 1 for falling birth rate (e.g. girls' education, careers, later marriage, access to contraception)",
            keywords: ["education", "school", "careers", "contraception", "later"],
          },
          {
            point: "Developed reason 2 for falling birth rate (e.g. urbanisation/high cost of children in cities vs farm labour, or lower infant mortality removing need for insurance babies)",
            keywords: ["urbanisation", "cities", "costly", "farms", "infant mortality", "insurance"],
          },
        ],
        commonError:
          "Placing 2020 in Stage 5 — the birth rate (11) is still slightly **above** the death rate (9), giving a slight natural increase (+0.2%), which is Stage 4.",
        difficulty: "challenge",
        guideRef: "demographic-transition",
        hints: [
          "Match each of the three years (1970, 1995, 2020) to its exact DTM stage using figures from the table.",
          "Check 2020 carefully: is RNI positive or negative?",
          "Develop two distinct social or economic reasons why families choose fewer children as a country develops.",
        ],
        strategy: "Apply a model to a new place",
      },
      {
        kind: "written",
        id: "population-growth-p4-q10",
        question:
          "'A global population that peaks at about **10.3 billion** in the mid-2080s and then slowly declines is **good news** for the world.' Evaluate this statement by considering **different scales** (global, ageing countries and youthful countries) before reaching a judgement. [6 marks]",
        marks: 6,
        modelAnswer:
          "At the global scale, a peak around 10.3 billion followed by gentle decline (about 10.2 billion by 2100) brings clear environmental advantages. Ending endless expansion eases long-term strain on farmland, fresh water, forests and planetary resources compared with continued exponential growth. For youthful nations in sub-Saharan Africa — such as Niger (TFR about 6, doubling in roughly 19 years) and Nigeria — slower future growth as fertility declines makes it far easier for governments to provide schools, hospitals, clean water and jobs for young generations.\n\nAt the national scale in ageing countries, however, population decline creates serious economic and social strains. In Japan (RNI −0.7%, life expectancy 84), South Korea (TFR 0.72), Italy, Germany and Singapore (resident TFR 0.97), ultra-low fertility shrinks the working-age population. Fewer taxpayers must fund pensions and healthcare for rising numbers of elderly citizens, forcing tough choices over raising retirement ages or relying on immigration (as Singapore does).\n\nIt is also worth noting uncertainty: forecasts depend heavily on fertility assumptions, and the 2020 IHME study projected an earlier peak of about 9.7 billion in the 2060s. Overall, I partly agree that a global peak is good news for planetary sustainability and youthful regions, provided ageing nations adapt their economies, healthcare systems and migration policies to cope with smaller workforces.",
        markScheme: [
          {
            point: "Global scale argument in favour: ending growth eases long-term pressure on resources, food, land and water",
            keywords: ["resources", "environmental", "farmland", "water", "sustainability", "planetary"],
          },
          {
            point: "Youthful country scale (e.g. Niger, Nigeria, sub-Saharan Africa): slower growth eases pressure on schools, clinics and jobs",
            keywords: ["niger", "nigeria", "sub-saharan", "schools", "hospitals", "jobs"],
          },
          {
            point: "Ageing country scale against (named examples + data: Japan −0.7%, South Korea 0.72, Italy, Germany, Singapore 0.97)",
            keywords: ["japan", "south korea", "0.72", "italy", "germany", "singapore", "0.97"],
          },
          {
            point: "Explains national economic/social strain: shrinking workforce, fewer taxpayers supporting more elderly (pensions/healthcare/immigration)",
            keywords: ["workforce", "taxpayers", "pensions", "elderly", "healthcare", "immigration"],
          },
          {
            point: "Recognises forecast uncertainty (assumptions, UN 10.3 bn vs IHME 9.7 bn in 2060s)",
            keywords: ["uncertain", "assumptions", "ihme", "9.7", "2060s"],
          },
          {
            point: "Reaches a balanced, justified overall judgement weighing scales",
            keywords: ["overall", "partly agree", "agree", "disagree", "judgement", "provided"],
          },
        ],
        commonError:
          "Answering only at the global level ('good for the planet') without weighing the severe national workforce and care challenges in ageing countries like Japan, South Korea or Singapore.",
        difficulty: "challenge",
        guideRef: "future-population",
        hints: [
          "Structure your answer across three scales: the whole planet, youthful countries (e.g. Niger/Nigeria), and ageing nations (e.g. Japan/South Korea/Singapore).",
          "Briefly acknowledge that projections (UN vs IHME) are uncertain forecasts, not fixed certainties.",
          "End with a clear, reasoned judgement rather than sitting on the fence.",
        ],
        strategy: "Think at different scales",
      },
    ],
  },
];
