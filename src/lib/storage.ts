import type { LabelStat, StatsMap } from "../data/types";

const STATS_KEY = "hct358-imaging-v1";
const PROGRESS_KEY = "hct358-imaging-progress-v1";

type ProgressMap = Record<string, string[]>;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota or private-mode failures should not crash the study UI.
  }
}

export function statKey(scanId: string, labelId: string): string {
  return `${scanId}:${labelId}`;
}

export function loadStats(): StatsMap {
  const parsed = readJson<StatsMap>(STATS_KEY, {});
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
}

export function saveStats(stats: StatsMap): void {
  writeJson(STATS_KEY, stats);
}

function loadProgress(): ProgressMap {
  const parsed = readJson<ProgressMap>(PROGRESS_KEY, {});
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
}

function saveProgress(progress: ProgressMap): void {
  writeJson(PROGRESS_KEY, progress);
}

export function loadRevealedIds(scanId: string): string[] {
  const ids = loadProgress()[scanId];
  return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
}

export function saveRevealedIds(scanId: string, ids: Iterable<string>): void {
  const progress = loadProgress();
  progress[scanId] = [...new Set(ids)];
  saveProgress(progress);
}

export function clearRevealedIds(scanId: string): void {
  const progress = loadProgress();
  delete progress[scanId];
  saveProgress(progress);
}

export function restoreRevealedSet(scanId: string, labelIds: string[]): Set<string> {
  const allowed = new Set(labelIds);
  return new Set(loadRevealedIds(scanId).filter((id) => allowed.has(id)));
}

export function firstUnrevealedIndex(labelIds: string[], revealed: Set<string>): number {
  const at = labelIds.findIndex((id) => !revealed.has(id));
  return at >= 0 ? at : 0;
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
