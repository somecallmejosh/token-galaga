/*
 * Progress is stored in localStorage as a single JSON blob
 * keyed by 'rudiment.progress.v1'.
 */

const STORAGE_KEY = 'rudiment.progress.v1';

export type Progress = {
  completed: Record<string, { completedAt: string; xp: number; badge: string }>;
  spellbook: Array<{
    levelId: string;
    title: string;
    summary: string;
    snippet: string;
  }>;
  totalXp: number;
  /** Tiers whose "arc cleared" celebration has already played (show once). */
  celebrated: Record<string, boolean>;
};

const empty = (): Progress => ({ completed: {}, spellbook: [], totalXp: 0, celebrated: {} });

export function loadProgress(): Progress {
  if (typeof localStorage === 'undefined') return empty();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

function save(p: Progress) {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

export function isCompleted(levelId: string): boolean {
  return !!loadProgress().completed[levelId];
}

export function markCompleted(
  levelId: string,
  reward: { xp: number; badge: string; spellbookEntry: { title: string; summary: string; snippet: string } },
): Progress {
  const p = loadProgress();
  if (!p.completed[levelId]) {
    p.completed[levelId] = {
      completedAt: new Date().toISOString(),
      xp: reward.xp,
      badge: reward.badge,
    };
    p.totalXp += reward.xp;
    p.spellbook.push({ levelId, ...reward.spellbookEntry });
  }
  save(p);
  return p;
}

/**
 * Mark a tier's celebration as played. Returns true only the first time it is
 * called for that tier, so the interstitial fires exactly once per tier.
 */
export function celebrateTierOnce(tier: string): boolean {
  const p = loadProgress();
  if (p.celebrated[tier]) return false;
  p.celebrated[tier] = true;
  save(p);
  return true;
}

export function resetProgress() {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY);
}
