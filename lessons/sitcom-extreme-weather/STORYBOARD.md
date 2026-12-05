# STORYBOARD — Field Trip Panic · Episode 8: Extreme Weather & Forecasting (`sitcom-extreme-weather`)

**Topic:** `lib/topics/extreme-weather/guide.ts` (Year 8 Geography)  
**Format:** Claude-inspired Sitcom (`kit: ["sitcom", "geo"]`), 8 scenes, ~1,800–1,900 spoken words (~11.0–12.5 min).  
**Cast:** Maya Tan (12), Mr Lim, Compass, Atlas, Monsoon, Narrator.  
**Sets:** `geoMapRoom` (Room G3, East Coast International School, Singapore), `geoFieldBg` (dark slate data/diagram backdrop), confessional cams (`geoConf`), and `geoTitle`.

---

## 0. `cold`: Extreme Weather & Forecasting (`card: False`)
**Layout & Art:** Opens in Room G3 (`geoMapRoom`) on a humid Tuesday morning. Monsoon tries to spin up a "Category 5 Singapore Typhoon" indoors while Compass's needle spins wildly; Atlas slams down a warm-ocean vs latitude graphic showing Manila (~20 storms/year) vs Singapore (~1° N, 2,400 km away — zero Coriolis spin!). Monsoon pivots to bragging about Arjun's 41 °C sunny-wall thermometer before Maya shows official Changi at 32 °C, Mr Lim frames the episode, and `geoTitle` reveals the full 5-character cast.  
**Showpiece:** Monsoon's spinning storm-warning card colliding with Atlas's Philippines vs Singapore Equator-gap card (`~1° N → no spin!`), followed by the sunny-wall 41 °C vs Changi 32 °C gag.
- `open`: Room G3 establishing shot (`cam: [1, 1.05]`); location chip `Room G3 · East Coast International School · Singapore`.
- `typhoon`: Monsoon floats in grinning (`rain: 1`), announcing a "Category 5 Singapore Typhoon" over Changi; red mock-alert card pops (`FAKE ALERT: Cat 5 Typhoon over Changi?!`).
- `nospin`: Atlas interrupts (`mood: 'annoyed'`); side-by-side Philippines (~20 storms/yr) vs Singapore (~1° N, ~2,400 km away) comparison showing **within 5° of Equator → Coriolis spin ≈ 0**.
- `squall`: Compass rushes in (`spin: true`, `sweat: 1`), screen shakes; warns Singapore's real extremes are **monsoons, Sumatra squalls & flash floods**.
- `wall`: Monsoon confessional holding up Arjun's wall reading (`41 °C` in direct sunlight at 2 pm!) claiming a "heatwave".
- `changi`: Maya confessional (`mood: 'happy'`); thermometer comparison card (`Sunny school wall: 41 °C ✗` vs `Official Changi shade: 32 °C ✓`).
- `lim`: Mr Lim in Room G3 (`clip: 1`); episode roadmap card (Extremes & Singapore, Tropical storms, Scale & Haiyan, Weather instruments, Synoptic charts & 3 Ps).
- `title`: Full `geoTitle` card (`Episode 8: Extreme Weather & Forecasting`) with all 5 cast members along the bottom.

---

