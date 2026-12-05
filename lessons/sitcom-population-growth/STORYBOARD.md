# Storyboard — Field Trip Panic · Episode 3: How Has the World's Population Grown?

Topic: `population-growth` (`lib/topics/population-growth/guide.ts`)
Kit: `["sitcom", "geo"]` (`geoDirector`, `geoMapRoom`, `geoFieldBg`, `geoTitle`, `geoCast`, `geoCard`, `geoStat`, `geoCompare`, `geoSteps`, `geoStamp`, `geoQuizScene`).
Layout standard: 1200×750 stage; cast left (`x = 205..265`), primary diagram/card right (`x = 775..785`, `w ≤ 700`), top-left tag zone (`x < 560, y < 100`) clear.

## cold: How Has the World's Population Grown? (card: False)
Room G3 decorating for the UN's 'Day of Eight Billion' (15 Nov 2022), ending on the Episode 3 title card with full cast.
- `open`: Room G3 slow zoom + location pill ("Room G3 · East Coast International School · Singapore") and Day of Eight Billion badge (`15 Nov 2022`).
- `balloon`: Monsoon proudly presents a straight-line row of 8 evenly spaced balloons ("+1 bn every 100 yrs?").
- `dizzy`: Atlas confessional with spinning shock; custom milestone contrast card (`1→2 bn: 123 yrs` vs `7→8 bn: 11 yrs`).
- `panic`: Compass panic + camera shake; red alert card highlighting missing y-axis units and the "more babies" myth.
- `maya`: Maya confessional with raised hand; custom mini J-curve preview showing falling death rates bending growth upwards.
- `lim`: Mr Lim with clipboard; 4-point roadmap card (J-curve & causes, BR/DR & RNI, DTM 5 stages, UN projections to 2100).
- `title`: Full-stage `geoTitle` ("Episode 3: How Has the World's Population Grown?") with all 5 cast lined up along the foot.

