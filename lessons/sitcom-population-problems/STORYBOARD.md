# STORYBOARD — Field Trip Panic · Episode 6: Over-population, Under-population & Policies (`sitcom-population-problems`)

**Topic:** `lib/topics/population-problems/guide.ts` (Year 8 Geography)  
**Format:** Claude-inspired Sitcom (`kit: ["sitcom", "geo"]`), 8 scenes, ~1,800–2,000 spoken words (~11.5–13.0 min).  
**Cast:** Maya Tan (12), Mr Lim, Compass, Atlas, Monsoon, Narrator.  
**Sets:** `geoMapRoom` (Room G3, East Coast International School, Singapore), `geoFieldBg` (dark slate data/diagram backdrop), confessional cams (`geoConf`), and `geoTitle`.

---

## 0. `cold`: Over-, under-population & policies (`card: False`)
**Layout & Art:** Opens in Room G3 (`geoMapRoom`). Monsoon displays a giant Singapore vs Niger density placard (`8,000/km²` vs `20/km²`), Compass panics over missing Resources and Technology columns, Maya reveals NEWater and food/soil reality, Atlas pops in with a shared-pizza analogy, and Mr Lim introduces the four-part roadmap before `geoTitle` with the full 5-character cast.  
**Showpiece:** Animated shared-pizza diagram splitting slices across guests with a glowing "Bigger Oven = Better Technology" badge.
- `open`: Room G3 establishing zoom (`cam: [1, 1.05]`); location chip `Room G3 · East Coast International School · Singapore`.
- `claim`: Monsoon left (`rain: 0.7`); density comparison card pops right (`Singapore ~8,000/km²` vs `Niger ~20/km²` — Monsoon stamps "OVER-POPULATED!").
- `panic`: Compass rushes in (`spin: true, sweat: 1`), screen shakes; red alert card (`MISSING COLUMNS: RESOURCES & TECHNOLOGY!`).
- `maya`: Maya confessional (`hand: 0.8`); `geoCompare` card contrasting Singapore (food imports, jobs, NEWater) vs Niger (droughts, poor soils, food shortages).
- `pizza`: Atlas confessional (`mood: 'happy'`); custom SVG **Shared Pizza & Bigger Oven** panel showing under- (leftover slices), optimum (fair meal), over- (empty plate), plus bigger oven = better technology.
- `mon2`: Monsoon (`mood: 'shock'`) & Mr Lim (`mood: 'deadpan', clip: 1`) in Room G3; split news-headline card (Sparse food shortages + Japan adult nappies > baby nappies).
- `lim`: Mr Lim in Room G3 (`clip: 1`); Episode 6 roadmap card (1. Optimum population, 2. Ageing vs youthful, 3. Policies, 4. China's One-Child debate).
- `title`: `geoTitle` (`Episode 6: Over-population, Under-population & Policies`) with all 5 cast members along the bottom.

---

## 1. `balance`: Over-, under- & optimum population
**Layout & Art:** Alternates `geoFieldBg` and `geoMapRoom`. Features three custom animated SVGs: **Resources-vs-People Seesaw**, **Optimum-Population Hump Curve (with dashed better-tech shift)**, and **Malthus vs Boserup Growth Graph**, plus carrying-capacity steps and USA vs Niger CO₂ consumption bars.  
**Showpiece:** The animated Resources-vs-People Seesaw tilting smoothly across Under → Optimum → Over, followed by the hump-shaped Optimum Curve peaking and shifting up-and-right with better technology.
- `def`: Mr Lim on `geoFieldBg`; core formula card `People vs Resources (food, water, energy, land, jobs) + Technology`.
- `sgni`: Maya on `geoFieldBg`; `geoCompare` Singapore (`~8,000/km²`, imports >90% food, NEWater) vs Niger (`~20/km²`, droughts, poor soils) + `DENSITY ≠ OVER-POPULATION` stamp.
- `seesaw`: Atlas on `geoFieldBg`; custom SVG **Resources-vs-People Seesaw** tilting from Under-population (Canada, Australia) to Over-population (shortages, crowding, unemployment).
- `opt`: Mr Lim on `geoFieldBg`; seesaw balances dead-level at **Optimum population** (highest living standard per person) + **Carrying capacity** (sustainable limit) stat badge.
- `curve`: Maya on `geoFieldBg`; custom SVG **Optimum-Population Hump Curve** — solid hump peaks at Optimum, then dashed second curve rises and shifts **up and right** for better technology (irrigation, high-yield seeds, desalination, trade).
- `valley`: Compass confessional (`spin: true`); carrying-capacity `geoSteps` (`900 ÷ 0.25 = 3,600 people`, `4,200 − 3,600 = 600 over-populated on food alone`).
- `malthus`: Atlas on `geoFieldBg`; custom SVG **Malthus (1798) Graph** plotting geometric doubling (`1→2→4→8→16`) surging past straight arithmetic food (`1→2→3→4→5`) over 100 yrs, with red **Crisis Point / Checks** callout.
- `boserup`: Maya on `geoFieldBg`; green **Boserup (1965)** invention curve leaps above Malthus's straight food line ("Necessity is the mother of invention", 1960s Green Revolution) + `MALTHUS = MISERY · BOSERUP = BRAINS` banner.
- `co2`: Mr Lim in `geoMapRoom`; custom horizontal CO₂ consumption bars (`USA ~14–15 t/yr` vs `Niger ~0.1 t/yr`, `>100× less`) + `Impact = Numbers × Consumption × Technology`.

---

## 2. `ages`: Ageing & youthful populations
**Layout & Art:** Uses `geoFieldBg`, `geoMapRoom`, and confessional cams. Showpiece is an animated **Japan vs Niger Stacked Age-Structure Bar Chart** drawn to exact proportions (`11% / 60% / 29%` vs `49% / 48% / 3%`) with 0–100% axis and live dependency ratio callouts.  
**Showpiece:** Japan and Niger's exact colour-coded stacked bars sliding across 0–100% side by side as their dependency ratios (`≈ 67` vs `≈ 108`) lock in.
- `nappies`: Monsoon in `geoMapRoom`; split headline stat card (`Japan: adult nappies outsell baby nappies` vs `Niger: ~half under 15`).
- `defs`: Mr Lim on `geoFieldBg`; `geoCompare` defining **Ageing population** (rising 65+, low births, long life) vs **Youthful population** (large <15, high birth rate).
- `bars`: Atlas on `geoFieldBg`; custom SVG **Japan vs Niger Age-Structure Stacked Bars** (`11% / 60% / 29%`, TFR 1.2, falling since ~2010 vs `49% / 48% / 3%`, TFR 6, could double by ~2050).
- `ageprob`: Maya on `geoFieldBg`; `geoSteps` **THE 3 Ps OF AGEING** (`Pensions`, `Patients`, `fewer Producers`).
- `ageopp`: Mr Lim in `geoMapRoom`; **Silver Economy** card (volunteering, grandparent childcare, healthcare, travel, assistive tech).
- `resp`: Atlas on `geoFieldBg`; `geoCompare` responses: **Japan** (work past 65, 2019 visas, care robots) vs **Singapore** (1 in 5 → 1 in 4 by 2030, retirement/re-employment 64 & 69 in 2026, CPF, elder-friendly HDB).
- `youth`: Monsoon confessional (`rain: 0.8`); `geoSteps` **YOUTHFUL CHALLENGES: SJF** (`Schools`, `Jobs`, `Food & water + mother/baby healthcare`).
- `div`: Maya on `geoFieldBg`; **Demographic Dividend** stat card (`Nigeria >220 million`, Lagos tech & music scene — only pays off with education, health, and jobs).
- `depratio`: Compass on `geoFieldBg`; custom formula & calculation panel `(0–14 + 65+) ÷ 15–64 × 100` showing `Japan ≈ 67` and `Niger ≈ 108` + `USE PEEL!` badge.

---

## 3. `policies`: Pro- & anti-natalist policies
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features custom **3-Type Policy Cards** (Anti-natalist, Pro-natalist, Immigration) and an animated **Singapore Resident TFR U-Turn Line Graph (1960–2023)** with red `Stop at Two` band, dashed `2.1` replacement line, and green `Have Three or More` / `Baby Bonus` band.  
**Showpiece:** Singapore's TFR curve drawing across 1960–2023 from `5.8` plunging below the red dashed `2.1` replacement line under `Stop at Two`, then staying down at `0.97` despite the green pro-natalist U-turn.
- `types`: Mr Lim on `geoFieldBg`; custom 3-column **Policy Cards** (`ANTI-NATALIST: reduce births`, `PRO-NATALIST: promote births`, `IMMIGRATION: control movers`).
- `tfr`: Maya confessional; `geoStat` **2.1** (`Replacement level fertility · children per woman`) + TFR definition chip.
- `sgstop`: Atlas on `geoFieldBg`; animated **Singapore TFR Graph** draws 1960 (`5.8`) → 1970 (`3.1`) → 1980 (`1.8`) inside red **Stop at Two** band (`"Girl or boy, two is enough"`, higher delivery fees, lower school priority).
- `sgpro`: Maya on `geoFieldBg`; same graph extends right across green **1987 Have Three or More** & **2001 Baby Bonus** band down to `0.97` (2023) below dashed `2.1` line!
- `sginc`: Mr Lim on `geoFieldBg`; `geoSteps` **SINGAPORE BABY BONUS INCENTIVES** (`~S$11,000` 1st/2nd, `~S$13,000` 3rd+ since 2023; CDA top-ups; childcare subsidies & paternity leave; HDB priority).
- `sgpct`: Compass confessional (`spin: true`); percentage change calculation card `(new − old) ÷ old × 100` showing `1970→80: −41.9%` and `2000→23: −39.4%` + `KEEP THE MINUS!` stamp.
- `imm`: Atlas on `geoFieldBg`; `geoStat` **3 in 10** (`Non-residents living in Singapore (2024) · plus new citizens & PRs`).
- `frin`: Maya on `geoFieldBg`; `geoCompare` **France** (pro-natalist allowances, tax cuts, crèches; TFR ~2.0 in 2010 → 1.6–1.7) vs **India & Kerala** (1952 programme, 1975–77 backlash; Kerala ~1990 via girls' education; India ~2.0).
- `why`: Mr Lim in `geoMapRoom`; golden rule card (Policies work **with** education & healthcare; cash rarely beats housing/careers; coercion breaks trust & rights).

---

## 4. `china`: China's One-Child Policy
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a **Sex Ratio at Birth visual bar**, and the showpiece animated **4-2-1 Family Tree + Policy U-Turn Timeline (1980–2025)**.  
**Showpiece:** The 4-2-1 family diagram lighting up 4 grandparents → 2 parents → 1 child supporting 6 older relatives, paired with the scaled 1980–2025 policy U-turn timeline.
- `start`: Atlas on `geoFieldBg`; `geoStat` **~1 Billion (1980)** (`Announced 1979 · Nationwide 1980–2015`).
- `before`: Maya confessional (`mood: 'shock'`); fertility-drop clue card (`1970: ~6 → 1979: under 3` under voluntary **'Later, Longer, Fewer'** — *before* 1980!).
- `rules`: Mr Lim on `geoFieldBg`; `geoCompare` **Incentives** (certificate, bonuses, housing, school/health priority) vs **Penalties** (fines, job loss, forced abortions & sterilisations).
- `except`: Maya on `geoFieldBg`; `geoSteps` **THREE MAJOR EXCEPTIONS** (Rural 2nd child if 1st was a girl; ethnic minorities; later couples who were both only children).
- `gender`: Compass on `geoFieldBg`; custom SVG **Sex Ratio at Birth** bars comparing Natural (`105`) vs China 2010 Census (`118` — `11,800 ÷ 10,000 × 100`) + `~35 million more males (2020)` badge.
- `f421`: Monsoon on `geoFieldBg`; custom SVG **4-2-1 Family Tree** animating 4 grandparents → 2 parents → 1 child (`1 adult supports 6 older relatives`).
- `uturn`: Atlas on `geoFieldBg`; animated **1980–2025 Policy Timeline** (`1980 One-Child` → `2016 Two-Child` → `2021 Three-Child` → `2025 ~3,600 yuan/yr subsidy`, `15% aged 65+ (2024)`, TFR `1.0–1.2`).
- `shrink`: Mr Lim in `geoMapRoom`; headline stat card (`2022: population falls` + `2023: India overtakes China`) + **Reverse Population Momentum** explanation chip.

---

## 5. `judge`: Judging the One-Child debate
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom` as a mock "Geographer's Courtroom". Features an animated **Balance Scale** tipping left for Case FOR, tipping right for Case AGAINST, and locking into a balanced **LIMITED SUCCESS** 6-mark judgement.  
**Showpiece:** Custom animated balance scale weighing evidence cards on both pans before stamping `LIMITED SUCCESS`.
- `ask`: Mr Lim on `geoFieldBg`; 6-mark exam prompt & **3 Criteria** card (Met its aim? At what cost? Fairer alternatives?).
- `for1`: Atlas on `geoFieldBg`; balance scale tips left; Case FOR card 1 (`35 yrs low births`, `~400m claimed prevented (disputed)`, eased pressure on food/water/jobs/housing).
- `for2`: Atlas on `geoFieldBg`; Case FOR card 2 (more investment per child, city girls' education as economy grew).
- `ag1`: Maya on `geoFieldBg`; balance scale swings heavily right; Case AGAINST card 1 (already falling under 'Later, Longer, Fewer'; forced abortions/sterilisations; `118` sex ratio & unregistered children).
- `ag2`: Maya on `geoFieldBg`; Case AGAINST card 2 (`4-2-1` load, rapid ageing, shrinking workforce; voluntary success in **Thailand** & **Kerala**).
- `verdict`: Mr Lim in `geoMapRoom`; balanced 6-mark verdict panel + `LIMITED SUCCESS` stamp.

---

## 6. `recap`: Save yourself some marks (`short: "★"`)
**Layout & Art:** Room G3 intro & 4-hook summary panel, then 6 rapid confessional exam traps (`t1`..`t6`).  
**Showpiece:** Four colour-coded memory hooks popping in sequence, followed by rapid red-tab confessional trap cards.
- `intro`: Mr Lim in Room G3; banner `SAVE YOURSELF SOME MARKS — 4 hooks + 6 exam traps`.
- `hooks`: Maya in Room G3; 4-row hooks panel (`Malthus = Misery, Boserup = Brains`; `3 Ps`; `SJF`; `PRO = PROmote, ANTI = against`).
- `t1`–`t6`: Confessional shots (Compass, Compass, Maya, Monsoon, Atlas, Mr Lim) with `✗ Wrong` / `✓ Right` cards covering all 8 exam mistakes from `guide.ts`.

---

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & Art:** `geoQuizScene` with spinning teal rays, active cast speaker left, question/answer cards right, 4-second gold timer rings, Practise outro card (hidden before `sting1`), and custom **Optimum Pizza** callback stinger panel!  
**Showpiece:** Callback stinger panel revealing Maya's giant **Optimum Pizza** box stamped `RESOURCES × TECHNOLOGY` with 10 slices evenly ready for the 5 Room G3 characters.
- `intro`: Maya introduces the 5 rapid questions.
- `q1`/`a1`: Carrying capacity (`1,500 ÷ 0.3 = 5,000 people`).
- `q2`/`a2`: Dependency ratio formula + Japan (`67`, elderly) vs Niger (`108`, children).
- `q3`/`a3`: Stop at Two (anti-natalist), Baby Bonus (pro-natalist), replacement level (`≈ 2.1`).
- `q4`/`a4`: China two-child (`2016`), 4-2-1 older relatives (`6`).
- `q5`/`a5`: Singapore not over-populated (resources & tech), Ester Boserup (1965).
- `outro`: Mr Lim points to **Practise** (Quick check & skill drills).
- `sting1`–`sting2`: Maya gifts Monsoon a giant pizza box stamped **RESOURCES × TECHNOLOGY**; Monsoon celebrates **optimum pizza** (5 characters, 10 slices)!
