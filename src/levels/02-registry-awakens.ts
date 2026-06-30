import type { Level } from './types';

export const registryAwakens: Level = {
  id: 'registry-awakens',
  number: 2,
  tier: 'beginner',
  title: 'The Registry Awakens',
  concept: 'tokens.json - $value and $type',
  npc: {
    name: 'Eddric the Archivist',
    portraitIcon: 'log',
    dialogue: [
      "Welcome to the Registry, Pilot. Here we carve design decisions into JSON, where any tool can read them.",
      "The W3C says a token is any object with a `$value`. Add a `$type` so machines know what kind of thing the value is.",
      "Start humble. Forge me one token at the path `font.weight.bold`. Its $value is the number `700`. Its $type is `fontWeight`.",
      "Mind the spec: dollar-sign keys are reserved. `$value` and `$type` - exactly that, and a weight is a bare number, not a string.",
    ],
  },
  starter: {
    tokens: `{

}
`,
    html: `<p>tokens.json is parsed and exposed on <code>window.__tokens</code>. Edit the tokens.json tab to forge your first token.</p>`,
  },
  hint: 'Nest objects to build the path. `{ "font": { "weight": { "bold": { "$value": 700, "$type": "fontWeight" } } } }`. Note `700` has no quotes - fontWeight values are numbers. The Engage button parses your JSON every run.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenHasPath',
      id: 'has-path',
      description: 'A token exists at font.weight.bold.',
      path: 'font.weight.bold',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'value-correct',
      description: 'font.weight.bold.$value is the number 700.',
      path: 'font.weight.bold',
      field: '$value',
      expected: '700',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'type-correct',
      description: 'font.weight.bold.$type is "fontWeight".',
      path: 'font.weight.bold',
      field: '$type',
      expected: 'fontWeight',
    },
  ],
  rewards: {
    xp: 120,
    badge: 'Token-Smith',
    spellbookEntry: {
      title: 'Anatomy of a token',
      summary:
        'In the W3C Design Tokens Format, a token is any JSON object that has a $value. $type tells consumers how to interpret that value (color, dimension, fontWeight, …). $description is optional but recommended. Keys starting with $ are reserved for the spec - never invent your own. Note each type has a canonical value shape: fontWeight is a bare number (1-1000) or a keyword, not a quoted string.',
      snippet: `{
  "font": {
    "weight": {
      "bold": {
        "$value": 700,
        "$type": "fontWeight"
      }
    }
  }
}`,
    },
  },
};
