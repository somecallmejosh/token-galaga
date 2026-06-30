import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AssertionResult, Level } from '~/levels/types';
import { CodeEditor, type EditorTab } from './CodeEditor';
import { Sandbox, type SandboxHandle } from './Sandbox';
import { TestList } from './TestList';
import { TierComplete } from './TierComplete';
import { runTestsInSandbox } from '~/lib/test-runner';
import { loadProgress, markCompleted, celebrateTierOnce } from '~/lib/progress';
import { levels } from '~/levels';

type Tier = 'beginner' | 'intermediate' | 'expert';

type Props = {
  level: Level;
  nextLevelHref: string | null;
};

export function LevelRunner({ level, nextLevelHref }: Props) {
  const enabledTabs = useMemo<EditorTab[]>(() => {
    const t: EditorTab[] = [];
    if (level.starter.tokens != null) t.push('tokens');
    if (level.starter.html != null) t.push('html');
    if (level.starter.css != null) t.push('css');
    if (level.starter.js != null) t.push('js');
    return t;
  }, [level.id]);

  const [values, setValues] = useState({
    html: level.starter.html ?? '',
    css: level.starter.css ?? '',
    js: level.starter.js ?? '',
    tokens: level.starter.tokens ?? '',
  });
  const [results, setResults] = useState<AssertionResult[] | null>(null);
  const [running, setRunning] = useState(false);
  const [, setFailedAttempts] = useState(0);
  const [hintShown, setHintShown] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [celebrateTier, setCelebrateTier] = useState<Tier | null>(null);
  const sandboxRef = useRef<SandboxHandle>(null);

  // restore completion state
  useEffect(() => {
    if (loadProgress().completed[level.id]) setCompleted(true);
  }, [level.id]);

  const handleChange = useCallback((tab: EditorTab, value: string) => {
    setValues((v) => ({ ...v, [tab]: value }));
  }, []);

  const handleRun = useCallback(async () => {
    if (running) return;
    setRunning(true);
    try {
      await sandboxRef.current?.reload({
        html: values.html,
        css: values.css,
        js: values.js,
        tokens: level.starter.tokens != null ? values.tokens : undefined,
      });
      const ifr = sandboxRef.current?.iframe;
      if (!ifr) throw new Error('no iframe');
      const out = await runTestsInSandbox(ifr, level.tests);
      setResults(out.results);
      if (out.allPassed) {
        if (!completed) {
          const p = markCompleted(level.id, level.rewards);
          // Did clearing this sector clear its whole difficulty arc? If so,
          // fire the arc-cleared interstitial (once per tier).
          const arcDone = levels
            .filter((l) => l.tier === level.tier)
            .every((l) => p.completed[l.id]);
          if (arcDone && celebrateTierOnce(level.tier)) {
            setCelebrateTier(level.tier as Tier);
          }
        }
        setCompleted(true);
      } else {
        setFailedAttempts((n) => {
          const next = n + 1;
          if (next >= 2) setHintShown(true);
          return next;
        });
      }
    } catch (e) {
      setResults([
        {
          id: 'runtime',
          description: 'Test runner error',
          passed: false,
          detail: e instanceof Error ? e.message : String(e),
        },
      ]);
    } finally {
      setRunning(false);
    }
  }, [completed, level.id, level.rewards, level.tests, running, values]);

  const handleReset = useCallback(() => {
    setValues({
      html: level.starter.html ?? '',
      css: level.starter.css ?? '',
      js: level.starter.js ?? '',
      tokens: level.starter.tokens ?? '',
    });
    setResults(null);
    setFailedAttempts(0);
    setHintShown(false);
  }, [level.id]);

  return (
    <section className="runner" aria-label="Flight deck">
      <div className="runner__workshop">
        <CodeEditor values={values} onChange={handleChange} enabledTabs={enabledTabs} />
        <Sandbox ref={sandboxRef} initialCode={level.starter} />
      </div>

      <div className="trial-section">
        <header className="runner__actions">
          <button
            type="button"
            className="btn btn--gilt"
            onClick={handleRun}
            disabled={running}
          >
            <span className="btn-arrow">▶</span>
            <span>{running ? 'ENGAGING…' : 'ENGAGE'}</span>
          </button>
          <button type="button" className="btn btn--danger" onClick={handleReset}>
            ABORT · RESET
          </button>
          <span style={{ flex: 1 }} />
          <span className="eyebrow">Diagnostics · {level.title}</span>
        </header>

        <TestList tests={level.tests} results={results} running={running} />

        {hintShown && !completed && (
          <details className="hint" open>
            <summary>▶ Wingman tip</summary>
            <p>{level.hint}</p>
          </details>
        )}

        {completed && (
          <div className="victory" role="status" aria-live="polite">
            <div className="victory__seal" aria-hidden="true">★</div>
            <p className="victory__subtitle">SECTOR CLEARED · {level.rewards.badge.toUpperCase()}</p>
            <h3>WAVE COMPLETE</h3>
            <p className="victory__lede">
              +{level.rewards.xp} XP · transmission from {level.npc.name} archived to your pilot log.
            </p>

            <div className="victory__spell">
              <p className="eyebrow">▶ INTEL · ADDED TO PILOT LOG</p>
              <h4>{level.rewards.spellbookEntry.title}</h4>
              <p>{level.rewards.spellbookEntry.summary}</p>
              <pre>
                <code>{level.rewards.spellbookEntry.snippet}</code>
              </pre>
            </div>

            <div className="victory__actions">
              {nextLevelHref ? (
                <a className="btn btn--gilt" href={nextLevelHref}>
                  <span className="btn-arrow">▶</span>
                  <span>NEXT&nbsp;SECTOR</span>
                </a>
              ) : (
                <a className="btn btn--gilt" href="/">
                  <span className="btn-arrow">▶</span>
                  <span>RETURN&nbsp;TO&nbsp;CHART</span>
                </a>
              )}
              <a className="btn btn--ghost" href="/spellbook">
                OPEN&nbsp;PILOT&nbsp;LOG
              </a>
            </div>
          </div>
        )}
      </div>

      {celebrateTier && (
        <TierComplete
          tier={celebrateTier}
          levels={levels}
          nextHref={nextLevelHref}
          onClose={() => setCelebrateTier(null)}
        />
      )}
    </section>
  );
}
