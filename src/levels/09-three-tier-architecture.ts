import type { Level } from './types';

export const threeTierArchitecture: Level = {
  id: 'three-tier-architecture',
  number: 9,
  tier: 'intermediate',
  title: 'The Three-Tier Architecture',
  concept: 'Global → semantic → component tiers',
  npc: {
    name: 'Lyra Keeper of Gates',
    portraitIcon: 'key',
    dialogue: [
      "One alias was a spark. A whole system is built from layered aliases - three gates the value passes through.",
      "GLOBAL holds raw, unopinionated values: `global.color.blue.500`. SEMANTIC names intent by aliasing a global: `semantic.color.action`. COMPONENT scopes to a part by aliasing a semantic: `component.button.background`.",
      "The discipline: each tier references only the tier directly above. Components never reach past semantics to grab a global.",
      "Wire it up. Point `semantic.color.action` at the blue global, and `component.button.background` at the semantic action.",
    ],
  },
  starter: {
    tokens: `{
  "global": {
    "color": {
      "$type": "color",
      "blue": {
        "500": { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } }
      }
    }
  },
  "semantic": {
    "color": {
      "$type": "color",
      "action": { "$value": "" }
    }
  },
  "component": {
    "button": {
      "$type": "color",
      "background": { "$value": "" }
    }
  }
}
`,
    html: `<p>Wire the two empty aliases so the value flows global → semantic → component.</p>`,
  },
  hint: '`semantic.color.action.$value` becomes `"{global.color.blue.500}"`. `component.button.background.$value` becomes `"{semantic.color.action}"` - it references the SEMANTIC tier, not the global directly.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'component-targets-semantic',
      description: 'component.button.background aliases the SEMANTIC tier, not the global.',
      path: 'component.button.background',
      field: '$value',
      expected: '{semantic.color.action}',
    },
    {
      kind: 'tokenAliasResolves',
      id: 'semantic-resolves',
      description: 'semantic.color.action resolves through one hop to the blue global.',
      path: 'semantic.color.action',
      expectedResolved: { regex: '"hex"\\s*:\\s*"#2dd4ff"' },
    },
    {
      kind: 'tokenAliasResolves',
      id: 'component-resolves',
      description: 'component.button.background resolves through two hops to the same color.',
      path: 'component.button.background',
      expectedResolved: { regex: '"hex"\\s*:\\s*"#2dd4ff"' },
    },
  ],
  rewards: {
    xp: 180,
    badge: 'Tier-Architect',
    spellbookEntry: {
      title: 'Three tiers, one direction',
      summary:
        'The dominant scaling pattern: GLOBAL (raw palette, no meaning) → SEMANTIC (intent: action, danger, surface) → COMPONENT (scoped: button.background, card.border). Each tier aliases only the one above. Designers re-skin by editing globals; product intent lives in semantics; component overrides stay local. Aliases chain at build time, so component.button.background resolves all the way down to a concrete value.',
      snippet: `global.color.blue.500   → { colorSpace, components, hex }
semantic.color.action   → "{global.color.blue.500}"
component.button.background → "{semantic.color.action}"`,
    },
  },
};
