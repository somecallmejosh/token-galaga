import type { Level } from './types';

export const translationPipeline: Level = {
  id: 'translation-pipeline',
  number: 15,
  tier: 'expert',
  title: 'The Translation Pipeline',
  concept: 'From tokens.json to CSS custom properties',
  npc: {
    name: 'Mira the Cartographer',
    portraitIcon: 'map',
    dialogue: [
      "Tokens that never reach a UI are gossip. A pipeline is what turns them into something a browser can render.",
      "The tokens.json is loaded into `window.__tokens`. Your job: walk it, and for every leaf token emit a CSS custom property on :root.",
      "Path → var name: dots become hyphens. `color.brand.primary` becomes `--color-brand-primary`.",
      "But 2025.10 values are objects, not strings. A color object must become its `hex`; a dimension object `{ value, unit }` must become `value + unit`. Flattening is the pipeline's real work.",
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
  "space": {
    "$type": "dimension",
    "md": { "$value": { "value": 16, "unit": "px" } }
  }
}
`,
    html: `<button class="btn">Engage</button>`,
    css: `.btn {
  background: var(--color-brand-primary, magenta);
  color: #050516;
  padding: var(--space-md, 0);
  border: none;
  border-radius: 4px;
  font-weight: 700;
}`,
    js: `// Walk window.__tokens and write each leaf token to :root as a
// CSS custom property. e.g. color.brand.primary => --color-brand-primary
// Object values must be flattened to CSS: a color object => its hex,
// a dimension object { value, unit } => value + unit.
function cssValue(v) {
  // TODO: if v is a color object (has colorSpace), return v.hex
  // TODO: if v is a dimension/duration object (has value + unit), return v.value + v.unit
  // TODO: otherwise return v as-is
}

function applyTokensToRoot(tokens) {
  const root = document.documentElement;

  function walk(node, path) {
    // TODO: if node is a token (has $value), set --<path-with-dashes> to cssValue(node.$value)
    // TODO: otherwise, recurse into each child key (skipping $-prefixed keys)
  }

  walk(tokens, []);
}

applyTokensToRoot(window.__tokens);
`,
  },
  hint: 'A node is a token when `node && typeof node === "object" && "$value" in node`. For the value: `if (v && v.colorSpace) return v.hex; if (v && "value" in v && "unit" in v) return v.value + v.unit; return v;`. Recurse otherwise, skipping any key starting with `$`. Emit with `root.style.setProperty("--" + path.join("-"), cssValue(node.$value))`.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'cssVarFromToken',
      id: 'brand-var-set',
      description: '--color-brand-primary is set on :root, flattened to the hex.',
      selector: ':root',
      cssVar: '--color-brand-primary',
      expected: '#2dd4ff',
    },
    {
      kind: 'cssVarFromToken',
      id: 'space-var-set',
      description: '--space-md is set on :root, flattened to "16px".',
      selector: ':root',
      cssVar: '--space-md',
      expected: '16px',
    },
    {
      kind: 'computedStyle',
      id: 'btn-bg',
      description: 'The button background resolves through var() to the brand color.',
      selector: '.btn',
      property: 'background-color',
      expected: 'rgb(45, 212, 255)',
    },
    {
      kind: 'computedStyle',
      id: 'btn-padding',
      description: 'The button padding resolves through var() to 16px.',
      selector: '.btn',
      property: 'padding-top',
      expected: '16px',
    },
  ],
  rewards: {
    xp: 210,
    badge: 'Pipeline-Wright',
    spellbookEntry: {
      title: 'Tokens are inert without a translator',
      summary:
        'Production pipelines (Style Dictionary, Cobalt, Terrazzo) read tokens.json and emit platform-native artifacts: CSS custom properties, Sass maps, Swift constants, Android resources. The algorithm is the one you wrote: walk the tree, find $value-bearing nodes, transform path → name, flatten the structured value to the platform\'s syntax, emit. Real builds also resolve aliases and run per-platform transforms (a duration object → `200ms` for CSS but `0.2` for an iOS API).',
      snippet: `function cssValue(v) {
  if (v && v.colorSpace) return v.hex;
  if (v && 'value' in v && 'unit' in v) return v.value + v.unit;
  return v;
}
function applyTokensToRoot(tokens) {
  const root = document.documentElement;
  (function walk(node, path) {
    if (node && typeof node === 'object' && '$value' in node) {
      root.style.setProperty('--' + path.join('-'), cssValue(node.$value));
      return;
    }
    for (const k in node) {
      if (k.startsWith('$')) continue;
      walk(node[k], path.concat(k));
    }
  })(tokens, []);
}`,
    },
  },
};
