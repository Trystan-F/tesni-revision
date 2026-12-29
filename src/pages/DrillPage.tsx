import { useMemo, useState } from "react";
import { scansInSection } from "../data/scans";
import { SECTIONS, type StatsMap } from "../data/types";
import { AnswerPanel, type AttemptOutcome } from "../components/AnswerPanel";
import type { MagnifyAnswer } from "../components/MagnifyOverlay";
import { ScanViewer } from "../components/ScanViewer";
import { pickDrillTarget } from "../lib/drill";
import { navigate } from "../lib/router";
import { creditOverride, recordAttempt } from "../lib/storage";

interface Props {
  section: string;
  examOnly: boolean;
  stats: StatsMap;
  onStats: (stats: StatsMap) => void;
  onSection: (section: string) => void;
}

export function DrillPage({ section, examOnly, stats, onStats, onSection }: Props) {
  const pool = useMemo(() => scansInSection(section, examOnly), [section, examOnly]);
  const [target, setTarget] = useState(() => pickDrillTarget(pool, stats));
  const [showContext, setShowContext] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState<Set<string>>(new Set());
  const [settled, setSettled] = useState(false);
  const [outcome, setOutcome] = useState<AttemptOutcome | null>(null);
  const [round, setRound] = useState(0);

  const scan = target?.scan;
  const label = scan?.labels.find((item) => item.id === target?.labelId);

  function nextQuestion(nextStats = stats) {
    const next = pickDrillTarget(pool, nextStats);
    setTarget(next);
    setSettled(false);
    setOutcome(null);
    setRound((value) => value + 1);
  }

  function miss() {
    if (!scan || !label) return;
    onStats(recordAttempt(stats, scan.id, label.id, false));
  }

  function resolve(nextOutcome: AttemptOutcome) {
    if (!scan || !label) return;
    let updated = stats;
    if (nextOutcome === "override") {
      updated = creditOverride(stats, scan.id, label.id);
      onStats(updated);
    } else if (nextOutcome === "correct" || nextOutcome === "close") {
      updated = recordAttempt(stats, scan.id, label.id, true);
      onStats(updated);
    }
    if (nextOutcome !== "revealed") {
      setSessionCorrect((prev) => new Set(prev).add(`${scan.id}:${label.id}`));
    }
    setSettled(true);
    setOutcome(nextOutcome);
  }

  const revealed = new Set<string>();
  if (scan && label) {
    if (settled) revealed.add(label.id);
    if (showContext) {
      for (const item of scan.labels) {
        if (sessionCorrect.has(`${scan.id}:${item.id}`)) revealed.add(item.id);
      }
    }
  }

  const filters = [{ id: "all", title: "All scans" }, ...SECTIONS.map((item) => ({ id: item.id, title: item.title }))];

  return (
    <main className="study-page">
      <div className="study-top">
        <button type="button" className="text-btn" onClick={() => navigate("/imaging")}>
          Imaging
        </button>
        <strong>Random drill</strong>
        <span className="counter">Q{round + 1}</span>
      </div>

      <div className="drill-toolbar">
        <div className="filter-row">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={section === item.id ? "chip chip-on" : "chip"}
              onClick={() => {
                onSection(item.id);
                navigate(`/drill?section=${item.id}&exam=${examOnly ? "1" : "0"}`);
              }}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div className="filter-row">
          <button
            type="button"
            className={examOnly ? "chip chip-on" : "chip"}
            onClick={() => navigate(`/drill?section=${section}&exam=1`)}
          >
            Exam only (22)
          </button>
          <button
            type="button"
            className={!examOnly ? "chip chip-on" : "chip"}
            onClick={() => navigate(`/drill?section=${section}&exam=0`)}
          >
            All 27
          </button>
        </div>
        <label className="toggle">
          <input
            type="checkbox"
            checked={showContext}
            onChange={(event) => setShowContext(event.target.checked)}
          />
          Show labels already answered this session
        </label>
      </div>

      {scan && label ? (
        <>
          <div className="study-caption">
            {scan.title} · {scan.modality} · {scan.view}
          </div>
          <ScanViewer
            scan={scan}
            activeId={settled ? null : label.id}
            revealedIds={revealed}
            onSelect={() => undefined}
            answer={{
              label,
              resolved: outcome,
              onResolved: resolve,
              onMiss: miss,
              onNext: settled ? () => nextQuestion() : undefined,
              nextLabel: "Next question",
            } satisfies MagnifyAnswer}
          />
          <div className="study-dock">
            <AnswerPanel
              key={`${scan.id}-${label.id}-${round}-${outcome ?? "open"}`}
              label={label}
              resolved={outcome}
              onResolved={resolve}
              onMiss={miss}
              onNext={settled ? () => nextQuestion() : undefined}
              nextLabel="Next question"
            />
          </div>
        </>
      ) : (
        <p className="page">No labels in this region.</p>
      )}
    </main>
  );
}
