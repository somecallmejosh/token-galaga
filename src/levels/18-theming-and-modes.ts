import type { Level } from './types';

export const themingAndModes: Level = {
  id: 'theming-and-modes',
  number: 18,
  tier: 'expert',
  title: 'Theming & Modes',
  concept: 'Light/dark modes - a tooling convention',
  npc: {
    name: 'Mira the Cartographer',
    portraitIcon: 'map',
    dialogue: [
      "Hear this clearly, Pilot: the W3C spec does NOT define modes or theming. It standardizes tokens, not how you swap them.",
      "Tools fill the gap. The common pattern is parallel token sets - a `light` set and a `dark` set sharing identical semantic paths - and the build resolves one per build or per selector. (Tokens Studio instead stuffs variants under `$extensions`.)",
      "The light mode is done. Complete the dark mode so `dark.color.*` mirrors the same paths with inverted values.",
      "Set dark background to #0b1020 and dark text to #e8ecf5 - full color objects.",
    ],
  },
  starter: {
    tokens: `{
  "light": {
    "color": {
      "$type": "color",
      "background": { "$value": { "colorSpace": "srgb", "components": [1, 1, 1], "hex": "#ffffff" } },
      "text":       { "$value": { "colorSpace": "srgb", "components": [0.043, 0.043, 0.086], "hex": "#0b0b16" } }
    }
  },
  "dark": {
    "color": {
      "$type": "color",
      "background": { "$value": {  } },
      "text":       { "$value": {  } }
    }
  }
}
`,
    html: `<p>Complete the <code>dark</code> mode: <code>dark.color.background</code> (#0b1020) and <code>dark.color.text</code> (#e8ecf5).</p>`,
  },
  hint: 'Mirror the light structure. dark background: `{ "colorSpace": "srgb", "components": [0.043, 0.063, 0.125], "hex": "#0b1020" }`. dark text: `{ "colorSpace": "srgb", "components": [0.910, 0.925, 0.961], "hex": "#e8ecf5" }`.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'dark-bg-is-color',
      description: 'dark.color.background inherits $type "color".',
      path: 'dark.color.background',
      expected: 'color',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'dark-bg-value',
      description: 'dark.color.background is the dark surface (#0b1020).',
      path: 'dark.color.background',
      field: '$value',
      expected: { regex: '"hex"\\s*:\\s*"#0b1020"' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'dark-text-value',
      description: 'dark.color.text is the light-on-dark text (#e8ecf5).',
      path: 'dark.color.text',
      field: '$value',
      expected: { regex: '"hex"\\s*:\\s*"#e8ecf5"' },
    },
  ],
  rewards: {
    xp: 220,
    badge: 'Mode-Shifter',
    spellbookEntry: {
      title: 'Modes live above the spec',
      summary:
        'The Design Tokens Format does not define theming - a deliberate scope boundary. Tools layer their own conventions on top: parallel token sets per mode resolved at build time (and surfaced as CSS like `:root` vs `[data-theme="dark"]`), or mode variants nested under the vendor-namespaced `$extensions` field. Keep every mode\'s semantic paths identical so a consumer references one path and the active mode supplies the value.',
      snippet: `// Parallel sets, identical paths:
"light": { "color": { "background": { "$value": { ... "hex": "#ffffff" } } } }
"dark":  { "color": { "background": { "$value": { ... "hex": "#0b1020" } } } }
// build emits:  :root { --color-background: #fff }
//               [data-theme=dark] { --color-background: #0b1020 }`,
    },
  },
};
