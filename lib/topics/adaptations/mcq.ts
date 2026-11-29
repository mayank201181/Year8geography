import type { Paper } from "../../types.ts";

// ----------------------------------------------------------------------------
// Resource diagrams
// ----------------------------------------------------------------------------

const CACTUS = `<svg viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-section of a desert cactus with four labelled features: A spines on the stem, B a swollen ribbed stem, C wide shallow roots just under the surface, D one long root growing straight down"><rect x="0" y="0" width="360" height="270" fill="#ffffff"/><rect x="0" y="170" width="360" height="100" fill="#fde68a"/><line x1="0" y1="170" x2="360" y2="170" stroke="#334155" stroke-width="2"/><path d="M200 112 H228 V72" fill="none" stroke="#bbf7d0" stroke-width="16" stroke-linecap="round"/><rect x="155" y="40" width="50" height="130" rx="25" fill="#bbf7d0" stroke="#1f2937" stroke-width="2"/><g stroke="#334155" stroke-width="1"><line x1="170" y1="52" x2="170" y2="168"/><line x1="180" y1="44" x2="180" y2="168"/><line x1="190" y1="52" x2="190" y2="168"/></g><g stroke="#1f2937" stroke-width="1.5"><line x1="155" y1="70" x2="143" y2="64"/><line x1="155" y1="95" x2="143" y2="89"/><line x1="155" y1="120" x2="143" y2="114"/><line x1="205" y1="80" x2="217" y2="74"/><line x1="205" y1="140" x2="217" y2="134"/><line x1="160" y1="52" x2="150" y2="44"/></g><g stroke="#7c2d12" stroke-width="2.5" fill="none"><path d="M165 170 Q110 182 30 186"/><path d="M195 170 Q250 182 330 186"/><path d="M175 175 Q120 192 60 200"/><path d="M180 170 L180 258"/></g><g font-family="sans-serif" font-size="14" font-weight="bold" fill="#1f2937"><text x="96" y="60">A</text><text x="262" y="150">B</text><text x="30" y="214">C</text><text x="192" y="252">D</text></g><g stroke="#1f2937" stroke-width="1"><line x1="108" y1="56" x2="141" y2="63"/><line x1="258" y1="146" x2="207" y2="140"/><line x1="42" y1="208" x2="58" y2="199"/><line x1="190" y1="248" x2="182" y2="240"/></g><text x="300" y="164" font-family="sans-serif" font-size="11" fill="#1f2937">ground</text></svg>`;

const FOXES = `<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two fox heads drawn to the same scale. Fox X from the Sahara has very large ears. Fox Y from the Arctic tundra has small rounded ears and a shorter muzzle."><rect x="0" y="0" width="380" height="230" fill="#ffffff"/><polygon points="72,128 52,30 102,112" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><polygon points="128,128 148,30 98,112" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><circle cx="100" cy="140" r="34" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><polygon points="88,160 100,190 112,160" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><circle cx="88" cy="136" r="3" fill="#1f2937"/><circle cx="112" cy="136" r="3" fill="#1f2937"/><polygon points="258,124 260,100 278,116" fill="#e0f2fe" stroke="#1f2937" stroke-width="2"/><polygon points="302,124 300,100 282,116" fill="#e0f2fe" stroke="#1f2937" stroke-width="2"/><circle cx="280" cy="140" r="34" fill="#e0f2fe" stroke="#1f2937" stroke-width="2"/><polygon points="270,162 280,178 290,162" fill="#e0f2fe" stroke="#1f2937" stroke-width="2"/><circle cx="268" cy="136" r="3" fill="#1f2937"/><circle cx="292" cy="136" r="3" fill="#1f2937"/><g font-family="sans-serif" font-size="12" fill="#1f2937" text-anchor="middle"><text x="100" y="212">Fox X: Sahara Desert</text><text x="280" y="212">Fox Y: Arctic tundra</text></g></svg>`;

const HUDDLE = `<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bird's-eye view of an emperor penguin huddle. Wind blows from the left. Birds round the edge (black) are cold and exposed; birds in the centre (pink) are sheltered and warmer. A curved arrow labelled 'birds shuffle round' shows the huddle slowly moving."><rect x="0" y="0" width="400" height="230" fill="#ffffff"/><ellipse cx="220" cy="115" rx="105" ry="80" fill="#e0f2fe" stroke="#334155" stroke-dasharray="4 3"/><g fill="#1f2937"><circle cx="140" cy="115" r="9"/><circle cx="150" cy="85" r="9"/><circle cx="150" cy="145" r="9"/><circle cx="175" cy="65" r="9"/><circle cx="175" cy="165" r="9"/><circle cx="205" cy="55" r="9"/><circle cx="205" cy="175" r="9"/><circle cx="240" cy="55" r="9"/><circle cx="240" cy="175" r="9"/><circle cx="272" cy="65" r="9"/><circle cx="272" cy="165" r="9"/><circle cx="296" cy="90" r="9"/><circle cx="296" cy="140" r="9"/><circle cx="305" cy="115" r="9"/></g><g fill="#fecaca" stroke="#1f2937"><circle cx="180" cy="100" r="9"/><circle cx="180" cy="130" r="9"/><circle cx="210" cy="85" r="9"/><circle cx="210" cy="115" r="9"/><circle cx="210" cy="145" r="9"/><circle cx="240" cy="85" r="9"/><circle cx="240" cy="115" r="9"/><circle cx="240" cy="145" r="9"/><circle cx="268" cy="100" r="9"/><circle cx="268" cy="130" r="9"/></g><g stroke="#334155" stroke-width="2" fill="none"><line x1="20" y1="80" x2="110" y2="80"/><line x1="20" y1="115" x2="110" y2="115"/><line x1="20" y1="150" x2="110" y2="150"/><polyline points="102,74 110,80 102,86"/><polyline points="102,109 110,115 102,121"/><polyline points="102,144 110,150 102,156"/><path d="M175 40 Q215 20 255 40"/><polyline points="247,34 255,40 246,44"/></g><g font-family="sans-serif" font-size="12" fill="#1f2937"><text x="20" y="66">Freezing wind</text><text x="20" y="200">Black = edge: cold, exposed</text><text x="200" y="215">Pink = centre: sheltered, warmer</text><text x="262" y="30">birds shuffle round</text></g></svg>`;

const ALTITUDE = `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mountain profile with lines at sea level, 3,000 m, 5,500 m and 8,849 m (Everest summit). Air pressure is about 100, 70, 50 and 33 per cent of sea level respectively. The air is about 21 per cent oxygen at every height."><rect x="0" y="0" width="420" height="260" fill="#ffffff"/><polygon points="20,230 150,20 280,230" fill="#d6d3d1" stroke="#1f2937" stroke-width="2"/><polygon points="150,20 132,50 168,50" fill="#e0f2fe" stroke="#1f2937"/><g stroke="#334155" stroke-dasharray="5 4"><line x1="20" y1="230" x2="300" y2="230"/><line x1="64" y1="159" x2="300" y2="159"/><line x1="101" y1="99" x2="300" y2="99"/><line x1="150" y1="20" x2="300" y2="20"/></g><g font-family="sans-serif" font-size="12" fill="#1f2937"><text x="305" y="234">0 m: 100%</text><text x="305" y="163">3,000 m: about 70%</text><text x="305" y="103">5,500 m: about 50%</text><text x="305" y="24">8,849 m: about 33%</text><text x="20" y="252">Air pressure as % of sea level · oxygen = about 21% of the air at all heights</text></g></svg>`;

const SKIN = `<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cross-section through the body covering of a polar bear with four layers from the outside in: A a layer of long hairs, B a thin dark layer, C a thick pale yellow layer, D a red layer deepest inside the body"><rect x="0" y="0" width="380" height="220" fill="#ffffff"/><text x="20" y="18" font-family="sans-serif" font-size="12" fill="#1f2937">Outside: freezing air and sea water</text><rect x="20" y="28" width="280" height="50" fill="#f8fafc" stroke="#334155"/><g stroke="#94a3b8"><line x1="40" y1="78" x2="46" y2="32"/><line x1="70" y1="78" x2="76" y2="32"/><line x1="100" y1="78" x2="106" y2="32"/><line x1="130" y1="78" x2="136" y2="32"/><line x1="160" y1="78" x2="166" y2="32"/><line x1="190" y1="78" x2="196" y2="32"/><line x1="220" y1="78" x2="226" y2="32"/><line x1="250" y1="78" x2="256" y2="32"/><line x1="280" y1="78" x2="286" y2="32"/></g><rect x="20" y="78" width="280" height="8" fill="#1f2937"/><rect x="20" y="86" width="280" height="78" fill="#fde68a" stroke="#334155"/><rect x="20" y="164" width="280" height="36" fill="#fecaca" stroke="#334155"/><g font-family="sans-serif" font-size="14" font-weight="bold" fill="#1f2937"><text x="315" y="58">A</text><text x="315" y="87">B</text><text x="315" y="130">C</text><text x="315" y="187">D</text></g><text x="20" y="214" font-family="sans-serif" font-size="12" fill="#1f2937">Inside the body</text></svg>`;

// ----------------------------------------------------------------------------
// Papers
// ----------------------------------------------------------------------------