## 1. `extremes`: Extreme weather & Singapore (`short: "Extremes & SG"`)
**Layout & Art:** Alternates `geoFieldBg` and `geoMapRoom`. Features a custom **Global Extreme Weather Map SVG** (`5–30° N/S` tropical storm bands + Equator 5° gap + numbered extreme-weather zones), a **Rising vs Sinking Air** pressure engine diagram, **Singapore's 4 Monsoon Seasons** cycle strip, **Wei Ling's July Sumatra Squall** animated gust & rainfall bar/line chart (`15 → 62 km/h`, `49 mm` total), and Singapore flash-flood drainage card.  
**Showpiece:** The custom global extreme-weather map lighting up tropical-storm bands while leaving the 5° equatorial strip clear, followed by Wei Ling's 05:30 Sumatra squall wind/rain spike animating on screen.
- `def`: Mr Lim on `geoFieldBg`; definition card + **35 °C** comparison (`Dubai: normal afternoon` vs `London: dangerous heatwave`) + **2003 European heatwave** (`>70,000` extra deaths).
- `engine`: Atlas on `geoFieldBg`; `geoCompare` showing **Rising air (Low pressure)** → cools, condenses, storms & floods vs **Sinking air (High pressure)** → warms, dries, heatwaves & droughts.
- `types`: Atlas on `geoFieldBg`; custom **World Extreme Weather Map SVG** highlights 7 types: tropical storms (`5–30° N/S`), droughts (Sahel, Horn of Africa, Australia, California), heatwaves, blizzards (N. USA, Canada, Russia), sandstorms (Sahara, Arabia, Gobi), tornadoes (USA Tornado Alley & Bangladesh), flash floods.
- `sg`: Maya on `geoFieldBg`; Singapore climate stat (`~1.3° N · >2,000 mm/yr · 2,100–2,500 mm`) + monsoon cause (land heats/cools faster than sea).
- `monsoon`: Monsoon on `geoFieldBg`; 4-season Singapore monsoon calendar (`NE Monsoon Dec–early Mar`, `Inter-monsoon late Mar–May`, `SW Monsoon Jun–Sep`, `Inter-monsoon Oct–Nov`).
- `squall`: Compass on `geoFieldBg`; **Sumatra squall** formation card (night land breezes meet over Strait of Malacca → sweeps east before dawn, gusts **40–80 km/h**, Apr–Nov).
- `weiling`: Maya on `geoFieldBg`; animated **Wei Ling's July station chart** (`04:30–07:00`) plotting gust jump `15 → 62 km/h` (`+47 km/h`), peak rain `24 mm`, and total `0+0+18+24+6+1 = 49 mm`.
- `flood`: Mr Lim in `geoMapRoom`; Singapore **flash-flood** chain (intense rain + concrete/tarmac → rapid runoff → **Orchard Road June 2010** → PUB wider drains + **Stamford Detention Tank**).

---

## 2. `storms`: How tropical storms form (`short: "Tropical storms"`)
**Layout & Art:** Uses `geoFieldBg` and confessional cams. Features an interactive-style **4 Ocean Patches** challenge panel, the **HELP** formation steps card, an animated **Heat-Engine Loop** diagram, a **Regional Names** (Hurricane / Typhoon / Cyclone) world-basin strip, and a hero **Animated Tropical Cyclone Cross-Section SVG** (warm ≥26.5 °C ocean, inflow arrows, towering cumulonimbus eyewall with rising red arrows, rain bands, clear eye with dashed sinking air, and top outflow).  
**Showpiece:** The full-colour animated **Tropical Cyclone Cross-Section SVG** illuminating the warm sea fuel, spiralling inflow, rising eyewall clouds, sinking clear eye, and top outflow.
- `patches`: Maya on `geoFieldBg`; **4 Ocean Patches** grid — Patches 1 (Equator, 29 °C), 2 (35° N, 20 °C), and 3 (15° N, 29 °C, strong high winds) cross out red; **Patch 4 (15° N, 29 °C, calm high winds)** ticks green!
- `help`: Mr Lim on `geoFieldBg`; `geoSteps` for **HELP**: **H**ot sea ≥ **26.5 °C** (~50 m deep), **E**nough spin (**5–30° N/S**, Coriolis effect), **L**ow **wind shear**, **P**lenty of moist rising air.
- `engine`: Monsoon on `geoFieldBg`; **Heat Engine** diagram: evaporation → rising moist air → condensation into **cumulonimbus** clouds releasing hidden (**latent**) heat → rises faster → intense low pressure draws in more moist air.
- `coriolis`: Compass confessional; spin-direction visual (**Northern Hemisphere: anticlockwise** · **Southern Hemisphere: clockwise** · **Equator: 0 spin**).
- `season`: Atlas on `geoFieldBg`; **80–90 storms/yr** + late summer/autumn (`N. Atlantic: 1 Jun–30 Nov`) + weakening over **land** or **cooler water** (fuel cut off).
- `names`: Atlas on `geoFieldBg`; 3-badge regional name card: **Hurricane** (Atlantic, Caribbean, NE Pacific), **Typhoon** (NW Pacific: Philippines, China, Japan), **Cyclone** (Indian Ocean & South Pacific / Australia).
- `eye`: Mr Lim on `geoFieldBg`; custom **Tropical Cyclone Cross-Section SVG** animates in — highlights **calm, clear eye** (`20–60 km`, sinking air, lowest pressure) + **top outflow**.
- `eyewall`: Maya on `geoFieldBg`; same cross-section highlights **eyewall** (towering cumulonimbus, strongest winds & heaviest rain) + **spiral rain bands** + warning that the second half of the eyewall hits from the opposite direction!

