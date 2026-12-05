# STORYBOARD — Field Trip Panic · Episode 12: Coastal Processes & Landforms (`sitcom-coastal-landforms`)

**Topic:** `lib/topics/coastal-landforms/guide.ts` (Year 8 Geography)  
**Format:** Claude-inspired Sitcom (`kit: ["sitcom", "geo"]`), 8 scenes, ~1,800–1,950 spoken words (~11.0–12.5 min).  
**Cast:** Maya Tan (12), Mr Lim, Compass, Atlas, Monsoon, Narrator.  
**Sets:** `geoMapRoom` (Room G3, East Coast International School, Singapore), `geoFieldBg` (dark slate data/diagram backdrop), confessional cams (`geoConf`), and `geoTitle`.

---

## 0. `cold`: Coastal Processes & Landforms (`card: False`)
**Layout & Art:** Opens in Room G3 (`geoMapRoom`) before Year 8 coastal fieldwork at East Coast Park. Monsoon arrives with a toy fan and seawater bucket trying to recreate "maximum wave chaos"; Compass panics over Monsoon's botched longshore-drift sketch (sideways backwash, missing wind arrow!); Atlas unveils a mini Swanage headland-and-bay sketch; Maya frames the coast as a tug-of-war of erosion, transportation, and deposition; Mr Lim introduces the five coastal challenges before cutting to `geoTitle` with the full 5-character cast.  
**Showpiece:** Monsoon's chaotic wave splash tank popping alongside Compass's red-stamped broken drift diagram, then sweeping into the `Episode 12` title card.
- `open`: Room G3 establishing shot (`cam: [1, 1.05]`); location chip `Room G3 · Before East Coast Park Fieldwork`.
- `splash`: Monsoon floats in happily raining (`rain: 1`); custom wave-tank chaos prop pops (`Toy Fan + Bucket of Seawater = Classroom Tsunami!`) while Mr Lim looks deadpan.
- `panic`: Compass enters spinning (`spin: true`, `sweat: 1`), screen shakes; botched sketch card shows angled backwash with red `NO WIND ARROW!` stamp.
- `atlas`: Atlas confessional; mini Dorset coast preview card showing Swanage Bay curving between Handfast Point and Durlston Head.
- `maya`: Maya confessional confident (`hand: 0.8`); three-pillar coastal engine card (`EROSION` · `TRANSPORTATION` · `DEPOSITION`).
- `lim`: Room G3 with Mr Lim (`clip: 1`); episode roadmap card listing all 5 coastal topics (Headlands & bays, Caves to stumps, Longshore drift, Spits & bars, Holding the line).
- `title`: Full `geoTitle` card (`Episode 12: Coastal Processes & Landforms`) with Maya, Mr Lim, Compass, Atlas, and Monsoon lined up along the bottom.

---

