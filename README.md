# Realm of Rudiment

A small fantasy kingdom whose components are broken — and you're the wandering Component Smith. An interactive game that teaches UI development through quests, not quizzes.

Companion to [Rudiment: A Field Guide to Building Component Libraries](https://rudiment-guide.netlify.app/).

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:4321>.

## What's here

A **20-quest curriculum** on the W3C Design Tokens Format, targeting the **stable 2025.10 spec** (object-form `dimension`/`duration`/`color`).

**Beginner** (1–7): why tokens exist · `$value`/`$type` · naming & path rules · the color object · groups & `$type` inheritance · `$description` · consuming semantic tokens.

**Intermediate** (8–14): aliases · three-tier (global → semantic → component) architecture · token types & canonical value shapes · composites — typography, border, shadow (+ multi-shadow), gradient & transition.

**Expert** (15–20): the translation pipeline (tokens.json → CSS) · alias integrity (dangling & circular detection) · color spaces & wide gamut · theming/modes (a tooling convention, *not* spec) · legacy → 2025.10 migration · the audit boss.

> Spec note: as of 2025.10, `dimension` and `duration` values are objects (`{ value, unit }`) and `color` is an object (`{ colorSpace, components, alpha?, hex? }`). Component channels are 0–1, not 0–255.

Each quest:

- Opens with NPC dialogue framing the problem.
- Drops the player into a CodeMirror editor + sandboxed iframe preview.
- Runs assertions against the player's code (semantic checks, computed styles, WCAG contrast math, axe-core a11y rules, keyboard reachability).
- Awards XP, a badge, and a Spellbook entry on completion.

Progress lives in `localStorage` — no backend.

## Architecture

- **Astro 5** for static pages (world map, story panels, spellbook).
- **React island** for the `LevelRunner` (editor + sandbox + tests). Loaded only on quest pages.
- **Sandboxed `<iframe srcdoc>`** runs player code with `sandbox="allow-scripts"` (no same-origin).
- **Test runtime** is injected into the iframe; communicates via `postMessage`.
- **axe-core** is loaded into the sandbox from the jsDelivr CDN.

```
src/
├── pages/                    # Astro routes
│   ├── index.astro           # World map
│   ├── spellbook.astro
│   └── quest/[id].astro      # One page per level
├── components/
│   ├── LevelRunner.tsx       # React island: editor + sandbox + tests
│   ├── CodeEditor.tsx
│   ├── Sandbox.tsx
│   ├── TestList.tsx
│   ├── XPBar.tsx
│   ├── StoryPanel.astro
│   ├── ThemeSwitch.astro
│   └── WorldMap.astro
├── levels/
│   ├── types.ts              # Level + Assertion schema
│   ├── 01-hardcoded-hellscape.ts ... 20-audit-the-library.ts
│   └── index.ts              # ordered level registry
├── lib/
│   ├── sandbox-runtime.ts    # Built srcdoc + in-iframe assertion runner
│   ├── test-runner.ts        # Host-side postMessage bridge
│   └── progress.ts           # localStorage helpers
└── styles/
    ├── tokens.css            # Three-tier design tokens (light/dark/HC)
    ├── global.css
    └── runner.css
```

## Adding a level

1. Create `src/levels/NN-slug.ts` exporting a `Level`.
2. Add it to `src/levels/index.ts`.
3. That's it — the world map and quest router pick it up automatically.

The `Assertion` union in `src/levels/types.ts` is the DSL. DOM/a11y checks: `selectorExists`, `tagName`, `notTagName`, `computedStyle`, `contrast`, `hasAttribute`, `axe`, `keyboardReachable`, `textMatches`. Design-token checks (run against the parsed `window.__tokens`): `tokenJsonValid`, `tokenHasPath`, `tokenFieldEquals`, `tokenTypeMatches` (honours group `$type` inheritance), `tokenAliasResolves` (follows `{alias}` chains), and `cssVarFromToken`. All are serializable so they can cross the iframe `postMessage` boundary.

A level's `starter` may include a `tokens` field (W3C Design Tokens JSON); the sandbox parses it onto `window.__tokens` before tests run. Note `tokenFieldEquals` compares object `$value`s by their compact `JSON.stringify` form, so regex assertions on object values must tolerate no whitespace (use `\s*`).

## Future arcs (not yet built)

Candidate additions, authorable as pure level files (no engine changes): `$extensions` vendor namespacing & deprecation, `strokeStyle` dual-form, multi-brand token sets, Style Dictionary platform transforms, and a token-diff/visual-regression quest.

## License

TBD.
