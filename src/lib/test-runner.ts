import type { Assertion, AssertionResult } from '~/levels/types';

export type RunOutcome = {
  results: AssertionResult[];
  allPassed: boolean;
};

let nextRequestId = 0;

export function runTestsInSandbox(
  iframe: HTMLIFrameElement,
  tests: Assertion[],
  timeoutMs = 5000,
): Promise<RunOutcome> {
  return new Promise((resolve, reject) => {
    if (!iframe.contentWindow) {
      reject(new Error('Sandbox iframe has no contentWindow'));
      return;
    }
    const requestId = ++nextRequestId;
    const onMessage = (ev: MessageEvent) => {
      const data = ev.data;
      if (!data || data.type !== 'testResults' || data.requestId !== requestId) return;
      window.removeEventListener('message', onMessage);
      clearTimeout(timer);
      const results: AssertionResult[] = data.results;
      resolve({ results, allPassed: results.every((r) => r.passed) });
    };
    const timer = setTimeout(() => {
      window.removeEventListener('message', onMessage);
      reject(new Error('Test run timed out after ' + timeoutMs + 'ms'));
    }, timeoutMs);
    window.addEventListener('message', onMessage);
    iframe.contentWindow.postMessage({ type: 'runTests', requestId, tests }, '*');
  });
}
