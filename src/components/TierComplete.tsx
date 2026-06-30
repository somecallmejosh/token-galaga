import { useEffect, useMemo, useRef } from 'react';
import type { Level } from '~/levels/types';

type Tier = 'beginner' | 'intermediate' | 'expert';

type Props = {
  tier: Tier;
  levels: Level[];
  /** Sequential next sector (first level of the next arc), if any. */
  nextHref: string | null;
  onClose: () => void;
};

const CONFIG: Record<
  Tier,
  {
    rank: string;
    eyebrow: string;
    name: string;
    headline: string;
    flavor: string;
    cta: string;
    particles: number;
    finale: boolean;
  }
> = {
  beginner: {
    rank: 'I',
    eyebrow: '// ARC I CLEARED',
    name: 'BEGINNER ARC',
    headline: 'ARC CLEARED',
    flavor: 'The fundamentals are yours. Naming, groups, and the registry: secured.',
    cta: 'Chart the next arc',
    particles: 30,
    finale: false,
  },
  intermediate: {
    rank: 'II',
    eyebrow: '// ARC II CLEARED',
    name: 'INTERMEDIATE ARC',
    headline: 'ARC CLEARED',
    flavor: 'Types, composites, and the build pipeline bent to your will.',
    cta: 'Chart the next arc',
    particles: 48,
    finale: false,
  },
  expert: {
    rank: 'III',
    eyebrow: '// FINAL TRANSMISSION',
    name: 'THE TOKEN BELT',
    headline: 'GAME CLEAR',
    flavor: 'Every sector cleared. The whole belt is yours, Ace.',
    cta: 'Return to star chart',
    particles: 96,
    finale: true,
  },
};

// Deterministic-ish spread so particles fan out evenly but feel organic.
function buildParticles(n: number, finale: boolean) {
  const colors = finale
    ? ['#ff5fbf', '#2dd4ff', '#ffe35a', '#34e389', '#ffffff']
    : ['var(--tier-c)', 'var(--tier-c)', '#ffffff', '#ffe35a'];
  return Array.from({ length: n }, (_, i) => {
    const ang = (i / n) * Math.PI * 2 + Math.random() * 0.5;
    const dist = 120 + Math.random() * (finale ? 460 : 280);
    return {
      tx: Math.cos(ang) * dist,
      ty: Math.sin(ang) * dist - (finale ? 60 : 30),
      rot: Math.round((Math.random() - 0.5) * 720),
      size: 5 + Math.round(Math.random() * (finale ? 8 : 5)),
      delay: finale ? Math.round(Math.random() * 700) : Math.round(Math.random() * 250),
      dur: 1300 + Math.round(Math.random() * (finale ? 1400 : 700)),
      color: colors[i % colors.length],
    };
  });
}

export function TierComplete({ tier, levels, nextHref, onClose }: Props) {
  const cfg = CONFIG[tier];
  const primaryRef = useRef<HTMLAnchorElement>(null);

  const stats = useMemo(() => {
    const arc = levels.filter((l) => l.tier === tier);
    const arcXp = arc.reduce((s, l) => s + (l.rewards?.xp ?? 0), 0);
    const totalXp = levels.reduce((s, l) => s + (l.rewards?.xp ?? 0), 0);
    return {
      arcSectors: arc.length,
      arcXp,
      totalSectors: levels.length,
      totalXp,
    };
  }, [levels, tier]);

  const particles = useMemo(() => buildParticles(cfg.particles, cfg.finale), [cfg]);

  // Esc to close, lock background scroll, focus the primary action.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    primaryRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const primaryHref = cfg.finale ? '/' : nextHref ?? '/';

  return (
    <div
      className="tier-clear"
      data-tier={tier}
      data-finale={cfg.finale ? 'true' : 'false'}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tier-clear-title"
    >
      <button
        type="button"
        className="tier-clear__backdrop"
        aria-label="Dismiss"
        onClick={onClose}
        tabIndex={-1}
      />

      <div className="tier-clear__fx" aria-hidden="true">
        <span className="tier-clear__rays" />
        <span className="tier-clear__flash" />
        <span className="tier-clear__particles">
          {particles.map((p, i) => (
            <span
              key={i}
              className="tier-clear__p"
              style={
                {
                  '--tx': `${p.tx}px`,
                  '--ty': `${p.ty}px`,
                  '--rot': `${p.rot}deg`,
                  '--sz': `${p.size}px`,
                  '--d': `${p.delay}ms`,
                  '--dur': `${p.dur}ms`,
                  background: p.color,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
        {cfg.finale && (
          <svg className="tier-clear__ship" viewBox="0 0 60 60" aria-hidden="true">
            <g fill="#aaeeff">
              <rect x="28" y="6" width="4" height="4" />
              <rect x="24" y="10" width="12" height="4" />
              <rect x="20" y="14" width="20" height="4" />
              <rect x="16" y="18" width="28" height="6" />
              <rect x="12" y="24" width="36" height="4" />
              <rect x="8" y="28" width="16" height="6" />
              <rect x="36" y="28" width="16" height="6" />
              <rect x="20" y="34" width="20" height="4" />
            </g>
            <g fill="#ffe35a">
              <rect x="22" y="42" width="4" height="6" />
              <rect x="34" y="42" width="4" height="6" />
            </g>
          </svg>
        )}
      </div>

      <div className="tier-clear__panel" role="document">
        <p className="tier-clear__eyebrow">{cfg.eyebrow}</p>

        <div className="tier-clear__seal" aria-hidden="true">
          <span className="tier-clear__seal-rank">{cfg.rank}</span>
        </div>

        <h2 id="tier-clear-title" className="tier-clear__title">
          {cfg.headline}
        </h2>
        <p className="tier-clear__name">{cfg.name}</p>
        {cfg.finale && <p className="tier-clear__ace">★ ACE PILOT ★</p>}

        <p className="tier-clear__flavor">{cfg.flavor}</p>

        <dl className="tier-clear__stats">
          <div>
            <dt>{cfg.finale ? 'SECTORS' : 'ARC SECTORS'}</dt>
            <dd>{cfg.finale ? stats.totalSectors : stats.arcSectors}</dd>
          </div>
          <div>
            <dt>{cfg.finale ? 'TOTAL XP' : 'ARC XP'}</dt>
            <dd>+{cfg.finale ? stats.totalXp : stats.arcXp}</dd>
          </div>
          <div>
            <dt>ARC</dt>
            <dd>{cfg.rank} / III</dd>
          </div>
        </dl>

        <div className="tier-clear__actions">
          <a ref={primaryRef} className="btn btn--gilt" href={primaryHref}>
            <span className="btn-arrow">▶</span>
            <span>{cfg.cta}</span>
          </a>
          {cfg.finale ? (
            <a className="btn btn--ghost" href="/spellbook">
              <span>View pilot log</span>
            </a>
          ) : (
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              <span>Keep flying</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
