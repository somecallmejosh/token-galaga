# Realm of Rudiment

A small fantasy kingdom whose components are broken — and you're the wandering Component Smith. An interactive game that teaches UI development through quests, not quizzes.

Companion to [Rudiment: A Field Guide to Building Component Libraries](https://rudiment-guide.netlify.app/).

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:4321>.

## What's here (MVP)

The **beginner arc** — five quests:

1. **The Mute Button** — semantic HTML & visible focus rings
2. **The Faded Sign** — color contrast & design tokens
3. **The Crooked Card** — box model & a spacing scale
4. **The Tangled Stack** — layout primitives
5. **The Silent Form** *(boss)* — accessible forms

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
│   ├── 01-mute-button.ts ... 05-silent-form.ts
│   └── index.ts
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

The `Assertion` union in `src/levels/types.ts` is the DSL: `selectorExists`, `tagName`, `notTagName`, `computedStyle`, `contrast`, `hasAttribute`, `axe`, `keyboardReachable`, `textMatches`. All are serializable so they can cross the iframe `postMessage` boundary.

## Future arcs (not yet built)

**Intermediate** — React state, hooks, controlled vs. uncontrolled, composition, prop drilling vs. context, Suspense, error boundaries, custom hooks.

**Expert** — design-system at scale (Style Dictionary, multi-brand tokens), automated a11y testing (axe + jest-axe + Playwright), perf (CLS, LCP, INP budgets), Storybook stories as docs, npm publishing.

The MVP exists to validate the core gameplay loop. Once it feels good, those arcs can be authored by writing more level files — no engine changes required.

## License

TBD.
