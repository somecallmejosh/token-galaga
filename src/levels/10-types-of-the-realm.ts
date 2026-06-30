import type { Level } from './types';

export const typesOfTheRealm: Level = {
  id: 'types-of-the-realm',
  number: 10,
  tier: 'intermediate',
  title: 'Types of the Realm',
  concept: 'W3C token types & canonical value formats',
  npc: {
    name: 'Bramble the Bell-Keeper',
    portraitIcon: 'bell',
    dialogue: [
      "A token without a $type is a rumor. Tools can't translate what they can't classify.",
      "These four tokens carry correct values but wrong type names. Replace each $type with the W3C-defined one.",
      "Note the value shapes the spec demands: lengths are an object `{ value, unit }` typed `dimension`; time spans are `{ value, unit }` typed `duration`; font stacks are arrays typed `fontFamily`; weights are bare numbers typed `fontWeight`.",
      "The values are already in spec shape. Fix only the four $type names.",
    ],
  },
  starter: {
    tokens: `{
  "size": {
    "spacing": {
      "small": { "$value": { "value": 8, "unit": "px" }, "$type": "size" }
    }
  },
  "font": {
    "body": { "$value": ["Inter", "system-ui", "sans-serif"], "$type": "string" }
  },
  "weight": {
    "bold": { "$value": 700, "$type": "number" }
  },
  "motion": {
    "fast": { "$value": { "value": 150, "unit": "ms" }, "$type": "time" }
  }
}
`,
    html: `<p>Fix the four <code>$type</code> values to match the W3C-defined token types. The values are already correct.</p>`,
  },
  hint: 'Use `dimension` for the length object, `fontFamily` for the font-stack array, `fontWeight` for the numeric weight, and `duration` for the time object. The four values are already in spec shape - touch only the $type names.',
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
    xp: 170,
    badge: 'Type-Sage',
    spellbookEntry: {
      title: 'The types you will meet first',
      summary:
        'The 2025.10 spec defines these leaf types: `color` (an object with colorSpace + components), `dimension` (an object `{ value, unit }`, unit px/rem), `duration` (an object `{ value, unit }`, unit ms/s), `fontFamily` (string or array of strings), `fontWeight` (number 1-1000 or a keyword), `cubicBezier` (four numbers), `number`, and `strokeStyle` (a keyword string or a `{ dashArray, lineCap }` object). Picking the right $type is what lets a build tool emit the right artifact per platform.',
      snippet: `{ "$value": { "value": 8, "unit": "px" },  "$type": "dimension"  }
{ "$value": ["Inter", "system-ui"],        "$type": "fontFamily" }
{ "$value": 700,                           "$type": "fontWeight" }
{ "$value": { "value": 150, "unit": "ms" }, "$type": "duration"  }`,
    },
  },
};
