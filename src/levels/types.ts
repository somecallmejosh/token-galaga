export type Assertion =
  | {
      kind: 'selectorExists';
      id: string;
      description: string;
      selector: string;
    }
  | {
      kind: 'tagName';
      id: string;
      description: string;
      selector: string;
      expected: string; // uppercase tag name, e.g. 'BUTTON'
    }
  | {
      kind: 'notTagName';
      id: string;
      description: string;
      selector: string;
      forbidden: string;
    }
  | {
      kind: 'computedStyle';
      id: string;
      description: string;
      selector: string;
      property: string;
      // Either an exact string match, regex (in /.../ form), or a list of acceptable values
      expected: string | { regex: string } | { oneOf: string[] };
      // When true, the runtime focuses the element first so :focus / :focus-visible styles apply.
      whenFocused?: boolean;
    }
  | {
      kind: 'contrast';
      id: string;
      description: string;
      selector: string;
      // 4.5 = AA normal, 3 = AA large, 7 = AAA
      min: number;
    }
  | {
      kind: 'hasAttribute';
      id: string;
      description: string;
      selector: string;
      attr: string;
      value?: string;
    }
  | {
      kind: 'axe';
      id: string;
      description: string;
      // restrict to a subset of rule ids, or undefined = all axe rules
      rules?: string[];
    }
  | {
      kind: 'keyboardReachable';
      id: string;
      description: string;
      selector: string;
    }
  | {
      kind: 'textMatches';
      id: string;
      description: string;
      selector: string;
      pattern: string; // regex source
    }
  // ---------- W3C Design Tokens Format assertions ----------
  // The player's tokens.json is parsed and exposed on window.__tokens
  // before tests run. These assertions inspect that object.
  | {
      kind: 'tokenJsonValid';
      id: string;
      description: string;
    }
  | {
      kind: 'tokenHasPath';
      id: string;
      description: string;
      // Dotted path to a token, e.g. "color.brand.primary"
      path: string;
    }
  | {
      kind: 'tokenFieldEquals';
      id: string;
      description: string;
      path: string;
      field: '$value' | '$type' | '$description';
      // Exact string match, regex, or oneOf list.
      expected: string | { regex: string } | { oneOf: string[] };
    }
  | {
      kind: 'tokenTypeMatches';
      id: string;
      description: string;
      path: string;
      // A W3C type, e.g. 'color', 'dimension', 'fontFamily', 'typography'.
      // If 'inherited', the type may come from an ancestor group.
      expected: string;
    }
  | {
      kind: 'tokenAliasResolves';
      id: string;
      description: string;
      path: string;
      // Final $value after all alias hops are followed.
      expectedResolved: string | { regex: string } | { oneOf: string[] };
    }
  | {
      kind: 'cssVarFromToken';
      id: string;
      description: string;
      selector: string;
      // The CSS custom property to read, including leading --.
      cssVar: string;
      expected: string | { regex: string } | { oneOf: string[] };
    };

export type AssertionResult = {
  id: string;
  description: string;
  passed: boolean;
  detail?: string;
};

export type StarterCode = {
  html?: string;
  css?: string;
  js?: string;
  // W3C Design Tokens Format JSON. When present, the sandbox parses it and
  // exposes the result on window.__tokens before tests run.
  tokens?: string;
};

import type { IconName } from '~/lib/icons';

export type Level = {
  id: string; // url slug
  number: number;
  title: string;
  tier: 'beginner' | 'intermediate' | 'expert';
  concept: string;
  npc: {
    name: string;
    portraitIcon: IconName;
    dialogue: string[];
  };
  starter: StarterCode;
  hint: string;
  tests: Assertion[];
  rewards: {
    xp: number;
    badge: string;
    spellbookEntry: {
      title: string;
      summary: string;
      snippet: string; // language-agnostic for now
    };
  };
};
