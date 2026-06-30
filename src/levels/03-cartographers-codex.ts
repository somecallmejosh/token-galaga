import type { Level } from './types';

export const cartographersCodex: Level = {
  id: 'cartographers-codex',
  number: 3,
  tier: 'beginner',
  title: "The Cartographer's Codex",
  concept: 'Naming & path conventions',
  npc: {
    name: 'Mira the Cartographer',
    portraitIcon: 'map',
    dialogue: [
      "A token's path is its address. Bad addresses get lost - and the spec has two hard rules about them.",
      "First: a name MUST NOT begin with `$`. Those are reserved for spec keywords like $value and $type.",
      "Second: a name MUST NOT contain a dot, `{`, or `}`. The dot is the path separator - `color.brand.primary` is three nested names, never one key called \"brand.primary\".",
      "This map is mislabelled. Restructure `brand.primary` into a proper nesting, and rename the reserved `$accent`. Make the real paths resolvable.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "$type": "color",
    "brand.primary": { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } },
    "$accent":       { "$value": { "colorSpace": "srgb", "components": [1, 0.890, 0.353], "hex": "#ffe35a" } }
  }
}
`,
    html: `<p>Two names break the rules. Make <code>color.brand.primary</code> and <code>color.accent</code> resolvable.</p>`,
  },
  hint: 'A dot in a key is illegal - nest instead: `"brand": { "primary": { ... } }` so the path `color.brand.primary` resolves. And `$accent` starts with a reserved `$`; rename the key to `accent`.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenHasPath',
      id: 'brand-nested',
      description: 'A token resolves at color.brand.primary (no illegal dot in a key).',
      path: 'color.brand.primary',
    },
    {
      kind: 'tokenHasPath',
      id: 'accent-renamed',
      description: 'A token resolves at color.accent (the reserved $ prefix is gone).',
      path: 'color.accent',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'brand-still-color',
      description: 'color.brand.primary still inherits $type "color".',
      path: 'color.brand.primary',
      expected: 'color',
    },
  ],
  rewards: {
    xp: 110,
    badge: 'Codex-Keeper',
    spellbookEntry: {
      title: 'Names are addresses - keep them legal',
      summary:
        'The spec forbids token and group names from starting with `$` (reserved for keywords) and from containing `.`, `{`, or `}` (reserved for path syntax and alias references). A key like "brand.primary" is a single, unaddressable name - the dotted path color.brand.primary requires real nesting. Choose hierarchical names that read like a sentence: category → concept → variant.',
      snippet: `// BAD                         // GOOD
"brand.primary": { ... }   →   "brand": { "primary": { ... } }
"$accent":       { ... }   →   "accent": { ... }
// path color.brand.primary now resolves; "accent" is no longer reserved`,
    },
  },
};
