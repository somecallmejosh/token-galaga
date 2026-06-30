import type { Level } from './types';

export const theGreatReformation: Level = {
  id: 'the-great-reformation',
  number: 19,
  tier: 'expert',
  title: 'The Great Reformation',
  concept: 'Migrating legacy string values to 2025.10 objects',
  npc: {
    name: 'Eddric the Archivist',
    portraitIcon: 'log',
    dialogue: [
      "The old archives spoke in strings: \"8px\", \"150ms\", a bare hex. The pre-stable draft allowed it. The stable spec does not.",
      "2025.10 made dimension and duration into objects `{ value, unit }`, and color into a structured object. Every legacy file must be reformed.",
      "Three relics remain in strings. Convert each to its object form, keeping the $type intact.",
      "Heed this, though: not every tool has caught up. Some still want the old strings, so a real pipeline keeps a shim to down-level objects at the edge. Author to the spec; translate for the stragglers.",
      "This migration is the most common real-world task in token work today. Master it, Pilot.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "brand": { "$value": "#2dd4ff", "$type": "color" }
  },
  "space": {
    "sm": { "$value": "8px", "$type": "dimension" }
  },
  "motion": {
    "fast": { "$value": "150ms", "$type": "duration" }
  }
}
`,
    html: `<p>Reform the three legacy string values into stable 2025.10 object form.</p>`,
  },
  hint: 'color.brand → `{ "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" }`. space.sm → `{ "value": 8, "unit": "px" }`. motion.fast → `{ "value": 150, "unit": "ms" }`. Leave each $type as it is.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'color-migrated',
      description: 'color.brand is now a color object with its hex fallback.',
      path: 'color.brand',
      field: '$value',
      expected: { regex: '^(?=[\\s\\S]*"colorSpace"\\s*:\\s*"srgb")(?=[\\s\\S]*"hex"\\s*:\\s*"#2dd4ff")' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'space-migrated',
      description: 'space.sm is now a dimension object { value: 8, unit: "px" }.',
      path: 'space.sm',
      field: '$value',
      expected: { regex: '^(?=[\\s\\S]*"value"\\s*:\\s*8)(?=[\\s\\S]*"unit"\\s*:\\s*"px")' },
    },
    {
      kind: 'tokenFieldEquals',
      id: 'motion-migrated',
      description: 'motion.fast is now a duration object { value: 150, unit: "ms" }.',
      path: 'motion.fast',
      field: '$value',
      expected: { regex: '^(?=[\\s\\S]*"value"\\s*:\\s*150)(?=[\\s\\S]*"unit"\\s*:\\s*"ms")' },
    },
    {
      kind: 'tokenTypeMatches',
      id: 'types-intact',
      description: 'space.sm still declares $type "dimension".',
      path: 'space.sm',
      expected: 'dimension',
    },
  ],
  rewards: {
    xp: 240,
    badge: 'Reformer',
    spellbookEntry: {
      title: 'From strings to structure',
      summary:
        'The single biggest change from the pre-stable drafts to 2025.10: dimension and duration values became objects `{ value, unit }`, and color became `{ colorSpace, components, alpha?, hex? }`. Migration is mechanical - split each string into its number and unit, wrap colors in an object with a hex fallback - and is exactly what codemods and tools like Style Dictionary v5 automate at scale.\n\nTooling reality check (mid-2026): support for the 2025.10 object forms is still landing across the ecosystem. Style Dictionary added it in v5 (work ongoing), and many design tools still emit or expect the legacy string forms. In practice you may keep a build-time shim that down-levels objects back to strings (`{ value: 8, unit: "px" }` → `"8px"`) for consumers that have not caught up. Author to the stable spec; transform at the edge.',
      snippet: `// BEFORE (legacy)            // AFTER (2025.10)
"$value": "#2dd4ff"   →   "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" }
"$value": "8px"       →   "$value": { "value": 8, "unit": "px" }
"$value": "150ms"     →   "$value": { "value": 150, "unit": "ms" }`,
    },
  },
};
