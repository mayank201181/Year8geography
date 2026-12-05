# STORYBOARD — Field Trip Panic · Episode 1: The Geographer's Toolkit (`sitcom-geo-skills`)

**Topic:** `lib/topics/geo-skills/guide.ts` (Year 8 Geography)  
**Format:** Claude-inspired Sitcom (`kit: ["sitcom", "geo"]`), 8 scenes, ~1,750–1,850 spoken words (~11.5–12.5 min).  
**Cast:** Maya Tan (12), Mr Lim, Compass, Atlas, Monsoon, Narrator.  
**Sets:** `geoMapRoom` (Room G3, East Coast International School, Singapore), `geoFieldBg` (dark slate data/diagram backdrop), confessional cams (`geoConf`), and `geoTitle`.

---

## 0. `cold`: The Geographer's Toolkit (`card: False`)
**Layout & Art:** Opens in Room G3 (`geoMapRoom`) with a mock text-message card ("Meet me at the church") next to a mini-map showing three identical church symbols, then quick confessional cuts for Compass, Monsoon, and Atlas before Mr Lim introduces the toolkit and transitions to `geoTitle` with the full 5-character cast along the bottom.  
**Showpiece:** Three church pins popping up on the map while Compass's needle spins wildly and Monsoon starts raining indoors.
- `open`: Room G3 establishing shot with slight zoom-in (`cam: [1, 1.05]`); location chip `Room G3 · East Coast International School · Singapore`.
- `text`: Maya enters left; Wei Ling's text bubble (`"Meet me at the church on the map."`) pops on right beside a mini map showing **3 different churches**.
- `panic`: Compass rushes in right, needle spinning (`spin: true`), screen shakes; red warning card pops (`No grid ref! No North arrow! No key!`).
- `rain`: Monsoon floats in happily raining (`rain: 1`), umbrella/map splash chip pops (`Paper map + indoor rain = soggy disaster!`); Mr Lim looks deadpan with clipboard (`clip: 1`).
- `dizzy`: Atlas confessional looking dizzy (`sweat: 1`); card contrasts `Latitude = east–west` vs `Longitude = north–south`.
- `maya`: Maya confessional confident (`mood: 'happy'`); precision target card pops showing `463217 → within ~100 m of the door`.
- `lim`: Room G3 wide shot with Mr Lim (`clip: 1`) and Maya; toolkit overview card lists the 5 skills (Grid refs & compass, Lat & lon, Scale, Graphs, TEA & CLOCC).
- `title`: Full `geoTitle` card (`Episode 1: The Geographer's Toolkit`) with Maya, Mr Lim, Compass, Atlas, and Monsoon lined up along the bottom.

---

## 1. `gridref`: Grid references & compass directions
**Layout & Art:** Alternates between `geoMapRoom` and `geoFieldBg`. Features a custom animated SVG **OS-style 1 km grid map** (eastings 45–49, northings 20–24) with OS map key symbols (church cross-on-circle at `463217`, school square `Sch` at `475224`, campsite triangle at `482236`, green woodland in `4520`, river + road + bridge in `4822`), an animated **10×10 tenths zoom box** for square `4621`, and a spinning **8-point compass rose**.  
**Showpiece:** Square `4621` zooming into a 10×10 tenths grid with sweeping easting (`3`) and northing (`7`) guides locking onto the church at `463217`, followed by the 8-point compass sweeping NE from church to campsite.
- `os`: Mr Lim on `geoFieldBg`; OS map grid appears with 1 km × 1 km square highlight and symbol key panel (church, school, campsite, woodland, river, road, bridge).
- `axes`: Compass points at the grid; vertical blue eastings (45–49 along bottom, arrow right) and horizontal northings (20–24 up left, arrow up) illuminate in sequence.
- `rule`: Compass confessional; gold mnemonic banner `"Along the corridor, then up the stairs"` plus `(x, y)` coordinate link.
- `four`: Maya on `geoFieldBg`; OS map highlights square `4621` (church) by its bottom-left corner (46, 21), then square `4823` (campsite) and woodland `4520`.
- `six`: Mr Lim on `geoFieldBg`; square `4621` expands into a 10×10 tenths sub-grid (each tenth = 100 m); guides trace 3 tenths across (`463`) and 7 tenths up (`217`) → `463217`.
- `school`: Maya on `geoFieldBg`; map highlights school (`Sch`) in square `4722`, halfway across (5) and 4 tenths up → `475224`, plus campsite `482236`; comparison card `4-fig = area` vs `6-fig = point (~100 m)`.
- `comp`: Compass on `geoFieldBg`; large animated **8-point compass rose** (N, NE, E, SE, S, SW, W, NW) ticks clockwise with `Naughty Elephants Squirt Water`.
- `from`: Maya on `geoFieldBg`; map draws directional arrow from church (`463217`) NE to campsite (`482236`), then reverses SW from campsite back to church.
- `sg`: Mr Lim in `geoMapRoom`; Singapore `OneMap` & `SVY21` national grid card (eastings and northings in metres).