---

## 3. `haiyan`: Storm hazards & Typhoon Haiyan (`short: "Scale & Haiyan"`)
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a colour-coded **Saffir–Simpson Scale** 5-bar chart (`Cat 1` to `Cat 5`, highlighting `315 km/h` = `63 km/h` above Cat 5 threshold), **Primary Hazards vs Secondary Impacts** comparison + **Storm Surge** coastal cross-section graphic, and **Typhoon Haiyan (8 Nov 2013)** stats & response cards plus a brief **Hurricane Katrina (2005)** comparison.  
**Showpiece:** The glowing 5-tier Saffir–Simpson wind gauge rocketing past 252 km/h to Typhoon Haiyan's ~315 km/h, paired with the coastal storm-surge wave diagram.
- `scale`: Compass on `geoFieldBg`; animated **Saffir–Simpson** 5-band wind bar (`TS 63–118`, `Cat 1: 119–153`, `Cat 2: 154–177`, `Cat 3: 178–208`, `Cat 4: 209–251`, `Cat 5: ≥252 km/h`), noting Cat 1 is still dangerous!
- `surge`: Monsoon on `geoFieldBg`; custom **Storm Surge** coastal diagram (low pressure + onshore winds pushing a dome of sea water onto a shallow gentle coast at high tide — often the biggest killer!).
- `impacts`: Mr Lim on `geoFieldBg`; `geoCompare` contrasting **Primary hazards** (violent winds, storm surge, torrential rain & landslides) vs **Secondary impacts** (homelessness, disease from dirty water, power cuts, lost jobs & crops).
- `haiyan1`: Atlas on `geoFieldBg`; **Typhoon Haiyan (Yolanda), Philippines, 8 Nov 2013** — stat callout `~315 km/h → Cat 5` (`315 − 252 = 63 km/h` above threshold) + `~5 m+` storm surge hitting **Tacloban**.
- `haiyan2`: Maya on `geoFieldBg`; hedged human-impact card: **~6,300 deaths**, **>1,000 missing**, **~4 million displaced** + 3 reasons why so deadly (low-lying coasts, lightweight homes, misunderstanding "storm surge").
- `resp`: Mr Lim on `geoFieldBg`; **Responses to Haiyan**: hundreds of thousands evacuated beforehand; international aid including **Singapore** & **UK**; long-term stronger homes, **mangroves** replanted, coastal **no-build zones**.
- `katrina`: Atlas in `geoMapRoom`; **Hurricane Katrina (USA, 2005)** stat card (`~1,800 deaths`, New Orleans levees breached) showing even rich nations suffer if defences & evacuation fail.

---

