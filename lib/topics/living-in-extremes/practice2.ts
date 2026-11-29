// Living & Travelling in Extreme Environments — Written Papers 3 and 4.
// Paper 3: definitions, indigenous & technological adaptations, physics of layering, data skills and Antarctic evaluation.
// Paper 4: polar contrasts, altitude calculations, Leave No Trace, climate warming, waste rules and Everest evaluation.
import type { Paper } from "../../types.ts";

const DL = "difficulties-of-living";
const ET = "extreme-tourism";
const AT = "antarctica-tourism";
const PE = "planning-an-expedition";

const IAATO_TABLE = `**Resource: approximate Antarctic visitor totals per season (IAATO, rounded).**

| Season | 2007–08 | 2019–20 | 2022–23 | 2023–24 |
|---|---|---|---|---|
| Visitors (approx.) | 46,000 | 74,000 | 105,000 | 122,000 |`;

const EVEREST_PROFILE = `**Resource: simplified Everest route profile (approximate altitudes except summit).**

| Stop | Kathmandu | Lukla (fly in) | Namche Bazaar | Everest Base Camp | Summit |
|---|---|---|---|---|---|
| Altitude (m) | 1,400 | 2,850 | 3,440 | 5,360 | 8,849 |
| Visitors | Starting hub | Tens of thousands of trekkers a year | Main Khumbu valley town | End point for trekkers | A few hundred climbers a year (≈480 permits, spring 2023) |`;

