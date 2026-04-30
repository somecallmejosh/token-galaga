import type { Level } from './types';

export const auditTheLibrary: Level = {
  id: 'audit-the-library',
  number: 8,
  tier: 'expert',
  title: 'Audit the Library',
  concept: 'Spotting and fixing W3C-spec violations',
  npc: {
    name: 'Lyra Keeper of Gates',
    portraitIcon: 'key',
    dialogue: [
      "A junior pilot left this token file in a sorry state. The team is locked out until you fix it.",
      "Four faults haunt this JSON. Each is a recognizable spec violation. Hunt them all.",
      "When you finish, every token must declare or inherit a valid $type, every alias must resolve, and every value must match its type's canonical shape.",
      "This is the work, Pilot. Auditing is half of token stewardship.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "$type": "color",
    "brand": {
      "primary": { "$value": "#2dd4ff" }
    }
  },
  "size": {
    "small":  { "$value": "8px",  "$type": "size"      },
    "medium": { "$value": "16px", "$type": "dimension" }
  },
  "motion": {
    "$type": "duration",
    "fast": { "$value": "150" }
  },
  "action": {
    "default": { "$value": "{color.brand.primry}", "$type": "color" }
  },
  "shadow": {
    "card": { "$value": "0 2px 8px rgba(0,0,0,0.2)" }
  }
}
`,
    html: `<p>Four faults remain. Find and fix each so every assertion below passes.</p>`,
  },
  hint: '1) `size.small.$type` uses a non-spec name. 2) `motion.fast.$value` is missing its unit. 3) `action.default` aliases a misspelled path. 4) `shadow.card` has no $type.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'size-small-fixed',
      description: 'size.small.$type is "dimension" (not the made-up "size").',
      path: 'size.small',
      expected: 'dimension',
    },
    {
      kind: 'tokenFieldEquals',
      id: 'motion-has-unit',
      description: 'motion.fast.$value carries its time unit (ms or s).',
      path: 'motion.fast',
      field: '$value',
      expected: { regex: '^\\d+(\\.\\d+)?(ms|s)$' },
    },
    {
      kind: 'tokenAliasResolves',
      id: 'action-alias-resolves',
      description: 'action.default resolves through its alias to "#2dd4ff".',
      path: 'action.default',
      expectedResolved: '#2dd4ff',
    },
    {
      kind: 'tokenTypeMatches',
      id: 'shadow-has-type',
      description: 'shadow.card has $type "shadow".',
      path: 'shadow.card',
      expected: 'shadow',
    },
  ],
  rewards: {
    xp: 240,
    badge: 'Token-Auditor',
    spellbookEntry: {
      title: 'A four-step audit checklist',
      summary:
        'When reviewing a token file: (1) every token has a $type, declared or inherited from a group; (2) the $type is one the spec defines — no `size`, `string`, `time`, etc.; (3) values match the type\'s canonical shape (durations carry `ms`/`s`, dimensions carry a length unit); (4) every alias `{path}` points at a real token. Catching these four is the difference between a token system and a JSON file.',
      snippet: `// Common faults & fixes
"$type": "size"      → "$type": "dimension"
"$value": "150"       → "$value": "150ms"
"{color.brand.primry}" → "{color.brand.primary}"
// missing $type      → add "$type": "shadow" (or matching type)`,
    },
  },
};
