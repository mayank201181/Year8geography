// Coastal Processes & Landforms — Written Papers 3 and 4 (exam-style written questions).
import type { Paper } from "../../types.ts";

const P3_FIELDWORK_TABLE = `**Resource: tracer-pebble fieldwork on a south-facing beach (15 painted pebbles per trial).**

| Trial day | Wind direction | Duration | Average net movement along the beach |
|---|---|---|---|
| Day 1 | From the south-west | 3 hours | 42 m east |
| Day 2 | From the south (straight onshore) | 3 hours | 0 m sideways |
| Day 3 | From the south-east | 2 hours | 24 m west |`;

const P4_CBA_TABLE = `**Resource: two coastal protection proposals considered by a local council (illustrative figures).**

| Proposal | Stretch & land use | Length | Defence & unit cost | Value of assets at risk |
|---|---|---|---|---|
| Scheme A | Harbour town (homes, shops, main road) | 600 m | Sea wall at £8,000 per metre | £24 million |
| Scheme B | Coastal grazing fields and farm track | 500 m | Rock armour at £2,000 per metre | £0.5 million (£500,000) |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (10 written questions)
  // =========================================================================
  {
    id: "coastal-landforms-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "coastal-landforms-p3-q01",
        question:
          "Distinguish between **abrasion** and **attrition** as processes of marine erosion. [2 marks]",
        marks: 2,
        modelAnswer:
          "Abrasion occurs when waves hurl sand and pebbles against the cliff face, scraping and wearing it away like sandpaper. Attrition occurs when rocks and pebbles carried by the sea knock into each other, breaking off sharp edges so they become smaller and rounder.",
        markScheme: [
          {
            point: "Abrasion: waves hurl sand and pebbles against the cliff, scraping it like sandpaper",
            keywords: ["hurl", "throw", "cliff", "sandpaper", "scrap"],
          },
          {
            point: "Attrition: rocks and pebbles knock into each other, becoming smaller and rounder",
            keywords: ["each other", "collide", "knock", "smaller", "rounder"],
          },
        ],
        commonError:
          "Swapping the two terms — writing that attrition throws pebbles at the cliff instead of rocks hitting each other.",
        difficulty: "warmup",
        guideRef: "headlands-bays",
        hints: ["Ask what the pebbles hit in each process: the cliff face, or each other?"],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q02",
        question:
          "Explain the difference between **weathering** and **erosion** on a coastal cliff. [2 marks]",
        marks: 2,
        modelAnswer:
          "Weathering is the breakdown of rock in place by the weather, chemicals or living things — for example rainwater freezing in cracks or plant roots growing into joints. Erosion is the wearing away and removal of rock by a moving force such as breaking waves.",
        markScheme: [
          {
            point: "Weathering breaks rock down in place (by weather, chemicals or living things)",
            keywords: ["in place", "breakdown", "breaks rock down", "freeze", "roots", "chemicals"],
          },
          {
            point: "Erosion wears rock away and removes it via a moving force such as waves",
            keywords: ["removal", "removes", "moving force", "waves", "carries away", "wearing away"],
          },
        ],
        commonError:
          "Treating weathering and erosion as the same thing, or forgetting that erosion involves removal by a moving force.",
        difficulty: "warmup",
        guideRef: "cave-arch-stack",
        hints: ["Focus on one vital distinction: does the weakened rock stay where it is, or get carried away?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q03",
        question:
          "Compare **constructive** and **destructive** waves in terms of their height, frequency, swash and backwash, and overall effect on a beach. [3 marks]",
        marks: 3,
        modelAnswer:
          "Constructive waves are low and arrive less often (roughly 6–8 per minute), whereas destructive waves are tall, steep and more frequent (roughly 10–14 per minute). Constructive waves have a strong swash and weak backwash, while destructive waves have a weak swash and strong backwash. As a result, constructive waves deposit sand and build up beaches, whereas destructive waves pull sediment away and erode beaches and cliffs.",
        markScheme: [
          {
            point: "Height and frequency: constructive are low (~6–8/min) while destructive are high and frequent (~10–14/min)",
            keywords: ["low", "6", "8", "high", "10", "14", "frequent"],
          },
          {
            point: "Swash vs backwash: constructive have strong swash / weak backwash; destructive have weak swash / strong backwash",
            keywords: ["strong swash", "weak backwash", "strong backwash", "weak swash"],
          },
          {
            point: "Effect: constructive waves build up beaches, while destructive waves erode beaches and cliffs",
            keywords: ["build", "deposit", "erode", "strip", "remove"],
          },
        ],
        commonError:
          "Describing only one wave type without direct comparison, or claiming destructive waves have a strong swash.",
        difficulty: "core",
        guideRef: "depositional-landforms",
        hints: [
          "Pair each feature side by side using 'whereas' or 'while': height/frequency, swash/backwash, and beach effect.",
          "Remember the numbers: roughly 6–8 waves per minute (constructive) vs roughly 10–14 per minute (destructive).",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q04",
        question:
          "Explain how **wave refraction** changes wave energy along a coastline of headlands and bays, and state one resulting landform effect on a headland and one inside a bay. [4 marks]",
        marks: 4,
        modelAnswer:
          "As waves move into shallower water off a protruding headland, they slow down and bend (refract) around it. This refraction concentrates wave energy directly onto the headland sides and tip, where intense hydraulic action and abrasion carve erosional features such as caves, arches and stacks. At the same time, wave energy spreads out across the neighbouring bay, leaving the water much calmer and more sheltered. Because waves lose energy in the sheltered bay, they drop their load and deposit sandy beaches.",
        markScheme: [
          {
            point: "Waves slow in shallower water off a headland and bend (refract) around it",
            keywords: ["bend", "refract", "shallow", "slow"],
          },
          {
            point: "Wave energy is concentrated on the headland, carving caves, arches or stacks",
            keywords: ["concentrate", "focus", "cave", "arch", "stack"],
          },
          {
            point: "Wave energy spreads out across the neighbouring bay, making it sheltered and calmer",
            keywords: ["spread", "shelter", "calm", "lower energy", "less energy"],
          },
          {
            point: "Loss of energy in the bay leads to deposition, forming a sandy beach",
            keywords: ["deposit", "beach", "sand", "drop"],
          },
        ],
        commonError:
          "Stating that bays receive stronger waves because they are curved inland, instead of explaining that refraction concentrates energy on headlands and spreads it out in bays.",
        difficulty: "core",
        guideRef: "headlands-bays",
        hints: [
          "Start with why waves bend as they reach the shallower water in front of a sticking-out headland.",
          "Link concentrated energy to an erosional headland landform, and spread-out energy to a depositional bay landform.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q05",
        question:
          "Explain how **freeze–thaw weathering** and **marine erosion** work together to make a coastal arch such as **Durdle Door** eventually collapse into a stack. [4 marks]",
        marks: 4,
        modelAnswer:
          "At sea level, waves continuously attack the base and sides of the limestone arch through hydraulic action and abrasion, undercutting the supports and widening the gap. Meanwhile, sub-aerial freeze–thaw weathering attacks the roof from above: rainwater enters cracks in the rock, freezes in cold weather, and expands by about 9%, prising the cracks wider over repeated cycles. Together, undercutting from below and weathering from above leave the arch roof too thin and heavy to support its own weight. Eventually the roof collapses under gravity into the sea, leaving the seaward pillar standing isolated as a stack.",
        markScheme: [
          {
            point: "Waves attack the arch base by hydraulic action and abrasion, widening the gap / undercutting supports",
            keywords: ["base", "hydraulic", "abrasion", "widen", "undercut"],
          },
          {
            point: "Freeze–thaw: water enters roof cracks, freezes and expands by about 9%, prising rock apart",
            keywords: ["9%", "expand", "freezes", "cracks", "prises"],
          },
          {
            point: "Repeated weakening from above and erosion below leaves the roof unsupported and too heavy",
            keywords: ["unsupported", "heavy", "weight", "weaken", "above"],
          },
          {
            point: "The arch roof collapses under gravity, leaving an isolated pillar (stack)",
            keywords: ["collapse", "gravity", "pillar", "isolated", "falls"],
          },
        ],
        commonError:
          "Writing that sea waves smash over the top of the arch to erode the roof, instead of distinguishing marine erosion at the base from weathering on the roof.",
        difficulty: "core",
        guideRef: "cave-arch-stack",
        hints: [
          "Split the attack into two zones: what happens at the base in the sea, and what happens to the roof in the open air?",
          "Include the detail of how freeze–thaw breaks rock (ice expands by about 9% in cracks).",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q06",
        question:
          "Explain **three** pieces of field or map evidence that a geographer can use to determine the direction of **longshore drift** along a coastline. [3 marks]",
        marks: 3,
        modelAnswer:
          "First, a geographer can inspect groynes: sand and shingle pile up much higher and wider on the updrift side of each groyne (the side sediment arrives from), showing drift flows from the piled side towards the lower side. Second, on a map, a spit extending out across a bay or river mouth grows in the direction that longshore drift is carrying sediment, such as Spurn Head growing southwards. Third, during fieldwork, students can paint or tag pebbles, place them at the water's edge, and measure which direction along the beach they have travelled after a few hours.",
        markScheme: [
          {
            point: "Groynes: sediment piles higher/wider on the updrift side (the side drift arrives from)",
            keywords: ["groyne", "updrift", "pile", "higher", "wider"],
          },
          {
            point: "Spits: a spit extends across an estuary or bay in the direction of drift (e.g. Spurn Head southwards)",
            keywords: ["spit", "estuary", "extends", "grows", "spurn"],
          },
          {
            point: "Fieldwork tracer pebbles: painted or tagged pebbles placed at the shore show direction moved after a few hours",
            keywords: ["paint", "tag", "tracer", "pebble", "hours", "measure"],
          },
        ],
        commonError:
          "Naming groynes or spits without explaining how to read the direction from them (for example, saying sand piles up on the downdrift side instead of the updrift side).",
        difficulty: "core",
        guideRef: "longshore-drift",
        hints: [
          "Think of one coastal defence structure, one depositional landform on a map, and one hands-on beach fieldwork experiment.",
          "For each clue, explain clearly which side or direction tells you the drift path.",
        ],
        strategy: "Work it out from the map",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q07",
        question:
          "Explain why **shingle beaches** are steeper than **sandy beaches**, and describe how pebble size changes along **Chesil Beach** in Dorset. [4 marks]",
        marks: 4,
        modelAnswer:
          "Shingle beaches are made of large pebbles with wide gaps between them, so seawater soaks quickly down into the beach after a wave breaks. Because so much water drains into the pebbles, the backwash is weak and cannot drag shingle far back down the slope, leaving pebbles stacked into a steeper profile. On a sandy beach, tightly packed fine grains stop water draining quickly, so a stronger backwash drags sand smoothly back down to create a gently sloping beach. Along Chesil Beach in Dorset — a shingle ridge roughly 29 km long joining the Isle of Portland to the mainland — the pebbles are naturally graded, with the largest pebbles at the Portland end and progressively smaller ones towards the west.",
        markScheme: [
          {
            point: "Water soaks quickly down between large shingle pebbles",
            keywords: ["soaks", "drains", "percolate", "gaps", "spaces"],
          },
          {
            point: "Weak backwash leaves shingle high up, building a steeper slope",
            keywords: ["weak backwash", "steeper", "cannot drag", "high up"],
          },
          {
            point: "Sandy beaches hold water on the surface so stronger backwash drags sand into a gentle slope",
            keywords: ["gentle", "gently", "fine", "tightly", "drags sand"],
          },
          {
            point: "Chesil Beach (~29 km) has graded pebbles: largest at the Portland end, smaller towards the west",
            keywords: ["graded", "largest", "portland", "smaller", "west", "29"],
          },
        ],
        commonError:
          "Saying shingle beaches are steeper just because pebbles are heavier, without explaining how fast water percolation weakens the backwash.",
        difficulty: "core",
        guideRef: "depositional-landforms",
        hints: [
          "Compare how easily water sinks into gaps between big pebbles versus tiny sand grains.",
          "Recall which end of Chesil Beach has the biggest pebbles and which way they get smaller.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q08",
        question:
          P3_FIELDWORK_TABLE +
          "\n\nCalculate the average hourly rate of drift on **Day 1** and **Day 3**, and explain why the direction of pebble movement changed across all three days. [4 marks]",
        marks: 4,
        modelAnswer:
          "On Day 1 the drift rate is 42 ÷ 3 = 14 m per hour eastwards, and on Day 3 the drift rate is 24 ÷ 2 = 12 m per hour westwards. On Day 1, the south-west wind pushes waves and swash diagonally up the beach towards the north-east while gravity pulls backwash straight south, creating zig-zag drift eastwards. On Day 2, waves arrive straight onshore from the south, so swash goes straight north and backwash drains straight back south along the same line, producing zero net sideways movement. On Day 3, the wind shifts to the south-east, pushing swash diagonally north-west while backwash still flows straight south, reversing the net drift westwards.",
        markScheme: [
          {
            point: "Calculates both hourly rates correctly: Day 1 = 14 m/h east and Day 3 = 12 m/h west",
            keywords: ["14", "12"],
          },
          {
            point: "Day 1: south-west wind angles swash north-east while gravity pulls backwash straight south → eastwards zig-zag",
            keywords: ["north-east", "gravity", "zig-zag", "angle"],
          },
          {
            point: "Day 2: waves arrive straight on so swash and backwash follow the same up-and-down line → no net drift",
            keywords: ["same line", "zero", "no net", "straight north", "up-and-down"],
          },
          {
            point: "Day 3: south-east wind angles swash north-west while backwash stays straight south → drift reverses westwards",
            keywords: ["north-west", "revers", "westward"],
          },
        ],
        commonError:
          "Dividing by the 15 pebbles instead of the hours, or claiming backwash changed angle to push pebbles west on Day 3.",
        difficulty: "challenge",
        guideRef: "longshore-drift",
        hints: [
          "Rate = average distance ÷ duration in hours (ignore the 15 pebbles because the distance is already an average).",
          "In every single day, gravity pulls backwash straight south — only the swash direction changes with the wind.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q09",
        question:
          "Compare how a **recurved sea wall** and **rock armour (rip-rap)** deal with incoming wave energy, and explain one drawback of each defence. [4 marks]",
        marks: 4,
        modelAnswer:
          "A recurved concrete sea wall has a curved face that reflects incoming wave energy back out to sea, stopping waves overtopping the promenade. However, sea walls are very expensive (roughly £5,000–£10,000 per metre) and the reflected wave energy scours away the beach directly in front of the wall. Rock armour piles large boulders at the foot of a cliff or wall to absorb wave energy, because water swirls through the gaps between rocks and loses power. Its drawbacks include high transport costs for imported boulders (roughly £1,000–£3,000 per metre), an unnatural appearance that looks out of place, and hazards for people climbing onto the beach.",
        markScheme: [
          {
            point: "Recurved sea wall reflects wave energy back out to sea",
            keywords: ["reflect", "curved", "back out"],
          },
          {
            point: "Sea wall drawback: very expensive (~£5,000–£10,000/m) and/or reflected waves scour the beach in front",
            keywords: ["expensive", "5,000", "10,000", "scour"],
          },
          {
            point: "Rock armour boulders absorb wave energy as water swirls through gaps",
            keywords: ["absorb", "boulder", "gaps", "swirl"],
          },
          {
            point: "Rock armour drawback: shipped/imported rock looks out of place, ugly, or dangerous/harder beach access",
            keywords: ["out of place", "ugly", "shipped", "import", "dangerous", "access", "climb"],
          },
        ],
        commonError:
          "Saying both defences 'block waves' without distinguishing reflection (sea wall) from energy absorption (rock armour).",
        difficulty: "challenge",
        guideRef: "coastal-management",
        hints: [
          "Use the two key physics verbs from the guide: reflect vs absorb.",
          "Match one specific, accurate drawback (cost, beach scour, appearance or access) to each structure.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-landforms-p3-q10",
        question:
          "'Managed retreat is always a better option than building sea walls.' To what extent do you agree? Use figures and named examples in your answer. [6 marks]",
        marks: 6,
        modelAnswer:
          "Managed retreat has clear advantages on low-value coastlines: its building cost is low compared with concrete structures, and allowing the sea to flood flat farmland creates salt marsh that naturally absorbs wave energy and builds wildlife habitats. In contrast, sea walls are very expensive — roughly £5,000–£10,000 per metre — and reflected waves can scour away the beach in front. However, managed retreat is not always better because landowners lose homes or farmland and often require compensation, and it is impossible where valuable towns or cities cannot move inland. Sea walls provide strong, reliable protection where the benefit–cost ratio is well above 1: for example, Singapore protects roughly 70% or more of its coastline with hard defences such as sea walls and rock revetments because its reclaimed urban land and infrastructure are too dense and valuable to abandon, just as Malé in the Maldives needs a surrounding sea wall. Overall, I partly disagree with the word 'always': managed retreat is better value and more sustainable for low-value rural stretches, but sea walls remain essential where high-value settlements and critical infrastructure are at risk.",
        markScheme: [
          {
            point: "Case for managed retreat: low building cost, creates salt marsh that absorbs wave energy / wildlife habitat",
            keywords: ["low", "salt marsh", "absorb", "habitat", "wildlife"],
          },
          {
            point: "Drawback of managed retreat: owners lose land/homes, need compensation, unsuitable for dense towns",
            keywords: ["lose", "compensation", "farmer", "impossible", "abandon"],
          },
          {
            point: "Case for sea walls: strong reliable protection for high-value settlements / benefit–cost ratio above 1",
            keywords: ["strong", "reliable", "high-value", "valuable", "ratio", "infrastructure"],
          },
          {
            point: "Drawback of sea walls: very expensive (roughly £5,000–£10,000/m) and reflected waves scour beach",
            keywords: ["5,000", "10,000", "expensive", "scour", "reflect"],
          },
          {
            point: "Uses a named case study with detail (e.g. Singapore 70%+ hard defences / Malé / Holderness)",
            keywords: ["singapore", "70", "maldives", "holderness", "mappleton"],
          },
          {
            point: "Reaches a balanced, justified judgement challenging 'always' (depends on land value and space)",
            keywords: ["overall", "partly", "depends", "conclusion", "disagree", "therefore"],
          },
        ],
        commonError:
          "Agreeing or disagreeing completely without weighing both strategies, quoting costs/examples, or qualifying 'always' with land value.",
        difficulty: "challenge",
        guideRef: "coastal-management",
        hints: [
          "Challenge the extreme word 'always' — ask where managed retreat works well and where it cannot work.",
          "Include rough sea-wall costs (£5,000–£10,000/m) and a named contrast such as Singapore versus rural farmland.",
          "Finish with a clear 'Overall...' judgement explaining what the best choice depends on.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (10 written questions)
  // =========================================================================
  {
    id: "coastal-landforms-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "coastal-landforms-p4-q01",
        question:
          "Explain how **solution (corrosion)** erodes coastlines made of **chalk** or **limestone**. [2 marks]",
        marks: 2,
        modelAnswer:
          "Seawater reacts chemically with soluble minerals in the rock and slowly dissolves them. Because chalk and limestone contain calcium carbonate, seawater dissolves this mineral and carries it away invisibly in the water.",
        markScheme: [
          {
            point: "Seawater chemically dissolves minerals from the rock",
            keywords: ["dissolve", "chemical", "minerals", "seawater"],
          },
          {
            point: "Specifically affects calcium carbonate in chalk/limestone, carrying it away invisibly",
            keywords: ["calcium carbonate", "invisibly", "carried away", "slowly"],
          },
        ],
        commonError:
          "Confusing solution with suspension by saying the dissolved rock turns the sea muddy or cloudy.",
        difficulty: "warmup",
        guideRef: "headlands-bays",
        hints: ["Name the soluble mineral found in chalk and limestone, and explain how seawater removes it."],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q02",
        question:
          "Explain why **beach nourishment** and **dune regeneration** are both classed as **soft engineering**. [3 marks]",
        marks: 3,
        modelAnswer:
          "Soft engineering works with natural coastal processes rather than building rigid artificial structures to resist the sea. Beach nourishment adds sand or shingle (often dredged offshore) to widen the beach so it naturally absorbs wave energy before waves reach cliffs or towns. Dune regeneration plants marram grass and puts up fencing to trap wind-blown sand and stabilise dunes as a natural shock absorber.",
        markScheme: [
          {
            point: "Defines soft engineering as working with natural processes rather than rigid artificial barriers",
            keywords: ["natural", "processes", "work with", "artificial"],
          },
          {
            point: "Beach nourishment adds sand/shingle to widen the beach so it absorbs wave energy",
            keywords: ["dredged", "widen", "absorb", "sand", "shingle"],
          },
          {
            point: "Dune regeneration plants marram grass and uses fences to trap sand and stabilise dunes",
            keywords: ["marram", "grass", "fenc", "trap", "stabilis"],
          },
        ],
        commonError:
          "Claiming soft engineering means 'doing nothing' or 'never costing money' — both strategies require active management and funding.",
        difficulty: "warmup",
        guideRef: "coastal-management",
        hints: ["Start with what makes any strategy 'soft engineering', then briefly show how each of the two methods copies or enlarges nature."],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q03",
        question:
          "With reference to the **Swanage coastline** on the Isle of Purbeck in Dorset, explain how local geology controls the positions of its bays and headlands. [4 marks]",
        marks: 4,
        modelAnswer:
          "The Isle of Purbeck is a discordant coastline where bands of alternating resistant and less resistant rock run roughly west to east and meet the east-facing sea at right angles. Because of differential erosion, soft sands and clays erode quickly into curved bays: Studland Bay in the north and Swanage Bay (cut into soft Wealden clays and sands) further south. Between those bays, hard chalk resists wave attack and juts out as the headland of Handfast Point, where Old Harry Rocks stand. South of Swanage Bay, resistant Purbeck and Portland limestone forms another steep headland at Durlston Head.",
        markScheme: [
          {
            point: "Identifies a discordant coast: rock bands run west–east at right angles to the coast",
            keywords: ["discordant", "right angles", "west to east", "perpendicular"],
          },
          {
            point: "Soft sands and clays (Wealden clays) erode quickly to form Studland Bay and Swanage Bay",
            keywords: ["studland", "wealden", "soft", "clay", "quickly"],
          },
          {
            point: "Hard chalk resists erosion and sticks out as the headland of Handfast Point (Old Harry Rocks)",
            keywords: ["chalk", "handfast", "old harry", "resistant"],
          },
          {
            point: "Hard Purbeck and Portland limestone forms the headland of Durlston Head in the south",
            keywords: ["limestone", "durlston", "purbeck", "portland"],
          },
        ],
        commonError:
          "Explaining differential erosion in general terms without naming the actual Dorset rock types and bays/headlands (Studland Bay, Handfast Point, Swanage Bay, Durlston Head).",
        difficulty: "core",
        guideRef: "headlands-bays",
        hints: [
          "State the coastline type first (discordant vs concordant) and how the bands meet the sea.",
          "Walk north to south naming all four landforms and matching each to soft sand/clay, hard chalk, or hard limestone.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q04",
        question:
          "A coastal survey measures a rocky **wave-cut platform** at **160 m wide** in front of a cliff retreating at an average of **0.4 m per year**. Calculate the approximate age of the platform, explain the cliff-retreat process that created it, and give **one** reason why your answer is only a rough estimate. [4 marks]",
        marks: 4,
        modelAnswer:
          "Assuming the platform width equals total retreat, time = distance ÷ rate = 160 ÷ 0.4 = 400 years. Waves erode the foot of the cliff between high and low tide by hydraulic action and abrasion, cutting a wave-cut notch and leaving an overhang above. Weathering weakens the cliff top until the heavy overhang collapses and waves wash the rubble away; repeating this cycle makes the cliff retreat inland, leaving the gently sloping rocky platform behind. However, 400 years is only a rough estimate because real cliff retreat rates vary from year to year as storm frequency, rock joints and sea level change.",
        markScheme: [
          {
            point: "Calculates approximate age correctly: 160 ÷ 0.4 = 400 years",
            keywords: ["400", "160 ÷ 0.4", "160 / 0.4"],
          },
          {
            point: "Waves erode cliff base between high and low tide (hydraulic action/abrasion) to cut a notch and overhang",
            keywords: ["notch", "overhang", "hydraulic", "abrasion", "base"],
          },
          {
            point: "Overhang collapses, waves remove debris and repeated retreat leaves the gently sloping platform",
            keywords: ["collapse", "repeat", "retreat", "gently", "rubble", "debris"],
          },
          {
            point: "Explains why it is only a rough estimate: real retreat rates vary over time (storms, sea level, rock weakness)",
            keywords: ["vary", "change", "storm", "constant", "steady", "fluctuate"],
          },
        ],
        commonError:
          "Multiplying 160 × 0.4 = 64 years instead of dividing, or forgetting to explain why a steady-rate calculation is only approximate.",
        difficulty: "core",
        guideRef: "cave-arch-stack",
        hints: [
          "Time = distance ÷ rate (dividing by 0.4 makes the number bigger, not smaller!).",
          "Include the full cycle: notch → overhang → collapse → repeated retreat → platform, then question whether retreat rate stays identical every year.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q05",
        question:
          "Explain why the **Holderness coast** in East Yorkshire erodes so rapidly, and describe what happens to both the **coarser sand/shingle** and the **finest clay** eroded from its cliffs. [4 marks]",
        marks: 4,
        modelAnswer:
          "The Holderness cliffs are composed of soft boulder clay (till), which breaks apart easily, so the coast retreats roughly 1.5–2 m a year on average — one of the fastest rates in Europe. Powerful waves arrive mainly from the north-east across the open North Sea, attacking the base of the weak cliffs with high energy. Once eroded, the coarser sand and shingle are carried southwards along the coast by longshore drift, building and feeding the spit of Spurn Head at the mouth of the Humber estuary. Meanwhile, some of the finest clay particles are too light to settle quickly on the beach and are carried away out to sea in suspension.",
        markScheme: [
          {
            point: "Cliffs are made of soft boulder clay (till), eroding roughly 1.5–2 m per year",
            keywords: ["boulder clay", "till", "soft", "1.5", "2 m"],
          },
          {
            point: "Energetic waves arrive mainly from the north-east across the open North Sea",
            keywords: ["north-east", "north sea", "open", "energy", "powerful"],
          },
          {
            point: "Coarser sand and shingle move southwards by longshore drift to feed Spurn Head (Humber estuary)",
            keywords: ["south", "longshore drift", "spurn", "humber"],
          },
          {
            point: "Finest clay is carried away out to sea in suspension",
            keywords: ["suspension", "out to sea", "offshore", "murky"],
          },
        ],
        commonError:
          "Claiming all eroded Holderness material reaches Spurn Head, forgetting that much of the finest clay is swept out to sea in suspension.",
        difficulty: "core",
        guideRef: "longshore-drift",
        hints: [
          "Give two causes of rapid erosion: rock type and incoming wave direction/exposure.",
          "Track the two sediment fractions separately: southward longshore drift for sand/shingle, suspension for fine clay.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q06",
        question:
          "Explain how **wave energy** and **particle weight** together account for the different sediments deposited on the **exposed seaward side** of a spit compared with the **sheltered water behind** it. [4 marks]",
        marks: 4,
        modelAnswer:
          "Moving seawater can carry sediment only while it has enough energy, and heavier particles require more energy to keep moving than lighter ones. On the exposed outer side of a spit, waves still have considerable energy, so as they slow slightly past the bend in the coast, the heaviest load — sand and shingle — drops out first to build the narrow ridge. Behind the spit, the land blocks incoming waves so the water is sheltered and extremely calm with very little energy. Only in this very calm water can the finest, lightest particles of mud and silt finally settle out, allowing salt-tolerant plants to colonise and form a salt marsh.",
        markScheme: [
          {
            point: "Heavier particles need more wave energy to keep moving than lighter particles",
            keywords: ["heavier", "more energy", "lighter", "load"],
          },
          {
            point: "On the exposed outer side, sand and shingle drop first when waves slow slightly",
            keywords: ["sand", "shingle", "first", "ridge", "slow"],
          },
          {
            point: "Behind the spit, waves are blocked so water is very calm with minimal energy",
            keywords: ["calm", "blocked", "very little", "minimal", "still"],
          },
          {
            point: "Fine mud and silt settle last in the calm water and plants colonise to form a salt marsh",
            keywords: ["mud", "silt", "salt marsh", "colonise", "plants"],
          },
        ],
        commonError:
          "Saying 'sand stops on one side and mud goes to the other' without explaining the physical link between energy loss and particle weight.",
        difficulty: "core",
        guideRef: "depositional-landforms",
        hints: [
          "Start with the rule: heavier material needs more energy to stay moving, so it drops first.",
          "Contrast wave energy on the open outer ridge with the blocked, still water behind the spit.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q07",
        question:
          "Using named UK examples, explain why a **tombolo** is classified differently from both a **spit** and a **bar**. [4 marks]",
        marks: 4,
        modelAnswer:
          "A tombolo is a depositional ridge of sand or shingle that connects the mainland directly to an offshore island, rather than ending in open water or bridging two headlands. The classic UK example is Chesil Beach in Dorset, a shingle ridge roughly 29 km long that links the Isle of Portland to the mainland with the Fleet Lagoon behind it (also described as a barrier beach). In contrast, a spit such as Spurn Head on the Holderness coast is attached to the land at one end only, leaving a free hooked end stretching into the sea or across a river estuary. A bar such as Slapton Sands in Devon stretches completely across a bay between two mainland headlands, cutting off a freshwater lagoon (Slapton Ley) rather than joining an island.",
        markScheme: [
          {
            point: "Defines a tombolo as a sand/shingle ridge joining the mainland to an island",
            keywords: ["island", "mainland", "join", "link", "connect"],
          },
          {
            point: "Gives Chesil Beach (Dorset, ~29 km) linking the Isle of Portland as the named tombolo example",
            keywords: ["chesil", "portland", "fleet", "29"],
          },
          {
            point: "Contrasts with a spit: attached at one end only with a free end (e.g. Spurn Head)",
            keywords: ["one end", "free", "spurn", "estuary", "hook"],
          },
          {
            point: "Contrasts with a bar: joins two headlands across a bay trapping a lagoon (e.g. Slapton Sands / Slapton Ley)",
            keywords: ["two headlands", "across a bay", "slapton", "lagoon"],
          },
        ],
        commonError:
          "Calling Chesil Beach a spit without mentioning the Isle of Portland, or failing to include named UK examples for the comparisons.",
        difficulty: "core",
        guideRef: "depositional-landforms",
        hints: [
          "Check what each ridge connects at its two ends: land-to-sea (spit), headland-to-headland (bar), or mainland-to-island (tombolo).",
          "Name one UK example for each: Chesil Beach, Spurn Head, and Slapton Sands.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q08",
        question:
          "Explain why **cracks, joints and faults** are just as important as **rock resistance** in creating caves, arches and stacks, referring to named coastal examples. [4 marks]",
        marks: 4,
        modelAnswer:
          "Hard, resistant rocks such as chalk and limestone erode slowly enough to remain standing as steep headlands instead of retreating quickly into bays. However, if a hard rock were completely solid and unbroken, waves could only wear its outer face smoothly back rather than carving tunnels through it. Joints, cracks and faults provide essential lines of weakness where hydraulic action can compress air and water and abrasion can widen cavities into caves, then arches and finally isolated stacks. This explains why dramatic arches and stacks form in jointed hard rocks — such as the Portland limestone arch of Durdle Door, the chalk stacks of Old Harry Rocks and the Needles, or the limestone stacks of the Twelve Apostles in Australia.",
        markScheme: [
          {
            point: "Hard resistant rocks (chalk/limestone) resist rapid retreat so they stay standing as headlands",
            keywords: ["resistant", "headland", "slowly", "chalk", "limestone"],
          },
          {
            point: "Unbroken solid rock would retreat smoothly without forming caves or arches",
            keywords: ["unbroken", "solid", "smooth", "without"],
          },
          {
            point: "Joints/faults act as lines of weakness exploited by hydraulic action and abrasion to carve caves → arches → stacks",
            keywords: ["weakness", "hydraulic", "abrasion", "widen", "tunnel"],
          },
          {
            point: "Uses named examples (e.g. Durdle Door, Old Harry Rocks, the Needles, Twelve Apostles)",
            keywords: ["durdle door", "old harry", "needles", "twelve apostles"],
          },
        ],
        commonError:
          "Assuming every hard rock automatically forms arches and stacks, overlooking the vital role of structural joints and faults.",
        difficulty: "challenge",
        guideRef: "cave-arch-stack",
        hints: [
          "Ask what happens when waves hit a hard rock WITH many vertical joints versus a hard rock with almost NO joints.",
          "Name the erosion processes that exploit cracks, plus at least two named examples from the guide.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q09",
        question:
          P4_CBA_TABLE +
          "\n\nCalculate the **total cost** and **benefit–cost ratio** of both proposals, decide which scheme is economically justified, and suggest **one** non-financial drawback of Scheme A and **one** better-suited alternative for Scheme B. [5 marks]",
        marks: 5,
        modelAnswer:
          "Scheme A costs 600 × £8,000 = £4,800,000 (£4.8 million), giving a benefit–cost ratio of 24 ÷ 4.8 = 5. Scheme B costs 500 × £2,000 = £1,000,000 (£1 million), giving a benefit–cost ratio of 0.5 ÷ 1 = 0.5. Because a ratio above 1 means benefits outweigh costs, only Scheme A is justified on economic grounds (protecting £5 of town property for every £1 spent), whereas Scheme B spends twice as much as the farmland is worth. Even so, Scheme A carries non-financial drawbacks: reflected wave energy can scour away the beach in front of the wall and concrete walls can look ugly or disrupt beach access. For Scheme B, a more suitable option is managed retreat — allowing the low-value grazing fields to flood into wave-absorbing salt marsh (compensating the farmer) — or using much cheaper gabions or dune regeneration.",
        markScheme: [
          {
            point: "Scheme A: total cost £4.8 million (£4,800,000) and benefit–cost ratio = 5",
            keywords: ["4.8", "4,800,000", "5"],
          },
          {
            point: "Scheme B: total cost £1 million (£1,000,000) and benefit–cost ratio = 0.5",
            keywords: ["1,000,000", "1 million", "0.5"],
          },
          {
            point: "Judges economic viability using threshold of 1: Scheme A justified (>1), Scheme B not justified (<1)",
            keywords: ["above 1", "below 1", "outweigh", "justified", "twice"],
          },
          {
            point: "Identifies a valid non-financial drawback of Scheme A (beach scour, appearance, maintenance, access)",
            keywords: ["scour", "ugly", "reflect", "access", "maintenance"],
          },
          {
            point: "Suggests a realistic alternative for Scheme B (managed retreat creating salt marsh + compensation, or cheap gabions/dunes)",
            keywords: ["managed retreat", "salt marsh", "compensation", "gabion", "dune"],
          },
        ],
        commonError:
          "Dividing cost by benefit (giving 0.2 and 2) instead of benefit ÷ cost, or stopping after the maths without addressing drawbacks and alternatives.",
        difficulty: "challenge",
        guideRef: "coastal-management",
        hints: [
          "Cost = length × cost per metre; Benefit–cost ratio = value protected ÷ total cost.",
          "Check each ratio against 1: above 1 = benefits outweigh costs.",
          "Do not forget the final two parts: one drawback of a concrete wall at Scheme A, and one cheaper/softer option for Scheme B.",
        ],
        strategy: "Use figures from the source",
      },
      {
        kind: "written",
        id: "coastal-landforms-p4-q10",
        question:
          "'Singapore should rely mainly on nature-based soft engineering rather than hard engineering to deal with future sea-level rise.' Evaluate this statement using named Singapore examples and figures. [6 marks]",
        marks: 6,
        modelAnswer:
          "Mean sea level around Singapore could rise by up to about 1 m by 2100, and PUB — Singapore's national coastal protection agency since 2020 — estimates coastal protection could cost S$100 billion or more over roughly a century. Nature-based soft engineering offers real benefits: mangroves at Sungei Buloh and Pulau Ubin trap sediment, absorb wave energy naturally, look attractive and sustain wildlife habitats at lower cost than concrete walls. However, Singapore cannot rely mainly on soft engineering alone because it is a densely populated island city-state where reclamation has already expanded land area by roughly a quarter since the 1960s, leaving no inland space for managed retreat and huge urban assets right along the water. Consequently, hard and major engineered defences remain essential: roughly 70% or more of Singapore's coastline already has sea walls or rock revetments, East Coast Park uses offshore rock breakwaters to hold reclaimed sandy beaches, new reclaimed land must sit at least about 4 m above mean sea level, and major schemes such as the Pulau Tekong polder (dyke-protected land) and the Long Island reclamation and reservoir study are being developed. Still, hard engineering alone is enormously expensive (S$100 billion or more) and alters natural shorelines. Overall, I largely disagree with relying mainly on soft engineering: Singapore needs a hybrid strategy — strong hard engineering and raised reclamation for dense ports, housing and infrastructure, combined with nature-based mangroves wherever natural shores remain.",
        markScheme: [
          {
            point: "States scale of sea-level challenge and planning (up to ~1 m by 2100, PUB since 2020, S$100 billion+ over a century)",
            keywords: ["1 m", "2100", "pub", "100 billion", "century"],
          },
          {
            point: "Case for nature-based soft approaches: mangroves at Sungei Buloh / Pulau Ubin trap sediment, absorb waves, support habitats",
            keywords: ["mangrove", "sungei buloh", "pulau ubin", "trap", "habitat"],
          },
          {
            point: "Limitation of soft engineering alone: dense island city-state (~25% reclaimed since 1960s) with no space for managed retreat",
            keywords: ["quarter", "25%", "dense", "no space", "managed retreat", "reclaim"],
          },
          {
            point: "Hard/engineered Singapore examples with figures (70%+ sea walls/revetments, 4 m platform level, East Coast Park breakwaters, Pulau Tekong polder, Long Island)",
            keywords: ["70", "4 m", "east coast", "breakwater", "polder", "tekong", "long island"],
          },
          {
            point: "Drawback of hard engineering (enormous cost S$100bn+, alters natural shoreline/ecosystems)",
            keywords: ["expensive", "cost", "alter", "disrupt", "ecosystem", "artificial"],
          },
          {
            point: "Balanced justified conclusion advocating a hybrid mix (hard defences for urban/critical land + mangroves where possible)",
            keywords: ["overall", "hybrid", "combin", "disagree", "conclusion", "both"],
          },
        ],
        commonError:
          "Listing Singapore facts without weighing nature-based approaches against engineered structures and reaching a clear overall judgement.",
        difficulty: "challenge",
        guideRef: "coastal-management",
        hints: [
          "Give a clear case FOR Singapore's nature-based defences first (Sungei Buloh, Pulau Ubin mangroves).",
          "Then explain why a crowded island city-state with ~25% reclaimed land cannot rely mainly on soft approaches alone, citing PUB's hard/engineered projects.",
          "End with a balanced judgement on whether a hybrid combination is better than relying mainly on one approach.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
