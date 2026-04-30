import type { Level } from './types';

export const registryAwakens: Level = {
  id: 'registry-awakens',
  number: 2,
  tier: 'beginner',
  title: 'The Registry Awakens',
  concept: 'tokens.json — $value and $type',
  npc: {
    name: 'Eddric the Archivist',
    portraitIcon: 'log',
    dialogue: [
      "Welcome to the Registry, Pilot. Here we carve design decisions into JSON, where any tool can read them.",
      "The W3C says a token is an object with a `$value`. Add a `$type` so machines know what kind of thing it is.",
      "Forge me one token at the path `color.brand.primary`. Its $value is `#2dd4ff`. Its $type is `color`.",
      "Mind the spec: dollar-sign keys are reserved. `$value` and `$type` — exactly that.",
    ],
  },
  starter: {
    tokens: `{

}
`,
    html: `<p>tokens.json is parsed and exposed on <code>window.__tokens</code>. Edit the tokens.json tab to forge your first token.</p>`,
  },
  hint: "Nest objects to build the path. `{ \"color\": { \"brand\": { \"primary\": { \"$value\": \"#2dd4ff\", \"$type\": \"color\" } } } }`. The Engage button parses your JSON every run.",
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenHasPath',
      id: 'has-path',
      description: 'A token exists at color.brand.primary.',
      path: 'color.brand.primary',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'value-correct',
      description: 'color.brand.primary.$value is "#2dd4ff".',
      path: 'color.brand.primary',
      field: '$value',
      expected: '#2dd4ff',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'type-correct',
      description: 'color.brand.primary.$type is "color".',
      path: 'color.brand.primary',
      field: '$type',
      expected: 'color',
    },
  ],
  rewards: {
    xp: 120,
    badge: 'Token-Smith',
    spellbookEntry: {
      title: 'Anatomy of a token',
      summary:
        'In the W3C Design Tokens Format, a token is any JSON object that has a $value. $type tells consumers how to interpret that value (color, dimension, fontFamily, …). $description is optional but recommended. Keys starting with $ are reserved for the spec — never invent your own.',
      snippet: `{
  "color": {
    "brand": {
      "primary": {
        "$value": "#2dd4ff",
        "$type": "color"
      }
    }
  }
}`,
    },
  },
};
