import { useEffect, useState } from "react";
import { physioById, physioItems } from "../data/physio";
import { DiagramViewer } from "../components/DiagramViewer";
import { navigate } from "../lib/router";
import {
  loadChecks,
  loadConfidence,
  loadNote,
  saveChecks,
  saveConfidence,
  saveNote,
  type Confidence,
} from "../lib/suiteStorage";

interface Props {
  diagramId: string;
  drill: boolean;
}

export function DiagramStudyPage({ diagramId, drill }: Props) {
  const item = physioById(diagramId);
  const [examView, setExamView] = useState(drill);
  const [seconds, setSeconds] = useState(7 * 60);
  const [running, setRunning] = useState(drill);
  const [note, setNote] = useState(() => (item ? loadNote(item.id) : ""));
  const [confidence, setConfidence] = useState<Confidence | null>(() =>
    item ? loadConfidence(item.id) : null,
  );
  const [checked, setChecked] = useState<Set<string>>(() => new Set(item ? loadChecks(item.id) : []));
  const [openPhase, setOpenPhase] = useState<1 | 2 | 3>(1);
  const [revealedSteps, setRevealedSteps] = useState<Set<number>>(new Set());
  const [order, setOrder] = useState<number[]>([]);
  const [picked, setPicked] = useState<number[]>([]);
  const [openSynth, setOpenSynth] = useState<Set<number>>(new Set());
  const [showDefinition, setShowDefinition] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  if (!item) {
    return (
      <main className="page">
        <p>That diagram is not in the set.</p>
        <button type="button" onClick={() => navigate("/diagrams")}>
          Back to diagrams
        </button>
      </main>
    );
  }

  const active = item;
  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

  function toggleCheck(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveChecks(active.id, [...next]);
      return next;
    });
  }

  function startOrder() {
    const next = active.steps.map((_, index) => index);
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
    setPicked([]);
  }

  function pickStep(index: number) {
    if (picked.includes(index)) return;
    setPicked((prev) => [...prev, index]);
  }

  const nextItem = physioItems[(physioItems.findIndex((entry) => entry.id === active.id) + 1) % physioItems.length];

  return (
    <main className="page diagram-page">
      <div className="study-top">
        <button type="button" className="text-btn" onClick={() => navigate("/diagrams")}>
          Diagrams
        </button>
        <div>
          <strong>{active.title}</strong>
          <span className="muted">
            {" "}
            · {active.weekLabel} · {active.process}
          </span>
        </div>
        <span className={`counter ${seconds === 0 ? "time-up" : ""}`}>{clock}</span>
      </div>

      <p className="station-banner">
        Examiner: “This diagram illustrates <strong>{active.process}</strong>.”
        {active.kind === "concept" ? " No diagram in exam catalogue — concept revision." : ""}
      </p>

      <div className="filter-row">
        <button type="button" className={!examView ? "chip chip-on" : "chip"} onClick={() => setExamView(false)}>
          Study view
        </button>
        <button type="button" className={examView ? "chip chip-on" : "chip"} onClick={() => setExamView(true)}>
          Exam view
        </button>
        <button type="button" className="chip" onClick={() => setRunning((value) => !value)}>
          {running ? "Pause timer" : "Start timer"}
        </button>
        <button
          type="button"
          className="chip"
          onClick={() => {
            setRunning(false);
            setSeconds(7 * 60);
          }}
        >
          Reset 7:00
        </button>
      </div>

      <DiagramViewer item={active} examView={examView} />

      <section className="phase-card">
        <button type="button" className="phase-toggle" onClick={() => setOpenPhase(1)}>
          Phase 1 · 10% · Define and key structures
        </button>
        {openPhase === 1 && (
          <div className="phase-body">
            <p>Please define {active.process} and name the key structures.</p>
            <button type="button" onClick={() => setShowDefinition((value) => !value)}>
              {showDefinition ? "Hide model definition" : "Reveal model definition"}
            </button>
            {showDefinition && <p className="muted">{active.definition}</p>}
            <ul className="check-list">
              {active.structures.map((structure) => {
                const id = `s-${structure}`;
                return (
                  <li key={id}>
                    <label>
                      <input type="checkbox" checked={checked.has(id)} onChange={() => toggleCheck(id)} />
                      {structure}
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      <section className="phase-card">
        <button type="button" className="phase-toggle" onClick={() => setOpenPhase(2)}>
          Phase 2 · 30% · Normal function
        </button>
        {openPhase === 2 && (
          <div className="phase-body">
            <p>Using the diagram, explain the normal function of this process.</p>
            <ol className="step-list">
              {active.steps.map((step, index) => (
                <li key={step}>
                  <button
                    type="button"
                    className="reveal-btn"
                    onClick={() =>
                      setRevealedSteps((prev) => {
                        const next = new Set(prev);
                        if (next.has(index)) next.delete(index);
                        else next.add(index);
                        return next;
                      })
                    }
                  >
                    {revealedSteps.has(index) ? step : `Reveal step ${index + 1}`}
                  </button>
                </li>
              ))}
            </ol>
            {active.sequential && (
              <div className="order-drill">
                <button type="button" onClick={startOrder}>
                  Shuffle and order steps
                </button>
                {order.length > 0 && (
                  <>
                    <div className="order-pool">
                      {order.map((index) => (
                        <button
                          key={index}
                          type="button"
                          className={picked.includes(index) ? "chip chip-on" : "chip"}
                          onClick={() => pickStep(index)}
                        >
                          {active.steps[index]}
                        </button>
                      ))}
                    </div>
                    <p className="muted">
                      Your order: {picked.map((index) => index + 1).join(" → ") || "tap the steps in sequence"}
                    </p>
                    {picked.length === active.steps.length && (
                      <p className={picked.every((value, at) => value === at) ? "feedback good" : "feedback close"}>
                        {picked.every((value, at) => value === at)
                          ? "That matches the model sequence."
                          : "Not quite the model order. Reveal the steps and try again."}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      <section className="phase-card">
        <button type="button" className="phase-toggle" onClick={() => setOpenPhase(3)}>
          Phase 3 · 60% · Pathology and ageing
        </button>
        {openPhase === 3 && (
          <div className="phase-body">
            {active.synthesis.map((entry, index) => (
              <article key={entry.question} className="synth-item">
                <p>{entry.question}</p>
                <button
                  type="button"
                  onClick={() =>
                    setOpenSynth((prev) => {
                      const next = new Set(prev);
                      if (next.has(index)) next.delete(index);
                      else next.add(index);
                      return next;
                    })
                  }
                >
                  {openSynth.has(index) ? "Hide model points" : "Reveal model points"}
                </button>
                {openSynth.has(index) && (
                  <ul>
                    {entry.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="phase-card">
        <h2>My model answer</h2>
        <textarea
          className="note-box"
          value={note}
          onChange={(event) => {
            setNote(event.target.value);
            saveNote(active.id, event.target.value);
          }}
          placeholder="Draft the spoken answer you would give in the 7-minute station."
        />
        <div className="filter-row">
          {(["needs-work", "getting-there", "confident"] as Confidence[]).map((value) => (
            <button
              key={value}
              type="button"
              className={confidence === value ? `chip chip-on conf-${value}` : `chip conf-${value}`}
              onClick={() => {
                setConfidence(value);
                saveConfidence(active.id, value);
              }}
            >
              {value === "needs-work" ? "Needs work" : value === "getting-there" ? "Getting there" : "Confident"}
            </button>
          ))}
        </div>
      </section>

      <div className="study-tools">
        <button type="button" onClick={() => navigate(`/diagrams/${nextItem.id}${drill ? "?drill=1" : ""}`)}>
          Next process
        </button>
      </div>
    </main>
  );
}
