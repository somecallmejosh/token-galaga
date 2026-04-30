import type { Level } from './types';

export const translationPipeline: Level = {
  id: 'translation-pipeline',
  number: 7,
  tier: 'expert',
  title: 'The Translation Pipeline',
  concept: 'From tokens.json to CSS custom properties',
  npc: {
    name: 'Mira the Cartographer',
    portraitIcon: 'map',
    dialogue: [
      "Tokens that never reach a UI are gossip. A pipeline is what turns them into something a browser can render.",
      "The tokens.json is already loaded into `window.__tokens`. Your job: walk it and emit CSS custom properties on :root.",
      "Path → var name: dots become hyphens. `color.brand.primary` becomes `--color-brand-primary`.",
      "A token is any node with a `$value`. Skip groups, ignore `$type` and `$description` keys, and don't worry about aliases this run — every $value here is a literal.",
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
  "space": {
    "$type": "dimension",
    "md": { "$value": "16px" }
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
function applyTokensToRoot(tokens) {
  const root = document.documentElement;

  function walk(node, path) {
    // TODO: if node is a token (has $value), set --<path-with-dashes>
    // TODO: otherwise, recurse into each child key (skipping $-prefixed keys)
  }

  walk(tokens, []);
}

applyTokensToRoot(window.__tokens);
`,
  },
  hint: 'A node is a token when `node && typeof node === "object" && "$value" in node`. Recurse for everything else, but skip any key starting with `$`. Use `root.style.setProperty("--" + path.join("-"), node.$value)`.',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'cssVarFromToken',
      id: 'brand-var-set',
      description: '--color-brand-primary is set on :root from the token.',
      selector: ':root',
      cssVar: '--color-brand-primary',
      expected: '#2dd4ff',
    },
    {
      kind: 'cssVarFromToken',
      id: 'space-var-set',
      description: '--space-md is set on :root from the token.',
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
    xp: 200,
    badge: 'Pipeline-Wright',
    spellbookEntry: {
      title: 'Tokens are inert without a translator',
      summary:
        'Production pipelines (Style Dictionary, Theo, Cobalt) read tokens.json and emit platform-native artifacts: CSS custom properties, Sass maps, Swift constants, Android resources. The core algorithm is the same one you wrote: walk the tree, find $value-bearing nodes, transform path → name, emit. Real builds also resolve aliases and run platform-specific value transforms (e.g. `200ms` → `0.2` for iOS).',
      snippet: `function applyTokensToRoot(tokens) {
  const root = document.documentElement;
  (function walk(node, path) {
    if (node && typeof node === 'object' && '$value' in node) {
      root.style.setProperty('--' + path.join('-'), node.$value);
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
