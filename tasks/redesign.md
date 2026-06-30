# Token Adventure — Bold Visual Refresh

**Direction (confirmed):** Keep the arcade game concept; sharpen the visual execution
(type scale, color, layout), fix bugs, and make it genuinely *move*. Level/challenge
**content stays untouched** — only styles, layout, motion, and decorative chrome change.

**Stack decision:** Keep Astro + vanilla CSS + design tokens. No framework swap (a working
site; Tailwind/React-everywhere would be over-engineering and risk). Precision tooling =
a headless-Chrome screenshot harness for before/after diffing + CSS/WAAPI-driven motion
(no new runtime dependency, keeps LCP/bundle clean).

---

## Phase 0 — Tooling (precision feedback loop)
- [ ] Formalize screenshot harness: all key screens at desktop + mobile.
- [ ] Motion approach: CSS scroll-driven anim + Web Animations API + IntersectionObserver,
      all gated behind `prefers-reduced-motion`.

## Phase 1 — Foundation (tokens / type / color)
- [ ] Refine type scale + tracking; sharpen hierarchy; kill awkward wraps.
- [ ] Recalibrate palette + glows (KEEP tier color-coding: cyan=beginner, yellow=intermediate,
      magenta=expert — it encodes difficulty, it's meaningful).
- [ ] Tighten radius/shadow consistency.

## Phase 2 — P0 BUG: quest header overlap
- [ ] `.brief__body` 2-col grid collides verse (left) with 20-item sector ladder (right).
      Rebuild: title + verse stacked; sector tracker = full-width "wave progress rail" below.
- [ ] Verify fix at 1440 + 414 (mobile).

## Phase 3 — Quest page bold refresh (biggest win)
- [ ] Cinematic mission-briefing header + wave-progress rail.
- [ ] Elevate StoryPanel transmissions (portrait framing, terminal feel, transmission-in motion).
- [ ] Make story-only levels (sector 01) feel intentional/full — no dead void.
- [ ] Code-challenge game-feel: CODE CONSOLE + VIEWPORT as live arcade screens,
      ENGAGE button juice, satisfying pass/fail DIAGNOSTICS feedback, XP-gain animation.

## Phase 4 — Home + World map polish
- [ ] Arcade boot/entry sequence (title flicker-in, HUD/score count-up, scanline sweep).
- [ ] World map: pointer-parallax starfield, beacon polish, route ship. Keep as signature.

## Phase 5 — Spellbook + global game-feel
- [ ] Pilot Log polish.
- [ ] Global motion layer: section reveals, button juice, sector transitions. Reduced-motion safe.

## Phase 6 — QA / Pre-Flight
- [ ] Re-screenshot all screens desktop + mobile; before/after compare.
- [ ] Pre-Flight: contrast (WCAG AA), hero fits viewport, motion-shown, reduced-motion fallback,
      mobile collapse, one theme lock.
- [ ] Decorative em-dash chrome ("— LABEL —") restyled to brackets/hyphen per skill ban;
      level/story prose left as-is (content frozen).

---

## Review — Phase 1 shipped (verified)

**Tooling**
- Headless-Chrome screenshot harness (`scratchpad/shoot.sh`), all screens desktop + mobile.
- `?nomotion` query escape hatch added to the reveal script so static full-page captures
  show final layout (real users unaffected).

**Fixed**
- P0: quest `.brief__body` 2-col collision (verse over the 20-sector ladder). Rebuilt as a
  stacked header + full-width **wave-progress rail** (done/active/pending states). Every
  quest page. Verified 1440 + 414.
- Mobile bug: `.brief__title` overflowing the viewport — now fills column + wraps < 560px.

**Added (game-feel, all `prefers-reduced-motion` safe, no new deps)**
- Global entrance-reveal layer (IntersectionObserver) on major sections. Render-blocking
  `.js` flag prevents FOUC; re-scan handles late-hydrating React islands; `.starchart-section`
  excluded to preserve the world-map's own warp-in choreography.
- Arcade score count-up on the home HUD (HIGH SCORE) + meta readouts.

**Verified**
- `npm run build` clean (22 pages). No console-visible "void" — earlier empty space was a
  headless hydration-timing artifact (`client:only` React); level 1 renders the full
  console + live viewport + diagnostics.

## Review — Phase 2 shipped (the four bold moves, verified)

1. **Color recalibration (keep-and-deepen)** — neon glow tokens rebuilt as dual-layer
   (tight tube core + soft bloom) so lit elements read like real neon; added a corner
   vignette to the global field for depth. Hues unchanged (tiers stay meaningful).
2. **Home boot sequence** — one-shot CRT scanline sweep across the cabinet on load +
   marquee-title power-on flicker. Both `@media (prefers-reduced-motion: no-preference)`
   only; verified the title settles bright and reduced-motion shows it static.
3. **World-map ship + parallax** — a scout flies the exact route via CSS `offset-path`
   (confirmed riding the path); nebula (depth 26) + planets (depth 13) drift opposite the
   cursor via an rAF-throttled, transform-only pointer handler. Disabled for reduced-motion
   and coarse/touch pointers.
4. **Type** — marquee title scaled up (clamp max 3 -> 3.35rem) with the richer dual-layer
   neon shadow for more presence.

**Verified:** `npm run build` clean (22 pages); settled + reduced-motion captures confirm
no hidden content and no quest-page regression from the glow changes.

## Review — Phase 3: em-dashes removed (per follow-up request)

Zero em-dashes (U+2014) or en-dashes (U+2013) remain anywhere in `src` (verified by grep).
- **Chrome/visible text:** decorative "- LABEL -" framing converted to the existing `//`
  code-comment motif (e.g. `// PILOT DOSSIER`, `// WORLD 1 · MISSION SELECT`); prose
  connectors converted to colons/commas; the scale-bar range uses a hyphen.
- **Level prose** (dialogue, concept, hints, instructional copy): em-dashes normalized to
  hyphens. Punctuation only — no words, lessons, or challenge logic changed. Confirmed first
  that no dash sat inside a token JSON value or test assertion, so all challenges still pass.
- **CSS/JS comments:** normalized to hyphens for consistency.
- `npm run build` clean (22 pages); home + quest spot-checks render correctly.

## Review — Phase 4: arc-clear interstitials

Full-screen celebration overlay that fires when a player clears an entire difficulty arc.
- **`TierComplete.tsx`** (new): config-driven per tier with escalating spectacle.
  - Beginner -> cyan "ARC I CLEARED / BEGINNER ARC", starburst rays + particle burst.
  - Intermediate -> yellow "ARC II CLEARED", more particles + flash.
  - Expert -> magenta **"GAME CLEAR / ACE PILOT"** finale: dual-colour rays, big burst,
    a scout-ship flyby, bigger title. Dual CTAs (star chart + pilot log).
  - All show a rank seal, flavor line, and arc stats (sectors, XP, arc N/III).
- **Trigger** (`LevelRunner.tsx`): on a passing run that newly completes a level, checks
  whether every level of that level's tier is now complete; if so, fires the overlay.
- **Once per tier**: `celebrateTierOnce(tier)` in `progress.ts` guards via a `celebrated`
  map in localStorage, so it never replays on revisits/re-runs.
- **A11y/UX**: role="dialog" + aria-modal, Esc + backdrop close, focuses the primary CTA,
  locks background scroll. Reduced-motion keeps the panel + info, drops rays/particles/ship.
- **Verified**: previewed all three tiers via a temporary `?celebrate=` hook (since removed);
  `npm run build` + `astro check` clean (0 errors).
