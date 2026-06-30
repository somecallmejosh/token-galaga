import type { Level } from './types';

export const selfDocumentingTokens: Level = {
  id: 'self-documenting-tokens',
  number: 6,
  tier: 'beginner',
  title: 'Self-Documenting Tokens',
  concept: '$description - recording intent, not value',
  npc: {
    name: 'Eddric the Archivist',
    portraitIcon: 'log',
    dialogue: [
      "A value tells you WHAT. A $description tells the next pilot WHY - and why saves hours.",
      "The golden rule: never restate the value. \"$description\": \"Blue\" on a blue token is noise. Record intent, constraints, where it belongs.",
      "Two tokens here are silent. `color.danger` and `space.touch-target` each need a $description that explains its purpose or rule.",
      "Write at least a dozen characters of real meaning on each. Documentation is a gift to your future self.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "danger": {
      "$type": "color",
      "$value": { "colorSpace": "srgb", "components": [0.788, 0.165, 0.165], "hex": "#c92a2a" }
    }
  },
  "space": {
    "touch-target": {
      "$type": "dimension",
      "$value": { "value": 44, "unit": "px" }
    }
  }
}
`,
    html: `<p>Add a meaningful <code>$description</code> to <code>color.danger</code> and <code>space.touch-target</code> - explain WHY, don't restate the value.</p>`,
  },
  hint: 'Add a `"$description"` field to each token. For color.danger, something like "Destructive actions only - never for decoration." For space.touch-target, "Minimum interactive hit area (WCAG 2.5.5)." At least 12 characters of real intent.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'danger-described',
      description: 'color.danger has a meaningful $description (12+ chars).',
      path: 'color.danger',
      field: '$description',
      expected: { regex: '.{12,}' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'touch-described',
      description: 'space.touch-target has a meaningful $description (12+ chars).',
      path: 'space.touch-target',
      field: '$description',
      expected: { regex: '.{12,}' },
    },
  ],
  rewards: {
    xp: 120,
    badge: 'Scribe',
    spellbookEntry: {
      title: '$description records intent',
      summary:
        '$description is an optional but strongly recommended string on any token or group. Use it for the things a value cannot express: when to reach for the token, what NOT to use it for, the accessibility rule it encodes, or a deprecation note. Avoid restating the value ("a blue color") - that drifts and adds nothing. Good descriptions survive refactors and onboard the next maintainer for free.',
      snippet: `"danger": {
  "$type": "color",
  "$value": { "colorSpace": "srgb", "components": [0.788, 0.165, 0.165], "hex": "#c92a2a" },
  "$description": "Destructive actions only - never decorative. Pair with white text for AA."
}`,
    },
  },
};
