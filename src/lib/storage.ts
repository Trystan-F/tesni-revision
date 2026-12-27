import type { LabelStat, StatsMap } from "../data/types";

const KEY = "hct358-imaging-v1";

export function statKey(scanId: string, labelId: string): string {
  return `${scanId}:${labelId}`;
}

export function loadStats(): StatsMap {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StatsMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveStats(stats: StatsMap): void {
  localStorage.setItem(KEY, JSON.stringify(stats));
}

export function emptyStat(): LabelStat {
  return { attempts: 0, correct: 0, streak: 0, lastSeen: 0 };
}

export function recordAttempt(
  stats: StatsMap,
  scanId: string,
  labelId: string,
  correct: boolean,
): StatsMap {
  const key = statKey(scanId, labelId);
  const prev = stats[key] ?? emptyStat();
  const next: LabelStat = {
    attempts: prev.attempts + 1,
    correct: prev.correct + (correct ? 1 : 0),
    streak: correct ? prev.streak + 1 : 0,
    lastSeen: Date.now(),
  };
  const updated = { ...stats, [key]: next };
  saveStats(updated);
  return updated;
}

export function isMastered(stat: LabelStat | undefined): boolean {
  return Boolean(stat && stat.streak >= 2);
}

export function creditOverride(stats: StatsMap, scanId: string, labelId: string): StatsMap {
  const key = statKey(scanId, labelId);
  const prev = stats[key] ?? emptyStat();
  const next: LabelStat = {
    attempts: Math.max(prev.attempts, 1),
    correct: prev.correct + 1,
    streak: Math.max(prev.streak, 1),
    lastSeen: Date.now(),
  };
  const updated = { ...stats, [key]: next };
  saveStats(updated);
  return updated;
}

export function masteryPercent(
  stats: StatsMap,
  scanId: string,
  labelIds: string[],
): number {
  if (!labelIds.length) return 0;
  const mastered = labelIds.filter((id) => isMastered(stats[statKey(scanId, id)])).length;
  return Math.round((mastered / labelIds.length) * 100);
}
