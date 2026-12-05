# FIELD TRIP PANIC — Sitcom Bible (Year 8 Geography)

## Show Concept
**Title:** *Field Trip Panic* (Claude-inspired Sitcom · Year 8 Geography)
**Setting:** Room G3 (the Geography Map Room & Weather Station) at East Coast International School, Singapore — plus instant cutaway backdrops to coasts, deserts, coral reefs, and megacities.
**Tone:** Warm, brisk, age-appropriate Year 8 mockumentary (ages 12–13). Lighter jargon: explain every geographical term clearly the first time it is used! Grounded strictly in each topic's `lib/topics/<topic>/guide.ts`.

## Recurring Cast & Kokoro Voices
```python
CAST = {
    "maya":    {"voice": "bf_alice",    "speed": 0.96},  # Maya Tan, 12 — sharp Year 8 geographer who checks the key and asks "why?"
    "mr_lim":  {"voice": "bm_george",   "speed": 0.95},  # Mr Lim — warm, dry-humoured Geography teacher with clipboard & laser pointer
    "compass": {"voice": "am_michael",  "speed": 0.98},  # Compass — animated brass compass rose; fanatical about North arrows, bearings & scale
    "atlas":   {"voice": "bf_emma",     "speed": 0.94},  # Atlas — vintage living globe who remembers every country, coast & megacity
    "monsoon": {"voice": "bm_lewis",    "speed": 0.97},  # Monsoon — excitable cloud mascot who dramatises rainfall, waves & weather extremes
    "narr":    {"voice": "bm_fable",    "speed": 0.94},  # Dry documentary narrator
}
```

## Comedy Rules
- Kind, playful classroom humour (never mean).
- **Compass** panics whenever someone forgets a map key, North arrow, or unit (e.g. mixing up 4-figure and 6-figure grid references, or eastings before northings — "along the corridor, up the stairs!").
- **Atlas** gets mildly dizzy whenever someone confuses latitude and longitude or swaps physical vs human factors.
- **Monsoon** gets carried away demonstrating erosion or extreme weather until **Mr Lim** calmly brings the real case-study data back onto the screen.
- **Maya** spots the exam trap before the viewer falls into it.

## Kit (`lessons/engine/geo.js`, prefix `geo` / `GEO`)
- `geoDirector(S)` — shots, confessional cams, lower-thirds, pop-in props, screen shake
- Sets: `geoMapRoom(d.bg)` (Singapore school geography map room with wall map, window, whiteboard), `geoFieldBg(d.bg)` (dark slate data/diagram backdrop)
- Cast: `geoCast(parent, kind)` for `'maya'`, `'mr_lim'`, `'compass'`, `'atlas'`, `'monsoon'`
- Title card: `geoTitle(parent, 'Episode N · ...')`
- Props: `geoCard`, `geoStat` (big figure/case-study callout), `geoCompare` (2-column comparison box), `geoSteps` (3–4 stage process chain), `geoStamp`, `geoQuizScene`

## Quality Rules
- Strictly sourced from `lib/topics/<topic>/guide.ts` — zero invented case-study statistics, dates, or quotes.
- Explain every technical term (e.g. *longshore drift*, *birth rate*, *demography*, *adaptation*) in plain Year 8 English the first time it appears.
- Every number said aloud must match the data on screen.
- Target 1,650–2,000 words (~10.0–13.0 min), 7–8 chapters including cold open, `recap` ("Save yourself some marks"), and `quiz` (5 rapid questions + Practise outro + 2-line sitcom callback stinger).
- Never use single `*` or backticks in `cap` or SVG text (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
