export interface PracticeStat {
  attempts: number;
  correct: number;
  streak: number;
  lastSeen: number;
}

export type PracticeMap = Record<string, PracticeStat>;

const PRACTICE_KEY = "hct358-practice-v1";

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
    // Quota or private-mode failures should not crash revision.
  }
}

export function emptyPractice(): PracticeStat {
  return { attempts: 0, correct: 0, streak: 0, lastSeen: 0 };
}

export function loadPractice(): PracticeMap {
  const parsed = readJson<PracticeMap>(PRACTICE_KEY, {});
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
}

export function savePractice(stats: PracticeMap): void {
  writeJson(PRACTICE_KEY, stats);
}

export function recordPractice(id: string, correct: boolean): PracticeMap {
  const stats = loadPractice();
  const prev = stats[id] ?? emptyPractice();
  const next: PracticeStat = {
    attempts: prev.attempts + 1,
    correct: prev.correct + (correct ? 1 : 0),
    streak: correct ? prev.streak + 1 : 0,
    lastSeen: Date.now(),
  };
  const updated = { ...stats, [id]: next };
  savePractice(updated);
  return updated;
}

export function practiceWeight(stat: PracticeStat | undefined, now = Date.now()): number {
  const value = stat ?? emptyPractice();
  let weight = 1;
  if (value.attempts === 0) weight += 5;
  weight += Math.max(0, 3 - value.streak) * 1.4;
  if (value.attempts > 0) {
    weight += (1 - value.correct / value.attempts) * 5;
  }
  if (value.lastSeen) {
    weight += Math.min(3, (now - value.lastSeen) / 36e5 / 6);
  } else {
    weight += 2;
  }
  return weight;
}

export function pickWeighted<T>(
  items: T[],
  idOf: (item: T) => string,
  stats: PracticeMap = loadPractice(),
  random: () => number = Math.random,
): T | null {
  if (!items.length) return null;
  const weighted = items.map((item) => ({ item, weight: practiceWeight(stats[idOf(item)]) }));
  const total = weighted.reduce((sum, entry) => sum + entry.weight, 0);
  let ticket = random() * total;
  for (const entry of weighted) {
    ticket -= entry.weight;
    if (ticket <= 0) return entry.item;
  }
  return weighted[weighted.length - 1].item;
}

export function sortByNeed<T>(items: T[], idOf: (item: T) => string, stats: PracticeMap = loadPractice()): T[] {
  return [...items].sort((a, b) => practiceWeight(stats[idOf(b)]) - practiceWeight(stats[idOf(a)]));
}
