/*
 * sandbox-runtime.ts
 *
 * Builds the HTML document that runs inside the preview iframe.
 *
 * The document includes:
 *   - The player's HTML, CSS, and JS
 *   - Optional tokens.json parsed onto window.__tokens
 *   - axe-core (loaded from CDN with a local fallback hook)
 *   - A small runtime that listens for postMessage({type:'runTests',tests})
 *     and replies with postMessage({type:'testResults',results})
 *
 * The runtime is embedded as a string so it can run inside the iframe
 * without needing module resolution.
 */

import type { StarterCode } from '~/levels/types';

const AXE_CDN = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js';

// The runtime body — runs inside the iframe.
// IMPORTANT: this file is shipped as-is into srcdoc. Keep it ES2019-friendly,
// no imports, no TS-only syntax.
const RUNTIME_SCRIPT = `
(function () {
  // ---------- contrast math (WCAG 2.1) ----------
  function parseColor(str) {
    var ctx = document.createElement('canvas').getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillStyle = str;
    var computed = ctx.fillStyle; // canvas normalizes to #rrggbb or rgba(...)
    if (computed[0] === '#') {
      var n = parseInt(computed.slice(1), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
    }
    var m = computed.match(/rgba?\\(([^)]+)\\)/);
    if (!m) return [0, 0, 0, 1];
    var parts = m[1].split(',').map(function (p) { return parseFloat(p.trim()); });
    return [parts[0], parts[1], parts[2], parts[3] == null ? 1 : parts[3]];
  }
  function relLum(rgb) {
    var srgb = rgb.slice(0, 3).map(function (v) {
      v = v / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
  }
  function contrastRatio(fg, bg) {
    var l1 = relLum(fg), l2 = relLum(bg);
    var hi = Math.max(l1, l2), lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }
  function effectiveBg(el) {
    var node = el;
    while (node && node !== document.documentElement) {
      var bg = getComputedStyle(node).backgroundColor;
      var c = parseColor(bg);
      if (c[3] > 0) return c;
      node = node.parentElement;
    }
    return [255, 255, 255, 1];
  }

  // ---------- assertion handlers ----------
  function getEl(selector) {
    try { return document.querySelector(selector); } catch (e) { return null; }
  }

  // ---------- W3C Design Tokens helpers ----------
  // A "token" is an object that has a $value. Anything else with nested objects
  // is a "group". Group-level $type cascades to descendants that omit $type.
  function isToken(node) {
    return node && typeof node === 'object' && Object.prototype.hasOwnProperty.call(node, '$value');
  }
  function getNodeAtPath(root, path) {
    if (!root || typeof root !== 'object') return undefined;
    var parts = path.split('.');
    var node = root;
    for (var i = 0; i < parts.length; i++) {
      if (!node || typeof node !== 'object') return undefined;
      node = node[parts[i]];
    }
    return node;
  }
  function getInheritedType(root, path) {
    var parts = path.split('.');
    // walk ancestors, longest-prefix wins for closest ancestor
    var node = root;
    var inherited;
    for (var i = 0; i < parts.length; i++) {
      if (!node || typeof node !== 'object') break;
      if (typeof node.$type === 'string') inherited = node.$type;
      node = node[parts[i]];
    }
    if (node && typeof node.$type === 'string') return node.$type;
    return inherited;
  }
  // Resolve { ... } alias references. Returns { ok, value, error }.
  function resolveTokenValue(root, path) {
    var seen = {};
    var current = path;
    var hops = 0;
    while (true) {
      if (hops++ > 16) return { ok: false, error: 'Alias chain too long (possible cycle) at ' + current };
      if (seen[current]) return { ok: false, error: 'Alias cycle detected at ' + current };
      seen[current] = true;
      var node = getNodeAtPath(root, current);
      if (node === undefined) return { ok: false, error: 'Path not found: ' + current };
      if (!isToken(node)) return { ok: false, error: 'Path is a group, not a token: ' + current };
      var v = node.$value;
      if (typeof v === 'string') {
        var trimmed = v.trim();
        var m = trimmed.match(/^\\{([^{}]+)\\}$/);
        if (m) { current = m[1].trim(); continue; }
        return { ok: true, value: v };
      }
      // non-string $value (composite, number, etc.) — return as-is
      return { ok: true, value: v };
    }
  }
  function matchExpected(actual, expected) {
    if (typeof expected === 'string') return actual === expected;
    if (expected && expected.regex) return new RegExp(expected.regex).test(String(actual));
    if (expected && expected.oneOf) return expected.oneOf.indexOf(actual) !== -1;
    return false;
  }
  function describeExpected(expected) {
    if (typeof expected === 'string') return JSON.stringify(expected);
    if (expected && expected.regex) return '/' + expected.regex + '/';
    if (expected && expected.oneOf) return 'one of ' + JSON.stringify(expected.oneOf);
    return String(expected);
  }

  var handlers = {
    selectorExists: function (a) {
      var el = getEl(a.selector);
      return { passed: !!el, detail: el ? '' : 'No element matched ' + a.selector };
    },
    tagName: function (a) {
      var el = getEl(a.selector);
      if (!el) return { passed: false, detail: 'No element matched ' + a.selector };
      var ok = el.tagName === a.expected.toUpperCase();
      return { passed: ok, detail: ok ? '' : 'Found <' + el.tagName.toLowerCase() + '>, expected <' + a.expected.toLowerCase() + '>' };
    },
    notTagName: function (a) {
      var el = getEl(a.selector);
      if (!el) return { passed: true };
      var ok = el.tagName !== a.forbidden.toUpperCase();
      return { passed: ok, detail: ok ? '' : 'Element should not be <' + a.forbidden.toLowerCase() + '>' };
    },
    computedStyle: function (a) {
      var el = getEl(a.selector);
      if (!el) return { passed: false, detail: 'No element matched ' + a.selector };
      if (a.whenFocused && typeof el.focus === 'function') {
        try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
      }
      var actual = getComputedStyle(el).getPropertyValue(a.property).trim();
      var ok = matchExpected(actual, a.expected);
      return { passed: ok, detail: ok ? '' : a.property + ' is "' + actual + '" (expected ' + describeExpected(a.expected) + ')' };
    },
    contrast: function (a) {
      var el = getEl(a.selector);
      if (!el) return { passed: false, detail: 'No element matched ' + a.selector };
      var fg = parseColor(getComputedStyle(el).color);
      var bg = effectiveBg(el);
      var ratio = contrastRatio(fg, bg);
      var ok = ratio >= a.min;
      return {
        passed: ok,
        detail: 'Contrast ratio: ' + ratio.toFixed(2) + ':1 (need ' + a.min + ':1)',
      };
    },
    hasAttribute: function (a) {
      var el = getEl(a.selector);
      if (!el) return { passed: false, detail: 'No element matched ' + a.selector };
      if (!el.hasAttribute(a.attr)) return { passed: false, detail: 'Missing attribute ' + a.attr };
      if (a.value != null && el.getAttribute(a.attr) !== a.value) {
        return { passed: false, detail: a.attr + '="' + el.getAttribute(a.attr) + '", expected "' + a.value + '"' };
      }
      return { passed: true };
    },
    keyboardReachable: function (a) {
      var el = getEl(a.selector);
      if (!el) return { passed: false, detail: 'No element matched ' + a.selector };
      var ti = el.getAttribute('tabindex');
      if (ti != null && parseInt(ti, 10) < 0) {
        return { passed: false, detail: 'Element has tabindex="' + ti + '"' };
      }
      var nativelyFocusable = ['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'].indexOf(el.tagName) !== -1;
      if (el.tagName === 'A' && !el.hasAttribute('href')) {
        return { passed: false, detail: '<a> needs an href to be focusable' };
      }
      if (nativelyFocusable || (ti != null && parseInt(ti, 10) >= 0)) {
        return { passed: true };
      }
      return { passed: false, detail: '<' + el.tagName.toLowerCase() + '> is not focusable. Use a real interactive element or add tabindex="0".' };
    },
    textMatches: function (a) {
      var el = getEl(a.selector);
      if (!el) return { passed: false, detail: 'No element matched ' + a.selector };
      var ok = new RegExp(a.pattern).test(el.textContent || '');
      return { passed: ok, detail: ok ? '' : 'Text was: "' + (el.textContent || '').slice(0, 60) + '"' };
    },
    axe: function (a) {
      // handled async in run loop
      return null;
    },

    // ---------- W3C Design Tokens assertions ----------
    tokenJsonValid: function () {
      var err = window.__tokensError;
      if (err) return { passed: false, detail: 'tokens.json could not be parsed: ' + err };
      if (!window.__tokens || typeof window.__tokens !== 'object') {
        return { passed: false, detail: 'tokens.json did not produce an object.' };
      }
      return { passed: true };
    },
    tokenHasPath: function (a) {
      if (!window.__tokens) return { passed: false, detail: 'tokens.json is missing or invalid.' };
      var node = getNodeAtPath(window.__tokens, a.path);
      if (node === undefined) return { passed: false, detail: 'Path not found: ' + a.path };
      if (!isToken(node)) return { passed: false, detail: 'Path "' + a.path + '" is a group, not a token (no $value).' };
      return { passed: true };
    },
    tokenFieldEquals: function (a) {
      if (!window.__tokens) return { passed: false, detail: 'tokens.json is missing or invalid.' };
      var node = getNodeAtPath(window.__tokens, a.path);
      if (node === undefined || typeof node !== 'object') return { passed: false, detail: 'Path not found: ' + a.path };
      var actual = node[a.field];
      if (actual === undefined) return { passed: false, detail: a.path + ' has no ' + a.field };
      var ok = matchExpected(typeof actual === 'string' ? actual : JSON.stringify(actual), a.expected);
      return { passed: ok, detail: ok ? '' : a.path + '.' + a.field + ' is ' + JSON.stringify(actual) + ' (expected ' + describeExpected(a.expected) + ')' };
    },
    tokenTypeMatches: function (a) {
      if (!window.__tokens) return { passed: false, detail: 'tokens.json is missing or invalid.' };
      var node = getNodeAtPath(window.__tokens, a.path);
      if (node === undefined) return { passed: false, detail: 'Path not found: ' + a.path };
      if (!isToken(node)) return { passed: false, detail: 'Path "' + a.path + '" is a group, not a token.' };
      var t = getInheritedType(window.__tokens, a.path);
      if (!t) return { passed: false, detail: a.path + ' has no $type (declare it on the token or an ancestor group).' };
      var ok = t === a.expected;
      return { passed: ok, detail: ok ? '' : a.path + ' resolved $type "' + t + '", expected "' + a.expected + '"' };
    },
    tokenAliasResolves: function (a) {
      if (!window.__tokens) return { passed: false, detail: 'tokens.json is missing or invalid.' };
      var r = resolveTokenValue(window.__tokens, a.path);
      if (!r.ok) return { passed: false, detail: r.error };
      var actualStr = typeof r.value === 'string' ? r.value : JSON.stringify(r.value);
      var ok = matchExpected(actualStr, a.expectedResolved);
      return { passed: ok, detail: ok ? '' : 'Resolved value was ' + JSON.stringify(r.value) + ' (expected ' + describeExpected(a.expectedResolved) + ')' };
    },
    cssVarFromToken: function (a) {
      var el = getEl(a.selector);
      if (!el) return { passed: false, detail: 'No element matched ' + a.selector };
      var actual = getComputedStyle(el).getPropertyValue(a.cssVar).trim();
      if (!actual) return { passed: false, detail: 'Custom property ' + a.cssVar + ' is not set on ' + a.selector };
      var ok = matchExpected(actual, a.expected);
      return { passed: ok, detail: ok ? '' : a.cssVar + ' is "' + actual + '" (expected ' + describeExpected(a.expected) + ')' };
    },
  };

  function runAxe(rules) {
    if (typeof window.axe === 'undefined') {
      return Promise.resolve({ passed: false, detail: 'axe-core failed to load' });
    }
    var opts = rules ? { runOnly: { type: 'rule', values: rules } } : {};
    return window.axe.run(document, opts).then(function (res) {
      if (res.violations.length === 0) return { passed: true };
      var first = res.violations[0];
      return {
        passed: false,
        detail: first.id + ': ' + first.help + ' (' + first.nodes.length + ' element' + (first.nodes.length === 1 ? '' : 's') + ')',
      };
    }).catch(function (e) {
      return { passed: false, detail: 'axe error: ' + (e && e.message || String(e)) };
    });
  }

  function runOne(a) {
    if (a.kind === 'axe') return runAxe(a.rules);
    var h = handlers[a.kind];
    if (!h) return Promise.resolve({ passed: false, detail: 'Unknown assertion kind: ' + a.kind });
    try {
      return Promise.resolve(h(a));
    } catch (e) {
      return Promise.resolve({ passed: false, detail: 'Error: ' + (e && e.message || String(e)) });
    }
  }

  function runAll(tests) {
    return Promise.all(tests.map(function (t) {
      return runOne(t).then(function (r) {
        return { id: t.id, description: t.description, passed: r.passed, detail: r.detail || '' };
      });
    }));
  }

  window.addEventListener('message', function (ev) {
    var data = ev.data;
    if (!data || data.type !== 'runTests') return;
    var replyTo = ev.source;
    runAll(data.tests).then(function (results) {
      replyTo.postMessage({ type: 'testResults', requestId: data.requestId, results: results }, '*');
    });
  });

  // catch user JS errors and surface them
  window.addEventListener('error', function (ev) {
    parent.postMessage({ type: 'sandboxError', message: ev.message }, '*');
  });

  // Tell host the sandbox is ready
  parent.postMessage({ type: 'sandboxReady' }, '*');
})();
`;

