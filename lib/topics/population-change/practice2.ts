// How and Why Do Populations Change? — Written Papers 3 and 4.
// Paper 3: written explanations, case studies, data interpretation and pro-natalist policy evaluation.
// Paper 4: process chains, SEEP migration analysis, multi-step calculations and significance evaluation.
import type { Paper } from "../../types.ts";

const componentsBarChart = `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart of natural change and net migration per 1,000 people per year for three countries. Country G (TFR about 6.0): natural change +36, net migration -1. Country H (TFR about 1.4): natural change +1, net migration +7. Country J (TFR about 1.2): natural change -6, net migration +1."><rect x="0" y="0" width="460" height="300" fill="#ffffff"/><rect x="85" y="14" width="14" height="12" fill="#93c5fd" stroke="#334155"/><text x="105" y="24" font-size="11" font-family="sans-serif" fill="#1f2937">Natural change (per 1,000)</text><rect x="265" y="14" width="14" height="12" fill="#fde68a" stroke="#334155"/><text x="285" y="24" font-size="11" font-family="sans-serif" fill="#1f2937">Net migration (per 1,000)</text><g stroke="#e2e8f0" stroke-width="1"><line x1="65" y1="40" x2="440" y2="40"/><line x1="65" y1="80" x2="440" y2="80"/><line x1="65" y1="120" x2="440" y2="120"/><line x1="65" y1="160" x2="440" y2="160"/><line x1="65" y1="240" x2="440" y2="240"/></g><line x1="65" y1="40" x2="65" y2="245" stroke="#1f2937" stroke-width="1.5"/><line x1="65" y1="200" x2="440" y2="200" stroke="#1f2937" stroke-width="1.5"/><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end"><text x="58" y="44">+40</text><text x="58" y="84">+30</text><text x="58" y="124">+20</text><text x="58" y="164">+10</text><text x="58" y="204">0</text><text x="58" y="244">−10</text></g><text x="18" y="145" font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle" transform="rotate(-90 18 145)">Rate per 1,000 per year</text><rect x="96" y="56" width="32" height="144" fill="#93c5fd" stroke="#334155"/><rect x="132" y="200" width="32" height="4" fill="#fde68a" stroke="#334155"/><rect x="216" y="196" width="32" height="4" fill="#93c5fd" stroke="#334155"/><rect x="252" y="172" width="32" height="28" fill="#fde68a" stroke="#334155"/><rect x="336" y="200" width="32" height="24" fill="#93c5fd" stroke="#334155"/><rect x="372" y="196" width="32" height="4" fill="#fde68a" stroke="#334155"/><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="112" y="50" font-weight="bold">+36</text><text x="148" y="218" font-weight="bold">−1</text><text x="232" y="190" font-weight="bold">+1</text><text x="268" y="166" font-weight="bold">+7</text><text x="352" y="237" font-weight="bold">−6</text><text x="388" y="190" font-weight="bold">+1</text><text x="130" y="266" font-weight="bold">Country G</text><text x="130" y="280" fill="#334155">(TFR ≈ 6.0)</text><text x="250" y="266" font-weight="bold">Country H</text><text x="250" y="280" fill="#334155">(TFR ≈ 1.4)</text><text x="370" y="266" font-weight="bold">Country J</text><text x="370" y="280" fill="#334155">(TFR ≈ 1.2)</text></g></svg>`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3
  // =========================================================================
  {
    id: "population-change-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "population-change-p3-q01",
        question:
          "Explain the difference between a country's **birth rate** and its **total fertility rate (TFR)**. [2 marks]",
        marks: 2,
        modelAnswer:
          "The birth rate measures the number of live births per 1,000 people in the whole population per year. By contrast, the total fertility rate (TFR) measures the average number of children a woman is expected to have across her lifetime.",
        markScheme: [
          {
            point: "Birth rate = number of live births per 1,000 people per year",
            keywords: ["per 1,000", "per 1000", "live births", "per year"],
          },
          {
            point: "TFR = average number of children a woman is expected to have in her lifetime",
            keywords: ["average", "woman", "lifetime", "children"],
          },
        ],
        commonError: "Using 'birth rate' and 'TFR' as if they mean the same thing, or forgetting 'per 1,000 people per year' for birth rate.",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["One measure is per 1,000 of the whole population in a single year; the other is an average per woman over her whole lifetime."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-change-p3-q02",
        question:
          "Distinguish between an **asylum seeker** and an **internally displaced person (IDP)**. [2 marks]",
        marks: 2,
        modelAnswer:
          "An asylum seeker has crossed an international border to escape danger and has applied for protection as a refugee, waiting for a legal decision. By contrast, an IDP has been forced to flee home but remains inside their own country without crossing a border.",
        markScheme: [
          {
            point: "Asylum seeker has crossed a border and applied for refugee protection while awaiting a decision",
            keywords: ["applied", "waiting", "awaiting", "decision", "refugee", "border"],
          },
          {
            point: "IDP is forced from home but stays inside their own country",
            keywords: ["inside their own country", "within their own country", "same country", "own country", "forced"],
          },
        ],
        commonError: "Calling an asylum seeker an economic migrant, or forgetting that an IDP has not crossed an international border.",
        difficulty: "warmup",
        guideRef: "migration",
        hints: ["Compare two things: whether they crossed a border, and whether they are waiting for a refugee decision."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-change-p3-q03",
        question:
          "**Bangladesh's** total fertility rate dropped from about 6–7 in the early 1970s to about 2.0 in 2023. Explain **three** reasons why fertility fell so quickly there even though Bangladesh is a lower-income country. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, more girls stayed in school, which delayed marriage and gave women more say in family decisions. Second, trained health workers brought contraception and family-planning advice directly into rural villages so couples could choose smaller families. Third, child deaths fell thanks to better healthcare and vaccinations, so parents trusted their children would survive and stopped having extra children 'just in case'.",
        markScheme: [
          {
            point: "Expanded girls' schooling (later marriage / greater empowerment)",
            keywords: ["girls", "school", "education", "marry later", "delayed marriage"],
          },
          {
            point: "Health workers bringing contraception and family planning to villages",
            keywords: ["contraception", "family planning", "health workers", "villages"],
          },
          {
            point: "Falling child / infant mortality so parents feel confident children will survive",
            keywords: ["child deaths", "infant mortality", "survive", "just in case", "vaccin"],
          },
        ],
        commonError: "Claiming Bangladesh copied China's One-Child Policy or only lowered fertility after becoming as rich as Singapore.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: [
          "Recall the three causes highlighted in the Bangladesh case study: schooling, village services and child survival.",
          "Briefly show how each cause leads parents to choose fewer children.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-change-p3-q04",
        question:
          "In the 1950s many people in **Singapore** lived in crowded kampongs and shophouses without proper sanitation; by 2023 life expectancy had reached about 83 years and infant mortality had fallen to about 2 per 1,000. Explain **two** improvements in Singapore that drove this fall in death rates. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, the government built mass HDB housing fitted with clean piped water and modern sewers. Replacing crowded, unsanitary kampongs reduced overcrowding and stopped water-borne diseases such as cholera, typhoid and diarrhoea from spreading, sharply cutting child deaths.\n\nSecond, Singapore expanded hospitals, clinics and free childhood vaccination programmes. Vaccines gave babies immunity against deadly infectious diseases such as measles and polio, while doctors and antibiotics treated infections early, allowing far more residents to survive into old age.",
        markScheme: [
          {
            point: "Identifies HDB housing, piped water and sewers replacing crowded kampongs",
            keywords: ["hdb", "piped water", "sewers", "clean water", "overcrowding"],
          },
          {
            point: "Explains how sanitation/housing cuts water-borne and crowding diseases (cholera, diarrhoea)",
            keywords: ["cholera", "typhoid", "diarrhoea", "water-borne", "waterborne", "child deaths"],
          },
          {
            point: "Identifies free childhood vaccinations, hospitals and clinics",
            keywords: ["vaccin", "hospital", "clinic", "antibiotic", "healthcare"],
          },
          {
            point: "Explains how vaccines/treatment stop fatal childhood infections so people live into old age",
            keywords: ["immunity", "measles", "polio", "infections", "survive", "old age"],
          },
        ],
        commonError: "Listing 'better hospitals and clean water' without linking them to Singapore's HDB flats, free childhood vaccinations and specific diseases prevented.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: [
          "Pick one improvement from housing/sanitation and one from healthcare/vaccination.",
          "For each, name the specific Singapore upgrade and trace cause → process → effect to lower deaths.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-change-p3-q05",
        question:
          "Using the **SEEP** framework, explain **three** distinct reasons why migrants move from rural areas to major cities, clearly stating the SEEP category and whether each is a **push** or a **pull** factor. [3 marks]",
        marks: 3,
        modelAnswer:
          "Economic pull: cities offer factory, construction and office jobs with much higher wages than rural farming, attracting workers seeking better incomes. Environmental push: repeated droughts or floods ruin rural harvests and force farming families to leave the countryside. Social pull: major cities provide better secondary schools, universities and hospitals, encouraging families to relocate for stronger services.",
        markScheme: [
          {
            point: "One valid Economic push/pull example (e.g. unemployment/low wages push OR jobs/higher wages pull)",
            keywords: ["economic", "wages", "jobs", "unemployment", "income", "factory"],
          },
          {
            point: "One valid Environmental or Political push/pull example (e.g. drought/floods/pollution OR war/persecution/safety)",
            keywords: ["environmental", "political", "drought", "flood", "war", "persecution", "safety", "pollution"],
          },
          {
            point: "One valid Social push/pull example (e.g. poor rural clinics/schools push OR good schools/hospitals/family pull)",
            keywords: ["social", "schools", "hospitals", "healthcare", "universities", "family"],
          },
        ],
        commonError: "Giving three examples from the same SEEP category (such as three economic reasons), or failing to label each as push or pull.",
        difficulty: "core",
        guideRef: "migration",
        hints: [
          "SEEP stands for Social, Economic, Environmental and Political — pick three DIFFERENT letters.",
          "Remember: push = problem driving people away from the rural origin; pull = attraction drawing them to the city.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "population-change-p3-q06",
        question:
          "Study the comparison table (approximate figures, early 2020s).\n\n| Measure | Japan | Niger |\n|---|---|---|\n| Total fertility rate (children per woman) | 1.2 | 6 |\n| Crude death rate (per 1,000 per year) | 13 | under 10 |\n\nExplain why **Japan** has a higher crude death rate than **Niger** even though Japan has excellent hospitals and a life expectancy of about 84 years. [4 marks]",
        marks: 4,
        modelAnswer:
          "The crude death rate counts deaths per 1,000 of the whole population, so it depends heavily on age structure as well as healthcare. Because Japan has had a low TFR (about 1.2) and long life expectancy (about 84 years) for decades, a very large share of its population is elderly, and elderly people are far more likely to die each year from old-age conditions like heart disease and cancer.\n\nNiger, by contrast, has a TFR of about 6 and a very young population (median age about 15). Because most people in Niger are children and young adults, a smaller fraction of the total population dies each year despite high infant mortality. This shows why life expectancy or infant mortality is a fairer measure of healthcare quality than the crude death rate alone.",
        markScheme: [
          {
            point: "Explains crude death rate is per 1,000 of the whole population and depends on age structure",
            keywords: ["age structure", "whole population", "proportion", "share"],
          },
          {
            point: "Japan has an ageing/elderly population (low fertility ~1.2, long lifespan) where older people die of old-age diseases",
            keywords: ["elderly", "ageing", "aging", "old-age", "heart disease", "cancer"],
          },
          {
            point: "Niger has a very youthful population (median age ~15, high TFR ~6) so fewer per 1,000 die overall",
            keywords: ["young", "youthful", "median age", "15", "children"],
          },
          {
            point: "Concludes crude death rate alone does not measure healthcare fairly (life expectancy / infant mortality is better)",
            keywords: ["fairer", "better measure", "not poor", "infant mortality", "healthcare quality"],
          },
        ],
        commonError: "Assuming Japan's higher crude death rate means Japanese healthcare has worsened or Niger has healthier living conditions.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: [
          "Ask: WHO makes up most of Japan's population compared with Niger's?",
          "Connect low TFR (1.2) and long life expectancy to an ageing population, and TFR 6 to a young population (median age ~15).",
          "Finish by noting what this tells us about using crude death rate to judge healthcare.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "population-change-p3-q07",
        question:
          "A classmate claims: *'Most refugees and forcibly displaced people end up living in wealthy countries in Europe and North America.'* Using geographical reasoning and **one** named example, explain why this claim is inaccurate. [3 marks]",
        marks: 3,
        modelAnswer:
          "In reality, most of the more than 100 million forcibly displaced people worldwide (UNHCR, 2023) remain inside their own country as internally displaced persons (IDPs) or flee to the nearest safe neighbouring country — often a lower- or middle-income one. Immediate danger forces urgent flight, while steep obstacles such as travel cost, distance, visas, border controls and language stop most people reaching distant rich nations. For example, Turkey has hosted the largest number of Syrian refugees since Syria's civil war began in 2011, and Bangladesh hosts nearly 1 million Rohingya who fled Myanmar.",
        markScheme: [
          {
            point: "States the true pattern: most stay inside their own country (IDPs) or move to the nearest safe neighbouring country",
            keywords: ["nearest safe", "neighbouring", "neighboring", "idp", "own country"],
          },
          {
            point: "Explains via urgent flight and intervening obstacles (cost, distance, visas, border controls, language)",
            keywords: ["obstacles", "cost", "distance", "visa", "border", "urgent"],
          },
          {
            point: "Supports with a named example from the guide (Turkey hosting Syrians, Bangladesh hosting Rohingya, or European neighbours hosting Ukrainians)",
            keywords: ["turkey", "syria", "bangladesh", "rohingya", "ukraine"],
          },
        ],
        commonError: "Agreeing with the classmate's statement, or naming a conflict without explaining WHY obstacles keep most displaced people nearby.",
        difficulty: "core",
        guideRef: "migration",
        hints: [
          "Check the misconception about where most of the world's forcibly displaced people actually live.",
          "Explain using urgent danger plus obstacles (cost, distance, borders/visas, language).",
          "Back up your answer with Syria–Turkey, Myanmar–Bangladesh, or Ukraine–European neighbours.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "population-change-p3-q08",
        question:
          "Explain why there is usually a **time lag** between falling infant mortality and falling birth rates, and describe the effect this lag has on a country's population growth. [4 marks]",
        marks: 4,
        modelAnswer:
          "Where infant mortality is high, parents have extra children to be sure some survive to help on the farm and care for them in old age. When clean water, vaccines and clinics arrive, infant deaths drop rapidly, but parents keep having large families for roughly a generation until they see for themselves and trust that most children will reach adulthood.\n\nBecause the death rate drops quickly while the birth rate stays high during this lag, the gap between births and deaths widens sharply. Natural increase therefore speeds up, producing a rapid population boom — which is a key reason world population jumped from about 2.5 billion in 1950 to 8 billion in 2022.",
        markScheme: [
          {
            point: "Initially, high infant mortality causes parents to have extra children so some survive",
            keywords: ["extra children", "survive", "insurance", "just in case"],
          },
          {
            point: "After infant deaths fall, parents take a generation to trust children will survive before choosing smaller families",
            keywords: ["generation", "trust", "confident", "adulthood", "slowly"],
          },
          {
            point: "Gap between high births and low deaths widens (natural increase rises)",
            keywords: ["gap", "widens", "natural increase", "high birth"],
          },
          {
            point: "Result: rapid population boom / surge (e.g. world population 2.5 billion in 1950 to 8 billion in 2022)",
            keywords: ["boom", "rapid", "explode", "2.5 billion", "8 billion"],
          },
        ],
        commonError: "Writing that birth rates drop immediately the moment hospitals open, or forgetting to explain what happens to total population growth during the gap.",
        difficulty: "challenge",
        guideRef: "birth-rate-factors",
        hints: [
          "Start with why parents have many children when many babies die.",
          "Explain how long it takes for family habits and trust to catch up after healthcare improves.",
          "Use Births − Deaths to describe what happens while deaths are low and births are still high.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-change-p3-q09",
        question:
          "Study the data for Country E and Country F (rates per 1,000 people per year).\n\n| Country | Birth rate | Death rate | Net migration rate |\n|---|---|---|---|\n| E | 42 | 9 | −3 |\n| F | 10 | 12 | +8 |\n\nCompare the causes of population change in Country E and Country F, and judge which component is **most significant** in each country. Show your calculations. [5 marks]",
        marks: 5,
        modelAnswer:
          "In Country E, natural increase is 42 − 9 = +33 per 1,000, and adding net migration (−3) gives a rapid total growth of +30 per 1,000 (3.0% a year). In Country F, natural change is 10 − 12 = −2 per 1,000 (a natural decrease), whereas net migration is +8 per 1,000, giving a slower total growth of +6 per 1,000 (0.6% a year).\n\nIn Country E, natural increase (+33) is overwhelmingly the most significant component — eleven times larger than the small negative migration (−3) — typical of a young, high-fertility country like Niger. By contrast, in Country F net migration (+8) is the most significant component because it is four times larger than natural decrease (−2) and is the only reason the population grows at all, similar to Singapore or the UK. Overall, this comparison shows that the most significant driver of population change depends directly on the place and its stage of development.",
        markScheme: [
          {
            point: "Country E calculations: natural increase +33 per 1,000 and total change +30 per 1,000 (3.0%)",
            keywords: ["33", "30", "3.0%", "3%"],
          },
          {
            point: "Country F calculations: natural change −2 per 1,000 and total change +6 per 1,000 (0.6%)",
            keywords: ["-2", "−2", "+6", "0.6%", "natural decrease"],
          },
          {
            point: "Judges natural increase is most significant in Country E (vastly outweighs −3 migration, like Niger)",
            keywords: ["natural increase", "niger", "overwhelm", "eleven times"],
          },
          {
            point: "Judges net migration is most significant in Country F (reverses natural decrease into growth, like Singapore/UK)",
            keywords: ["only reason", "singapore", "uk", "reverses", "outweighs"],
          },
          {
            point: "Clear comparative conclusion: both grow, E much faster than F, and the dominant factor depends on place/context",
            keywords: ["whereas", "by contrast", "depends", "place", "faster"],
          },
        ],
        commonError: "Calculating natural change correctly but forgetting to judge which component dominates in each country, or saying Country F is shrinking because deaths exceed births.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: [
          "Work out natural change (birth rate − death rate) and total change (+ net migration) for BOTH countries.",
          "Compare the size of natural change with net migration in Country E, then in Country F.",
          "Link each country to a real-world example you have studied (like Niger and Singapore/UK) and reach a clear judgement.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-change-p3-q10",
        question:
          "*'Cash incentives like the Baby Bonus are the most effective way for countries with very low fertility, such as Singapore, to raise their birth rate.'* To what extent do you agree? [6 marks]",
        marks: 6,
        modelAnswer:
          "I largely disagree, although cash incentives still play a helpful supporting role. Pro-natalist support such as Singapore's Baby Bonus cash gifts and savings support — alongside paid parental leave and priority for HDB flats for families — reduces upfront expenses and signals government backing for parents.\n\nHowever, evidence shows financial incentives alone are not powerful enough to reverse very low fertility. Singapore has offered the Baby Bonus since 2001, yet its resident TFR fell to about 0.97 in 2023 — less than half the replacement level of 2.1. The deeper causes pulling fertility down are far stronger: the high ongoing cost of housing, childcare and tuition in a wealthy city, long working hours, career demands for educated women and couples marrying later.\n\nEven so, geographers recognise a nuance: without the Baby Bonus and HDB priority, Singapore's TFR might have fallen even lower, closer to South Korea's about 0.72 in 2023. Overall, cash gifts are not the most effective solution on their own; raising fertility meaningfully depends much more on lowering long-term housing and childcare costs and improving work–life balance.",
        markScheme: [
          {
            point: "Case for pro-natalist policies: Baby Bonus, paid parental leave and HDB priority help ease upfront family costs",
            keywords: ["pro-natalist", "parental leave", "hdb", "upfront", "savings"],
          },
          {
            point: "Evidence of limits: Baby Bonus since 2001, yet resident TFR fell to about 0.97 in 2023 (far below 2.1)",
            keywords: ["2001", "0.97", "2023", "2.1", "replacement"],
          },
          {
            point: "Deeper economic barriers: high ongoing costs of housing, tuition and childcare",
            keywords: ["housing", "tuition", "childcare", "cost", "expensive"],
          },
          {
            point: "Social/career barriers: long working hours, women's careers and later marriage",
            keywords: ["working hours", "careers", "later marriage", "marrying later"],
          },
          {
            point: "Balanced nuance / counterfactual: TFR might have dropped even further without support (e.g. toward South Korea's ~0.72)",
            keywords: ["even lower", "even further", "south korea", "0.72", "without"],
          },
          {
            point: "Clear supported judgement (disagree / only partly agree) stating what raising fertility depends on",
            keywords: ["largely disagree", "disagree", "partly agree", "overall", "depends", "work–life", "work-life"],
          },
        ],
        commonError: "Assuming cash gifts quickly fix a low birth rate, or writing a one-sided rant that ignores why the scheme exists or what might have happened without it.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: [
          "Paragraph 1 (agree partly): how do the Baby Bonus, paid leave and HDB priority help parents?",
          "Paragraph 2 (disagree): use dated evidence (2001; resident TFR about 0.97 in 2023) and explain the stronger economic and social forces.",
          "Add nuance: might fertility have fallen even further without the scheme (compare with South Korea ~0.72)?",
          "End with a clear judgement saying to what extent you agree and what raising fertility depends on.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4
  // =========================================================================
  {
    id: "population-change-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "population-change-p4-q01",
        question:
          "Distinguish between an **anti-natalist** policy and a **pro-natalist** policy, giving **one** real-world example of each. [2 marks]",
        marks: 2,
        modelAnswer:
          "An anti-natalist policy aims to reduce the birth rate — for example, China's One-Child Policy (1980–2015). A pro-natalist policy aims to encourage couples to have more babies — for example, Singapore's Baby Bonus scheme.",
        markScheme: [
          {
            point: "Anti-natalist aims for fewer babies, with valid example (China's One-Child Policy, 1980–2015)",
            keywords: ["reduce", "fewer", "china", "one-child", "1980"],
          },
          {
            point: "Pro-natalist aims for more babies, with valid example (Singapore's Baby Bonus / parental leave / HDB priority)",
            keywords: ["encourage", "more babies", "more children", "singapore", "baby bonus"],
          },
        ],
        commonError: "Swapping the two prefixes — remember 'anti-' means against (fewer births) and 'pro-' means in favour of (more births).",
        difficulty: "warmup",
        guideRef: "birth-rate-factors",
        hints: ["Link 'anti-' (fewer babies) to China and 'pro-' (more babies) to Singapore."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-change-p4-q02",
        question:
          "Give **two** ways in which a **reliable food supply** helps lower a country's death rate. [2 marks]",
        marks: 2,
        modelAnswer:
          "Better farming, storage and transport reduce famine and starvation during poor harvests. In addition, well-nourished bodies have stronger immune systems and can fight off infectious diseases far more effectively.",
        markScheme: [
          {
            point: "Better farming, storage and transport prevent famine / starvation",
            keywords: ["famine", "starvation", "farming", "storage", "transport"],
          },
          {
            point: "Well-fed bodies have stronger immunity and recover better from infectious disease",
            keywords: ["immune", "fight", "recover", "well-fed", "well-nourished", "disease"],
          },
        ],
        commonError: "Writing only 'people do not starve' twice in different words instead of adding the immune-system link to infectious disease.",
        difficulty: "warmup",
        guideRef: "death-rate-factors",
        hints: ["Think of both avoiding famine AND helping the body recover when someone catches an infection."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-change-p4-q03",
        question:
          "Describe **Singapore's foreign workforce** using its three main work-pass groups, and explain why this movement is classified as voluntary economic migration. [3 marks]",
        marks: 3,
        modelAnswer:
          "Singapore's foreign workforce is organised into Employment Pass holders (professionals), S Pass holders (mid-skilled workers) and Work Permit holders (working in sectors such as construction, shipyards and domestic work). Together with students and dependants, non-residents made up roughly 30% of Singapore's population in 2024. This movement is voluntary economic migration because workers choose to cross international borders attracted mainly by pull factors such as available jobs and higher wages, rather than fleeing war or persecution.",
        markScheme: [
          {
            point: "Names Employment Pass (professionals), S Pass (mid-skilled) and Work Permit (construction/shipyards/domestic work)",
            keywords: ["employment pass", "s pass", "work permit", "construction", "domestic"],
          },
          {
            point: "Quotes accurate scale figure (non-residents roughly 30% of Singapore's population in 2024)",
            keywords: ["30%", "non-residents", "2024", "third"],
          },
          {
            point: "Explains voluntary economic classification: workers choose to move for jobs and higher wages (pull factors)",
            keywords: ["choose", "jobs", "wages", "pull", "not fleeing"],
          },
        ],
        commonError: "Mentioning only construction workers and forgetting Employment Pass professionals and S Pass mid-skilled workers.",
        difficulty: "core",
        guideRef: "migration",
        hints: [
          "Recall all three pass tiers: Employment Pass, S Pass and Work Permit.",
          "Include the 2024 non-resident proportion (~30%) and link 'voluntary economic' to choice and pull factors.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-change-p4-q04",
        question:
          "Explain how the main causes of death shift from **infectious diseases** to **old-age and lifestyle diseases** as a country develops. [3 marks]",
        marks: 3,
        modelAnswer:
          "In poorer countries, many deaths come from infectious diseases such as cholera, typhoid, diarrhoea and measles that spread through dirty water, crowded housing and contact between unvaccinated people. As a country develops, clean piped water, sewers, vaccines, antibiotics and reliable food break the chain of infection so far fewer children die young. Because people now live much longer into old age, a larger share of deaths comes from old-age and lifestyle conditions such as heart disease, cancers, diabetes and dementia linked to ageing, diet, smoking and inactivity.",
        markScheme: [
          {
            point: "In poorer countries, infectious diseases (cholera, diarrhoea, measles) spread via dirty water, crowding or lack of vaccines",
            keywords: ["cholera", "typhoid", "diarrhoea", "measles", "dirty water", "crowded", "unvaccinated"],
          },
          {
            point: "Development (sewers, clean water, vaccines, antibiotics, food) breaks the chain of infection so children survive",
            keywords: ["sewers", "vaccin", "antibiotic", "chain of infection", "clean water", "survive"],
          },
          {
            point: "People live longer, so old-age / lifestyle diseases (heart disease, cancer, diabetes, dementia) cause most deaths",
            keywords: ["heart disease", "cancer", "diabetes", "dementia", "live longer", "diet", "smoking"],
          },
        ],
        commonError: "Saying rich countries have more heart disease because hospitals are worse, rather than because infectious diseases were conquered and people live longer.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: [
          "Start with the infectious diseases that kill young people before sanitation and vaccines arrive.",
          "Explain which improvements break the chain of infection, then name the conditions that take over in old age.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "population-change-p4-q05",
        question:
          "China has experienced one of the largest internal movements of people in history, as hundreds of millions of rural workers have left farming for east-coast cities. Explain **two** rural push factors and **two** urban pull factors behind this migration. [4 marks]",
        marks: 4,
        modelAnswer:
          "One rural push factor is low farm incomes and unemployment outside agriculture, which make it hard for village households to earn enough to live well. A second rural push factor is poorer access to quality schools and healthcare (or environmental hazards like droughts and floods that ruin crops), encouraging young adults to leave.\n\nIn east-coast cities, a major pull factor is the large number of factory and construction jobs paying much higher wages that workers can send back to their families. A second urban pull factor is better services — stronger schools, modern hospitals and wider career opportunities — attracting migrants who want a higher standard of living.",
        markScheme: [
          {
            point: "Rural economic push: low farm incomes / unemployment / few jobs outside agriculture",
            keywords: ["low", "unemployment", "few jobs", "income", "agriculture"],
          },
          {
            point: "Second distinct rural push: poorer schools/healthcare OR environmental hazards (drought/floods)",
            keywords: ["poorer", "drought", "flood", "crops", "village"],
          },
          {
            point: "Urban economic pull: factory and construction jobs with higher wages",
            keywords: ["factory", "construction", "higher wages", "send back", "jobs"],
          },
          {
            point: "Second distinct urban pull: better schools, hospitals, services or opportunities",
            keywords: ["better", "schools", "hospitals", "services", "opportunities"],
          },
        ],
        commonError: "Writing opposites of the exact same point four times (e.g. 'no jobs' / 'low pay' / 'jobs' / 'high pay') instead of including distinct economic and social/environmental factors.",
        difficulty: "core",
        guideRef: "migration",
        hints: [
          "Split your answer cleanly into two rural push factors and two urban pull factors.",
          "Use SEEP to make sure your two push factors are distinct (e.g. economic + social/environmental) and your two pull factors are distinct.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "population-change-p4-q06",
        question:
          "Using the idea of **costs and benefits**, explain why parents on a rural farm often choose large families whereas parents in a wealthy city usually choose only one or two children. [4 marks]",
        marks: 4,
        modelAnswer:
          "On a rural farm, children are an economic asset: they fetch water, herd animals and help with harvests, bringing food and income to the household. Where there is no state pension, children also act as old-age security who look after their parents when they can no longer work, so the benefits of extra children outweigh the costs.\n\nIn a wealthy city such as Singapore, that balance flips completely. Children attend school for many years instead of earning farm wages, and parents face steep financial costs for flat space, school fees, tuition and childcare. In addition, educated parents with careers lose wages if they take time off work, so each extra child is a major cost and families choose to have only one or two.",
        markScheme: [
          {
            point: "Rural benefit 1: children are farm workers / economic asset (fetching water, herding, harvests)",
            keywords: ["asset", "fetch water", "herd", "harvest", "labour", "work"],
          },
          {
            point: "Rural benefit 2: without state pensions, children care for parents in old age",
            keywords: ["pension", "old age", "security", "look after", "care"],
          },
          {
            point: "Urban direct cost: housing/flats, school fees, tuition and childcare make children expensive",
            keywords: ["flat", "housing", "school fees", "tuition", "childcare", "expensive"],
          },
          {
            point: "Urban opportunity cost: parents/women in careers lose wages staying home, tipping balance to small families",
            keywords: ["career", "lose wages", "income", "balance", "time off", "singapore"],
          },
        ],
        commonError: "Explaining rural families as 'uneducated' instead of showing the rational cost–benefit balance of farm labour and pensions versus urban expenses.",
        difficulty: "core",
        guideRef: "birth-rate-factors",
        hints: [
          "Ask the guide's key question: are children an economic asset or an economic cost in each setting?",
          "Include two benefits on a farm (labour + old-age pension) and two costs in a rich city (direct bills + career wages lost).",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-change-p4-q07",
        question:
          "Study the table of two major mortality events.\n\n| Event | Period | Impact |\n|---|---|---|\n| Black Death (Europe) | 1300s | Killed perhaps a third or more of Europe's people |\n| COVID-19 pandemic (World) | 2020–2021 | WHO estimated about 15 million excess deaths |\n\nExplain how **pandemics** and **armed conflicts** both raise death rates, and distinguish between a **short-term shock** and a **long-term trend** in death rates. [4 marks]",
        marks: 4,
        modelAnswer:
          "Pandemics raise death rates suddenly when a contagious disease spreads widely before immunity or treatments control it — as seen in the Black Death of the 1300s and the roughly 15 million global excess deaths linked to COVID-19 in 2020–2021. Armed conflicts raise death rates both directly through fighting and violence and indirectly by destroying hospitals, water pipes and food deliveries so hunger and diseases such as cholera spread.\n\nA short-term shock is a sharp, temporary spike in deaths over months or a few years caused by an event like a pandemic, war or natural disaster. A long-term trend is a gradual shift over decades — such as the post-1950 worldwide fall in death rates from sanitation and vaccines, or the slow rise in crude death rates in ageing countries like Japan.",
        markScheme: [
          {
            point: "Explains how pandemics spike deaths rapidly, citing data from table (Black Death or ~15 million COVID-19 excess deaths)",
            keywords: ["contagious", "spreads", "15 million", "third", "spike"],
          },
          {
            point: "Explains conflict raises deaths directly (violence) AND indirectly (destroyed hospitals, water, food supplies)",
            keywords: ["violence", "hospitals", "water", "food", "indirectly", "cholera"],
          },
          {
            point: "Defines short-term shock: sharp temporary jump over months/few years (e.g. pandemic, war, disaster)",
            keywords: ["temporary", "months", "few years", "disaster", "sudden"],
          },
          {
            point: "Defines long-term trend: gradual multi-decade shift (e.g. post-1950 healthcare fall or ageing rise in Japan)",
            keywords: ["decades", "gradual", "1950", "sanitation", "ageing", "japan"],
          },
        ],
        commonError: "Mentioning only soldiers killed in battle for conflict, or failing to contrast a brief shock with a multi-decade trend.",
        difficulty: "core",
        guideRef: "death-rate-factors",
        hints: [
          "Cover BOTH direct and indirect ways war kills people.",
          "Use the duration criterion: how does a sudden spike over 1–2 years differ from a 50-year demographic shift?",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "population-change-p4-q08",
        question:
          "In one year, a city of **800,000** people records **9,600 births**, **7,200 deaths**, **4,000 immigrants** and **10,400 emigrants**. Calculate its **natural increase**, **net migration**, and **total population change** (both in people and per 1,000), and explain why having more births than deaths did **not** make the city grow. [4 marks]",
        marks: 4,
        modelAnswer:
          "Natural increase = 9,600 − 7,200 = +2,400 people (+3 per 1,000). Net migration = 4,000 − 10,400 = −6,400 people (−8 per 1,000). Total population change = +2,400 + (−6,400) = −4,000 people; dividing by 800 groups of 1,000 gives a rate of −5 per 1,000 (−0.5% per year).\n\nAlthough births outnumbered deaths by 2,400, heavy net emigration removed 6,400 people — more than two and a half times the natural increase. Because population change depends on both natural change and migration together, the negative net migration cancelled out natural increase and made the city shrink overall.",
        markScheme: [
          {
            point: "Correct natural increase: +2,400 people (or +3 per 1,000)",
            keywords: ["2,400", "2400", "+3"],
          },
          {
            point: "Correct net migration: −6,400 people (or −8 per 1,000)",
            keywords: ["-6,400", "−6,400", "-6400", "−6400", "-8", "−8"],
          },
          {
            point: "Correct total change: −4,000 people AND rate −5 per 1,000 (or −0.5%)",
            keywords: ["-4,000", "−4,000", "-4000", "−4000", "-5", "−5", "-0.5", "−0.5"],
          },
          {
            point: "Explains that heavy net emigration is larger than natural increase, cancelling it out so the city shrinks",
            keywords: ["emigration", "cancel", "outweigh", "larger", "shrink"],
          },
        ],
        commonError: "Forgetting the minus sign on net migration (getting +8,800 instead of −4,000), or stopping after finding people and forgetting the rate per 1,000.",
        difficulty: "challenge",
        guideRef: "migration",
        hints: [
          "Use Natural increase = births − deaths and Net migration = immigrants − emigrants (watch the negative sign!).",
          "Add the two parts for total change, then divide by 800 (the number of 1,000s in 800,000) for the rate per 1,000.",
          "Explain how migration can outweigh natural increase in the population change equation.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "population-change-p4-q09",
        question:
          "Study the bar chart showing natural change and net migration (per 1,000 people per year) for three countries.\n\nUsing the chart and named countries you have studied, explain how geographers use the criteria of **size**, **root cause**, and **place and time** to judge which factor is most significant in population change. [5 marks]",
        diagram: componentsBarChart,
        marks: 5,
        modelAnswer:
          "Using the criterion of size, geographers compare the numbers in the equation: Country G grows by +35 per 1,000 (+36 natural increase minus 1 migration), so natural increase dominates; Country H grows by +8 per 1,000 (+1 natural change plus +7 migration), so net migration dominates; and Country J shrinks by −5 per 1,000 (−6 natural decrease plus +1 migration), so natural decrease dominates.\n\nSecond, geographers examine root causes beneath those taps — such as early marriage, farm labour and limited girls' schooling driving high births in Niger (like Country G), low fertility and economic pull factors in the UK or Singapore (like Country H), and long-term low TFR (about 1.2) plus ageing causing decline since around 2010 in Japan (like Country J).\n\nThird, place and time matter: the biggest driver differs sharply between Niger, the UK/Singapore and Japan, and even changes within one country over decades — for example, Bangladesh's TFR fell from about 6–7 in the early 1970s to about 2.0 in 2023. Overall, no single factor is always most significant everywhere; geographers must weigh evidence for the specific place and decade.",
        markScheme: [
          {
            point: "Uses size criterion with calculations from chart (G: +35 via +36 NC; H: +8 via +7 NM; J: −5 via −6 NC)",
            keywords: ["+35", "35", "+8", "-5", "−5", "+36", "+7", "-6", "−6"],
          },
          {
            point: "Explains root cause: underlying drivers (schooling, farm labour, economy, ageing) shape the measurable taps",
            keywords: ["underlying", "early marriage", "schooling", "ageing", "economy", "taps"],
          },
          {
            point: "Explains place and time: dominant driver differs by country AND shifts over decades (e.g. Bangladesh 6–7 to ~2)",
            keywords: ["decades", "bangladesh", "1970s", "differs", "changes over"],
          },
          {
            point: "Links accurately to at least two named real-world case studies (Niger, UK, Singapore, Japan)",
            keywords: ["niger", "uk", "singapore", "japan", "2010"],
          },
          {
            point: "Clear judgement showing why no single factor is always most significant everywhere",
            keywords: ["overall", "no single factor", "depends", "weigh", "specific"],
          },
        ],
        commonError: "Describing the bars without combining natural change + net migration, or forgetting to connect the three abstract countries to real-world root causes and case studies.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: [
          "Calculate total change for Countries G, H and J first to apply the 'size' criterion.",
          "Match G, H and J to real countries from your guide (Niger, UK/Singapore, Japan) and name their underlying root causes.",
          "Show how 'place and time' changes the answer — including how one country like Bangladesh changed between the 1970s and 2023.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "population-change-p4-q10",
        question:
          "*'Natural change is always more significant than migration in explaining why a country's population changes.'* To what extent do you agree? [6 marks]",
        marks: 6,
        modelAnswer:
          "I only partly agree — natural change is dominant in many countries and at the global scale, but the word 'always' makes the statement false.\n\nIn high-fertility developing countries such as Niger (TFR about 6), high births and falling deaths create huge natural increase that drives almost all growth while migration is tiny. Natural change also dominates in shrinking, ageing countries such as Japan (TFR about 1.2), where deaths have outnumbered births and caused population decline since around 2010 despite limited immigration. Furthermore, at the world scale natural change is the only factor that changed global population from about 2.5 billion in 1950 to 8 billion in 2022, because every emigrant is an immigrant elsewhere.\n\nHowever, migration is far more significant in several low-fertility wealthy countries. In Singapore, resident TFR was about 0.97 in 2023 (far below 2.1), so natural increase adds few people, yet total population reached about 6.0 million in 2024 with roughly 30% non-residents — net migration drives growth. Most recent UK growth has also come from net migration as TFR sits around 1.4. Sudden forced emigration can also dominate rapidly, as when millions fled war in Syria after 2011 or Ukraine after 2022.\n\nEven where migration is the biggest measurable flow, low natural increase is often the underlying reason countries need foreign workers — so the two components are linked. Overall, I disagree with 'always': natural change dominates globally and in countries like Niger and Japan, whereas migration is more significant in places like Singapore and the UK, depending on place, time and scale.",
        markScheme: [
          {
            point: "Case agreeing: natural change dominates in high-fertility Niger (TFR ~6) and/or shrinking ageing Japan (TFR ~1.2, falling since ~2010)",
            keywords: ["niger", "japan", "1.2", "2010", "ageing"],
          },
          {
            point: "Global scale point: natural change is the ONLY driver of world population (2.5 bn 1950 → 8 bn 2022) because migration cancels out",
            keywords: ["world scale", "global", "2.5 billion", "8 billion", "cancel"],
          },
          {
            point: "Counter-argument (immigration): migration drives growth in low-fertility wealthy countries like Singapore (TFR ~0.97, ~30% non-residents) or UK (TFR ~1.4)",
            keywords: ["singapore", "0.97", "30%", "uk", "1.4", "non-residents"],
          },
          {
            point: "Counter-argument (emigration / forced shocks): heavy emigration or conflict outflows (Syria 2011, Ukraine 2022) can shrink populations rapidly",
            keywords: ["syria", "2011", "ukraine", "2022", "emigration", "fled"],
          },
          {
            point: "Links the two components: very low natural increase is often the underlying reason countries rely on migrants",
            keywords: ["linked", "underlying", "rely on", "need foreign", "connected"],
          },
          {
            point: "Clear supported judgement rejecting 'always' and explaining significance depends on place, time and scale",
            keywords: ["partly agree", "disagree", "overall", "depends", "scale", "place"],
          },
        ],
        commonError: "Agreeing completely without testing counter-examples like Singapore and the UK, or concluding 'both are always equally important'.",
        difficulty: "challenge",
        guideRef: "significance-of-factors",
        hints: [
          "Test the word 'ALWAYS': find countries where natural change dominates (Niger, Japan) AND countries where migration dominates (Singapore, UK).",
          "Bring in scale: does migration matter at the WORLD scale?",
          "Show how natural change and migration can be linked (why does Singapore need foreign workers?), then finish with a clear judgement.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
