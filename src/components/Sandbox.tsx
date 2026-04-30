import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import type { StarterCode } from '~/levels/types';
import { buildSandboxDoc } from '~/lib/sandbox-runtime';

export type SandboxHandle = {
  iframe: HTMLIFrameElement | null;
  reload: (code: StarterCode) => Promise<void>;
};

type Props = {
  initialCode: StarterCode;
};

/**
 * Renders the player's HTML/CSS/JS in a sandboxed iframe.
 *
 * Exposes a reload(code) method that swaps in fresh code and resolves
 * once the sandbox runtime has signalled it is ready to receive tests.
 */
export const Sandbox = forwardRef<SandboxHandle, Props>(function Sandbox(
  { initialCode },
  ref,
) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const pendingReadyRef = useRef<(() => void) | null>(null);
  const [error, setError] = useState<string | null>(null);

  useImperativeHandle(
    ref,
    () => ({
      iframe: iframeRef.current,
      reload: (code: StarterCode) =>
        new Promise<void>((resolve, reject) => {
          const ifr = iframeRef.current;
          if (!ifr) {
            reject(new Error('iframe not mounted'));
            return;
          }
          const timer = setTimeout(() => {
            pendingReadyRef.current = null;
            reject(new Error('Sandbox did not become ready in time'));
          }, 5000);
          pendingReadyRef.current = () => {
            clearTimeout(timer);
            resolve();
          };
          setError(null);
          ifr.srcdoc = buildSandboxDoc(code);
        }),
    }),
    [],
  );

  useEffect(() => {
    function onMessage(ev: MessageEvent) {
      const data = ev.data;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'sandboxReady') {
        const cb = pendingReadyRef.current;
        pendingReadyRef.current = null;
        cb?.();
      } else if (data.type === 'sandboxError') {
        setError(String(data.message));
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <section className="frame sandbox" aria-label="Live preview">
      <header className="frame__head">
        <span className="frame__title">▶ VIEWPORT</span>
        <span className="frame__title frame__title--muted">// LIVE SECTOR</span>
      </header>
      <div className="sandbox__stage">
        <iframe
          ref={iframeRef}
          title="Quest preview"
          srcDoc={buildSandboxDoc(initialCode)}
          sandbox="allow-scripts"
          className="sandbox__frame"
        />
      </div>
      {error && (
        <div role="alert" className="sandbox__error">
          {error}
        </div>
      )}
    </section>
  );
});
