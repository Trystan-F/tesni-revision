export type Confidence = "needs-work" | "getting-there" | "confident";
export type CardMark = "needs-practice" | "got-it";

const NOTES_KEY = "hct358-model-answers-v1";
const CONF_KEY = "hct358-confidence-v1";
const CARDS_KEY = "hct358-flashcards-v1";
const PATHOLOGY_KEY = "hct358-pathology-notes-v1";
const CHECK_KEY = "hct358-diagram-checks-v1";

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
    // Ignore quota / private-mode failures.
  }
}

export function loadNote(id: string): string {
  const map = readJson<Record<string, string>>(NOTES_KEY, {});
  return typeof map[id] === "string" ? map[id] : "";
}

export function saveNote(id: string, value: string): void {
  const map = readJson<Record<string, string>>(NOTES_KEY, {});
  map[id] = value;
  writeJson(NOTES_KEY, map);
}

export function loadConfidence(id: string): Confidence | null {
  const map = readJson<Record<string, Confidence>>(CONF_KEY, {});
  const value = map[id];
  return value === "needs-work" || value === "getting-there" || value === "confident" ? value : null;
}

export function saveConfidence(id: string, value: Confidence): void {
  const map = readJson<Record<string, Confidence>>(CONF_KEY, {});
  map[id] = value;
  writeJson(CONF_KEY, map);
}

export function loadAllConfidence(): Record<string, Confidence> {
  return readJson<Record<string, Confidence>>(CONF_KEY, {});
}

export function loadCardMark(id: string): CardMark | null {
  const map = readJson<Record<string, CardMark>>(CARDS_KEY, {});
  const value = map[id];
  return value === "needs-practice" || value === "got-it" ? value : null;
}

export function saveCardMark(id: string, value: CardMark): void {
  const map = readJson<Record<string, CardMark>>(CARDS_KEY, {});
  map[id] = value;
  writeJson(CARDS_KEY, map);
}

export function loadAllCardMarks(): Record<string, CardMark> {
  return readJson<Record<string, CardMark>>(CARDS_KEY, {});
}

export function loadPathologyNote(id: string): string {
  const map = readJson<Record<string, string>>(PATHOLOGY_KEY, {});
  return typeof map[id] === "string" ? map[id] : "";
}

export function savePathologyNote(id: string, value: string): void {
  const map = readJson<Record<string, string>>(PATHOLOGY_KEY, {});
  map[id] = value;
  writeJson(PATHOLOGY_KEY, map);
}

export function loadChecks(id: string): string[] {
  const map = readJson<Record<string, string[]>>(CHECK_KEY, {});
  return Array.isArray(map[id]) ? map[id].filter((item) => typeof item === "string") : [];
}

export function saveChecks(id: string, ids: string[]): void {
  const map = readJson<Record<string, string[]>>(CHECK_KEY, {});
  map[id] = [...new Set(ids)];
  writeJson(CHECK_KEY, map);
}

export function confidenceWeight(value: Confidence | null): number {
  if (value === "needs-work") return 6;
  if (value === "getting-there") return 3;
  if (value === "confident") return 1;
  return 5;
}
