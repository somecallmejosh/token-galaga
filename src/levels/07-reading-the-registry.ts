import type { Level } from './types';

export const readingTheRegistry: Level = {
  id: 'reading-the-registry',
  number: 7,
  tier: 'beginner',
  title: 'Reading the Registry',
  concept: 'Consuming tokens - pick the right one',
  npc: {
    name: 'Ash the Tavern Keeper',
    portraitIcon: 'signpost',
    dialogue: [
      "Authoring tokens is half the craft. The other half is choosing the right one at the point of use.",
      "Our pipeline already emitted these as CSS custom properties. Some are RAW (--color-brand-500); some are SEMANTIC (--color-action, --color-danger).",
      "Always reach for the semantic one. It encodes intent AND an accessible pairing - `--color-action` is a contrast-safe shade, while raw brand cyan would fail on white text.",
      "Style the Confirm button with the action tokens, and the Delete button with the danger token. Use the variables, never the raw hexes.",
    ],
  },
  starter: {
    html: `<div class="card">
  <h2>Delete project?</h2>
  <p>This cannot be undone.</p>
  <button class="btn btn-primary">Confirm</button>
  <button class="btn btn-danger">Delete</button>
</div>`,
    css: `:root {
  /* Raw / global tier */
  --color-brand-500: #2dd4ff;
  /* Semantic tier - reach for these */
  --color-action:       #0b7285;
  --color-action-hover: #095a68;
  --color-on-action:    #ffffff;
  --color-danger:       #c92a2a;
  --color-surface:      #0b1020;
  --color-text:         #e8ecf5;
}

.card {
  background: var(--color-surface);
  color: var(--color-text);
  padding: 20px;
  border-radius: 8px;
  max-width: 320px;
}
.btn {
  border: none;
  padding: 10px 16px;
  border-radius: 6px;
  cursor: pointer;
  font: inherit;
}
.btn-primary {
  /* TODO: semantic action bg + on-action text - NOT the raw brand-500 */
  background: var(--color-brand-500);
  color: #050516;
}
.btn-danger {
  /* TODO: destructive - use the danger token with on-action (white) text */
  background: #888888;
  color: #050516;
}`,
  },
  hint: 'For `.btn-primary`: `background: var(--color-action); color: var(--color-on-action);`. For `.btn-danger`: `background: var(--color-danger); color: var(--color-on-action);`. The semantic tokens are chosen to pass contrast - the raw brand color would not.',
  tests: [
    {
      kind: 'computedStyle',
      id: 'primary-uses-action',
      description: 'Confirm button background resolves to the semantic action color.',
      selector: '.btn-primary',
      property: 'background-color',
      expected: 'rgb(11, 114, 133)',
    },
    {
      kind: 'computedStyle',
      id: 'primary-on-action-text',
      description: 'Confirm button text uses the on-action color (white).',
      selector: '.btn-primary',
      property: 'color',
      expected: 'rgb(255, 255, 255)',
    },
    {
      kind: 'computedStyle',
      id: 'danger-uses-danger',
      description: 'Delete button background resolves to the danger color.',
      selector: '.btn-danger',
      property: 'background-color',
      expected: 'rgb(201, 42, 42)',
    },
    {
      kind: 'contrast',
      id: 'primary-contrast',
      description: 'The Confirm button meets AA contrast (≥ 4.5:1) - proof the semantic choice was right.',
      selector: '.btn-primary',
      min: 4.5,
    },
  ],
  rewards: {
    xp: 130,
    badge: 'Token-Reader',
    spellbookEntry: {
      title: 'Consume intent, not raw values',
      summary:
        'A mature token system exposes tiers: raw/global values and semantic ones that name intent (action, danger, surface, on-action). At the point of use, always reach for the semantic token. It carries meaning that survives rebrands, and well-designed semantic tokens bake in accessible foreground/background pairings - so picking the right one is also an accessibility decision.',
      snippet: `.btn-primary {
  background: var(--color-action);
  color:      var(--color-on-action);
}
.btn-danger {
  background: var(--color-danger);
  color:      var(--color-on-action);
}`,
    },
  },
};