## 1. `headlands`: Headlands, bays & erosion
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a custom animated SVG **Swanage discordant coastline plan map** (Studland Bay, Handfast Point chalk + Old Harry Rocks stacks, Swanage Bay Wealden clays, Durlston Head limestone, animated wave refraction crests bending onto headlands), an interactive **4 Marine Erosion Processes (HAAS)** deck, **Discordant vs Concordant (Lulworth Cove)** split diagram, and the **500-year differential erosion calculation** (`375 m` setback).  
**Showpiece:** The Swanage rock bands eroding back at different rates while curved wave fronts refract and concentrate energy onto Handfast Point and Durlston Head.
- `diff`: Atlas on `geoFieldBg`; Swanage coastline map appears showing rock bands and **differential erosion** (hard chalk/limestone sticking out vs soft clays/sands worn back).
- `haas1`: Monsoon on `geoFieldBg` (`rain: 0.7`); 2×2 **HAAS** erosion grid illuminates top row: **Hydraulic action** (air & water forced into cracks) and **Abrasion** (pebbles scraping cliff like sandpaper).
- `haas2`: Maya on `geoFieldBg`; bottom row of **HAAS** grid highlights **Attrition** (pebbles knocking into **each other**, NOT the cliff!) and **Solution / corrosion** (seawater dissolving chalk/limestone).
- `rocks`: Mr Lim on `geoFieldBg`; `geoCompare` showing **Hard (resistant) rock** (chalk, limestone, granite → headland with steep cliffs) vs **Soft (less resistant) rock** (clay, sand → curved bay with beach).
- `disc`: Compass on `geoFieldBg`; custom side-by-side **Discordant** (rock bands at right angles → headlands & bays, e.g. Swanage) vs **Concordant** (rock bands parallel → straight coast or rounded **cove**, e.g. Lulworth Cove) diagram with North arrow.
- `swan`: Atlas on `geoFieldBg`; Swanage map returns and pins all four named features north-to-south: **Studland Bay**, **Handfast Point (Old Harry Rocks)**, **Swanage Bay**, **Durlston Head**.
- `refract`: Monsoon on `geoFieldBg`; animated wave-front arcs bend (**refract**) around the protruding headland — red high-energy arrows focus on headland, calm green waves spread out across the sheltered bay.
- `calc`: Maya on `geoFieldBg`; worked calculation card: clay `0.8 × 500 = 400 m`, chalk `0.05 × 500 = 25 m`, difference `400 − 25 = 375 m` bay setback!
- `exam`: Mr Lim in `geoMapRoom`; 4-mark model-answer checklist (`Discordant geology → soft rock eroded fast into bay → hard rock resists as headland → Swanage example`).

---

## 2. `caves`: Cliffs, caves, arches & stacks
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features two signature custom animated SVGs: (1) **Retreating Cliff Cross-Section** showing tidal attack between high/low tide, **wave-cut notch**, overhang, freeze–thaw weathering (`+9%` ice expansion), collapse, inland retreat arrow, and **wave-cut platform**; (2) **Headland Sequence (`Crack → Cave → Arch → Stack → Stump`)** animating across all five stages with Durdle Door and Old Harry Rocks callouts.  
**Showpiece:** The 5-stage headland sequence morphing stage-by-stage from crack to cave, through the Durdle Door arch, roof collapse under weathering to Old Harry stack, and down to Old Harry's Wife stump.
- `notch`: Mr Lim on `geoFieldBg`; retreating cliff cross-section animates waves carving a **wave-cut notch** between high and low tide, leaving a heavy **overhang** above.
- `weath`: Maya confessional; `geoCompare` separating **Weathering** (breaks rock **in place**, e.g. **freeze–thaw** expanding water by **9%**, salt, plant roots) from **Erosion** (wears away **and removes** rock by waves).
- `plat`: Monsoon on `geoFieldBg`; cliff cross-section resumes — overhang collapses, cliff retreats inland (dashed old cliff line + red retreat arrow), leaving a gently sloping **wave-cut platform** exposed at low tide.
- `age`: Maya on `geoFieldBg`; worked calculation card: `200 m platform ÷ 0.4 m/yr = 500 years` rough estimate.
- `seq1`: Atlas on `geoFieldBg`; custom **5-stage headland SVG** lights up Stages 1–3: **1 Crack** (hydraulic action on a joint/fault) → **2 Cave** (widened by hydraulic action & abrasion) → **3 Arch** (eroded right through, e.g. **Durdle Door**, Portland limestone).
- `seq2`: Maya on `geoFieldBg`; Stage 4 **Stack** animates roof collapse — waves erode the base from below while **weathering** weakens the roof from above (NOT waves eroding the top!), leaving **Old Harry** (chalk stack, Handfast Point).
- `stump`: Atlas on `geoFieldBg`; Stage 5 **Stump** shows undercut stack collapsing to a low stump covered at high tide — **Old Harry's Wife** (collapsed in the late 1800s, usually dated to **1896**), plus Needles & Twelve Apostles.
- `mnem`: Compass in `geoMapRoom`; golden mnemonic banner **`Can Cats Always Stay Seated?`** (`Crack → Cave → Arch → Stack → Stump`) with examiner tip: name the **process** at every stage!

---