## jcurve: From 1 billion to 8 billion
Dark `geoFieldBg` + Room G3 cutaways. **Showpiece:** Full animated J-curve graph (1800–2022) + billion-year milestone strip + 4-pillar "Why Death Rates Fell" breakdown.
- `shape`: Animated J-curve drawing progressively from 1800 through 1900 and 1950 to 2022, contrasting flat historical centuries with the steep climb.
- `miles`: Custom billion-year milestone timeline strip highlighting the 1–2–3 billion phone-number chant (`1804 · 1927 · 1960`) and the shrinking gap (`123 yrs → 33 yrs → 11–14 yrs`).
- `list`: Full 8-milestone SVG table/strip lighting up `4 bn (1974)`, `5 bn (1987)`, `6 bn (1999)`, `7 bn (2011)`, `8 bn (15 Nov 2022)` with gaps `14, 13, 12, 12, 11 yrs`.
- `double`: Doubling time comparison bars: `1→2 bn: 123 yrs` vs `2→4 bn: 47 yrs (1927–1974)`.
- `double2`: Third bar pops in (`4→8 bn: 48 yrs, 1974–2022`) + badge ("Almost identical → growth RATE stopped speeding up!").
- `avg`: Big `geoStat` callout `≈ 91 million / yr` (`1,000,000,000 ÷ 11`, ≈ 15× Singapore's population every year).
- `causes1`: Pillar 1 card — Farming improvements (18th-c. Agricultural Revolution + 1960s Green Revolution high-yield rice & wheat → fewer famines).
- `causes2`: Pillar 2 card — Clean water & sanitation (piped water & sewers cut cholera; London's 'Great Stink' of 1858).
- `causes3`: Pillars 3 & 4 card — Medicine & living standards (Jenner smallpox vaccine 1796, penicillin 1928 / mass-produced 1940s, housing, nutrition, hygiene).
- `momentum`: Compound-interest & momentum panel (`2% of 1 bn = 20m` vs `2% of 8 bn = 160m`; peak >2% in 1960s → <1% today + population momentum).

## rates: Birth rates, death rates & RNI
`geoFieldBg` + confessional cutaways. **Showpiece:** Animated Birth Rate vs Death Rate balance beam + scaled 4-country bar chart (Niger, World, UK, Japan 2023).
- `compare`: `geoCompare` side-by-side: Japan (~124m, shrinking) vs Niger (~27m, >3% growth) → why rates per 1,000 per year allow fair comparison.
- `defs`: Animated SVG balance scale tipping right for Natural Increase (BR > DR) and left for Natural Decrease (DR > BR), with clear per-1,000 definitions.
- `rni`: Compass confessional + formula card `RNI (%) = (BR − DR) ÷ 10` + red stamp `DROP A ZERO (÷ 10)`.
- `ex1`: `geoSteps` worked example for Country A: BR 32, DR 7 → `32 − 7 = 25 per 1,000` → `25 ÷ 10 = 2.5%`.
- `table`: Custom scaled SVG bar chart of early-2020s BR (blue) vs DR (coral) for Niger (`45 vs 9, +3.6%`), World (`17 vs 8, +0.9%`), UK (`10 vs 9, +0.1%`), Japan 2023 (`6 vs 13, −0.7%`).
- `mig`: Total population change equation diagram: `(births − deaths) + (immigrants − emigrants) = natural change + net migration`.
- `sg`: Singapore policy timeline card (`1970s 'Stop at Two'` → `1987 'Have Three or More'` → `2001 Baby Bonus` → `2023 resident TFR 0.97`, total ~`6.0m` via immigration).
- `tfr`: Total Fertility Rate & Replacement Level visual (`2.1` highlighted vs `2.0` crossed out, explaining child mortality & sex ratio).
- `life`: 3-tile development indicators panel: TFR (World 2.25, Niger ~6), Life Expectancy (World 73, Japan 84), Infant Mortality (Singapore ~2 per 1,000).
- `rule70`: `geoStat` Rule of 70 shortcut: `70 ÷ 3.6% ≈ 19 years` doubling time for Niger.

## dtm: The Demographic Transition Model
`geoFieldBg` + Room G3 + confessional. **Showpiece:** Full 5-stage animated SVG Demographic Transition Model (blue BR curve, red DR curve, shaded natural increase gap, dashed purple total population line) with spotlight highlight band stepping across stages 1→5.
- `eng`: England 1750 vs Today comparison card asking "Which line fell first?"
- `idea`: Death-rate-first reveal card crediting Warren Thompson (1929) and explaining immediate health drops vs slower family-size shifts.
- `mnem`: Monsoon's 5-stage mnemonic card: **H**appy **E**lephants **L**ove **L**azy **D**ays (High stationary → Early expanding → Late expanding → Low stationary → Declining).
- `st12`: Full DTM SVG with spotlight on Stages 1 & 2 (high/high fluctuating → high BR, plummeting DR in Stage 2, e.g. Niger).
- `why2`: Maya's 3-mark exam answer `geoSteps` (Clean water → less cholera; Vaccines/clinics → lower infant mortality; Better farming → fewer famines).
- `st3`: Full DTM SVG spotlighting Stage 3 (BR falling rapidly, DR low — India & Bangladesh) with 4 causes box.
- `gap`: Full DTM SVG pulsing the pink shaded **natural increase** gap across Stages 2–3 + banner "Death Departs first, Births Behind!".
- `st45`: Full DTM SVG spotlighting Stage 4 (UK, USA) and Stage 5 (BR dips below DR, ageing pop — Japan, Italy, Germany).
- `exP`: Worked example card for Country P (`BR 41`, `DR 22 → 11`, `RNI 3.0%` → **Stage 2: Early expanding**).
- `limit`: 5-row DTM limitations panel (Europe-based, ignores migration/Singapore, speed UK ~200 yrs vs South Korea/Singapore decades, China One-Child Policy 1980–2015 & HIV/AIDS, Stage 5 added later).

## future: Future population & projections
`geoFieldBg` + Room G3 + confessional. **Showpiece:** Animated UN WPP 2024 actual-to-projected curve (1960–2100) with widening translucent uncertainty fan comparing UN 10.3 bn (mid-2080s) vs IHME 9.7 bn (2060s).
- `proj`: Projection definition card (assumptions: fertility, life expectancy, migration — IF assumptions hold).
- `un24`: Animated UN WPP 2024 graph drawing solid actual line (3 bn 1960 → 8 bn 2022) and dashed medium projection (`8.2 bn` 2024 → `9.7 bn` 2050 → peak `10.3 bn` mid-2080s → `10.2 bn` 2100).
- `peak60`: `geoStat` callout `60+ countries` already past peak by 2024 (China, Japan, Germany, Russia).
- `pct`: Percentage change card `(10.3 − 8) ÷ 8 × 100 = 28.75% ≈ 29%` vs `700%` (1804–2022) + red `DIVIDE BY OLD!` stamp.
- `reg1`: Regional contrast panel — Growing regions (Sub-Saharan Africa: Niger TFR ~6, Nigeria, DR Congo, Ethiopia; South Asia: India overtook China 2023).
- `reg2`: Regional contrast panel — Shrinking / low-TFR regions (China fell 2022; South Korea 0.72; Japan 1.2; Europe; Singapore 0.97).
- `uncert1`: UN projection graph re-enters with widening shaded high/low uncertainty fan (±0.5 child = billions by 2100; UN 2022 10.4 bn → 2024 10.3 bn).
- `uncert2`: `geoCompare` UN WPP 2024 (10.3 bn, mid-2080s) vs 2020 IHME Lancet study (9.7 bn, 2060s) + unexpected events strip.
- `mom2`: Population momentum summary visual (world TFR 2.25 near 2.1, yet ~60 yrs to peak as large young generations age).

## recap: Save yourself some marks (short: ★)
Room G3 + 6 rapid confessional trap cards.
- `intro`: Banner card ("Save yourself some marks — 4 memory hooks + 6 exam traps").
- `hooks`: 4-row colour-coded memory-hooks panel animating in one by one.
- `t1`–`t6`: 6 confessional trap cards (`✗` misconception / `✓` exam-winning fix).

## quiz: Quick-fire quiz (short: ?)
`geoQuizScene` with 5 rapid-fire questions (`pause: 4.0` timer ring), Practise outro card (hidden before `sting1`), and 2-line sitcom callback stinger showing Monsoon's rebuilt J-curve balloon graph labelled `1804–2022` with a `0` y-axis and Compass's green `ROOM G3 APPROVED!` stamp.
