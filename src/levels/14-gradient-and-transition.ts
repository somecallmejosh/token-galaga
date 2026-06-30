import type { Level } from './types';

export const gradientAndTransition: Level = {
  id: 'gradient-and-transition',
  number: 14,
  tier: 'intermediate',
  title: 'Gradients & Transitions',
  concept: 'Composite tokens - gradient & transition',
  npc: {
    name: 'Bramble the Bell-Keeper',
    portraitIcon: 'bell',
    dialogue: [
      "Two more composites toll the bell today - one for color in motion across space, one for change across time.",
      "A `gradient` $value is an ARRAY of stops. Each stop is `{ color, position }`, where position runs 0 to 1.",
      "A `transition` $value is an object: `duration` and `delay` (both duration objects), plus `timingFunction` - a cubicBezier, four numbers.",
      "Forge `gradient.brand` with two stops aliasing our brand colors, and `motion.ease` with a 200ms duration and an ease curve.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "$type": "color",
    "brand": {
      "primary":   { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } },
      "secondary": { "$value": { "colorSpace": "srgb", "components": [1, 0.373, 0.749], "hex": "#ff5fbf" } }
    }
  },
  "gradient": {
    "brand": {
      "$type": "gradient",
      "$value": [

      ]
    }
  },
  "motion": {
    "ease": {
      "$type": "transition",
      "$value": {

      }
    }
  }
}
`,
    html: `<p>Fill the <code>gradient.brand</code> stop array and the <code>motion.ease</code> transition object.</p>`,
  },
  hint: 'Gradient: `[ { "color": "{color.brand.primary}", "position": 0 }, { "color": "{color.brand.secondary}", "position": 1 } ]`. Transition: `{ "duration": { "value": 200, "unit": "ms" }, "delay": { "value": 0, "unit": "ms" }, "timingFunction": [0.4, 0, 0.2, 1] }`.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'is-gradient',
      description: 'gradient.brand.$type is "gradient".',
      path: 'gradient.brand',
      expected: 'gradient',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'gradient-has-stops',
      description: 'gradient.brand is an array of stops with a position field.',
      path: 'gradient.brand',
      field: '$value',
      expected: { regex: '^\\s*\\[(?=[\\s\\S]*"position"\\s*:)' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'gradient-two-stops',
      description: 'gradient.brand has at least two stops.',
      path: 'gradient.brand',
      field: '$value',
      expected: { regex: '\\}\\s*,\\s*\\{' },
    },
    {
      kind: 'tokenTypeMatches',
      id: 'is-transition',
      description: 'motion.ease.$type is "transition".',
      path: 'motion.ease',
      expected: 'transition',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'transition-duration',
      description: 'motion.ease $value.duration is a duration object (ms/s).',
      path: 'motion.ease',
      field: '$value',
      expected: { regex: '"duration"\\s*:\\s*\\{[^}]*"unit"\\s*:\\s*"(ms|s)"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'transition-timing',
      description: 'motion.ease $value.timingFunction is a cubicBezier array.',
      path: 'motion.ease',
      field: '$value',
      expected: { regex: '"timingFunction"\\s*:\\s*\\[' },
    },
  ],
  rewards: {
    xp: 200,
    badge: 'Motion-Caster',
    spellbookEntry: {
      title: 'Gradients in space, transitions in time',
      summary:
        'A gradient $value is an array of stops, each `{ color, position }` with position in 0-1; colors may be aliases. A transition $value is an object with `duration` and `delay` (duration objects) and a `timingFunction` (a cubicBezier - four numbers [x1,y1,x2,y2]). Both are composites, so their sub-values reuse the leaf types you already know.',
      snippet: `"gradient": {
  "brand": {
    "$type": "gradient",
    "$value": [
      { "color": "{color.brand.primary}",   "position": 0 },
      { "color": "{color.brand.secondary}", "position": 1 }
    ]
  }
},
"motion": {
  "ease": {
    "$type": "transition",
    "$value": {
      "duration": { "value": 200, "unit": "ms" },
      "delay":    { "value": 0,   "unit": "ms" },
      "timingFunction": [0.4, 0, 0.2, 1]
    }
  }
}`,
    },
  },
};
