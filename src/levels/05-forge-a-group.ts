import type { Level } from './types';

export const forgeAGroup: Level = {
  id: 'forge-a-group',
  number: 5,
  tier: 'beginner',
  title: 'Forge a Group',
  concept: 'Groups, $type inheritance, $description',
  npc: {
    name: 'Mira the Cartographer',
    portraitIcon: 'map',
    dialogue: [
      "Tokens are easier to find when their paths tell a story. Groups are how we tell it.",
      "Any object without a $value is a group. Groups can carry $type and $description, and descendants inherit $type when they don't declare their own.",
      "Build me a `color.brand` group with a $type of `color`. Inside it sit `primary` and `secondary` - full color objects, but neither should repeat $type.",
      "Add a $description on the group so the next pilot knows why the tokens exist.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "brand": {
      "primary":   { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } },
      "secondary": { "$value": { "colorSpace": "srgb", "components": [1, 0.373, 0.749], "hex": "#ff5fbf" } }
    }
  }
}
`,
    html: `<p>Add a group-level <code>$type</code> and a <code>$description</code> on <code>color.brand</code>. The two tokens already carry full color objects.</p>`,
  },
  hint: 'On the `color.brand` group, add `"$type": "color"` and a `"$description": "..."` field. Group $type cascades to every descendant token that omits its own.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'primary-inherits',
      description: 'color.brand.primary inherits $type "color" from its group.',
      path: 'color.brand.primary',
      expected: 'color',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'secondary-inherits',
      description: 'color.brand.secondary inherits $type "color" from its group.',
      path: 'color.brand.secondary',
      expected: 'color',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'group-has-description',
      description: 'color.brand has a non-empty $description.',
      path: 'color.brand',
      field: '$description',
      expected: { regex: '.{4,}' },
    },
  ],
  rewards: {
    xp: 140,
    badge: 'Cartographer',
    spellbookEntry: {
      title: 'Groups give tokens a shape',
      summary:
        'Groups are objects without $value. They organize tokens into hierarchies (color.brand.primary). $type declared on a group cascades to every descendant token that omits its own $type - a small concession that prevents enormous duplication. $description on a group is a great place to record intent. The closest ancestor that declares $type wins.',
      snippet: `{
  "color": {
    "brand": {
      "$type": "color",
      "$description": "Primary brand palette",
      "primary":   { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } },
      "secondary": { "$value": { "colorSpace": "srgb", "components": [1, 0.373, 0.749], "hex": "#ff5fbf" } }
    }
  }
}`,
    },
  },
};
