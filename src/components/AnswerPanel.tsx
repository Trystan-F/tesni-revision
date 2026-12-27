import { useRef, useState } from "react";

import type { ScanLabel } from "../data/types";
import { hintFor, matchAnswer, type MatchResult } from "../lib/matching";

export type AttemptOutcome = "correct" | "close" | "wrong" | "revealed" | "override";

interface Props {
  label: ScanLabel;
  onResolved: (outcome: AttemptOutcome) => void;
  onMiss?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  compact?: boolean;
  resolved?: AttemptOutcome | null;
}

function initialResult(resolved: AttemptOutcome | null | undefined): MatchResult | null {
  if (resolved === "correct") return { kind: "exact", exactTerm: "" };
  if (resolved === "close") return { kind: "close", exactTerm: "" };
  if (resolved === "revealed" || resolved === "override") {
    return { kind: "wrong", exactTerm: "" };
  }
  return null;
}

export function AnswerPanel({
  label,
  onResolved,
  onMiss,
  onNext,
  nextLabel = "Next",
  compact = false,
  resolved = null,
}: Props) {
  const [value, setValue] = useState("");
  const [hintLevel, setHintLevel] = useState(0);
  const [result, setResult] = useState<MatchResult | null>(() => {
    const seeded = initialResult(resolved);
    return seeded ? { ...seeded, exactTerm: label.answer } : null;
  });
  const [revealed, setRevealed] = useState(resolved === "revealed" || resolved === "override");
  const [settled, setSettled] = useState(Boolean(resolved));
  const [credited, setCredited] = useState(resolved === "override");
  const missed = useRef(Boolean(resolved));

  function submit() {
    if (settled) return;
    const match = matchAnswer(value, label.answer, label.aliases);
    setResult(match);
    if (match.kind === "exact" || match.kind === "close") {
      setSettled(true);
      onResolved(match.kind === "exact" ? "correct" : "close");
      return;
    }
    if (!missed.current) {
      missed.current = true;
      onMiss?.();
    }
  }

  function reveal() {
    if (settled) return;
    setRevealed(true);
    setSettled(true);
    setResult({ kind: "wrong", exactTerm: label.answer });
    if (!missed.current) {
      missed.current = true;
      onMiss?.();
    }
    onResolved("revealed");
  }

  function override() {
    setRevealed(true);
    setSettled(true);
    setCredited(true);
    onResolved("override");
  }

  const showAnswer = revealed || credited || result?.kind === "exact" || result?.kind === "close";

  const inputId = compact ? "magnify-answer" : "answer";

  return (
    <form
      className={compact ? "answer-panel answer-panel-compact" : "answer-panel"}
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      {!compact && (
        <label className="answer-label" htmlFor={inputId}>
          Name the highlighted structure
        </label>
      )}
      <div className="answer-row">
        <input
          id={inputId}
          value={settled ? label.answer : value}
          autoFocus={!compact}
          onChange={(event) => setValue(event.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="done"
          placeholder="Type the anatomical term"
          disabled={settled}
          aria-label="Name the highlighted structure"
        />
        <button type="submit" className="primary" disabled={settled || !value.trim()}>
          Check
        </button>
      </div>

      {hintLevel > 0 && !showAnswer && (
        <p className="hint">Hint: {hintFor(label.answer, hintLevel)}</p>
      )}

      {result?.kind === "wrong" && !revealed && (
        <p className="feedback bad">Not quite. Try again, use a hint, or show the answer.</p>
      )}
      {result?.kind === "close" && (
        <p className="feedback close">Close! Exact term: {label.answer}</p>
      )}
      {result?.kind === "exact" && <p className="feedback good">Correct: {label.answer}</p>}
      {revealed && !credited && <p className="feedback">Answer: {label.answer}</p>}
      {credited && <p className="feedback good">Marked as known: {label.answer}</p>}
      {showAnswer && label.note && <p className="note">{label.note}</p>}

      <div className="answer-actions">
        {!settled && (
          <>
            <button type="button" onClick={() => setHintLevel((level) => level + 1)}>
              Hint
            </button>
            <button type="button" onClick={reveal}>
              Show answer
            </button>
          </>
        )}
        {!credited && (result?.kind === "wrong" || revealed) && (
          <button type="button" onClick={override}>
            I knew it
          </button>
        )}
        {settled && onNext && (
          <button type="button" className="primary" onClick={onNext}>
            {nextLabel}
          </button>
        )}
      </div>
    </form>
  );
}
