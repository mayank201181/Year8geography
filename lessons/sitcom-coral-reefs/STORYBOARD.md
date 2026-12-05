# STORYBOARD — Field Trip Panic · Episode 13: Coral Reefs & Their Threats (`sitcom-coral-reefs`)

**Topic:** `lib/topics/coral-reefs/guide.ts` (Year 8 Geography)  
**Format:** Claude-inspired Sitcom (`kit: ["sitcom", "geo"]`), 8 scenes, ~1,750–1,900 spoken words (~11.5–12.5 min).  
**Cast:** Maya Tan (12), Mr Lim, Compass, Atlas, Monsoon, Narrator.  
**Sets:** `geoMapRoom` (Room G3, East Coast International School, Singapore), `geoFieldBg` (dark ocean-slate data/diagram backdrop), confessional cams (`geoConf`), and `geoTitle`.

---

## 0. `cold`: Coral Reefs & Their Threats (`card: False`)
**Layout & Art:** Opens in Room G3 (`geoMapRoom`) right before a boat fieldwork trip to Singapore's Southern Islands. Monsoon turns up wearing a snorkel and holding a watering can to "water the colourful coral plants" — triggering quick comic beats with Maya, Compass, Atlas, and Mr Lim before `geoTitle` rolls in with the full 5-character cast.  
**Showpiece:** Custom animated SVG coral garden + Monsoon's watering-can mishap card giving way to the mystery banner ("ANIMAL, NOT PLANT — YET POWERED BY SUNLIGHT!").
- `open`: Room G3 establishing shot (`cam: [1, 1.05]`); location pill `Room G3 · East Coast International School · Singapore`.
- `water`: Monsoon floats in happily (`rain: 0.9`); custom comic prop shows a colourful coral colony under a giant watering can (`"Watering the coral plants!"`) — red cross flashes over `"PLANTS"`.
- `animal`: Maya enters (`mood: 'shock'`); mystery card pops highlighting `"Coral is an ANIMAL — yet gets most of its food from SUNLIGHT!"`.
- `mud`: Atlas confessional (`mood: 'annoyed'`, `sweat: 1`); warning card contrasts fresh muddy rainwater vs warm, clear, salty sea water.
- `panic`: Compass enters spinning (`spin: true`, `mood: 'shock'`), screen shakes; card flags missing reef types and growth conditions checklist.
- `lim`: Mr Lim (`clip: 1`) in Room G3; episode roadmap card lists the 5 chapters (Polyps & reef types, Where reefs grow, Why reefs matter, Bleaching & CO₂, Local threats).
- `title`: Full `geoTitle` card (`Episode 13: Coral Reefs & Their Threats`) with all 5 cast characters along the bottom.

---