## 4. `measure`: Measuring the weather (`short: "Instruments"`)
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a **Stevenson Screen** cross-section card (`white · louvred · 1.25 m above grass`), a **Custom 6-Instrument Illustrated Grid SVG** (thermometer, hygrometer, rain gauge `30 cm`, barometer `~1013 hPa`, spinning-cup anemometer `10 m`, wind vane pointing INTO the wind), a **Satellite (Himawari) + Weather Radar** SVG, and **Priya's 7-Day Rain Gauge Calculation** panel (`total 76 mm`, `mean 10.9 mm`, `range 35 mm`, `median 7 mm`).  
**Showpiece:** The custom 6-panel illustrated weather-instrument SVG with animated spinning anemometer cups, swinging barometer needle, and wind vane pointing into incoming wind arrows.
- `screen`: Maya on `geoFieldBg`; Arjun's `41 °C` vs Changi `32 °C` resolved by custom **Stevenson screen** diagram (`white` reflects sun, `louvred` slatted sides let air flow, `1.25 m` above grass).
- `temp_hum`: Mr Lim on `geoFieldBg`; custom 6-instrument grid highlights **Max–min thermometer (°C)** and **Hygrometer (%)** (wet- & dry-bulb: bigger gap = drier air).
- `rain_bar`: Mr Lim on `geoFieldBg`; 6-instrument grid highlights **Rain gauge (mm)** (open space away from trees/buildings, sunk with rim **30 cm** up) and **Barometer (hPa / mb)** (sea-level avg **~1013 hPa**, aneroid capsule; falling = rain coming).
- `wind`: Compass on `geoFieldBg`; 6-instrument grid highlights **Anemometer (km/h)** (spinning cups at **10 m**) and **Wind vane (compass points)** — **"The vane faces the wind's birthplace"** (points where wind comes FROM!).
- `vane_trap`: Compass confessional (`spin: true`); wind-vane misconception buster (`North-easterly` = blows FROM the NE, arrow points NE!).
- `remote`: Atlas on `geoFieldBg`; custom **Satellite & Radar SVG** showing Japan's geostationary **Himawari** (`~36,000 km` up, cloud photos every few minutes) + **Weather radar** (radio pulses off raindrops tracking Singapore squalls live) + balloons/buoys/ships/aircraft.
- `priya`: Maya on `geoFieldBg`; **Priya's 09:00 Rain Gauge** bar chart (`Mon 0, Tue 12, Wed 35, Thu 4, Fri 0, Sat 18, Sun 7 mm`) → Total **76 mm**, Mean = `76 ÷ 7 = 10.9 mm` (stamp: **COUNT 0 mm DAYS!**).
- `range_anom`: Mr Lim in `geoMapRoom`; Range = `35 − 0 = 35 mm`, Median = **7 mm**; explains **anomaly** (odd reading — check real squall vs leaf in gauge).

---

## 5. `forecast`: Synoptic charts, forecasts & 3 Ps (`short: "Charts & 3 Ps"`)
**Layout & Art:** Uses `geoFieldBg` and `geoMapRoom`. Features a hero **Animated Synoptic Chart SVG** (Low `L` with 6 tightly packed isobars `988–1008 hPa` vs High `H` with 4 wide isobars `1024–1012 hPa`, animated pressure-gradient wind arrows, and **Cold / Warm / Occluded Front** legend), a **4-Step Forecast Pipeline** + **Ensemble Spread / Butterfly Effect** graphic, **The 3 Ps** card, and **Bangladesh 1970 Bhola vs 2020 Amphan** dramatic comparison.  
**Showpiece:** The custom **Synoptic Chart SVG** animating closely packed isobars around `L` (`988–1008 hPa`, strong winds) against wide isobars around `H` (`1024–1012 hPa`, light winds), with blue-triangle cold fronts and red-semicircle warm fronts.
- `lh`: Mr Lim on `geoFieldBg`; `geoCompare` for **Low (L / depression)** (`rising air → cloud, rain, strong winds — Low = Lousy`) vs **High (H / anticyclone)** (`sinking air → clear, dry, light winds — High = Happy`, hot in summer, **cold & frosty in winter!**).
- `isobars`: Compass on `geoFieldBg`; custom **Synoptic Chart SVG** highlights **isobars** (every **4 hPa**): **"Close lines, crazy winds; wide lines, weak winds!"**
- `readmap`: Maya on `geoFieldBg`; same synoptic chart zooms highlights on **L** (`988 → 1008 hPa`, 20 hPa packed tight → strongest winds!), **H** (`1024 → 1012 hPa`, wide & calm), and difference `1024 − 988 = 36 hPa`.
- `fronts`: Monsoon on `geoFieldBg`; front symbols on synoptic chart light up: **Cold front** (blue triangles), **Warm front** (red semicircles), **Occluded front** (purple with both) — boundaries bringing bands of cloud and rain.
- `steps`: Mr Lim on `geoFieldBg`; `geoSteps` for **How forecasts are made**: 1. **Observe** (millions of readings), 2. **Model** (3-D supercomputer grid), 3. **Ensemble** (many varied runs), 4. **Interpret & warn**.
- `chaos`: Maya confessional; **Chaotic atmosphere & Butterfly effect** card showing ensemble tracks agreeing for days then spreading after ~1–2 weeks (improved ~1 day/decade, little detail past ~2 weeks).
- `threeps`: Mr Lim on `geoFieldBg`; **The 3 Ps** 3-column badge card: **Prediction** (tracking & warnings), **Protection** (sea walls, shelters, wider drains), **Preparation** (evacuation routes, kits, drills, phone alerts).
- `bangladesh`: Atlas in `geoMapRoom`; dramatic **Bangladesh** comparison: **Bhola Cyclone 1970** (`~300,000–500,000` deaths) vs **Cyclone Amphan 2020** (`~3 million` evacuated, `~130` deaths) via thousands of raised shelters & volunteers.

