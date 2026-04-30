import type { Level } from './types';

export const compositeConstructs: Level = {
  id: 'composite-constructs',
  number: 6,
  tier: 'intermediate',
  title: 'Composite Constructs',
  concept: 'Composite tokens — typography',
  npc: {
    name: 'Eddric the Archivist',
    portraitIcon: 'log',
    dialogue: [
      "A type ramp is more than one number — font family, size, weight, line height all travel together.",
      "Composite tokens bundle them. Their $value is an object whose sub-fields are themselves token values, possibly aliases.",
      "Build `text.heading` with $type `typography`. Its $value must include `fontFamily`, `fontSize`, `fontWeight`, and `lineHeight`.",
      "Reuse what already exists: alias `font.display` for `fontFamily`, and `weight.bold` for `fontWeight`.",
    ],
  },
  starter: {
    tokens: `{
  "font": {
    "$type": "fontFamily",
    "display": { "$value": ["Press Start 2P", "monospace"] }
  },
  "weight": {
    "$type": "fontWeight",
    "bold": { "$value": 700 }
  },
  "text": {
    "heading": {
      "$value": {
      },
      "$type": "typography"
    }
  }
}
`,
    html: `<p>Fill out the composite <code>typography</code> $value for <code>text.heading</code>.</p>`,
  },
  hint: 'A typography composite $value looks like `{ "fontFamily": "{font.display}", "fontSize": "32px", "fontWeight": "{weight.bold}", "lineHeight": 1.15 }`. Sub-fields can be aliases or concrete values.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'is-typography',
      description: 'text.heading.$type is "typography".',
      path: 'text.heading',
      expected: 'typography',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'has-font-family-alias',
      description: 'text.heading $value.fontFamily aliases font.display.',
      path: 'text.heading',
      field: '$value',
      expected: { regex: '"fontFamily"\\s*:\\s*"\\{font\\.display\\}"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'has-font-weight-alias',
      description: 'text.heading $value.fontWeight aliases weight.bold.',
      path: 'text.heading',
      field: '$value',
      expected: { regex: '"fontWeight"\\s*:\\s*"\\{weight\\.bold\\}"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'has-font-size',
      description: 'text.heading $value.fontSize is a dimension string (e.g. "32px").',
      path: 'text.heading',
      field: '$value',
      expected: { regex: '"fontSize"\\s*:\\s*"\\d+(\\.\\d+)?(px|rem|em)"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'has-line-height',
      description: 'text.heading $value.lineHeight is a number.',
      path: 'text.heading',
      field: '$value',
      expected: { regex: '"lineHeight"\\s*:\\s*\\d+(\\.\\d+)?' },
    },
  ],
  rewards: {
    xp: 180,
    badge: 'Composer',
    spellbookEntry: {
      title: 'Composite tokens travel in packs',
      summary:
        'Composite types — typography, border, shadow, transition, gradient, strokeStyle — let one token name capture a related set of values. Sub-fields can be aliases to leaf tokens, so a type ramp can compose a fontFamily alias, a fontSize, and a fontWeight alias into one referenceable thing.',
      snippet: `"text": {
  "heading": {
    "$type": "typography",
    "$value": {
      "fontFamily": "{font.display}",
      "fontSize":   "32px",
      "fontWeight": "{weight.bold}",
      "lineHeight": 1.15
    }
  }
}`,
    },
  },
};
