import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { useMemo, useState } from 'react';

export type EditorTab = 'html' | 'css' | 'js' | 'tokens';

type Props = {
  values: { html: string; css: string; js: string; tokens: string };
  onChange: (tab: EditorTab, value: string) => void;
  enabledTabs: EditorTab[];
};

const EXT = {
  html: () => html(),
  css: () => css(),
  js: () => javascript(),
  // No dedicated JSON grammar installed; the JS grammar handles JSON well enough.
  tokens: () => javascript({ jsx: false }),
};

const LABEL: Record<EditorTab, string> = {
  html: 'HTML',
  css: 'CSS',
  js: 'JS',
  tokens: 'tokens.json',
};

export function CodeEditor({ values, onChange, enabledTabs }: Props) {
  const [active, setActive] = useState<EditorTab>(enabledTabs[0]);
  const extensions = useMemo(() => [EXT[active]()], [active]);

  return (
    <section className="frame editor" aria-label="Code workshop">
      <header className="frame__head">
        <span className="frame__title">▶ CODE CONSOLE</span>
        <div role="tablist" aria-label="Code panels" className="editor__tabs">
          {enabledTabs.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active === t}
              aria-controls={`editor-panel-${t}`}
              id={`editor-tab-${t}`}
              tabIndex={active === t ? 0 : -1}
              className="editor__tab"
              onClick={() => setActive(t)}
            >
              {LABEL[t]}
            </button>
          ))}
        </div>
      </header>
      <div
        role="tabpanel"
        id={`editor-panel-${active}`}
        aria-labelledby={`editor-tab-${active}`}
        className="editor__panel"
      >
        <CodeMirror
          value={values[active]}
          height="100%"
          theme="dark"
          extensions={extensions}
          onChange={(v) => onChange(active, v)}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: true,
            foldGutter: false,
          }}
          style={{ height: '100%', fontSize: '13.5px' }}
        />
      </div>
    </section>
  );
}
