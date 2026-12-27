const ORDINALS: Record<string, string> = {
  "1": "1",
  "1st": "1",
  first: "1",
  "2": "2",
  "2nd": "2",
  second: "2",
  "3": "3",
  "3rd": "3",
  third: "3",
  "4": "4",
  "4th": "4",
  fourth: "4",
  "5": "5",
  "5th": "5",
  fifth: "5",
  i: "1",
  ii: "2",
  iii: "3",
  iv: "4",
  v: "5",
};

export function normalizeAnswer(input: string): string {
  const cleaned = input
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");

  if (!cleaned) return "";

  return cleaned
    .split(" ")
    .map((token) => ORDINALS[token] ?? token)
    .join(" ");
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let last = i - 1;
    prev[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const next = a[i - 1] === b[j - 1] ? last : last + 1;
      last = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, next);
    }
  }
  return prev[b.length];
}

export function fuzzyTolerance(length: number): number {
  if (length <= 4) return 0;
  if (length <= 7) return 1;
  if (length <= 12) return 2;
  return 3;
}

export type MatchKind = "exact" | "close" | "wrong";

export interface MatchResult {
  kind: MatchKind;
  exactTerm: string;
}

export function matchAnswer(
  raw: string,
  answer: string,
  aliases: string[] = [],
): MatchResult {
  const guess = normalizeAnswer(raw);
  const exactTerm = answer;
  if (!guess) return { kind: "wrong", exactTerm };

  const candidates = [answer, ...aliases].map((item) => ({
    raw: item,
    norm: normalizeAnswer(item),
  }));

  if (candidates.some((item) => item.norm === guess)) {
    return { kind: "exact", exactTerm };
  }

  for (const item of candidates) {
    if (!item.norm) continue;
    const distance = levenshtein(guess, item.norm);
    const tolerance = fuzzyTolerance(Math.max(guess.length, item.norm.length));
    if (distance > 0 && distance <= tolerance) {
      return { kind: "close", exactTerm };
    }
  }

  return { kind: "wrong", exactTerm };
}

export function hintFor(answer: string, level: number): string {
  const words = answer.split(/\s+/);
  return words
    .map((word) => {
      const letters = word.replace(/[^A-Za-z0-9]/g, "");
      if (!letters) return word;
      const reveal = Math.min(letters.length, Math.max(1, level));
      let shown = 0;
      return word
        .split("")
        .map((ch) => {
          if (!/[A-Za-z0-9]/.test(ch)) return ch;
          shown += 1;
          return shown <= reveal ? ch : "·";
        })
        .join("");
    })
    .join(" ");
}
