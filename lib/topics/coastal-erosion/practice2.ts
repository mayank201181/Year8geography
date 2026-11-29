// Waves, Weathering & Erosion — Practice Papers 3 and 4 (written exam-style questions).
// Paper 3: written explanations, comparisons and data-linked short responses.
// Paper 4: extended coastal analysis, Singapore & UK case studies and process chains.
import type { Paper } from "../../types.ts";

const P3_TEMP_TABLE = `**Resource: cliff-top temperature log (one week in January).**

| Day | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|---|---|---|---|---|---|---|---|
| Maximum (°C) | 4 | 6 | 1 | −1 | 3 | 5 | −2 |
| Minimum (°C) | −2 | 2 | −4 | −5 | −1 | 1 | −7 |`;

const P4_RETREAT_TABLE = `**Resource: Holderness cliff-retreat record (8 consecutive years at one clay site).**

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Retreat (m) | 1 | 0 | 2 | 8 | 1 | 1 | 0 | 3 |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // PRACTICE PAPER 3 — Written Explanations & Data (10 written questions)
  // =========================================================================
  {
    id: "coastal-erosion-p3",
    title: "Practice Paper 3 — Written Explanations & Data",
    questions: [
      {
        kind: "written",
        id: "coastal-erosion-p3-q01",
        question:
          "Describe the difference between the **backshore** and the **foreshore** zones of a coastline. [2 marks]",
        marks: 2,
        modelAnswer:
          "The backshore lies above the normal high tide mark and is only reached by waves during big storms, containing features like cliffs or dunes. The foreshore sits between the normal high and low tide marks and is the strip of beach waves work on twice every day.",
        markScheme: [
          { point: "Backshore is above normal high tide mark / only reached in big storms", keywords: ["above", "high tide", "storms", "cliffs", "dunes"] },
          { point: "Foreshore is between high and low tide marks / washed daily by waves", keywords: ["between", "low tide", "twice", "intertidal"] },
        ],
        commonError: "Swapping the two zones, or confusing foreshore with nearshore (which lies seaward of the low tide mark).",
        difficulty: "warmup",
        guideRef: "intro-to-coasts",
        hints: ["Use the normal high and low tide marks to locate each zone."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q02",
        question:
          "Using two examples, explain why geographers treat a coastline as a linked **system**. [3 marks]",
        marks: 3,
        modelAnswer:
          "A coastline has inputs such as wave energy and river sediment, processes such as erosion and deposition, and outputs such as beaches or cliffs. Because all parts are linked, changing one input alters outputs elsewhere — for example, damming a river or building a sea wall cuts off sand supply so beaches further down the coast shrink and erode faster.",
        markScheme: [
          { point: "Names inputs, processes and outputs of the coastal system", keywords: ["inputs", "processes", "outputs"] },
          { point: "Gives a valid coastal example of an input/process/output (e.g. wave energy, river sediment, erosion, beach)", keywords: ["energy", "sediment", "erosion", "deposition", "beach"] },
          { point: "Explains knock-on effect: changing one input alters outputs elsewhere along the coast", keywords: ["knock-on", "elsewhere", "dam", "sea wall", "shrink", "alters"] },
        ],
        commonError: "Listing coastal features without showing how inputs, processes and outputs connect so a change in one place affects another.",
        difficulty: "core",
        guideRef: "intro-to-coasts",
        hints: [
          "Recall the three boxes at the bottom of the coastal system diagram: inputs, processes, outputs.",
          "Think about what happens downstream if a river is dammed or a sea wall stops cliff sediment.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q03",
        question:
          "Explain how **wind speed**, **duration** and **fetch** together control the power of waves arriving at a beach. [3 marks]",
        marks: 3,
        modelAnswer:
          "Friction between moving air and the water surface transfers energy into waves. Faster winds push harder, longer duration gives more time for energy to build up, and a longer open-water distance lets waves grow taller and carry far more energy before breaking.",
        markScheme: [
          { point: "Wind transfers energy to the sea surface by friction", keywords: ["friction", "energy", "surface"] },
          { point: "Faster gusts and longer time build bigger waves", keywords: ["faster", "longer", "time", "harder"] },
          { point: "Greater open-water distance allows taller, more energetic waves to develop", keywords: ["open-water", "open water", "distance", "taller"] },
        ],
        commonError: "Saying 'longer fetch means stronger wind' — fetch is open-water distance, separate from wind speed.",
        difficulty: "core",
        guideRef: "waves",
        hints: [
          "Start with how wind passes energy to the sea surface.",
          "Define what each of the three factors adds without mixing distance with speed.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q04",
        question:
          "Compare **constructive** and **destructive** waves in terms of their wave shape, swash and backwash, and effect on a beach. [4 marks]",
        marks: 4,
        modelAnswer:
          "Constructive waves are low with a long wavelength (about 6–8 per minute), whereas destructive waves are tall and steep with a short wavelength (about 10–14 per minute). Constructive waves spill gently with a stronger swash that soaks into the sand, so they deposit material and build wide gentle beaches. By contrast, destructive waves plunge downwards with a stronger backwash that combs sand offshore, eroding narrower, steeper beaches.",
        markScheme: [
          { point: "Shape/frequency contrast: low/long (6–8/min) vs tall/steep/short (10–14/min)", keywords: ["long wavelength", "steep", "6–8", "10–14", "short wavelength"] },
          { point: "Swash/backwash balance: constructive has stronger swash; destructive has stronger backwash", keywords: ["stronger swash", "strong swash", "stronger backwash", "strong backwash"] },
          { point: "Constructive effect: deposits material / builds a wide gentle beach", keywords: ["deposit", "build", "wide", "gentle"] },
          { point: "Destructive effect: removes/erodes sand offshore / leaves a steeper, narrower beach", keywords: ["erod", "offshore", "narrow", "combs"] },
        ],
        commonError: "Writing two disconnected descriptions without pairing them, or assuming destructive just means 'big' without mentioning swash vs backwash.",
        difficulty: "core",
        guideRef: "waves",
        hints: [
          "Use contrast words like 'whereas' and 'by contrast' for every point.",
          "Cover shape/frequency, swash vs backwash, and beach building vs beach removal.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q05",
        question:
          P3_TEMP_TABLE +
          "\n\nIdentify how many days in this week could produce a **freeze–thaw** cycle, and explain why Thursday and Sunday do NOT count despite being the coldest days. [3 marks]",
        marks: 3,
        modelAnswer:
          "Exactly 3 days qualify: Monday, Wednesday and Friday, because each drops below 0 °C and rises above 0 °C. Thursday (−1 to −5 °C) and Sunday (−2 to −7 °C) stay below zero all day, so the ice never melts to seep deeper into the widened crack and no cycle takes place.",
        markScheme: [
          { point: "Correct count and/or days: 3 days (Monday, Wednesday, Friday)", keywords: ["3 days", "three days", "monday", "wednesday", "friday"] },
          { point: "Condition required: temperatures must swing both below 0 °C and above 0 °C", keywords: ["below 0", "above 0", "swing", "both"] },
          { point: "Why Thu/Sun fail: they stay frozen all day so ice never melts / cannot seep deeper", keywords: ["never melts", "stays frozen", "below zero", "seep deeper"] },
        ],
        commonError: "Counting Thursday and Sunday because they have negative minimums — forgetting that freeze–thaw requires BOTH freezing and thawing.",
        difficulty: "core",
        guideRef: "weathering",
        hints: [
          "Check every day for a negative minimum AND a positive maximum.",
          "Ask what happens to ice inside a crack if the air stays below 0 °C all afternoon.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q06",
        question:
          "Explain how **carbonation** weakens a limestone or chalk cliff over time. [3 marks]",
        marks: 3,
        modelAnswer:
          "Rainwater absorbs carbon dioxide from the air to form weak carbonic acid. This weak acid reacts chemically with calcium carbonate in the rock, turning it into a soluble compound that washes away. Joints and cracks widen in place, leaving the rock face weaker and easier for waves to attack.",
        markScheme: [
          { point: "Rainwater absorbs carbon dioxide forming weak carbonic acid", keywords: ["carbon dioxide", "carbonic acid", "weak acid"] },
          { point: "Reacts chemically with calcium carbonate to form a soluble product", keywords: ["calcium carbonate", "soluble", "dissolv", "reacts"] },
          { point: "Widens joints/cracks in place so the cliff face is weakened", keywords: ["joints", "cracks", "widen", "weaker"] },
        ],
        commonError: "Calling carbonation 'erosion' or claiming pure water breaks the rock physically without mentioning carbonic acid and calcium carbonate.",
        difficulty: "core",
        guideRef: "weathering",
        hints: [
          "Which gas in the air makes rainwater slightly acidic?",
          "Which mineral in chalk and limestone reacts with that weak acid?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q07",
        question:
          "Explain how **hydraulic action** breaks apart a jointed rock cliff during a storm. [3 marks]",
        marks: 3,
        modelAnswer:
          "Breaking storm waves slam into the cliff face with huge water force. Water traps and compresses air tightly inside joints and crevices; when the wave retreats, that compressed air expands explosively. Repeated thousands of times, this push-and-release widens crevices and loosens blocks of stone.",
        markScheme: [
          { point: "Sheer force of waves hitting the cliff face", keywords: ["force", "slam", "impact", "waves"] },
          { point: "Traps and compresses air inside cracks/joints", keywords: ["compress", "traps", "air", "crevices"] },
          { point: "Air expands suddenly as wave retreats, repeatedly widening cracks / loosening blocks", keywords: ["expands", "retreats", "widens", "loosens", "blocks"] },
        ],
        commonError: "Describing hydraulic action as 'water dissolving rock' (which is solution) or 'waves throwing pebbles' (which is abrasion).",
        difficulty: "core",
        guideRef: "erosion-processes",
        hints: [
          "Do not mention pebbles or dissolving — focus on water pressure and trapped air.",
          "Explain what happens to the trapped air when the wave hits AND when it pulls back.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q08",
        question:
          "Explain why a **wide beach** helps protect the cliffs behind it from rapid coastal retreat. [2 marks]",
        marks: 2,
        modelAnswer:
          "Waves break further seaward across the shallow slope and lose much of their energy through friction and percolation into the sand before reaching the cliff foot. With far less energy left, hydraulic action and abrasion at the cliff base are greatly reduced.",
        markScheme: [
          { point: "Waves break early / lose energy through friction or soaking into sand", keywords: ["lose", "energy", "friction", "absorb", "percolation"] },
          { point: "Less hydraulic action / abrasion reaches the cliff base", keywords: ["hydraulic", "abrasion", "base", "foot", "reduced"] },
        ],
        commonError: "Saying only 'the beach stops waves touching the cliff' without explaining that waves lose energy as they cross it.",
        difficulty: "warmup",
        guideRef: "erosion-processes",
        hints: ["Think about what happens to a wave's energy as it travels across a wide, shallow stretch of sand."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q09",
        question:
          "Explain the two ways prolonged **heavy rainfall** destabilises a clay cliff and triggers failure. [3 marks]",
        marks: 3,
        modelAnswer:
          "Rainwater soaks into cracks and saturates the clay, making the slope much heavier so gravity pulls downwards more strongly. Water also fills spaces between clay particles and acts like a lubricant, reducing friction until downward pull exceeds the resisting strength and the slope gives way.",
        markScheme: [
          { point: "Soaking water saturates the clay and adds weight (heavier)", keywords: ["saturat", "heavier", "weight"] },
          { point: "Water between particles acts as a lubricant / reduces friction", keywords: ["lubricant", "friction", "particles", "weaker"] },
          { point: "Downward gravity overcomes resisting friction so the slope fails", keywords: ["gravity", "overcomes", "exceeds", "gives way"] },
        ],
        commonError: "Saying only 'rain makes the cliff wet and muddy' without naming BOTH added weight and reduced friction against gravity.",
        difficulty: "core",
        guideRef: "mass-movement",
        hints: [
          "Think of the tug-of-war between gravity pulling down and friction holding up.",
          "Explain how water affects BOTH teams in that tug-of-war.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p3-q10",
        question:
          "Contrast a **rockfall** with **sliding (a landslide)** in terms of rock type and how the material moves downhill. [3 marks]",
        marks: 3,
        modelAnswer:
          "A rockfall happens on steep, hard, jointed cliffs such as chalk or limestone, where individual loosened blocks break away and drop freely through the air to the base. By contrast, sliding occurs where layered beds dip seawards, and an entire slab glides rapidly downwards along a straight bedding plane while staying largely intact.",
        markScheme: [
          { point: "Rockfall rock/movement: hard jointed cliff; blocks drop freely to the base", keywords: ["jointed", "chalk", "limestone", "freely", "drop"] },
          { point: "Sliding rock: layered strata / bedding plane dipping towards the sea", keywords: ["layered", "bedding", "dip", "seawards"] },
          { point: "Sliding movement: block/slab glides down a straight slip plane largely intact", keywords: ["straight", "glides", "intact", "slab"] },
        ],
        commonError: "Describing sliding as moving on a curved surface — a curved rotational surface is a slump, whereas a slide moves along a straight plane.",
        difficulty: "core",
        guideRef: "mass-movement",
        hints: [
          "Compare falling freely through air vs gliding along a tilted rock layer.",
          "Make sure you state that a slide uses a STRAIGHT plane, not a curved one.",
        ],
        strategy: "Compare and contrast",
      },
    ],
  },
  // =========================================================================
  // PRACTICE PAPER 4 — Extended Analysis & Case Studies (10 written questions)
  // =========================================================================
  {
    id: "coastal-erosion-p4",
    title: "Practice Paper 4 — Extended Analysis & Case Studies",
    questions: [
      {
        kind: "written",
        id: "coastal-erosion-p4-q01",
        question:
          "Explain why **Singapore's coastline** still needs heavy long-term protection even though surrounding islands shelter it from open-ocean swells. [3 marks]",
        marks: 3,
        modelAnswer:
          "Although Peninsular Malaysia, Sumatra and the Riau Islands keep everyday fetches short, roughly a quarter of Singapore's modern area — including Marina Bay, East Coast Park, Jurong Island and much of Changi Airport — is low-lying reclaimed land only a few metres above sea level. Sea levels could rise by up to about 1 m by 2100, and occasional Sumatra squalls bring gusty storm waves, so engineered sea walls and rock slopes are vital to prevent flooding and erosion.",
        markScheme: [
          { point: "Recognises sheltering / short fetches keep normal waves modest", keywords: ["short fetch", "sheltered", "sumatra", "riau", "malaysia"] },
          { point: "Points out low-lying reclaimed land (e.g. Marina Bay, Changi, East Coast Park, Jurong Island)", keywords: ["reclaimed", "low-lying", "marina bay", "changi", "jurong", "east coast"] },
          { point: "Links to projected sea-level rise (~1 m by 2100) and/or storm gusts such as Sumatra squalls", keywords: ["sea level", "sea-level", "2100", "1 m", "squalls", "flood"] },
        ],
        commonError: "Assuming small everyday waves mean Singapore has no coastal vulnerability, forgetting low elevation and rising sea levels.",
        difficulty: "core",
        guideRef: "intro-to-coasts",
        hints: [
          "Recall how much of modern Singapore sits on low-lying reclaimed land.",
          "Think about projected 21st-century sea-level rise and sudden storm squalls.",
        ],
        strategy: "Think at different scales",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q02",
        question:
          "Explain why beaches in Cornwall, south-west England, experience much more powerful waves than Singapore's southern shore. [3 marks]",
        marks: 3,
        modelAnswer:
          "Cornwall faces the prevailing south-westerly winds blowing across thousands of kilometres of open Atlantic Ocean, giving an enormous fetch so winds pass huge energy into the water. Singapore's southern shore faces only about 20 km of sheltered Singapore Strait towards the Riau Islands, so this short open-water run-up produces far smaller waves.",
        markScheme: [
          { point: "Cornwall faces prevailing south-westerly winds across the open Atlantic Ocean", keywords: ["south-west", "atlantic", "prevailing", "thousands"] },
          { point: "Long fetch lets wind transfer far more energy into taller waves", keywords: ["long fetch", "enormous fetch", "energy", "taller"] },
          { point: "Singapore Strait is sheltered (~20 km to Indonesian/Riau islands), limiting wave growth", keywords: ["20 km", "sheltered", "strait", "riau", "short"] },
        ],
        commonError: "Claiming Singapore has smaller waves because equatorial water is warmer or because Singapore has no wind.",
        difficulty: "core",
        guideRef: "waves",
        hints: [
          "Compare the fetch of the Atlantic Ocean with the width of the Singapore Strait.",
          "Mention the UK's prevailing wind direction.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q03",
        question:
          "A coastal field group sees a beach become **much steeper and narrower** after three weeks of winter storms, exposing the cliff base. Explain the full sequence causing this change and its danger to the cliff. [4 marks]",
        marks: 4,
        modelAnswer:
          "Winter storms generate steep, high-frequency destructive waves (10–14 per minute) that plunge onto the shore. Their strong backwash combs sand and shingle offshore faster than their weak swash replaces it, leaving a narrower, steeper beach profile. With less beach buffer left to absorb energy, storm waves reach the cliff foot at high tide with full force, accelerating undercutting and collapse.",
        markScheme: [
          { point: "Storms generate steep, frequent destructive waves", keywords: ["destructive", "steep", "10–14", "plunge", "frequent"] },
          { point: "Strong backwash drags sand offshore faster than weak swash replaces it", keywords: ["backwash", "offshore", "weak swash", "combs", "drags"] },
          { point: "Beach shrinks / loses its energy-absorbing buffer", keywords: ["buffer", "absorb", "energy", "shrinks", "less beach"] },
          { point: "Waves hit the cliff foot harder, speeding up undercutting or collapse", keywords: ["undercut", "foot", "collapse", "full force", "accelerat"] },
        ],
        commonError: "Describing destructive waves without linking the shrunk beach to increased wave attack on the cliff behind it.",
        difficulty: "challenge",
        guideRef: "waves",
        hints: [
          "Start with the type of wave winter storms create.",
          "Trace the chain: wave type → sand removal → lost buffer → cliff impact.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q04",
        question:
          "Explain why **salt weathering** and **chemical weathering** dominate on Singapore's coast, whereas **freeze–thaw** is important on British winter cliffs. [3 marks]",
        marks: 3,
        modelAnswer:
          "Singapore's warm, wet tropical climate speeds up chemical reactions such as carbonation, and high temperatures rapidly evaporate sea spray so growing salt crystals wedge rock pores apart. Freeze–thaw cannot happen at sea level in Singapore because temperatures never drop below 0 °C, whereas British winter cliffs frequently swing above and below freezing point.",
        markScheme: [
          { point: "Warm, wet tropical climate speeds up chemical reactions", keywords: ["warm", "wet", "tropical", "reactions", "carbonation"] },
          { point: "Evaporation of sea spray grows salt crystals that push rock apart", keywords: ["evaporat", "sea spray", "crystals", "pores"] },
          { point: "Singapore never drops below 0 °C, whereas British cliffs swing across 0 °C", keywords: ["0 °c", "below zero", "swing", "never drops", "freezing"] },
        ],
        commonError: "Thinking freeze–thaw happens wherever it rains heavily, or forgetting why salt crystallisation works in hot climates.",
        difficulty: "core",
        guideRef: "weathering",
        hints: [
          "Match each process to the exact temperature and moisture conditions it needs.",
          "Contrast tropical warmth (never below 0 °C) with British winter fluctuations.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q05",
        question:
          "A student examines two gravestones from 1850 in a quiet inland churchyard: a sharp **granite** stone and a badly worn **limestone** stone. Explain what happened to the limestone and why this proves **weathering** rather than erosion occurred. [3 marks]",
        marks: 3,
        modelAnswer:
          "Weak carbonic acid in rainwater reacted with the calcium carbonate in the limestone, dissolving its carved surface by carbonation, while resistant granite was barely affected. Because no waves, rivers or moving ice carried rock away from the quiet churchyard, breakdown happened in place (in situ) — proving it is weathering rather than erosion.",
        markScheme: [
          { point: "Carbonation: weak carbonic acid in rainwater dissolved calcium carbonate in limestone", keywords: ["carbonic acid", "calcium carbonate", "carbonation", "dissolv"] },
          { point: "Granite is chemically/physically far more resistant", keywords: ["resistant", "barely affected", "hard"] },
          { point: "Happened in place (in situ) with no moving agent (waves/river/ice) carrying material away", keywords: ["in situ", "in place", "no moving", "carried away", "waves"] },
        ],
        commonError: "Calling rainwater wearing down a gravestone 'water erosion' instead of chemical weathering in place.",
        difficulty: "core",
        guideRef: "weathering",
        hints: [
          "Remember the two key parts of the question: HOW the limestone wore down, and WHY it is weathering not erosion.",
          "Check whether any moving agent transported rock out of the churchyard.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q06",
        question:
          "Using the **Holderness coast** and **Land's End (Cornwall)** as examples, explain why wave energy alone cannot predict how fast a cliff retreats. [4 marks]",
        marks: 4,
        modelAnswer:
          "Land's End faces massive Atlantic waves driven by the south-westerly prevailing wind, yet retreats barely noticeably in a lifetime because its cliffs are made of very resistant hard granite. Holderness faces the more sheltered North Sea, yet loses roughly 1–2 m a year on average (with around 29 villages lost since Roman times) because its cliffs are soft glacial boulder clay that waves easily wash out and rain causes to slump. Therefore geology — rock hardness and structure — controls long-term retreat as strongly as wave energy.",
        markScheme: [
          { point: "Land's End: strong Atlantic waves but hard resistant granite erodes very slowly", keywords: ["atlantic", "granite", "resistant", "slowly"] },
          { point: "Holderness: North Sea waves attack soft glacial boulder clay", keywords: ["north sea", "boulder clay", "soft", "glacial"] },
          { point: "Cites Holderness figures (~1–2 m/year average and/or ~29 villages lost)", keywords: ["1–2", "1-2", "29", "villages"] },
          { point: "Conclusion: geology / rock resistance controls retreat alongside wave power", keywords: ["geology", "resistance", "hardness", "controls"] },
        ],
        commonError: "Assuming Cornwall must erode fastest because Atlantic waves are larger than North Sea waves.",
        difficulty: "core",
        guideRef: "erosion-processes",
        hints: [
          "Compare BOTH wave exposure AND rock type at the two named locations.",
          "Include specific Holderness figures from the guide.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q07",
        question:
          "A sea wall is built to protect one town on a soft boulder clay coast. Five years later, farms two kilometres further down the coast suffer much faster cliff collapse. Explain how this knock-on effect happened. [3 marks]",
        marks: 3,
        modelAnswer:
          "Before the wall was built, natural erosion of the town's cliffs supplied sand and sediment that travelled along the coast to feed neighbouring beaches. Stopping erosion at the town cut off that sediment input, starving the beach in front of the farms so it narrowed. Without a wide beach to absorb wave energy, storm waves now strike the farm cliffs directly, accelerating undercutting and slumping.",
        markScheme: [
          { point: "Eroding cliffs previously supplied sediment to beaches further along the coast", keywords: ["sediment", "supplied", "feed", "travelled"] },
          { point: "The sea wall blocks that supply, starving and narrowing the downstream beach", keywords: ["starv", "cut off", "narrow", "shrunk"] },
          { point: "Less beach energy absorption means waves hit the farm cliffs harder, increasing undercutting", keywords: ["absorb", "energy", "undercut", "directly", "slump"] },
        ],
        commonError: "Saying 'the sea wall reflects waves two kilometres down the coast' instead of explaining sediment starvation of the neighbouring beach.",
        difficulty: "challenge",
        guideRef: "erosion-processes",
        hints: [
          "Think of the coast as a sediment system: where did the farms' protective beach sand originally come from?",
          "Trace: blocked supply → narrower beach → higher wave energy at cliff base.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q08",
        question:
          P4_RETREAT_TABLE +
          "\n\nCalculate the mean annual retreat rate over these 8 years, and explain why relying on this average alone could mislead a cliff-top homeowner. [3 marks]",
        marks: 3,
        modelAnswer:
          "Total retreat = 1 + 0 + 2 + 8 + 1 + 1 + 0 + 3 = 16 m, so the mean rate is 16 ÷ 8 = 2.0 m per year. However, Year 4 alone lost 8 m — half the entire eight-year total — almost certainly during a sudden rotational slump after heavy rain. Relying on a steady 2 m/year expectation misleads residents because a single sudden collapse can take a garden or building overnight.",
        markScheme: [
          { point: "Correct calculation: total 16 m ÷ 8 = 2 m per year (with units)", keywords: ["2 m", "2.0 m", "16 ÷ 8", "2 metres"] },
          { point: "Identifies the Year 4 anomaly (8 m — half the total loss)", keywords: ["year 4", "8 m", "half", "anomaly"] },
          { point: "Explains retreat happens in sudden slumps/storms rather than a steady yearly crawl", keywords: ["sudden", "slump", "uneven", "overnight", "steady"] },
        ],
        commonError: "Leaving out units (m per year) or failing to quote the Year 4 anomaly (8 m) when commenting on the pattern.",
        difficulty: "core",
        guideRef: "mass-movement",
        hints: [
          "Add all eight numbers first, then divide by 8 and include units.",
          "Look for one year that accounts for half of the entire loss.",
        ],
        strategy: "Look for the anomaly",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q09",
        question:
          "Using the **June 1993 Holbeck Hall Hotel** collapse in Scarborough, explain the complete cycle by which soft clay cliffs keep retreating after a slump. [4 marks]",
        marks: 4,
        modelAnswer:
          "At Holbeck Hall, prolonged heavy rain soaked into boulder clay cracks, saturating the slope so it became heavier and lost internal friction. Poor slope drainage let water pressure build up inside the clay, which rests on older Jurassic rocks, so gravity pulled a huge mass down a curved slip plane, rotating the seaward ground and collapsing part of the hotel while leaving a bare scarp. Afterwards, waves gradually wash away the slumped clay debris at the base, re-steepening the cliff until the next wet period triggers another slump.",
        markScheme: [
          { point: "Heavy rain saturates boulder clay, adding weight and reducing friction", keywords: ["rain", "saturat", "heavier", "friction"] },
          { point: "Poor slope drainage lets water (pore) pressure build up in the clay, with the geology (till on older rock) adding weakness", keywords: ["drainage", "water pressure", "pore", "pressure", "geology", "till"] },
          { point: "Curved rotational slip collapses seaward ground / leaves a scarp", keywords: ["curved", "rotat", "scarp", "seaward"] },
          { point: "Waves clear fallen debris from the base so the cliff steepens and the cycle repeats", keywords: ["debris", "wash away", "re-steepen", "repeats", "cycle"] },
        ],
        commonError: "Stopping the explanation at the initial collapse without explaining why waves removing the toe debris keeps the retreat cycle repeating.",
        difficulty: "challenge",
        guideRef: "mass-movement",
        hints: [
          "Cover rain + waves at the toe + the curved slip + what waves do AFTER the slump.",
          "Ask why fallen clay at the base does not protect the cliff forever.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-erosion-p4-q10",
        question:
          "Engineers trying to stop a clay cliff from slumping often install **both** cliff drainage pipes **and** rock armour at the base. Explain why combining both works much better than using either measure alone. [4 marks]",
        marks: 4,
        modelAnswer:
          "Drainage pipes remove trapped rainwater from inside the clay, preventing saturation so the cliff stays lighter and keeps strong internal friction between particles. Meanwhile, rock armour at the cliff foot absorbs wave energy and stops hydraulic action and abrasion from undercutting the toe and steepening the slope. Using only rock armour would still let heavy rain saturate and slump the top, while using only drainage would still let storm waves carve out the unsupported base.",
        markScheme: [
          { point: "Drainage removes rainwater, keeping clay lighter and preserving friction", keywords: ["rainwater", "lighter", "friction", "saturation"] },
          { point: "Rock armour absorbs wave energy and prevents toe undercutting", keywords: ["absorb", "energy", "undercut", "toe", "foot"] },
          { point: "Why base protection alone fails: heavy rain from above can still trigger slumping", keywords: ["rain from above", "only rock", "still slump", "saturate"] },
          { point: "Why drainage alone fails: storm waves still erode and steepen the unsupported base", keywords: ["only drainage", "storm waves", "unsupported", "steepen"] },
        ],
        commonError: "Explaining what each measure does separately without showing why EACH one fails if used on its own.",
        difficulty: "challenge",
        guideRef: "mass-movement",
        hints: [
          "Explain how drainage tackles the rain/weight/friction problem from above.",
          "Explain how rock armour tackles toe undercutting from below, and what goes wrong if you skip either one.",
        ],
        strategy: "Compare and contrast",
      },
    ],
  },
];
