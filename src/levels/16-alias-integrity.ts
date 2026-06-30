import type { Level } from './types';

export const aliasIntegrity: Level = {
  id: 'alias-integrity',
  number: 16,
  tier: 'expert',
  title: 'The Alias Integrity Validator',
  concept: 'Detecting dangling & circular aliases',
  npc: {
    name: 'Lyra Keeper of Gates',
    portraitIcon: 'key',
    dialogue: [
      "Aliases are gates between tokens. A broken gate locks the whole build. Two breaks are fatal.",
      "A DANGLING alias points at a path that does not exist. A CIRCULAR alias chain loops back on itself - a → b → a - and resolves forever.",
      "This file hides both. Write the validator: walk every token, follow each alias chain with a visited set, and tally the faults.",
      "Write the dangling count into #dangling-count and the circular count into #circular-count. One healthy alias must NOT be flagged.",
    ],
  },
  starter: {
    tokens: `{
  "color": {
    "$type": "color",
    "good":  { "$value": { "colorSpace": "srgb", "components": [0.176, 0.831, 1], "hex": "#2dd4ff" } },
    "ref":   { "$value": "{color.good}" },
    "ghost": { "$value": "{color.missing}" },
    "loopA": { "$value": "{color.loopB}" },
    "loopB": { "$value": "{color.loopA}" }
  }
}
`,
    html: `<h2>Alias Integrity Report</h2>
<p>Dangling aliases: <span id="dangling-count">?</span></p>
<p>Tokens in a cycle: <span id="circular-count">?</span></p>`,
    js: `// window.__tokens holds the parsed tokens.
// Classify every token whose $value is an alias "{...}":
//   DANGLING  -> the referenced path does not exist (or is a group)
//   CIRCULAR  -> following the chain revisits a path already seen
// Then write the two counts into the spans.

function nodeAt(root, path) {
  return path.split('.').reduce(function (n, k) { return n == null ? undefined : n[k]; }, root);
}
function isToken(n) { return n && typeof n === 'object' && '$value' in n; }
function aliasTarget(v) {
  if (typeof v !== 'string') return null;
  var m = v.trim().match(/^\\{([^{}]+)\\}$/);
  return m ? m[1].trim() : null;
}

// Collect every token's path.
var paths = [];
(function walk(node, prefix) {
  for (var k in node) {
    if (k.charAt(0) === '$') continue;
    var child = node[k];
    var p = prefix ? prefix + '.' + k : k;
    if (isToken(child)) paths.push(p);
    else if (child && typeof child === 'object') walk(child, p);
  }
})(window.__tokens, '');

var dangling = 0, circular = 0;

paths.forEach(function (start) {
  // TODO: follow the alias chain starting at \`start\`.
  // Keep a \`seen\` set of paths visited THIS chain.
  // - If the next path is missing or not a token => dangling++ and stop.
  // - If the next path is already in \`seen\` => circular++ and stop.
  // - If the value is not an alias => the chain is healthy; stop.
  // Count each starting token at most once.
});

document.getElementById('dangling-count').textContent = String(dangling);
document.getElementById('circular-count').textContent = String(circular);
`,
  },
  hint: 'For each start path, loop: get the node, read its $value, compute aliasTarget(). If no alias → healthy, break. Add the current path to `seen`. If the target is missing/not a token → dangling++, break. If the target is in `seen` → circular++, break. Otherwise set current = target and continue. Expected: 1 dangling (ghost), 2 circular (loopA, loopB).',
  tests: [
    {
      kind: 'tokenJsonValid',
      id: 'json-valid',
      description: 'tokens.json parses as JSON.',
    },
    {
      kind: 'textMatches',
      id: 'dangling-is-1',
      description: 'Exactly one dangling alias is reported.',
      selector: '#dangling-count',
      pattern: '^\\s*1\\s*$',
    },
    {
      kind: 'textMatches',
      id: 'circular-is-2',
      description: 'Two tokens are reported as part of a cycle.',
      selector: '#circular-count',
      pattern: '^\\s*2\\s*$',
    },
  ],
  rewards: {
    xp: 240,
    badge: 'Gatekeeper',
    spellbookEntry: {
      title: 'Resolve with a visited set',
      summary:
        'Alias resolution is graph traversal, and graphs have two failure modes: edges to nowhere (dangling) and cycles (infinite resolution). Every robust resolver carries a per-chain visited set: revisiting a node means a cycle; a missing target means a dangling reference. Real tools (Style Dictionary, etc.) fail the build on either. The same loop powers value resolution and validation.',
      snippet: `paths.forEach(function (start) {
  var seen = {}, cur = start;
  while (true) {
    var node = nodeAt(tokens, cur);
    if (!isToken(node)) { dangling++; break; }
    var t = aliasTarget(node.$value);
    if (!t) break;                 // healthy literal
    if (seen[cur]) { circular++; break; }
    seen[cur] = true;
    cur = t;
  }
});`,
    },
  },
};
