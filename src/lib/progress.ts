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
};

const empty = (): Progress => ({ completed: {}, spellbook: [], totalXp: 0 });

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

export function resetProgress() {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_KEY);
}
