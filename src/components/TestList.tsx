import type { Assertion, AssertionResult } from '~/levels/types';
import { Icon } from './Icon';
import type { IconName } from '~/lib/icons';

type Props = {
  tests: Assertion[];
  results: AssertionResult[] | null;
  running: boolean;
};

const STATUS_ICON: Record<'pass' | 'fail' | 'running' | 'idle', IconName> = {
  pass: 'check',
  fail: 'xmark',
  running: 'dots',
  idle: 'circle',
};

export function TestList({ tests, results, running }: Props) {
  return (
    <ul className="trial">
      {tests.map((t) => {
        const r = results?.find((x) => x.id === t.id);
        const status = running ? 'running' : r ? (r.passed ? 'pass' : 'fail') : 'idle';
        return (
          <li key={t.id} className={`trial__item trial__item--${status}`}>
            <span className="trial__icon" aria-hidden="true">
              <Icon name={STATUS_ICON[status]} size={18} />
            </span>
            <div className="trial__body">
              <div className="trial__desc">{t.description}</div>
              {r?.detail && !r.passed && <div className="trial__detail">{r.detail}</div>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
