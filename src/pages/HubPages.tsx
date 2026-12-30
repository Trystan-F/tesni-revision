import { muscles } from "../data/muscles";
import { nerves } from "../data/nerves";
import { markingPoints } from "../data/marking";
import { flashcards } from "../data/practicalData";
import { navigate } from "../lib/router";

export function PalpationHubPage() {
  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <p className="eyebrow">Practical 1 · 30%</p>
        <h1>Palpation and anatomy</h1>
        <p className="lede">
          Ligaments, landmarks, muscle origins and insertions, nerve roots and courses, and heart and lung surface
          markings.
        </p>
      </header>
      <div className="station-grid">
        <HubCard
          title="Muscle origins and insertions"
          blurb={`${muscles.length} muscles from the booklet. Flashcards, reverse recall, matching and mini quizzes.`}
          path="/muscles"
        />
        <HubCard
          title="Heart and lung surface marking"
          blurb={`${markingPoints.length} marking points. Step-by-step reveal, ordering, recall and a chest schematic.`}
          path="/marking"
        />
        <HubCard
          title="Nerve roots and courses"
          blurb={`${nerves.length} nerves. Practise the station question: state the roots, outline the course.`}
          path="/nerves"
        />
        <HubCard
          title="Landmark and ligament cards"
          blurb={`${flashcards.filter((card) => card.category === "anatomy" || card.category === "ligaments").length} existing palpation cards.`}
          path="/flashcards?category=anatomy"
        />
      </div>
    </main>
  );
}

export function AssessmentHubPage() {
  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <p className="eyebrow">Practical 2 · 40%</p>
        <h1>Assessment skills</h1>
        <p className="lede">
          Goniometry, muscle length, clinical measures, chest auscultation and breathing-pattern analysis.
        </p>
      </header>
      <div className="station-grid">
        <HubCard title="Goniometry" blurb="Start position, axis, arms, command and trick movements." path="/flashcards?category=goniometry" />
        <HubCard title="Muscle length" blurb="Patient position, therapist action and normal results." path="/flashcards?category=muscle-length" />
        <HubCard title="Clinical measures" blurb="Oxford grades, spirometry, blood pressure and limb measures." path="/flashcards?category=clinical" />
        <HubCard title="Chest auscultation" blurb="Procedure, precautions, listening points and normal findings." path="/skills/auscultation" />
        <HubCard title="Breathing pattern" blurb="Six observed elements, precautions, procedure and documentation." path="/skills/breathing" />
        <HubCard title="Nerve integrity quiz" blurb="Official quiz plus matching for myotomes and reflexes." path="/quiz?topic=nerve-integrity" />
      </div>
    </main>
  );
}

function HubCard({ title, blurb, path }: { title: string; blurb: string; path: string }) {
  return (
    <article className="station-card">
      <h3>{title}</h3>
      <p>{blurb}</p>
      <button type="button" className="primary" onClick={() => navigate(path)}>
        Open
      </button>
    </article>
  );
}
