import { useMemo, useState } from "react";
import { scanById, scans } from "../data/scans";
import type { StatsMap } from "../data/types";
import { AnswerPanel, type AttemptOutcome } from "../components/AnswerPanel";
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
  }

  function miss() {
    onStats(recordAttempt(stats, activeScan.id, activeLabel.id, false));
  }

  function resolve(outcome: AttemptOutcome) {
    if (outcome === "override") {
      onStats(creditOverride(stats, activeScan.id, activeLabel.id));
    } else if (outcome === "correct" || outcome === "close") {
      onStats(recordAttempt(stats, activeScan.id, activeLabel.id, true));
    }
    setRevealed((prev) => {
      const next = new Set(prev).add(activeLabel.id);
      saveRevealedIds(activeScan.id, next);
      return next;
    });
    setAwaitingNext(true);
  }

  function resetScan() {
    clearRevealedIds(activeScan.id);
    setRevealed(new Set());
    setIndex(0);
    setAwaitingNext(false);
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
    }
  }

  const done = revealed.size >= activeScan.labels.length;

  return (
    <main className="study-page">
      <div className="study-top">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <div>
          <strong>{activeScan.title}</strong>
          <span className="muted">
            {" "}
            · {activeScan.modality} · {activeScan.view}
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
            key={activeLabel.id}
            label={activeLabel}
            onResolved={resolve}
            onMiss={miss}
            onNext={awaitingNext ? advance : undefined}
            nextLabel="Next label"
          />
        )}
        <div className="study-tools">
          <button
            type="button"
            onClick={() => setIndex((value) => (value - 1 + activeScan.labels.length) % activeScan.labels.length)}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setIndex((value) => (value + 1) % activeScan.labels.length)}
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