const ASCENT_TABLE = `**Resource: proposed 4-day high-altitude trekking schedule.**

| Day | Sleeping altitude (m) | Height gained from previous night (m) |
|---|---|---|
| Day 1 | 2,800 | — |
| Day 2 | 3,800 | +1,000 |
| Day 3 | 4,800 | +1,000 |
| Day 4 | 5,200 | +400 |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "living-in-extremes-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "living-in-extremes-p3-q01",
        question:
          "Define **permafrost** and the **active layer**, making the difference between them clear. [2 marks]",
        marks: 2,
        modelAnswer:
          "Permafrost is ground that remains frozen continuously for at least two years in a row. By contrast, the active layer is the upper zone of soil sitting on top of it, which thaws during the brief summer and freezes solid again every winter.",
        markScheme: [
          { point: "Permafrost: ground staying frozen for at least two consecutive years", keywords: ["two years", "2 years", "permanently frozen", "frozen all year", "remains frozen"] },
          { point: "Active layer: top soil above permafrost that thaws in summer and refreezes in winter", keywords: ["thaws", "summer", "refreezes", "freezes", "winter", "top", "upper"] },
        ],
        commonError: "Saying both layers stay frozen all year round, or confusing the active layer with snow lying on the ground surface.",
        difficulty: "warmup",
        guideRef: DL,
        hints: ["One stays frozen for years at a time; the other changes state with the seasons."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q02",
        question:
          "State **two** main rules established by the **Antarctic Treaty** (signed 1959, in force 1961). [2 marks]",
        marks: 2,
        modelAnswer:
          "First, Antarctica is reserved strictly for peaceful purposes and scientific research, so military bases, weapons tests, nuclear explosions and nuclear waste disposal are prohibited. Second, existing territorial claims by countries are frozen, meaning no new claims to land can be made while the agreement operates.",
        markScheme: [
          { point: "Peace and science only (no military bases, nuclear tests or nuclear waste)", keywords: ["peace", "science", "scientific", "military", "nuclear"] },
          { point: "Territorial claims are frozen / no new claims allowed", keywords: ["territorial", "claims", "frozen", "no new claims", "ownership"] },
        ],
        commonError: "Confusing the 1959 Antarctic Treaty with the 1991 Madrid Protocol (which banned mining) or with IAATO's 100-visitor shore limit.",
        difficulty: "warmup",
        guideRef: AT,
        hints: ["Think of the two pillars of 1959: what Antarctica IS for (peace and science) and what happened to countries' land claims."],
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q03",
        question:
          "Explain how the **traditional way of life of the Inuit** was adapted to the Arctic environment, and describe **one** way life has changed for most Inuit today. [3 marks]",
        marks: 3,
        modelAnswer:
          "Because the Arctic growing season is too short and frozen for crops, Inuit families traditionally hunted seals, caribou and fish for protein and fat. They stayed warm by sewing layered clothing from caribou skin and sealskin, and used snow-block igloos as temporary winter shelters on hunting journeys. Today, most Inuit live in modern permanent settlements and travel by snowmobile, although traditional hunting skills remain highly valued.",
        markScheme: [
          { point: "Diet/food adaptation: hunted seals, caribou and fish because few plants or crops grow", keywords: ["seals", "caribou", "fish", "hunted", "hunting", "plants", "crops"] },
          { point: "Clothing or shelter adaptation: layered caribou-skin/sealskin clothing or snow-block igloos as temporary hunting shelters", keywords: ["caribou-skin", "caribou skin", "sealskin", "layered", "igloos", "temporary", "shelters"] },
          { point: "Modern change: most live in permanent settlements/houses and use snowmobiles (while valuing hunting skills)", keywords: ["permanent", "settlements", "modern", "snowmobile", "snowmobiles", "houses"] },
        ],
        commonError: "Repeating the stereotype that Inuit still live in igloos all year round instead of explaining that igloos were temporary hunting shelters and most Inuit live in permanent settlements today.",
        difficulty: "core",
        guideRef: DL,
        hints: [
          "Cover food, clothing/shelter, and modern life.",
          "Be careful not to describe igloos as permanent year-round homes.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q04",
        question:
          "Explain why wearing **three adjustable clothing layers** keeps an expedition member warmer and safer than wearing **one single thick coat**. [4 marks]",
        marks: 4,
        modelAnswer:
          "Warmth comes from pockets of still air trapped inside clothing, because air conducts heat very poorly — the fluffy fleece or down mid layer holds that trapped air. Meanwhile, a wool or synthetic base layer wicks sweat off the skin and a windproof, waterproof outer shell keeps rain and freezing gusts out. Keeping dry is vital because water conducts heat roughly 25 times faster than air, so damp fabric chills the body rapidly towards hypothermia. Wearing separate layers lets you remove one when climbing hard and add one when resting, staying warm without overheating and sweating.",
        markScheme: [
          { point: "Warmth comes from still air trapped in the mid layer (fleece/down), as air is a poor conductor", keywords: ["still air", "trapped", "air pockets", "fleece", "down", "insulat"] },
          { point: "Base layer wicks sweat away and outer shell blocks wind and rain", keywords: ["base layer", "wicks", "sweat", "shell", "windproof", "waterproof"] },
          { point: "Explains wet-clothing danger: water conducts heat far faster (~25×) than air, risking hypothermia", keywords: ["25 times", "conducts heat", "hypothermia", "faster than air", "chills", "wet"] },
          { point: "Adjustability: take a layer off during effort and add one when stopping to avoid overheating/sweating", keywords: ["remove", "adjust", "overheat", "stop", "add", "sweating"] },
        ],
        commonError: "Claiming that thick fabric 'generates warmth' itself rather than explaining trapped still air and why preventing sweat is essential.",
        difficulty: "core",
        guideRef: PE,
        hints: [
          "Explain what each of the three layers does (Wick, Warm, Weather).",
          "Compare how quickly air and water conduct heat away from your body.",
          "Why does being able to take a layer off while walking uphill keep you warmer later?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q05",
        question:
          "Using **Mount Everest and the Khumbu valley**, explain **two negative economic impacts** of extreme tourism on local communities. [3 marks]",
        marks: 3,
        modelAnswer:
          "One major negative economic impact is leakage: a large share of what tourists pay for climbing expeditions and guided treks flows out of the Khumbu valley to overseas tour companies or agencies based in Kathmandu rather than staying in local villages. A second drawback is that tourism creates unreliable, vulnerable livelihoods — when visitor numbers collapse suddenly, local guides, porters and lodge owners lose their income. This happened severely after Nepal's 2015 earthquake and again during the COVID-19 pandemic.",
        markScheme: [
          { point: "Explains economic leakage (money flowing out to foreign or Kathmandu-based tour firms)", keywords: ["leakage", "outside", "foreign", "kathmandu", "tour companies", "agencies", "flows out"] },
          { point: "Explains unreliable/vulnerable income when visitor arrivals drop suddenly", keywords: ["unreliable", "vulnerable", "collapse", "stop coming", "lose", "vanish", "depend"] },
          { point: "Supports with a specific shock from the case study (2015 earthquake or COVID-19)", keywords: ["2015", "earthquake", "covid", "pandemic"] },
        ],
        commonError: "Writing about environmental problems (litter) or social problems (avalanche deaths) when the question specifically asks for negative economic impacts.",
        difficulty: "core",
        guideRef: ET,
        hints: [
          "Economic impacts are about money, jobs and income reliability — not litter or culture.",
          "Use the key term 'leakage' and name an event that suddenly stopped tourists visiting Nepal.",
        ],
        strategy: "Social / economic / environmental (SEE)",
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q06",
        question:
          `${IAATO_TABLE}\n\nCalculate the **percentage increase** in Antarctic visitors from **2007–08 to 2019–20** (to the nearest whole number), and explain **two** environmental concerns linked to rising tourist numbers. [4 marks]`,
        marks: 4,
        modelAnswer:
          "From 2007–08 to 2019–20, visitors rose by 74,000 − 46,000 = 28,000. Dividing the increase by the original total gives 28,000 ÷ 46,000 × 100 = 60.87%, which rounds to 61%. One environmental concern is rising carbon emissions from cruise ships and long-haul flights to South America, which worsen global warming and ice melt. A second concern is biosecurity: more boots and landings raise the chance of introducing invasive plant seeds or diseases such as bird flu into isolated wildlife colonies (alongside fuel-spill risks and trampling at busy ice-free sites).",
        markScheme: [
          { point: "Correct calculation method: change 28,000 divided by original value 46,000", keywords: ["28,000", "28000", "46,000", "46000"] },
          { point: "Correct rounded percentage answer with % sign: 61%", keywords: ["61%", "61 %", "60.9%", "60.87%"] },
          { point: "First environmental concern explained (carbon emissions from ships/flights OR fuel-spill risk)", keywords: ["carbon", "emissions", "flights", "fuel", "spill", "warming", "ships"] },
          { point: "Second environmental concern explained (invasive species/seeds, bird flu/disease, OR trampling/disturbance)", keywords: ["invasive", "non-native", "seeds", "bird flu", "disease", "trampl", "disturb", "biosecurity"] },
        ],
        commonError: "Dividing 28,000 by the newer value 74,000 (giving 38%) instead of the original 46,000, or omitting the % unit.",
        difficulty: "core",
        guideRef: AT,
        hints: [
          "Percentage change = (new − old) ÷ old × 100 — divide by the 2007–08 value.",
          "Think of two different environmental threats: atmosphere/sea pollution AND wildlife/biosecurity.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q07",
        question:
          "Explain how **desalination** helps supply water in desert nations such as the UAE and Saudi Arabia — as well as in **Singapore** — and explain **one** major drawback of relying on it. [3 marks]",
        marks: 3,
        modelAnswer:
          "Desalination removes salt from seawater (usually by pushing it through fine membranes in reverse osmosis) to create safe fresh drinking water. This is vital in Saudi Arabia and the UAE, where hot desert rainfall is under 250 mm a year, and it is also one of Singapore's Four National Taps because the densely populated island has limited land space for reservoirs. However, a major drawback is that the process is expensive and consumes huge amounts of energy (often from fossil fuels), while leaving behind concentrated salty brine waste that must be disposed of carefully.",
        markScheme: [
          { point: "Explains desalination turns seawater into fresh drinking water by removing salt (e.g. reverse osmosis)", keywords: ["seawater", "sea water", "salt", "drinking water", "reverse osmosis", "fresh"] },
          { point: "Explains why both Gulf desert states (<250 mm rain) and Singapore (Four National Taps / limited reservoir space) use it", keywords: ["four national taps", "reservoir", "limited land", "250", "arid", "dry", "rain"] },
          { point: "Explains one major drawback (very high energy use / expensive / fossil fuels OR salty brine waste)", keywords: ["energy", "expensive", "fossil", "brine", "salty waste", "cost"] },
        ],
        commonError: "Claiming desalinated water is unsafe to drink, or failing to explain why a wet tropical island like Singapore uses the same technology as Gulf deserts.",
        difficulty: "core",
        guideRef: DL,
        hints: [
          "State what desalination actually does to seawater.",
          "Why does Singapore need it despite getting heavy rainfall?",
          "Think about electricity bills, fossil fuels and leftover salt.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q08",
        question:
          "A team of **4 polar explorers** plans a **10-day** sledging expedition where each person needs **5,500 kcal** per day and must melt snow for all drinking water. Calculate the team's **total calorie requirement** for the whole trip, and explain **two** ways polar conditions shape their food and fuel planning. [4 marks]",
        marks: 4,
        modelAnswer:
          "The group requires 4 × 10 × 5,500 = 220,000 kcal in total. Calorie demand is this high because the human body burns huge amounts of energy simply staying warm and hauling sledges in freezing air. To avoid impossible sledge loads, explorers pack dry, calorie-dense rations such as porridge, nuts, cheese, dried fruit, chocolate and dehydrated pasta instead of watery fresh foods that freeze solid. In addition, because all local water is locked up as ice and liquid water weighs 1 kg per litre, the team must carry extra stove fuel to melt snow for drinking and rehydrating meals.",
        markScheme: [
          { point: "Correct total calorie calculation: 220,000 kcal", keywords: ["220,000", "220000"] },
          { point: "Explains why energy need is so high: body burns huge energy keeping warm / hauling in cold", keywords: ["keeping warm", "keep warm", "burns", "energy", "cold", "sledg", "freezing"] },
          { point: "Food choice link: lightweight, calorie-dense dry foods (nuts, cheese, chocolate, porridge, dried fruit, dehydrated pasta)", keywords: ["nuts", "cheese", "chocolate", "porridge", "dried fruit", "dehydrated", "lightweight", "calorie-dense"] },
          { point: "Fuel/water link: carry stove fuel to melt ice/snow (water locked as ice, 1 kg per litre)", keywords: ["stove", "fuel", "melt", "locked", "1 kg", "heavy", "rehydrat"] },
        ],
        commonError: "Giving only one person's total (55,000 kcal) or one day's team total (22,000 kcal), or forgetting to mention carrying extra stove fuel to melt snow.",
        difficulty: "challenge",
        guideRef: PE,
        hints: [
          "Multiply all three numbers: explorers × days × kcal per person per day.",
          "Think about weight on sledges: why pack nuts and dehydrated pasta instead of tinned soup?",
          "How do you turn frozen snow into safe drinking water and hot meals?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q09",
        question:
          `${EVEREST_PROFILE}\n\nCompare the impacts of **trekkers** and **summit climbers** on the Everest (Khumbu) region. Which group do you think has the bigger **overall** impact? Justify your view. [5 marks]`,
        marks: 5,
        modelAnswer:
          "Trekkers and summit climbers affect the Khumbu valley in very different ways. Tens of thousands of trekkers walk between Lukla, Namche Bazaar and Base Camp every year; their combined spending sustains most local lodges, teahouses and porters, while their huge footfall causes widespread trail erosion, firewood/fuel demand and valley waste. By contrast, only a few hundred climbers go above Base Camp (about 480 foreign permits in spring 2023), yet each pays high permit fees (US$11,000 rising to US$15,000) and hires specialist Sherpa guides, while leaving concentrated litter (oxygen bottles, tents) and human waste high on the mountain where freezing air stops decay and removal is costly. Judging total impact requires looking at numbers multiplied by behaviour. Overall, I think trekkers have the bigger total impact on the Khumbu region because their far larger numbers support most everyday livelihoods and create continuous wear and tear across the whole valley, even though climbers grab headlines for high-camp waste and summit queues.",
        markScheme: [
          { point: "Explains trekkers' impacts (tens of thousands support lodges/teahouses/porters AND cause trail erosion, fuel demand, valley waste)", keywords: ["lodges", "teahouses", "porters", "erosion", "trails", "fuel", "valley"] },
          { point: "Explains climbers' impacts (permit fees $11,000/$15,000, specialist guides AND high-camp litter/oxygen bottles/human waste/queues)", keywords: ["permit", "11,000", "15,000", "oxygen", "tents", "human waste", "queues", "avalanche"] },
          { point: "Compares scale using numbers × behaviour (tens of thousands vs a few hundred / ≈480)", keywords: ["numbers", "behaviour", "behavior", "480", "hundred", "thousands", "scale"] },
          { point: "Notes why high-altitude climber waste is unusually persistent or hard to remove (cold stops decay / expensive haul-out)", keywords: ["decay", "rot", "freezing", "cold", "remove", "costly", "persistent"] },
          { point: "Reaches a clear, justified overall judgement", keywords: ["overall", "i think", "therefore", "on balance", "conclusion", "bigger"] },
        ],
        commonError: "Writing only about Everest summit climbers because they appear in the media, while ignoring the much larger number of trekkers in the Khumbu valley.",
        difficulty: "challenge",
        guideRef: ET,
        hints: [
          "Remember the formula from the guide: total impact = numbers × behaviour.",
          "Compare BOTH economic benefits and environmental damage for trekkers vs climbers.",
          "Finish with a clear judgement backed by a reason from the table.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "living-in-extremes-p3-q10",
        question:
          "**'Antarctic tourism deserves to be called positive tourism.'** To what extent do you agree with this statement? [6 marks]",
        marks: 6,
        modelAnswer:
          "There is a strong case that Antarctic tourism can be positive. First, supporters highlight the ambassador effect: visitors who experience the ice and wildlife first-hand often return home to campaign, donate and vote for protecting the continent. Second, strict frameworks keep direct shore damage low — the Madrid Protocol makes environmental protection compulsory for every expedition, while IAATO limits landings to 100 visitors ashore at once, bans landings from ships over 500 passengers, provides 1 guide per 20 guests, keeps people 5 m from wildlife and enforces boot-scrubbing biosecurity. Third, historic sites such as Port Lockroy raise money for heritage conservation through postcard and souvenir sales.\n\nHowever, major doubts remain about calling it truly positive. Reaching Ushuaia by long-haul flight and cruising south generates high carbon emissions that accelerate polar warming and ice melt. Furthermore, visitor numbers have surged from about 46,000 in 2007–08 to about 122,000 in 2023–24, and because IAATO membership is voluntary there is no binding overall cap. Even with the 2011 heavy fuel oil ban, every extra ship adds fuel-spill risk and increases the danger of spreading non-native seeds or diseases like bird flu to concentrated wildlife sites.\n\nOverall, I only partly agree: Antarctic tourism is far better regulated than most extreme destinations and generates real conservation awareness, yet high travel emissions and rapidly rising visitor numbers mean it can only truly deserve the label 'positive' if carbon emissions are cut and total visits are capped.",
        markScheme: [
          { point: "Positive argument: ambassador effect inspires visitors to campaign/donate/protect Antarctica", keywords: ["ambassador", "campaign", "donate", "vote", "champions", "awareness", "protect"] },
          { point: "Positive argument: strict rules keep shore damage low (Madrid Protocol / IAATO 100 ashore, >500 no landing, 1:20 guides, 5 m wildlife, biosecurity)", keywords: ["madrid protocol", "iaato", "100", "500", "biosecurity", "5 m", "guides", "boots"] },
          { point: "Positive argument: heritage funding example (Port Lockroy raises conservation money)", keywords: ["port lockroy", "post office", "postcards", "heritage", "conservation"] },
          { point: "Counter-argument: carbon emissions from long-haul flights to South America and ships contribute to warming", keywords: ["carbon", "emissions", "flights", "warming", "climate", "ushuaia", "ships"] },
          { point: "Counter-argument: rising visitor numbers (46,000→122,000), voluntary IAATO membership, fuel-spill risk (2011 heavy fuel oil ban) or bird flu/invasive seeds", keywords: ["122,000", "46,000", "voluntary", "cap", "heavy fuel", "spill", "bird flu", "invasive", "seeds"] },
          { point: "Justified 'to what extent' judgement weighing both sides", keywords: ["partly", "extent", "overall", "on balance", "conclusion", "i agree", "i disagree", "only"] },
        ],
        commonError: "Giving a one-sided answer (only praising IAATO or only attacking ships) instead of weighing the ambassador effect and Port Lockroy against travel emissions and rising totals.",
        difficulty: "challenge",
        guideRef: AT,
        hints: [
          "Explain WHY people call it 'positive' (ambassador effect, Port Lockroy, IAATO and Madrid Protocol).",
          "Challenge that label using carbon emissions, rising numbers (46,000 to 122,000), voluntary IAATO rules and biosecurity/spill risks.",
          "End by answering 'to what extent' — completely, largely, partly or very little — and justify why.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "living-in-extremes-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "living-in-extremes-p4-q01",
        question:
          "State **two** major geographical differences between the **Arctic** and **Antarctica**. [2 marks]",
        marks: 2,
        modelAnswer:
          "Physically, the Arctic is mainly a frozen ocean surrounded by land, whereas Antarctica is a vast land continent roughly 98% covered by ice. In human terms, the Arctic has permanent settlements and indigenous peoples such as the Inuit, whereas Antarctica has no indigenous population and no permanent residents — only temporary scientists and support staff.",
        markScheme: [
          { point: "Physical difference: Arctic is a frozen ocean surrounded by land vs Antarctica is an ice-covered continent", keywords: ["ocean", "continent", "98%", "surrounded by land", "ice-covered"] },
          { point: "Human difference: Arctic has permanent towns/indigenous peoples (Inuit) vs Antarctica has no permanent residents/only scientists", keywords: ["indigenous", "inuit", "permanent", "scientists", "research", "no permanent"] },
        ],
        commonError: "Treating both poles as ice continents or wrongly stating that indigenous Inuit communities live in Antarctica.",
        difficulty: "warmup",
        guideRef: DL,
        hints: ["Compare what lies underneath the ice AND who lives in each polar region."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q02",
        question:
          "Define **carrying capacity** and explain what the famous **May 2019** summit photograph on Mount Everest showed about it. [2 marks]",
        marks: 2,
        modelAnswer:
          "Carrying capacity is the maximum number of visitors a place can take before its natural environment suffers damage or the visitor experience is spoiled. The May 2019 photograph showed a long queue of climbers waiting in line near Everest's summit, proving that the mountain's safe limit had been exceeded.",
        markScheme: [
          { point: "Defines carrying capacity: maximum visitors before environmental damage or spoiled experience", keywords: ["maximum", "damaged", "damage", "spoiled", "spoilt", "before"] },
          { point: "Explains May 2019 photo: long summit queue showed overcrowding / limit exceeded", keywords: ["queue", "line", "crowd", "exceeded", "waiting", "bottleneck"] },
        ],
        commonError: "Defining carrying capacity as the load weight a porter can lift or the passenger capacity of an aircraft.",
        difficulty: "warmup",
        guideRef: ET,
        hints: ["Give the geographical definition first, then describe what was visible near Everest's top in May 2019."],
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q03",
        question:
          "Explain why air temperature drops as you climb a high mountain, and calculate the estimated temperature at **5,000 m** if a valley town at **1,000 m** is **18 °C** (using a lapse rate of **6.5 °C per 1,000 m**). [3 marks]",
        marks: 3,
        modelAnswer:
          "The lower atmosphere is warmed mainly from Earth's ground surface upwards, and as altitude increases the air becomes thinner and holds less heat, so temperatures drop even though you are slightly closer to the Sun. Climbing from 1,000 m to 5,000 m is a height gain of 4,000 m (4 lots of 1,000 m), giving a drop of 4 × 6.5 = 26 °C. Subtracting this fall gives 18 − 26 = −8 °C.",
        markScheme: [
          { point: "Explains reason: atmosphere is heated from the ground and air becomes thinner higher up so it holds less heat", keywords: ["ground", "surface", "thinner", "less dense", "holds less heat", "pressure"] },
          { point: "Shows height difference of 4,000 m and temperature fall of 26 °C", keywords: ["4,000", "4000", "26"] },
          { point: "Correct final temperature with minus sign and unit: −8 °C", keywords: ["-8", "−8"] },
        ],
        commonError: "Multiplying the full 5,000 m instead of the 4,000 m height gained (getting −14.5 °C), or dropping the minus sign to write 8 °C.",
        difficulty: "core",
        guideRef: DL,
        hints: [
          "Where does the air get its warmth from — directly from the Sun or from the ground below?",
          "Find the height GAINED (5,000 − 1,000), multiply by 6.5 per 1,000 m, and subtract from 18 °C.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q04",
        question:
          "Explain why environmental rules can work effectively in **Antarctica** even though no country owns the continent and there is no Antarctic police force. [3 marks]",
        marks: 3,
        modelAnswer:
          "More than 50 countries have joined the Antarctic Treaty, and around 40 of them — including the countries that send most expeditions — are bound by the 1991 Madrid Protocol, which legally requires national governments to inspect and check that expeditions departing from their countries will not harm the environment. In addition, tour operators in IAATO have a strong business self-interest in obeying the rules: their livelihood depends on Antarctica remaining unspoilt, and a single major accident could trigger far tougher limits or bans. On the ground, supervised landings (1 guide per 20 visitors) and strict boot-scrubbing checks make sure passengers actually follow the guidelines.",
        markScheme: [
          { point: "National governments of Treaty/Madrid Protocol countries must legally check expeditions they send", keywords: ["governments", "madrid protocol", "treaty", "50", "bound", "check", "inspect"] },
          { point: "Tour operators' self-interest: business depends on a pristine Antarctica and avoids tougher bans/limits", keywords: ["self-interest", "business", "pristine", "unspoilt", "disaster", "tougher", "iaato"] },
          { point: "Practical shore supervision/checks (e.g. 1 guide per 20, boot-scrubbing biosecurity)", keywords: ["supervis", "guide", "20", "boots", "biosecurity", "checks"] },
        ],
        commonError: "Writing that 'nobody owns Antarctica so nobody enforces any rules', overlooking home-government inspections under the Madrid Protocol and IAATO self-regulation.",
        difficulty: "core",
        guideRef: AT,
        hints: [
          "Who checks a tourist ship or scientific team before it leaves its home country?",
          "Why do tour companies themselves want Antarctica to stay unspoilt?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q05",
        question:
          "Choose **four** of the **Leave No Trace** principles and, for each one, give a specific practical action an expedition team should take in a fragile desert or mountain environment. [4 marks]",
        marks: 4,
        modelAnswer:
          "First, travel and camp on durable surfaces: pitch tents only on bare rock, gravel or established campsites and stay on marked paths rather than trampling slow-growing plants. Second, dispose of waste properly: follow 'pack it in, pack it out' by carrying all food wrappers, scraps and sealed human-waste bags back off the route. Third, leave what you find: take photos instead of picking rare mountain flowers or pocketing stones as souvenirs. Fourth, respect wildlife (or minimise campfire impacts): keep a safe distance, never feed animals, and cook on a small portable stove instead of burning scarce dead wood.",
        markScheme: [
          { point: "First principle paired with a specific practical action (e.g. durable surfaces → camp on rock/established sites, stay on trail)", keywords: ["durable", "rock", "established", "marked", "trampl", "plan ahead", "route"] },
          { point: "Second principle paired with a specific action (e.g. dispose of waste → pack it in, pack it out / carry rubbish and poo bags)", keywords: ["pack it in", "pack it out", "carry", "rubbish", "litter", "waste", "bags"] },
          { point: "Third principle paired with a specific action (e.g. leave what you find → do not take rocks, shells or plants as souvenirs)", keywords: ["leave what you find", "souvenir", "stones", "rocks", "plants", "flowers", "photos"] },
          { point: "Fourth principle paired with a specific action (e.g. respect wildlife → keep distance/no feeding; OR minimise fires → use camp stove; OR be considerate → quiet/yield)", keywords: ["wildlife", "never feed", "distance", "campfire", "stove", "considerate", "quiet"] },
        ],
        commonError: "Simply naming four principle titles without describing a concrete action, or suggesting burying food scraps (which breaks 'pack it in, pack it out').",
        difficulty: "core",
        guideRef: PE,
        hints: [
          "Recall the seven principles: plan ahead, durable surfaces, dispose of waste, leave what you find, minimise fires, respect wildlife, be considerate.",
          "For every principle you choose, name ONE concrete behaviour on the trail or at camp.",
        ],
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q06",
        question:
          "Climate change is warming the Arctic faster than most of the planet. Using your understanding of **permafrost** and Arctic engineering (such as **Iqaluit** or the **Trans-Alaska Pipeline**), explain **two** serious problems Arctic settlements and infrastructure could face over the next 50 years. [4 marks]",
        marks: 4,
        modelAnswer:
          "As Arctic summers grow warmer, the active layer deepens and previously permanent ground ice melts, turning solid permafrost into soft, waterlogged mud that loses its strength. First, buildings in towns such as Iqaluit face severe damage: even raised structures can tilt, sink unevenly and crack if thawing reaches down around the piles anchoring them. Second, transport and energy infrastructure is threatened — roads buckle, airstrips fracture, and pipelines or water/sewage pipes (including elevated sections like the Trans-Alaska Pipeline) can sag, bend and leak. Fixing broken pipes and runways in isolated Arctic towns is hugely expensive and can disrupt vital imported food and emergency medical flights.",
        markScheme: [
          { point: "Explains physical process: warming deepens thawing, melting ground ice into soft, waterlogged mud", keywords: ["active layer", "thaws", "melts", "ice", "mud", "waterlogged", "soft"] },
          { point: "Building impact: foundations/piles lose grip so houses in towns like Iqaluit sink unevenly, tilt and crack", keywords: ["piles", "foundation", "sink", "tilt", "crack", "iqaluit", "buildings"] },
          { point: "Infrastructure impact: roads buckle, airstrips crack, or pipes/Trans-Alaska Pipeline fracture and leak", keywords: ["roads", "buckle", "airstrip", "runway", "pipeline", "pipes", "leak", "alaska"] },
          { point: "Human/economic consequence: costly repairs or disrupted supplies/air ambulances in isolated communities", keywords: ["expensive", "cost", "repairs", "supplies", "food", "isolated", "disrupt"] },
        ],
        commonError: "Writing only about polar bears or melting sea ice instead of explaining how thawing frozen ground damages buildings, roads and pipelines on land.",
        difficulty: "core",
        guideRef: DL,
        hints: [
          "Focus on frozen GROUND (permafrost), not sea ice.",
          "Think of two different built structures: houses on piles AND roads, runways or pipelines.",
          "Add a final sentence explaining why repairs are extra hard in isolated Arctic towns.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q07",
        question:
          "Explain why **rubbish and human waste** cause far longer-lasting problems on **Mount Everest** than in a warm lowland park, and describe **two** rules introduced to manage them. [4 marks]",
        marks: 4,
        modelAnswer:
          "Below freezing, the bacteria that normally decompose organic rubbish and sewage work extremely slowly, so waste left on Everest barely rots and can remain on the slopes for decades. Removing waste is also far harder and more expensive than in a lowland park because there are no roads — everything must be hauled by porters, yaks or aircraft, and melting ice can wash human waste into downstream drinking water. To tackle litter, Nepal brought in a rubbish deposit in 2014 (about US$4,000 per expedition) that is only refunded if each climber carries at least 8 kg of rubbish back down. To tackle sewage, since 2024 climbers going above Base Camp have had to carry their own human waste down in special sealed bags.",
        markScheme: [
          { point: "Cold slows decay: bacteria work very slowly below freezing so waste barely rots for decades", keywords: ["bacteria", "slowly", "freezing", "cold", "rot", "decay", "decades"] },
          { point: "Remote/fragile logistics: no roads so removal by porters/yaks/aircraft is expensive (and waste pollutes meltwater)", keywords: ["porters", "yaks", "aircraft", "expensive", "no roads", "meltwater", "pollut"] },
          { point: "Rule 1: 2014 rubbish deposit (≈US$4,000) returned only if each climber brings down ≥8 kg of rubbish", keywords: ["deposit", "4,000", "4000", "8 kg", "8kg", "2014"] },
          { point: "Rule 2: since 2024 climbers must carry their own human waste down in special poo bags", keywords: ["2024", "bags", "poo", "sealed", "carry", "human waste"] },
        ],
        commonError: "Claiming litter rots rapidly in mountain snow or blows away harmlessly, or naming only the 8 kg rule and forgetting the 2024 human-waste bag rule.",
        difficulty: "core",
        guideRef: ET,
        hints: [
          "Explain TWO reasons why waste is worse on Everest: biology (cold & bacteria) and transport (no roads).",
          "Recall BOTH Everest waste rules: the 2014 scheme (8 kg / US$4,000) and the 2024 rule.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q08",
        question:
          `${ASCENT_TABLE}\n\nEvaluate the **safety** of this schedule using the **acclimatisation guideline**, state the changes needed to make it safe, and give the **most important immediate action** if a trekker develops worsening altitude sickness at 4,800 m. [4 marks]`,
        marks: 4,
        modelAnswer:
          "This itinerary is unsafe because on Day 2 and Day 3 the team jumps 1,000 m in sleeping height each night — twice the recommended ceiling of about 500 m per night above 3,000 m — and includes zero rest days. Gaining altitude that rapidly gives the body too little time to adjust to thinner air and scarce oxygen, making severe altitude sickness (headache, nausea, extreme tiredness) very likely. To fix the itinerary, the team should slow the climb to no more than roughly 500 m higher per night above 3,000 m (extending the ascent to at least 5–6 days) and add a rest day every 3–4 days. If anyone develops worsening symptoms at 4,800 m, the safest immediate response is to descend straight away to a lower altitude where oxygen is richer.",
        markScheme: [
          { point: "Identifies schedule flaw using table figures: +1,000 m per night is double the ~500 m guideline above 3,000 m, with no rest days", keywords: ["1,000", "1000", "double", "500", "too fast", "no rest", "unsafe"] },
          { point: "Explains danger: thin air / low oxygen triggers altitude sickness (headache, nausea, tiredness)", keywords: ["oxygen", "thin air", "altitude sickness", "headache", "nausea", "adjust"] },
          { point: "Rewrites safe plan: gain ≤500 m sleeping height per night above 3,000 m AND insert a rest day every 3–4 days", keywords: ["rest day", "3–4", "3-4", "5 days", "6 days", "slow", "slower"] },
          { point: "Immediate emergency action: descend straight away to a lower altitude", keywords: ["descend", "go down", "lower altitude", "immediately", "straight away"] },
        ],
        commonError: "Advising a trekker with worsening altitude sickness at 4,800 m just to rest in a tent and drink water — descending immediately is the only reliable cure.",
        difficulty: "challenge",
        guideRef: PE,
        hints: [
          "Compare the +1,000 m jumps in the table against the 500 m per night guideline above 3,000 m.",
          "Include BOTH slower height gain and rest days in your improved schedule.",
          "What is the #1 emergency treatment when altitude sickness gets worse?",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q09",
        question:
          "An Antarctic operator runs two vessels: **Vessel X (360 passengers)** and **Vessel Y (640 passengers)**. Using **IAATO guidelines**, explain how each vessel must manage a visit to an Antarctic Peninsula landing site — including the **minimum number of landing groups**, **guides needed for each full group**, and **two** shore-side biosecurity or wildlife rules. [5 marks]",
        marks: 5,
        modelAnswer:
          "Because Vessel X carries 360 passengers (not exceeding the 500-passenger ceiling), it is permitted to land passengers, but with at most 100 ashore at once: 360 ÷ 100 = 3.6, which must be rounded up to 4 separate landing groups (such as 100, 100, 100 and 60). Following the ratio of about 1 guide per 20 visitors, every full group of 100 needs 100 ÷ 20 = 5 guides ashore. By contrast, Vessel Y carries 640 passengers — above the 500-passenger limit — so it may not land anyone at all and is restricted to cruising past (and only one ship may occupy a site at a time). For shore biosecurity, Vessel X's passengers must scrub and disinfect boots, vacuum outer clothes and bags for seeds, and take no food ashore. For wildlife protection, everyone must stay at least 5 m away from penguins and seals, never block an animal's path, and take nothing and leave nothing.",
        markScheme: [
          { point: "Vessel X allowed (≤500) and requires 4 separate landing groups (360 ÷ 100 = 3.6 rounded UP; max 100 ashore)", keywords: ["4 groups", "four groups", "4 separate", "round", "100", "3.6"] },
          { point: "Vessel X guide count: 5 guides per full group of 100 (1 guide per 20 visitors)", keywords: ["5 guides", "five guides", "1 guide per 20", "per 20"] },
          { point: "Vessel Y (>500 passengers) may not land anyone — cruise only (plus only one ship per site at a time)", keywords: ["500", "not land", "cannot land", "no landing", "cruise", "one ship"] },
          { point: "Biosecurity rule: scrub/disinfect boots, vacuum bags/clothes for seeds, or no food ashore", keywords: ["boots", "scrub", "disinfect", "vacuum", "seeds", "no food", "biosecurity"] },
          { point: "Wildlife/site rule: stay ≥5 m from wildlife, never block penguin path, or take nothing / leave nothing", keywords: ["5 m", "5 metres", "5 meters", "penguin", "block", "leave nothing", "take nothing"] },
        ],
        commonError: "Rounding 3.6 down to 3 groups (leaving 60 people stranded), or letting Vessel Y land people in 7 groups of 100 even though ships over 500 passengers are cruise-only.",
        difficulty: "challenge",
        guideRef: AT,
        hints: [
          "Recall the four IAATO numbers: 100 – 500 – 20 – 5.",
          "Check BOTH vessels against the 500-passenger limit first, then divide 360 by 100 and round UP.",
          "Include one clear biosecurity rule and one clear wildlife/site rule.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "living-in-extremes-p4-q10",
        question:
          "From September 2025, Nepal raised the spring Everest climbing permit fee for foreign climbers from **US$11,000 to US$15,000** rather than halving the number of permits issued each year. **Evaluate** whether **raising permit prices** or **capping permit numbers** is the better way to manage Mount Everest sustainably. [6 marks]",
        marks: 6,
        modelAnswer:
          "Raising permit fees from US$11,000 to US$15,000 has clear economic advantages: Nepal earns more revenue per climber to fund park rangers, clean-ups and local services even if slightly fewer teams apply. However, wealthy climbers may simply pay the higher price, meaning overcrowding, summit queues and high-camp waste could continue, while access becomes unfair because only the richest visitors can afford Everest.\n\nCapping permit numbers (such as halving permits) tackles environmental and safety limits far more directly: fewer climbers keep the mountain within its carrying capacity, reducing queues in the freezing thin air, cutting avalanche exposure for guides and lowering litter and human waste. Yet a strict cap carries steep economic costs — it cuts permit revenue and reduces vital wages for Sherpa guides, porters and teahouse owners, and still does nothing to manage the tens of thousands of trekkers walking the lower Khumbu valley.\n\nEither policy also faces leakage to foreign tour operators unless money is directed locally and paired with strong rules such as the 8 kg rubbish deposit, 2024 human-waste bags and prior climbing-experience checks. Overall, I think a moderate cap on permit numbers combined with the higher fee and strict experience and waste enforcement is the most sustainable choice, because capping numbers directly protects human lives and the fragile mountain while higher fees help maintain local income and conservation funding.",
        markScheme: [
          { point: "Advantage of raising fees: higher revenue per climber to fund conservation, clean-ups, rangers or services", keywords: ["revenue", "income", "conservation", "rangers", "clean-up", "services", "more money"] },
          { point: "Drawback of raising fees: wealthy climbers still pay (crowding/waste continues) and access becomes unfair/only for the rich", keywords: ["wealthy", "rich", "unfair", "afford", "crowding", "still pay"] },
          { point: "Advantage of capping numbers: directly respects carrying capacity, cutting summit queues, guide danger and high-camp waste", keywords: ["carrying capacity", "queues", "safety", "danger", "less litter", "waste", "avalanche"] },
          { point: "Drawback of capping numbers: cuts Sherpa/porter jobs and government income (and misses tens of thousands of trekkers)", keywords: ["jobs", "sherpa", "porters", "wages", "trekkers", "livelihood", "cuts"] },
          { point: "Considers complementary management or leakage (8 kg deposit, poo bags, experience checks, local revenue share)", keywords: ["leakage", "8 kg", "deposit", "bags", "experience", "enforce", "local"] },
          { point: "Reaches a justified overall judgement choosing one option or a combined strategy", keywords: ["overall", "i think", "on balance", "therefore", "conclusion", "combined", "better"] },
        ],
        commonError: "Evaluating only permit price rises or only permit caps without weighing environmental, economic and social (jobs/fairness) trade-offs of BOTH strategies.",
        difficulty: "challenge",
        guideRef: ET,
        hints: [
          "Compare BOTH strategies across SEE: environment (waste/carrying capacity), economy (jobs/revenue) and society (safety/fairness).",
          "Ask: does raising the price guarantee fewer climbers? Does capping permits protect Sherpa wages?",
          "Finish with a clear judgement — you can choose one strategy or a smart combination, as long as you justify it.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
