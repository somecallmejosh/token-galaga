import type { Level } from './types';

export const hardcodedHellscape: Level = {
  id: 'hardcoded-hellscape',
  number: 1,
  tier: 'beginner',
  title: 'The Hardcoded Hellscape',
  concept: 'Why design tokens exist',
  npc: {
    name: 'Ash the Tavern Keeper',
    portraitIcon: 'signpost',
    dialogue: [
      "Pilot, before you can wield design tokens, you must feel the pain they end.",
      "This stylesheet hardcodes the same color in five places. When marketing changes brand, every line must be hunted down.",
      "Lift those values into named CSS custom properties on :root. Once a decision has a name, it has a single home.",
      "That, in spirit, is what a design token is: a named design decision.",
    ],
  },
  starter: {
    html: `<header class="banner">
  <h1>Console Cantina</h1>
  <p>Open mic · open bar · open source.</p>
  <button class="btn">Order a round</button>
</header>`,
    css: `/* Define your tokens on :root, then USE them via var(--name).
   The brand color should be #2dd4ff, accent #ffe35a. */
:root {
  /* TODO: declare --color-brand and --color-accent here */
}

.banner {
  padding: 24px;
  border: 2px solid #2dd4ff;        /* TODO: use your brand token */
  border-radius: 8px;
  background: rgba(45, 212, 255, 0.08);
}

.banner h1 {
  color: #2dd4ff;                   /* TODO: use your brand token */
  margin: 0 0 8px;
}

.btn {
  background: #ffe35a;              /* TODO: use your accent token */
  color: #050516;
  border: none;
  padding: 10px 16px;
  border-radius: 4px;
  cursor: pointer;
}`,
  },
  hint: "On :root, declare `--color-brand: #2dd4ff;` and `--color-accent: #ffe35a;`. Then replace every hardcoded hex with `var(--color-brand)` or `var(--color-accent)`.",
  tests: [
    {
      kind: 'cssVarFromToken',
      id: 'brand-defined',
      description: '--color-brand is declared on :root.',
      selector: ':root',
      cssVar: '--color-brand',
      expected: { regex: '^#2dd4ff$|^rgb\\(\\s*45\\s*,\\s*212\\s*,\\s*255\\s*\\)$' },
    },
    {
      kind: 'cssVarFromToken',
      id: 'accent-defined',
      description: '--color-accent is declared on :root.',
      selector: ':root',
      cssVar: '--color-accent',
      expected: { regex: '^#ffe35a$|^rgb\\(\\s*255\\s*,\\s*227\\s*,\\s*90\\s*\\)$' },
    },
    {
      kind: 'computedStyle',
      id: 'heading-uses-brand',
      description: 'The heading color resolves to the brand token.',
      selector: '.banner h1',
      property: 'color',
      expected: 'rgb(45, 212, 255)',
    },
    {
      kind: 'computedStyle',
      id: 'button-uses-accent',
      description: 'The button background resolves to the accent token.',
      selector: '.btn',
      property: 'background-color',
      expected: 'rgb(255, 227, 90)',
    },
  ],
  rewards: {
    xp: 100,
    badge: 'Decision-Namer',
    spellbookEntry: {
      title: 'A token is a named decision',
      summary:
        'Hardcoded values scatter design intent across a codebase. Tokens centralize each decision behind a name. Change the name once, and every reference updates. CSS custom properties are a runtime-native form of token; the W3C Design Tokens Format is the portable, tool-friendly form.',
      snippet: `:root {
  --color-brand:  #2dd4ff;
  --color-accent: #ffe35a;
}

.banner h1 { color: var(--color-brand); }
.btn       { background: var(--color-accent); }`,
    },
  },
};
