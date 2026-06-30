import type { Level } from './types';

export const echoesAndAliases: Level = {
  id: 'echoes-and-aliases',
  number: 8,
  tier: 'intermediate',
  title: 'Echoes & Aliases',
  concept: 'Aliases / token references',
  npc: {
    name: 'Lyra Keeper of Gates',
    portraitIcon: 'key',
    dialogue: [
      "When two tokens must always agree, do not write the same value twice. Speak the other's name instead.",
      "An alias is a $value that is exactly `{path.to.another.token}` - curly braces, dotted path, no extras. It works no matter how complex the target's value is.",
      "Two semantic tokens await: `color.action.default` should alias `color.brand.primary`, and `color.action.hover` should alias `color.brand.secondary`.",
      "When the brand changes, the action layer follows. That is the whole point.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "$type": "color",
    "brand": {
      "primary":   { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } },
      "secondary": { "$value": { "colorSpace": "srgb", "components": [1, 0.373, 0.749], "hex": "#ff5fbf" } }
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
  hint: 'Alias syntax is the path of the target wrapped in curly braces, e.g. `"$value": "{color.brand.primary}"`. The runner follows the chain to the target\'s final value - even when that value is a whole color object.',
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
      description: 'color.action.default resolves through the alias to the brand-primary color.',
      path: 'color.action.default',
      expectedResolved: { regex: '"hex"\\s*:\\s*"#2dd4ff"' },
    },
    {
      kind: 'tokenAliasResolves',
      id: 'hover-resolves',
      description: 'color.action.hover resolves through the alias to the brand-secondary color.',
      path: 'color.action.hover',
      expectedResolved: { regex: '"hex"\\s*:\\s*"#ff5fbf"' },
    },
  ],
  rewards: {
    xp: 150,
    badge: 'Alias-Speaker',
    spellbookEntry: {
      title: 'Aliases keep decisions in one place',
      summary:
        'A token whose entire $value is `{path.to.another.token}` is an alias - at build time, tools resolve it to the target\'s value, however complex. This is the foundation of multi-tier token systems: a "global" tier holds raw values, a "semantic" tier aliases globals to express intent (action, surface, danger). Change a global once; every alias follows.',
      snippet: `"action": {
  "default": { "$value": "{color.brand.primary}" },
  "hover":   { "$value": "{color.brand.secondary}" }
}`,
    },
  },
};
