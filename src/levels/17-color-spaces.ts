import type { Level } from './types';

export const colorSpaces: Level = {
  id: 'color-spaces',
  number: 17,
  tier: 'expert',
  title: 'Color Spaces & Wide Gamut',
  concept: 'colorSpace beyond sRGB + hex fallback',
  npc: {
    name: 'Bramble the Bell-Keeper',
    portraitIcon: 'bell',
    dialogue: [
      "sRGB was the whole world once. Modern displays ring brighter - and the color object was built for them.",
      "The `colorSpace` field unlocks wide gamut: `display-p3` for vivid screen color, `oklch` for perceptually even ramps. Each space interprets `components` its own way.",
      "Because some tools are old, always include a `hex` - the closest sRGB fallback.",
      "Forge `color.wide.vivid` in display-p3, and `color.wide.perceptual` in oklch. Give each its hex fallback.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "$type": "color",
    "srgb": {
      "cyan": { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } }
    },
    "wide": {
      "vivid":      { "$value": {  } },
      "perceptual": { "$value": {  } }
    }
  }
}
`,
    html: `<p>Author <code>color.wide.vivid</code> (display-p3) and <code>color.wide.perceptual</code> (oklch), each with a hex fallback.</p>`,
  },
  hint: 'vivid: `{ "colorSpace": "display-p3", "components": [1, 0.2, 0.6], "hex": "#ff3399" }`. perceptual: `{ "colorSpace": "oklch", "components": [0.7, 0.15, 30], "hex": "#e8825f" }`. oklch components are [lightness, chroma, hue], not RGB.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'vivid-is-color',
      description: 'color.wide.vivid inherits $type "color".',
      path: 'color.wide.vivid',
      expected: 'color',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'vivid-is-p3',
      description: 'color.wide.vivid uses colorSpace "display-p3" with a hex fallback.',
      path: 'color.wide.vivid',
      field: '$value',
      expected: { regex: '^(?=[\\s\\S]*"colorSpace"\\s*:\\s*"display-p3")(?=[\\s\\S]*"hex"\\s*:\\s*"#)' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'perceptual-is-oklch',
      description: 'color.wide.perceptual uses colorSpace "oklch" with a hex fallback.',
      path: 'color.wide.perceptual',
      field: '$value',
      expected: { regex: '^(?=[\\s\\S]*"colorSpace"\\s*:\\s*"oklch")(?=[\\s\\S]*"hex"\\s*:\\s*"#)' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'perceptual-has-components',
      description: 'color.wide.perceptual declares a components array.',
      path: 'color.wide.perceptual',
      field: '$value',
      expected: { regex: '"components"\\s*:\\s*\\[' },
    },
  ],
  rewards: {
    xp: 220,
    badge: 'Gamut-Walker',
    spellbookEntry: {
      title: 'One object, many color spaces',
      summary:
        'The color object\'s `colorSpace` field selects how `components` are read: srgb/display-p3/a98-rgb/rec2020/prophoto-rgb take [r,g,b]; hsl takes [h,s,l]; oklch takes [lightness, chroma, hue]; and more. Wide-gamut spaces (display-p3, rec2020) describe colors sRGB cannot. Always pair them with a `hex` fallback so legacy consumers degrade gracefully to the nearest sRGB approximation.',
      snippet: `"vivid":      { "$value": { "colorSpace": "display-p3", "components": [1, 0.2, 0.6], "hex": "#ff3399" } },
"perceptual": { "$value": { "colorSpace": "oklch",      "components": [0.7, 0.15, 30], "hex": "#e8825f" } }`,
    },
  },
};
