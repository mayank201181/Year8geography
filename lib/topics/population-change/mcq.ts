import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1
  // =========================================================================
  {
    id: "population-change-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "population-change-m1-q01",
        question: "What is the **birth rate** of a country?",
        options: [
          "The number of live births per 1,000 people per year",
          "The average number of children each woman has in her lifetime",
          "The number of babies who die before their first birthday per 1,000 live births",
          "The total number of babies born in the country each year",
        ],
        answerIndex: 0,
        explanation:
          "Birth rate is a **rate**: live births per 1,000 people per year, so countries of different sizes can be compared fairly. 'The average number of children each woman has' is the **total fertility rate (TFR)**, a different measure. A raw total of babies is not a rate at all — India will always have more births than Singapore simply because it has more people.",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["A 'rate' compares a number with the size of the population — look for 'per 1,000'."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q02",
        question: "Which change would most directly **lower the death rate** in a poor rural area?",
        options: [
          "A new factory opening in the capital city",
          "Piped clean water and toilets for every village",
          "More people moving into the area from abroad",
          "A rise in the birth rate",
        ],
        answerIndex: 1,
        explanation:
          "Clean water and sanitation stop water-borne diseases such as cholera and diarrhoea, which kill many young children — so fewer people die. A factory in a distant city might raise incomes eventually, but it does not directly stop people dying in the villages.",
        difficulty: "warmup",
        guideRef: "death-rate-factors",
        hints: ["Which option stops people catching deadly diseases?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q03",
        question: "What does **emigration** mean?",
        options: [
          "Moving into a country to live there",
          "Moving from one part of a country to another",
          "Leaving your country to live in another country",
          "Visiting another country on holiday",
        ],
        answerIndex: 2,
        explanation:
          "**E**migration = **E**xiting your country. Moving *into* a country is **im**migration (**I**n). Moving within one country is internal migration, and a holiday is not migration at all because it is not a change of home.",
        difficulty: "warmup",
        guideRef: "migration",
        hints: ["E-migration: think **E** for **E**xit."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q04",
        question: "Which of these is a **pull** factor for a migrant moving to Singapore?",
        options: [
          "Drought destroying crops back home",
          "War in the migrant's home region",
          "Few jobs in the migrant's home village",
          "Well-paid jobs and safe streets",
        ],
        answerIndex: 3,
        explanation:
          "A **pull** factor attracts people to the destination — Singapore's well-paid jobs and low crime. Drought, war and a lack of jobs are all problems at the place of origin, so they are **push** factors.",
        difficulty: "warmup",
        guideRef: "migration",
        hints: ["Push = what drives you away from home. Pull = what draws you to the new place. Which option describes Singapore?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q05",
        question:
          "A country has a birth rate of 32 per 1,000 and a death rate of 9 per 1,000 (ignore migration). What is its rate of natural increase?",
        options: ["41 per 1,000 (4.1%)", "23 per 1,000 (2.3%)", "23% per year", "−23 per 1,000 (−2.3%)"],
        answerIndex: 1,
        explanation:
          "Natural increase = birth rate − death rate = 32 − 9 = 23 per 1,000. To turn 'per 1,000' into a percentage, divide by 10: 2.3% a year. '23% per year' forgets that the rates are per 1,000, not per 100; '41 per 1,000' adds the rates instead of subtracting.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Natural change = births − deaths.", "Per 1,000 → per 100: divide by 10."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q06",
        question: "Why does a fall in **infant mortality** usually lead, some years later, to a fall in birth rates?",
        options: [
          "Babies need fewer vaccinations, so parents save money",
          "Fewer babies are born because hospitals become full",
          "Parents become confident their children will survive, so they stop having extra children 'just in case'",
          "The government always bans large families once infant mortality falls",
        ],
        answerIndex: 2,
        explanation:
          "Where many babies die, families have extra children as an insurance policy. Once parents see that most children survive, that reason disappears and families gradually become smaller. Government bans are not automatic — most countries never had one, yet their birth rates still fell.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Think like a parent in a village where many babies die.", "What happens to that worry when most children survive?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q07",
        question: "Families who move from farms to cities often go on to have fewer children. Which reason best explains this?",
        options: [
          "Cities have more hospitals, so more babies are born there",
          "City children can help to work on the family farm",
          "Cities have fewer schools, so children stay at home",
          "In cities, children cost money (housing, school fees) instead of adding workers to the family",
        ],
        answerIndex: 3,
        explanation:
          "On a farm, children can help in the fields and are an economic asset. In a city, housing is cramped and expensive and children go to school for many years, so each child is a cost — families choose to have fewer. Hospitals lower death rates; they do not cause more births.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["On a farm, what can a ten-year-old do to help the family?", "In a city flat, is a child mainly a cost or an earner?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q08",
        question:
          "Life expectancy in a country rose from about 45 years in 1960 to about 72 years in 2020. Which is the **most likely** main cause?",
        options: [
          "Better healthcare, vaccination and clean water",
          "A rise in the birth rate",
          "More young people emigrating",
          "Older people from abroad moving into the country",
        ],
        answerIndex: 0,
        explanation:
          "Life expectancy rises when fewer people die young — mainly thanks to vaccination, healthcare, clean water and better food. A higher birth rate adds babies but does not make anyone live longer. Migration changes who lives in a country, not how long people born there live.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Life expectancy is about how long people live, not how many are born.", "What stops children and adults dying early?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q09",
        question:
          "A family flees across the border into a neighbouring country because fighting has destroyed their town. What are they?",
        options: ["Economic migrants", "Internally displaced people", "Refugees", "Retired migrants"],
        answerIndex: 2,
        explanation:
          "**Refugees** are forced to leave their own country because of war, violence or persecution. Internally displaced people are also forced to flee, but they stay **inside** their own country — this family crossed a border. Economic migrants choose to move for work.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Was the move a free choice or forced?", "Did they cross an international border?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q10",
        question: "In one year a city had 42,000 immigrants and 30,000 emigrants. What was its **net migration**?",
        options: ["+72,000", "−12,000", "+30,000", "+12,000"],
        answerIndex: 3,
        explanation:
          "Net migration = immigrants − emigrants = 42,000 − 30,000 = **+12,000**. It is positive because more people arrived than left. '−12,000' has the subtraction the wrong way round; '+72,000' adds the two flows together.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Net migration = people coming in − people going out.", "More arrived than left, so is the answer positive or negative?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q11",
        question: "Singapore's resident total fertility rate (TFR) was about 0.97 in 2023. Which statement is correct?",
        options: [
          "On average each woman has fewer than one child — well below the replacement level of about 2.1",
          "On average each woman has about two children — almost exactly the replacement level",
          "It proves that Singapore's total population must be falling every year",
          "It means that 0.97% of women in Singapore have children",
        ],
        answerIndex: 0,
        explanation:
          "A TFR of 0.97 means fewer than one child per woman on average — less than half of the 2.1 needed for each generation to replace itself. It does **not** prove the total population is falling: Singapore's total population has grown over time, mainly because of immigration. TFR is an average number of children, not a percentage.",
        difficulty: "core",
        guideRef: "significance-of-factors",
        hints: ["TFR = average children per woman in her lifetime.", "Is a low TFR the only thing that decides whether a population grows?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q12",
        question:
          "Which piece of evidence **best** supports the claim that female education is a significant factor in birth rates?",
        options: [
          "Niger has a hot, dry climate",
          "Across the world, countries where girls stay in school longest generally have the lowest fertility rates",
          "Singapore has a large MRT network",
          "Some families in Niger are wealthy",
        ],
        answerIndex: 1,
        explanation:
          "To support a claim about education you need evidence that links **education** to **fertility** — the pattern that more schooling for girls goes with fewer children per woman. Climate and transport are irrelevant to the claim, and one fact about wealth says nothing about education.",
        difficulty: "core",
        guideRef: "significance-of-factors",
        hints: ["Good evidence must mention both parts of the claim.", "Which option links schooling with number of children?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q13",
        question:
          "Country P has these rates (per 1,000 people per year):\n\n| Birth rate | Death rate | Net migration rate |\n|---|---|---|\n| 12 | 11 | +6 |\n\nWhich statement is supported by the data?",
        options: [
          "Natural change is the main reason the population is growing",
          "The population is falling because the death rate is almost as high as the birth rate",
          "The population grows by 29 per 1,000 per year",
          "Net migration adds six times as many people as natural change",
        ],
        answerIndex: 3,
        explanation:
          "Natural change = 12 − 11 = +1 per 1,000. Net migration = +6 per 1,000, which is six times bigger. Total change = 1 + 6 = +7 per 1,000, so the population is growing — mainly because of migration. '29 per 1,000' wrongly adds all three numbers together.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Work out natural change first.", "Then compare natural change with the net migration rate.", "Total change = natural change + net migration."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q14",
        question:
          "Over 40 years, Country K's birth rate fell from 45 to 25 per 1,000 and its death rate fell from 18 to 8 per 1,000. Ignoring migration, which statement is correct?",
        options: [
          "Natural increase fell from 2.7% to 1.7% a year, but the population is still growing",
          "The population is now shrinking because both rates fell",
          "Natural increase rose, because the death rate fell",
          "Natural increase stayed the same, because both rates fell by the same amount",
        ],
        answerIndex: 0,
        explanation:
          "Before: 45 − 18 = 27 per 1,000 (2.7%). After: 25 − 8 = 17 per 1,000 (1.7%). The birth rate fell by 20 but the death rate fell by only 10, so natural increase fell — yet births still exceed deaths, so the population keeps growing. It is a common slip to think a falling death rate on its own decides the answer: you must compare **both** changes.",
        difficulty: "challenge",
        guideRef: "death-rate-factors",
        hints: ["Calculate natural increase at the start and at the end.", "Did the two rates fall by the same amount?", "Is births − deaths still positive at the end?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q15",
        question: "Which is the best example of **forced internal** migration?",
        options: [
          "A nurse from the Philippines moving to work in a Singapore hospital",
          "Families leaving a flooded river valley for a city in the same country after their homes are destroyed",
          "A student moving from Kuala Lumpur to London for university",
          "A retired couple moving from Manchester to Spain for the sunshine",
        ],
        answerIndex: 1,
        explanation:
          "The flood victims had no real choice (forced) and stayed in their own country (internal). The nurse and the student chose to move (voluntary) and crossed borders (international); the retired couple also moved voluntarily and internationally.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Check two things for each option: choice or no choice? Same country or new country?", "Only one option is both 'no choice' and 'same country'."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q16",
        question: "Why is **replacement level** fertility about **2.1** children per woman rather than exactly **2.0**?",
        options: [
          "Every country needs extra children to cover people emigrating abroad",
          "Parents on farms always need an extra child to help with harvests",
          "The extra 0.1 allows for children who die before adulthood and for slightly more boys than girls being born",
          "Because women only start having children after age 21",
        ],
        answerIndex: 2,
        explanation:
          "Two children replace their two parents, while the extra 0.1 accounts for children who do not survive to adulthood and for the slight excess of male over female births. Replacement level ignores migration entirely, so attributing the 0.1 to emigration is a common mistake.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Two parents need two children who grow up to become parents themselves.", "Do all babies born survive to adulthood, and are exactly half of all babies girls?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q17",
        question:
          "Japan has excellent hospitals and a life expectancy of about 84 years, yet its crude death rate (about 13 per 1,000) is higher than Niger's (under 10 per 1,000). What best explains this?",
        options: [
          "Japan has a much older age structure, so a larger share of its population is elderly and more likely to die each year",
          "Japan has more outbreaks of water-borne diseases such as cholera",
          "Niger has better hospitals and more doctors per person than Japan",
          "Japan's crude death rate includes emigrants who leave the country",
        ],
        answerIndex: 0,
        explanation:
          "The crude death rate counts deaths per 1,000 of the **whole** population, so age structure matters hugely. Japan's population is very old while Niger's is very young (median age about 15), so a bigger fraction of Japan's residents are elderly and die of old-age diseases each year. Assuming a higher crude death rate always means worse healthcare is a classic misconception.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Crude death rate measures deaths per 1,000 of the WHOLE population.", "Compare the typical age of people living in Japan with those in Niger."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q18",
        question: "What is the key difference between a **refugee** and an **asylum seeker**?",
        options: [
          "An asylum seeker moves voluntarily for higher wages, while a refugee flees war",
          "An asylum seeker remains inside their own country, while a refugee crosses a border",
          "A refugee is fleeing a natural disaster, while an asylum seeker is fleeing drought",
          "An asylum seeker has applied for protection as a refugee and is awaiting a decision, whereas a refugee has already been recognised",
        ],
        answerIndex: 3,
        explanation:
          "Both have crossed an international border seeking safety from persecution, war or violence, but an **asylum seeker** is still waiting for their claim to be decided, whereas a **refugee** has been recognised and protected under international law. Students often confuse an asylum seeker with an internally displaced person (who stays inside their own country) or with an economic migrant.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Notice the word 'seeker' — has a final decision been made yet?", "Someone who stays inside their own country is called an IDP, not an asylum seeker."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q19",
        question:
          "UNHCR reported that more than 100 million people worldwide had been forcibly displaced by 2023. Where do **most** of these displaced people live?",
        options: [
          "In wealthy countries in Western Europe and North America",
          "Inside their own countries or in neighbouring countries, often lower- or middle-income ones",
          "In wealthy Asian city-states such as Singapore",
          "In Antarctica and other uninhabited territories",
        ],
        answerIndex: 1,
        explanation:
          "Most forcibly displaced people stay inside their own country as IDPs or flee to the nearest safe neighbouring country — such as Turkey hosting millions of Syrians or Bangladesh hosting Rohingya refugees. Believing that most refugees move to rich countries in Europe and North America is a widespread misconception that overlooks travel cost, distance and border obstacles.",
        difficulty: "challenge",
        guideRef: "migration",
        hints: ["When danger forces people to flee urgently, do they travel halfway across the globe or to the nearest safe place?", "Think about obstacles like cost, distance and visas."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m1-q20",
        question: "Why does international migration make **zero** difference to the size of the **world's** total population?",
        options: [
          "International migration is too small to measure accurately",
          "Migrants are removed from population totals while travelling",
          "Every emigrant leaving one country is an immigrant arriving in another, so migration flows cancel out globally",
          "Only births can change a country's population total",
        ],
        answerIndex: 2,
        explanation:
          "At the global scale, people moving between countries merely redistribute who lives where — every −1 in the origin country is a +1 in the destination country, so world net migration is always zero. Only global births minus global deaths change the world total. Confusing national-scale growth (where migration can dominate, as in Singapore) with global-scale growth is a common scale error.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Think of the world as one single giant bathtub.", "If someone leaves Country A and arrives in Country B, has the total number of people on Earth changed?"],
        strategy: "Think at different scales",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2
  // =========================================================================
  {
    id: "population-change-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "population-change-m2-q01",
        question: "What is the **death rate** of a country?",
        options: [
          "The average age at which people die",
          "The number of babies who die before their first birthday per 1,000 live births",
          "The number of deaths per 1,000 people per year",
          "The percentage of the population aged over 65",
        ],
        answerIndex: 2,
        explanation:
          "Death rate = deaths per 1,000 people per year. Babies dying before age one is measured by the **infant mortality rate**, a separate indicator. The average age at death is linked to life expectancy, not the death rate.",
        difficulty: "warmup",
        guideRef: "death-rate-factors",
        hints: ["Like the birth rate, it is measured 'per 1,000 people per year'."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q02",
        question: "Which is a reason why birth rates are often **high** in poor rural areas?",
        options: [
          "Free contraception is easy to get",
          "Most women have long careers before starting a family",
          "Raising a child is very expensive",
          "Children help on the farm and support their parents in old age",
        ],
        answerIndex: 3,
        explanation:
          "Where farming is done by hand and there are no pensions, children are useful workers and the family's 'pension'. Easy contraception, long careers and expensive child-rearing all **lower** birth rates — they describe richer, more urban places.",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["Which option gives parents a reason to want MORE children?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q03",
        question: "How is **net migration** calculated?",
        options: [
          "Immigrants − emigrants",
          "Emigrants − immigrants",
          "Immigrants + emigrants",
          "Births − deaths",
        ],
        answerIndex: 0,
        explanation:
          "Net migration = people arriving (immigrants) − people leaving (emigrants). A positive answer means the population gains from migration. 'Births − deaths' is natural change, the other half of population change.",
        difficulty: "warmup",
        guideRef: "migration",
        hints: ["'Net' means what is left after taking away the people who left."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q04",
        question: "Complete the equation: population change = natural change + ______",
        options: ["birth rate", "net migration", "death rate", "life expectancy"],
        answerIndex: 1,
        explanation:
          "A population can only change in two ways: through births and deaths (natural change) and through people moving in and out (net migration). Birth rate and death rate are already inside natural change, so adding either again would double-count.",
        difficulty: "warmup",
        guideRef: "significance-of-factors",
        hints: ["Natural change covers births and deaths. What other way can people join or leave a population?"],
        strategy: "Sketch it",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q05",
        question: "Which chain of reasoning correctly links girls' education to a lower birth rate?",
        options: [
          "Girls stay in school longer → marry and start families later → have fewer children",
          "Girls stay in school longer → become healthier → have more children",
          "Girls stay in school longer → emigrate → the birth rate rises",
          "Girls stay in school longer → the death rate rises → fewer children are born",
        ],
        answerIndex: 0,
        explanation:
          "Each extra year in school delays marriage and the first baby, leaving fewer years for childbearing. Educated women also know more about contraception and have careers, which adds to the effect. Education does not make the death rate rise — if anything, educated mothers' children are **more** likely to survive.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Follow each chain step by step — does every arrow make sense?", "What happens to the age a woman has her first child if she is still at school?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q06",
        question: "Which event would make a country's death rate **rise sharply** for a short time?",
        options: [
          "A new vaccination programme",
          "Building sewers in its cities",
          "A good harvest that increases the food supply",
          "A pandemic such as COVID-19",
        ],
        answerIndex: 3,
        explanation:
          "A pandemic suddenly kills extra people, so the death rate jumps (many countries recorded a spike in deaths in 2020–21). Vaccines, sewers and better harvests all **lower** death rates.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Three options save lives. Which one costs lives?", "'Short time' suggests a sudden shock rather than a long-term improvement."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q07",
        question:
          "Singapore's Baby Bonus scheme gives parents cash gifts and savings support when a child is born. What is the scheme mainly trying to do?",
        options: [
          "Reduce the birth rate to slow population growth",
          "Encourage couples to have children, because the birth rate is very low",
          "Reduce the number of immigrants",
          "Lower the death rate among elderly people",
        ],
        answerIndex: 1,
        explanation:
          "Singapore's fertility is far below replacement level, so the government uses pro-natalist policies such as the Baby Bonus to make having children more affordable. A policy to *reduce* the birth rate would do the opposite — like China's one-child policy (1980–2015).",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Giving money for each baby makes babies cheaper or dearer for parents?", "Is Singapore's birth rate too high or too low?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q08",
        question:
          "The table shows the death rate of Country Z.\n\n| Year | 1950 | 1980 | 2020 |\n|---|---|---|---|\n| Death rate (per 1,000) | 25 | 14 | 7 |\n\nBy how much did the death rate change between 1950 and 2020?",
        options: [
          "It fell by 7 per 1,000",
          "It fell by 32 per 1,000",
          "It fell by 18 per 1,000",
          "It rose by 18 per 1,000",
        ],
        answerIndex: 2,
        explanation:
          "Change = 25 − 7 = a **fall** of 18 per 1,000. '7' is just the final value, '32' adds the two values, and 'rose' gets the direction wrong — the numbers go down over time.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Find the 1950 and 2020 values.", "Subtract, and check whether the rate went up or down."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q09",
        question: "Which of these is a **push** factor?",
        options: [
          "Persecution because of your religion",
          "Good schools in the destination city",
          "Family members already living abroad",
          "Higher wages in another country",
        ],
        answerIndex: 0,
        explanation:
          "Persecution at home drives people away — a push factor (and a reason people become refugees). Good schools, relatives abroad and higher wages are features of the destination that attract people: pull factors.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Which option is a problem at home rather than an attraction somewhere else?", "Push factors happen at the place of origin."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q10",
        question:
          "Many workers on Singapore's construction sites come from countries such as Bangladesh and India. What type of migration is this mainly?",
        options: [
          "Forced international migration",
          "Voluntary international (economic) migration",
          "Forced internal migration",
          "Voluntary internal migration",
        ],
        answerIndex: 1,
        explanation:
          "The workers choose to move (voluntary) across borders (international) to earn higher wages (economic). It is not forced — nobody is fleeing war or disaster — and it is not internal, because they leave their own country.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Did they choose to move?", "Did they cross a border?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q11",
        question:
          "A student says: 'Singapore's population keeps growing, so Singaporeans must be having lots of babies.' What is wrong with this?",
        options: [
          "Nothing — Singapore's birth rate is one of the highest in the world",
          "Singapore's death rate is rising very fast",
          "Singapore's total population is actually falling",
          "The resident TFR is below 1; the growth comes mainly from immigration",
        ],
        answerIndex: 3,
        explanation:
          "Singapore's resident TFR was about 0.97 in 2023 — among the lowest in the world. The total population has still grown because many people move to Singapore to work, study or settle. The student assumed natural change is the only way a population grows.",
        difficulty: "core",
        guideRef: "significance-of-factors",
        hints: ["Population change = natural change + net migration.", "Is Singapore's fertility high or very low?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q12",
        question:
          "Rates per 1,000 people per year:\n\n| Country | Birth rate | Death rate | Net migration rate |\n|---|---|---|---|\n| A | 40 | 15 | −2 |\n| B | 10 | 11 | +5 |\n\nIn which country does migration matter **more** than natural change?",
        options: [
          "Country A, because its net migration is negative",
          "Neither — migration never matters more than natural change",
          "Country B, because migration (+5) outweighs natural change (−1)",
          "Country A, because its birth rate is the highest",
        ],
        answerIndex: 2,
        explanation:
          "Country A: natural change = 40 − 15 = +25, net migration −2 — natural change is far bigger. Country B: natural change = 10 − 11 = −1, net migration +5 — migration is bigger and turns a falling population into a growing one (+4 per 1,000). A negative migration figure does not make migration the bigger factor.",
        difficulty: "core",
        guideRef: "significance-of-factors",
        hints: ["Work out natural change for each country.", "Compare the size of natural change with the size of net migration in each."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q13",
        question:
          "Which observation most **weakens** the claim that China's one-child policy (1980–2015) was the main reason its birth rate fell?",
        options: [
          "China's population is over 1.4 billion",
          "Birth rates also fell steeply in places with no one-child policy, such as South Korea and Taiwan",
          "The policy was enforced with fines",
          "China later allowed couples to have three children",
        ],
        answerIndex: 1,
        explanation:
          "If birth rates fell just as steeply in similar, fast-growing East Asian economies **without** the policy, then economic development, urbanisation and education could explain much of China's fall too. (China's fertility had also already roughly halved during the 1970s, before the policy began.) Fines show how the policy worked, which, if anything, supports the claim.",
        difficulty: "challenge",
        guideRef: "birth-rate-factors",
        hints: ["To weaken a claim, find evidence that the same result happened without the cause.", "Look for a comparison with other places."],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q14",
        question:
          "Classify these three moves in order: (1) a Syrian family flees civil war to Türkiye; (2) a Filipino domestic worker moves to Singapore; (3) a farmer moves from a village in Bihar to Mumbai for work.",
        options: [
          "Economic migrant; refugee; internally displaced person",
          "Refugee; internally displaced person; economic migrant",
          "Refugee; voluntary international (economic) migrant; voluntary internal (economic) migrant",
          "Refugee; voluntary internal migrant; forced international migrant",
        ],
        answerIndex: 2,
        explanation:
          "(1) is forced and crosses a border — refugee. (2) is a free choice to work abroad — voluntary international economic migration. (3) is a free choice within India (Bihar and Mumbai are both in India) — voluntary internal economic migration. Calling the domestic worker 'internally displaced' confuses moving for work with being forced from home.",
        difficulty: "challenge",
        guideRef: "migration",
        hints: ["For each move ask: forced or voluntary?", "Then ask: same country or a new country? (Bihar and Mumbai are both in India.)"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q15",
        question:
          "In a country with no migration, the death rate falls from 20 to 8 per 1,000 while the birth rate stays at 40 per 1,000. What happens to natural increase?",
        options: [
          "It rises from 2.0% to 3.2% a year",
          "It falls from 2.0% to 0.8% a year",
          "It rises from 20% to 32% a year",
          "It stays the same, because the birth rate does not change",
        ],
        answerIndex: 0,
        explanation:
          "Before: 40 − 20 = 20 per 1,000 = 2.0%. After: 40 − 8 = 32 per 1,000 = 3.2%. When deaths fall but births stay high, the gap widens and growth speeds up — exactly what happened in many countries in the 20th century. '20% to 32%' forgets to divide 'per 1,000' by 10.",
        difficulty: "challenge",
        guideRef: "death-rate-factors",
        hints: ["Calculate natural increase before and after.", "Convert per 1,000 to % by dividing by 10."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q16",
        question:
          "Bangladesh's total fertility rate fell from about 6–7 in the early 1970s to about 2.0 in 2023. What does this case study **best** show?",
        options: [
          "Fertility rates only fall once a country becomes as wealthy as Singapore",
          "Only strict one-child laws enforced with fines can lower a country's birth rate",
          "Rural countries never experience a fall in fertility",
          "Birth rates can fall rapidly even in a lower-income country through girls' schooling, village contraception and falling child deaths",
        ],
        answerIndex: 3,
        explanation:
          "Bangladesh cut its TFR dramatically without being a high-income economy or imposing a one-child law — girls' education, village health workers delivering contraception, and better child survival drove the change. Assuming wealth alone or strict legal bans are required to lower fertility is a common misconception.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Is Bangladesh a high-income country like Singapore or a lower-income country?", "Did Bangladesh use a one-child ban, or education and health workers?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q17",
        question:
          "Which pair of developments did most to push **Singapore's** infant mortality rate down to about 2 per 1,000 and raise life expectancy to about 83 years?",
        options: [
          "The Baby Bonus cash gift and paid parental leave",
          "Mass HDB housing with piped water and sewers, alongside free childhood vaccinations and hospitals",
          "Issuing Work Permits and S Passes to foreign workers",
          "Encouraging earlier marriage and larger families",
        ],
        answerIndex: 1,
        explanation:
          "Moving residents out of crowded 1950s kampongs and shophouses into sanitary HDB flats with piped water and sewers cut water-borne disease, while free vaccinations and hospitals prevented deadly childhood infections. Mixing up death-rate improvements with birth policies like the Baby Bonus or with foreign work passes is a frequent exam mistake.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Infant mortality and life expectancy are about survival and health, not births or migration.", "Think about what replaced Singapore's crowded 1950s kampongs."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q18",
        question:
          "A finance manager moves from Jakarta to Singapore on an **Employment Pass**, while a shipyard worker moves from Bangladesh on a **Work Permit**. Which statement accurately describes **both** moves?",
        options: [
          "Only the shipyard worker is an economic migrant; the finance manager is a tourist",
          "Both are forced migrations caused by political persecution",
          "Both are voluntary international economic migrations driven mainly by jobs and higher wages",
          "Both are examples of internal rural-to-urban migration",
        ],
        answerIndex: 2,
        explanation:
          "Both workers chose to cross an international border for employment and pay, so both are voluntary international economic migrants — regardless of whether their job is professional (Employment Pass) or manual (Work Permit). Thinking that only low-wage manual workers count as migrants is a common misconception.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Ask two questions about both workers: did they choose to move, and did they cross a border?", "Does the skill level of the job change whether it is economic migration?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q19",
        question: "A country has a total fertility rate of **2.0** and zero net migration. Which statement is **most** accurate?",
        options: [
          "Because 2.0 is slightly below replacement level (2.1), the population will eventually shrink, though it may grow briefly if many young adults are having children",
          "Because 2.0 replaces both parents exactly, the population is guaranteed to grow forever",
          "The population will shrink immediately by 2.0% every single year",
          "The country must have a negative net migration rate",
        ],
        answerIndex: 0,
        explanation:
          "Replacement level is about 2.1, not 2.0, so a TFR of 2.0 is slightly below replacement and will lead to long-term decline without immigration — though a youthful age structure can keep total births above deaths for a while. Assuming a TFR of 2.0 guarantees growth is a classic misconception.",
        difficulty: "challenge",
        guideRef: "birth-rate-factors",
        hints: ["Compare 2.0 with the replacement level of about 2.1.", "Does a TFR just below 2.1 stop growth overnight, or over the long run?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m2-q20",
        question:
          "In a 6-mark exam answer, a student writes: *'Overall, birth rates, death rates and migration are all equally important in every country's population change.'* Why would this conclusion lose marks?",
        options: [
          "Because migration should never be mentioned in an evaluation answer",
          "Because a conclusion must only talk about one factor and ignore counter-arguments",
          "Because death rates no longer matter anywhere in the world",
          "Because it avoids making a supported judgement and ignores that the most significant factor depends on place and time",
        ],
        answerIndex: 3,
        explanation:
          "Questions asking *'How significant…'* or *'To what extent…'* require a clear, evidence-backed judgement — for instance, net migration drives growth in Singapore whereas natural increase dominates in Niger. Concluding that 'all factors are equally important' is a classic exam trap because it sits on the fence instead of weighing the evidence.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["What does an examiner expect at the end of a 'to what extent' question?", "Does the same factor dominate in both Singapore and Niger?"],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3
  // =========================================================================
  {
    id: "population-change-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "population-change-m3-q01",
        question: "What does a **total fertility rate (TFR)** of 2.1 mean?",
        options: [
          "There are 2.1 births per 1,000 people per year",
          "On average, each woman has 2.1 children during her lifetime",
          "The population grows by 2.1% a year",
          "2.1 babies die for every 1,000 born",
        ],
        answerIndex: 1,
        explanation:
          "TFR is the average number of children a woman would have in her lifetime. 2.1 is the **replacement level**: two children replace the parents, and the extra 0.1 covers children who die young. 'Births per 1,000 people' is the birth rate, a different measure.",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["Fertility rate is about women and the number of children they have."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q02",
        question: "What is **life expectancy**?",
        options: [
          "The average number of years a person born now can expect to live",
          "The age of the oldest person in the country",
          "The number of deaths per 1,000 people per year",
          "The average age of everyone in the country",
        ],
        answerIndex: 0,
        explanation:
          "Life expectancy is the average lifespan a newborn can expect if today's death rates continue. The oldest person is an extreme value, not an average, and deaths per 1,000 is the death rate.",
        difficulty: "warmup",
        guideRef: "death-rate-factors",
        hints: ["'Expectancy' — how long you can expect to live."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q03",
        question: "Which of these is **forced** migration?",
        options: [
          "A banker moving from London to Singapore for a promotion",
          "A student moving abroad to study",
          "A family moving to live near the grandparents",
          "Villagers fleeing a volcanic eruption that has buried their homes",
        ],
        answerIndex: 3,
        explanation:
          "Forced migrants have no real choice — a disaster, war or persecution makes staying impossible. The banker, student and family all chose to move, so theirs is voluntary migration.",
        difficulty: "warmup",
        guideRef: "migration",
        hints: ["Which people could not safely stay at home?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q04",
        question: "Which factor tends to **lower** birth rates?",
        options: [
          "Children being needed to work on farms",
          "High infant mortality",
          "Easy access to contraception and family planning",
          "Few girls attending secondary school",
        ],
        answerIndex: 2,
        explanation:
          "Contraception lets couples choose how many children to have and when, so birth rates fall. Farm work, high infant mortality and limited schooling for girls all tend to keep birth rates **high**.",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["Three options push birth rates up. Which one lets couples plan smaller families?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q05",
        question: "Why does providing clean water lower death rates?",
        options: [
          "Clean water makes people grow taller",
          "Clean water means fewer babies are born",
          "Clean water helps farmers grow crops for export",
          "It stops the spread of water-borne diseases such as cholera and diarrhoea, which kill many young children",
        ],
        answerIndex: 3,
        explanation:
          "Dirty water spreads germs that cause cholera, typhoid and diarrhoeal disease; young children are especially at risk. Clean water and sanitation break that chain, so fewer people die. Fewer births would change the birth rate, not the death rate.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["What can people catch from dirty water?", "Who is most likely to die from those diseases?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q06",
        question:
          "In 2024 Singapore had about 6.0 million people, of whom about 1.9 million were non-residents (for example foreign workers and students). Roughly what proportion were non-residents?",
        options: ["About 10%", "About 30%", "About 50%", "About 70%"],
        answerIndex: 1,
        explanation:
          "1.9 ÷ 6.0 ≈ 0.32, so roughly 30% — nearly a third of everyone living in Singapore. This shows how important migrant workers are to Singapore's population and economy. '70%' is roughly the share of **residents**, not non-residents.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Divide 1.9 by 6.0.", "Is 1.9 closer to a tenth, a third or a half of 6.0?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q07",
        question:
          "In some communities, religious or cultural beliefs discourage the use of contraception. What is the most likely effect on the population?",
        options: ["Higher birth rates", "Lower birth rates", "Higher death rates", "More emigration"],
        answerIndex: 0,
        explanation:
          "If couples do not use contraception, they are likely to have more children, so birth rates stay higher. Some faiths also value large families. These beliefs affect births, not deaths or migration directly.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["What is contraception used for?", "Which population measure does it affect?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q08",
        question:
          "A town starts the year with 50,000 people.\n\n| Births | Deaths | Immigrants | Emigrants |\n|---|---|---|---|\n| 600 | 450 | 300 | 800 |\n\nWhat is its population at the end of the year?",
        options: ["50,650", "50,150", "49,650", "49,500"],
        answerIndex: 2,
        explanation:
          "Natural change = 600 − 450 = +150. Net migration = 300 − 800 = −500. Total change = 150 − 500 = −350, so 50,000 − 350 = **49,650**. '50,650' flips the sign of net migration; '50,150' ignores migration; '49,500' ignores natural change.",
        difficulty: "core",
        guideRef: "significance-of-factors",
        hints: ["Work out natural change and net migration separately.", "Add them (watch the signs), then apply the change to 50,000."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q09",
        question: "Which is an example of **internal** migration?",
        options: [
          "A worker moving from Malaysia to Singapore",
          "A family moving from a village in Yunnan to Shanghai, in China",
          "A Syrian refugee reaching Germany",
          "A British student going to university in Australia",
        ],
        answerIndex: 1,
        explanation:
          "Yunnan and Shanghai are both in China, so the family has stayed inside one country — internal migration (here, rural-to-urban). The other moves all cross international borders.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Internal = within one country.", "Which option has both places in the same country?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q10",
        question: "Why can a war raise the death rate even among people who never go near the fighting?",
        options: [
          "Soldiers take all the vaccines",
          "War always increases the food supply",
          "War makes the birth rate rise",
          "Hospitals, water supplies and food deliveries are disrupted, so disease and hunger spread",
        ],
        answerIndex: 3,
        explanation:
          "Conflict damages hospitals, water pipes and roads, and crops cannot be grown or delivered. Malnutrition and diseases such as cholera then kill many more people than the fighting itself. War usually *reduces* the food supply.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Think about what keeps people alive day to day.", "What happens to those services in a war zone?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q11",
        question: "What is the **best** way to decide which factor is most significant in a country's population change?",
        options: [
          "Compare the size of each factor's effect using data, e.g. natural change against net migration per 1,000",
          "Choose the factor that is mentioned most often in the news",
          "Assume the birth rate always matters most",
          "Count how many different factors there are",
        ],
        answerIndex: 0,
        explanation:
          "Significance should be judged with **evidence**: measure how much each factor changes the population and compare. The most important factor varies from place to place — in Niger it is the high birth rate; in Singapore it is immigration — so assuming the birth rate always wins is a mistake.",
        difficulty: "core",
        guideRef: "significance-of-factors",
        hints: ["A good judgement needs evidence.", "Does the same factor matter most everywhere?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q12",
        question: "How can a state pension scheme help to **reduce** the birth rate?",
        options: [
          "Pensions make people retire earlier",
          "Pensions are paid only to parents with many children",
          "Parents no longer rely on their children to support them in old age, so they choose to have fewer",
          "Pensions raise infant mortality",
        ],
        answerIndex: 2,
        explanation:
          "Without pensions, children are their parents' security in old age, so families have several. A reliable pension removes that need. A pension paid only to big families would encourage *more* children, not fewer.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Who looks after elderly parents when there is no pension?", "What happens to that reason for having children once a pension exists?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q13",
        question:
          "Country Q (rates per 1,000 people per year):\n\n| Year | Birth rate | Death rate | Net migration rate |\n|---|---|---|---|\n| 2000 | 20 | 7 | +3 |\n| 2020 | 9 | 10 | +12 |\n\nWhich statement is **best** supported by the data?",
        options: [
          "The population fell in 2020 because deaths exceeded births",
          "Natural change was the main driver of growth in both years",
          "The population grew faster in 2020 than in 2000",
          "Migration became more important: in 2000 it added less than natural change, but by 2020 it was the only reason the population grew",
        ],
        answerIndex: 3,
        explanation:
          "2000: natural change 20 − 7 = +13, migration +3, total +16. 2020: natural change 9 − 10 = −1, migration +12, total +11. So migration went from the smaller part of growth to the only source of it. The population did **not** fall in 2020 (+11), and it grew more slowly than in 2000 (+11 < +16).",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Calculate natural change and total change for each year.", "Was total change positive or negative in 2020?", "Compare +16 with +11."],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q14",
        question:
          "Which piece of evidence would **best** show that women's education, rather than wealth, lowers birth rates?",
        options: [
          "Rich countries have lower birth rates than poor countries",
          "Within the same country and income group, women with secondary education have fewer children than women with no schooling",
          "Singapore is wealthy and has a low birth rate",
          "Niger is poor and has a high birth rate",
        ],
        answerIndex: 1,
        explanation:
          "Rich countries usually also have better-educated women, so comparing countries cannot separate the two factors. Comparing women of the **same** income in the same country, who differ only in education, isolates education's effect. The Singapore and Niger facts mix wealth and education together.",
        difficulty: "challenge",
        guideRef: "birth-rate-factors",
        hints: ["Wealth and education usually go together. How could you separate them?", "A fair test changes only one thing at a time."],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q15",
        question:
          "If Singapore stopped all immigration, what would most likely happen over the following 30 years?",
        options: [
          "The resident population would start to shrink and grow older, with fewer workers supporting more elderly people",
          "The fertility rate would automatically rise to 2.1",
          "The death rate would fall to zero",
          "The population would grow faster than before",
        ],
        answerIndex: 0,
        explanation:
          "With a TFR of about 0.97, each generation of residents is only about half the size of the one before (or less). As the large older generations age, deaths would overtake births, so without migrants the population would shrink and the share of elderly people would rise. Fertility does not bounce back automatically — governments have found it very hard to raise.",
        difficulty: "challenge",
        guideRef: "migration",
        hints: ["What does a TFR far below 2.1 do to each new generation?", "Who would fill the jobs left by retiring workers?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q16",
        question:
          "In the push–pull model of migration, which set contains **only** obstacles that can stop someone moving even when push and pull factors are strong?",
        options: [
          "Drought, low farm wages, poor schools and unemployment",
          "Higher wages, safe streets, good hospitals and family already abroad",
          "Travel cost, long distance, visa rules and language barriers",
          "War, religious persecution, flooding and crop failure",
        ],
        answerIndex: 2,
        explanation:
          "Obstacles sit **between** origin and destination and make the journey difficult or impossible: cost, distance, borders, visas and language. Drought, unemployment and war are **push** factors at the origin, whereas higher wages and good hospitals are **pull** factors at the destination — mixing these up is a common mistake.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Push factors are at the origin; pull factors are at the destination.", "Obstacles are the barriers in BETWEEN that make moving hard."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q17",
        question: "How does a **reliable food supply** help lower a country's death rate even in years without famine?",
        options: [
          "It replaces the need for childhood vaccinations",
          "It lowers the birth rate so fewer people exist to die",
          "It prevents old-age diseases such as dementia",
          "Well-nourished bodies have stronger immunity and recover much better from infectious diseases",
        ],
        answerIndex: 3,
        explanation:
          "Better farming, storage and transport do not only prevent starvation during droughts; steady nutrition also keeps immune systems strong so people — especially young children — can fight off infections instead of dying from them. Thinking food supply only matters during a famine misses its everyday role in fighting disease.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Think about how nutrition affects a child who catches measles or diarrhoea.", "Does good food replace vaccines, or help the body fight infections?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q18",
        question: "Which pair correctly matches an **anti-natalist** policy with a **pro-natalist** policy?",
        options: [
          "Anti-natalist: Singapore's Baby Bonus; pro-natalist: China's One-Child Policy (1980–2015)",
          "Anti-natalist: China's One-Child Policy (1980–2015); pro-natalist: Singapore's Baby Bonus and HDB priority for families",
          "Anti-natalist: free childhood vaccination; pro-natalist: building city sewers",
          "Anti-natalist: issuing Work Permits; pro-natalist: banning emigration",
        ],
        answerIndex: 1,
        explanation:
          "**Anti-**natalist policies aim for **fewer** births (such as China's One-Child Policy, 1980–2015), whereas **pro-**natalist policies encourage **more** births (such as Singapore's Baby Bonus, paid parental leave and priority for HDB flats for families). Swapping the prefixes *anti-* and *pro-* is a classic exam slip, while vaccination and sewers target death rates rather than births.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["'Anti-' means against (fewer babies); 'pro-' means in favour of (more babies).", "Does Singapore want more babies or fewer babies?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q19",
        question:
          "Average world life expectancy rose from about **46 years in 1950** to about **73 years in 2023**. Which statement accurately describes this change?",
        options: [
          "It rose by about 27 years — an increase of roughly 37% relative to 1950",
          "It fell by 27 years as the world's population aged",
          "It rose by about 27 years — an increase of nearly 60% relative to 1950",
          "It more than doubled between 1950 and 2023",
        ],
        answerIndex: 2,
        explanation:
          "The increase is 73 − 46 = **27 years**. Percentage change always divides by the **original** value: 27 ÷ 46 × 100 ≈ **59%** (nearly 60%). Dividing by the *new* value (27 ÷ 73 ≈ 37%) is a classic percentage-change trap, and doubling 46 would require reaching 92 years.",
        difficulty: "challenge",
        guideRef: "death-rate-factors",
        hints: ["First subtract 46 from 73 to find the gain in years.", "To find percentage increase, divide the change by the ORIGINAL (1950) value, not the 2023 value."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m3-q20",
        question:
          "Country M has a birth rate of 14 per 1,000, a death rate of 8 per 1,000 and a net migration rate of −9 per 1,000. What is happening to its total population?",
        options: [
          "It is shrinking by 3 per 1,000 per year because net emigration more than cancels out natural increase",
          "It is growing by 6 per 1,000 per year because births exceed deaths",
          "It is growing by 15 per 1,000 per year because both natural change and migration add people",
          "It is shrinking by 9 per 1,000 per year because natural increase does not count when migration is negative",
        ],
        answerIndex: 0,
        explanation:
          "Natural increase = 14 − 8 = +6 per 1,000, and net migration = −9 per 1,000, so total change = +6 + (−9) = **−3 per 1,000** (shrinking). Assuming that births exceeding deaths guarantees population growth is a major misconception whenever heavy emigration cancels natural increase out; '+15 per 1,000' ignores the minus sign on −9.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Work out natural increase first: birth rate − death rate.", "Now add net migration (−9) to natural increase — watch the minus sign."],
        strategy: "Spot the misconception",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4
  // =========================================================================
  {
    id: "population-change-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "population-change-m4-q01",
        question: "In population geography, how long does a person usually need to move to a new place to live for it to count as **migration**?",
        options: [
          "For at least one weekend",
          "Usually for at least a year",
          "Only if they never visit their home country again",
          "For any daily commute to work",
        ],
        answerIndex: 1,
        explanation:
          "Geographers define migration as moving to another place to live, **usually for at least a year**. Short trips like holidays or daily commuting are temporary movements rather than migration, while demanding a permanent lifetime stay wrongly excludes contract workers and international students.",
        difficulty: "warmup",
        guideRef: "migration",
        hints: ["Distinguish moving home from a short holiday or daily travel to work."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q02",
        question: "Around 2023, which of these countries had the **lowest** total fertility rate at about **0.72** children per woman?",
        options: ["Niger", "Bangladesh", "Japan", "South Korea"],
        answerIndex: 3,
        explanation:
          "South Korea had a TFR of about **0.72** around 2023 — even lower than Singapore's resident TFR (0.97) and Japan's (about 1.2). Confusing Japan or Singapore with South Korea is easy because all three East and Southeast Asian economies have very low fertility well below 2.1.",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["Which East Asian country sat even lower than Singapore (0.97) and Japan (1.2) on the 2023 fertility chart?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q03",
        question: "Which deadly infectious disease was declared completely **eradicated** worldwide by the World Health Organization in **1980** thanks to vaccination?",
        options: ["Smallpox", "Cholera", "Heart disease", "Typhoid"],
        answerIndex: 0,
        explanation:
          "Global vaccination campaigns wiped out **smallpox**, which the World Health Organization declared eradicated in 1980. Cholera and typhoid are water-borne diseases controlled mainly through clean water and sewers and still occur today, while heart disease is a non-infectious lifestyle/old-age condition.",
        difficulty: "warmup",
        guideRef: "death-rate-factors",
        hints: ["Vaccines protect against measles, polio and tetanus — and completely wiped out one famous disease by 1980."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q04",
        question: "In the **BIDE** mnemonic for the four taps of population change, which two components **fill** (add people to) a country's population?",
        options: [
          "Births and Deaths",
          "Deaths and Emigrants",
          "Births and Immigrants",
          "Immigrants and Emigrants",
        ],
        answerIndex: 2,
        explanation:
          "**B**irths + **I**mmigrants add people (inflows), while **D**eaths and **E**migrants remove people (outflows). Putting 'Immigrants and Emigrants' together confuses total migration activity with population inflows — emigrants *drain* the population.",
        difficulty: "warmup",
        guideRef: "significance-of-factors",
        hints: ["Think of the bathtub model: which two taps pour people IN?"],
        strategy: "Sketch it",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q05",
        question:
          "Using the **SEEP** categories, how should repeated **droughts and river floods** that force farmers to leave a rural valley be classified?",
        options: [
          "Environmental push factors",
          "Environmental pull factors",
          "Political push factors",
          "Economic pull factors",
        ],
        answerIndex: 0,
        explanation:
          "Droughts and floods are natural hazards affecting the physical surroundings (**Environmental**) and they drive people *away* from the place of origin (**push**). Labelling them 'pull' reverses the direction, while political factors involve war, persecution or government freedom.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["SEEP = Social, Economic, Environmental, Political.", "Do droughts and floods attract people to a destination or drive them away from home?"],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q06",
        question: "A city of **200,000** people records **3,600** live births in one year. What is its **birth rate**?",
        options: ["1.8 per 1,000", "18 per 1,000", "36 per 1,000", "180 per 1,000"],
        answerIndex: 1,
        explanation:
          "Birth rate = births ÷ population × 1,000. There are 200,000 ÷ 1,000 = 200 groups of 1,000 people, so 3,600 ÷ 200 = **18 per 1,000**. Giving '1.8 per 1,000' comes from calculating a percentage (per 100) instead of per 1,000 — a very common place-value trap.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Birth rate = live births ÷ population × 1,000.", "How many groups of 1,000 people are in 200,000? Divide 3,600 by that number."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q07",
        question: "A country of **8,000,000** people records **56,000** deaths in one year. What is its **death rate**?",
        options: ["0.7 per 1,000", "14 per 1,000", "70 per 1,000", "7 per 1,000"],
        answerIndex: 3,
        explanation:
          "Death rate = deaths ÷ population × 1,000. 8,000,000 contains 8,000 groups of 1,000, and 56,000 ÷ 8,000 = **7 per 1,000**. '0.7 per 1,000' multiplies by 100 instead of 1,000, while '70 per 1,000' drops a zero when dividing.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Death rate = deaths ÷ population × 1,000.", "Find how many thousands are in 8,000,000, then divide 56,000 by that number."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q08",
        question: "Why are most voluntary **economic migrants** young adults rather than young children or elderly people?",
        options: [
          "Visas forbid anyone over age 30 from crossing an international border",
          "Elderly people never experience push factors such as low incomes",
          "Young adults have the most working years to gain from higher wages and usually the fewest ties holding them back",
          "Young adults are forced to leave by international refugee law",
        ],
        answerIndex: 2,
        explanation:
          "Voluntary migrants weigh up what they gain against what they leave behind. Young adults can earn higher wages for many years and generally have fewer property or family ties than older adults, making the move worthwhile. International refugee law applies to forced migrants fleeing persecution, not economic migrants.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Think about who gets the longest benefit from moving to a higher-wage job.", "Who usually has the fewest ties (such as property or elderly dependents) keeping them at home?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q09",
        question:
          "Why is there often a **time lag** of about a generation after infant mortality falls before a country's birth rate also falls?",
        options: [
          "Falling infant mortality causes women biologically to have more children",
          "Governments usually ban contraception for 25 years after building hospitals",
          "Hospitals take 30 years to start counting births accurately",
          "Parents continue having large families until they are confident from experience that most children will survive",
        ],
        answerIndex: 3,
        explanation:
          "Family size norms change slowly: even after vaccination and clean water save babies, parents keep having extra children 'just in case' until a generation sees that most children reach adulthood. During that lag, death rates are low while birth rates remain high, causing rapid population growth. Biological fertility does not change.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Think about how long it takes for parents to trust a new pattern of child survival.", "During this lag, birth rates stay high while death rates have already fallen."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q10",
        question:
          "Once infectious diseases are brought under control in richer countries, which pair of **lifestyle or old-age diseases** causes a much larger share of deaths?",
        options: [
          "Heart disease and diabetes",
          "Cholera and typhoid",
          "Measles and polio",
          "Smallpox and tetanus",
        ],
        answerIndex: 0,
        explanation:
          "When clean water, sanitation and vaccines prevent early deaths from infectious diseases, people live longer and more deaths come from non-infectious old-age and lifestyle conditions such as **heart disease**, some cancers, dementia and **diabetes** (linked to diet, smoking and inactivity). Cholera, typhoid, measles, polio, smallpox and tetanus are all infectious diseases.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Which pair is linked to ageing, diet, smoking and inactivity rather than germs or dirty water?", "Eliminate any disease prevented by sewers or childhood vaccines."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q11",
        question:
          "In **China**, nearly 300 million rural migrant workers (2023) work outside farming, with many moving to east-coast cities for factory and construction jobs. How is this movement best classified?",
        options: [
          "Forced international migration",
          "Voluntary internal rural–urban migration",
          "International economic emigration",
          "Forced internal displacement",
        ],
        answerIndex: 1,
        explanation:
          "The workers choose to move for factory and construction wages (**voluntary**) and stay inside China (**internal**, rural to urban). Calling it international migration overlooks that both rural villages and east-coast cities are inside China, while calling it forced confuses seeking work with fleeing conflict or disaster.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Did these workers cross a national border or stay within China?", "Are they choosing to seek jobs or fleeing war?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q12",
        question:
          "Around 2023, the **UK's** total fertility rate was about **1.4**. How did this compare with the replacement level of **2.1**?",
        options: [
          "It was 0.7 children per woman above replacement level",
          "It was 1.4 children per woman below replacement level",
          "It was 0.7 children per woman below replacement level",
          "It was equal to replacement level once life expectancy is included",
        ],
        answerIndex: 2,
        explanation:
          "Replacement level is about 2.1, so the shortfall is 2.1 − 1.4 = **0.7 children per woman below** replacement level. Quoting '1.4 below' simply repeats the TFR instead of subtracting it from 2.1, while '0.7 above' gets the direction backwards.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Compare 1.4 with 2.1: is it above or below?", "Subtract the smaller figure from the larger figure."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q13",
        question: "Why is the **infant mortality rate** widely used as one of the best single measures of how developed a country is?",
        options: [
          "Because baby survival reflects clean water, sanitation, nutrition, healthcare and mothers' education all at once",
          "Because it rises automatically in wealthy countries with ageing populations",
          "Because it measures the total number of people living in a country",
          "Because it counts every death of people aged under 65",
        ],
        answerIndex: 0,
        explanation:
          "Newborn babies are the most vulnerable group to unsafe water, malnutrition, poor clinics and lack of maternal care — so a low infant mortality rate (like Singapore's ~2 per 1,000) shows that sanitation, healthcare and nutrition all work well. Unlike the crude death rate, infant mortality is **not** pushed up by an ageing population.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["What does a baby need in its first year of life to survive?", "Does having many elderly people raise the infant mortality rate?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q14",
        question:
          "Under which international agreement are **refugees** fleeing persecution, war or violence given legal protection?",
        options: [
          "The 1980 World Health Organization Eradication Agreement",
          "The SEEP Migration Classification Accord",
          "The 2001 Baby Bonus Charter",
          "The 1951 UN Refugee Convention",
        ],
        answerIndex: 3,
        explanation:
          "Refugees are legally defined and protected under the **1951 UN Refugee Convention**, unlike voluntary economic migrants who do not have refugee protection. The 1980 WHO milestone was the eradication of smallpox, and the Baby Bonus is Singapore's pro-natalist policy.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Which UN agreement specifically protects people forced to flee persecution across a border?", "Eliminate the health and birth-policy distractors."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q15",
        question:
          "Over one year, an ageing coastal province records **11 births per 1,000**, **13 deaths per 1,000** and a **net migration rate of +2 per 1,000**. What happens to its total population?",
        options: [
          "It shrinks by 2 per 1,000 because deaths exceed births",
          "It stays roughly unchanged (0 per 1,000), because net migration of +2 exactly cancels out a natural decrease of −2",
          "It grows by 4 per 1,000 because migration is added to the gap between 13 and 11",
          "It grows by 26 per 1,000 per year",
        ],
        answerIndex: 1,
        explanation:
          "Natural change = 11 − 13 = −2 per 1,000 (a natural decrease). Adding net migration (+2) gives −2 + 2 = **0 per 1,000**, so the total population stays constant. Thinking it shrinks by 2 forgets migration; calculating +4 treats 11 − 13 as +2 instead of −2.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Work out natural change first: 11 − 13 (watch the minus sign!).", "Add the net migration rate (+2) to your natural change."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q16",
        question:
          "Singapore has offered the **Baby Bonus** since 2001, yet its resident TFR was about **0.97 in 2023**. Which is the most accurate geographical judgement?",
        options: [
          "The Baby Bonus directly causes couples to have fewer children",
          "Cash gifts alone quickly raise any low fertility rate back to 2.1",
          "Cash incentives help, but high housing and childcare costs, long working hours and later marriage remain more powerful — though TFR might have fallen even lower without the scheme",
          "Pro-natalist policies have no connection to the cost of raising children",
        ],
        answerIndex: 2,
        explanation:
          "Cash incentives reduce some costs, but Singapore's experience shows they cannot easily overcome expensive housing, tuition, childcare, long hours and later marriage. At the same time, a careful geographer notes that fertility might have dropped even lower (closer to South Korea's ~0.72) without support. Claiming cash quickly fixes low birth rates is a known misconception.",
        difficulty: "challenge",
        guideRef: "birth-rate-factors",
        hints: ["Does a continuing fall prove the Baby Bonus made things worse, or that other forces are stronger?", "Weigh cash incentives against housing, childcare, careers and later marriage."],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q17",
        question:
          "In one year a city records **50,000 live births**, and **400** babies die before their first birthday. What is its **infant mortality rate**?",
        options: [
          "0.8 per 1,000 live births",
          "80 per 1,000 live births",
          "125 per 1,000 live births",
          "8 per 1,000 live births",
        ],
        answerIndex: 3,
        explanation:
          "Infant mortality rate = infant deaths ÷ live births × 1,000. 50,000 live births is 50 groups of 1,000, so 400 ÷ 50 = **8 per 1,000 live births**. '0.8' gives a percentage (per 100) rather than per 1,000, and '125' divides the wrong way round (50,000 ÷ 400).",
        difficulty: "challenge",
        guideRef: "death-rate-factors",
        hints: ["Infant mortality rate is measured per 1,000 live births.", "How many groups of 1,000 live births are in 50,000? Divide 400 by that number."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q18",
        question:
          "Country T recorded a **net migration of −4,500** in one year. If **11,000 immigrants** arrived during the year, how many people **emigrated**?",
        options: ["15,500", "6,500", "4,500", "11,000"],
        answerIndex: 0,
        explanation:
          "Net migration = immigrants − emigrants, so −4,500 = 11,000 − emigrants. Because net migration is negative, MORE people left than arrived: emigrants = 11,000 + 4,500 = **15,500** (check: 11,000 − 15,500 = −4,500). Giving '6,500' subtracts 4,500 from 11,000, which would produce positive net migration (+4,500) instead.",
        difficulty: "challenge",
        guideRef: "migration",
        hints: ["Net migration is negative, so did MORE or FEWER than 11,000 people leave?", "Check your answer with: immigrants − emigrants = −4,500."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q19",
        question:
          "Geographers judge the significance of a population factor using five criteria: size, speed, duration, root cause, and place and time. Which criterion asks whether a change is a **short shock** (like a pandemic) or a **long-term trend** (like falling fertility)?",
        options: ["Size", "Root cause", "Duration", "Place and time"],
        answerIndex: 2,
        explanation:
          "**Duration** considers how long a factor lasts — distinguishing temporary spikes (such as COVID-19 excess deaths or border closures) from multi-decade trends (such as declining fertility). **Size** measures how many people are added or removed, while **root cause** asks whether one factor drives others.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Match the clue 'short shock vs long-term trend' to the word about length of time.", "Size is about numbers; root cause is about driving other factors."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m4-q20",
        question:
          "In the **bathtub model** of population change, how do the four taps for **Niger** compare with those for **Singapore**?",
        options: [
          "Niger has a thick immigrants tap and thin births tap, while Singapore has a thick births tap and thin immigrants tap",
          "Niger has a very thick births tap and tiny migration taps, whereas Singapore has a thin births tap and a thick immigrants tap",
          "Both countries have equally thick births taps and equally thick immigrants taps",
          "Neither country has any deaths outflow because healthcare has improved everywhere",
        ],
        answerIndex: 1,
        explanation:
          "Niger's TFR is about 6, so its **births** inflow dominates while migration is tiny. Singapore's resident TFR was about 0.97 (2023) while non-residents made up roughly 30% of the population (2024), so its **immigrants** inflow is thick and its births tap is thin. Swapping the two countries reverses their core demographic contrast.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Which country has TFR ≈ 6, and which has TFR ≈ 0.97?", "Match the thick births tap and thick immigrants tap to the right country."],
        strategy: "Compare and contrast",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5
  // =========================================================================
  {
    id: "population-change-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "population-change-m5-q01",
        question:
          "In the mnemonic **'Girls, Pills, Bills, Cities'** for reasons why birth rates fall, what does **'Bills'** stand for?",
        options: [
          "Government laws banning families from having more than one child",
          "Farm wages earned by children working in the fields",
          "The high cost of raising children — such as housing, tuition and childcare",
          "Taxes paid only by single people without children",
        ],
        answerIndex: 2,
        explanation:
          "**Bills** refers to the steep financial costs of raising a child in wealthier urban societies — housing space, school tuition and childcare — which encourage couples to have smaller families. Calling 'Bills' parliamentary laws is a tempting wordplay trap, while farm wages keep birth rates *high* rather than lowering them.",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["Think of the household expenses parents pay to raise a child in a city like Singapore."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q02",
        question:
          "Which medical development lowers death rates by **treating and curing** bacterial infections that once killed people?",
        options: ["Antibiotics", "Sewers", "Handwashing", "Vaccinations"],
        answerIndex: 0,
        explanation:
          "**Antibiotics** treat bacterial infections once a person is already ill, saving lives that would once have been lost. Sewers, handwashing and vaccinations are vital too, but they work by **preventing** infection rather than curing an active illness — confusing vaccines with cures is a very common slip.",
        difficulty: "warmup",
        guideRef: "death-rate-factors",
        hints: ["Look carefully at the wording: which one CURES an infection rather than preventing it beforehand?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q03",
        question:
          "After **Syria's** civil war began in 2011, millions of Syrians were forced to flee abroad. Which neighbouring country has hosted the **largest** number of Syrian refugees?",
        options: ["Singapore", "The UK", "Niger", "Turkey"],
        answerIndex: 3,
        explanation:
          "Neighbouring **Turkey** has hosted the largest number of Syrian refugees, illustrating the pattern that most refugees move to the nearest safe country rather than distant wealthy nations. Picking the UK reflects the misconception that most refugees end up in Western Europe.",
        difficulty: "warmup",
        guideRef: "migration",
        hints: ["Most refugees flee to the nearest safe country — which of these shares a border with Syria?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q04",
        question: "In a **PEEL** paragraph written for a Geography evaluation question, what does the final **L** stand for?",
        options: [
          "List every factor you can remember",
          "Link back to the question",
          "Leave out counter-arguments",
          "Locate the country on a world map",
        ],
        answerIndex: 1,
        explanation:
          "PEEL stands for **P**oint, **E**vidence, **E**xplain, **L**ink back to the question (for example, 'so this factor is the most significant because…'). Simply listing factors without explaining or linking them back to significance caps an answer at low marks.",
        difficulty: "warmup",
        guideRef: "significance-of-factors",
        hints: ["After giving a Point, Evidence and Explanation, what connects your paragraph back to the exam question?"],
        strategy: "PEEL paragraph",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q05",
        question:
          "Using the **SEEP** framework, which pair correctly matches a **political push factor** with a **social pull factor**?",
        options: [
          "Political push: drought; social pull: higher wages",
          "Political push: low wages; social pull: peace and freedom",
          "Political push: war or persecution; social pull: good schools, hospitals or family already there",
          "Political push: good hospitals; social pull: unemployment",
        ],
        answerIndex: 2,
        explanation:
          "War and persecution are **political** problems that drive people away (push), whereas good schools, hospitals and relatives already living in the destination are **social** attractions (pull). Drought is environmental and wages are economic — mixing up the four SEEP boxes is a frequent exam error.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Political = government, war, persecution, freedom. Social = schools, hospitals, family.", "Make sure the push is a problem at home and the pull is an attraction at the destination."],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q06",
        question:
          "Why did the world's population grow dramatically from about **2.5 billion in 1950** to **8 billion in 2022**?",
        options: [
          "Global net migration became strongly positive after 1950",
          "Birth rates doubled across every continent after 1950",
          "Life expectancy fell steadily after 1950",
          "Death rates fell sharply after 1950 while birth rates remained high for decades, widening natural increase",
        ],
        answerIndex: 3,
        explanation:
          "From about 1950, vaccines, antibiotics, clean water and better food lowered death rates rapidly across lower-income countries while birth rates stayed high for a generation or more, creating massive natural increase. Global net migration is always zero, and global birth rates actually fell rather than doubled.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Did birth rates shoot up after 1950, or did death rates fall first?", "Remember that migration cannot change the world population total."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q07",
        question:
          "Which statement best corrects the misconception: *'Poor countries have high birth rates simply because people there don't know any better'*?",
        options: [
          "Where infant mortality is high, children work on farms and there are no state pensions, having several children is a rational response to family circumstances",
          "People in poorer countries are biologically able to have more children than people in rich cities",
          "Governments in all poor countries legally require families to have six children",
          "Poor countries actually have lower birth rates than rich countries",
        ],
        answerIndex: 0,
        explanation:
          "Human biology is the same everywhere; large families in poor rural areas make practical economic and social sense when children fetch water, help on farms, support elderly parents without pensions and face high infant mortality. When those circumstances change — as in Bangladesh — birth rates fall quickly.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Ask: on a farm with no pension and high infant mortality, is another child an economic asset or a cost?", "Remember that human biology is identical in Niger and Singapore."],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q08",
        question:
          "Approximately how many **excess deaths** worldwide did the World Health Organization estimate were linked to **COVID-19** in **2020–2021**?",
        options: [
          "About 150,000 excess deaths",
          "About 15 million excess deaths",
          "About 150 million excess deaths",
          "About 1.5 billion excess deaths",
        ],
        answerIndex: 1,
        explanation:
          "The World Health Organization estimated about **15 million** excess deaths worldwide from COVID-19 in 2020–2021, illustrating how a global pandemic acts as a sudden short-term shock that spikes death rates. Getting the scale wrong by a factor of 10 or 100 (150,000 or 150 million) is a common memory slip.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Recall the WHO figure from the guide's section on pandemics.", "It was measured in tens of millions, not hundreds of thousands or billions."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q09",
        question:
          "Nearly 1 million **Rohingya** people live in refugee camps in Bangladesh, most having fled violence and persecution in Myanmar in 2017. How is this movement best classified?",
        options: [
          "Forced international migration driven mainly by political push factors",
          "Voluntary international economic migration driven mainly by pull factors",
          "Forced internal displacement inside one country",
          "Voluntary rural-to-urban migration",
        ],
        answerIndex: 0,
        explanation:
          "The Rohingya had no safe choice (**forced**), crossed the border from Myanmar into Bangladesh (**international**) and fled violence and persecution (**political push**). Calling them internally displaced misses that they crossed from Myanmar into Bangladesh, while calling them economic migrants ignores that they fled for survival.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Check three clues: forced or voluntary? Same country or across a border? Push or pull?", "Myanmar and Bangladesh are two separate countries."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q10",
        question:
          "Besides the **Baby Bonus** cash gift, which other **pro-natalist** incentives does Singapore's government offer to encourage couples to have children?",
        options: [
          "Heavy fines for couples who have only one child",
          "Banning contraception and closing secondary schools for girls",
          "Paid parental leave and priority for HDB flats for families with children",
          "Stopping all foreign workers from entering the country",
        ],
        answerIndex: 2,
        explanation:
          "Alongside the Baby Bonus, Singapore supports families through **paid parental leave** and **priority for HDB flats** for families with children, targeting time and housing pressures. Fines were associated with China's *anti-natalist* One-Child Policy, not Singapore's pro-natalist incentives.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Think of supportive measures that help with time off work and family housing in Singapore.", "Pro-natalist schemes in Singapore use incentives, not bans or fines."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q11",
        question:
          "How do **less overcrowded housing** and **hygiene education** (such as handwashing) help lower a country's death rate?",
        options: [
          "They completely prevent old-age diseases such as heart disease",
          "They raise the total fertility rate above 2.1",
          "They directly increase net immigration",
          "They break the chain of infection and slow the spread of infectious diseases between people",
        ],
        answerIndex: 3,
        explanation:
          "Infectious germs spread rapidly in cramped rooms and on unwashed hands; better housing and handwashing interrupt person-to-person transmission so fewer people catch deadly infections. They cannot stop non-infectious old-age conditions like heart disease, nor do they target births or migration.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Think about how infectious germs jump from one person to another.", "What happens to disease spread when families have more space and wash their hands?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q12",
        question:
          "In Singapore's foreign workforce, which work pass is issued mainly to **mid-skilled** workers, sitting between Employment Pass professionals and Work Permit holders?",
        options: ["Refugee Pass", "S Pass", "Replacement Pass", "Citizen Permit"],
        answerIndex: 1,
        explanation:
          "Singapore's three main foreign work-pass tiers are **Employment Pass** (professionals), **S Pass** (mid-skilled workers) and **Work Permit** (for example in construction, shipyards and domestic work). Confusing the three passes or inventing non-existent pass names loses accuracy in case-study answers.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Recall the three work-pass tiers listed in the Singapore example in the guide.", "One is for professionals, one is Work Permit, and the middle one has a single letter."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q13",
        question:
          "In recent years, why has most of the **UK's** population growth come from **net migration** rather than natural increase?",
        options: [
          "The UK has banned emigration so nobody can leave the country",
          "The UK's TFR is about 6.0, similar to Niger's",
          "The UK's death rate has spiked because of unsafe drinking water",
          "The UK's fertility rate is low (about 1.4 in 2023), so natural increase is now small",
        ],
        answerIndex: 3,
        explanation:
          "With a TFR of about 1.4 (well below replacement level 2.1), natural increase in the UK is small, so positive net migration accounts for most recent total population growth — a similar pattern to Singapore, though less extreme. Confusing the UK's demographic profile with Niger's reverses high- and low-fertility patterns.",
        difficulty: "core",
        guideRef: "significance-of-factors",
        hints: ["Check the UK's 2023 TFR (about 1.4) against replacement level (2.1).", "When natural increase is small, what must provide most of a country's growth?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q14",
        question: "A country of **3,000,000** people has a birth rate of **14 per 1,000**. About how many live births occur there in one year?",
        options: ["42,000", "4,200", "420,000", "214,000"],
        answerIndex: 0,
        explanation:
          "3,000,000 ÷ 1,000 = 3,000 groups of 1,000 people; 3,000 × 14 = **42,000 live births**. '420,000' treats 14 per 1,000 as 14% (per 100), while '4,200' drops a zero — both are classic place-value mistakes.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Find how many groups of 1,000 people there are in 3,000,000.", "Multiply that number of groups by 14."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q15",
        question:
          "Women's education does not appear in the equation *Population change = (births − deaths) + (immigrants − emigrants)*. Why do many geographers still judge it to be one of the most significant **root causes** of world population change?",
        options: [
          "Because educated people are counted twice in a national census",
          "Because women's education directly causes countries to close their borders to migrants",
          "Because it drives down both birth rates and infant mortality, reshaping the 'births' and 'deaths' taps underneath",
          "Because education is the only factor that has any effect on death rates",
        ],
        answerIndex: 2,
        explanation:
          "Strong geographical evaluation works at two levels: measurable taps (births, deaths, migration) and **root causes** beneath them. Women's education delays marriage, expands contraception use and careers (cutting births) while improving child nutrition and hygiene (cutting infant deaths). Thinking only the four equation terms can be 'significant' misses root causes.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Which two taps in the population equation are reshaped when girls stay in school?", "Remember the 'root cause' criterion for judging significance."],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q16",
        question:
          "How did the **timing** of the long-term fall in death rates compare between **Europe** and most lower-income countries elsewhere in the world?",
        options: [
          "Death rates fell mostly after 1950 in Europe and in the 1700s elsewhere",
          "Death rates began falling from the late 1700s and 1800s in Europe, and mostly after 1950 elsewhere",
          "Death rates fell at the exact same time everywhere in 1900",
          "Death rates only began falling anywhere in the world after 2000",
        ],
        answerIndex: 1,
        explanation:
          "Europe experienced earlier sanitation, food and medical improvements from the late 1700s and 1800s, whereas death rates fell rapidly mostly after 1950 across much of Asia, Africa and Latin America — triggering the post-1950 world population boom. Reversing the two regions confuses when the global surge occurred.",
        difficulty: "challenge",
        guideRef: "death-rate-factors",
        hints: ["Remember why world population surged from 2.5 billion in 1950 to 8 billion in 2022.", "Which region built urban sewers and saw falling deaths earlier — during the 1800s?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q17",
        question:
          "After Russia's full-scale invasion in **2022**, millions of Ukrainians fled to other European countries, while millions more fled bombed cities to safer regions **inside** Ukraine. What are these two groups called, in order?",
        options: [
          "Refugees and internally displaced persons (IDPs)",
          "Internally displaced persons (IDPs) and refugees",
          "Economic migrants and asylum seekers",
          "Voluntary emigrants and rural–urban commuters",
        ],
        answerIndex: 0,
        explanation:
          "Those who crossed international borders into other European countries to escape war are **refugees** (forced international migrants), while those forced from home who stayed inside Ukraine are **internally displaced persons (IDPs)**. Putting IDPs first reverses the order asked for in the question.",
        difficulty: "challenge",
        guideRef: "migration",
        hints: ["Match the first group (crossed into other European countries) and the second group (stayed inside Ukraine) in exact order.", "Remember: crossing a border = refugee; staying inside the country = IDP."],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q18",
        question:
          "Rates per 1,000 people per year:\n\n| Country | Birth rate | Death rate | Net migration rate |\n|---|---|---|---|\n| W | 38 | 7 | −4 |\n| X | 8 | 13 | +2 |\n| Y | 11 | 9 | +9 |\n\nWhich country's total population is **shrinking**?",
        options: [
          "Country W only, because its net migration is negative",
          "Country Y only, because its birth rate is low",
          "Both Country W and Country X",
          "Country X only, with a total change of −3 per 1,000 per year",
        ],
        answerIndex: 3,
        explanation:
          "Work out total change = (birth rate − death rate) + net migration for each: W = (38 − 7) + (−4) = **+27**; X = (8 − 13) + 2 = **−3** (shrinking); Y = (11 − 9) + 9 = **+11**. Picking Country W is a classic trap caused by seeing a negative migration rate (−4) without checking the huge natural increase (+31).",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Calculate (birth rate − death rate) + net migration for all three countries.", "Only a negative TOTAL change means a country is shrinking."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q19",
        question:
          "Country S has a birth rate of **36 per 1,000** and a death rate of **11 per 1,000**. Over 20 years its birth rate halves while its death rate stays at **11 per 1,000** (ignore migration). By how many percentage points does its annual rate of natural increase fall?",
        options: [
          "1.25 percentage points",
          "1.8 percentage points",
          "0.7 percentage points",
          "18 percentage points",
        ],
        answerIndex: 1,
        explanation:
          "Start: (36 − 11) ÷ 10 = 2.5% per year. After birth rate halves to 18: (18 − 11) ÷ 10 = 0.7% per year. Fall = 2.5 − 0.7 = **1.8 percentage points**. Giving '1.25' wrongly halves the whole natural increase (2.5 ÷ 2) instead of halving only the birth rate; '0.7' is the final rate rather than the fall; '18' forgets to divide per 1,000 by 10.",
        difficulty: "challenge",
        guideRef: "birth-rate-factors",
        hints: ["Calculate the rate of natural increase (%) BEFORE the birth rate halves.", "Halve 36 to 18, subtract 11, convert to %, then find the difference between before and after."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m5-q20",
        question:
          "Why did **Singapore's** total population experience a temporary dip during the **COVID-19** pandemic despite its long-term growth trend?",
        options: [
          "Singapore's resident TFR dropped permanently to zero in 2020",
          "Singapore abolished the Baby Bonus and stopped hospital care",
          "Border restrictions sharply cut the non-resident workforce, showing that migration-driven growth can shift rapidly",
          "All Singapore citizens emigrated permanently during 2020",
        ],
        answerIndex: 2,
        explanation:
          "Because Singapore's population growth relies heavily on non-resident foreign workers (~30% in 2024), strict pandemic border controls reduced inflows and caused some non-residents to leave, temporarily shrinking the total population. This highlights an important evaluation point: migration can change much **faster** than natural change when policies or global shocks hit.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Which tap normally drives Singapore's total population growth?", "What happened to international borders and foreign worker travel during COVID-19?"],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6
  // =========================================================================
  {
    id: "population-change-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "population-change-m6-q01",
        question: "What is the term for a situation in which a country's **deaths outnumber its births**?",
        options: [
          "Negative net migration",
          "Replacement level fertility",
          "Infant mortality",
          "Natural decrease",
        ],
        answerIndex: 3,
        explanation:
          "When births − deaths gives a negative number, geographers call it a **natural decrease** (as currently seen in Japan). Negative net migration describes more people emigrating than immigrating — a common mix-up between natural change and migration.",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["Births minus deaths is 'natural increase' when positive — what is it called when negative?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q02",
        question: "Which 14th-century pandemic killed perhaps **a third or more** of Europe's population?",
        options: ["COVID-19", "The Black Death", "Smallpox eradication", "Victorian cholera"],
        answerIndex: 1,
        explanation:
          "In the 1300s, the **Black Death** killed perhaps a third or more of Europe's people — a dramatic historical example of how disease can send death rates soaring. COVID-19 occurred in 2020–2021, and Victorian cholera was in the 1800s.",
        difficulty: "warmup",
        guideRef: "death-rate-factors",
        hints: ["14th century = the 1300s. Which famous medieval pandemic devastated Europe?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q03",
        question: "In the **SEEP** push–pull table, which category does **'unemployment and low wages at home'** belong to?",
        options: [
          "Social push factor",
          "Economic pull factor",
          "Economic push factor",
          "Political push factor",
        ],
        answerIndex: 2,
        explanation:
          "Jobs and wages are about money and work (**Economic**), and a lack of them at home drives people away (**push**). Calling it an 'economic pull factor' mixes up the origin with the destination — higher wages *abroad* would be the matching economic pull factor.",
        difficulty: "warmup",
        guideRef: "migration",
        hints: ["Jobs and wages = Economic. At home driving people away = Push or Pull?"],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q04",
        question: "Roughly when did **Japan's** total population begin to **fall**?",
        options: ["Around 2010", "Around 1950", "Around 1980", "Around 2023"],
        answerIndex: 0,
        explanation:
          "Because of long-term low fertility (TFR about 1.2), an ageing population where deaths outnumber births, and limited immigration, **Japan's** population has been falling since **around 2010**. World population was booming in 1950 and 1980, so those dates are much too early.",
        difficulty: "warmup",
        guideRef: "significance-of-factors",
        hints: ["Recall the Japan case study in the 'Weighing up the factors' section."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q05",
        question:
          "A geographer wants to compare the **health** of Japan and Niger fairly without their very different age structures distorting the result. Which measure is better than the crude death rate?",
        options: [
          "Total number of deaths each year",
          "Total population size",
          "Net migration rate per 1,000",
          "Life expectancy (or infant mortality rate)",
        ],
        answerIndex: 3,
        explanation:
          "**Life expectancy** (about 84 years in Japan vs much lower in poorer countries) and **infant mortality rate** reflect health and survival without being inflated by an ageing population. Raw total deaths depend on country size, and crude death rate makes ageing Japan (~13 per 1,000) look less healthy than youthful Niger (under 10 per 1,000).",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Why was Japan's crude death rate higher than Niger's?", "Which indicator measures how long a newborn can expect to live, regardless of how many elderly people already live there?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q06",
        question:
          "Why is writing *'Singapore's resident TFR was about 0.97 in 2023'* better exam technique than writing *'Singapore's TFR is 0.97'*?",
        options: [
          "Fertility rates are estimates that change from year to year, so using 'about' and the year makes the evidence accurate",
          "Because TFR is a percentage that must always be rounded to a whole number",
          "Because 0.97 is the exact permanent value Singapore has had since 1950",
          "Because examiners deduct marks whenever a decimal is written without a minus sign",
        ],
        answerIndex: 0,
        explanation:
          "Population statistics shift every year and are often rounded estimates (and Singapore's 0.97 specifically refers to *residents* in 2023). Treating a demographic figure as a permanent fixed constant is a common exam mistake; adding 'about' and the year shows geographical precision.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Does a country's TFR stay identical every single year?", "Check the 'Exam Mistakes' advice about quoting figures."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q07",
        question:
          "Why is it inaccurate to claim: *'Pull factors are always good things for everyone, and push factors are always bad things for everyone'*?",
        options: [
          "Because push factors only happen in rich countries",
          "Because push and pull depend on an individual migrant's point of view, and most moves involve both a push from the origin and a pull to the destination",
          "Because forced migrants only respond to pull factors",
          "Because obstacles always prevent pull factors from working",
        ],
        answerIndex: 1,
        explanation:
          "What attracts one person (such as a fast-paced global city) might push another person away, so push and pull reflect the **migrant's own perspective** — and almost every voluntary move combines a push at home with a pull elsewhere. Forced migrants, by contrast, are driven overwhelmingly by push factors like war.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Would a busy, crowded megacity feel like a pull factor to everyone, or might some people want to leave it?", "Do most migrants move because of ONLY a push or ONLY a pull, or both together?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q08",
        question:
          "Using the 2023 fertility table below, how many of these six countries had a TFR **above** replacement level (2.1)?\n\n| Country | Niger | Bangladesh | UK | Japan | Singapore (residents) | South Korea |\n|---|---|---|---|---|---|---|\n| TFR (approx., 2023) | 6.0 | 2.0 | 1.4 | 1.2 | 0.97 | 0.72 |",
        options: ["None (0)", "Two (Niger and Bangladesh)", "Only one (Niger)", "Three (Niger, Bangladesh and UK)"],
        answerIndex: 2,
        explanation:
          "Only **Niger** (about 6.0) sits above the replacement level of **2.1**. Counting **Bangladesh** (about 2.0) as above replacement is the exact trap here — 2.0 is slightly *below* 2.1, even though it is close.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Check the replacement level threshold carefully: is it 2.0 or 2.1?", "Count every country whose TFR is strictly greater than 2.1."],
        strategy: "Read the key first",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q09",
        question:
          "In one year a region records **18,400 immigrants** and **24,900 emigrants**. What is its **net migration**, and what does it mean?",
        options: [
          "+6,500; more people arrived than left",
          "−6,500; more people left the region than arrived",
          "+43,300; total people who crossed the border",
          "−43,300; everyone who moved left permanently",
        ],
        answerIndex: 1,
        explanation:
          "Net migration = immigrants − emigrants = 18,400 − 24,900 = **−6,500**, meaning the region had a net loss of 6,500 people because outflows exceeded inflows. '+6,500' reverses the subtraction (emigrants − immigrants), and '+43,300' adds both flows together.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Net migration = immigrants − emigrants.", "More people left (24,900) than arrived (18,400), so check the sign carefully."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q10",
        question:
          "Country J has **120,000,000** people and records **1,560,000** deaths in a year. Country L has **4,000,000** people and records **48,000** deaths. Which country has the higher **death rate** per 1,000?",
        options: [
          "Country L, because 12 per 1,000 is higher than Country J's 1.3 per 1,000",
          "Country J, because its death rate is more than 30 times higher than Country L's",
          "Both countries have the exact same death rate of 12 per 1,000",
          "Country J (13 per 1,000) is slightly higher than Country L (12 per 1,000)",
        ],
        answerIndex: 3,
        explanation:
          "Country J: 1,560,000 ÷ 120,000 = **13 per 1,000**. Country L: 48,000 ÷ 4,000 = **12 per 1,000**. So Country J's rate is only slightly higher (by 1 per 1,000). Claiming it is 'more than 30 times higher' falls into the trap of comparing raw totals (1,560,000 vs 48,000) instead of rates per 1,000.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Divide each country's population by 1,000 first.", "Then divide deaths by the number of groups of 1,000 to compare both death rates fairly."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q11",
        question: "Which chain of reasoning correctly links **early marriage** to a **high total fertility rate**?",
        options: [
          "Girls marry young → they often leave school early and have more childbearing years ahead → they have more children on average",
          "Girls marry young → they gain high-paid urban careers → they have more children on average",
          "Girls marry young → infant mortality immediately falls to zero → more babies are born",
          "Girls marry young → more people immigrate → the TFR rises",
        ],
        answerIndex: 0,
        explanation:
          "Marrying in the mid-to-late teens usually cuts schooling short and starts childbearing earlier, leaving more years in which to have children and less access to family planning — pushing TFR up. High-paid urban careers actually delay marriage and *lower* fertility, while immigration does not directly raise TFR.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: ["Follow each arrow carefully — does every step make geographical sense?", "Compare starting a family at age 17 versus age 30."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q12",
        question:
          "Why do refugees fleeing sudden conflict usually travel to the **nearest safe place** rather than flying directly to distant high-income countries?",
        options: [
          "International law forbids refugees from travelling more than 100 km from home",
          "Neighbouring countries always pay higher wages than wealthy countries",
          "Immediate danger forces urgent flight, while travel cost, distance, borders and visas act as major obstacles to going further",
          "Wealthy countries are unaffected by international migration laws",
        ],
        answerIndex: 2,
        explanation:
          "When staying means mortal danger, push factors overwhelm everything and families flee urgently on foot or by road to the closest safe refuge across the border; high airfare, long distance and strict visa controls prevent most from travelling further. International law does not set a 100 km distance cap.",
        difficulty: "core",
        guideRef: "migration",
        hints: ["Think of the obstacles box in the push–pull diagram.", "When war breaks out suddenly, what is a family's immediate priority and what stops them buying flights to another continent?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q13",
        question:
          "When answering a 6-mark *'To what extent do you agree?'* question in Geography, what is the main purpose of including a **counter-paragraph**?",
        options: [
          "To prove that your first paragraph was completely wrong so you can say all factors are equal",
          "To weigh up another important factor or the limits of the main claim before reaching a reasoned judgement",
          "To copy the wording of the question stem in a second paragraph",
          "To replace the need for any figures or named case studies",
        ],
        answerIndex: 1,
        explanation:
          "A counter-paragraph shows balanced geographical thinking by evaluating rival factors or limits of the main argument, setting up a clear, supported final judgement. Writing a counter-paragraph does **not** mean concluding that 'all factors are equally important' — you still decide which side carries more weight.",
        difficulty: "core",
        guideRef: "significance-of-factors",
        hints: ["'To what extent' asks you to weigh BOTH sides before judging.", "Does weighing both sides mean refusing to make a decision at the end?"],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q14",
        question:
          "Which chain of cause and effect correctly connects **clean piped water** to **higher life expectancy**?",
        options: [
          "Clean water → higher birth rate → more young workers → higher life expectancy",
          "Clean water → fewer lifestyle cancers → lower infant mortality → higher life expectancy",
          "Clean water → fewer water-borne diseases (cholera, diarrhoea) → fewer infant and child deaths → higher life expectancy",
          "Clean water → lower emigration → more doctors → higher life expectancy",
        ],
        answerIndex: 2,
        explanation:
          "Clean piped water stops germs that cause cholera, typhoid and diarrhoeal disease from contaminating drinking supplies, sharply reducing deaths among babies and young children and therefore raising average life expectancy. Clean water does not directly prevent lifestyle cancers or increase birth rates.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: ["Trace the exact four-box chain from the guide's death-rate diagram.", "Which diseases spread through dirty water, and which age group dies most from them?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q15",
        question:
          "Country H starts the year with **2,000,000** people:\n\n| Births | Deaths | Immigrants | Emigrants |\n|---|---|---|---|\n| 22,000 | 26,000 | 18,000 | 6,000 |\n\nWhat is Country H's **total population change rate** per 1,000 people for the year?",
        options: ["+8 per 1,000", "−2 per 1,000", "+6 per 1,000", "+4 per 1,000"],
        answerIndex: 3,
        explanation:
          "Natural change = 22,000 − 26,000 = −4,000. Net migration = 18,000 − 6,000 = +12,000. Total change = −4,000 + 12,000 = +8,000 people. Since 2,000,000 is 2,000 groups of 1,000, the rate is 8,000 ÷ 2,000 = **+4 per 1,000**. '+8 per 1,000' forgets to divide by 2 (for 2 million people), '−2' uses only natural change, and '+6' uses only migration.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["First find natural change (births − deaths) and net migration (immigrants − emigrants), then add them.", "Divide the total change in people by how many thousands live in Country H (2,000)."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q16",
        question:
          "A country's total fertility rate falls from **6.0** to **2.0** over 50 years. What is the **percentage decrease** in its TFR, to the nearest whole number?",
        options: ["67%", "33%", "40%", "200%"],
        answerIndex: 0,
        explanation:
          "Decrease = 6.0 − 2.0 = 4.0. Percentage decrease = change ÷ **original** value × 100 = (4.0 ÷ 6.0) × 100 = 66.67…% ≈ **67%**. '200%' falls into the classic trap of dividing by the *final* value (4.0 ÷ 2.0) instead of the original 6.0, while '33%' is the remaining fraction (2.0 ÷ 6.0).",
        difficulty: "challenge",
        guideRef: "birth-rate-factors",
        hints: ["Percentage decrease = (decrease ÷ original value) × 100.", "Divide the drop of 4.0 by the STARTING value of 6.0, not the ending value of 2.0."],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q17",
        question:
          "In one year a country records **15,000 births** and **12,000 deaths**, yet its total population **fell by 5,000 people**. What was its **net migration** for the year?",
        options: ["−2,000", "−5,000", "−8,000", "+8,000"],
        answerIndex: 2,
        explanation:
          "Natural increase = 15,000 − 12,000 = +3,000. Using Total change = natural increase + net migration: −5,000 = +3,000 + net migration, so net migration = −5,000 − 3,000 = **−8,000** (check: +3,000 − 8,000 = −5,000). Getting '−2,000' wrongly adds +3,000 to −5,000, while '+8,000' has the wrong sign.",
        difficulty: "challenge",
        guideRef: "migration",
        hints: ["First calculate natural increase: 15,000 − 12,000 = +3,000.", "If natural increase ADDED 3,000 people, how many people did migration have to REMOVE to end up at −5,000?"],
        strategy: "Use figures from the source",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q18",
        question:
          "Which set of indicators **best** illustrates a high-income country with **excellent healthcare** AND a **rapidly ageing population**?",
        options: [
          "Life expectancy falls from 84 to 60 years while crude death rate rises from 9 to 13 per 1,000",
          "Infant mortality is about 2 per 1,000 and life expectancy is about 84 years, while the crude death rate creeps up from 9 to 13 per 1,000",
          "Infant mortality rises to 120 per 1,000 while hospitals expand across the country",
          "Life expectancy reaches 84 years and the crude death rate falls to 0 per 1,000",
        ],
        answerIndex: 1,
        explanation:
          "Low infant mortality (~2 per 1,000) and long life expectancy (~84 years) prove healthcare is outstanding, while a gradually rising crude death rate (9 → 13 per 1,000) reflects a growing elderly share dying of old-age diseases (just as in Japan). A death rate of 0 per 1,000 is impossible because everyone eventually dies.",
        difficulty: "challenge",
        guideRef: "death-rate-factors",
        hints: ["Which indicators stay strong when healthcare is excellent?", "Why can the crude death rate still creep upward at the exact same time?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q19",
        question:
          "A student concludes: *'In Niger, natural increase is the most significant component of growth because of early marriage and farm labour, whereas in Singapore net migration is most significant because low fertility (TFR about 0.97 in 2023) and a strong economy create high demand for foreign workers.'* Why does this judgement earn top marks?",
        options: [
          "It works at two levels — comparing the measurable components across places AND linking them to underlying social, economic and policy causes with dated evidence",
          "It proves that natural increase and migration are always equally important everywhere",
          "It ignores the population change equation and focuses only on climate",
          "It treats Singapore and Niger as having identical population trends",
        ],
        answerIndex: 0,
        explanation:
          "Top geographical judgements link the **measurable component** (natural increase vs net migration) to the **underlying cause** (education, farm labour, high costs, economic demand), back it with dated figures ('about 0.97 in 2023'), and recognise how significance changes by place. Saying both factors are equal everywhere would lose judgement marks.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Notice both levels in the student's sentence: WHICH tap is biggest AND WHY it is that size.", "Check whether it uses dated evidence and compares different places."],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "mcq",
        id: "population-change-m6-q20",
        question:
          "Country D (rates per 1,000 people per year):\n\n| Year | Birth rate | Death rate | Net migration rate |\n|---|---|---|---|\n| 2000 | 32 | 10 | −2 |\n| 2020 | 18 | 6 | −14 |\n\nWhich statement **best** compares 2000 and 2020?",
        options: [
          "Country D is still growing in 2020 because its birth rate (18) is three times its death rate (6)",
          "Country D's population fell in 2020 mainly because its death rate dropped from 10 to 6",
          "Country D's total population change in 2020 was +26 per 1,000",
          "Country D switched from rapid growth (+20 per 1,000) to slight decline (−2 per 1,000), because surging net emigration (−14) outweighed natural increase (+12)",
        ],
        answerIndex: 3,
        explanation:
          "In 2000: natural increase = 32 − 10 = +22, total change = 22 − 2 = **+20 per 1,000**. In 2020: natural increase = 18 − 6 = +12, total change = 12 − 14 = **−2 per 1,000**. Even though births still beat deaths by 12 per 1,000, heavy emigration (−14) tipped the country into decline. Assuming births > deaths guarantees growth is the classic trap here, and '+26' ignores the minus sign on −14.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: ["Calculate natural change and total change for 2000 first, then for 2020.", "In 2020, compare natural increase (+12) with net migration (−14)."],
        strategy: "TEA (Trend, Evidence, Anomaly)",
      },
    ],
  },
];