## 3. `drift`: Transport & longshore drift
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a custom animated SVG **Four Sea-Bed Transport Processes strip** (Traction boulder rolling, Saltation pebble bouncing, Suspension silt particles swimming, Solution invisible dissolved minerals) and a custom animated **Longshore Drift Zig-Zag Beach Plan View** (prevailing SW wind arrow, angled wave crests, blue angled **swash** arrows, red dashed straight **backwash** arrows down the beach under gravity, plus animated pebble zig-zagging eastwards and piling up against a **groyne**).  
**Showpiece:** A pebble visibly zig-zagging up at the prevailing-wind angle on the swash and dropping straight down under gravity on the backwash until trapped on the west (updrift) side of a groyne.
- `trans`: Mr Lim on `geoFieldBg`; custom 4-panel sea-bed SVG animates **Traction** (boulders roll), **Saltation** (pebbles bounce), **Suspension** (fine sand, silt & clay carried in water), **Solution** (dissolved minerals) with mnemonic **Tractor, Skip, Swim, Sugar** + energy note (storm waves move boulders; calm waves move sand).
- `groyne`: Compass on `geoFieldBg`; beach plan view shows wooden **groynes** with sand piled high on one side and low on the other — posing the mystery of why waves move sand sideways.
- `zigzag`: Maya on `geoFieldBg`; animated **longshore drift** beach SVG activates — **prevailing wind** (south-west) drives waves at an angle; blue **swash** pushes sediment up at that angle; red **backwash** drains **straight back down** at right angles under **gravity**!
- `dir`: Compass confessional; bold rule card **`Swash follows the wind; backwash follows gravity`** — net drift ALWAYS follows the **swash**, NEVER the backwash!
- `west`: Maya on `geoFieldBg`; groyne worked example pops onto beach plan — sand piled on the **west** side of groynes on a south-facing beach with SW wind → drift moves **west to east** (eastwards).
- `pebble`: Mr Lim on `geoFieldBg`; fieldwork tracer-pebble calculation card — Wei Ling's 10 painted pebbles travel `36 m ÷ 3 hours = 12 m per hour`.
- `hold`: Atlas in `geoMapRoom`; **Holderness coast, Yorkshire** case-study stat card — soft **boulder clay** eroding roughly **1.5–2 m per year** on average; NE waves drive drift **southwards** to **Spurn Head** at the Humber estuary.

---

## 4. `deposition`: Beaches, spits, bars & tombolos
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a **Constructive vs Destructive Waves** animated dual-wave comparison SVG, a custom animated **Spit Formation Plan Map (Spurn Head)** showing steps 1–5 (longshore drift, bend at estuary mouth, deposition in calmer water, recurved hook from changing winds, sheltered salt marsh behind + blue river current arrow), plus a custom **Bar vs Tombolo** dual landform SVG (`Slapton Sands + Slapton Ley` vs `Chesil Beach + Isle of Portland + Fleet Lagoon`).  
**Showpiece:** The spit growing stage-by-stage out across the estuary mouth, curling into a hooked tip as changing winds hit, and sprouting green salt-marsh tufts in the sheltered water behind.
- `energy`: Mr Lim on `geoFieldBg`; deposition trigger card — the sea drops sediment when it **loses energy** (sheltered bays, calmer/deeper water at coast bends or river mouths, constructive waves, large sediment supply).
- `waves`: Monsoon on `geoFieldBg`; custom animated **Constructive vs Destructive** waves panel — **Constructive** (low, ~6–8/min, strong swash, weak backwash → builds beaches) vs **Destructive** (high, ~10–14/min, weak swash, strong backwash → erodes beaches & cliffs).
- `beach`: Maya on `geoFieldBg`; beach profile comparison card — **sandy beaches** (gently sloping) vs **shingle beaches** (steeper because water soaks fast into pebbles, weakening backwash).
- `spit1`: Atlas on `geoFieldBg`; custom **Spit Formation SVG** animates steps 1–3: longshore drift moves sand/shingle → coast turns inland at river mouth → drift continues into calmer, deeper water → waves lose energy & deposit a **spit** (e.g. **Spurn Head**, ~5 km long, breached by Dec 2013 storm surge).
- `spit2`: Compass on `geoFieldBg`; spit SVG animates steps 4–5 + river current: shifting winds curve tip into a **hooked (recurved) end**; sheltered water behind collects mud & plants to form a **salt marsh**; **river current** stops the spit closing the estuary!
- `grow`: Maya on `geoFieldBg`; worked calculation card — spit grows from `1.2 km` (1900) to `1.8 km` (2020) → `0.6 km = 600 m ÷ 120 years = 5 m per year`.
- `bar`: Atlas on `geoFieldBg`; custom **Bar vs Tombolo SVG** highlights left side — **Bar**: spit grows right across a bay joining two headlands, trapping a **lagoon** (e.g. **Slapton Sands** & **Slapton Ley**, Devon).
- `tomb`: Maya on `geoFieldBg`; custom **Bar vs Tombolo SVG** highlights right side — **Tombolo**: ridge joining an **island to the mainland** (e.g. **Chesil Beach**, Dorset, ~29 km long, joins **Isle of Portland** with Fleet Lagoon behind; graded pebbles largest at Portland).

