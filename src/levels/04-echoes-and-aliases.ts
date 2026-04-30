import type { Level } from './types';

export const echoesAndAliases: Level = {
  id: 'echoes-and-aliases',
  number: 4,
  tier: 'intermediate',
  title: 'Echoes & Aliases',
  concept: 'Aliases / token references',
  npc: {
    name: 'Lyra Keeper of Gates',
    portraitIcon: 'key',
    dialogue: [
      "When two tokens must always agree, do not write the same value twice. Speak the other's name instead.",
      "An alias is a $value that is exactly `{path.to.another.token}` — curly braces, dotted path, no extras.",
      "Two semantic tokens await: `color.action.default` should alias `color.brand.primary`, and `color.action.hover` should alias `color.brand.secondary`.",
      "When the brand changes, the action layer follows. That is the whole point.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "$type": "color",
    "brand": {
      "primary":   { "$value": "#2dd4ff" },
      "secondary": { "$value": "#ff5fbf" }
    },
    "action": {
      "default": { "$value": "" },
      "hover":   { "$value": "" }
    }
  }
}
`,
    html: `<p>Fill in the two alias <code>$value</code>s so they reference the brand tokens.</p>`,
  },
  hint: 'Alias syntax is the path of the target wrapped in curly braces, e.g. `"$value": "{color.brand.primary}"`. The runner follows the chain to its final concrete value.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'default-is-alias',
      description: 'color.action.default.$value is the alias "{color.brand.primary}".',
      path: 'color.action.default',
      field: '$value',
      expected: '{color.brand.primary}',
    },
    {
      kind: 'tokenAliasResolves',
      id: 'default-resolves',
      description: 'color.action.default resolves through the alias to "#2dd4ff".',
      path: 'color.action.default',
      expectedResolved: '#2dd4ff',
    },
    {
      kind: 'tokenAliasResolves',
      id: 'hover-resolves',
      description: 'color.action.hover resolves through the alias to "#ff5fbf".',
      path: 'color.action.hover',
      expectedResolved: '#ff5fbf',
    },
  ],
  rewards: {
    xp: 150,
    badge: 'Alias-Speaker',
    spellbookEntry: {
      title: 'Aliases keep decisions in one place',
      summary:
        'A token whose entire $value is `{path.to.another.token}` is an alias — at build time, tools resolve it to the target\'s value. This is the foundation of multi-tier token systems: a "global" tier holds raw values, a "semantic" tier aliases globals to express intent (action, surface, danger). Change a global once; every alias follows.',
      snippet: `"action": {
  "default": { "$value": "{color.brand.primary}" },
  "hover":   { "$value": "{color.brand.secondary}" }
}`,
    },
  },
};
