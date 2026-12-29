import { useMemo, useState } from "react";
import { isExamScan } from "../data/exam";
import { practiceForScan } from "../data/scanPractice";
import { scanById, scans } from "../data/scans";
import type { StatsMap } from "../data/types";
import { AnswerPanel, type AttemptOutcome } from "../components/AnswerPanel";
import type { MagnifyAnswer } from "../components/MagnifyOverlay";
import { ScanViewer } from "../components/ScanViewer";
import { navigate } from "../lib/router";
import {
  clearRevealedIds,
  creditOverride,
  firstUnrevealedIndex,
  recordAttempt,
  restoreRevealedSet,
  saveRevealedIds,
} from "../lib/storage";

interface Props {
  scanId: string;
  stats: StatsMap;
  onStats: (stats: StatsMap) => void;
}

export function StudyPage({ scanId, stats, onStats }: Props) {
  const scan = scanById(scanId);
  const labelIds = scan?.labels.map((item) => item.id) ?? [];
  const [revealed, setRevealed] = useState<Set<string>>(() =>
    scan ? restoreRevealedSet(scan.id, labelIds) : new Set(),
  );
  const [index, setIndex] = useState(() =>
    firstUnrevealedIndex(labelIds, scan ? restoreRevealedSet(scan.id, labelIds) : new Set()),
  );
  const [awaitingNext, setAwaitingNext] = useState(false);
  const [outcome, setOutcome] = useState<AttemptOutcome | null>(null);
  const [phasesOpen, setPhasesOpen] = useState(false);
  const [showFunction, setShowFunction] = useState(false);
  const [showPathology, setShowPathology] = useState(false);

  const label = scan?.labels[index];
  const nextScan = useMemo(() => {
    if (!scan) return undefined;
    const at = scans.findIndex((item) => item.id === scan.id);
    return scans[(at + 1) % scans.length];
  }, [scan]);

  if (!scan || !label) {
    return (
      <main className="page">
        <p>That scan is not in the set.</p>
        <button type="button" onClick={() => navigate("/")}>
          Back home
        </button>
      </main>
    );
  }

  const activeScan = scan;
  const activeLabel = label;

  function selectLabel(id: string) {
    const at = activeScan.labels.findIndex((item) => item.id === id);
    if (at < 0 || revealed.has(id)) return;
    setIndex(at);
    setAwaitingNext(false);
    setOutcome(null);
  }

  function miss() {
    onStats(recordAttempt(stats, activeScan.id, activeLabel.id, false));
  }

  function resolve(nextOutcome: AttemptOutcome) {
    if (nextOutcome === "override") {
      onStats(creditOverride(stats, activeScan.id, activeLabel.id));
    } else if (nextOutcome === "correct" || nextOutcome === "close") {
      onStats(recordAttempt(stats, activeScan.id, activeLabel.id, true));
    }
    setRevealed((prev) => {
      const next = new Set(prev).add(activeLabel.id);
      saveRevealedIds(activeScan.id, next);
      return next;
    });
    setAwaitingNext(true);
    setOutcome(nextOutcome);
  }

  function resetScan() {
    clearRevealedIds(activeScan.id);
    setRevealed(new Set());
    setIndex(0);
    setAwaitingNext(false);
    setOutcome(null);
  }

  function advance() {
    const remaining = activeScan.labels.findIndex(
      (item, at) => at > index && !revealed.has(item.id) && item.id !== activeLabel.id,
    );
    const fallback = activeScan.labels.findIndex(
      (item) => !revealed.has(item.id) && item.id !== activeLabel.id,
    );
    const next = remaining >= 0 ? remaining : fallback;
    if (next >= 0) {
      setIndex(next);
      setAwaitingNext(false);
      setOutcome(null);
    }
  }

  const done = revealed.size >= activeScan.labels.length;
  const magnifyAnswer: MagnifyAnswer | null = done
    ? null
    : {
        label: activeLabel,
        resolved: outcome,
        onResolved: resolve,
        onMiss: miss,
        onNext: awaitingNext ? advance : undefined,
        nextLabel: "Next label",
      };

  return (
    <main className="study-page">
      <div className="study-top">
        <button type="button" className="text-btn" onClick={() => navigate("/imaging")}>
          Imaging
        </button>
        <div>
          <strong>{activeScan.title}</strong>
          <span className="muted">
            {" "}
            · {activeScan.modality} · {activeScan.view}
            {isExamScan(activeScan.id) ? " · exam scan" : " · practice only"}
          </span>
        </div>
        <span className="counter">
          {revealed.size}/{activeScan.labels.length}
        </span>
      </div>

      <ScanViewer
        key={activeScan.id}
        scan={activeScan}
        activeId={done ? null : activeLabel.id}
        revealedIds={revealed}
        onSelect={selectLabel}
        answer={magnifyAnswer}
      />

      <div className="study-dock">
        {done ? (
          <div className="done-card">
            <p>All labels on this scan are open.</p>
            <div className="answer-actions">
              <button
                type="button"
                onClick={resetScan}
              >
                Reset scan
              </button>
              {nextScan && (
                <button type="button" className="primary" onClick={() => navigate(`/study/${nextScan.id}`)}>
                  Next scan
                </button>
              )}
            </div>
          </div>
        ) : (
          <AnswerPanel
            key={`${activeLabel.id}-${outcome ?? "open"}`}
            label={activeLabel}
            resolved={outcome}
            onResolved={resolve}
            onMiss={miss}
            onNext={awaitingNext ? advance : undefined}
            nextLabel="Next label"
          />
        )}
        <details className="phase-drawer" open={phasesOpen} onToggle={(event) => setPhasesOpen(event.currentTarget.open)}>
          <summary>Exam phases 2 and 3 practice</summary>
          <p>
            Phase 1: name the modality, body area and view. This scan is {activeScan.modality},{" "}
            {activeScan.title}, {activeScan.view}.
          </p>
          <p>{practiceForScan(activeScan.id).functionPrompt}</p>
          <button type="button" onClick={() => setShowFunction((value) => !value)}>
            {showFunction ? "Hide function points" : "Reveal function points"}
          </button>
          {showFunction && (
            <ul>
              {practiceForScan(activeScan.id).functionPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
          <p>{practiceForScan(activeScan.id).pathologyPrompt}</p>
          <button type="button" onClick={() => setShowPathology((value) => !value)}>
            {showPathology ? "Hide pathology points" : "Reveal pathology points"}
          </button>
          {showPathology && (
            <ul>
              {practiceForScan(activeScan.id).pathologyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </details>
        <div className="study-tools">
          <button
            type="button"
            onClick={() => {
              setIndex((value) => (value - 1 + activeScan.labels.length) % activeScan.labels.length);
              setAwaitingNext(false);
              setOutcome(null);
            }}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => {
              setIndex((value) => (value + 1) % activeScan.labels.length);
              setAwaitingNext(false);
              setOutcome(null);
            }}
          >
            Skip ahead
          </button>
          <button
            type="button"
            onClick={resetScan}
          >
            Reset scan
          </button>
          {nextScan && (
            <button type="button" onClick={() => navigate(`/study/${nextScan.id}`)}>
              Next scan
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
