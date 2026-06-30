import type { Level } from './types';

export const borderComposite: Level = {
  id: 'border-composite',
  number: 12,
  tier: 'intermediate',
  title: 'The Border Composite',
  concept: 'Composite tokens - border',
  npc: {
    name: 'Eddric the Archivist',
    portraitIcon: 'log',
    dialogue: [
      "A border is three decisions wearing one name: a color, a width, and a style.",
      "The `border` composite $value is an object with exactly those fields: `color`, `width`, and `style`.",
      "`color` should alias an existing color token. `width` is a dimension object `{ value, unit }`. `style` is a strokeStyle keyword like `solid`.",
      "Forge `border.card`: alias `color.brand.primary` for the color, 2px for the width, solid for the style.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "$type": "color",
    "brand": {
      "primary": { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } }
    }
  },
  "border": {
    "card": {
      "$type": "border",
      "$value": {

      }
    }
  }
}
`,
    html: `<p>Fill out the composite <code>border</code> $value for <code>border.card</code>: color (alias), width (dimension), style.</p>`,
  },
  hint: 'The $value is `{ "color": "{color.brand.primary}", "width": { "value": 2, "unit": "px" }, "style": "solid" }`. The color sub-field is an alias; width is a dimension object; style is a strokeStyle keyword.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'is-border',
      description: 'border.card.$type is "border".',
      path: 'border.card',
      expected: 'border',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'color-aliased',
      description: 'border.card $value.color aliases color.brand.primary.',
      path: 'border.card',
      field: '$value',
      expected: { regex: '"color"\\s*:\\s*"\\{color\\.brand\\.primary\\}"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'width-is-dimension',
      description: 'border.card $value.width is a dimension object with a px/rem unit.',
      path: 'border.card',
      field: '$value',
      expected: { regex: '"width"\\s*:\\s*\\{[^}]*"unit"\\s*:\\s*"(px|rem)"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'style-present',
      description: 'border.card $value.style is a strokeStyle keyword.',
      path: 'border.card',
      field: '$value',
      expected: { regex: '"style"\\s*:\\s*"(solid|dashed|dotted|double|groove|ridge|outset|inset)"' },
    },
  ],
  rewards: {
    xp: 180,
    badge: 'Edge-Smith',
    spellbookEntry: {
      title: 'Border bundles three decisions',
      summary:
        'The border composite has three sub-fields: `color` (a color value or alias), `width` (a dimension object), and `style` (a strokeStyle - a keyword like "solid"/"dashed", or a full `{ dashArray, lineCap }` object). Composing it from aliases means a brand recolor flows into every border that references the brand color token.',
      snippet: `"border": {
  "card": {
    "$type": "border",
    "$value": {
      "color": "{color.brand.primary}",
      "width": { "value": 2, "unit": "px" },
      "style": "solid"
    }
  }
}`,
    },
  },
};