---

## 5. `manage`: Managing the coast
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a **4 Coastal Options** strip (`Hold · Advance · Managed Retreat · Do Nothing`), custom **Recurved Sea Wall & Groynes** cross-section/plan SVG, **Hard vs Soft Engineering** cost/drawback tables, **Benefit–Cost Ratio** calculation (`£12 m ÷ £3 m = 4`), **Mappleton (Holderness)** case-study callout, and a dedicated **Singapore Coastal Defences** panel (`70%+ defended`, East Coast Park breakwaters, `+1 m by 2100`, `S$100 bn+`, PUB, Pulau Tekong polder, Long Island, Sungei Buloh & Pulau Ubin mangroves).  
**Showpiece:** The recurved concrete sea wall reflecting incoming waves while scouring the beach below, side-by-side with Mappleton's groynes starving the cliffs down the coast — then zooming home to Singapore's East Coast Park & mangroves.
- `why`: Atlas on `geoFieldBg`; sea-level rise stat card (global average up ~**20 cm**, 1901–2018, speeding up) + 4 options strip: **Hold the line**, **Advance the line**, **Managed retreat**, **Do nothing**.
- `hard1`: Mr Lim on `geoFieldBg`; custom **Recurved Sea Wall & Rock Armour SVG** — **Sea wall** (~£5,000–£10,000/m, reflects waves, scours beach in front) and **Rock armour / rip-rap** (~£1,000–£3,000/m, boulders absorb wave energy).
- `hard2`: Compass on `geoFieldBg`; **Groynes** (~£5,000–£10,000 each timber, trap drift sand but starve downdrift beaches) and **Gabions** (wire rock cages, a few hundred pounds/m, rust & short life).
- `soft`: Maya on `geoFieldBg`; soft engineering panel (working WITH nature, NOT "doing nothing"!): **Beach nourishment** (~£2,000–£5,000/m, repeated — e.g. Dutch **Sand Motor**, 2011, ~20 million m³), **Dune regeneration** (marram grass, ~£200–£2,000 per 100 m), **Managed retreat** (creates salt marsh, land lost).
- `cba`: Mr Lim on `geoFieldBg`; **Benefit–cost ratio** card (`Value protected ÷ cost`; `> 1` = worth it economically): `500 m × £6,000 = £3 million`; `£12 million ÷ £3 million = 4` (every £1 protects £4 — still weigh social & environmental effects!).
- `mapp`: Monsoon on `geoFieldBg`; **Mappleton, Holderness (1991)** callout — ~**£2 million** on two rock groynes & rock armour saved the village and main road, but starved southward drift and sped up cliff erosion just south!
- `sg1`: Atlas on `geoFieldBg`; **Singapore Coastal Protection** card — around **70% or more** defended by **sea walls** and **rock revetments**; **East Coast Park** on reclaimed land (land area up roughly a quarter since 1960s; new reclaimed land ≥ **4 m** above mean sea level) with offshore **breakwaters**.
- `sg2`: Mr Lim on `geoMapRoom`; Singapore future plan card — sea level could rise up to about **1 m by 2100**; protection could cost **S$100 billion or more** over a century; **PUB** leads since **2020**; **polder** at **Pulau Tekong**, **Long Island** study off East Coast Park, plus soft **mangroves** at **Sungei Buloh** & **Pulau Ubin**.
- `eval`: Maya in `geoMapRoom`; 6-mark evaluation blueprint — weigh BOTH hard & soft engineering with rough costs & named examples, then conclude that the best choice depends on the place (e.g. Singapore combines hard defences with mangroves).

