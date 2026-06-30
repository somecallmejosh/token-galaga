# Token Adventure — Curriculum Rebuild (W3C DTCG 2025.10 stable)

## Decisions (locked)
- **Spec target:** Full stable **Design Tokens Format Module 2025.10** (object form everywhere).
  - `dimension` → `{ "value": N, "unit": "px"|"rem" }`
  - `duration` → `{ "value": N, "unit": "ms"|"s" }`
  - `color` → `{ "colorSpace": "srgb", "components": [0..1, 0..1, 0..1], "alpha"?: 0..1, "hex"?: "#rrggbb" }`
  - `shadow` → object `{ color, offsetX, offsetY, blur, spread }` (or array for stacked)
  - `border` → `{ color, width(dimension), style(strokeStyle) }`
  - `transition` → `{ duration, delay, timingFunction(cubicBezier[4]) }`
  - `gradient` → `[ { color, position 0..1 }, ... ]`
  - `strokeStyle` → keyword string OR `{ dashArray: dimension[], lineCap }`
  - `typography` → `{ fontFamily, fontSize(dimension), fontWeight, letterSpacing(dimension), lineHeight(number) }`
  - `fontWeight` → number 1–1000 or keyword string; `fontFamily` → string or string[]; `cubicBezier` → number[4]; `number` → bare number.
- **Engine:** No changes needed — runtime JSON-stringifies object `$value`s; tests use regex/sub-field checks (level 6 already does this).
- **20-level curriculum**, renumbered (see table in commit message / README).

## Accuracy fixes folded into rewrites
- [ ] L5/L20: `dimension` string `"8px"` → object form.
- [ ] L5/L20: `duration` string `"150ms"`/`"150"` → object form.
- [ ] L5 spellbook: fontWeight "100–900" → **1–1000**; clarify `strokeStyle` dual-form.
- [ ] L20 (audit): `shadow.card` string value → proper **shadow object** (real bug, contradicts its own lesson).
- [ ] L1–L4: color hex strings → color **object** form.

## Build order
### Existing-level reframes (validate object-form + test pattern first)
- [ ] 01 Hardcoded Hellscape (CSS vars; light color-object mention)
- [ ] 02 Registry Awakens (first token = simple fontWeight)
- [ ] 05 Forge a Group (color objects, inheritance, $description)
- [ ] 08 Echoes & Aliases (aliases; reframe color)
- [ ] 10 Types of the Realm (object dimension/duration, fontWeight, fontFamily)
- [ ] 11 Composite Constructs (typography w/ object sub-fields)
- [ ] 15 Translation Pipeline (walk + flatten object values to CSS)
- [ ] 20 Audit the Library (boss; all stable-form, fix shadow)

### New levels
- [ ] 03 The Cartographer's Codex — naming & path conventions (reserved $, `.`, `{}` )
- [ ] 04 Color, the 2025 Way — color object (colorSpace/components 0-1/alpha/hex)
- [ ] 06 Self-Documenting Tokens — $description discipline
- [ ] 07 Reading the Registry — consumer view, pick right token
- [ ] 09 Three-Tier Semantic Architecture — global→semantic→component
- [ ] 12 Border Composite
- [ ] 13 Shadow Composite (+ multi-shadow array)
- [ ] 14 Gradient & Transition Composites
- [ ] 16 Alias Integrity Validator — circular + dangling detection
- [ ] 17 Color Spaces & Wide Gamut — oklch/display-p3/rec2020 + hex fallback
- [ ] 18 Theming & Modes — tooling convention (NOT spec); accurate framing
- [ ] 19 The Great Reformation — legacy string → stable object migration

### Wiring & verification
- [ ] Rename existing files to new numbers (git mv), create 12 new files.
- [ ] Rebuild src/levels/index.ts import order.
- [ ] Update README level list & "Adding a level" section.
- [ ] Run `npm run build` (astro check) — types compile, no broken imports.
- [ ] Spot-check a few levels' tests resolve against the runtime assertion kinds.

## Conventions to keep consistent
- NPC roster: Ash (signpost), Eddric (log), Mira (map), Lyra (key), Bramble (bell) + may add 1–2.
- XP curve rises with tier (beginner 100–160, intermediate 150–210, expert 200–280).
- Token color palette: brand #2dd4ff, secondary #ff5fbf, accent #ffe35a (as sRGB components).
- Every level: NPC dialogue (3–4 lines), starter, hint, tests, rewards{xp,badge,spellbookEntry}.

## Review (done)
- **Accuracy audit complete.** Headline: game targeted the pre-stable draft; DTCG went stable 2025.10 (28 Oct 2025). Verified against the live spec via WebFetch.
- **Real bugs fixed:** L20 shadow had a CSS-string value (always invalid for a composite) — now a proper shadow object; fontWeight note corrected to 1–1000; strokeStyle clarified as dual-form.
- **All 8 existing levels reframed** to object-form dimension/duration/color. **12 new levels authored** (4 per tier), renumbered into a 20-level curriculum.
- **Verification:**
  - `npx astro check` → 0 errors / 0 warnings (42 files).
  - `npm run build` → 22 pages built, all 20 quests generated, no stale refs.
  - **Assertion harness** (replicates sandbox-runtime helpers exactly) ran every token-based level's tests against its intended solution → ALL PASS. L16 alias-validator algorithm verified (dangling=1, circular=2).
- **Engine untouched** — no changes needed; runtime already JSON-stringifies object `$value`s.
- README updated (curriculum, spec note, assertion DSL incl. token kinds).
- CSS/computed-style levels (01, 07, 15) validated by inspection (hex→rgb + contrast math checked); they exercise the browser sandbox, not the token assertions.
