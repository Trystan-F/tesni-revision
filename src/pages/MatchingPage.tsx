import { useMemo, useState } from "react";
import { matchSets } from "../data/quizData";
import { navigate } from "../lib/router";

export function MatchingPage() {
  const [setId, setSetId] = useState(matchSets[0].id);
  const current = matchSets.find((item) => item.id === setId) ?? matchSets[0];
  const [leftPick, setLeftPick] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [missed, setMissed] = useState<Set<string>>(new Set());
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [rights, setRights] = useState(() => shuffle(current.pairs.map((pair) => pair.id)));

  const remaining = current.pairs.filter((pair) => !matched.has(pair.id));

  function reset(nextId = setId, retryMissed = false) {
    const next = matchSets.find((item) => item.id === nextId) ?? current;
    setSetId(next.id);
    setLeftPick(null);
    setFeedback(null);
    setMatched(retryMissed ? new Set(next.pairs.filter((pair) => !missed.has(pair.id)).map((pair) => pair.id)) : new Set());
    if (!retryMissed) {
      setMissed(new Set());
      setScore(0);
      setStreak(0);
    }
    const pool = retryMissed ? next.pairs.filter((pair) => missed.has(pair.id)) : next.pairs;
    setRights(shuffle(pool.map((pair) => pair.id)));
  }

  function chooseRight(id: string) {
    if (!leftPick || matched.has(id)) return;
    if (leftPick === id) {
      setMatched((prev) => new Set(prev).add(id));
      setScore((value) => value + 1);
      setStreak((value) => value + 1);
      setFeedback("Matched.");
    } else {
      setMissed((prev) => new Set(prev).add(leftPick));
      setStreak(0);
      setFeedback("Not that pair. Try again.");
    }
    setLeftPick(null);
  }

  const done = remaining.length === 0;
  const rightPairs = useMemo(
    () => rights.map((id) => current.pairs.find((pair) => pair.id === id)).filter(Boolean),
    [rights, current],
  );

  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <p className="eyebrow">Nerve integrity and grades</p>
        <h1>Quick-fire matching</h1>
        <p className="lede">Tap a left item, then its pair. Score and streak stay on this round.</p>
      </header>

      <div className="filter-row">
        {matchSets.map((item) => (
          <button
            key={item.id}
            type="button"
            className={setId === item.id ? "chip chip-on" : "chip"}
            onClick={() => reset(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <p className="muted">
        {current.blurb} · Score {score} · Streak {streak}
      </p>
      {feedback && (
        <p className={feedback.startsWith("Matched") ? "feedback good" : "feedback bad"}>{feedback}</p>
      )}

      <div className="match-grid">
        <div>
          {current.pairs.map((pair) => (
            <button
              key={pair.id}
              type="button"
              className={
                matched.has(pair.id) ? "match-item match-done" : leftPick === pair.id ? "match-item match-on" : "match-item"
              }
              disabled={matched.has(pair.id)}
              onClick={() => setLeftPick(pair.id)}
            >
              {pair.left}
            </button>
          ))}
        </div>
        <div>
          {rightPairs.map((pair) =>
            pair ? (
              <button
                key={pair.id}
                type="button"
                className={matched.has(pair.id) ? "match-item match-done" : "match-item"}
                disabled={matched.has(pair.id)}
                onClick={() => chooseRight(pair.id)}
              >
                {pair.right}
              </button>
            ) : null,
          )}
        </div>
      </div>

      {done && (
        <div className="done-card">
          <p>Set complete. Score {score}.</p>
          <div className="study-tools">
            <button type="button" className="primary" onClick={() => reset(setId)}>
              Play again
            </button>
            {missed.size > 0 && (
              <button type="button" onClick={() => reset(setId, true)}>
                Retry missed
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