---

## 2. `latlon`: Latitude & longitude
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom` with a custom animated SVG **global grid / world map** displaying the Equator (`0°`), Tropics (`23.5°N/S`), Arctic & Antarctic Circles (`66.5°N/S`), Prime Meridian (`0°`, Greenwich), Singapore (`1°N, 104°E`), London (`51.5°N, 0°`), Sydney (`34°S, 151°E`), Cairo (`30°N, 31°E`), and Places P & Q.  
**Showpiece:** Parallels (horizontal) and meridians (vertical) sweeping onto the world map one by one with Earth's `23.5°` tilt callout and the Singapore vs Place P / Place Q distance arcs.
- `need`: Atlas in `geoFieldBg`; global grid fades in with degree ticks (`°`).
- `latlon`: Atlas explains parallels and meridians; horizontal latitude lines glow amber (`LATitude lies FLAT`, `0°–90°N/S`), then vertical longitude meridians glow violet (`LONGitude lines are LONG`, `0°–180°E/W`).
- `lines`: Mr Lim on `geoFieldBg`; key lines light up in sequence: Equator `0°`, Tropics of Cancer & Capricorn (`23.5°N/S`), Arctic & Antarctic Circles (`66.5°N/S`), Prime Meridian (`0°` through Greenwich, 1884).
- `tilt`: Maya confessional; visual formula card showing Earth's `23.5°` tilt → Tropics at `23.5°` and Circles at `90° − 23.5° = 66.5°`.
- `write`: Atlas on `geoFieldBg`; world map drops glowing pins for **Singapore (`1°N, 104°E` / `1°17′N, 103°50′E`)**, **London (`51.5°N, 0°`)**, **Sydney (`34°S, 151°E`)**, and **Cairo (`30°N, 31°E`)**; `1° = 60 minutes (′)` badge.
- `dist`: Maya on `geoFieldBg`; latitude distance step card (`1° latitude ≈ 111 km`) calculates Equator to Tropic of Cancer: `23.5 × 111 = 2,608.5 ≈ 2,600 km`.
- `pq`: Mr Lim on `geoFieldBg`; world map compares Singapore (`1°N, 104°E`) to **Place P** (`1°N, 30°E`, `74° ≈ 8,200 km`) vs **Place Q** (`40°N, 104°E`, `39° ≈ 4,300 km`) → **Q is closer**!
- `poles`: Compass confessional (spinning needle); warning card shows longitude meridians converging to **0 km** at the poles (`111 km only at the Equator`).
- `time`: Atlas in `geoMapRoom`; time-zone stat card (`360° ÷ 24 h = 15°/hour`; Singapore `104°E` → natural ~+7 h, clock time **UTC+8** since 1982).

---

## 3. `scale`: Scale & distance
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Custom animated SVG **1:50 000 line scale bar + cm ruler** (`0–3 km` over `0–6 cm`) and custom animated **winding road A to B with paper-edge strip** (`2.0 + 1.5 + 2.5 = 6.0 cm = 3 km` vs straight dashed `4 cm = 2 km`).  
**Showpiece:** The paper-edge strip pivoting along the three straight stretches of the winding road from A to B and unfolding along the ruler to total `6.0 cm = 3 km`.
- `ratio`: Mr Lim on `geoFieldBg`; conversion breakdown card `100 cm = 1 m`, `1,000 m = 1 km`, `100,000 cm = 1 km`; `1:50 000` (Landranger) → `1 cm = 0.5 km (2 cm = 1 km)`; `1:25 000` (Explorer) → `1 cm = 0.25 km (4 cm = 1 km)`.
- `larger`: Compass confessional; `geoCompare` pitting `1:25 000 (LARGER scale — more detail, smaller area)` against `1:50 000 (smaller scale — less detail, wider area)`.
- `hike`: Maya on `geoFieldBg`; line scale bar + ruler appear (`2 cm = 1 km`) with Priya's 7 cm hike worked example: `7 × 0.5 = 3.5 km` at `1:50 000` vs `7 × 0.25 = 1.75 km` at `1:25 000`.
- `linebar`: Compass on `geoFieldBg`; line scale bar zooms slightly while staying locked to map features — showing why line scales survive enlarging/shrinking photocopies.
- `winding`: Mr Lim on `geoFieldBg`; winding road A to B SVG draws straight dashed line (`4 cm = 2 km`) alongside winding road bends (`2.0`, `1.5`, `2.5 cm`).
- `paper`: Maya on `geoFieldBg`; animated paper-edge strip marks stretches `2.0 + 1.5 + 2.5 = 6.0 cm`, converts `6.0 × 0.5 = 3.0 km`, and shows `3.0 − 2.0 = 1.0 km` further than the straight line!
- `check`: Monsoon in `geoMapRoom` (calm, `rain: 0.2`); sanity-check card: count 1 km OS squares (~3 squares ≈ 3 km), always write **units** (`km` or `m`), and Singapore ~50 km east–west = **100 cm** (1 metre wide) at `1:50 000`.

---

## 4. `graphs`: Reading graphs & charts
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Custom animated SVG **World Population J-Curve line graph** (`1800–2040`, `0–9 billion`, plotting all 8 UN milestones from `1 bn in 1804` to `8 bn in 2022`), chooser grid for graph/map types, formula cards, and a **side-by-side 0-baseline vs cut-off y-axis** comparison SVG.  
**Showpiece:** The J-curve line drawing dramatically across 218 years, comparing the 123-year jump (`1→2 bn`) with the 11-year rocket (`7→8 bn`), plus the cut-off y-axis illusion reveal.
- `jcurve`: Atlas on `geoFieldBg`; animated J-curve SVG plots `1 bn (1804)` → `2 bn (1927)` (`123 yrs`) up to `7 bn (2011)` → `8 bn (2022)` (`11 yrs`), highlighting how growth builds on itself (`1% of 1 bn = 10 m` vs `1% of 7 bn = 70 m`).
- `pick1`: Mr Lim on `geoFieldBg`; visual 4-tile chooser card: Bar chart (categories), Line graph (change over time), Pie chart (`100% = 360°`, `1% = 3.6°`), Scatter graph (correlation ≠ cause).
- `clim`: Monsoon on `geoFieldBg` (`rain: 0.8`); mini climate graph card showing blue **bars** for rainfall (`mm`) and red **line** for temperature (`°C`) on dual axes.
- `maps`: Maya on `geoFieldBg`; `geoCompare` contrasting **Choropleth map** (shades whole areas, e.g. Singapore planning areas by density — hides internal differences) vs **Proportional symbol map** (sizes symbols by value, e.g. MRT interchanges by daily passengers) — both need the **key first**!
- `ruler`: Compass confessional; precision tip card: use a **ruler** (up from x-axis, across to y-axis) and check what **one small square** is worth.
- `calc`: Mr Lim on `geoFieldBg`; `geoSteps` showing Range (`highest − lowest`), Mean (`total ÷ count`), Change (`new − old`), and Rate (`change ÷ time`) with `1,000 million ÷ 11 yrs ≈ 91 million/yr`.
- `pct`: Maya on `geoFieldBg`; percentage change card `% change = (new − old) ÷ old × 100` with two worked examples: `4→6 bn = 50%` and `3→8 bn = 166.7%` (red warning stamp: **DIVIDE BY OLD, NOT NEW!**).
- `axis`: Maya in `geoMapRoom`; side-by-side SVG comparing the same 1999–2022 rise on a `0–9 bn` y-axis vs a cut-off `6–8 bn` "steep cliff" axis (`Check where the scale starts!`).

---

## 5. `patterns`: Describing patterns & using data
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Custom animated SVG **Year 8 MRT Pedestrian Count bar chart** (`Sites 1–6`: `120, 95, 70, 88 [red anomaly], 40, 25` with dashed trend line and TEA callouts), **3-panel distribution SVG** (Clustered + John Snow 1854 pump, Linear along river, Dispersed), **CLOCC hot-desert strip**, **Primary vs Secondary** `geoCompare`, and **Command Words** deck.  
**Showpiece:** The 6 pedestrian bars rising one by one as Marcus's 1-mark "It goes down" gets upgraded to Siti's 3-mark **TEA** breakdown with Site 4 (`88`) flashing red as the anomaly.
- `ped`: Maya on `geoFieldBg`; Year 8 MRT pedestrian bar chart rises (`120, 95, 70, 88, 40, 25`; range `120 − 25 = 95`); Marcus's 1-mark quote `"It goes down."` gets stamped `1 MARK MAX`.
- `tea`: Mr Lim on `geoFieldBg`; chart stays active as **T (Trend)** dashed line sweeps down, **E (Evidence)** highlights `120 at Site 1 (0.2 km) → 25 at Site 6 (1.2 km)`, and **A (Anomaly)** pulses Site 4 (`88 > 70 at Site 3`).
- `dist`: Atlas on `geoFieldBg`; custom 3-panel distribution SVG displays **Clustered**, **Linear** (dots along a blue river), and **Dispersed**, plus **dense** vs **sparse** chips.
- `snow`: Atlas confessional; real-world highlight card for **John Snow's 1854** Soho dot map — cholera deaths **clustered** around the Broad Street water pump.
- `clocc`: Maya on `geoFieldBg`; **CLOCC** breakdown card (`Continents · Lines of latitude · Oceans · Countries · Compass`) paired with global **hot deserts** (`15°–30° N/S`, Sahara under Tropic of Cancer, Arabian, Thar, Australian, west-coast Atacama on Pacific & Namib on Atlantic, none in Europe/Equator).
- `data`: Mr Lim on `geoFieldBg`; `geoCompare` contrasting **Primary data** (collected by you: counts, questionnaires, beach profiles, field sketches — controlled method, small/slow) vs **Secondary data** (collected by others: Singapore Census 2020, UN data, OneMap — wide/long-term, may be outdated).
- `cmd1`: Compass on `geoMapRoom`; command-word card covering **Identify/State** (short fact), **Describe** (what/where with figures — **NO reasons!**), **Explain** (reasons: *because…*), and **Suggest** (sensible reasons for unfamiliar cases, e.g. bus stop or hawker centre at Site 4).
- `cmd2`: Maya in `geoMapRoom`; command-word card for **Compare** (similarities & differences: *whereas*, *higher than*) and **Evaluate / To what extent** (weigh both sides + justified judgement), plus examiner warning stamp.

---

## 6. `recap`: Save yourself some marks (`short: "★"`)
**Layout & Art:** Opens in `geoMapRoom` for Mr Lim's banner and Maya's 5 memory hooks, then cuts rapidly through 6 confessional cams (`t1`–`t6`) with bold red-tabbed TRAP cards (`✗ wrong` → `✓ right`).
- `intro`: Mr Lim in `geoMapRoom`; gold banner `SAVE YOURSELF SOME MARKS — 5 memory hooks + 6 exam traps`.
- `hooks`: Maya in `geoMapRoom`; 5 crisp hook chips/cards reveal sequentially (Corridor/Stairs, Naughty Elephants Squirt Water, LAT flat / LONG long, TEA, CLOCC).
- `t1` (Compass confessional): Trap 1 — swapping easting/northing, using top-right instead of bottom-left, or mixing up 4-fig and 6-fig.
- `t2` (Atlas confessional): Trap 2 — forgetting N/S or E/W after degrees, or assuming 1° longitude = 111 km everywhere.
- `t3` (Compass confessional): Trap 3 — reading `1:50 000` as `50 km`, or calling `1:50 000` larger scale than `1:25 000`.
- `t4` (Maya confessional): Trap 4 — using a straight ruler on a winding road, or dropping units (`km`, `m`, `mm`, `°C`).
- `t5` (Monsoon confessional): Trap 5 — dividing by the **new** value in `% change`, or ignoring small-square scales / cut-off y-axes.
- `t6` (Mr Lim confessional): Trap 6 — explaining reasons when asked to **describe**, or describing a graph with zero figures.

---

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & Art:** Built with `geoQuizScene(S, { accent: GEO.teal, extra })` — animated starburst background, podium cast switcher, question cards, 4-second countdown timer ring, green-tick answer cards, `outro` Practise card (auto-hidden before `sting1`), and custom callback stinger card for `sting1`–`sting2`.
- `intro` (Maya): Quiz title + instructions.
- `q1` / `a1` (Compass / Maya): 6-figure grid reference of church (`463217`).
- `q2` / `a2` (Atlas / Atlas): Singapore coordinates (`1°N, 104°E`) + 0° Greenwich line (`Prime Meridian`).
- `q3` / `a3` (Mr Lim / Compass): 9 cm at `1:50 000` (`4.5 km`).
- `q4` / `a4` (Maya / Mr Lim): `%` increase from 5 bn (1987) to 8 bn (2022) (`60%`).
- `q5` / `a5` (Monsoon / Maya): TEA + CLOCC meanings + NO reasons for Describe.
- `outro` (Mr Lim): Sends viewer to **Practise** for Quick check & skill drills.
- `sting1` / `sting2` (Maya / Compass): Custom callback stinger panel pops — Maya presents Compass with a giant **waterproof** North-arrow sticker and spare map key (just in case Monsoon rains indoors again!).
