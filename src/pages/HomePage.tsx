import { STATIONS } from "../data/exam";
import { physioItems } from "../data/physio";
import { flashcards } from "../data/practicalData";
import { scans } from "../data/scans";
import type { StatsMap } from "../data/types";
import { masteryPercent } from "../lib/storage";
import { loadAllCardMarks, loadAllConfidence } from "../lib/suiteStorage";
import { navigate } from "../lib/router";

interface Props {
  stats: StatsMap;
}

export function HomePage({ stats }: Props) {
  const imaging = average(
    scans.map((scan) =>
      masteryPercent(
        stats,
        scan.id,
        scan.labels.map((label) => label.id),
      ),
    ),
  );
  const confidence = loadAllConfidence();
  const diagramScore = Math.round(
    (physioItems.filter((item) => confidence[item.id] === "confident").length / physioItems.length) * 100,
  );
  const marks = loadAllCardMarks();
  const cardScore = Math.round(
    (flashcards.filter((card) => marks[card.id] === "got-it").length / flashcards.length) * 100,
  );
  const overall = Math.round((imaging + diagramScore + cardScore) / 3);

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">Cardiff University · HCT358 OSCE</p>
        <h1>Tesni’s revision suite</h1>
        <p className="lede">
          Six exam stations, plus the pathology synthesis that sits in theory phase 3 and practical
          adaptation. Progress stays on this device.
        </p>
        <div className="progress-card">
          <div>
            <span className="muted">Overall snapshot</span>
            <strong>{overall}%</strong>
          </div>
          <span className="progress" aria-hidden="true">
            <span style={{ width: `${overall}%` }} />
          </span>
          <p className="muted">
            Imaging labels {imaging}% · diagrams confident {diagramScore}% · cards got-it {cardScore}%
          </p>
        </div>
      </header>

      <section className="station-group">
        <h2>Theory stations</h2>
        <div className="station-grid">
          {STATIONS.filter((station) => station.kind === "theory").map((station) => (
            <StationCard key={station.id} station={station} />
          ))}
          <article className="station-card station-muted">
            <p className="eyebrow">Theory 2 · 35%</p>
            <h3>Anatomical model</h3>
            <p>
              Shoulder, hip, knee and foot/ankle models. Use the palpation cards for landmarks, then
              rehearse structure–function and pathology on the same bones.
            </p>
            <button type="button" onClick={() => navigate("/muscles")}>
              Open muscle origins
            </button>
          </article>
        </div>
      </section>

      <section className="station-group">
        <h2>Practical stations</h2>
        <div className="station-grid">
          {STATIONS.filter((station) => station.kind === "practical").map((station) => (
            <StationCard key={station.id} station={station} />
          ))}
        </div>
        <div className="mode-strip">
          <button type="button" className="mode" onClick={() => navigate("/muscles")}>
            <h3>Muscle origins</h3>
            <p>Booklet flashcards, reverse recall, matching and mini quizzes.</p>
          </button>
          <button type="button" className="mode" onClick={() => navigate("/marking")}>
            <h3>Heart and lungs</h3>
            <p>Surface marking order, landmarks, distances and a chest schematic.</p>
          </button>
          <button type="button" className="mode" onClick={() => navigate("/nerves")}>
            <h3>Nerve courses</h3>
            <p>Roots, course order, landmarks and the palpation station question.</p>
          </button>
          <button type="button" className="mode" onClick={() => navigate("/flashcards")}>
            <h3>Flashcards</h3>
            <p>Goniometry, muscle length, ligaments, palpation and clinical measures.</p>
          </button>
          <button type="button" className="mode" onClick={() => navigate("/matching")}>
            <h3>Quick-fire matching</h3>
            <p>Myotomes, reflexes, UMNL vs LMNL and Oxford grades.</p>
          </button>
          <button type="button" className="mode" onClick={() => navigate("/quiz")}>
            <h3>Multiple choice</h3>
            <p>Official nerve-integrity quiz plus handbook topic banks.</p>
          </button>
          <button type="button" className="mode" onClick={() => navigate("/pathologies")}>
            <h3>Pathologies</h3>
            <p>Eight exam conditions and adaptation prompts.</p>
          </button>
        </div>
      </section>

      <section className="station-group">
        <h2>Synthesis</h2>
        <div className="station-grid">
          {STATIONS.filter((station) => station.kind === "synthesis").map((station) => (
            <StationCard key={station.id} station={station} />
          ))}
        </div>
      </section>
    </main>
  );
}

function StationCard({ station }: { station: (typeof STATIONS)[number] }) {
  return (
    <article className="station-card">
      <p className="eyebrow">{station.weighting}</p>
      <h3>{station.title}</h3>
      <p>{station.blurb}</p>
      <button type="button" className="primary" onClick={() => navigate(station.path)}>
        Open station
      </button>
    </article>
  );
}

function average(values: number[]): number {
  if (!values.length) return 0;
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}
