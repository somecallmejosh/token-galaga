import type { Level } from './types';

export const shadowComposite: Level = {
  id: 'shadow-composite',
  number: 13,
  tier: 'intermediate',
  title: 'The Shadow Composite',
  concept: 'Composite tokens - shadow & multi-shadow arrays',
  npc: {
    name: 'Lyra Keeper of Gates',
    portraitIcon: 'key',
    dialogue: [
      "A shadow is never a CSS string in a token file. It is a structured object - that is the fault juniors always leave behind.",
      "A shadow $value has five sub-fields: `color`, `offsetX`, `offsetY`, `blur`, and `spread`. The four offsets are dimension objects.",
      "Forge `shadow.card` as one such object.",
      "Then forge `shadow.raised` as an ARRAY of two shadow objects - stacked shadows, layered front to back. Arrays are how the spec models multiple shadows.",
    ],
  },
  starter: {
    tokens: `{
  "shadow": {
    "$type": "shadow",
    "card": {
      "$value": {

      }
    },
    "raised": {
      "$value": [

      ]
    }
  }
}
`,
    html: `<p>Build <code>shadow.card</code> (one shadow object) and <code>shadow.raised</code> (an array of two).</p>`,
  },
  hint: 'A single shadow: `{ "color": { "colorSpace": "srgb", "components": [0,0,0], "alpha": 0.2, "hex": "#000000" }, "offsetX": { "value": 0, "unit": "px" }, "offsetY": { "value": 2, "unit": "px" }, "blur": { "value": 8, "unit": "px" }, "spread": { "value": 0, "unit": "px" } }`. For shadow.raised, put two such objects inside the `[ ]`.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'card-is-shadow',
      description: 'shadow.card inherits $type "shadow".',
      path: 'shadow.card',
      expected: 'shadow',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'card-has-offsety',
      description: 'shadow.card $value.offsetY is a dimension object.',
      path: 'shadow.card',
      field: '$value',
      expected: { regex: '"offsetY"\\s*:\\s*\\{[^}]*"unit"\\s*:\\s*"(px|rem)"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'card-has-blur',
      description: 'shadow.card $value.blur is a dimension object.',
      path: 'shadow.card',
      field: '$value',
      expected: { regex: '"blur"\\s*:\\s*\\{[^}]*"unit"\\s*:\\s*"(px|rem)"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'raised-is-array',
      description: 'shadow.raised $value is an array.',
      path: 'shadow.raised',
      field: '$value',
      expected: { regex: '^\\s*\\[' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'raised-has-two',
      description: 'shadow.raised holds at least two stacked shadow objects.',
      path: 'shadow.raised',
      field: '$value',
      expected: { regex: '\\}\\s*,\\s*\\{' },
    },
  ],
  rewards: {
    xp: 190,
    badge: 'Shade-Weaver',
    spellbookEntry: {
      title: 'Shadows are objects, and they stack',
      summary:
        'A shadow $value is an object with `color`, `offsetX`, `offsetY`, `blur`, and `spread` - the offsets being dimension objects. To model several shadows on one element, the $value is an ARRAY of such objects (and array entries may be aliases too). A CSS shorthand string is never a valid shadow token value - the build tool assembles the string from the structured parts.',
      snippet: `"raised": {
  "$type": "shadow",
  "$value": [
    { "color": {...}, "offsetX": {"value":0,"unit":"px"}, "offsetY": {"value":1,"unit":"px"}, "blur": {"value":2,"unit":"px"}, "spread": {"value":0,"unit":"px"} },
    { "color": {...}, "offsetX": {"value":0,"unit":"px"}, "offsetY": {"value":8,"unit":"px"}, "blur": {"value":16,"unit":"px"}, "spread": {"value":0,"unit":"px"} }
  ]
}`,
    },
  },
};
