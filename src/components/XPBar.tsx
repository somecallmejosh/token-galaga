type Props = {
  current: number;
  /** XP threshold for the next "rank". Purely cosmetic. */
  nextRankAt?: number;
  rankLabel?: string;
};

export function XPBar({ current, nextRankAt = 500, rankLabel = 'Apprentice' }: Props) {
  const pct = Math.min(100, Math.round((current / nextRankAt) * 100));
  return (
    <div className="xpbar" aria-label={`${current} experience points, ${rankLabel}`}>
      <div className="xpbar__label">
        <span>{rankLabel}</span>
        <span className="xpbar__count">
          {current} / {nextRankAt} XP
        </span>
      </div>
      <div
        className="xpbar__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={nextRankAt}
        aria-valuenow={current}
      >
        <div className="xpbar__fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