export const mcqPapers: Paper[] = [
  // ============================ PAPER 1 ====================================
  {
    id: "adaptations-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        id: "adaptations-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "what-is-adaptation",
        question: "Which is the best definition of an **adaptation**?",
        options: [
          "A feature or behaviour that helps a living thing survive and reproduce in its environment",
          "A change an animal decides to make during its own life to cope with a new place",
          "Any feature an animal has, whether or not it helps it survive",
          "Moving away from a habitat when conditions get worse",
        ],
        answerIndex: 0,
        explanation:
          "An adaptation is a feature (body part, behaviour or body process) that helps an organism survive and reproduce where it lives. Animals do not *decide* to change their bodies — adaptations build up over many generations because individuals with helpful features survive and breed more. Moving away (migration) can be one example of a behavioural adaptation, but it is not the definition.",
        hints: ["Which option says the feature must *help* the organism?"],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "desert-adaptations",
        question: "Which substance is mainly stored inside a dromedary camel's hump?",
        options: ["Water", "Fat", "Air to keep it cool", "Undigested food"],
        answerIndex: 1,
        explanation:
          "The hump is a store of **fat**, an energy reserve for when food is scarce. 'Water' is the famous myth — camels hold water in their blood and body tissues like other mammals, and save it with very concentrated urine and dry dung, not in a hump tank.",
        hints: ["It is an energy store — think about what your body stores energy as."],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polar-adaptations",
        question: "Seals and whales have a thick layer of fat under their skin that keeps them warm in icy water. What is it called?",
        options: ["Fur", "Permafrost", "Blubber", "Cuticle"],
        answerIndex: 2,
        explanation:
          "**Blubber** is the thick fat layer that insulates seals, whales and polar bears and also stores energy. Permafrost is permanently frozen ground, and a cuticle is the waxy coat on a plant — neither is part of an animal.",
        hints: ["It is a layer of fat, not hair."],
      },
      {
        id: "adaptations-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mountain-adaptations",
        question: "A trekker's body slowly gets used to the thin air at high altitude over several days and weeks. What is this called?",
        options: ["Evolution", "Hibernation", "Migration", "Acclimatisation"],
        answerIndex: 3,
        explanation:
          "**Acclimatisation** is one person's body adjusting during their own lifetime (breathing harder, making more red blood cells). Evolution is a change in a whole population over many generations — it cannot happen to one trekker in a fortnight.",
        hints: ["It happens within one person's life, in days or weeks — not over generations."],
      },
      {
        id: "adaptations-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        diagram: CACTUS,
        question: "Look at the cactus diagram. Label **A** points to the spines. What are cactus spines?",
        options: [
          "Thorns that grow out of the stem to store water",
          "Leaves that have been changed (modified) into thin, hard points",
          "Roots that grow above ground to catch dew",
          "Hairs that soak up water vapour from the air",
        ],
        answerIndex: 1,
        explanation:
          "Cactus spines are **modified leaves**. A spine has a tiny surface area, so very little water is lost from it by transpiration; spines also put off thirsty animals and shade the stem. The idea that spines store water is wrong — water is stored in the swollen stem (label B).",
        hints: [
          "Most plants lose water through their leaves. Where are the cactus's leaves?",
          "A spine is a leaf shrunk down to a point, so it has very little surface to lose water from.",
        ],
        strategy: "Read the key first",
      },
      {
        id: "adaptations-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question: "A kangaroo rat stays deep in its burrow during the hot day and comes out to feed at night. What type of adaptation is this?",
        options: ["Structural", "Physiological", "Behavioural", "It is not an adaptation — just a habit"],
        answerIndex: 2,
        explanation:
          "Staying underground by day and being **nocturnal** is something the animal *does*, so it is **behavioural**. It is a genuine adaptation because it helps the kangaroo rat avoid heat and save water. Structural would be a body part (such as its long back legs); physiological would be a body process (such as making very concentrated urine).",
        hints: [
          "Is this a body part, a process inside the body, or an action?",
          "Actions and habits that help survival count as behavioural adaptations.",
        ],
        strategy: "Use the command word",
      },
      {
        id: "adaptations-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        diagram: FOXES,
        question: "Fox X lives in the Sahara and Fox Y lives in the Arctic. Which is the best explanation for the difference in their ear size?",
        options: [
          "Fox X's large, thin ears give a big surface area for losing body heat; Fox Y's small ears lose less heat in the cold",
          "Fox X's large ears catch the wind to blow sand out of its eyes; Fox Y has no sand to deal with",
          "Fox Y's ears were once large but froze and shrank during its life",
          "Fox X needs large ears to collect water from the air at night",
        ],
        answerIndex: 0,
        explanation:
          "Ears are thin and full of blood vessels, so large ears give a big **surface area** for heat to escape — useful in the Sahara (large ears also help a fennec fox hear prey under the sand). Small ears give Fox Y less surface to lose heat from and less risk of frostbite. Ears do not shrink because they get cold — features like this are inherited, not acquired.",
        hints: [
          "Heat is lost through the skin's surface.",
          "Which fox wants to get rid of heat, and which wants to keep it?",
        ],
        strategy: "Compare and contrast",
      },
      {
        id: "adaptations-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        diagram: HUDDLE,
        question: "The diagram shows an emperor penguin huddle in the Antarctic winter. Which statement about the huddle is correct?",
        options: [
          "The penguins huddle mainly to share their fat with each other",
          "The strongest penguins stay in the warm centre all winter while the weakest stay on the edge",
          "Huddling is a structural adaptation",
          "Birds take turns moving between the cold edge and the warm centre, so the whole group loses less heat",
        ],
        answerIndex: 3,
        explanation:
          "Packed together, each penguin has less of its body exposed to the wind, and the group shares warmth. The huddle slowly **shuffles**, so birds on the cold edge move inwards and every bird gets turns in the centre. Huddling is something penguins *do*, so it is **behavioural**, not structural; and they cannot pass fat to each other.",
        hints: [
          "Look at the curved arrow at the top of the diagram.",
          "Is huddling a body part or an action?",
        ],
        strategy: "Read the key first",
      },
      {
        id: "adaptations-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question: "Which feature helps a yak survive in the thin air of the Tibetan Plateau, over 4,000 m above sea level?",
        options: [
          "Thin, short fur to avoid overheating in strong sunshine",
          "Small lungs, so that it needs less oxygen",
          "Large lungs and a large heart to take in and pump oxygen efficiently",
          "Being active only at night to avoid the cold days",
        ],
        answerIndex: 2,
        explanation:
          "Each breath of high-altitude air holds fewer oxygen molecules, so **large lungs** and a **large heart** help a yak take in and move enough oxygen. Small lungs would make the problem worse, and thin fur would be a disaster — the plateau is bitterly cold, which is why yaks have a long shaggy coat with a dense undercoat.",
        hints: [
          "The challenge here is getting enough oxygen.",
          "Which option helps the yak take in and move more oxygen?",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question: "Why do most tundra plants have shallow roots?",
        options: [
          "To reach water deep underground",
          "Permafrost lies not far below the surface, so roots cannot grow deep",
          "Shallow roots stop reindeer from eating them",
          "The soil deeper down is too salty",
        ],
        answerIndex: 1,
        explanation:
          "Below a thin **active layer** that thaws each summer lies **permafrost** — ground frozen all year — which roots cannot grow into. So tundra plants spread shallow roots in the thawed layer. 'To reach deep water' describes a desert tap root, the opposite situation.",
        hints: [
          "What is the ground like a little way below the surface in the tundra?",
          "Roots cannot grow into ground that stays frozen all year.",
        ],
      },
      {
        id: "adaptations-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question: "A kangaroo rat can survive in the desert without ever needing to drink. Where does most of its water come from?",
        options: [
          "Water released inside its body as it breaks down the food from dry seeds, plus the small amount of moisture in its food",
          "Dew it licks off cactus spines each morning",
          "Water stored in a fatty hump",
          "Rainwater that collects in its burrow",
        ],
        answerIndex: 0,
        explanation:
          "When a kangaroo rat breaks down the food in dry seeds, the chemical reactions release water (**metabolic water**). Together with very efficient kidneys and a cool, humid burrow, this is enough. It has no hump — that is the camel, and even there the hump stores fat. Rain is far too rare to rely on.",
        hints: [
          "It eats dry seeds. What happens when food is broken down in the body?",
          "Respiration of food releases energy, carbon dioxide — and water.",
        ],
      },
      {
        id: "adaptations-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        diagram: ALTITUDE,
        question: "Using the diagram, why do climbers at 5,500 m feel short of breath?",
        options: [
          "The air there is only about 10% oxygen instead of 21%",
          "It is too cold for lungs to work properly",
          "There is much more carbon dioxide in the air at altitude",
          "Air pressure is about half that at sea level, so each breath holds about half as many oxygen molecules",
        ],
        answerIndex: 3,
        explanation:
          "The diagram shows oxygen is still about **21%** of the air at every height — but at 5,500 m the air pressure is only about **50%** of sea level. The air is 'thinner', so each lungful contains about half as many oxygen molecules. The '10% oxygen' option is the classic myth: the *percentage* stays the same, the *amount per breath* falls.",
        hints: [
          "Read the bottom line of the diagram — does the percentage of oxygen change?",
          "If the air is spread out more thinly, what happens to the number of molecules in each breath?",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "what-is-adaptation",
        question: "Which of these is a **physiological** adaptation?",
        options: [
          "A camel's long double row of eyelashes",
          "A fennec fox sheltering in a burrow during the day",
          "A camel letting its body temperature rise by several °C during the day, so it sweats less",
          "The spines of a cactus",
        ],
        answerIndex: 2,
        explanation:
          "A physiological adaptation is a **process inside the body**. Letting body temperature drift up during the day (and cool at night) is a body process that saves water a camel would otherwise lose as sweat. Eyelashes and spines are body parts (structural); sheltering in a burrow is an action (behavioural).",
        hints: [
          "Sort each option: body part, action, or something the body's chemistry/organs do.",
          "Which one can you not see from the outside?",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question: "Which statement is a **myth**?",
        options: [
          "Polar bears hunt penguins on the sea ice",
          "Emperor penguins breed during the Antarctic winter",
          "Arctic foxes sometimes follow polar bears to scavenge leftovers",
          "Seals rely on blubber to stay warm in icy water",
        ],
        answerIndex: 0,
        explanation:
          "Polar bears live in the **Arctic**; penguins (in the wild) live almost entirely in the **Southern Hemisphere** (only the Galápagos penguin reaches just north of the Equator), mostly around Antarctica. They never meet, so polar bears cannot hunt penguins — they mainly hunt seals. The other three are true: emperors breed through the Antarctic winter, Arctic foxes scavenge polar bear kills, and seals depend on blubber.",
        hints: [
          "Think about which pole each animal lives at.",
          "Can two animals at opposite ends of the Earth be predator and prey?",
        ],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question: "Storing fat in one hump, rather than spread under the skin all over its body, helps a camel in the desert. Why?",
        options: [
          "The hump acts as a sunshade that keeps the camel's stomach cool",
          "With fat concentrated in the hump, the rest of the body has little insulating fat, so heat escapes more easily",
          "Fat is lighter than water, so the camel can run faster",
          "The fat in the hump melts into water when the camel gets hot",
        ],
        answerIndex: 1,
        explanation:
          "Fat is a good insulator. A layer all over the body would trap heat — great for a seal, bad in the Sahara. Keeping the energy store in one hump leaves most of the skin free to lose heat. Fat does not 'melt into water': breaking fat down does release some water, but the hump is an energy store, not a water tank.",
        hints: [
          "What does a layer of fat do for a seal in icy water?",
          "Would a camel want that effect all over its body?",
          "Concentrating the fat in one place leaves the rest of the body uninsulated.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question:
          "In Singapore's mangroves at **Sungei Buloh**, some trees grow pencil-like roots called **pneumatophores** that poke up out of the mud. Which environmental challenge do they solve?",
        options: [
          "Intense midday heat scorching the tree trunks",
          "Strong coastal winds blowing trees over in storms",
          "Scarce rainfall drying out the top layer of soil",
          "Waterlogged mud containing very little oxygen for the roots",
        ],
        answerIndex: 3,
        explanation:
          "Mangrove mud is waterlogged and **short of oxygen**, so ordinary underground roots would suffocate. **Pneumatophores** stick up into the air to take in oxygen directly. Students often assume all root adaptations are about finding water or anchoring against wind — in mangrove swamps there is plenty of water, and the missing resource in the mud is air.",
        hints: [
          "Think about what fills the tiny spaces inside waterlogged mud instead of air.",
          "Roots need oxygen to respire — how can they reach air above the mud?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "Emperor penguins have **counter-current heat exchange** in their feet and flippers. How does this adaptation reduce heat loss?",
        options: [
          "Warm blood flowing out towards the feet warms cold blood flowing back towards the body, recycling heat",
          "Blood flow to the feet stops completely for the entire Antarctic winter",
          "Cold air from the ice is pumped into the feathers to create an insulating shell",
          "Fat is pumped through the blood vessels to coat the toes from the inside",
        ],
        answerIndex: 0,
        explanation:
          "In **counter-current heat exchange**, arteries carrying warm blood outward run right beside veins carrying chilled blood back, transferring heat before it escapes into the ice. A common trap is thinking blood stops flowing to the feet altogether — feet still need a steady trickle of blood to stay alive and avoid freezing solid.",
        hints: [
          "Notice the word 'counter-current' — two flows moving in opposite directions side by side.",
          "Which direction is warm blood moving, and what happens when it passes cold returning blood?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "A **snow leopard** living high in the mountains of Central and South Asia has an unusually **large nasal cavity**. How does this help it survive?",
        options: [
          "It lets the snow leopard store extra oxygen in its snout during long climbs",
          "It makes the snow leopard's roar louder across rocky valleys",
          "It warms icy mountain air before the air reaches the lungs",
          "It increases the percentage of oxygen inside each breath of mountain air",
        ],
        answerIndex: 2,
        explanation:
          "A **large nasal cavity** warms freezing mountain air before it travels down into the delicate lungs, cutting internal heat loss and protecting lung tissue. A tempting misconception is that a bigger nose changes the percentage of oxygen in the air — the air remains about 21% oxygen regardless of nose size.",
        hints: [
          "Think about how it feels to breathe in freezing air through your mouth versus through your nose.",
          "What happens to icy air as it passes through a large, warm nasal passage?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question:
          "A **520 kg** dromedary camel survives losing water equal to **25%** of its body mass on a long desert journey. Roughly how many kilograms of water did it lose?",
        options: ["25 kg", "260 kg", "390 kg", "130 kg"],
        answerIndex: 3,
        explanation:
          "25% is one quarter ({{1/4}} or 0.25), so {{0.25 * 520 = 130}} kg (about 130 litres of water). Common traps include picking **25 kg** (confusing the percentage with kilograms), **260 kg** (finding 50% instead of 25%), or **390 kg** (calculating the 75% of mass remaining rather than the 25% lost).",
        hints: [
          "What fraction is 25%?",
          "Divide 520 kg by 4 (or halve it twice).",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question:
          "Unlike lowland visitors who acclimatise by making many extra red blood cells, many **Tibetan and Sherpa** peoples (linked to the **EPAS1** gene variant) cope with thin air *without* a big rise in red blood cells. Why might this be a long-term advantage?",
        options: [
          "Red blood cells do not carry oxygen at heights above 4,000 m",
          "Large numbers of extra red blood cells make blood thicker and harder for the heart to pump",
          "Having fewer red blood cells lowers body temperature to match the snowy climate",
          "Without extra red blood cells, the body no longer needs oxygen for respiration",
        ],
        answerIndex: 1,
        explanation:
          "Extra red blood cells carry more oxygen, but packing too many into the bloodstream makes blood **thicker** and forces the heart to work much harder. Tibetans and Sherpa instead tend to breathe more and keep good blood flow without that thickening. Thinking red blood cells stop working above 4,000 m is false — every cell still relies on oxygen carried by haemoglobin for respiration.",
        hints: [
          "Think about what happens to a liquid when you pack far more solid cells into it.",
          "How would thicker blood affect the organ that has to pump it round the body?",
        ],
        strategy: "Cause → process → effect",
      },
    ],
  },

  // ============================ PAPER 2 ====================================
  {
    id: "adaptations-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        id: "adaptations-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "what-is-adaptation",
        question: "A polar bear's thick fur is an example of which type of adaptation?",
        options: ["Behavioural", "Physiological", "Structural", "Seasonal"],
        answerIndex: 2,
        explanation:
          "Fur is a **body feature** you can see, so it is **structural**. Behavioural adaptations are actions (such as hunting at seal breathing holes); physiological ones are body processes. 'Seasonal' is not one of the three types.",
        hints: ["Is fur a body part, an action or a process?"],
      },
      {
        id: "adaptations-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "desert-adaptations",
        question: "Why are many hot-desert animals nocturnal (active at night)?",
        options: [
          "Nights are much cooler, so they avoid overheating and lose less water",
          "There is drinking water in the air at night",
          "Desert predators only hunt during the day",
          "Sunlight damages all animals' eyes",
        ],
        answerIndex: 0,
        explanation:
          "Clear desert skies mean nights are far cooler than days. Being active at night lets animals feed without overheating or losing water as sweat or through panting. Many desert predators, such as fennec foxes, actually hunt at night too.",
        hints: ["Hot deserts have cloudless skies — what happens to the temperature at night?"],
      },
      {
        id: "adaptations-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polar-adaptations",
        question: "Most tundra plants grow low and close to the ground. What does this mainly protect them from?",
        options: ["Being eaten by penguins", "Flooding", "Too much sunlight", "Strong, freezing winds"],
        answerIndex: 3,
        explanation:
          "Near the ground, wind speed is lower and the air is a little warmer; in winter, snow also covers and insulates low plants. There are no wild penguins in the Arctic tundra, so that option is a geography trap.",
        hints: ["What is the weather like on an open, treeless plain near the Arctic?"],
      },
      {
        id: "adaptations-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mountain-adaptations",
        question: "A snow leopard has a very long, thick tail — almost as long as its body. How does this help it?",
        options: [
          "It stores fat for the winter",
          "It helps it balance on steep, rocky slopes and can be wrapped round its face for warmth",
          "It is used to scare away yaks",
          "It helps it swim across icy rivers",
        ],
        answerIndex: 1,
        explanation:
          "The tail works as a **counterbalance** when the snow leopard leaps across steep, rocky ground, and it can be wrapped round the face and body like a scarf when resting. It is not a fat store like a camel's hump.",
        hints: ["Think about the ground it lives on and how cold the nights are."],
      },
      {
        id: "adaptations-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        diagram: SKIN,
        question: "The diagram shows layers in a polar bear's body covering. One layer is **blubber**. Which layer is it?",
        options: ["Layer A", "Layer B", "Layer D", "Layer C"],
        answerIndex: 3,
        explanation:
          "From the outside in: **A** is the fur (long hairs trapping air), **B** is the thin black skin, **C** is the thick fatty **blubber** (pale yellow, up to about 10 cm thick in a well-fed bear) and **D** is muscle. Blubber lies *under* the skin, so it cannot be layer A.",
        hints: [
          "Blubber is fat, and it lies under the skin.",
          "The thin dark layer is the skin. What comes just inside it?",
        ],
        strategy: "Read the key first",
      },
      {
        id: "adaptations-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question: "A cactus stem is covered in a thick, waxy layer (cuticle). How does this help the cactus survive?",
        options: [
          "It waterproofs the surface, so less water evaporates from the stem",
          "It makes the cactus taste bitter so animals leave it alone",
          "It absorbs water vapour from the air",
          "It stops the cactus photosynthesising in the heat",
        ],
        answerIndex: 0,
        explanation:
          "Wax is **waterproof**, so the cuticle seals water inside the stem and cuts evaporation in the dry, hot air. Wax does not soak up water, and the cactus still photosynthesises in its green stem — stopping photosynthesis would starve it.",
        hints: [
          "Think of a waxed jacket in the rain.",
          "The main problem in a desert is losing water.",
        ],
      },
      {
        id: "adaptations-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question: "Some alpine plants, such as edelweiss, are covered in fine woolly hairs. What is the most likely benefit?",
        options: [
          "The hairs store water like a sponge for the dry season",
          "The hairs help the plant cling to rocks in the wind",
          "The hairs trap a layer of still air that cuts heat and water loss and helps shield the plant from strong UV light",
          "The hairs take in water from the soil like roots",
        ],
        answerIndex: 2,
        explanation:
          "A layer of hairs traps **still air** next to the leaf, which acts like a blanket against cold, drying winds, and pale hairs help reflect the intense **ultraviolet** light found at high altitude. The hairs are not roots and do not store water.",
        hints: [
          "Think about how a woolly jumper keeps you warm.",
          "Mountain tops are cold, windy and have strong sunlight.",
        ],
      },
      {
        id: "adaptations-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question: "An Arctic fox's coat is usually white in winter and brown or grey in summer. What does this mainly help it do?",
        options: [
          "Absorb more heat from the summer sun",
          "Stay camouflaged as the landscape changes from snow to bare ground, so it can hunt and hide",
          "Stay cool in winter",
          "Attract a mate in spring",
        ],
        answerIndex: 1,
        explanation:
          "In winter the tundra is white with snow; in summer the snow melts to brown and grey rock and plants. Changing coat colour keeps the fox **camouflaged** all year, helping it sneak up on prey such as lemmings and hide from predators. Warmth comes mainly from the thickness of its winter coat, not its colour.",
        hints: [
          "What colour is the tundra in winter, and in summer?",
          "Matching your background is called camouflage.",
        ],
      },
      {
        id: "adaptations-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question: "Zara writes: 'The camel grew wide feet because it needed to walk on sand.' What is wrong with this?",
        options: [
          "Individual animals do not grow features because they need them; over many generations, camels with wider feet survived and bred more, passing the feature on",
          "Camels actually have narrow, pointed feet",
          "Wide feet are a behavioural adaptation, not a body feature",
          "Nothing — this is exactly how adaptations happen",
        ],
        answerIndex: 0,
        explanation:
          "This is the commonest misconception about adaptation. An animal cannot grow a feature by needing it. Instead, individuals vary; those whose features suit the environment survive and have more young, so the feature becomes common over many generations (natural selection). Camels really do have wide, padded feet, and feet are structural, not behavioural.",
        hints: [
          "Could one camel make its own feet wider by trying?",
          "Think about parents passing features on to their young over many generations.",
        ],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question: "Desert ephemeral plants can survive years without rain. How do they do it?",
        options: [
          "They store water in a thick trunk for years",
          "They grow extremely long roots down to the water table",
          "They cover themselves in spines",
          "They survive as seeds in the soil, then sprout, flower and set seed within a few weeks after rain",
        ],
        answerIndex: 3,
        explanation:
          "Ephemerals 'escape' drought rather than endure it: their seeds lie dormant, sometimes for years, and after rain the plants race through their **whole life cycle in a few weeks**, leaving new seeds before the soil dries out. Water-storing trunks and spines are features of plants that survive *through* drought, like cacti.",
        hints: [
          "'Ephemeral' means short-lived.",
          "Which part of a plant can survive for years without water?",
        ],
      },
      {
        id: "adaptations-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question: "Which is the correct order of this Antarctic food chain?",
        options: [
          "Krill → phytoplankton → Adélie penguin → leopard seal",
          "Phytoplankton → krill → Adélie penguin → leopard seal",
          "Adélie penguin → krill → phytoplankton → leopard seal",
          "Phytoplankton → leopard seal → krill → Adélie penguin",
        ],
        answerIndex: 1,
        explanation:
          "Energy flows from the producer to the consumers. Tiny **phytoplankton** make food by photosynthesis; **krill** eat phytoplankton; Adélie penguins eat krill; **leopard seals** hunt penguins. Starting with krill is the common slip — krill are consumers, not producers.",
        hints: [
          "A food chain always starts with something that photosynthesises.",
          "Arrows point from the thing eaten to the thing that eats it.",
        ],
      },
      {
        id: "adaptations-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question: "Hana is trekking at 4,000 m. She develops a headache and nausea that get worse overnight. What is the best action?",
        options: [
          "Climb higher quickly so the trek finishes sooner",
          "Drink cold water and carry on as planned",
          "Descend to a lower altitude",
          "Go for a run to warm up",
        ],
        answerIndex: 2,
        explanation:
          "Headache, nausea, dizziness and poor sleep are signs of **altitude sickness**. If symptoms get worse, the most important treatment is to **go down**, where the air holds more oxygen. Climbing higher or exercising hard makes it worse, and severe altitude sickness can be fatal.",
        hints: ["Her symptoms are getting worse. What is causing them?", "Her body is short of oxygen. Where is there more oxygen in each breath?"],
      },
      {
        id: "adaptations-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question:
          "A cube with sides of 1 cm has a surface area of 6 cm² and a volume of 1 cm³, so its surface area to volume ratio is 6 : 1. What is the ratio for a cube with sides of 2 cm — and what does this suggest about large animals in cold places?",
        options: [
          "6 : 1 — size makes no difference to heat loss",
          "3 : 1 — bigger bodies have less surface per unit of volume, so they lose heat more slowly",
          "12 : 1 — bigger bodies have more surface per unit of volume, so they lose heat faster",
          "1.5 : 1 — bigger bodies lose heat faster",
        ],
        answerIndex: 1,
        explanation:
          "Surface area = 6 × 2 × 2 = 24 cm²; volume = 2 × 2 × 2 = 8 cm³; 24 : 8 = **3 : 1**. Doubling the side halves the ratio. Heat is made throughout the volume but lost through the surface, so a big, compact animal like a polar bear loses heat relatively slowly. The '12 : 1' answer forgets that volume grows faster than surface area.",
        hints: [
          "A cube has 6 faces. Find the area of one face first.",
          "Surface area = 6 × 4 = 24 cm². Volume = 2 × 2 × 2.",
          "Divide surface area by volume — then think about where heat escapes from.",
        ],
        strategy: "Sketch it",
      },
      {
        id: "adaptations-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question: "Which statement about Sherpa people and high altitude is best supported by evidence?",
        options: [
          "Sherpa people never get altitude sickness",
          "Lowland visitors can never acclimatise above 3,000 m",
          "Visitors' bodies adjust fully within an hour of arriving",
          "Many Sherpa people seem to cope better with thin air than lowland visitors, partly because of inherited differences built up over many generations",
        ],
        answerIndex: 3,
        explanation:
          "Studies suggest Sherpa and Tibetan peoples, who have lived at altitude for thousands of years, have some **inherited** differences that help them cope with low oxygen — but they can still get altitude sickness, so 'never' is too strong. Lowlanders *can* acclimatise, but it takes days to weeks, not an hour.",
        hints: [
          "Watch out for absolute words like 'never' and 'fully'.",
          "The best-supported statement is usually the carefully hedged one.",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question: "A desert shrub has a green stem and tiny leaves that it drops completely in the driest months. What is the best explanation?",
        options: [
          "Without leaves it loses far less water by transpiration, and its green stem can still photosynthesise",
          "Dropping leaves makes it look dead, so animals ignore it",
          "Its leaves would freeze during desert winters",
          "It drops leaves to let more sunlight reach its roots",
        ],
        answerIndex: 0,
        explanation:
          "Leaves are where most water is lost by **transpiration**. Shedding them in the driest months cuts water loss, while chlorophyll in the **green stem** keeps photosynthesis going — the same idea as a cactus, where the leaves have become spines. Roots underground do not need sunlight.",
        hints: [
          "Where does a plant lose most of its water?",
          "Why might the stem be green?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question:
          "At **Sungei Buloh** in Singapore, **mudskippers** are fish that spend much of their time out of water and take in oxygen through their skin and the lining of their mouth. Which type of adaptation is this?",
        options: [
          "Structural, because skin and a mouth are visible parts of the fish",
          "Behavioural, because the mudskipper decides to breathe through its skin",
          "Physiological, because absorbing oxygen across moist skin and mouth linings is an internal body process",
          "Acclimatisation, because each mudskipper learns to do it during dry weather",
        ],
        answerIndex: 2,
        explanation:
          "Taking in oxygen through the skin and mouth lining is a **process inside the body**, making it a **physiological** adaptation. A frequent exam mistake is labelling it structural simply because skin and a mouth are body parts — ask whether the question is highlighting a body *shape* (structural) or a *process* carried out by tissues (physiological).",
        hints: [
          "Use the rule 'Has, Does, Inside' — is gas exchange across skin a body shape, an action or an internal process?",
          "Taking in oxygen through skin and mouth lining happens automatically inside the body's tissues.",
        ],
        strategy: "Use the command word",
      },
      {
        id: "adaptations-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Alpine **cushion plants** such as **moss campion** grow as low, tight domes on exposed mountain slopes. How does this shape help them survive?",
        options: [
          "The rounded dome stores hundreds of litres of rainwater like a saguaro stem",
          "The tall, loose canopy catches mountain breezes to cool the leaves",
          "The dome lifts the flowers high into the wind so seeds travel further",
          "Cold wind passes smoothly over the low dome, while still air trapped inside stays warmer than the outside air",
        ],
        answerIndex: 3,
        explanation:
          "A tight, low **dome** deflects fierce freezing winds over the top of the plant and traps a pocket of **still, warmer air** among its tiny packed leaves, cutting both heat and water loss. Students sometimes confuse desert water storage with mountain cold survival — cushion plants are built primarily to beat wind and freezing cold, not to store hundreds of litres of water.",
        hints: [
          "Picture wind blowing over a smooth hill versus slamming into a tall thin pole.",
          "What happens to the air tucked tightly inside a dense cushion of tiny leaves?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "A polar bear has **black skin** and **translucent (see-through) hairs**, yet its coat appears white across the Arctic sea ice. What causes this white appearance?",
        options: [
          "Frost and snow permanently freeze onto the tips of every hair",
          "The translucent, hollow-cored hairs scatter light in all directions, just like snow",
          "Its black skin turns white during winter to match the sea ice",
          "Blubber shines white through the thin skin underneath the fur",
        ],
        answerIndex: 1,
        explanation:
          "Just as snow is made of clear ice crystals that look white because they **scatter light**, a polar bear's **translucent hairs** (with hollow-cored guard hairs) scatter light so the coat appears white — providing camouflage on sea ice. A common misconception is assuming polar bears have white skin or snow-coated fur.",
        hints: [
          "Snow is made of clear ice crystals, yet snow looks white. Why?",
          "Think about what clear, hollow hairs do to light rays hitting the coat.",
        ],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question:
          "Many cacti keep their **stomata** (tiny pores) shut during the hot desert day and open them only at night. Which statement best describes this adaptation?",
        options: [
          "A behavioural adaptation that lets the cactus drink dew through its spines",
          "A structural adaptation that stops desert animals chewing the stem after dark",
          "A physiological adaptation that cuts water loss because evaporation is much slower in cooler night air",
          "A physiological adaptation that stops the cactus needing sunlight for photosynthesis",
        ],
        answerIndex: 2,
        explanation:
          "Controlling when microscopic pores open and close is a **physiological** process inside the plant. Because evaporation is fastest when air is hot and dry, opening stomata only in the **cool night** dramatically reduces water loss. Students often wrongly pick behavioural because 'at night' sounds like nocturnal animals — plants do not choose actions, so pore timing is physiological.",
        hints: [
          "Is opening and closing tiny pores an animal action, a body shape, or a process inside the plant?",
          "Compare how quickly water evaporates at 42 °C in midday sun versus in cool desert night air.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question:
          "In Antarctica, scientists record an outside air temperature of **−34 °C** while the centre of a dense emperor penguin huddle reaches **+22 °C**. What is the temperature difference between the outside air and the centre of the huddle?",
        options: ["56 °C", "12 °C", "−12 °C", "46 °C"],
        answerIndex: 0,
        explanation:
          "From −34 °C up to 0 °C is a rise of 34 °C, and from 0 °C up to +22 °C is another 22 °C, giving {{22 - (-34) = 22 + 34 = 56}} °C. The most common exam slip is ignoring the negative sign and doing {{34 - 22 = 12}} °C, or writing −12 °C, instead of adding the distances on both sides of zero.",
        hints: [
          "Picture a thermometer: how many degrees is it from −34 °C up to 0 °C?",
          "Now add the extra 22 °C above zero: 22 − (−34) = 22 + 34.",
        ],
        strategy: "Use figures from the source",
      },
    ],
  },

  // ============================ PAPER 3 ====================================
  {
    id: "adaptations-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        id: "adaptations-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polar-adaptations",
        question: "Which of these animals lives in the Arctic, not in Antarctica?",
        options: ["Emperor penguin", "Polar bear", "Leopard seal", "Adélie penguin"],
        answerIndex: 1,
        explanation:
          "**Polar bears** live only in the Arctic. Penguins (apart from the Galápagos penguin on the Equator) and leopard seals are Southern Hemisphere animals. A handy memory hook: 'polar bears and penguins never meet'.",
        hints: ["Penguins are Southern Hemisphere birds."],
      },
      {
        id: "adaptations-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "desert-adaptations",
        question: "A fennec fox has fur on the soles of its feet. How does this help?",
        options: [
          "It helps it swim",
          "It stores fat",
          "It helps it climb trees",
          "It protects its feet from burning-hot sand and helps it grip loose sand",
        ],
        answerIndex: 3,
        explanation:
          "Desert sand can get far hotter than the air in the midday sun. Furry soles **insulate** the fennec fox's feet from the heat and help it move on loose sand.",
        hints: ["What is the ground like in the Sahara?"],
      },
      {
        id: "adaptations-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "what-is-adaptation",
        question: "Which of these is a **behavioural** adaptation?",
        options: [
          "Emperor penguins huddling together in winter",
          "A polar bear's thick layer of blubber",
          "A cactus's spines",
          "A kangaroo rat producing very concentrated urine",
        ],
        answerIndex: 0,
        explanation:
          "Huddling is something penguins **do**, so it is behavioural. Blubber and spines are body parts (structural); concentrated urine is a body process (physiological).",
        hints: ["Behavioural = an action."],
      },
      {
        id: "adaptations-m3-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mountain-adaptations",
        question: "As you climb a mountain, how does the air temperature usually change?",
        options: [
          "It rises, because you are closer to the Sun",
          "It stays the same",
          "It falls, by roughly 6.5 °C for every 1,000 m",
          "It falls by about 1 °C for every 10 m",
        ],
        answerIndex: 2,
        explanation:
          "Temperature usually falls by about **6.5 °C per 1,000 m** of height (the lapse rate), because the air is heated mainly from the ground below, and air that rises expands and cools; thinner air higher up also holds less heat. Being 'closer to the Sun' makes no difference — a few kilometres is nothing compared with the 150 million km to the Sun. 1 °C per 10 m would be 100 °C per km — far too much.",
        hints: ["Why is there snow on high mountains even near the equator?"],
      },
      {
        id: "adaptations-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question: "Which pair of camel features **both** protect it during sandstorms?",
        options: [
          "Long double eyelashes and nostrils it can close",
          "A fatty hump and wide, padded feet",
          "Thick fur on its back and very concentrated urine",
          "Wide, padded feet and a body temperature that can rise during the day",
        ],
        answerIndex: 0,
        explanation:
          "**Long double eyelashes** keep blowing sand out of the eyes, and **closable nostrils** stop sand being breathed in. The hump is an energy store, the feet stop it sinking into sand, and concentrated urine and a rising body temperature save water — useful, but not for sandstorms.",
        hints: [
          "In a sandstorm, which parts of the body need protecting?",
          "Both features in the pair must be about keeping sand out.",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question: "Polar bears have small ears and a short tail. Why does this help in the Arctic?",
        options: [
          "Small ears help them hear seals under the ice",
          "Small body parts that stick out have little surface area, so less heat is lost and there is less risk of frostbite",
          "A short tail makes them faster swimmers than seals",
          "Small ears and tail are easier to camouflage",
        ],
        answerIndex: 1,
        explanation:
          "Ears and tails stick out from the body and have a large surface compared with their volume, so they lose heat quickly and can freeze. Keeping them **small** reduces heat loss. Hearing and camouflage are not the reason small ears help in the cold.",
        hints: [
          "Where does an animal lose heat from?",
          "Compare a fennec fox's ears with a polar bear's.",
        ],
      },
      {
        id: "adaptations-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question: "A snow leopard's paws are wide and covered in fur. How does this help it?",
        options: [
          "The paws keep it cool in summer",
          "The paws store fat",
          "The paws help it dig burrows in solid rock",
          "They spread its weight so it sinks less into soft snow, and the fur insulates against cold ground",
        ],
        answerIndex: 3,
        explanation:
          "Wide paws act like **snowshoes**: the same weight is spread over a bigger area, so the leopard sinks less into deep snow. Fur on the paws insulates them from the snow and rock. A polar bear's large paws work the same way on ice and snow.",
        hints: ["Why do people wear snowshoes?", "Spreading the same weight over a bigger area means less pressure on the snow."],
      },
      {
        id: "adaptations-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        diagram: CACTUS,
        question: "Label **C** shows the cactus's wide, shallow roots. Why are they useful in a hot desert?",
        options: [
          "They reach water stored deep underground",
          "They anchor the cactus against hurricanes",
          "When rare rain falls, they quickly soak up water over a wide area before it evaporates or drains away",
          "They store fat for the dry season",
        ],
        answerIndex: 2,
        explanation:
          "Desert rain is rare and often comes in short bursts. Roots spread widely **just below the surface** can absorb as much as possible before the hot sun evaporates it. Reaching deep water is the job of a long tap root (label D), not the shallow roots.",
        hints: [
          "How long does rainwater stay near the surface of hot sand?",
          "Shallow and wide = fast and over a big area.",
        ],
        strategy: "Read the key first",
      },
      {
        id: "adaptations-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question: "How does a male emperor penguin keep its egg warm through the Antarctic winter?",
        options: [
          "It buries the egg in deep snow",
          "It builds a nest of moss and stones",
          "It leaves the egg in a burrow",
          "It balances the egg on its feet, covered by a warm fold of skin called a brood pouch",
        ],
        answerIndex: 3,
        explanation:
          "There are no nest materials on the sea ice, and an egg left on the ice would freeze within minutes. The male **balances the egg on his feet** under a feathered fold of skin (the **brood pouch**) for around two months, going without food and huddling with other males.",
        hints: [
          "Emperor penguins breed on bare sea ice — what is there to build a nest with?",
          "The egg must never touch the ice.",
        ],
      },
      {
        id: "adaptations-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question: "What happens in a lowland visitor's body as they acclimatise to high altitude over days and weeks?",
        options: [
          "Breathing becomes faster and deeper, and the body makes more red blood cells to carry oxygen",
          "The lungs shrink to save energy",
          "The heart slows down from the first hour",
          "The blood loses red blood cells to become thinner",
        ],
        answerIndex: 0,
        explanation:
          "To get more oxygen from thin air the body **breathes faster and deeper**, and over days to weeks it makes **more red blood cells**, which carry oxygen. In fact the heart usually beats *faster* at first, not slower.",
        hints: [
          "Which blood cells carry oxygen?",
          "If each breath holds less oxygen, what could the body do to compensate?",
        ],
      },
      {
        id: "adaptations-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question: "Apart from losing heat, the fennec fox's huge ears also help it to…",
        options: [
          "store water",
          "collect dew from the air",
          "hear prey such as insects moving under the sand at night",
          "shade its back from the midday sun",
        ],
        answerIndex: 2,
        explanation:
          "Large ears gather more sound, so the fennec fox can **hear prey** like insects and small rodents moving under the sand when it hunts at night. Ears are thin flaps of skin — they cannot store water — and by day the fox rests in its burrow rather than relying on its ears for shade.",
        hints: ["Ears are for hearing as well as cooling.", "Bigger ears collect more sound. When and what does the fennec fox hunt?"],
      },
      {
        id: "adaptations-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question: "Arctic poppy flowers turn to follow the Sun across the sky. What is the most likely benefit?",
        options: [
          "It helps the flower avoid being buried by snow",
          "The dish-shaped flower focuses sunlight, warming its centre — attracting insects and helping seeds develop in the short summer",
          "It hides the flower from grazing caribou",
          "It reduces water loss in the dry air",
        ],
        answerIndex: 1,
        explanation:
          "By tracking the Sun, the bowl-shaped flower stays **warmer** than the air around it. Insects come to bask in the warmth and pollinate it, and the warmth speeds up seed development — vital when the growing season lasts only a couple of months.",
        hints: [
          "What is in short supply for a tundra plant in summer — warmth or water?",
          "Insects in the Arctic like to warm up too.",
        ],
      },
      {
        id: "adaptations-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "what-is-adaptation",
        question: "A newly discovered mammal lives on cold, windy mountain slopes above 4,000 m. Which set of features would you predict it has?",
        options: [
          "Large ears, thin fur and a nocturnal lifestyle",
          "Spines, a waxy skin and a water-storing body",
          "Bare skin, long thin legs and lots of sweating",
          "Small ears, thick dense fur, and large lungs and heart",
        ],
        answerIndex: 3,
        explanation:
          "Match each feature to the challenges: **cold and wind** → small ears (less surface to lose heat) and thick dense fur (traps insulating air); **thin air** → large lungs and heart to take in and move oxygen. Large ears and thin fur suit a hot desert; spines and a waxy skin are plant features for drought.",
        hints: [
          "List the challenges first: what is the weather like, and what is the air like?",
          "Pick the set where every feature fits the challenges.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        diagram: CACTUS,
        question: "This cactus has both wide, shallow roots (C) and one long, deep root (D). What is the advantage of having both?",
        options: [
          "The deep root collects rain at the surface, while the shallow roots reach water deep underground",
          "Having two kinds of root lets the cactus store fat",
          "The shallow roots grab brief rain at the surface; the deep root reaches water held lower down when the surface is dry",
          "Both kinds of root are only for anchoring the cactus",
        ],
        answerIndex: 2,
        explanation:
          "The two root systems tap **two different water sources**: shallow roots catch short bursts of rain before it evaporates, and the long tap root reaches moisture deeper in the ground that lasts long after the surface has dried (and also helps anchor the plant). Saying the deep root collects surface rain has them the wrong way round — a root deep underground cannot catch rain at the surface.",
        hints: [
          "Where is water found just after rain? Where is it found weeks later?",
          "Match each root to the water it can reach.",
        ],
        strategy: "Read the key first",
      },
      {
        id: "adaptations-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question: "Arjun says: 'Penguins don't get cold because they're used to it.' Which is the best correction?",
        options: [
          "Penguins do lose heat; they survive because dense feathers, fat, huddling and reduced blood flow to their feet all cut heat loss",
          "Penguins are cold-blooded, so they don't need to stay warm",
          "Penguins hibernate through the winter",
          "Antarctica is not actually very cold",
        ],
        answerIndex: 0,
        explanation:
          "Penguins are **warm-blooded** birds that must keep their bodies warm, so they *do* face heat loss. Being 'used to it' explains nothing. They survive because of structural (dense overlapping feathers, fat), behavioural (huddling) and physiological (reduced blood flow to the feet) adaptations. Emperors breed through the winter — the opposite of hibernating.",
        hints: [
          "Are birds warm-blooded or cold-blooded?",
          "A good correction names the real adaptations that stop heat loss.",
        ],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "Why do geographers classify **Antarctica** as the world's largest desert even though it is covered by a huge ice sheet?",
        options: [
          "Antarctica has daytime temperatures above 40 °C during its summer",
          "A desert is defined by very low precipitation (rainfall or snowfall), not by heat",
          "Antarctica has large areas of wind-blown sand beneath the snow",
          "No plants or animals can survive anywhere in Antarctica",
        ],
        answerIndex: 1,
        explanation:
          "Geographers define a desert by **very low precipitation** (under 250 mm a year), not by heat — so cold regions like the Gobi and ice-covered Antarctica are deserts too. The classic misconception is assuming 'all deserts are hot and sandy'. Antarctica is also home to penguins, seals and coastal marine life.",
        hints: [
          "What single climate measurement defines a desert — temperature or precipitation?",
          "Does the cold interior of Antarctica receive much snowfall each year?",
        ],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "A **yak** has very few sweat glands compared with lowland cattle. How does this feature affect the yak?",
        options: [
          "It lets the yak survive for months without drinking water in hot deserts",
          "It increases the amount of oxygen the yak's blood can carry",
          "It stops snow sticking to the yak's broad hooves on steep slopes",
          "It helps the yak hold on to body heat on the freezing Tibetan Plateau, so it struggles in warm lowland weather",
        ],
        answerIndex: 3,
        explanation:
          "Having **very few sweat glands** reduces heat and moisture loss through sweating, helping the yak conserve warmth at freezing high altitudes above 4,000 m — which is also why yaks overheat and struggle in warm lowland climates. Students sometimes confuse holding heat with carrying oxygen; oxygen uptake is handled by the yak's large lungs, heart and efficient blood.",
        hints: [
          "Why do mammals sweat when they get hot?",
          "If a yak barely sweats, is that helpful in freezing mountains or in a warm lowland?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "Why does a decline in Antarctic **sea ice** threaten **Adélie penguins**, **leopard seals** and **whales**?",
        options: [
          "Whales need flat sea ice to walk on when hunting penguins",
          "Sea ice is the main source of fresh drinking water for leopard seals",
          "Young krill feed on and under sea ice, so losing sea ice harms krill and cuts food supplies all the way up the food chain",
          "Without sea ice, polar bears can swim south to Antarctica to hunt penguins",
        ],
        answerIndex: 2,
        explanation:
          "**Krill** form the foundation of many Antarctic food chains, and young krill feed where sea ice forms. Losing sea ice lowers krill numbers, starving penguins, seals, fish and whales further up the chain. Saying polar bears would swim to Antarctica is a classic geography trap — polar bears live only in the Arctic.",
        hints: [
          "Look at the base of the Antarctic food chain: phytoplankton → krill → penguin → leopard seal → orca.",
          "Which key prey animal relies on sea ice while young?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question:
          "If the air temperature at **sea level (0 m)** is **28 °C** and temperature falls by about **6.5 °C** for every **1,000 m** climbed, what temperature would you estimate at **5,000 m**?",
        options: ["−4.5 °C", "4.5 °C", "32.5 °C", "−11.0 °C"],
        answerIndex: 0,
        explanation:
          "Climbing 5,000 m is 5 lots of 1,000 m, so the temperature drop is {{5 * 6.5 = 32.5}} °C. Subtracting from 28 °C gives {{28 - 32.5 = -4.5}} °C. The biggest exam trap is dropping the minus sign to get **4.5 °C**, or giving the temperature drop (**32.5 °C**) instead of subtracting it from 28 °C.",
        hints: [
          "First find the total drop: 5 × 6.5 °C.",
          "Now calculate 28 − 32.5 — watch carefully for the minus sign!",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "what-is-adaptation",
        question:
          "Late-summer Arctic sea ice has shrunk greatly since satellite records began in **1979**, forcing polar bears to fast longer on land. Why can polar bears not simply evolve new land-hunting adaptations within two or three decades?",
        options: [
          "Polar bears are already fully evolved and can never change again",
          "Natural selection works slowly over many generations by filtering inherited variation, so rapid environmental change outpaces evolution",
          "Adaptations can only happen in hot deserts, not in polar regions",
          "Individual polar bears refuse to try hunting on land during summer",
        ],
        answerIndex: 1,
        explanation:
          "True **adaptations** are inherited and build up through **natural selection** over many generations — hundreds or thousands of years — as individuals with helpful variation survive and breed more. When sea ice vanishes within a few decades, evolution cannot keep pace. Claiming bears 'refuse to try' repeats the misconception that animals can choose to adapt.",
        hints: [
          "How long does natural selection take to reshape a slow-breeding mammal?",
          "Remember: an individual animal cannot decide to evolve new body features during its lifetime.",
        ],
        strategy: "Spot the misconception",
      },
    ],
  },

  // ============================ PAPER 4 ====================================
  {
    id: "adaptations-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        id: "adaptations-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "desert-adaptations",
        question:
          "What is the maximum annual rainfall that defines a **hot desert** such as the Sahara, Namib or Sonoran?",
        options: [
          "Less than 1,000 mm a year",
          "Less than 500 mm a year",
          "Less than 250 mm a year",
          "Exactly 0 mm a year",
        ],
        answerIndex: 2,
        explanation:
          "Hot deserts receive **less than 250 mm of rain a year**. Saying 'exactly 0 mm' is a common myth — deserts do receive rare bursts of rain, which is why cacti have wide shallow roots and ephemeral seeds can trigger desert blooms.",
        hints: ["Remember the key figure for desert rainfall — it is well below half a metre, but not zero."],
      },
      {
        id: "adaptations-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polar-adaptations",
        question: "What is the key geographical difference between the **Arctic** and **Antarctica**?",
        options: [
          "The Arctic is a frozen ocean surrounded by land; Antarctica is a continent buried under an ice sheet",
          "The Arctic is a mountain continent; Antarctica is a frozen ocean with no land",
          "The Arctic is always colder than Antarctica because it is at the top of the map",
          "Both the Arctic and Antarctica are frozen oceans with no land underneath",
        ],
        answerIndex: 0,
        explanation:
          "The **Arctic** is a frozen ocean surrounded by land, whereas **Antarctica** is a landmass (continent) covered by a vast ice sheet — which helps make Antarctica colder still than the Arctic. Students frequently swap the two poles.",
        hints: ["Think of the South Pole sitting on thick ice over rock, and the North Pole floating on sea ice."],
      },
      {
        id: "adaptations-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mountain-adaptations",
        question:
          "What term describes the condition where **too little oxygen** reaches the body's tissues in the thin air of high mountains?",
        options: ["Transpiration", "Permafrost", "Insulation", "Hypoxia"],
        answerIndex: 3,
        explanation:
          "**Hypoxia** means too little oxygen reaching the body's tissues, caused by low air pressure at high altitude. Transpiration is water loss from plants, permafrost is permanently frozen ground, and insulation slows heat loss.",
        hints: ["It starts with 'hypo-' (meaning 'too low' or 'under') and links to oxygen."],
      },
      {
        id: "adaptations-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "what-is-adaptation",
        question:
          "In the memory aid **'Has, Does, Inside'** for the three types of adaptation, what does **'Inside'** represent?",
        options: [
          "Structural adaptations — body parts hidden under fur",
          "Physiological adaptations — processes happening inside an organism's body",
          "Behavioural adaptations — animals sheltering inside burrows",
          "Acclimatisation — staying inside heated buildings in winter",
        ],
        answerIndex: 1,
        explanation:
          "**Has** = structural (what it has), **Does** = behavioural (what it does), and **Inside** = **physiological** (internal body processes such as concentrated urine or counter-current heat exchange). A common trap is linking 'inside' to sheltering inside a burrow — burrowing is an action, so it is behavioural.",
        hints: ["Match the three types: structural = has, behavioural = does, so the third type = inside."],
      },
      {
        id: "adaptations-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polar-adaptations",
        question:
          "Where and when was Earth's lowest reliably measured air temperature (**−89.2 °C**) recorded?",
        options: [
          "Mount Everest summit in 1953",
          "The Arctic Ocean near the North Pole in 1979",
          "Vostok Station in Antarctica in 1983",
          "The Gobi Desert in Mongolia in 1995",
        ],
        answerIndex: 2,
        explanation:
          "The lowest reliably measured temperature on Earth, **−89.2 °C**, was recorded at **Vostok Station in Antarctica in 1983**. Antarctica is significantly colder than the Arctic, where winters typically fall below −30 °C.",
        hints: ["Antarctica is colder than the Arctic — look for the Antarctic research station."],
      },
      {
        id: "adaptations-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "A **saguaro cactus** in the Sonoran Desert has a **pleated (ribbed) stem** shaped like an accordion. How does this help it survive?",
        options: [
          "The pleats let the fleshy stem expand to store hundreds of litres of water after rain and shrink as it uses it",
          "The pleats catch wind-blown seeds so new cacti can sprout on the stem",
          "The pleats let the stem bend flat onto the sand during heatwaves",
          "The pleats act like gills that breathe oxygen out of hot sand",
        ],
        answerIndex: 0,
        explanation:
          "Like an accordion, a saguaro's **pleated stem** swells outward without splitting when wide shallow roots soak up sudden rain — a large saguaro can take up **hundreds of litres** — and folds back in during drought. The ribs also help shade parts of the stem. Thinking the stem bends flat or breathes sand confuses plant stems with animal adaptations.",
        hints: [
          "Think about what happens to an accordion when you pull it open and push it shut.",
          "How does a cactus cope with soaking up hundreds of litres after a sudden downpour?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "A polar bear's huge paws (up to about **30 cm** across) spread its weight on thin sea ice. What **other** important job do these huge paws perform?",
        options: [
          "They radiate excess body heat into the icy air like a fennec fox's ears",
          "They dig deep tunnels into solid permafrost to hibernate all winter",
          "They trap sunlight and funnel it down to the bear's black skin",
          "They act as powerful paddles for swimming, while rough pads and short strong claws grip the ice",
        ],
        answerIndex: 3,
        explanation:
          "Polar bears swim between ice floes, so huge paws double as **swimming paddles** as well as snowshoes on thin ice, while rough pads and short strong claws provide **grip**. Radiating heat is the opposite of what an Arctic mammal needs, and permafrost cannot be dug into like loose sand.",
        hints: [
          "Polar bears live on a frozen ocean with patches of open sea — how do they cross water?",
          "Look at the pads and claws on the underside of the paw too.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Air pressure at sea level (Singapore, 0 m) is 100%, at **5,500 m** it is about 50%, and on **Mount Everest (8,849 m)** it is about 33%. Roughly what percentage of sea-level air pressure do people living in **La Paz, Bolivia (about 3,600 m)** experience?",
        options: ["About 95%", "About 65%", "About 33%", "About 21%"],
        answerIndex: 1,
        explanation:
          "At about **3,600 m** in **La Paz, Bolivia**, air pressure is roughly **65%** of sea-level pressure — sitting cleanly between 100% (0 m) and 50% (5,500 m). A classic trap is picking **21%**: 21% is the *percentage of oxygen* in the air at every altitude, not the air pressure in La Paz.",
        hints: [
          "3,600 m lies between sea level (100%) and 5,500 m (50%).",
          "Don't confuse air pressure with the 21% oxygen share in air!",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "Desert adaptations usually do one of three jobs: **get**, **store** or **save** water/energy. Which example specifically does the job of **saving** water?",
        options: [
          "A cactus's wide, shallow roots spreading just under the desert soil",
          "A camel's hump storing fat for long journeys",
          "A camel producing very dry dung and a kangaroo rat making very concentrated urine",
          "A kangaroo rat obtaining moisture from dry seeds",
        ],
        answerIndex: 2,
        explanation:
          "Very **dry dung** and **very concentrated urine** stop precious water leaving the body in waste — so they **save** water. Wide shallow roots and getting water from seeds are **getting** water, while fat in the camel's hump is **storing** energy. Mixing up 'get', 'store' and 'save' is a common mistake when organising desert exam answers.",
        hints: [
          "Sort each choice into 'getting', 'storing' or 'preventing water from escaping'.",
          "Which one cuts the water lost from the animal's body?",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question:
          "A scientist working in the Arctic wears a thick padded **parka** and lives in a heated research station. Why is the parka **not** a biological adaptation?",
        options: [
          "It is a learned technological solution made during a lifetime, not an inherited feature passed down through genes",
          "It does not actually trap still air or slow down heat loss",
          "Humans are unable to feel cold once they arrive in polar regions",
          "Only animals, and never humans, can show biological adaptations",
        ],
        answerIndex: 0,
        explanation:
          "A **biological adaptation** must be **inherited** and built up over many generations by natural selection. A parka works on the same physics (trapping insulating air) as fur, but it is a **learned, technological solution** that humans can invent or change immediately. Claiming humans never show biological adaptations is false — Tibetan and Andean high-altitude traits are inherited.",
        hints: [
          "Check the key word in the definition of an adaptation: is a coat passed on in genes?",
          "Can humans have genuine inherited adaptations in other environments, such as high mountains?",
        ],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "When sleeping in sub-zero tundra winds, an **Arctic fox** curls into a tight ball and wraps its thick, bushy tail over its face. Which type of adaptation is this action?",
        options: [
          "Physiological, because blood warms the nose automatically",
          "Structural, because the tail is covered in thick fur",
          "Acclimatisation, because the fox only does it for one week each year",
          "Behavioural, because curling up and covering its face with its tail is something the fox does to cut heat loss",
        ],
        answerIndex: 3,
        explanation:
          "The thick bushy tail itself is a structural feature, but **curling up and wrapping it over the face** is an **action** — something the fox *does* — so it is a **behavioural** adaptation. Students often pick structural whenever a body part (like a tail) is mentioned, forgetting to check whether the question focuses on the *action*.",
        hints: [
          "Focus on the verb: 'curls up and wraps'. Is that what the fox *has* or what it *does*?",
          "Use 'Has, Does, Inside' to separate structural from behavioural.",
        ],
        strategy: "Use the command word",
      },
      {
        id: "adaptations-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "How do inherited high-altitude traits in **Andean peoples** (such as the Quechua and Aymara) typically differ from those in many **Tibetan and Sherpa** peoples?",
        options: [
          "Andean peoples cannot live above 2,500 m, whereas Tibetan peoples can",
          "Andean peoples tend to have more haemoglobin and larger chests and lungs, whereas Tibetans and Sherpa tend to breathe more with good blood flow without a big jump in red blood cells",
          "Andean peoples only acclimatise temporarily, whereas Tibetans have inherited traits",
          "Tibetan peoples breathe pure nitrogen instead of oxygen at high altitude",
        ],
        answerIndex: 1,
        explanation:
          "Both populations show genuine **inherited** adaptations developed over thousands of years, but they solved thin air in different ways: **Andean peoples** tend to have **more haemoglobin** and **larger chests and lungs**, while **Tibetans and Sherpa** tend to breathe more and have good blood flow *without* a big rise in red blood cells. Thinking only one group has inherited adaptations is a common misconception.",
        hints: [
          "Both groups have lived at high altitude for thousands of years — did both evolve the exact same mechanism?",
          "Recall which group relies more on higher haemoglobin and larger chests, and which avoids thick red-cell surges.",
        ],
        strategy: "Compare and contrast",
      },
      {
        id: "adaptations-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "In the **Namib Desert**, fog-basking beetles collect tiny water droplets from sea fog on their **bumpy backs** and **tilt their bodies** so water runs down to their mouths. Which pair of adaptation types does this show?",
        options: [
          "Structural (bumpy back) and behavioural (tilting its body to drink the water)",
          "Physiological (bumpy back) and structural (tilting its body)",
          "Behavioural only, because collecting fog involves no special body features",
          "Structural only, because insects do not show behavioural adaptations",
        ],
        answerIndex: 0,
        explanation:
          "The **bumpy back** is a physical body feature (**structural**), while **tilting its body** into the fog so droplets roll to its mouth is an action (**behavioural**). Engineers have even studied these beetles to design fog-harvesting surfaces. Thinking insects cannot have behavioural adaptations is wrong — any survival action counts as behavioural.",
        hints: [
          "Split the sentence into two parts: what the beetle *has*, and what the beetle *does*.",
          "Bumpy back = body feature; tilting forward = action.",
        ],
        strategy: "Use the command word",
      },
      {
        id: "adaptations-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "Tundra plants such as **Arctic willow** and **Arctic poppy** must sprout, flower and set seed very quickly during the brief Arctic summer. Roughly how long is their growing season?",
        options: [
          "About 5 to 10 days",
          "About 180 to 200 days",
          "About 50 to 60 days",
          "All 365 days of the year",
        ],
        answerIndex: 2,
        explanation:
          "The Arctic tundra has a very short growing season of only about **50 to 60 days** before freezing winter darkness returns, so tundra plants must flower and produce seeds rapidly. Six months (180–200 days) is far too long for the tundra, while 5–10 days is too brief even for fast-flowering Arctic plants.",
        hints: [
          "It lasts roughly two months.",
          "Convert two months into days.",
        ],
      },
      {
        id: "adaptations-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Why do experienced mountaineers follow the rule **'climb high, sleep low'** when trekking above 2,500 m?",
        options: [
          "Air at night contains a lower percentage of oxygen than daytime air",
          "Sleeping lower down lets climbers skip rest days and reach the summit twice as fast",
          "Descending at night keeps climbers warm enough to melt snow for drinking",
          "Climbing higher by day triggers acclimatisation, while sleeping lower gives the body more oxygen overnight and lowers the risk of altitude sickness",
        ],
        answerIndex: 3,
        explanation:
          "Spending part of the day higher up nudges the body to **acclimatise** (faster breathing, making extra red blood cells), while **sleeping lower** reduces stress from thin air and helps prevent **altitude sickness**. Claiming oxygen percentage drops at night is false — air remains about 21% oxygen day and night.",
        hints: [
          "How does exposing your body gently to thin air help, without keeping it under severe low-oxygen stress all night?",
          "Remember that altitude sickness often worsens during sleep at too high an elevation.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question:
          "Although Sahara daytime temperatures can exceed **40 °C**, desert nights are often surprisingly cold. Why does the temperature drop so steeply after sunset?",
        options: [
          "Cold winds blow directly from Antarctica into the Sahara every evening",
          "Clear, cloudless desert skies allow heat from the ground to escape rapidly at night",
          "Desert sand absorbs heat from the air and turns it into ice overnight",
          "Cacti absorb all the warmth from the night air when they open their stomata",
        ],
        answerIndex: 1,
        explanation:
          "Hot deserts have very dry air and **clear skies** with few clouds to act like a blanket, so heat built up during the sunny day escapes rapidly after sunset. This big day–night temperature swing explains why camels can safely cool down overnight and why desert mammals like the fennec fox still need insulating fur.",
        hints: [
          "Think about how clouds act like a blanket trapping warmth at night in humid places.",
          "Hot deserts have very little rain — what are their skies usually like?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question:
          "You may read online that polar bear guard hairs act like **fibre-optic cables**, piping sunlight down to warm the bear's black skin. What did scientists find when they tested this claim?",
        options: [
          "The fibre-optic claim does not seem to be true; the bear stays warm because dense fur traps air and thick blubber insulates it",
          "It is completely true and provides 90% of a polar bear's winter warmth",
          "It only works in Antarctica where sunlight is stronger than in the Arctic",
          "It proves polar bears have white skin rather than black skin underneath",
        ],
        answerIndex: 0,
        explanation:
          "Scientists tested the popular **fibre-optic cable** idea and found it **does not seem to be true** — besides, Arctic winters have months of darkness! What really keeps a polar bear warm is **insulation**: dense underfur and guard hairs trapping still air, plus thick **blubber** up to about 10 cm under its black skin.",
        hints: [
          "Remember Arctic winters have months of darkness — could sunlight be a bear's main winter heater?",
          "Look for the explanation that relies on insulation rather than fibre-optic myths.",
        ],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "what-is-adaptation",
        question:
          "In a Geography test, Leo writes: *'A polar bear has thick blubber to keep warm.'* Why would an examiner award fewer marks than for a full explanation?",
        options: [
          "Because blubber is a behavioural adaptation rather than a structural one",
          "Because polar bears have fur instead of blubber",
          "Because blubber is only used for camouflage on sea ice",
          "Because 'to keep warm' states no mechanism — he needs to explain that fat is a poor conductor of heat that insulates and slows heat loss in freezing Arctic air and water",
        ],
        answerIndex: 3,
        explanation:
          "Examiners look for the full chain: **feature → how it works → challenge → survival**. Writing just 'to keep warm' misses *how* blubber works (fat conducts heat poorly, forming an insulating layer that slows heat loss from the body into sub-zero Arctic air and icy water, while also storing energy).",
        hints: [
          "Check the exam chain: feature → how it works → challenge → survival.",
          "Which vital middle link is missing from 'has thick blubber to keep warm'?",
        ],
        strategy: "Use the command word",
      },
      {
        id: "adaptations-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question:
          "A hiker begins at a mountain camp at **1,500 m** where the temperature is **15 °C** and climbs to a ridge at **4,500 m**. Using a lapse rate of **6.5 °C per 1,000 m**, what is the estimated temperature on the ridge?",
        options: ["−14.25 °C", "4.5 °C", "−4.5 °C", "34.5 °C"],
        answerIndex: 2,
        explanation:
          "Height climbed = {{4500 - 1500 = 3000}} m (3 lots of 1,000 m). Temperature drop = {{3 * 6.5 = 19.5}} °C. Ridge temperature = {{15 - 19.5 = -4.5}} °C. Watch out for three classic traps: **−14.25 °C** uses the full 4,500 m instead of the 3,000 m climbed; **4.5 °C** drops the minus sign; **34.5 °C** adds instead of subtracting.",
        hints: [
          "Find the height climbed first: 4,500 − 1,500.",
          "Multiply the number of 1,000 m steps by 6.5 °C, then subtract from 15 °C — keep the minus sign!",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question:
          "Consider the Antarctic food chain: **phytoplankton → krill → Adélie penguin → leopard seal → orca**. Which statement about krill and **crabeater seals** is accurate?",
        options: [
          "Krill are producers that photosynthesise, and crabeater seals hunt crabs on the sea floor",
          "Krill are small shrimp-like consumers that graze on phytoplankton, and despite their name crabeater seals eat mostly krill, not crabs",
          "Krill are top predators above orcas, and crabeater seals eat only Adélie penguins",
          "Krill live only in the Arctic Ocean alongside polar bears",
        ],
        answerIndex: 1,
        explanation:
          "**Krill** (shrimp-like crustaceans about 5–6 cm long) are **consumers** that graze on tiny photosynthetic algae (**phytoplankton**), and **crabeater seals** are famously misnamed — they eat mostly **krill**, not crabs. Calling krill 'producers' confuses them with phytoplankton at the start of the chain.",
        hints: [
          "Remember: phytoplankton photosynthesise; krill eat phytoplankton.",
          "Don't be fooled by the literal word 'crabeater' in the seal's name!",
        ],
        strategy: "Spot the misconception",
      },
    ],
  },

  // ============================ PAPER 5 ====================================
  {
    id: "adaptations-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "adaptations-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "what-is-adaptation",
        question:
          "During **natural selection**, what acts as the 'filter' that determines which inherited features become common in a population?",
        options: [
          "Individual animals deciding which features they want to grow",
          "The environment — individuals with helpful features are more likely to survive, breed and pass on their genes",
          "Sudden weather changes forcing every animal to change in one week",
          "Humans selecting which wild animals live in deserts and polar regions",
        ],
        answerIndex: 1,
        explanation:
          "In **natural selection**, the **environment** does the filtering: individuals naturally vary, and those with features that suit the challenges around them survive and reproduce more often, passing on those inherited traits. Thinking an individual animal decides to change is the commonest misconception.",
        hints: ["Remember: an animal never chooses to adapt — what makes some individuals survive better than others?"],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mountain-adaptations",
        question:
          "Above roughly what elevation does **altitude sickness** usually start to affect unacclimatised travellers who climb too fast?",
        options: ["Above about 250 m", "Above about 800 m", "Above about 8,000 m", "Above about 2,500 m"],
        answerIndex: 3,
        explanation:
          "**Altitude sickness** usually starts **above about 2,500 m** when travellers ascend too fast without giving their bodies time to acclimatise. 250 m and 800 m are low hills where air pressure is still close to sea level, whereas waiting until 8,000 m is far too high — serious altitude illness begins thousands of metres lower.",
        hints: ["Think of a medium-high mountain pass — roughly a quarter of the height of Everest."],
      },
      {
        id: "adaptations-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "desert-adaptations",
        question:
          "Since a cactus's leaves have been modified into hard spines, which part of the cactus carries out **photosynthesis**?",
        options: [
          "Its green stem",
          "Its wide, shallow roots underground",
          "Its waxy outer cuticle alone",
          "The tips of its woody spines",
        ],
        answerIndex: 0,
        explanation:
          "A cactus's **green stem** contains chlorophyll and performs **photosynthesis** in place of broad leaves, while spines cut water loss by transpiration. Roots underground receive no sunlight and cannot photosynthesise, and the waxy cuticle is a waterproof seal, not the photosynthetic tissue.",
        hints: ["What colour tells you a plant part contains chlorophyll for photosynthesis?"],
      },
      {
        id: "adaptations-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polar-adaptations",
        question:
          "For at least how long must soil and rock remain continuously frozen to be classed as **permafrost**?",
        options: [
          "At least two weeks during winter",
          "At least six months in a single year",
          "At least two years in a row",
          "At least one thousand years",
        ],
        answerIndex: 2,
        explanation:
          "**Permafrost** is defined as ground that stays frozen for **at least two years in a row**. Ground that freezes only in winter and thaws completely every summer is seasonal frost, not permafrost, and ground does not need to be frozen for a thousand years to count.",
        hints: ["It has to stay frozen right through summer into the following year and beyond."],
      },
      {
        id: "adaptations-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mountain-adaptations",
        question:
          "How does a **snow leopard's** pale, spotted coat help it survive on the mountains of Central and South Asia?",
        options: [
          "The dark spots absorb oxygen directly from thin mountain air",
          "It camouflages the leopard against rocky, snowy slopes so it can stalk prey unseen",
          "It warns predators like polar bears to stay away",
          "It reflects away all body heat during freezing mountain nights",
        ],
        answerIndex: 1,
        explanation:
          "A snow leopard's **pale, spotted coat** blends into steep rocky cliffs and patches of snow, providing **camouflage** as it stalks mountain prey. Polar bears live in the Arctic, not on Central Asian mountains, and fur does not absorb oxygen.",
        hints: ["Picture grey rocks scattered with snow — why would pale fur with dark spots help a hunter there?"],
      },
      {
        id: "adaptations-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "In addition to wide, padded feet, a dromedary camel has **long legs**. How do long legs help it cope with hot desert conditions?",
        options: [
          "They store extra fat alongside the hump",
          "They dig underground burrows to shelter from midday sun",
          "They sweep sand away from oasis pools before drinking",
          "They hold the camel's main body higher up, further away from the scorching hot sand",
        ],
        answerIndex: 3,
        explanation:
          "Desert sand baked by the sun gets far hotter than the air a metre or two above it, so **long legs** keep the camel's trunk high above the scorching ground (and allow cooler breezes to pass underneath). Students sometimes mix up camels with burrowing rodents like the kangaroo rat — camels are far too large to burrow.",
        hints: [
          "Where is the air hottest on a sunny desert afternoon — right against the sand or higher up?",
          "What does lifting the body further off the ground achieve?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "When **seals** swim in icy polar water, their bodies can **cut blood flow to the skin**. Which type of adaptation is this, and how does it help?",
        options: [
          "Structural — it thickens the seal's blubber layer immediately",
          "Behavioural — the seal chooses to swim near the surface where water is warmer",
          "Physiological — restricting warm blood near the icy surface reduces heat loss to the freezing sea",
          "Physiological — it stops oxygen reaching the seal's muscles while diving",
        ],
        answerIndex: 2,
        explanation:
          "Narrowing blood vessels near the skin is an internal body process (**physiological**). Keeping warm blood deeper in the core prevents freezing seawater carrying body heat away rapidly. A common slip is calling it structural — blubber is structural, whereas altering blood flow is physiological.",
        hints: [
          "Is changing blood flow inside blood vessels a body shape, an action, or an internal process?",
          "Why would sending less warm blood right next to icy water save warmth?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Alpine **cushion plants** often grow a **long anchoring root** on high mountains, whereas **Arctic tundra plants** grow **shallow roots**. Why do their root systems differ?",
        options: [
          "Cushion plants grow on loose rocky scree where a long root anchors them, whereas tundra plants are blocked by frozen permafrost close below the surface",
          "Tundra plants do not need water, whereas alpine cushion plants need as much water as tropical rainforest trees",
          "Mountain slopes have no wind, whereas tundra plains have steep rocky cliffs",
          "Tundra plants grow deep tap roots, while alpine cushion plants have no roots at all",
        ],
        answerIndex: 0,
        explanation:
          "On steep alpine slopes made of **loose scree**, a **long tap root** anchors cushion plants firmly against fierce winds and sliding stones. In the Arctic tundra, permanently frozen **permafrost** sits just beneath a thin summer-thawed layer, physically stopping roots from growing downward. Assuming all cold-climate plants have identical roots is a classic exam trap.",
        hints: [
          "What lies right beneath the surface in the Arctic tundra that stops roots growing deep?",
          "What kind of loose rocky ground do alpine cushion plants have to hold on to?",
        ],
        strategy: "Compare and contrast",
      },
      {
        id: "adaptations-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question:
          "At Singapore's **Gardens by the Bay**, dry-region plants such as **cacti, succulents and baobabs** are kept inside the cool, dry **Flower Dome** rather than planted outdoors. What does this demonstrate about adaptations?",
        options: [
          "Desert plants can live comfortably in any climate on Earth once planted",
          "Adaptations suit a specific environment, so features built for dry climates can be poorly suited to Singapore's humid, rainy outdoors",
          "Cacti quickly evolve broad rainforest leaves if moved to a tropical island",
          "Plants only show structural adaptations when grown inside glass domes",
        ],
        answerIndex: 1,
        explanation:
          "An adaptation helps an organism survive in **its own environment**, not everywhere. Cacti and succulents evolved to store and conserve water in dry climates, so Singapore's hot, humid outdoor rain does not match their inherited features. Thinking a moved cactus would quickly evolve broad leaves repeats the myth that individual organisms can adapt during their lifetime.",
        hints: [
          "Does an adaptation make an organism good at surviving *everywhere*, or in a specific habitat?",
          "Compare Singapore's rainy outdoor humidity with the dry regions where cacti evolved.",
        ],
        strategy: "Spot the misconception",
      },
      {
        id: "adaptations-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "Water escapes from desert plants and animals by **evaporation** through surfaces and pores. Under which weather conditions does evaporation happen **fastest**?",
        options: [
          "Cold, humid and completely still air",
          "Cool, damp air inside an underground burrow",
          "Cloudy, rainy and calm weather at night",
          "Hot, dry and windy air",
        ],
        answerIndex: 3,
        explanation:
          "Evaporation is fastest when air is **hot, dry and windy** — heat speeds up water molecules, dry air holds more vapour, and wind blows moist air away from the surface. That is why shrinking surfaces (spines), sealing them (wax), opening pores only at cool night, and sheltering in humid burrows all cut desert water loss.",
        hints: [
          "Think about what kind of day dries wet washing on a line the fastest.",
          "Combine temperature, moisture in the air, and air movement.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "What **behavioural** hunting adaptation makes the **polar bear** heavily dependent on Arctic **sea ice**?",
        options: [
          "Waiting quietly beside seals' breathing holes in the sea ice to catch them when they surface",
          "Diving deeper than orcas to catch krill on the ocean floor",
          "Chasing herds of caribou across frozen mountain ridges",
          "Huddling with thousands of other polar bears during winter blizzards",
        ],
        answerIndex: 0,
        explanation:
          "Polar bears hunt primarily by **waiting at seals' breathing holes** in the **sea ice** — a behavioural adaptation that links their survival tightly to sea-ice cover. Huddling in thousands is emperor penguins in Antarctica, not solitary polar bears, and krill-feeding food chains in this topic are Antarctic.",
        hints: [
          "What is a polar bear's main prey, and why must that prey come up to openings in the ice?",
          "Which option describes a real polar bear hunting action?",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Many endurance athletes travel to high-altitude towns such as **Iten in Kenya (about 2,400 m)** to train for several weeks before racing at sea level. Why does this improve performance?",
        options: [
          "Training for three weeks permanently changes the athletes' genes so their children inherit bigger lungs",
          "The thinner air at 2,400 m makes the percentage of oxygen in their lungs jump above 21%",
          "Their bodies acclimatise to thinner air by making extra red blood cells, which carry more oxygen when they race lower down",
          "Sleeping at 2,400 m lowers their red blood cell count so their blood becomes lighter",
        ],
        answerIndex: 2,
        explanation:
          "Over weeks at about 2,400 m, athletes **acclimatise** — their bodies produce **extra red blood cells** to cope with lower air pressure, temporarily boosting oxygen transport when they return to sea level. Thinking a few weeks of training changes genes confuses **acclimatisation** (temporary, non-inherited) with biological **adaptation** (inherited over generations).",
        hints: [
          "Is altitude training inherited adaptation or temporary acclimatisation?",
          "Which blood change happens over weeks at altitude that helps carry oxygen?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "The **Gobi** is a cold desert where winter temperatures fall below **−20 °C**. How is the two-humped **Bactrian camel** of the Gobi adapted differently from the Sahara's one-humped dromedary?",
        options: [
          "It stores liquid water inside both humps instead of fat",
          "It has no fur at all so sunlight warms its dark skin",
          "It hibernates under snowdrifts for the entire winter",
          "It grows a thick, shaggy winter coat to insulate it against freezing cold while still coping with drought",
        ],
        answerIndex: 3,
        explanation:
          "Both deserts are dry, so Bactrian camels still keep fat stores (in two humps), eyelashes and wide feet — but because Gobi winters plunge below −20 °C, Bactrian camels grow a **thick, shaggy winter coat** for insulation. Saying either hump stores liquid water falls straight into the classic camel myth.",
        hints: [
          "What extra challenge does a cold desert like the Gobi add compared with the Sahara?",
          "Which feature beats freezing temperatures without repeating the hump-stores-water myth?",
        ],
        strategy: "Compare and contrast",
      },
      {
        id: "adaptations-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "Krill are fished in the Southern Ocean for fish-farm feed and supplements, and an international commission (**CCAMLR**) sets catch limits. Why are these catch limits so important?",
        options: [
          "Krill are dangerous predators that attack penguins if not controlled",
          "Whales, crabeater seals, fish and penguins all depend on krill, so overfishing krill would ripple up and harm the whole Antarctic food web",
          "Krill produce permafrost when they die on the ocean floor",
          "Catching krill directly melts the Antarctic ice sheet",
        ],
        answerIndex: 1,
        explanation:
          "**Krill** sit near the base of Antarctic food chains, feeding whales, crabeater seals, fish and penguins (which in turn feed leopard seals and orcas). Without **CCAMLR** catch limits, heavy fishing could collapse food supplies for wildlife across the Southern Ocean. Calling krill 'predators' reverses their actual role as small phytoplankton grazers.",
        hints: [
          "How many different Antarctic animals rely on krill for food?",
          "Trace what happens up the food chain if too many krill are removed.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Mild altitude sickness causes headache, nausea and dizziness. Which dangerous **severe** forms of altitude sickness can be fatal if a climber does not descend?",
        options: [
          "Fluid on the lungs or swelling of the brain",
          "Severe sunburn and chapped lips from UV rays",
          "Temporary loss of fur and mild nosebleeds",
          "Instant freezing of red blood cells inside the heart",
        ],
        answerIndex: 0,
        explanation:
          "If early warning signs are ignored and a climber keeps ascending, **severe altitude sickness** can cause **fluid on the lungs** or **swelling of the brain**, both of which can kill rapidly unless the climber **goes down**. Sunburn is caused by intense UV sunlight at altitude, not by low oxygen.",
        hints: [
          "Severe altitude sickness affects two vital internal organs deprived of oxygen.",
          "Separate UV weather hazards from life-threatening low-oxygen illness.",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "what-is-adaptation",
        question:
          "A student models a large polar mammal as a **4 cm cube** (surface area = 96 cm², volume = 64 cm³). What is its **surface area ÷ volume**, and how does it compare with a **1 cm cube** (ratio = 6)?",
        options: [
          "24 — four times larger, meaning the larger body loses heat much faster",
          "0.67 — dividing volume by surface area shows smaller bodies keep heat better",
          "1.5 — four times smaller than the 1 cm cube, meaning the larger body loses heat much more slowly per unit of volume",
          "6 — changing cube size leaves the surface area to volume ratio unchanged",
        ],
        answerIndex: 2,
        explanation:
          "Surface area ÷ volume = {{96 / 64 = 1.5}}. Compared with 6 for a 1 cm cube, quadrupling the side length divides the ratio by 4 ({{6 / 4 = 1.5}}), showing why large, compact polar animals lose heat far more slowly relative to their volume. Getting **0.67** comes from dividing backwards ({{64 / 96}}), and **24** wrongly multiplies 6 by 4.",
        hints: [
          "Divide surface area (96) by volume (64) — do not flip them upside down!",
          "Compare your answer with 6: does a bigger animal have a smaller or larger ratio?",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question:
          "A kangaroo rat seals itself inside an underground burrow during the scorching desert day. Why does the air inside the burrow cut water loss **twice over**?",
        options: [
          "It is hotter and windier underground, so sweat dries instantly",
          "Rainwater constantly pools inside desert burrows for the rat to drink",
          "There is no oxygen inside the burrow, so the rat stops breathing all day",
          "The burrow air is both cooler (reducing overheating) and more humid (slowing water evaporation from skin and breath)",
        ],
        answerIndex: 3,
        explanation:
          "Underground burrows stay **cooler** than the 40+ °C desert surface and trap **more humid** air from the rat's own breath. Because evaporation slows in cool, humid, still air, the kangaroo rat loses far less moisture through its skin and breathing. Assuming desert burrows hold pools of rainwater ignores that hot deserts receive under 250 mm of rain a year.",
        hints: [
          "Think about the two features of air that slow evaporation: temperature and moisture level.",
          "What happens to moisture breathed out inside a plugged underground chamber?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question:
          "At **5,500 m** (just above Everest Base Camp), climbers feel exhausted even while walking slowly. Why does low air pressure directly drain a climber's physical energy?",
        options: [
          "Each breath brings in only about half the oxygen of sea level, leaving body cells short of the oxygen needed for respiration to release energy from food",
          "Low air pressure stops food being digested in the stomach altogether",
          "Gravity is twice as strong at 5,500 m, making backpacks weigh double",
          "Air at 5,500 m contains only about 10% oxygen instead of 21%",
        ],
        answerIndex: 0,
        explanation:
          "Every cell needs **oxygen** for **respiration** — the process that releases energy from food. At 5,500 m, air pressure is roughly **50%** of sea level, so each breath delivers only about half as many oxygen molecules, starving muscles of energy. Saying the air is '10% oxygen' repeats the percentage-vs-pressure myth.",
        hints: [
          "Why does every cell in your body need oxygen in the first place?",
          "Link 'half as many oxygen molecules per breath' to releasing energy from food.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question:
          "Heat always flows from warm to cold, so a polar bear in **−35 °C** air constantly risks cooling down. What physical property do the **still air trapped in its dense fur** and its **blubber fat** share?",
        options: [
          "Both generate brand-new heat using sunlight",
          "Both are poor conductors of heat, acting as insulation that slows heat flow out of the bear's body",
          "Both increase the bear's surface area so cold winds blow past faster",
          "Both are good conductors of heat that quickly warm up the surrounding snow",
        ],
        answerIndex: 1,
        explanation:
          "**Insulation** works because **still air** and **fat** are **poor conductors of heat**, dramatically slowing heat flow from the bear's warm core out into freezing air or icy water. Saying they are 'good conductors' is the exact opposite — a good conductor like metal drains heat away fast!",
        hints: [
          "Does an insulator let heat pass through easily, or block/slow heat moving through it?",
          "Check the difference between a poor conductor and a good conductor of heat.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "what-is-adaptation",
        question:
          "An exam question asks: *'Explain **two different** ways a polar bear is adapted to survive Arctic cold.'* Which student answer would lose marks for repeating the **same** idea twice?",
        options: [
          "1. Dense fur traps still air to insulate; 2. Small ears and a short tail cut surface area so less heat escapes",
          "1. Thick blubber slows heat loss in icy water; 2. Large compact body gives a low surface area to volume ratio",
          "1. A thick layer of blubber insulates the bear; 2. A thick layer of fat under the skin stops heat escaping",
          "1. Dense underfur traps warm air; 2. Blubber stores energy to refuel the body during lean months",
        ],
        answerIndex: 2,
        explanation:
          "**Blubber IS the thick layer of fat under the skin**, so writing blubber as point 1 and fat under the skin as point 2 repeats the exact same adaptation and forfeits the second set of marks! A common exam mistake is rewording one feature twice instead of picking two genuinely distinct adaptations (such as insulation + reduced surface area).",
        hints: [
          "Read each pair carefully — in one pair, both points name the very same layer in different words.",
          "What is blubber made of, and where is it located?",
        ],
        strategy: "Spot the misconception",
      },
    ],
  },

  // ============================ PAPER 6 ====================================
  {
    id: "adaptations-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "adaptations-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "desert-adaptations",
        question:
          "Which desert animal can reportedly drink **over 100 litres of water in about 10–15 minutes** after surviving a long dry crossing?",
        options: ["Kangaroo rat", "Fennec fox", "Namib fog-basking beetle", "Dromedary camel"],
        answerIndex: 3,
        explanation:
          "A **dromedary camel** can survive losing roughly a quarter of its body mass as water and then reportedly rehydrate by drinking **over 100 litres in about 10–15 minutes**. Kangaroo rats may never drink liquid water at all, and fennec foxes are tiny mammals weighing barely 1–1.5 kg.",
        hints: ["Think of a large mammal that weighs hundreds of kilograms — tiny animals could never hold 100 litres!"],
      },
      {
        id: "adaptations-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "polar-adaptations",
        question:
          "About how long are Antarctic **krill**, the shrimp-like crustaceans that underpin Southern Ocean food chains?",
        options: ["Microscopic — under 0.1 mm long", "About 5–6 cm long", "About 50–60 cm long", "About 2 metres long"],
        answerIndex: 1,
        explanation:
          "Antarctic **krill** are small shrimp-like crustaceans about **5–6 cm long** that graze on microscopic **phytoplankton**. Confusing krill with microscopic phytoplankton is a frequent slip — phytoplankton are tiny algae, whereas krill are visible shrimp-like animals eaten by whales, seals, fish and penguins.",
        hints: ["They are bigger than microscopic algae, roughly the length of a person's thumb."],
      },
      {
        id: "adaptations-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mountain-adaptations",
        question:
          "Which structural feature helps a **yak** move safely across steep, rocky and icy slopes in the Himalayas?",
        options: [
          "Webbed feet for swimming across icy rivers",
          "A long, thick tail used as a counterbalance when leaping cliffs",
          "Broad, sure-footed hooves",
          "Wide, soft padded feet designed for shifting desert sand",
        ],
        answerIndex: 2,
        explanation:
          "Yaks have **broad, sure-footed hooves** suited to steep, rocky and icy mountain terrain. A very long counterbalance tail belongs to the snow leopard, while wide soft padded feet are the camel's adaptation for loose desert sand.",
        hints: ["Think about what kind of feet cattle and yaks have for gripping rock and ice."],
      },
      {
        id: "adaptations-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "what-is-adaptation",
        question:
          "Geographers explain adaptations using the chain: **feature → how it works → challenge → survival**. What link is missing from the sentence: *'A cactus has spines so it survives desert drought'*?",
        options: [
          "How it works — explaining that spines have a tiny surface area so very little water is lost by transpiration",
          "The feature — naming which part of the cactus is adapted",
          "The challenge — naming what desert condition the cactus faces",
          "The organism — stating which plant is being described",
        ],
        answerIndex: 0,
        explanation:
          "The sentence names the feature (spines), the challenge (drought) and survival, but skips **how it works** — that spines are modified leaves with a **tiny surface area**, greatly cutting water loss by **transpiration** (and deterring thirsty animals). Missing the 'how' link is one of the top reasons students drop marks in exams.",
        hints: ["Check each of the four links in the chain against the sentence — which middle step was jumped over?"],
        strategy: "Use the command word",
      },
      {
        id: "adaptations-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "desert-adaptations",
        question:
          "What name is given to the sudden burst of desert wildflowers when dormant **ephemeral plant** seeds germinate and flower within weeks of rare rainfall?",
        options: ["Permafrost thaw", "Transpiration surge", "Counter-current bloom", "A desert bloom"],
        answerIndex: 3,
        explanation:
          "When rare rain wakes dormant seeds of **ephemeral plants**, the rapid flowering across the landscape is called a **desert bloom**. Permafrost thaw occurs in the Arctic tundra, not hot deserts.",
        hints: ["Look for the simple two-word phrase linking deserts and flowers."],
      },
      {
        id: "adaptations-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        diagram: SKIN,
        question:
          "Study the cross-section through a polar bear's body covering. Which letter points to the polar bear's **black skin**?",
        options: ["Layer A", "Layer B", "Layer C", "Layer D"],
        answerIndex: 1,
        explanation:
          "From outside to inside: **A** is the fur (guard hairs and dense underfur), **B** is the thin **black skin**, **C** is the thick pale-yellow **blubber** (up to ~10 cm), and **D** is red muscle deeper inside. A common slip is picking **Layer C** (blubber, which lies beneath the skin) or **Layer A** (the translucent fur on the outside).",
        hints: [
          "Work from the outside air inward: first comes fur, then thin skin, then thick blubber.",
          "Look for the thin dark band sitting directly between the hairs and the thick yellow fat.",
        ],
        strategy: "Read the key first",
      },
      {
        id: "adaptations-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        diagram: CACTUS,
        question:
          "Look at the cactus diagram. Which labelled part **both stores water** after rain **and photosynthesises** in place of broad leaves?",
        options: [
          "Label B — the swollen, green ribbed stem",
          "Label A — the hard spines on the outside",
          "Label C — the wide, shallow roots just below the ground",
          "Label D — the single deep tap root",
        ],
        answerIndex: 0,
        explanation:
          "**Label B** is the **swollen, fleshy green stem**, which expands along its pleats to store water and contains chlorophyll to photosynthesise now that the leaves are modified into spines — Label A. Underground roots — Labels C and D — absorb water from the soil and cannot photosynthesise.",
        hints: [
          "Which labelled part is green and above the ground?",
          "Check what each label points to: A = spines, B = swollen stem, C = shallow roots, D = deep root.",
        ],
        strategy: "Read the key first",
      },
      {
        id: "adaptations-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        diagram: ALTITUDE,
        question:
          "Using the mountain altitude diagram, how does air at the **summit of Mount Everest (8,849 m)** compare with sea-level air in Singapore?",
        options: [
          "Air pressure is about 70% of sea level and oxygen falls to 7%",
          "Air pressure is the same as sea level, but oxygen drops to 33%",
          "Air pressure is only about 33% (one-third) of sea level, while oxygen remains about 21% of the air",
          "Air pressure drops to 0% and there is no oxygen at all",
        ],
        answerIndex: 2,
        explanation:
          "The diagram shows air pressure at **8,849 m** is only **about 33%** (one-third) of sea level, while oxygen stays **about 21%** of the gas mix at every height. Saying oxygen drops to 7% or 33% confuses the *percentage* of oxygen in the mix with the *drop in air pressure*.",
        hints: [
          "Read both the top altitude line (8,849 m) and the caption along the bottom of the diagram.",
          "Does the percentage of oxygen change with height, or only the air pressure?",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question:
          "Which combination correctly matches **one structural**, **one behavioural** and **one physiological** adaptation of the **emperor penguin**?",
        options: [
          "Structural: huddling; Behavioural: counter-current blood flow; Physiological: dense feathers",
          "Structural: balancing egg on feet; Behavioural: dense feathers; Physiological: huddling",
          "Structural: counter-current blood flow; Behavioural: fat layer; Physiological: rotating through a huddle",
          "Structural: dense overlapping feathers and fat; Behavioural: huddling in winter; Physiological: counter-current heat exchange in feet and flippers",
        ],
        answerIndex: 3,
        explanation:
          "Using **Has, Does, Inside**: **dense overlapping feathers and fat** are body parts (**structural**), **huddling** is an action (**behavioural**), and **counter-current heat exchange** in blood vessels is an internal process (**physiological**). Mixing up behavioural actions and physiological body processes is one of the commonest exam mistakes.",
        hints: [
          "Check each type with 'Has (structural), Does (behavioural), Inside (physiological)'.",
          "Feathers/fat = has; huddling = does; blood-vessel heat recycling = inside.",
        ],
        strategy: "Use the command word",
      },
      {
        id: "adaptations-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "While many cacti rely mainly on wide, shallow roots, which named desert plant in the guide grows very deep **tap roots** to reach water far underground?",
        options: ["Moss campion", "Mesquite", "Arctic willow", "Edelweiss"],
        answerIndex: 1,
        explanation:
          "**Mesquite** is a desert plant known for growing very deep **tap roots** down to underground water supplies. Moss campion and edelweiss are high-mountain alpine plants, and Arctic willow is a low-growing polar tundra plant.",
        hints: [
          "Eliminate the alpine mountain plants and the Arctic tundra plant first.",
          "Which remaining plant is a hot-desert shrub/tree with deep tap roots?",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "During the Antarctic winter, a male **emperor penguin** balances the single egg on his feet without eating. Roughly how long does he incubate the egg?",
        options: ["About two days", "About two weeks", "About two months", "About nine months"],
        answerIndex: 2,
        explanation:
          "The male emperor penguin incubates the egg on his feet under a warm fold of skin for **about two months** without eating, relying on stored fat and huddling to cut energy use. Two days or two weeks is far too brief for the long Antarctic winter incubation. (Counting courtship before the egg is laid, his total fast can last nearly four months.)",
        hints: [
          "The male guards the egg right through the heart of the Antarctic winter while females feed at sea.",
          "It lasts longer than a couple of weeks, but much shorter than a full year — roughly 60 days.",
        ],
      },
      {
        id: "adaptations-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mountain-adaptations",
        question:
          "Why do geographers describe the **6.5 °C per 1,000 m** temperature rule as an **estimate** rather than an exact law for every mountain day?",
        options: [
          "It is an average rate, and real mountain temperatures vary with local weather, wind and time of day",
          "Temperature actually increases with height whenever clouds are present",
          "The rule only applies in the Southern Hemisphere and not in the Himalayas",
          "Thermometers stop working accurately above 2,500 m",
        ],
        answerIndex: 0,
        explanation:
          "A fall of **6.5 °C per 1,000 m** is an **average** lapse rate — actual temperatures on a mountain slope vary with weather systems, wind chill, cloud cover and time of day. It works globally (not just in one hemisphere), and thermometers work normally at altitude.",
        hints: [
          "Does a sunny calm afternoon feel the same as a windy stormy night at the exact same altitude?",
          "Think about the difference between a long-term average and a single day's weather.",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "what-is-adaptation",
        question:
          "In Singapore's **Sungei Buloh** mangrove reserve, some mangrove trees grow upright, pencil-like **pneumatophores** out of the mud. How should pneumatophores be classified?",
        options: [
          "Behavioural, because the tree decides to push roots upward",
          "Structural, because they are a physical body part and shape grown by the tree",
          "Physiological, because plants cannot have structural adaptations",
          "Acclimatisation, because trees grow them only during a single stormy afternoon",
        ],
        answerIndex: 1,
        explanation:
          "**Pneumatophores** are a physical structure — pencil-like breathing roots you can see and touch — so they are a **structural** adaptation (what the tree *has*). Saying plants cannot have structural adaptations is wrong (spines, waxy cuticle and swollen stems are all structural), and plants do not make behavioural decisions.",
        hints: [
          "Apply 'Has, Does, Inside': are upright roots a physical body part, an action, or an invisible chemical process?",
          "You can physically see and point to pneumatophores sticking up out of the mud.",
        ],
        strategy: "Use the command word",
      },
      {
        id: "adaptations-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "desert-adaptations",
        question:
          "Why does a **fennec fox** have thick, sandy-coloured fur even though Sahara days regularly exceed **40 °C**?",
        options: [
          "The thick fur absorbs desert rainwater and stores it like a sponge",
          "Fennec foxes migrate to Antarctica every winter so they need polar fur",
          "Sandy fur stops the fox's ears from radiating any heat",
          "Clear desert nights can be very cold, and sandy fur also camouflages the fox against the sand and shields its skin from strong sun",
        ],
        answerIndex: 3,
        explanation:
          "Desert skies are clear, so **nights can be cold** — thick fur insulates the fennec fox overnight while its **sandy colour** provides **camouflage** and helps shield its body from harsh midday sunlight (while huge ears shed excess heat). Thinking a desert mammal has fur only by mistake overlooks cold desert nights.",
        hints: [
          "Remember what Sahara temperatures do after sunset under clear skies.",
          "Think too about why the fur is sandy-coloured rather than black.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "polar-adaptations",
        question:
          "Up to roughly how thick can a well-fed **polar bear's blubber** layer grow beneath its black skin?",
        options: ["Up to about 1 mm thick", "Up to about 1 cm thick", "Up to about 10 cm thick", "Up to about 1 metre thick"],
        answerIndex: 2,
        explanation:
          "A polar bear's **blubber** layer can be **up to about 10 cm thick**, providing vital insulation against freezing air and Arctic seawater as well as an energy reserve for lean months. 1 mm or 1 cm would offer far too little insulation in sub-zero water, while 1 metre is wildly exaggerated.",
        hints: [
          "Thin layers like 1 mm or 1 cm would not insulate a large mammal in icy Arctic seawater.",
          "Picture roughly the width of an adult's hand — about a tenth of a metre.",
        ],
      },
      {
        id: "adaptations-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question:
          "A base camp at **2,200 m** records an air temperature of **11 °C**. Using a fall of **6.5 °C per 1,000 m**, what is the estimated temperature at a higher camp at **5,200 m**?",
        options: ["−8.5 °C", "8.5 °C", "−22.8 °C", "30.5 °C"],
        answerIndex: 0,
        explanation:
          "Height gained = {{5200 - 2200 = 3000}} m (3 lots of 1,000 m). Temperature fall = {{3 * 6.5 = 19.5}} °C. Estimated temperature = {{11 - 19.5 = -8.5}} °C. Traps: **8.5 °C** loses the minus sign; **−22.8 °C** uses the full 5,200 m instead of subtracting 2,200 m first; **30.5 °C** adds 19.5 °C instead of subtracting.",
        hints: [
          "How many metres do you climb between 2,200 m and 5,200 m?",
          "Multiply that climb (in thousands of metres) by 6.5 °C, then subtract from 11 °C — don't drop the minus sign!",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "desert-adaptations",
        question:
          "A **640 kg** camel survives losing **25%** of its body mass as water during a desert journey. At an oasis, it drinks **110 litres** of water in 15 minutes (1 litre ≈ 1 kg). Roughly how many litres of lost water has it **not yet** replaced?",
        options: ["160 litres", "110 litres", "50 litres", "270 litres"],
        answerIndex: 2,
        explanation:
          "Step 1: water lost = {{0.25 * 640 = 160}} kg (about 160 litres). Step 2: water still unreplaced = {{160 - 110 = 50}} litres. Stopping after step 1 gives the tempting distractor **160 litres**, while adding instead of subtracting gives **270 litres**.",
        hints: [
          "First find 25% (one quarter) of 640 kg to see how many litres were lost.",
          "Then subtract the 110 litres the camel just drank from the total water lost.",
        ],
        strategy: "Use figures from the source",
      },
      {
        id: "adaptations-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "polar-adaptations",
        question:
          "Look at the Antarctic food chain: **phytoplankton → krill → Adélie penguin → leopard seal → orca**. If krill numbers suddenly dropped by half, what knock-on effects would be most likely?",
        options: [
          "Adélie penguins would increase because they have more space to swim",
          "Phytoplankton might increase temporarily with less grazing, while Adélie penguins, leopard seals and orcas would all face less food and risk declining",
          "Only Adélie penguins would be affected, because leopard seals and orcas do not eat krill directly",
          "Orcas would start photosynthesising to replace the missing krill",
        ],
        answerIndex: 1,
        explanation:
          "Fewer krill means less grazing on **phytoplankton** (which could rise temporarily), while **Adélie penguins** lose their food and decline, leaving less prey for **leopard seals** and, in turn, **orcas**. Thinking predators two or three steps up are unaffected is a common mistake — food-chain shocks ripple right to the top.",
        hints: [
          "Follow the chain in BOTH directions from krill: what do krill eat, and what eats krill?",
          "Remember that energy shortages ripple up every link above krill.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        id: "adaptations-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mountain-adaptations",
        question:
          "A body can beat low oxygen at high altitude in three ways: **taking in more air**, **carrying oxygen better**, or **delivering it faster**. Which adaptation is an example of **carrying oxygen better**?",
        options: [
          "A yak's broad hooves gripping steep, icy slopes",
          "A yak's large lungs inhaling a bigger volume of thin air with each breath",
          "A stronger heart and wider blood vessels pumping blood more quickly around the body",
          "Andean peoples having more haemoglobin in their blood, or yak blood that picks up oxygen more readily",
        ],
        answerIndex: 3,
        explanation:
          "**Carrying oxygen better** depends on **haemoglobin** inside the blood — either having more of it (common in Andean peoples) or haemoglobin that binds oxygen readily (as in yaks). Large lungs belong to *taking in more air*, a stronger heart and wider vessels belong to *delivering it faster*, and hooves are for steep terrain rather than oxygen.",
        hints: [
          "Match each mechanism to the three jobs: lungs = taking in air; heart/vessels = delivering; what *carries* oxygen in blood?",
          "Look for the protein in red blood cells that binds oxygen.",
        ],
        strategy: "Eliminate options",
      },
      {
        id: "adaptations-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "what-is-adaptation",
        question:
          "In the Sahara, the tiny **fennec fox** relies on enormous thin ears to dump heat quickly, whereas the huge **dromedary camel** has small ears and instead keeps fat in one hump and lets its body temperature rise by day. What explains this contrast?",
        options: [
          "A tiny fox has a high surface area to volume ratio so its huge ears shed heat fast, while a massive camel heats up more slowly and avoids all-over fat insulation while tolerating a daytime temperature rise",
          "Camels never experience temperatures above 40 °C because they stay in burrows all day",
          "Fennec foxes cannot sweat, whereas camels sweat constantly every minute of the day",
          "Only small animals are shaped by natural selection in extreme environments",
        ],
        answerIndex: 0,
        explanation:
          "Body size changes how animals manage heat: a tiny **fennec fox** has a large surface area relative to volume and radiates heat quickly through huge blood-rich ears (and hides in burrows by day), whereas a huge **camel** gains heat slowly, concentrates fat in **one hump** so the rest of its skin can lose heat, and lets its body temperature drift up by day so it sweats *less*. Claiming camels sweat constantly reverses the camel's key water-saving physiology!",
        hints: [
          "Think about how a small animal versus a massive 500–600 kg animal handles heat and water.",
          "Remember: camels actually *avoid* sweating heavily by letting their body temperature rise by day!",
        ],
        strategy: "Compare and contrast",
      },
    ],
  },
];