## 1. `polyps`: What is a coral reef?
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features two major custom animated SVGs: (1) a **coral polyp + zooxanthellae symbiosis cutaway** showing tentacles with stinging cells, central mouth, gut, glowing microscopic algae living inside tissue passing sugar arrows, and the calcium carbonate limestone cup stacked on older reef skeletons; and (2) **Darwin's 3-stage subsidence diagram** (`Fringing reef → Barrier reef → Atoll`) around a sinking volcanic island.  
**Showpiece:** Sunlight rays hitting the polyp cutaway so the zooxanthellae glow and stream sugar sparks inward, followed by the volcanic island smoothly sinking beneath sea level from fringing reef to barrier reef to atoll.
- `polyp`: Mr Lim on `geoFieldBg`; polyp cutaway SVG appears, highlighting tentacles with stinging cells, mouth, gut, and nocturnal **zooplankton** drifting past.
- `cup`: Maya on `geoFieldBg`; limestone base of the polyp cutaway lights up showing dissolved calcium + carbonate forming a **calcium carbonate (limestone)** cup stacked on older colony skeletons.
- `slow`: Compass confessional; worked-example growth calculation stat (`4 mm/year → 1 m = 1,000 mm ÷ 4 = 250 years!`).
- `zoox`: Maya on `geoFieldBg`; polyp cutaway zooms emphasis onto golden **zooxanthellae** algae glowing in sunlight — bidirectional **symbiosis** arrows (`Sun + CO₂ + shelter` ↔ `up to ~90% of food + vibrant colour`).
- `types`: Atlas on `geoFieldBg`; 3-panel reef comparison card (`Fringing` — Red Sea & Singapore's Southern Islands; `Barrier` — wide deep lagoon, Great Barrier Reef & Belize; `Atoll` — ring with NO central island, Maldives & Bikini Atoll).
- `darwin`: Mr Lim on `geoFieldBg`; animated **Darwin's subsidence (1842)** 3-stage diagram reveals stage by stage with `F → B → A` (backwards through the alphabet) as the volcanic island sinks and coral grows upward towards light.
- `drill`: Atlas confessional; real-world proof stat card (`1950s Enewetak Atoll drill holes: > 1,000 m of reef limestone above volcanic rock!`).

---

## 2. `where`: Where coral reefs grow
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a custom animated **30°N–30°S World Reef Distribution Map** (with red reef clusters, shaded Coral Triangle, Great Barrier Reef, Caribbean, Red Sea, Singapore pin, Bermuda + warm Gulf Stream arrow, and blue cold Humboldt & Benguela currents), plus an animated **3-Site Survey Table** (`Sites A, B, C`).  
**Showpiece:** The tropical `30°N–30°S` reef belt lighting up on the world map while blue cold currents sweep up western South America and Africa, and the warm Gulf Stream arrow bends past Bermuda at `32°N`.
- `cond1`: Maya on `geoFieldBg`; mnemonic panel **Wear Clean Swim Suits** reveals the 4 core conditions: **Warm** (`18–29 °C`, best `23–29 °C`), **Clear** (little sediment), **Shallow & sunlit** (top `~25 m`), **Salty** (`32–42` parts per thousand).
- `cond2`: Mr Lim on `geoFieldBg`; checklist extends with **clean low-nutrient water** (stops seaweed overgrowing coral) and a **hard surface** (rock or old reef) for young polyps to attach.
- `sites`: Compass on `geoFieldBg`; interactive 3-site survey table evaluates **Site A** (`24–29 °C`, clear, `10 m` → ✓ BEST), **Site B** (`14 °C` winter → ✗ too cold `< 18 °C`), and **Site C** (muddy river mouth → ✗ dark & fresh).
- `clocc`: Atlas on `geoFieldBg`; world reef map illuminates the `30°N–30°S` belt across the **Indian Ocean**, western **Pacific**, and **Caribbean Sea**.
- `gaps`: Monsoon on `geoFieldBg`; cold blue currents sweep north along western South America (**Humboldt / Peru**) and southern Africa (**Benguela**), while brown river-mouth plumes mark the **Amazon** and **Ganges** gaps.
- `bermuda`: Compass confessional; map zooms focus to **Bermuda (`32°N`)** with a warm red **Gulf Stream** arrow explaining the anomaly (`water temperature controls coral, not latitude alone`).
- `triangle`: Atlas on `geoFieldBg`; pink **Coral Triangle** pulses on map (`Indonesia, Malaysia, Philippines, Papua New Guinea, Timor-Leste, Solomon Islands` — ~**3/4** of reef-building coral species, ~**600** species, "Amazon of the seas").
- `sg`: Mr Lim in `geoMapRoom`; Singapore spotlight stat card (`1°N` · `~60%` original reef lost to reclamation · yet **> 250 hard coral species** around **Pulau Hantu**, **Kusu Island**, and the **Sisters' Islands**!).

---

## 3. `value`: Why reefs matter
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a custom animated **Coral Reef Food Web SVG** (green producers → amber grazers/coral-eaters → coral-red predators with energy arrows + parrotfish warning flash) and a custom animated **Wave-Breaker Cross-Section SVG** showing a 400-unit storm wave hitting a coral reef crest and losing `97%` of its energy down to `12 units`.  
**Showpiece:** The 400-unit storm wave smashing against the rough coral breakwater and shrinking to a tiny 12-unit ripple reaching the beach behind it.
- `bio`: Atlas on `geoFieldBg`; huge split-stat graphic (`< 1% of sea floor` → `~25% of all marine species` — "rainforests of the sea", underwater city of caves & ledges).
- `web`: Mr Lim on `geoFieldBg`; custom reef food web lights up bottom-to-top: producers (**zooxanthellae**, seaweed, phytoplankton) → grazers (**parrotfish**, sea urchins) & **butterflyfish** → predators (**groupers**, moray eels, reef sharks), with energy-flow arrow note.
- `parrot`: Maya confessional; food-web removal alert (`Remove parrotfish → seaweed smothers coral`) plus parrotfish white-sand fact (beak-like teeth crunch coral into fine tropical beach sand).
- `facts`: Maya on `geoFieldBg`; **FACTS** 5-row panel + `~500 million (half a billion) people` badge (Food, Animals/biodiversity, Coastal protection, Tourism & jobs, Science & medicine).
- `waves`: Monsoon (`rain: 0.9`) on `geoFieldBg`; animated wave-breaker cross-section shows **400-unit** storm wave losing **97%** energy at the reef crest (`100% − 97% = 3%` → `0.03 × 400 = 12 units` reaching shore, protecting low atoll nations like the **Maldives**).
- `jobsmed`: Mr Lim on `geoFieldBg`; `geoCompare` showing **Tourism & Jobs** (**Great Barrier Reef**: `2,300 km`, `~2,900` reefs, World Heritage Site `1981`, `~64,000` jobs) alongside **Medicine** (painkiller from **cone-snail venom**).
- `simp`: Maya in `geoMapRoom`; Singapore **Sisters' Islands Marine Park (2014)** spotlight (`~40 hectares` — young fish, giant clams, guided intertidal walks, dive trails, and coral nurseries).

---

## 4. `bleaching`: Coral bleaching & climate change
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a custom animated **Before-and-After Coral Bleaching Comparison & Flow SVG** (vibrant healthy coral polyp with golden zooxanthellae + thermometer climbing `+1–2 °C` → expelled algae drifting out & stark white limestone skeleton → two outcome branches: `3a Cools quickly → Recovers` vs `3b Heat lasts → Starves, dies & seaweed overgrows`), a **GBR Bleaching Timeline** (`1998–2025`), and an **Ocean Acidification pH Gauge** (`pH 8.2 → 8.1`).  
**Showpiece:** Live side-by-side transformation of a healthy golden-coral colony heating up, ejecting glowing algae dots, and bleaching stark white while the `NOT YET DEAD` badge stamps in.
- `what`: Maya on `geoFieldBg`; before-and-after coral comparison reveals healthy polyp vs bleached white skeleton showing through clear tissue — green stamp: `NOT YET DEAD · NOT CHEMICAL BLEACH`.
- `heat`: Mr Lim on `geoFieldBg`; **HEAT** step sequence animates the bleaching flow diagram: **H**otter sea (`≥ 1 °C` above summer max for weeks) → **E**xpel damaged algae → **A**lgae gone (loses colour & up to `~90%` food) → **T**ime decides (`cools quickly = recover`, `heat lasts = starve & seaweed`).
- `dhw`: Compass on `geoFieldBg`; **Degree Heating Weeks (DHW)** calculator card (`4 DHW = significant bleaching`, `8+ = widespread death`) works through `1 °C × 3 wks + 2 °C × 2 wks = 7 DHW`.
- `gbr`: Atlas on `geoFieldBg`; Great Barrier Reef mass-bleaching timeline lights up `1998, 2002, 2016 (~30% shallow corals died), 2017, 2020, 2022 (first in cooler La Niña), 2024, 2025`.
- `global`: Mr Lim on `geoFieldBg`; **Fourth Global Bleaching Event** stat (`April 2024`, NOAA & ICRI; by `2025`, bleaching-level heat reached **`> 80%`** of world reef area; earlier events: `1998, 2010, 2014–2017`).
- `pct`: Maya confessional; crucial exam-maths comparison (`40% → 26%` cover = **`14 percentage points`** fall, NOT 14% decrease — `14 ÷ 40 × 100 = 35% decrease`!).
- `acid`: Monsoon (`mood: 'shock'`) on `geoFieldBg`; **Ocean Acidification** gauge shows ocean absorbing `~1/4` of human CO₂ → weak **carbonic acid** → pH `8.2 → 8.1` (still slightly alkaline, yet `~30%` more acidity → less **carbonate** → slower, weaker skeletons!).

---

## 5. `local`: Local threats & combined stresses
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a custom animated **Land-to-Reef Cross-Section SVG** (matching `guide.ts` section 5: inland farm + brown river plume, town sewage pipe, coastal dredging/reclamation, overfishing net, boat anchor, blast-fishing rubble explosion, and crown-of-thorns starfish converging on the offshore reef) plus a **Local vs Global vs Natural** threat sorter.  
**Showpiece:** The land-to-reef cross-section animating step by step from inland sugar-cane farms washing a muddy river plume out to the reef, triggering seaweed and a spiny crown-of-thorns starfish outbreak.
- `land`: Maya on `geoFieldBg`; land-to-reef cross-section highlights inland farmland (e.g. sugar-cane & cattle farms beside the Great Barrier Reef) sending soil and fertiliser down a river into a cloudy **river plume**.
- `runoff`: Mr Lim on `geoFieldBg`; cross-section zooms on **sediment** blocking sunlight & smothering polyps + **fertiliser** feeding fast-growing **seaweed** that shades coral.
- `cots`: Atlas on `geoFieldBg`; spiny **crown-of-thorns starfish (COTS)** pulses on the reef — native Indo-Pacific coral-eater (NOT invasive!), but outbreaks explode when nutrient run-off feeds its larvae and predators are overfished.
- `fish`: Compass on `geoFieldBg`; highlights **overfishing** (removes grazers like parrotfish), illegal **blast fishing** (homemade bombs in parts of South-East Asia — Indonesia, Philippines, Sabah — turning coral to rubble for decades), and **cyanide fishing** (poison for live fish).
- `coast`: Monsoon on `geoFieldBg`; highlights **sewage** (nutrients + coral disease germs), **coastal development & land reclamation** (dredging/sand burying reefs, e.g. Singapore), and **careless tourism** (kicking coral, boat anchors, souvenirs, some sunscreens).
- `sort`: Mr Lim in `geoMapRoom`; 3-column sorter contrasts **Local human** (blast fishing, sewage, anchoring), **Global human** (warming, acidification), and **Natural** (tropical cyclones, native COTS, disease, El Niño, low tides) — showing why **combined stresses** slash recovery and why both local protection and global emission cuts matter.

---

## 6. `recap`: Save yourself some marks (`short: "★"`)
**Layout & Art:** Opens in `geoMapRoom` with Mr Lim's banner and Maya's 4 memory hooks from `guide.ts`, then rapid confessional cams (`t1`–`t6`) for the 6 biggest exam traps.
- `intro`: Mr Lim in `geoMapRoom`; gold banner `SAVE YOURSELF SOME MARKS — 4 memory hooks + 6 exam traps`.
- `hooks`: Maya in `geoMapRoom`; 4 crisp hook rows animate in (`F → B → A`, `Wear Clean Swim Suits`, `FACTS`, `HEAT`).
- `t1` (Maya confessional): Trap 1 — calling coral a plant or rock (coral is an **animal** with algae inside).
- `t2` (Compass confessional): Trap 2 — mixing up fringing vs barrier reefs or putting an island inside an atoll (check for a wide **lagoon** and **no central island**).
- `t3` (Atlas confessional): Trap 3 — saying reefs grow "on the Equator" or dropping °C units (use **CLOCC**, `30°N–30°S`, and `18–29 °C`).
- `t4` (Monsoon confessional): Trap 4 — saying bleached coral is dead or caused by chemical bleach (heat-stressed, **not yet dead**; recovers if cooled quickly).
- `t5` (Maya confessional): Trap 5 — confusing percentage points with percentage change (`40% → 26%` = `14 points`, `35% decrease`) or saying acidification turns the sea acidic (still slightly alkaline, `pH ~8.1`).
- `t6` (Mr Lim confessional): Trap 6 — writing vague "pollution" without **cause → process → effect** (name sediment, fertiliser, or sewage and trace how it harms coral).

---

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & Art:** Built with `geoQuizScene(S, { accent: GEO.teal, extra })` — starburst backdrop, podium cast switcher, 5 question/answer pairs (`pause: 4.0` each), `outro` card (auto-hidden before `sting1`), and custom callback stinger card for `sting1`–`sting2`.
- `intro` (Maya): Quiz instructions.
- `q1` / `a1` (Mr Lim / Maya): What kind of living thing is a coral polyp, and what are the microscopic algae inside its tissue called? → **An animal**; **zooxanthellae** (symbiosis, up to `~90%` of its food).
- `q2` / `a2` (Atlas / Compass): Put Darwin's three reef stages in order as a volcanic island sinks, and name the type with no central island. → **Fringing → barrier → atoll** (`F → B → A`); **atoll**.
- `q3` / `a3` (Compass / Atlas): Name the cold current off western South America that stops reefs growing, and the warm current that lets Bermuda have reefs at `32°N`. → Cold **Humboldt (Peru) Current**; warm **Gulf Stream**.
- `q4` / `a4` (Mr Lim / Maya): Summer max `29 °C`: sea stays at `30 °C` for 3 weeks and `31 °C` for 2 weeks. Calculate **Degree Heating Weeks**, and say if bleached coral is already dead. → **7 DHW** (`1×3 + 2×2 = 7`); **no, stressed not yet dead**.
- `q5` / `a5` (Monsoon / Mr Lim): Give two ways fertiliser washed off inland farms damages an offshore reef. → Feeds fast-growing **seaweed** that shades coral + feeds plankton eaten by **crown-of-thorns starfish** larvae.
- `outro` (Mr Lim): Sends learner to **Practise** for the Quick check and skill drills.
- `sting1` / `sting2` (Maya / Monsoon): Callback stinger — Maya confiscates Monsoon's watering can and hands him a snorkel mask and reef-safe sun hat for Sisters' Islands; Monsoon vows to keep the water warm, clear, shallow, and salty!
