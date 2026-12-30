import { levenshtein, matchAnswer, normalizeAnswer, type MatchKind } from "./matching";

const STOP = new Set([
  "a",
  "an",
  "the",
  "of",
  "and",
  "or",
  "to",
  "in",
  "on",
  "at",
  "for",
  "via",
  "with",
  "from",
]);

function tokens(value: string): string[] {
  return normalizeAnswer(value)
    .split(" ")
    .filter((token) => token && !STOP.has(token));
}

function tokenClose(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length <= 3 || b.length <= 3) return false;
  return levenshtein(a, b) <= (Math.max(a.length, b.length) <= 7 ? 1 : 2);
}

export function markRecall(raw: string, answer: string, aliases: string[] = []): MatchKind {
  const direct = matchAnswer(raw, answer, aliases);
  if (direct.kind !== "wrong") return direct.kind;

  const guess = tokens(raw);
  if (!guess.length) return "wrong";

  const candidates = [answer, ...aliases].map(tokens).filter((item) => item.length);
  for (const expected of candidates) {
    const hits = expected.filter((token) => guess.some((item) => tokenClose(item, token)));
    const coverage = hits.length / expected.length;
    const extra = guess.filter((token) => !expected.some((item) => tokenClose(item, token))).length;
    const guessCovered = guess.every((token) => expected.some((item) => tokenClose(item, token)));
    if (coverage === 1 && extra <= 2) return "exact";
    if (coverage >= 0.66 && extra <= 3) return "close";
    if (guessCovered && guess.length >= 2 && coverage >= 0.5) return "close";
  }

  const guessNorm = normalizeAnswer(raw);
  const answerNorm = normalizeAnswer(answer);
  if (guessNorm && answerNorm) {
    const distance = levenshtein(guessNorm, answerNorm);
    const tolerance = Math.max(2, Math.round(Math.max(guessNorm.length, answerNorm.length) * 0.18));
    if (distance <= tolerance) return "close";
  }

  return "wrong";
}
