import { useMemo, useState } from "react";
import { PHYSIO_WEEKS, physioItems } from "../data/physio";
import { loadAllConfidence, confidenceWeight } from "../lib/suiteStorage";
import { navigate } from "../lib/router";

export function DiagramsPage() {
  const [week, setWeek] = useState<number | "all">("all");
  const confidence = loadAllConfidence();
  const items = useMemo(
    () => (week === "all" ? physioItems : physioItems.filter((item) => item.week === week)),
    [week],
  );

  function startDrill() {
    const pool = items.length ? items : physioItems;
    const weighted = pool.flatMap((item) =>
      Array.from({ length: confidenceWeight(confidence[item.id] ?? null) }, () => item.id),
    );
    const pick = weighted[Math.floor(Math.random() * weighted.length)] ?? pool[0].id;
    navigate(`/diagrams/${pick}?drill=1`);
  }

  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <p className="eyebrow">Theory station 3 · 35%</p>
        <h1>Physiological diagrams</h1>
        <p className="lede">
          The examiner names the process. Define it, walk the diagram, then link pathology or ageing.
          Each station is 7 minutes.
        </p>
      </header>

      <section className="drill-card">
        <div>
          <p className="eyebrow">Random station drill</p>
          <h2>One process at a time</h2>
          <p>Diagrams marked “needs work” come up more often.</p>
        </div>
        <button type="button" className="primary wide" onClick={startDrill}>
          Start 7-minute station
        </button>
      </section>

      <div className="filter-row" role="group" aria-label="Week">
        <button type="button" className={week === "all" ? "chip chip-on" : "chip"} onClick={() => setWeek("all")}>
          All weeks
        </button>
        {PHYSIO_WEEKS.map((value) => (
          <button
            key={value}
            type="button"
            className={week === value ? "chip chip-on" : "chip"}
            onClick={() => setWeek(value)}
          >
            Week {value}
          </button>
        ))}
      </div>

      <div className="scan-grid">
        {items.map((item) => {
          const rating = confidence[item.id];
          return (
            <button
              key={item.id}
              type="button"
              className="scan-card"
              onClick={() => navigate(`/diagrams/${item.id}`)}
            >
              {item.imagePath ? (
                <span className="thumb thumb-light">
                  <img src={item.imagePath} alt="" />
                </span>
              ) : (
                <span className="thumb thumb-concept">Concept card</span>
              )}
              <div className="scan-meta">
                <span className="badge">{item.weekLabel}</span>
                <span className="badge badge-soft">{item.kind === "diagram" ? "Exam diagram" : "Concept"}</span>
              </div>
              <strong>{item.title}</strong>
              <span className="muted">{item.process}</span>
              {rating && <span className={`confidence-pill conf-${rating}`}>{labelFor(rating)}</span>}
            </button>
          );
        })}
      </div>
    </main>
  );
}

function labelFor(value: string): string {
  if (value === "needs-work") return "Needs work";
  if (value === "getting-there") return "Getting there";
  return "Confident";
}