---

## 6. `recap`: Save yourself some marks (`short: "★"`)
**Layout & Art:** Opens in `geoMapRoom` for Mr Lim's banner and Maya's 4 memory hooks, then cuts rapidly through 6 confessional cams (`t1`–`t6`) with red-tabbed TRAP cards (`✗ wrong` → `✓ right`).
- `intro`: Mr Lim in `geoMapRoom`; gold banner `SAVE YOURSELF SOME MARKS — 4 memory hooks + 6 coastal exam traps`.
- `hooks`: Maya in `geoMapRoom`; 4 crisp hook rows reveal sequentially (`HAAS`, `Can Cats Always Stay Seated?`, `Tractor, Skip, Swim, Sugar`, `Swash follows wind; backwash follows gravity`).
- `t1` (Maya confessional): Trap 1 — mixing up **abrasion** (scraping cliff) and **attrition** (pebbles hitting each other), or confusing **weathering** (in place) with **erosion** (removes rock).
- `t2` (Compass confessional): Trap 2 — drawing the **backwash at an angle**, forgetting the **prevailing-wind arrow**, or saying drift follows the backwash!
- `t3` (Atlas confessional): Trap 3 — skipping the **arch** stage, or saying waves erode an arch roof from the top instead of **weathering** weakening the roof from above.
- `t4` (Monsoon confessional): Trap 4 — saying deposition happens because "the sand stops" (say waves **lose energy**!), or saying the river builds a spit instead of **longshore drift**.
- `t5` (Atlas confessional): Trap 5 — calling **Chesil Beach** a spit instead of a **tombolo** linking the Isle of Portland to the mainland.
- `t6` (Mr Lim confessional): Trap 6 — thinking **soft engineering = doing nothing**, giving only one side in an **evaluate** question, or quoting costs with false precision.

---

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & Art:** Built with `geoQuizScene(S, { accent: GEO.teal, extra })` — animated starburst background, podium cast switcher, question cards, 4-second countdown timer ring, green-tick answer cards, `outro` Practise card (auto-hidden before `sting1`), and custom callback stinger panel for `sting1`–`sting2`.
- `intro` (Maya): Quiz title + instructions.
- `q1` / `a1` (Monsoon / Maya): Four erosion processes (HAAS) + abrasion vs attrition.
- `q2` / `a2` (Atlas / Atlas): Five headland erosion stages in order + why the arch roof collapses.
- `q3` / `a3` (Compass / Compass): Groyne with sand piled on the west side → drift direction (`west to east`) + backwash direction (`straight back down under gravity`).
- `q4` / `a4` (Mr Lim / Maya): Spit vs bar vs tombolo + named examples (`Spurn Head`, `Slapton Sands`, `Chesil Beach`).
- `q5` / `a5` (Maya / Mr Lim): Benefit–cost ratio for `£1 million` rock armour protecting `£3.5 million` of property (`3.5`, above 1 → economically worthwhile).
- `outro` (Mr Lim): Sends viewer to **Practise** for Quick check and coastal skill drills.
- `sting1` / `sting2` (Maya / Monsoon): Custom callback stinger panel pops — Maya hands Monsoon a gentle **Constructive Wave** badge (`6–8/min · NO splashing indoors!`) and gives Compass a bright **Prevailing Wind Arrow** sticker for every beach sketch!
