// Plant & Animal Adaptations — Written Papers 3 and 4.
// Paper 3: local & global mechanisms, food chains, data tables and natural selection.
// Paper 4: classification, misconception checks, calculations and cross-biome comparisons.
import type { Paper } from "../../types.ts";

const ALTITUDE_TABLE = `**Resource: Air pressure and oxygen share at different altitudes.**

| Altitude | Air pressure (approx. % of sea level) | Oxygen share of air | Example |
|---|---|---|---|
| 0 m | 100% | about 21% | Singapore |
| about 3,600 m | about 65% | about 21% | La Paz, Bolivia |
| about 5,500 m | about 50% | about 21% | just above Everest Base Camp |
| 8,849 m | about 33% | about 21% | Mount Everest summit |`;

const ANTARCTIC_CHAIN = `**Resource: Antarctic marine food chain.**

    phytoplankton → krill → Adélie penguin → leopard seal → orca`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "adaptations-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "adaptations-p3-q01",
        difficulty: "warmup",
        guideRef: "what-is-adaptation",
        question:
          "Explain how **pneumatophores** help mangrove trees survive at **Sungei Buloh** in Singapore. [2 marks]",
        marks: 2,
        modelAnswer:
          "The mangrove mud is waterlogged and very short of oxygen. Pneumatophores are upright, pencil-like breathing roots that poke up above the mud into the air so the tree can take in oxygen for respiration.",
        markScheme: [
          { point: "Mud is waterlogged and short of oxygen / airless", keywords: ["waterlogged", "short of oxygen", "little oxygen", "oxygen"] },
          { point: "Pencil-like upright roots poke up out of the mud to take in air / oxygen", keywords: ["poke", "above", "pencil", "air", "breathing"] },
        ],
        commonError: "Saying pneumatophores absorb water — mangrove mud is already saturated with water; the missing resource is oxygen.",
        hints: ["Think about what is missing inside waterlogged coastal mud."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "adaptations-p3-q02",
        difficulty: "warmup",
        guideRef: "desert-adaptations",
        question:
          "Explain why geographers classify both **Antarctica** and the **Gobi** as deserts even though neither is hot all year. [2 marks]",
        marks: 2,
        modelAnswer:
          "Geographers define a desert by very low rainfall or precipitation (under 250 mm a year), not by high temperatures. Both the cold Gobi and ice-covered Antarctica receive very little precipitation each year, making Antarctica the largest desert of all.",
        markScheme: [
          { point: "A desert is defined by very low rainfall / precipitation (under 250 mm/year), not heat", keywords: ["rainfall", "precipitation", "250", "not heat", "not by high"] },
          { point: "Applies to Antarctica (largest desert) and the Gobi (cold desert with winter below −20 °C) having very little precipitation", keywords: ["largest", "cold desert", "very little", "dry"] },
        ],
        commonError: "Writing that Antarctica is a desert because it has no plants — the geographical definition is based on low annual precipitation.",
        hints: ["Which single climate factor defines a desert: temperature or rainfall?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "adaptations-p3-q03",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "Explain how **counter-current heat exchange** helps an emperor penguin standing on freezing sea ice, and state which **type** of adaptation it is. [3 marks]",
        marks: 3,
        modelAnswer:
          "In the penguin's feet and flippers, warm blood flowing outward runs right beside cold blood flowing back towards the body. Heat passes from the outgoing blood into the returning blood, recycling warmth before it can escape into the ice. Because this is an internal process inside blood vessels, it is a physiological adaptation.",
        markScheme: [
          { point: "Warm blood flowing out passes heat to cold blood flowing back in the feet/flippers", keywords: ["warm blood", "cold blood", "returning", "outgoing", "flippers", "feet"] },
          { point: "Recycles warmth / reduces heat loss from extremities touching icy ground", keywords: ["recycle", "recycling", "heat loss", "escape", "extremities"] },
          { point: "Correctly classifies it as a physiological adaptation", keywords: ["physiological"] },
        ],
        commonError: "Calling counter-current heat exchange 'structural' or 'behavioural' — it is an internal body process (physiological).",
        hints: [
          "Describe what happens where outgoing warm blood and returning cold blood flow side by side.",
          "Use 'Has, Does, Inside' to pick the correct type of adaptation.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "adaptations-p3-q04",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Explain how alpine **cushion plants** (such as moss campion) are adapted to strong winds, freezing air and loose rocky slopes. [3 marks]",
        marks: 3,
        modelAnswer:
          "Cushion plants grow as low, tight domes so fierce mountain winds glide smoothly over the top without tearing them away. Inside the compact cushion, tiny tightly packed leaves trap still, warmer air that reduces heat loss. Beneath the dome, a long anchoring tap root grips deep into loose scree so the plant stays firmly rooted on steep slopes.",
        markScheme: [
          { point: "Low, tight dome shape allows wind to pass smoothly over the plant", keywords: ["dome", "low", "wind", "glide", "passes over"] },
          { point: "Compact tiny leaves trap still, warmer air inside to cut heat loss", keywords: ["still", "warmer", "trap", "tiny", "heat loss"] },
          { point: "Long anchoring root / tap root holds the plant firm in loose scree", keywords: ["tap root", "long", "anchor", "scree", "root"] },
        ],
        commonError: "Saying alpine cushion plants have shallow roots like Arctic tundra plants — cushion plants grow a long root to anchor in loose scree.",
        hints: [
          "Match one feature to each of the three mountain challenges named in the question.",
          "Think about the dome shape on top, the air tucked inside, and the root underground.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "adaptations-p3-q05",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "Explain how **ephemeral plants** survive hot deserts where rain may not fall for years at a time. [3 marks]",
        marks: 3,
        modelAnswer:
          "Ephemeral plants dodge drought instead of enduring it as growing stems. Their seeds can lie dormant in dry desert soil for years without needing water. As soon as rare rain arrives, the seeds rapidly germinate, flower and set fresh seed within a few weeks — creating a desert bloom before the ground dries out again.",
        markScheme: [
          { point: "Seeds lie dormant in the soil for years through drought", keywords: ["dormant", "seeds", "years"] },
          { point: "After rain they quickly germinate, flower and set seed within a few weeks (desert bloom)", keywords: ["germinate", "flower", "weeks", "bloom", "life cycle"] },
          { point: "They escape / dodge drought rather than storing water in stems", keywords: ["dodge", "escape", "dries out", "instead"] },
        ],
        commonError: "Describing cactus features like spines or swollen water-storing stems — ephemerals survive as seeds and race through a short life cycle.",
        hints: [
          "Which part of a plant can wait patiently for years without water?",
          "Describe how quickly the whole life cycle finishes once rain finally falls.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "adaptations-p3-q06",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question:
          "Using the **fennec fox** as an example, explain how **natural selection** produces an adaptation over many generations, and explain why an individual fox cannot adapt during its own lifetime. [4 marks]",
        marks: 4,
        modelAnswer:
          "In every generation, individual fennec foxes naturally vary slightly, so some happen to be born with slightly larger ears than others. In the intense heat of the Sahara, foxes with larger ears lose heat better, making them more likely to survive, breed and pass those inherited genes to their offspring. Repeating this environmental filter over thousands of generations increases average ear size across the population. A single fox cannot decide or try to grow bigger ears during its lifetime because true adaptations are inherited, not chosen.",
        markScheme: [
          { point: "Individuals naturally vary in every generation (e.g. some foxes happen to have slightly bigger ears)", keywords: ["vary", "variation", "slightly larger", "bigger ears"] },
          { point: "Those with helpful features survive Sahara heat better and breed more", keywords: ["survive", "breed", "reproduce", "lose heat", "shed heat"] },
          { point: "Helpful inherited genes are passed on, making the feature common over many / thousands of generations", keywords: ["genes", "pass", "inherited", "thousands", "generations"] },
          { point: "Explains that an individual cannot choose or decide to change its body during its own lifetime", keywords: ["decide", "choose", "cannot", "lifetime", "filter"] },
        ],
        commonError: "Writing 'the fennec fox grew huge ears because it needed to stay cool' — the environment filters existing inherited variation over many generations.",
        hints: [
          "Start with variation within a single generation, then trace survival and reproduction.",
          "Finish by explaining clearly why 'trying' or 'needing' does not change an individual's genes.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "adaptations-p3-q07",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "Study the food chain below.\n\n" +
          ANTARCTIC_CHAIN +
          "\n\nExplain how a sharp reduction in **Antarctic sea ice** could affect **leopard seals** and **orcas**, and state one way people try to protect krill stocks. [4 marks]",
        marks: 4,
        modelAnswer:
          "Young krill feed on and beneath Antarctic sea ice, so losing sea ice causes krill populations to fall. With fewer krill to eat, Adélie penguins struggle to find food and their numbers decline. Because leopard seals hunt penguins, less prey causes leopard seal numbers to drop, which in turn leaves less food for top predators such as orcas. To protect krill from overfishing, an international commission called CCAMLR sets catch limits on the Southern Ocean krill fishery.",
        markScheme: [
          { point: "Young krill depend on sea ice to feed, so sea-ice loss lowers krill numbers", keywords: ["young krill", "feed", "krill", "fall", "lower"] },
          { point: "Fewer krill leaves less food for Adélie penguins, reducing penguin numbers", keywords: ["penguins", "less food", "decline", "struggle"] },
          { point: "Knock-on shortage ripples up to reduce leopard seals and then orcas", keywords: ["ripples", "drop", "top predators", "prey", "in turn"] },
          { point: "International commission (CCAMLR) sets catch limits / regulates Southern Ocean krill fishing", keywords: ["ccamlr", "catch limits", "commission", "overfishing", "limits"] },
        ],
        commonError: "Jumping straight from sea ice to orcas without tracing the step-by-step links through krill and penguins.",
        hints: [
          "Follow the arrows one link at a time: sea ice → young krill → Adélie penguins → leopard seals → orcas.",
          "Recall how the Southern Ocean krill fishery is managed internationally.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "adaptations-p3-q08",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question:
          "Study the table below.\n\n" +
          ALTITUDE_TABLE +
          "\n\nExplain why a football player who lives in **Singapore** feels breathless when playing a match in **La Paz**, and explain how the player's body would adjust over the next few weeks. [4 marks]",
        marks: 4,
        modelAnswer:
          "Although the share of oxygen stays about 21% in both cities, air pressure in La Paz (about 3,600 m) is only about 65% of Singapore's sea-level pressure. Because the air is thinner, each breath brings in roughly a third fewer oxygen molecules, leaving muscle cells short of oxygen for respiration (hypoxia) and making the player breathless. Over days to weeks, the player acclimatises: breathing becomes faster and deeper, the heart beats faster, and the body makes extra red blood cells to carry more oxygen.",
        markScheme: [
          { point: "Oxygen share stays ~21%, but air pressure in La Paz is only ~65% of sea level (quotes data)", keywords: ["21%", "65%", "3,600", "pressure"] },
          { point: "Thinner air means each breath contains fewer oxygen molecules, leaving cells short of oxygen for respiration / hypoxia", keywords: ["thinner", "molecules", "respiration", "hypoxia", "fewer"] },
          { point: "Names acclimatisation over days to weeks (not inherited)", keywords: ["acclimatise", "acclimatises", "acclimatisation", "weeks"] },
          { point: "Describes body adjustments: faster/deeper breathing, faster heart rate, and making extra red blood cells", keywords: ["red blood cells", "faster", "deeper", "heart"] },
        ],
        commonError: "Claiming La Paz has a lower percentage of oxygen in the air — the table shows oxygen remains about 21% while air pressure drops.",
        hints: [
          "Quote exact figures from both the pressure column and the oxygen-share column.",
          "Link fewer oxygen molecules per breath to respiration in cells, then describe the three changes during acclimatisation.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "adaptations-p3-q09",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question:
          "Using the **'get it, store it, save it'** framework, explain how desert plants and animals overcome drought (less than 250 mm of rain a year). Give at least **one named example** for each of the three strategies. [5 marks]",
        marks: 5,
        modelAnswer:
          "Because hot deserts get under 250 mm of rain a year, species rely on getting, storing and saving water or energy.\n\nTo **get** water, a saguaro cactus spreads wide, shallow roots just under the soil to soak up rare rain before it evaporates (while mesquite sends down a deep tap root, and Namib fog-basking beetles tilt their bumpy backs to catch sea fog).\n\nTo **store** water or energy, a cactus holds hundreds of litres inside its swollen, accordion-pleated stem, while a dromedary camel stores fat inside its hump as an energy reserve for lean crossings.\n\nTo **save** water, cacti turn leaves into spines with tiny surface areas and coat their stems in a waterproof waxy cuticle (and open stomata only at cool night), while kangaroo rats stay in cool, humid burrows by day and make very concentrated urine so hardly any moisture escapes.",
        markScheme: [
          { point: "GET strategy with named example and mechanism (e.g. cactus wide shallow roots soak rain fast; mesquite tap root; kangaroo rat seeds; Namib beetle fog)", keywords: ["shallow roots", "tap root", "mesquite", "fog", "seeds", "soak"] },
          { point: "STORE strategy with named example and mechanism (e.g. cactus swollen pleated stem holds water; camel hump stores fat for energy)", keywords: ["swollen", "pleated", "hump", "fat", "energy", "hundreds"] },
          { point: "SAVE strategy with named plant example (spines cut transpiration, waxy cuticle waterproofs, night-opening stomata)", keywords: ["spines", "cuticle", "waxy", "stomata", "waterproof"] },
          { point: "SAVE strategy with named animal example (concentrated urine, dry dung, cool humid burrow / nocturnal, camel rising body temp)", keywords: ["concentrated urine", "burrow", "humid", "dry dung", "nocturnal"] },
          { point: "Explicitly links mechanisms to cutting evaporation / surviving long periods with minimal rainfall", keywords: ["evaporat", "transpiration", "moisture", "escapes", "lean"] },
        ],
        commonError: "Listing examples without separating get, store and save — or claiming the camel's hump stores water instead of fat.",
        hints: [
          "Write three clear mini-paragraphs: one for Get, one for Store, one for Save.",
          "Include both plants (cactus, mesquite) and animals (camel, kangaroo rat, Namib beetle) and explain *how* each feature works.",
          "Double-check that you say the camel's hump stores fat, not water!",
        ],
        strategy: "PEEL paragraph",
      },
      {
        kind: "written",
        id: "adaptations-p3-q10",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question:
          "*'An adaptation that worked for thousands of years can become a trap when the environment changes quickly.'*\n\nDiscuss this statement using the **polar bear** and changes in **Arctic sea ice** since 1979. [6 marks]",
        marks: 6,
        modelAnswer:
          "Polar bears are highly specialised for life on frozen Arctic seas. They hunt primarily by waiting beside seals' breathing holes in the sea ice, using huge paws (up to 30 cm across) to spread their weight on thin ice and paddle across open leads, while translucent light-scattering fur camouflages them against snow and ice. Dense fur and blubber up to 10 cm thick insulate them and store energy for lean spells.\n\nHowever, late-summer Arctic sea ice has shrunk greatly since satellite records began in 1979. With sea ice melting earlier and forming later, polar bears lose their hunting platform and must spend longer fasting on land, where little food is available. Specialised features that thrived on ice become disadvantages during longer ice-free summers.\n\nPolar bears cannot simply adapt to ice-free summers within a few decades because true adaptations are inherited and build up slowly through natural selection over many generations. Overall, the statement is strongly supported: rapid climate change outpaces evolution, turning a once-successful sea-ice specialist into a vulnerable species.",
        markScheme: [
          { point: "Explains polar bear's sea-ice hunting adaptation (waits at seal breathing holes; huge paws spread weight/paddle)", keywords: ["breathing holes", "seals", "paws", "hunting", "platform"] },
          { point: "Explains insulating / camouflage features specialised for icy Arctic conditions (blubber up to 10 cm, dense translucent fur)", keywords: ["blubber", "camouflage", "translucent", "insulate", "10 cm"] },
          { point: "Cites shrinking late-summer Arctic sea ice since satellite records began in 1979", keywords: ["shrunk", "melting", "late-summer", "satellite"] },
          { point: "Explains impact: bears lose hunting platform and must fast longer on land with scarce food", keywords: ["fast", "fasting", "land", "scarce", "little food"] },
          { point: "Explains why rapid adaptation is impossible: natural selection filters inherited traits slowly over many generations, not decades", keywords: ["natural selection", "generations", "decades", "inherited", "outpaces"] },
          { point: "Reaches a clear supported conclusion agreeing with the statement", keywords: ["overall", "vulnerable", "specialist", "strongly supported", "disadvantage"] },
        ],
        commonError: "Saying polar bears will simply evolve to hunt on land in a few years — evolution works across many generations, far too slowly for rapid sea-ice loss.",
        hints: [
          "Paragraph 1: explain why polar bear adaptations worked brilliantly on Arctic sea ice.",
          "Paragraph 2: explain what has happened to late-summer sea ice since 1979 and why bears struggle on land.",
          "Paragraph 3: explain why natural selection cannot keep up within decades, then give a clear conclusion.",
        ],
        strategy: "PEEL paragraph",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "adaptations-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "adaptations-p4-q01",
        difficulty: "warmup",
        guideRef: "what-is-adaptation",
        question:
          "Students often mix up **behavioural** and **physiological** adaptations. Distinguish between the two types and give one named example of a **physiological** adaptation. [2 marks]",
        marks: 2,
        modelAnswer:
          "A behavioural adaptation is an action an organism does (such as emperor penguins huddling or a fennec fox hunting at night), whereas a physiological adaptation is a process happening inside the body. For example, a mudskipper taking in oxygen through its skin and mouth lining (or a camel producing very dry dung, or a kangaroo rat making very concentrated urine) is a physiological adaptation.",
        markScheme: [
          { point: "Distinguishes behavioural (an action / what it does) from physiological (a process inside the body)", keywords: ["action", "does", "process", "inside"] },
          { point: "Gives a valid named physiological example (e.g. mudskipper skin oxygen, camel dry dung / daytime temperature rise, kangaroo rat concentrated urine, cactus night-opening pores, penguin counter-current heat exchange)", keywords: ["mudskipper", "dry dung", "concentrated urine", "stomata", "counter-current", "temperature rise"] },
        ],
        commonError: "Giving an animal action (such as sheltering in a burrow or huddling) as a physiological example — actions are behavioural, while internal body processes are physiological.",
        hints: ["Use the 'Has, Does, Inside' rule to separate 'Does' from 'Inside', then name an internal body process."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "adaptations-p4-q02",
        difficulty: "warmup",
        guideRef: "mountain-adaptations",
        question:
          "Explain how **hairy leaves** help alpine plants such as **edelweiss** survive high on mountain slopes. [2 marks]",
        marks: 2,
        modelAnswer:
          "Fine woolly hairs trap a blanket of still, warmer air right next to the leaf surface, reducing both heat loss and water loss in freezing, drying mountain winds. The pale hairs also shield the leaf from intense ultraviolet (UV) sunlight at high altitude.",
        markScheme: [
          { point: "Woolly hairs trap still warmer air next to the leaf, cutting heat loss and water loss in wind", keywords: ["still", "trap", "warm", "wind", "water loss", "heat loss"] },
          { point: "Pale hairs shield / reflect intense UV sunlight at high altitude", keywords: ["uv", "ultraviolet", "sunlight", "shield", "reflect"] },
        ],
        commonError: "Saying the hairs soak up rain like a sponge — their real job is trapping insulating still air and shielding against strong UV light.",
        hints: ["High mountain slopes have two leaf hazards: freezing drying winds and intense sunshine."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "adaptations-p4-q03",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Explain **three** structural adaptations that help the **snow leopard** survive on cold, steep, snowy mountains in Central and South Asia. [3 marks]",
        marks: 3,
        modelAnswer:
          "Firstly, a snow leopard has a large nasal cavity that warms icy mountain air before it reaches the lungs, protecting lung tissue and cutting heat loss. Secondly, its wide, furry paws work like snowshoes, spreading its weight so it sinks less into soft snow while insulating against frozen rock. Thirdly, its very long, thick tail provides balance when leaping steep rocky cliffs (and can be wrapped round its face for warmth), while its thick pale spotted coat insulates and camouflages it against rock.",
        markScheme: [
          { point: "First valid structural feature explained (e.g. large nasal cavity warms icy air before reaching lungs)", keywords: ["nasal", "warms", "lungs", "icy air"] },
          { point: "Second distinct structural feature explained (e.g. wide furry paws act like snowshoes spreading weight + insulating)", keywords: ["paws", "snowshoes", "weight", "sinks", "wide"] },
          { point: "Third distinct structural feature explained (e.g. long thick tail for balance / wrapping face, or thick pale spotted coat for insulation / camouflage)", keywords: ["tail", "balance", "spotted", "camouflage", "coat"] },
        ],
        commonError: "Naming three body parts ('big paws, long tail, thick fur') without explaining *how* each one helps survival.",
        hints: [
          "Pick three completely different body parts: nose, paws, tail or spotted coat.",
          "For every feature, add 'so that…' to show how it beats a mountain challenge.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "adaptations-p4-q04",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question:
          "A student writes: *'People in Siberia wear thick padded parkas and live in heated houses, so humans have adapted to Arctic winters.'*\n\nEvaluate this claim by distinguishing between **inherited adaptations** and **learned or technological solutions**. [3 marks]",
        marks: 3,
        modelAnswer:
          "The student is using 'adapted' loosely, because parkas and heated houses are learned technological solutions rather than biological adaptations. A true adaptation is an inherited feature passed on through genes and built up over many generations by natural selection (such as polar bear blubber or Tibetan high-altitude genes). Technological solutions work by copying insulation, but unlike inherited adaptations they are not passed on in DNA and can be invented or changed rapidly within a single lifetime.",
        markScheme: [
          { point: "Identifies parkas / heated houses as cultural, learned or technological solutions, not biological adaptations", keywords: ["technological", "learned", "not biological", "loosely", "cultural"] },
          { point: "Defines true adaptation as inherited through genes over many generations via natural selection", keywords: ["genes", "dna", "generations", "natural selection", "passed"] },
          { point: "Contrasts speed / flexibility: technological solutions can change rapidly within one lifetime whereas inherited adaptations take many generations", keywords: ["rapidly", "faster", "single lifetime", "lifetime", "slowly"] },
        ],
        commonError: "Simply agreeing with the student because parkas keep people warm — warmth alone does not make clothing an inherited biological adaptation.",
        hints: [
          "Check whether wearing a coat is passed on genetically to children.",
          "Compare how quickly humans can invent better winter gear versus how slowly natural selection acts.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "adaptations-p4-q05",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "Explain how a **kangaroo rat** can survive in North American deserts without ever drinking liquid water. Include at least **one behavioural** and **one physiological** adaptation. [4 marks]",
        marks: 4,
        modelAnswer:
          "A kangaroo rat obtains the moisture it needs from the dry seeds it eats and from metabolic water released inside its body when food is broken down during respiration. Physiologically, its kidneys make extremely concentrated urine so hardly any water is lost in waste. Behaviourally, it is nocturnal: it plugs the entrance of its underground burrow with soil and stays inside during the scorching day, coming out only at night. Because air inside the burrow is cooler and more humid, far less water evaporates from its skin and breath.",
        markScheme: [
          { point: "Gets water from dry seeds and from breaking down food inside its body (metabolic water)", keywords: ["seeds", "metabolic", "breaking down", "respiration", "moisture"] },
          { point: "Physiological adaptation: kidneys produce extremely concentrated urine to minimise water loss", keywords: ["concentrated urine", "kidneys", "waste"] },
          { point: "Behavioural adaptation: nocturnal / stays sealed inside a plugged underground burrow during the hot day", keywords: ["nocturnal", "burrow", "plugs", "night", "underground"] },
          { point: "Explains mechanism of burrow: cooler, more humid air slows evaporation from skin and breath", keywords: ["humid", "cooler", "evaporat", "breath", "skin"] },
        ],
        commonError: "Forgetting to explain where the rat actually gets water from (dry seeds + chemical breakdown of food), or failing to label which adaptation is behavioural and which is physiological.",
        hints: [
          "Cover BOTH sides of the water budget: where water enters the rat, and how it stops water escaping.",
          "Clearly connect burrowing/nocturnal habits (behavioural) and concentrated urine (physiological).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "adaptations-p4-q06",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "Explain how a **polar bear's coat and skin layers** work together to help it hunt and survive in the Arctic, and correct **one common myth** about its fur. [4 marks]",
        marks: 4,
        modelAnswer:
          "A polar bear has dense underfur topped by long, translucent, hollow-cored guard hairs that trap a thick layer of still, warm air to insulate the body. Because the clear hairs scatter light like snow, the coat appears white, giving camouflage as the bear stalks seals on sea ice. Directly beneath the fur lies thin black skin over a thick blubber layer up to about 10 cm deep, which insulates in icy water and stores energy for lean months. A common myth is that the hollow hairs act like fibre-optic cables piping sunlight to the black skin (or that polar bears have white skin and white hairs); scientists tested the fibre-optic claim and found it does not seem to be true — real warmth comes from insulation.",
        markScheme: [
          { point: "Dense underfur and long hollow-cored guard hairs trap still warm air to insulate", keywords: ["underfur", "guard hairs", "trap", "still", "insulate"] },
          { point: "Translucent hairs scatter light so coat appears white for camouflage when hunting seals", keywords: ["translucent", "scatter", "camouflage", "seals", "snow"] },
          { point: "Thin black skin covers blubber up to ~10 cm thick that insulates and stores energy", keywords: ["black skin", "blubber", "10 cm", "stores energy", "fat"] },
          { point: "Clearly corrects a real myth (e.g. hairs do NOT act as fibre-optic sunlight cables, OR skin is black and hairs are translucent, not white)", keywords: ["fibre-optic", "fiber-optic", "not white", "does not seem", "myth"] },
        ],
        commonError: "Repeating the myth that polar bear hairs channel sunlight like fibre-optic cables, or claiming the skin underneath is white.",
        hints: [
          "Work layer by layer from the outside in: guard hairs → dense underfur → black skin → blubber.",
          "Include both camouflage (hunting) and insulation (warmth), then bust either the white-skin myth or the fibre-optic myth.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "adaptations-p4-q07",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "A trekking group plans to walk from a town at **1,800 m** (air temperature **16 °C**) up to a camp at **4,800 m** in a single day. Calculate the estimated temperature at **4,800 m** (using a fall of **6.5 °C per 1,000 m**), explain why ascending that fast is dangerous, and recommend **two** safer trekking practices. [4 marks]",
        marks: 4,
        modelAnswer:
          "Height climbed = 4,800 − 1,800 = 3,000 m (3 lots of 1,000 m). Temperature fall = 3 × 6.5 = 19.5 °C, so estimated camp temperature = 16 − 19.5 = −3.5 °C (below freezing).\n\nClimbing 3,000 m in one day above 2,500 m gives the body no time to acclimatise to thin air, risking acute altitude sickness (headache, nausea, dizziness, exhaustion) and potentially fatal severe forms such as fluid on the lungs or swelling of the brain.\n\nSafer practices include climbing slowly with rest days and following 'climb high, sleep low' — and immediately descending to a lower altitude if symptoms worsen.",
        markScheme: [
          { point: "Correct temperature calculation showing −3.5 °C (3,000 m climb → 19.5 °C drop → 16 − 19.5 = −3.5 °C)", keywords: ["-3.5", "−3.5", "19.5", "3,000"] },
          { point: "Explains danger: rapid ascent above 2,500 m without acclimatisation triggers altitude sickness (headache, nausea, dizziness)", keywords: ["altitude sickness", "acclimatise", "2,500", "headache", "nausea"] },
          { point: "Mentions severe life-threatening risk (fluid on lungs / brain swelling) or freezing exposure below 0 °C", keywords: ["fluid", "swelling", "brain", "lungs", "fatal", "freezing"] },
          { point: "Recommends two valid safe practices (slow ascent / rest days / 'climb high, sleep low' / descend if symptoms worsen)", keywords: ["climb high", "sleep low", "rest days", "descend", "slowly"] },
        ],
        commonError: "Using the full 4,800 m instead of the 3,000 m climbed (getting −15.2 °C), or dropping the minus sign to write +3.5 °C.",
        hints: [
          "Subtract the starting altitude (1,800 m) from 4,800 m BEFORE multiplying by 6.5 °C.",
          "Watch the minus sign when subtracting 19.5 from 16, then link rapid ascent above 2,500 m to altitude sickness and safe climber habits.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "adaptations-p4-q08",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question:
          "Compare the inherited high-altitude adaptations of **Tibetan and Sherpa peoples** with those of **Andean peoples** (such as the Quechua and Aymara), and suggest why avoiding a large rise in red blood cells may be advantageous. [5 marks]",
        marks: 5,
        modelAnswer:
          "Both Tibetan/Sherpa peoples and Andean peoples have lived at high altitude for thousands of years, so both populations show genuine inherited adaptations to thin air rather than temporary acclimatisation.\n\nHowever, the two groups solved low oxygen in different ways. Andean peoples such as the Quechua and Aymara tend to have higher levels of haemoglobin in their blood alongside larger chests and lungs, allowing each volume of air and blood to capture more oxygen.\n\nBy contrast, Tibetans and Sherpa tend to breathe more rapidly and maintain strong blood flow without a large surge in red blood cells — a trait linked to a common gene variant called EPAS1.\n\nAvoiding a big jump in red blood cells can be a smarter long-term solution because packing extra red blood cells into the bloodstream makes blood thicker and harder for the heart to pump, placing extra strain on circulation over a lifetime.",
        markScheme: [
          { point: "Similarity: both populations developed inherited adaptations over thousands of years living in thin air", keywords: ["thousands of years", "both", "thin air", "low oxygen"] },
          { point: "Andean pattern: more haemoglobin in blood and larger chests and lungs", keywords: ["haemoglobin", "hemoglobin", "chests", "lungs", "quechua", "aymara"] },
          { point: "Tibetan/Sherpa pattern: breathe more and maintain good blood flow without a big jump in red blood cells", keywords: ["blood flow", "breathe more", "without", "contrast", "whereas"] },
          { point: "Links Tibetan/Sherpa trait to the EPAS1 gene variant", keywords: ["epas1", "gene variant", "gene"] },
          { point: "Explains advantage: extra red blood cells thicken the blood, making it harder for the heart to pump", keywords: ["thicker", "thicken", "heart", "pump", "strain"] },
        ],
        commonError: "Assuming Tibetan and Andean peoples evolved the exact same high-altitude physiology, or confusing inherited population traits with short-term tourist acclimatisation.",
        hints: [
          "Start with what both groups share (inherited over thousands of years), then contrast how each solves thin air.",
          "Remember the gene variant common in Tibetans/Sherpa and think about how extra red blood cells change the thickness of blood.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "adaptations-p4-q09",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question:
          "Compare how a **dromedary camel** (Sahara and Arabia) and a **yak** (Tibetan Plateau) are adapted to survive their contrasting extreme environments, and explain why each animal would struggle in the other's habitat. [5 marks]",
        marks: 5,
        modelAnswer:
          "The dromedary camel faces heat above 40 °C and drought under 250 mm of rain a year, whereas the yak faces freezing winds and thin, low-oxygen air above 4,000 m.\n\nTo cope with desert heat and scarce water, the camel concentrates its fat store in a single hump so the rest of its skin can shed heat easily, allows its daytime body temperature to rise so it sweats less, tolerates losing a quarter of its body mass as water and rehydrates rapidly, and walks on wide padded feet over loose sand.\n\nBy contrast, the yak keeps heat in with long shaggy outer hair over a dense woolly undercoat and very few sweat glands, breathes thin air using large lungs, a large heart and efficient oxygen-grabbing blood, and grips steep rocky slopes with broad hooves.\n\nMoved to the Sahara, a yak would quickly overheat and dehydrate because its dense coat and lack of sweat glands trap heat (yaks already struggle in warm lowland weather). Moved to the Tibetan Plateau, a dromedary would suffer from freezing cold and hypoxia without the yak's dense undercoat, high-altitude lung/heart capacity and rock-gripping hooves.",
        markScheme: [
          { point: "Contrasts the challenges faced: desert heat (>40 °C) and drought (<250 mm) vs mountain freezing cold and thin air (>4,000 m)", keywords: ["40", "250", "4,000", "thin", "drought", "freezing"] },
          { point: "Explains key camel adaptations (fat in one hump to shed heat + energy, rising body temp / water tolerance, wide padded feet)", keywords: ["hump", "fat", "sweats less", "padded feet", "quarter"] },
          { point: "Explains key yak adaptations (shaggy hair + woolly undercoat, very few sweat glands, large lungs/heart/efficient blood, broad hooves)", keywords: ["shaggy", "undercoat", "sweat glands", "lungs", "hooves"] },
          { point: "Explains why yak struggles in Sahara (thick coat and very few sweat glands cause overheating / already struggles in warm lowlands)", keywords: ["overheat", "lowland", "trap heat", "dehydrate"] },
          { point: "Explains why camel struggles on Tibetan Plateau (lacks dense undercoat for extreme cold, lacks high-altitude oxygen capacity / hooves for steep icy rock)", keywords: ["hypoxia", "lacks", "oxygen", "icy", "steep"] },
        ],
        commonError: "Writing two separate lists without direct comparison, or forgetting to explain *both* swaps (yak in desert AND camel on plateau).",
        hints: [
          "Contrast the environments first, then pair opposite temperature adaptations (losing heat vs holding heat).",
          "Make sure you explain clearly why a yak fails in hot lowlands/deserts AND why a camel fails in cold thin mountain air.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "adaptations-p4-q10",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question:
          "Compare how **tundra plants** (such as Arctic willow and Arctic poppy) and **desert plants** (such as saguaro cactus and ephemeral plants) are adapted to survive their extreme environments. Include **both similarities and differences**. [6 marks]",
        marks: 6,
        modelAnswer:
          "Tundra plants face Arctic winters below −30 °C, fierce winds, permafrost and a short 50–60 day summer, whereas desert plants face intense daytime heat above 40 °C and under 250 mm of rainfall a year.\n\nSurprisingly, both habitats contain plants with **shallow roots**, yet for opposite reasons. Tundra plants stay shallow because permanently frozen permafrost lies just below the summer-thawed layer and blocks deep growth, whereas cacti spread wide shallow roots to soak up rare surface rain before it evaporates (and desert shrubs like mesquite also grow deep tap roots).\n\nBoth also show **rapid life cycles** to seize brief favourable windows: Arctic willow and Arctic poppy flower and set seed within 50–60 summer days, just as desert ephemeral plants germinate from dormant seeds, flower and set seed within a few weeks of rare rain.\n\nHowever, their above-ground shapes differ sharply. Tundra plants grow very low to shelter from freezing winds, and Arctic poppies turn to follow the Sun to warm their centres for insects and seed growth. By contrast, cacti shrink leaves into spines with tiny surface areas, seal green photosynthesising stems with a waterproof waxy cuticle, and store hundreds of litres inside swollen pleated stems to beat drought.\n\nOverall, similar-looking features such as shallow roots or fast flowering can answer very different environmental challenges.",
        markScheme: [
          { point: "Contrasts key environmental challenges (tundra freezing winds, permafrost, 50–60 day summer vs desert >40 °C heat and <250 mm rain)", keywords: ["permafrost", "50", "60", "250", "40", "freezing"] },
          { point: "Root comparison: both use shallow roots, but tundra is blocked by permafrost whereas cactus grabs brief rain fast before evaporation (plus desert tap roots)", keywords: ["shallow", "blocks", "evaporates", "tap root", "opposite"] },
          { point: "Life-cycle similarity: tundra plants flower/set seed in 50–60 days, similar to desert ephemerals completing their life cycle in weeks from dormant seeds", keywords: ["ephemeral", "dormant", "weeks", "set seed", "rapid"] },
          { point: "Tundra above-ground features: low-growing out of freezing wind; Arctic poppy tracks Sun for warmth", keywords: ["low", "wind", "follow", "sun", "poppy", "shelter"] },
          { point: "Desert above-ground features: spines (modified leaves) cut transpiration, waxy cuticle waterproofs, swollen pleated green stem stores water and photosynthesises", keywords: ["spines", "cuticle", "pleated", "transpiration", "photosynthes"] },
          { point: "Explicit comparative structure ('both', 'whereas', 'by contrast') with an evaluative conclusion", keywords: ["whereas", "contrast", "overall", "similar", "both"] },
        ],
        commonError: "Describing tundra plants and desert plants in two completely separate paragraphs without identifying similarities (shallow roots, rapid flowering) or using comparative language.",
        hints: [
          "Look for TWO genuine similarities: shallow roots (for different reasons!) and racing to flower during a brief favourable window.",
          "Contrast above-ground adaptations: staying low and catching warmth in the tundra versus spines, wax and water-storing stems in the desert.",
          "Use explicit comparison words ('both', 'whereas', 'by contrast') throughout and finish with a brief overall conclusion.",
        ],
        strategy: "Compare and contrast",
      },
    ],
  },
];
