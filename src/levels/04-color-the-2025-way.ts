import type { Level } from './types';

export const colorThe2025Way: Level = {
  id: 'color-the-2025-way',
  number: 4,
  tier: 'beginner',
  title: 'Color, the 2025 Way',
  concept: 'The color object - colorSpace, components, alpha, hex',
  npc: {
    name: 'Bramble the Bell-Keeper',
    portraitIcon: 'bell',
    dialogue: [
      "Pilot, a hex string alone is a relic. The stable 2025.10 spec makes color a structured object.",
      "It needs a `colorSpace` (we use `srgb` here), and `components` - an array of channel values. Heed the trap: components run 0 to 1, NOT 0 to 255.",
      "You may add `alpha` (0-1) for opacity, and a `hex` string as a fallback for tools that need one.",
      "Forge `color.brand.primary` for our cyan #2dd4ff. Its sRGB components are [0.176, 0.831, 1]. Give it the hex fallback too.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "brand": {
      "primary": {
        "$type": "color",
        "$value": {

        }
      }
    }
  }
}
`,
    html: `<p>Fill in the color object for <code>color.brand.primary</code> - colorSpace, components (0-1!), and a hex fallback.</p>`,
  },
  hint: 'The $value object is `{ "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" }`. Components are floats from 0 to 1 (0.176 = 45/255), never the 0-255 byte values.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'is-color',
      description: 'color.brand.primary.$type is "color".',
      path: 'color.brand.primary',
      expected: 'color',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'has-colorspace',
      description: 'The value declares colorSpace "srgb".',
      path: 'color.brand.primary',
      field: '$value',
      expected: { regex: '"colorSpace"\\s*:\\s*"srgb"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'components-0-1',
      description: 'components is a 0-1 array [0.176, 0.831, 1].',
      path: 'color.brand.primary',
      field: '$value',
      expected: { regex: '"components"\\s*:\\s*\\[\\s*0\\.176\\s*,\\s*0\\.831\\s*,\\s*1\\s*\\]' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'has-hex',
      description: 'A hex fallback "#2dd4ff" is present.',
      path: 'color.brand.primary',
      field: '$value',
      expected: { regex: '"hex"\\s*:\\s*"#2dd4ff"' },
    },
  ],
  rewards: {
    xp: 130,
    badge: 'Colorwright',
    spellbookEntry: {
      title: 'Color is an object now',
      summary:
        'In 2025.10 a color $value is an object: a required `colorSpace`, required `components` (channel values in the 0-1 range, not 0-255), an optional `alpha` (0-1), and an optional `hex` fallback string. Structuring color this way lets tools target wide-gamut spaces (display-p3, oklch) precisely instead of guessing from a hex code.',
      snippet: `{
  "$type": "color",
  "$value": {
    "colorSpace": "srgb",
    "components": [0.176, 0.831, 1],
    "alpha": 1,
    "hex": "#2dd4ff"
  }
}`,
    },
  },
};
