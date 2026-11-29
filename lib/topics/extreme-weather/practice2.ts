// Extreme Weather & Forecasting — Written Papers 3 and 4 (20 written exam-style questions).
// Paper 3: definitions, physical mechanisms, Singapore floods/squalls, data analysis and Bangladesh 3 Ps.
// Paper 4: synoptic charts, monsoons, instruments, primary vs secondary impacts and global comparisons.
import type { Paper } from "../../types.ts";

const P3_WIND_TABLE = `**Resource: daily mean wind speed recorded at a school weather station over one week.**

| Day | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|---|---|---|---|---|---|---|---|
| Mean wind speed (km/h) | 14 | 16 | 12 | 88 | 15 | 13 | 17 |`;

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 — Mechanisms, Data & Warnings (10 written questions)
  // =========================================================================
  {
    id: "extreme-weather-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "extreme-weather-p3-q01",
        question:
          "Explain what makes weather **'extreme'**, using **Dubai** and **London** at 35 °C to show why location matters. [2 marks]",
        marks: 2,
        modelAnswer:
          "Weather is classed as extreme when conditions are far more severe than normal for a particular place and season — much hotter, colder, wetter, drier or windier — and can damage property, harm people or disrupt daily life. A reading of 35 °C is just an ordinary summer afternoon in Dubai, whereas in London it is far above usual temperatures and creates a dangerous heatwave.",
        markScheme: [
          {
            point: "Defines extreme weather as much more severe than usual for a place/season, causing damage, harm or disruption",
            keywords: ["severe", "unusual", "normal", "damage", "harm", "disrupt"],
          },
          {
            point: "Contrasts 35 °C as an ordinary summer day in Dubai versus a dangerous heatwave in London",
            keywords: ["ordinary", "heatwave", "dangerous", "usual", "summer"],
          },
        ],
        commonError: "Saying 'extreme weather is any temperature over 30 °C' — extreme always depends on what is normal for that location and season.",
        difficulty: "warmup",
        guideRef: "types-of-extreme-weather",
        hints: ["Include both unusual severity for the season/place and the idea of harm or disruption, then contrast how Dubai and London experience 35 °C."],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q02",
        question:
          "Explain how a **wind vane** works and why a **'north wind'** does **not** blow towards the north. [2 marks]",
        marks: 2,
        modelAnswer:
          "Moving air pushes the broad tail of the vane downwind, which swings the narrow arrowhead around to point directly into the oncoming breeze. Because meteorologists name winds after the compass point they come from, a north wind originates in the north and travels southwards.",
        markScheme: [
          {
            point: "Broad tail is pushed downwind so the narrow arrowhead swings round to face into the wind",
            keywords: ["tail", "downwind", "arrowhead", "into the", "comes from"],
          },
          {
            point: "Winds are named after where they come from, so a north wind blows from the north towards the south",
            keywords: ["named after", "come from", "originates", "south", "southwards"],
          },
        ],
        commonError: "Writing that a wind vane arrow points in the direction the wind is heading towards, or thinking a north wind blows northwards.",
        difficulty: "warmup",
        guideRef: "measuring-weather",
        hints: ["Compare the two ends of a wind vane — which end catches the breeze like a sail, and where does the pointer face?"],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q03",
        question:
          "Explain how a **Sumatra squall** forms overnight and why it usually reaches **Singapore** before dawn. [3 marks]",
        marks: 3,
        modelAnswer:
          "At night, land breezes blow off both Sumatra and the Malay Peninsula and collide over the Strait of Malacca. Where these breezes converge, air is forced upwards, cooling and condensing into a long line of thunderclouds. Prevailing south-westerly winds then steer the whole storm line eastwards across the strait, so it typically hits Singapore before dawn or in the early morning with sudden 40–80 km/h gusts and heavy rain.",
        markScheme: [
          {
            point: "Night-time land breezes from Sumatra and the Malay Peninsula meet over the Strait of Malacca",
            keywords: ["land breeze", "malay peninsula", "strait of malacca", "meet", "collide"],
          },
          {
            point: "Meeting air is forced upwards, cooling and condensing to build a line of thunderclouds",
            keywords: ["forced upwards", "upward", "rises", "thundercloud", "line of", "condens"],
          },
          {
            point: "South-westerly winds push the line eastwards towards Singapore in the early morning (with gusts ~40–80 km/h and heavy rain)",
            keywords: ["south-west", "east", "early morning", "40", "80", "gusts"],
          },
        ],
        commonError: "Confusing Sumatra squalls with local afternoon convectional thunderstorms — squalls form overnight over the Strait of Malacca and arrive before dawn.",
        difficulty: "core",
        guideRef: "types-of-extreme-weather",
        hints: [
          "Start at night over the water between Sumatra and the Malay Peninsula: what breezes meet there?",
          "Follow the chain: air meeting → air forced upwards → line of clouds → which wind pushes it east?",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q04",
        question:
          "Explain why a **tropical storm** is described as a **heat engine**, and explain what happens when that engine loses its fuel. [3 marks]",
        marks: 3,
        modelAnswer:
          "Over ocean water of at least 26.5 °C, intense evaporation loads warm rising air with water vapour carrying hidden (latent) heat. When this vapour condenses into tall clouds, the latent heat is released, warming the air so it rises even faster, lowering surface pressure further and pulling in more moist air in a self-strengthening loop. Once the system tracks over land or cooler water, evaporation stops and friction increases, starving the storm of energy so the engine stalls and winds weaken.",
        markScheme: [
          {
            point: "Warm ocean water (≥26.5 °C) evaporates so water vapour carries hidden/latent heat upward",
            keywords: ["26.5", "evaporat", "latent", "hidden", "vapour"],
          },
          {
            point: "Condensation releases heat, making air rise faster and deepening low pressure to draw in more moist air",
            keywords: ["condens", "released", "rise even faster", "low pressure", "loop", "pulls in"],
          },
          {
            point: "Moving over land or cooler sea cuts off the energy/moisture supply so the storm stalls and weakens",
            keywords: ["land", "cooler", "cuts off", "starving", "stalls", "weakens", "friction"],
          },
        ],
        commonError: "Saying 'warm air rises' without mentioning latent heat released during condensation — condensation heat is what keeps accelerating the updraft.",
        difficulty: "core",
        guideRef: "tropical-storms",
        hints: [
          "Think about how evaporation takes heat IN from the sea and condensation lets that heat OUT inside the clouds.",
          "Explain both the strengthening feedback loop over warm ocean AND what happens when the storm leaves warm water.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q05",
        question:
          "Compare the roles of **geostationary satellites** and **weather radar** in monitoring dangerous weather. [3 marks]",
        marks: 3,
        modelAnswer:
          "Geostationary satellites such as Japan's Himawari stay fixed roughly 36,000 km above the same region, photographing cloud systems every few minutes so forecasters can track a typhoon across an entire ocean for days. Weather radar works from the ground by sending out radio pulses that bounce off raindrops, showing precisely where precipitation is falling and how heavy it is right now. Whereas satellites provide the wide, ocean-scale cloud view, radar supplies real-time local rain detail — for example allowing Singapore's weather service to spot approaching squalls and thunderstorms.",
        markScheme: [
          {
            point: "Satellites (e.g. Himawari, ~36,000 km) photograph clouds from space to track storms across whole oceans",
            keywords: ["himawari", "36,000", "photograph", "clouds", "space", "ocean", "track"],
          },
          {
            point: "Radar sends radio pulses bouncing off raindrops to map exact rainfall location and intensity right now",
            keywords: ["radio", "pulses", "bounce", "raindrop", "how heavy", "right now", "real-time"],
          },
          {
            point: "Clear comparative link contrasting wide ocean-scale tracking (satellites) with local live rainfall detail (radar, e.g. Singapore squalls)",
            keywords: ["whereas", "contrast", "wide", "local", "squall", "singapore"],
          },
        ],
        commonError: "Describing satellites and radar separately without making a direct comparison (scale, what they detect, and what each is best used for).",
        difficulty: "core",
        guideRef: "measuring-weather",
        hints: [
          "Explain what satellites see from 36,000 km up and what radar pulses bounce off near the ground.",
          "Include a clear comparison word such as 'whereas' linking ocean-wide tracking with local real-time rain.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q06",
        question:
          "Contrast the typical weather under a **high-pressure system (anticyclone)** in **summer** with that in **winter**, and explain the air movement behind both. [4 marks]",
        marks: 4,
        modelAnswer:
          "Inside an anticyclone, air sinks slowly towards the ground and is squashed, which warms and dries it so any clouds evaporate, leaving clear skies and light winds. In summer, cloudless skies allow intense sunshine day after day, bringing dry, settled and hot conditions — and if a blocking high stalls, a heatwave can develop. By contrast, in winter those same clear skies let heat escape rapidly from the ground at night, producing very cold, frosty or foggy weather. High pressure therefore means dry, settled skies rather than automatically meaning hot weather.",
        markScheme: [
          {
            point: "Air sinks, warms and dries so clouds evaporate / cannot form, giving clear skies and light winds",
            keywords: ["sinks", "sinking", "squashed", "warms", "evaporate", "clear skies", "light winds"],
          },
          {
            point: "Summer: strong sunshine under clear skies brings dry, hot weather (or blocking-high heatwaves)",
            keywords: ["sunshine", "hot", "heatwave", "blocking", "sunny"],
          },
          {
            point: "Winter: clear skies allow heat to escape at night, causing cold, frosty or foggy conditions",
            keywords: ["cold", "frost", "fog", "escape", "night"],
          },
          {
            point: "Explicit contrast showing high pressure brings dry settled conditions in both seasons rather than always being hot",
            keywords: ["contrast", "whereas", "settled", "dry", "not always hot", "rather than"],
          },
        ],
        commonError: "Writing 'high pressure always brings hot weather' — students forget that clear winter skies cause heat loss, frost and fog.",
        difficulty: "core",
        guideRef: "forecasting",
        hints: [
          "Start with vertical air motion in a high: does air rise or sink, and what does that do to clouds?",
          "Ask what clear skies do during long summer days versus long winter nights.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q07",
        question:
          "Using a named example from **Singapore**, explain why sudden intense downpours cause **flash floods** in built-up cities and describe **two** engineering measures PUB uses to manage them. [4 marks]",
        marks: 4,
        modelAnswer:
          "Short, intense bursts of rain from thunderstorms or Sumatra squalls can dump huge volumes of water within an hour. Because built-up cities like Singapore are covered in impermeable concrete and tarmac, rain cannot soak into the soil and rushes rapidly over the surface; when runoff overwhelms drains, low-lying areas flood quickly — as happened on Orchard Road in June 2010. To reduce this risk, PUB has widened and deepened drains and diversion canals to carry water away faster, and built underground storage such as the Stamford Detention Tank to hold excess storm water temporarily.",
        markScheme: [
          {
            point: "Intense short bursts of rain (e.g. thunderstorms or squalls) arrive faster than water can drain away",
            keywords: ["thunderstorm", "squall", "hour", "overwhelm", "faster", "bursts"],
          },
          {
            point: "Impermeable concrete/tarmac prevents soaking in so rapid runoff floods low-lying sites (e.g. Orchard Road, June 2010)",
            keywords: ["concrete", "tarmac", "impermeable", "soak", "orchard road", "2010"],
          },
          {
            point: "Engineering measure 1: widening drains / building diversion canals (e.g. Stamford Diversion Canal)",
            keywords: ["widened", "wider", "drains", "canal", "diversion"],
          },
          {
            point: "Engineering measure 2: underground water storage tanks (e.g. Stamford Detention Tank) to hold peak runoff",
            keywords: ["stamford", "detention tank", "underground", "storage", "hold"],
          },
        ],
        commonError: "Naming 'typhoons' as the cause of Singapore's flash floods or giving only one generic solution like 'build better drains' without naming Singapore's measures.",
        difficulty: "core",
        guideRef: "types-of-extreme-weather",
        hints: [
          "Explain what concrete surfaces do to heavy rain, and name the famous June 2010 Singapore flood.",
          "Recall two specific drainage and storage projects carried out by PUB.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q08",
        question: `${P3_WIND_TABLE}\n\nUsing calculations from the table, **explain** why the **median** represents a typical day better than the **mean**, and suggest **two** checks the observer should make on Thursday's reading. [4 marks]`,
        marks: 4,
        modelAnswer:
          "Adding all seven days gives a total of 175 km/h, so the mean is 175 ÷ 7 = 25 km/h. Putting the values in order (12, 13, 14, 15, 16, 17, 88) gives a middle value (median) of 15 km/h. Because six of the seven days were between 12 and 17 km/h, Thursday's extreme anomaly of 88 km/h drags the mean far above normal conditions, making 15 km/h a much truer typical value. For Thursday's 88 km/h reading, the observer should check first whether a genuine severe weather event such as a squall struck that day, and second whether an instrument fault or recording mistake occurred.",
        markScheme: [
          {
            point: "Correctly calculates mean = 175 ÷ 7 = 25 km/h",
            keywords: ["175", "25"],
          },
          {
            point: "Correctly orders the values and finds median = 15 km/h",
            keywords: ["15", "middle", "order"],
          },
          {
            point: "Explains that Thursday's anomaly (88 km/h) pulls the mean upward above the six typical days (12–17 km/h)",
            keywords: ["anomaly", "drags", "pulls", "skew", "typical", "six"],
          },
          {
            point: "Suggests checking both whether it was a real weather event (e.g. squall/storm) and whether it was an instrument/recording error",
            keywords: ["real", "genuine", "squall", "mistake", "error", "fault"],
          },
        ],
        commonError: "Forgetting to sort the numbers before finding the median (giving 88 km/h from Thursday's position in the table!), or giving no numerical working.",
        difficulty: "core",
        guideRef: "measuring-weather",
        hints: [
          "Calculate the mean (total ÷ 7) AND list all seven speeds from smallest to largest to find the median.",
          "Notice how many days are actually close to 25 km/h versus 15 km/h.",
          "Whenever you spot an anomaly in weather records, ask two things: real event or error?",
        ],
        strategy: "Look for the anomaly",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q09",
        question:
          "Explain **four** physical factors that combine to create an exceptionally high **storm surge**, and explain why storm surge is often deadlier than wind during a tropical storm. [5 marks]",
        marks: 5,
        modelAnswer:
          "First, very low air pressure in the storm centre lets the sea surface bulge upwards into a dome of water. Second, violent onshore winds push and pile sea water directly against the coastline. Third, a shallow offshore sea allows winds to mound water higher, while a low, gently sloping coast lets that wall of water sweep far inland. Fourth, if landfall coincides with high tide, the surge rides on top of an already raised sea level. Storm surge is often the biggest killer — as when a surge of about 5 m or more struck low-lying Tacloban during Typhoon Haiyan — because fast-rising sea water floods lightweight coastal homes within minutes, drowning people who shelter indoors or fail to understand surge warnings.",
        markScheme: [
          {
            point: "Very low air pressure allows the sea surface to bulge/rise upwards",
            keywords: ["low", "pressure", "bulge", "dome"],
          },
          {
            point: "Strong onshore winds push and pile water onto the coast",
            keywords: ["onshore", "pile", "push"],
          },
          {
            point: "Shallow sea lets water pile up higher and a low, gently sloping coast lets it flood far inland",
            keywords: ["shallow", "gently sloping", "low-lying", "low, gently", "inland"],
          },
          {
            point: "Arrival at high tide adds the surge on top of elevated tidal sea level",
            keywords: ["high tide", "tide", "already raised"],
          },
          {
            point: "Explains deadliness (e.g. sudden wall of water / ~5 m+ in Tacloban during Haiyan drowning residents in low-lying homes)",
            keywords: ["drown", "tacloban", "haiyan", "5 m", "minutes", "wall of water", "floods"],
          },
        ],
        commonError: "Confusing a storm surge with a tsunami (earthquakes cause tsunamis, not weather) or omitting coastal shape and tide timing.",
        difficulty: "challenge",
        guideRef: "tropical-storms",
        hints: [
          "Think of TWO factors inside the storm itself (pressure and wind direction).",
          "Think of TWO factors belonging to the coast and sea (water depth/land slope, and the tide).",
          "Finish by linking sudden deep water to Tacloban during Typhoon Haiyan.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p3-q10",
        question:
          "Using the **Bangladesh** case study (Bhola 1970 compared with Amphan 2020), evaluate how combining **prediction, protection and preparation** cuts loss of life from tropical cyclones. [6 marks]",
        marks: 6,
        modelAnswer:
          "The 1970 Bhola cyclone killed an estimated 300,000–500,000 people across low-lying coastal Bangladesh when communities had little warning and almost nowhere safe to shelter. By contrast, when Cyclone Amphan hit in 2020, roughly 3 million people across Bangladesh and India were evacuated and reported deaths fell to about 130 — still tragic, yet a tiny fraction of 1970. Better prediction through satellites, radar and computer models now tracks Bay of Bengal cyclones days ahead so timely alerts can be issued. Protection has been transformed by constructing thousands of raised concrete cyclone shelters standing above storm-surge height. Preparation turned warnings into action: tens of thousands of trained local volunteers spread alerts door to door and guided families along evacuation routes to shelters. Overall, deaths dropped dramatically only because all three Ps worked together — forecasts buy time, shelters give people somewhere safe to go, and trained volunteers ensure people act before the surge arrives.",
        markScheme: [
          {
            point: "Cites Bhola (1970) scale with hedged figures (estimated 300,000–500,000 deaths)",
            keywords: ["300,000", "500,000", "estimated", "little warning"],
          },
          {
            point: "Cites Amphan (2020) contrast (~3 million evacuated, ~130 reported deaths)",
            keywords: ["3 million", "130", "evacuated", "fraction"],
          },
          {
            point: "Prediction role: satellites, radar and models track cyclones days ahead to give warnings",
            keywords: ["satellite", "track", "models", "timely", "alerts"],
          },
          {
            point: "Protection role: thousands of raised cyclone shelters built above storm-surge height",
            keywords: ["raised", "shelter", "thousands", "above"],
          },
          {
            point: "Preparation role: tens of thousands of trained volunteers spreading warnings and guiding evacuations",
            keywords: ["volunteer", "trained", "routes", "door", "community"],
          },
          {
            point: "Evaluative conclusion showing the 3 Ps succeed because they depend on one another rather than acting alone",
            keywords: ["overall", "together", "depend", "buy time", "combined"],
          },
        ],
        commonError: "Giving unhedged exact death tolls or crediting only better weather forecasts while leaving out Bangladesh's raised shelters and volunteer network.",
        difficulty: "challenge",
        guideRef: "forecasting",
        hints: [
          "Open with the hedged figures comparing Bhola (1970) and Amphan (2020).",
          "Dedicate a clear point to each of the 3 Ps: Prediction (tracking), Protection (shelters), Preparation (volunteers).",
          "End with an evaluative judgement explaining why all three must work together.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 — Synoptic Skills, Instruments & Case Studies (10 written questions)
  // =========================================================================
  {
    id: "extreme-weather-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "extreme-weather-p4-q01",
        question:
          "Explain why a sudden spell of **calm, clear sky** during a typhoon can put residents in serious danger if they leave shelter. [2 marks]",
        marks: 2,
        modelAnswer:
          "The calm, cloudless spell happens only because the eye — where sinking air temporarily clears the sky — is passing overhead, meaning the typhoon is only halfway through. Soon afterwards the rear half of the eyewall strikes abruptly with violent winds blowing from the opposite direction and torrential rain, catching anyone outdoors unprotected.",
        markScheme: [
          {
            point: "Identifies the calm spell as the eye passing overhead (sinking air), so the storm is only halfway through",
            keywords: ["eye", "sinking", "halfway", "temporarily"],
          },
          {
            point: "Second half of the eyewall arrives soon after with violent winds from the opposite direction",
            keywords: ["eyewall", "eye wall", "opposite", "rear", "second half"],
          },
        ],
        commonError: "Saying 'the eye is the most dangerous part of the storm' — the eye itself is calm; the danger is mistaking it for the end of the storm before the second eyewall hits.",
        difficulty: "warmup",
        guideRef: "tropical-storms",
        hints: ["Name the calm centre of the storm, then explain what part hits immediately after it moves past."],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q02",
        question:
          "Explain why **closely spaced isobars** on a synoptic chart mean much stronger winds than widely spaced isobars. [2 marks]",
        marks: 2,
        modelAnswer:
          "Air moves naturally from high pressure towards low pressure, much like water flowing downhill. Isobars act like contour lines: when they are packed tightly together, the pressure drops steeply over a short distance, creating a steep gradient that makes air rush rapidly, whereas far-apart lines show a gentle pressure slope and light breezes.",
        markScheme: [
          {
            point: "Air flows from high pressure towards low pressure (like water running downhill)",
            keywords: ["high pressure", "low pressure", "downhill", "flows"],
          },
          {
            point: "Tightly packed isobars show a steep pressure slope/change over a short distance, forcing air to move fast (unlike wide spacing)",
            keywords: ["steep", "slope", "gradient", "short distance", "rush", "gentle", "contour"],
          },
        ],
        commonError: "Claiming that widely spaced isobars mean strong winds 'because the storm is bigger' — wide spacing always means a gentle pressure change and light winds.",
        difficulty: "warmup",
        guideRef: "forecasting",
        hints: ["Compare isobars to contour lines on a hill map: which makes water run faster, a steep slope or a gentle slope?"],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q03",
        question:
          "Explain why **Singapore's monsoon winds reverse direction** between December–February and June–September. [3 marks]",
        marks: 3,
        modelAnswer:
          "Monsoons are driven by the fact that land heats up and cools down much faster than the surrounding ocean. From December to February, the Asian landmass becomes cold, so dense sinking air builds high pressure over Asia and winds flow outwards towards the Equator from the north-east. From June to September, the Asian continent heats up intensely, creating low pressure that draws air inwards across Singapore from the south-west.",
        markScheme: [
          {
            point: "Land heats up and cools down faster than the sea",
            keywords: ["land", "faster", "sea", "ocean", "heats", "cools"],
          },
          {
            point: "Dec–Feb: cold Asian landmass builds high pressure so air flows out from the north-east",
            keywords: ["cold", "high pressure", "north-east", "outwards", "asia"],
          },
          {
            point: "Jun–Sep: hot Asian landmass forms low pressure so air is drawn in from the south-west",
            keywords: ["hot", "low pressure", "south-west", "drawn in", "inwards"],
          },
        ],
        commonError: "Simply naming the two monsoon seasons and their months without explaining the pressure switch caused by land heating and cooling faster than sea.",
        difficulty: "core",
        guideRef: "types-of-extreme-weather",
        hints: [
          "Begin with the thermal difference between land and sea.",
          "Link winter cold land → high pressure → outward flow, then reverse it for summer.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q04",
        question:
          "Explain how a **wet- and dry-bulb hygrometer** indicates air humidity, and explain **where** it should be kept at a weather station. [3 marks]",
        marks: 3,
        modelAnswer:
          "A hygrometer pairs an ordinary dry-bulb thermometer with a wet-bulb thermometer whose bulb is kept moist. Water evaporates from the wet bulb and cools it: the drier the air, the faster water evaporates and the bigger the temperature difference between the two bulbs, whereas in humid air evaporation is slow so both readings stay close (measured as a percentage). Like max–min thermometers, it must be housed inside a white, louvred Stevenson screen in the shade so direct sunshine cannot falsely warm the bulbs.",
        markScheme: [
          {
            point: "Evaporation from the wet bulb cools it below the dry-bulb temperature",
            keywords: ["evaporat", "cools", "moist", "below"],
          },
          {
            point: "A bigger gap between wet and dry readings means drier air (smaller gap = more humid, expressed as %)",
            keywords: ["bigger", "larger", "difference", "gap", "drier", "percentage", "%"],
          },
          {
            point: "Housed inside a Stevenson screen (shaded, ventilated) so direct sunlight does not distort the readings",
            keywords: ["stevenson screen", "shade", "sunlight", "louvre", "shelter"],
          },
        ],
        commonError: "Thinking a bigger difference between wet and dry bulbs means MORE humid air — dry air allows faster evaporation, making the wet bulb much cooler.",
        difficulty: "core",
        guideRef: "measuring-weather",
        hints: [
          "Does water evaporate faster into dry air or damp air — and does evaporation warm or cool a surface?",
          "Recall which shelter holds both thermometers and the hygrometer at a standard station.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q05",
        question:
          "Explain how meteorologists use **supercomputer models** and **ensemble forecasts** to produce a weather forecast and judge how certain it is. [3 marks]",
        marks: 3,
        modelAnswer:
          "Starting from millions of observations, supercomputers divide the atmosphere into a 3-D grid of boxes and apply the laws of physics to calculate how temperature, pressure, wind and moisture will evolve step by step into the future. To measure uncertainty, forecasters run an ensemble — repeating the model many times from slightly different starting conditions. When almost all runs show the same outcome, forecasters have high confidence, whereas when the runs spread apart widely, they know the forecast is uncertain.",
        markScheme: [
          {
            point: "Supercomputers divide the atmosphere into a 3-D grid of boxes and use laws of physics to step forward from observations",
            keywords: ["3-d", "grid", "boxes", "physics", "observations", "step"],
          },
          {
            point: "Ensemble runs the model many times with slightly different starting conditions",
            keywords: ["many times", "slightly different", "starting", "repeat", "variations"],
          },
          {
            point: "Agreement across runs means high confidence; wide spread means low certainty / uncertain forecast",
            keywords: ["agree", "confident", "confidence", "spread", "uncertain"],
          },
        ],
        commonError: "Writing that an ensemble simply averages several different days' weather, instead of running the model repeatedly with slightly varied starting data to gauge certainty.",
        difficulty: "core",
        guideRef: "forecasting",
        hints: [
          "First describe how one computer model works (3-D grid + laws of physics).",
          "Then explain what changes between runs in an ensemble and what agreement vs spread tells meteorologists.",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q06",
        question:
          "Distinguish between **primary impacts** and **secondary impacts** of a tropical storm, giving **two** examples of each and linking them to **Typhoon Haiyan (2013)** where relevant. [4 marks]",
        marks: 4,
        modelAnswer:
          "Primary impacts are the direct, immediate damage caused by the storm's physical hazards as it strikes. During Typhoon Haiyan, primary impacts included sustained winds of about 315 km/h flattening lightweight homes and a storm surge of around 5 m or more flooding Tacloban (alongside heavy rain causing landslides and flooding). Secondary impacts are the knock-on problems that follow afterwards as a result of that destruction. After Haiyan, secondary impacts included widespread homelessness with about 4 million people displaced, power cuts, outbreaks of disease from dirty water, and lost jobs and ruined rice and coconut crops.",
        markScheme: [
          {
            point: "Defines primary impacts as direct/immediate damage from the storm's hazards",
            keywords: ["direct", "immediate", "hazards", "as it strikes"],
          },
          {
            point: "Gives two valid primary examples (e.g. ~315 km/h winds flattening homes, ~5 m+ storm surge in Tacloban, landslides)",
            keywords: ["315", "storm surge", "5 m", "tacloban", "flattening", "landslide"],
          },
          {
            point: "Defines secondary impacts as knock-on / indirect consequences occurring afterwards",
            keywords: ["knock-on", "follow", "afterwards", "result of", "indirect"],
          },
          {
            point: "Gives two valid secondary examples (e.g. homelessness / ~4 million displaced, disease from dirty water, power cuts, lost jobs/crops)",
            keywords: ["4 million", "displaced", "homeless", "disease", "dirty water", "power cut", "jobs", "crops"],
          },
        ],
        commonError: "Listing 'deaths from storm surge' as a secondary impact — surge flooding and wind destruction are primary; disease, homelessness and lost livelihoods afterwards are secondary.",
        difficulty: "core",
        guideRef: "tropical-storms",
        hints: [
          "Define 'primary' (happens directly while the storm hits) and give two concrete Haiyan examples.",
          "Define 'secondary' (knock-on problems in the days and weeks after) and give two concrete examples.",
        ],
        strategy: "Compare and contrast",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q07",
        question:
          "Over 24 hours a school's **aneroid barometer** drops from 1018 hPa to 994 hPa, while a student tapes a thermometer to a sunny brick wall and reads 41 °C when Changi's official station reads 32 °C. Explain **how** the barometer detects the fall and what weather it suggests, and **why** the wall reading is unfair. [4 marks]",
        marks: 4,
        modelAnswer:
          "Air has weight pressing downwards, and inside an aneroid barometer a sealed metal capsule expands as that weight drops by 24 hPa, turning the pointer downward. Falling pressure down to 994 hPa signals a depression where rising air cools and condenses, making cloud, rain and stronger winds likely. The student's 41 °C wall reading is unfair because direct sunshine and heat radiated by the hot brick wall heat the thermometer itself rather than the surrounding air. Official readings at Changi are kept inside a shaded, white, louvred Stevenson screen about 1.25 m above grass so true air temperature is measured fairly.",
        markScheme: [
          {
            point: "Explains aneroid barometer mechanism: sealed metal capsule expands as air weight falls (24 hPa drop), moving the needle",
            keywords: ["capsule", "expands", "weight", "needle", "pointer", "24"],
          },
          {
            point: "Links falling pressure (to 994 hPa) to rising air, condensation, cloud and likely rain",
            keywords: ["rising", "condens", "cloud", "rain", "depression", "low pressure"],
          },
          {
            point: "Explains wall error: direct sunshine and heat from the hot wall warm the thermometer rather than measuring true air temperature",
            keywords: ["direct sun", "sunshine", "hot wall", "brick", "radiat", "itself"],
          },
          {
            point: "Contrasts with standard siting: white, louvred Stevenson screen in shade about 1.25 m above grass",
            keywords: ["stevenson screen", "white", "louvre", "shade", "1.25", "grass"],
          },
        ],
        commonError: "Saying the wall thermometer is 'broken' instead of explaining that direct sunlight and wall heat caused it to measure the wall and Sun rather than shade air.",
        difficulty: "core",
        guideRef: "measuring-weather",
        hints: [
          "Split your answer into two halves: first the barometer capsule + rising air, then the sunny wall vs Stevenson screen.",
          "Remember that the wall thermometer isn't faulty — it's simply badly sited!",
        ],
        strategy: "Cause → process → effect",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q08",
        question:
          "Roughly **20 tropical storms** enter waters near the **Philippines** every year, yet **Singapore** (at about 1.3° N) sits beside warm tropical seas and almost never gets one. Explain why, and explain what **Typhoon Vamei (December 2001)** shows about this pattern. [4 marks]",
        marks: 4,
        modelAnswer:
          "Warm sea water is not what is missing around Singapore: surface seas there stay well above the 26.5 °C minimum all year. However, a tropical storm also needs spin from the Earth's rotation — the Coriolis effect — which is almost zero within about 5° of the Equator. Because the Philippines lies well inside the 5–30° formation belt it gets frequent typhoons, whereas Singapore at about 1.3° N is too close to the Equator for inflowing air to spin up. Typhoon Vamei in December 2001 (at roughly 1.5° N) was the closest cyclone to the Equator ever recorded, showing that unusual local wind conditions can rarely trigger spin near the Equator — yet one freak case confirms how exceptionally rare equatorial cyclones are rather than disproving the 5–30° rule.",
        markScheme: [
          {
            point: "Recognises sea temperature around Singapore already meets the ≥26.5 °C condition",
            keywords: ["26.5", "warm enough", "above", "not missing", "all year"],
          },
          {
            point: "Explains Coriolis effect (Earth's rotation) is needed for spin and is near zero within ~5° of the Equator",
            keywords: ["coriolis", "spin", "rotation", "zero", "5°", "5 degrees"],
          },
          {
            point: "Contrasts Philippines inside the 5–30° formation zone with Singapore at ~1.3° N too close to the Equator",
            keywords: ["5–30", "5 to 30", "30", "too close", "belt", "zone"],
          },
          {
            point: "Explains Vamei (about 1.5° N): possible under freak/unusual conditions, yet extremely rare — does not overturn the general rule",
            keywords: ["1.5", "rare", "freak", "unusual", "exception", "rule"],
          },
        ],
        commonError: "Arguing either that the sea near Singapore is too cold OR that Typhoon Vamei proves the 5–30° latitude pattern is wrong.",
        difficulty: "core",
        guideRef: "types-of-extreme-weather",
        hints: [
          "Rule out sea temperature first — is Singapore's sea below 26.5 °C?",
          "Explain the latitude condition (5–30° and the Coriolis effect), then judge whether one freak event (Vamei at ~1.5° N) disproves a pattern seen in thousands of storms.",
        ],
        strategy: "Spot the misconception",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q09",
        question:
          "The **Saffir–Simpson scale** ranks storms from Category 1 (119–153 km/h) to Category 5 (252 km/h or more) based only on sustained wind speed. **Evaluate** the usefulness and limitations of this scale for warning coastal communities, referring to **Typhoon Haiyan** or slower Category 1 storms. [5 marks]",
        marks: 5,
        modelAnswer:
          "A major strength of the Saffir–Simpson scale is its simplicity: giving the public and emergency services a single clear number from 1 to 5 quickly signals how severe wind damage could be, as with Haiyan's Category 5 winds of about 315 km/h. However, because it measures wind speed alone, it leaves out storm surge — often the deadliest hazard, such as the roughly 5 m or higher surge that devastated Tacloban during Haiyan. It also ignores rainfall totals and forward speed: a slow-moving Category 1 storm still has damaging 119–153 km/h winds and can stall to drop torrential rain causing deadly floods, yet residents may mistakenly assume 'Category 1' means harmless. Warnings would therefore save more lives if clear plain-language surge heights and rainfall risk were published alongside the category number. Overall, the scale is a useful quick headline for wind danger, but relying on it alone gives a dangerously incomplete picture of storm risk.",
        markScheme: [
          {
            point: "Strength: simple 1–5 number is easy for public/media to understand and signals rising wind danger",
            keywords: ["simple", "easy", "quick", "single", "understand", "headline"],
          },
          {
            point: "Limitation 1: ignores storm surge, which is often the biggest killer (e.g. ~5 m+ surge in Tacloban during Haiyan)",
            keywords: ["storm surge", "surge", "tacloban", "5 m", "deadliest", "killer"],
          },
          {
            point: "Limitation 2: ignores rainfall/speed — slow Category 1 storms still damage buildings and cause deadly floods (trap of thinking Cat 1 is harmless)",
            keywords: ["rainfall", "slow", "flood", "harmless", "damage", "stall"],
          },
          {
            point: "Suggests improvement: publish plain-language surge height and rainfall warnings alongside wind category",
            keywords: ["plain", "height", "alongside", "include", "improve", "separate"],
          },
          {
            point: "Reaches balanced evaluative judgement weighing simplicity against incompleteness",
            keywords: ["overall", "however", "incomplete", "useful", "alone", "balance"],
          },
        ],
        commonError: "Only listing the wind-speed bands instead of evaluating what the scale does well and what dangerous hazards it misses.",
        difficulty: "challenge",
        guideRef: "tropical-storms",
        hints: [
          "Give at least one clear strength of a single 1–5 number first.",
          "Identify TWO major hazards missing from a wind-only scale (storm surge and heavy rain from slow storms).",
          "Suggest how warnings could be improved and finish with 'Overall…'.",
        ],
        strategy: "Weigh both sides then judge",
      },
      {
        kind: "written",
        id: "extreme-weather-p4-q10",
        question:
          "*'Wealthy countries do not suffer deadly disasters from extreme weather.'* **Discuss** this statement using evidence from **Hurricane Katrina (USA, 2005)**, the **2003 European heatwave**, and a developing-country example (**Bangladesh** or the **Philippines**). [6 marks]",
        marks: 6,
        modelAnswer:
          "Evidence from recent decades strongly challenges this claim. When Hurricane Katrina struck the wealthy United States in 2005, storm surge broke through the levees protecting New Orleans, flooding most of the city and causing about 1,800 deaths when defences and evacuation failed. Similarly, during the 2003 European heatwave, a blocking high-pressure system brought weeks of intense heat across rich European countries, causing an estimated over 70,000 extra deaths, many among elderly people living alone. Wealth does provide advantages — richer nations can afford advanced satellites, supercomputer forecasts, sturdy buildings and rapid relief — whereas developing nations often face higher vulnerability, as seen in Typhoon Haiyan in the Philippines (2013), where lightweight coastal homes and low-lying coasts contributed to about 6,300 deaths and about 4 million displaced. Yet wealth alone is not the deciding factor: lower-income Bangladesh cut cyclone deaths from an estimated 300,000–500,000 in Bhola (1970) to about 130 in Amphan (2020) by building thousands of raised shelters and training volunteers to evacuate roughly 3 million people. Overall, I largely disagree with the statement: wealth helps fund prediction and protection, but survival depends on maintaining defences, clear warnings and caring for vulnerable groups — whether a country is rich or poor.",
        markScheme: [
          {
            point: "Challenges statement with Hurricane Katrina (2005): levees failed in New Orleans, flooding city and killing ~1,800 people",
            keywords: ["levees", "new orleans", "1,800", "1800", "evacuation"],
          },
          {
            point: "Challenges statement with 2003 European heatwave: blocking high caused weeks of heat and over 70,000 estimated extra deaths (many elderly)",
            keywords: ["70,000", "70000", "elderly", "blocking", "weeks"],
          },
          {
            point: "Explains how wealth CAN reduce risk (better forecasting, stronger buildings, defences, emergency relief)",
            keywords: ["afford", "stronger", "sturdy", "satellites", "advantage", "fund"],
          },
          {
            point: "Uses developing-country vulnerability evidence (Haiyan: ~6,300 deaths / ~4 million displaced / lightweight homes OR Bhola 1970: 300,000–500,000)",
            keywords: ["6,300", "6300", "4 million", "lightweight", "300,000", "500,000"],
          },
          {
            point: "Shows preparation/protection can save lives even in poorer nations (e.g. Bangladesh Amphan 2020: ~130 deaths, ~3 million evacuated via shelters/volunteers)",
            keywords: ["amphan", "130", "3 million", "shelters", "volunteers"],
          },
          {
            point: "Balanced conclusion judging that wealth helps but maintained defences, clear warnings and preparation matter most",
            keywords: ["overall", "disagree", "depends", "maintaining", "vulnerable", "alone"],
          },
        ],
        commonError: "Writing a one-sided essay that ignores either the 2003 heatwave / Katrina evidence OR how poorer nations like Bangladesh have still cut deaths dramatically.",
        difficulty: "challenge",
        guideRef: "forecasting",
        hints: [
          "Test the statement against Katrina (USA) and the 2003 European heatwave first — quote hedged figures!",
          "Acknowledge how wealth helps, then compare with Haiyan (Philippines) and Bangladesh's improvement from Bhola (1970) to Amphan (2020).",
          "Finish with a clear 'Overall…' judgement.",
        ],
        strategy: "Weigh both sides then judge",
      },
    ],
  },
];
