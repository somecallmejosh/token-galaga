import type { Level } from './types';

export const typesOfTheRealm: Level = {
  id: 'types-of-the-realm',
  number: 5,
  tier: 'intermediate',
  title: 'Types of the Realm',
  concept: 'W3C token types & canonical value formats',
  npc: {
    name: 'Bramble the Bell-Keeper',
    portraitIcon: 'bell',
    dialogue: [
      "A token without a $type is a rumor. Tools can't translate what they can't classify.",
      "These four tokens have wrong types. Replace each with the correct W3C type.",
      "Hint: lengths use `dimension`, not `size`. Font stacks use `fontFamily`. Time spans use `duration` and must include a unit (`ms` or `s`).",
      "The spec lists each type's allowed value shape. Memorize the common ones; the rest are a tab away.",
    ],
  },
  starter: {
    tokens: `{
  "size": {
    "spacing": {
      "small": { "$value": "8px",  "$type": "size" }
    }
  },
  "font": {
    "body": { "$value": ["Inter", "system-ui", "sans-serif"], "$type": "string" }
  },
  "weight": {
    "bold": { "$value": 700, "$type": "number" }
  },
  "motion": {
    "fast": { "$value": "150ms", "$type": "time" }
  }
}
`,
    html: `<p>Fix the four <code>$type</code> values to match the W3C-defined token types.</p>`,
  },
  hint: 'Use `dimension` for lengths, `fontFamily` for font stacks, `fontWeight` for numeric/keyword weights, and `duration` for time spans (the value must already include `ms` or `s`).',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'spacing-is-dimension',
      description: 'size.spacing.small.$type is "dimension".',
      path: 'size.spacing.small',
      expected: 'dimension',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'font-is-fontfamily',
      description: 'font.body.$type is "fontFamily".',
      path: 'font.body',
      expected: 'fontFamily',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'weight-is-fontweight',
      description: 'weight.bold.$type is "fontWeight".',
      path: 'weight.bold',
      expected: 'fontWeight',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'motion-is-duration',
      description: 'motion.fast.$type is "duration".',
      path: 'motion.fast',
      expected: 'duration',
    },
  ],
  rewards: {
    xp: 160,
    badge: 'Type-Sage',
    spellbookEntry: {
      title: 'Eight types you will meet first',
      summary:
        'The W3C spec defines a small set of leaf types: `color`, `dimension` (lengths), `fontFamily` (string or array of strings), `fontWeight` (100–900 or keyword), `duration` (with ms/s unit), `cubicBezier` (4 numbers), `number`, and `strokeStyle`. Picking the right $type is what lets a build tool know to emit `200ms` for CSS but `0.2` for an iOS animation API.',
      snippet: `{ "$value": "8px",     "$type": "dimension"  }
{ "$value": ["Inter","system-ui"], "$type": "fontFamily" }
{ "$value": 700,       "$type": "fontWeight" }
{ "$value": "150ms",   "$type": "duration"   }`,
    },
  },
};