---

## 6. `recap`: Save yourself some marks (`short: "★"`)
**Layout & Art:** Opens in `geoMapRoom` for Mr Lim's banner and Maya's 4 memory hooks, then cuts rapidly through 6 confessional cams (`t1`–`t6`) with bold red-tabbed TRAP cards (`✗ wrong` → `✓ right`).
- `intro`: Mr Lim in `geoMapRoom`; gold banner `SAVE YOURSELF SOME MARKS — 4 memory hooks + 6 exam traps`.
- `hooks`: Maya in `geoMapRoom`; 4 crisp hook rows animate in (**HELP**, **Low = Lousy / High = Happy**, **Close lines crazy winds / wide lines weak winds**, **The vane faces the wind's birthplace**).
- `t1` (Atlas confessional): Trap 1 — saying "hot sea" or "Equator" instead of **≥ 26.5 °C** AND **5–30° N/S** (Coriolis = 0 at Equator).
- `t2` (Monsoon confessional): Trap 2 — calling the **eye** deadliest or blaming only wind — eye is calm; **eyewall** & **storm surge** do the worst harm!
- `t3` (Mr Lim confessional): Trap 3 — mixing **primary** vs **secondary** impacts or fake-exact numbers — use hedged figures (**~6,300 deaths** for Haiyan; Cat 5 **≥ 252 km/h**).
- `t4` (Compass confessional): Trap 4 — thermometer in direct sun or wind vane backwards — **Stevenson screen 1.25 m above grass**; vane points where wind comes **FROM**!
- `t5` (Maya confessional): Trap 5 — skipping **0 mm** days in a mean, or forgetting **units** (`mm`, `hPa`, `km/h`, `°C`, `%`).
- `t6` (Mr Lim confessional): Trap 6 — claiming **high pressure** is always hot or **wide isobars** mean strong wind — highs bring **cold, frosty** winter nights, and **close isobars** = strong winds!

---

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
**Layout & Art:** Built with `geoQuizScene(S, { accent: GEO.sky, extra })` — starburst backdrop, podium cast switcher, 5 question cards with 4.0 s countdown ring, green-tick answer cards, `outro` Practise card (hidden before `sting1`), and custom callback stinger panel for `sting1`–`sting2`.
- `intro` (Maya): Quiz title + instructions.
- `q1` / `a1` (Atlas / Maya): Why Singapore (~1.3° N) almost never gets typhoons despite warm seas → within **5° of Equator**, **Coriolis effect** too weak to spin (needs **5–30°** and ≥ **26.5 °C**).
- `q2` / `a2` (Monsoon / Mr Lim): Typhoon Haiyan (~315 km/h) category + margin above Cat 5 threshold → **Category 5** (≥ 252 km/h), **63 km/h** above (`315 − 252`).
- `q3` / `a3` (Compass / Maya): Instrument + unit for air pressure, and direction a wind vane points → **Barometer** in **hPa (mb)**; vane points **INTO** the wind (where it comes **FROM**).
- `q4` / `a4` (Mr Lim / Compass): Synoptic chart L (`988–1008 hPa` packed) vs H (`1024–1012 hPa` wide) — where strongest wind, plus pressure difference `1024 − 988` → around **L** (close isobars), **36 hPa**!
- `q5` / `a5` (Maya / Mr Lim): Name the **3 Ps** + why Bangladesh cut deaths from 1970 Bhola to 2020 Amphan → **Prediction, Protection, Preparation** (forecasts, raised shelters, volunteer evacuations → ~300k–500k down to ~130).
- `outro` (Mr Lim): Sends viewer to **Practise** for Quick check & skill drills.
- `sting1` / `sting2` (Maya / Monsoon): Callback stinger — Maya gifts Monsoon a **mini white louvred Stevenson screen** so he stops taping thermometers to sunny walls; Monsoon promises to stick strictly to pre-dawn **Sumatra squalls**!