// Embed the player's tokens.json (if any) as a string literal that the
// sandbox parses. Failures land on window.__tokensError so the
// tokenJsonValid assertion can surface them.
function escapeForScript(s: string): string {
  return s.replace(/<\/script/gi, '<\\/script');
}

export function buildSandboxDoc(code: StarterCode): string {
  const html = code.html ?? '';
  const css = code.css ?? '';
  const js = code.js ?? '';
  const tokens = code.tokens;

  const tokensBootstrap = tokens != null
    ? `<script>
(function () {
  var raw = ${JSON.stringify(escapeForScript(tokens))};
  window.__tokensRaw = raw;
  try {
    window.__tokens = JSON.parse(raw);
  } catch (e) {
    window.__tokens = null;
    window.__tokensError = (e && e.message) || String(e);
  }
})();
</script>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Sandbox</title>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" />
  <style>
    /* ==== Token Adventure default viewport theme ==== */
    /* User CSS follows and can override anything below. */
    :root {
      color-scheme: dark;
      --ta-ink:      #050516;
      --ta-fg:       #ffffff;
      --ta-soft:     #d8eaff;
      --ta-muted:    #6b8ab0;
      --ta-cyan:     #2dd4ff;
      --ta-yellow:   #ffe35a;
      --ta-red:      #ff3a3a;
      --ta-magenta:  #ff5fbf;
      --ta-green:    #34e389;
      --ta-rule:     rgba(45, 212, 255, 0.25);
    }
    html, body {
      margin: 0;
      padding: 0;
      font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: var(--ta-fg);
      background-color: var(--ta-ink);
      background-image:
        radial-gradient(at 18% 12%, rgba(45, 212, 255, 0.10), transparent 55%),
        radial-gradient(at 82% 88%, rgba(255, 95, 191, 0.07), transparent 55%),
        radial-gradient(1px 1px at 12% 18%, rgba(255,255,255,0.65), transparent 50%),
        radial-gradient(1px 1px at 78% 32%, rgba(255,255,255,0.5), transparent 50%),
        radial-gradient(1px 1px at 28% 62%, rgba(45,212,255,0.7), transparent 50%),
        radial-gradient(1px 1px at 88% 78%, rgba(255,255,255,0.4), transparent 50%),
        radial-gradient(1px 1px at 44% 84%, rgba(255,227,90,0.55), transparent 50%),
        radial-gradient(1px 1px at 64% 14%, rgba(255,95,191,0.55), transparent 50%);
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
    }
    body {
      padding: 24px;
      position: relative;
      isolation: isolate;
    }
    /* CRT scanlines on the sandbox surface */
    body::before {
      content: '';
      position: fixed; inset: 0; pointer-events: none; z-index: -1;
      background: repeating-linear-gradient(180deg, transparent 0 2px, rgba(255,255,255,0.025) 2px 3px);
    }
    h1, h2, h3, h4 { font-family: 'Press Start 2P', 'Space Grotesk', sans-serif; letter-spacing: 0.04em; line-height: 1.15; }
    p { line-height: 1.55; color: var(--ta-soft); }
    a { color: var(--ta-cyan); text-decoration-color: rgba(45,212,255,0.5); }
    a:hover { color: #5ee2ff; }
    code, pre, kbd { font-family: 'JetBrains Mono', ui-monospace, monospace; }
    button, input, select, textarea { font-family: inherit; }
    button {
      background: rgba(45, 212, 255, 0.08);
      color: var(--ta-cyan);
      border: 2px solid rgba(45, 212, 255, 0.55);
      border-radius: 4px;
      padding: 8px 16px;
      font-family: 'Press Start 2P', monospace;
      font-size: 11px;
      letter-spacing: 0.06em;
      cursor: pointer;
    }
    button:hover { background: var(--ta-cyan); color: var(--ta-ink); }
    input, textarea, select {
      background: rgba(0,0,0,0.4);
      color: var(--ta-fg);
      border: 1px solid var(--ta-rule);
      border-radius: 4px;
      padding: 8px 12px;
    }
    input:focus, textarea:focus, select:focus {
      outline: 2px solid var(--ta-yellow);
      outline-offset: 2px;
    }
    /* ==== user CSS ==== */
${css}
  </style>
</head>
<body>
${html}
${tokensBootstrap}
<script src="${AXE_CDN}" crossorigin="anonymous"></script>
<script>
try {
${js}
} catch (e) {
  parent.postMessage({ type: 'sandboxError', message: 'JS error: ' + (e && e.message || e) }, '*');
}
</script>
<script>
${RUNTIME_SCRIPT}
</script>
</body>
</html>`;
}
