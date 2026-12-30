import { useMemo, useState } from "react";
import { ChestDiagram } from "../components/ChestDiagram";
import { ZoomableFigure } from "../components/FigureMagnify";
import { MARKING_TRACKS, markingPoints, pointsForGroup, trackById, type MarkingGroup } from "../data/marking";
import { markingQuestions } from "../data/revisionQuiz";
import { assetUrl } from "../lib/assets";
import { markRecall } from "../lib/recall";
import { recordPractice } from "../lib/practiceStorage";
import { navigate } from "../lib/router";
import { SimpleQuiz } from "./MusclesPage";

interface Props {
  mode: string;
  group: string;
}

const FIGURES = [
  { src: "anatomy/heart-surface.jpg", alt: "Surface projection of the heart", caption: "Heart outline and the four surface points." },
  { src: "anatomy/lungs-pleurae.jpg", alt: "Anterior view of lungs and pleurae", caption: "Lungs and pleurae in the thorax. The pleura extend further inferiorly." },
  { src: "anatomy/lungs-lateral.jpg", alt: "Lateral views of the lungs", caption: "Right lung: horizontal and oblique fissures. Left lung: oblique fissure and cardiac notch." },
  { src: "anatomy/lungs-medial.jpg", alt: "Medial views of the lungs", caption: "Hilum, lobes and fissures from the medial side." },
];

export function MarkingPage({ mode, group }: Props) {
  if (mode === "study") return <MarkingStudy group={group} />;
  if (mode === "order") return <MarkingOrder group={group} />;
  if (mode === "recall") return <MarkingRecall group={group} />;
  if (mode === "diagram") return <MarkingDiagram group={group} />;
  if (mode === "quiz") return <SimpleQuiz title="Surface marking quiz" back="/marking" questions={markingQuestions} />;
  return <MarkingHub />;
}

function MarkingHub() {
  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/palpation")}>
          Palpation station
        </button>
        <p className="eyebrow">Practical 1 · Surface marking</p>
        <h1>Heart and lungs</h1>
        <p className="lede">
          Learn the exact landmarks and the order to mark them. Facts follow the dedicated surface-marking sheet.
        </p>
      </header>
      <div className="station-grid">
        <ModeCard title="Step-by-step reveal" blurb="Walk the heart, each lung and the pleura one landmark at a time." path="/marking?mode=study&group=heart" />
        <ModeCard title="Order the points" blurb="Shuffle the landmarks and rebuild the marking sequence." path="/marking?mode=order&group=heart" />
        <ModeCard title="Typed recall" blurb="Recall rib, intercostal space and distance. Forgiving marking with a self-mark override." path="/marking?mode=recall&group=heart" />
        <ModeCard title="Chest schematic" blurb="Identify or place points on an anterior and posterior chest drawing." path="/marking?mode=diagram&group=heart" />
        <ModeCard title="Mini quiz" blurb={`${markingQuestions.length} questions on landmarks, distances and fissures.`} path="/marking?mode=quiz" />
      </div>
      <section className="phase-card">
        <h2>Source figures</h2>
        <div className="figure-grid">
          {FIGURES.map((figure) => (
            <ZoomableFigure
              key={figure.src}
              src={assetUrl(figure.src)}
              alt={figure.alt}
              caption={figure.caption}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function MarkingStudy({ group }: { group: string }) {
  const track = trackById(group) ?? MARKING_TRACKS[0];
  const [revealed, setRevealed] = useState(0);
  return (
    <main className="page">
      <PracticeHeader title={`${track.title} marking`} back="/marking" />
      <GroupFilter group={track.id} path="/marking?mode=study" />
      <p className="lede">{track.intro}</p>
      <ol className="step-list">
        {track.steps.map((step, index) => (
          <li key={step}>
            {index < revealed ? (
              step
            ) : (
              <button type="button" className="reveal-btn" onClick={() => setRevealed(index + 1)} disabled={index !== revealed}>
                Reveal step {index + 1}
              </button>
            )}
          </li>
        ))}
      </ol>
      {revealed >= track.steps.length && <p className="feedback good">That is the full marking sequence.</p>}
    </main>
  );
}

function MarkingOrder({ group }: { group: string }) {
  const track = trackById(group) ?? MARKING_TRACKS[0];
  const [order, setOrder] = useState<number[]>(() => shuffle(track.steps.map((_, index) => index)));
  const [picked, setPicked] = useState<number[]>([]);

  function reset(nextGroup = track.id) {
    const next = trackById(nextGroup) ?? track;
    setOrder(shuffle(next.steps.map((_, index) => index)));
    setPicked([]);
    navigate(`/marking?mode=order&group=${next.id}`);
  }

  return (
    <main className="page">
      <PracticeHeader title="Order the marking points" back="/marking" />
      <GroupFilter group={track.id} path="/marking?mode=order" onChange={() => setPicked([])} />
      <p className="lede">Tap the steps in the order you would mark them.</p>
      <div className="order-pool">
        {order.map((index) => (
          <button
            key={`${track.id}-${index}`}
            type="button"
            className={picked.includes(index) ? "chip chip-on" : "chip"}
            onClick={() => !picked.includes(index) && setPicked((prev) => [...prev, index])}
          >
            {track.steps[index]}
          </button>
        ))}
      </div>
      <p className="muted">Your order: {picked.map((index) => index + 1).join(" → ") || "tap the steps in sequence"}</p>
      {picked.length === track.steps.length && (
        <p className={picked.every((value, at) => value === at) ? "feedback good" : "feedback close"}>
          {picked.every((value, at) => value === at)
            ? "That matches the marking order."
            : "Not quite the sheet order. Reveal the steps and try again."}
        </p>
      )}
      <button type="button" onClick={() => reset(track.id)}>
        Shuffle again
      </button>
    </main>
  );
}

function MarkingRecall({ group }: { group: string }) {
  const points = pointsForGroup((group as MarkingGroup) || "heart");
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState<"exact" | "close" | "wrong" | null>(null);
  const point = points[index % Math.max(points.length, 1)];

  if (!point) {
    return (
      <main className="page">
        <p>No points in this set.</p>
      </main>
    );
  }

  function check() {
    const kind = markRecall(guess, point.landmark);
    setResult(kind);
    recordPractice(`mark:${point.id}`, kind !== "wrong");
  }

  function next() {
    setIndex((value) => value + 1);
    setGuess("");
    setResult(null);
  }

  return (
    <main className="page">
      <PracticeHeader title="Recall the landmark" back="/marking" />
      <GroupFilter group={group || "heart"} path="/marking?mode=recall" />
      <article className="phase-card">
        <p className="muted">
          {point.group} · {index + 1}/{points.length}
        </p>
        <h2>{point.title}</h2>
        <p>Give the rib, intercostal space or distance.</p>
        <div className="answer-row">
          <input value={guess} onChange={(event) => setGuess(event.target.value)} />
        </div>
        {!result ? (
          <button type="button" className="primary" onClick={check} disabled={!guess.trim()}>
            Check
          </button>
        ) : (
          <div>
            <p className={result === "wrong" ? "feedback bad" : result === "close" ? "feedback close" : "feedback good"}>
              {result === "exact" ? "Correct." : result === "close" ? "Close enough." : "Not quite."}
            </p>
            <p>{point.landmark}</p>
            <div className="study-tools">
              <button type="button" className="primary" onClick={next}>
                Next point
              </button>
              <button
                type="button"
                onClick={() => {
                  recordPractice(`mark:${point.id}`, true);
                  next();
                }}
              >
                I was right
              </button>
              <button
                type="button"
                onClick={() => {
                  recordPractice(`mark:${point.id}`, false);
                  next();
                }}
              >
                I was wrong
              </button>
            </div>
          </div>
        )}
      </article>
    </main>
  );
}

function MarkingDiagram({ group }: { group: string }) {
  const points = useMemo(() => pointsForGroup((group as MarkingGroup) || "all"), [group]);
  const [view, setView] = useState<"anterior" | "posterior">("anterior");
  const [mode, setMode] = useState<"identify" | "place">("identify");
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showOutlines, setShowOutlines] = useState(false);
  const target = points[index % Math.max(points.length, 1)];
  const viewPoints = points.filter((point) => point.view === view);

  function choose(id: string) {
    setPicked(id);
    if (mode === "identify") {
      const point = markingPoints.find((item) => item.id === id);
      setFeedback(point ? `${point.title}: ${point.landmark}` : null);
      return;
    }
    if (!target) return;
    const correct = id === target.id;
    recordPractice(`mark:${target.id}`, correct);
    setFeedback(correct ? "Yes, that is the point." : `Not that point. ${target.title}: ${target.landmark}`);
  }

  return (
    <main className="page">
      <PracticeHeader title="Chest schematic" back="/marking" />
      <GroupFilter group={group || "all"} path="/marking?mode=diagram" />
      <div className="filter-row">
        <button
          type="button"
          className={view === "anterior" ? "chip chip-on" : "chip"}
          onClick={() => {
            setView("anterior");
            setPicked(null);
            setFeedback(null);
          }}
        >
          Anterior
        </button>
        <button
          type="button"
          className={view === "posterior" ? "chip chip-on" : "chip"}
          onClick={() => {
            setView("posterior");
            setPicked(null);
            setFeedback(null);
          }}
        >
          Posterior
        </button>
        <button type="button" className={mode === "identify" ? "chip chip-on" : "chip"} onClick={() => setMode("identify")}>
          Identify a point
        </button>
        <button type="button" className={mode === "place" ? "chip chip-on" : "chip"} onClick={() => setMode("place")}>
          Place the named point
        </button>
        <button type="button" className={showOutlines ? "chip chip-on" : "chip"} onClick={() => setShowOutlines((value) => !value)}>
          {showOutlines ? "Hide outlines" : "Show outlines"}
        </button>
      </div>
      {mode === "place" && target && (
        <p className="station-banner">
          Place: <strong>{target.title}</strong>
          {target.view !== view ? ` · switch to the ${target.view} view` : ""}
        </p>
      )}
      {feedback && <p className="station-banner">{feedback}</p>}
      {!viewPoints.length && <p className="muted">No {group.replace("-", " ")} points on the {view} view.</p>}
      <ChestDiagram
        view={view}
        group={(group as MarkingGroup) || "all"}
        points={viewPoints}
        activeId={picked}
        showOutlines={showOutlines}
        onPick={choose}
      />
      {mode === "place" && (
        <button
          type="button"
          className="primary"
          onClick={() => {
            setIndex((value) => value + 1);
            setPicked(null);
            setFeedback(null);
          }}
        >
          Next point
        </button>
      )}
    </main>
  );
}

function GroupFilter({
  group,
  path,
  onChange,
}: {
  group: string;
  path: string;
  onChange?: () => void;
}) {
  return (
    <div className="filter-row">
      {MARKING_TRACKS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={group === item.id ? "chip chip-on" : "chip"}
          onClick={() => {
            onChange?.();
            navigate(`${path}&group=${item.id}`);
          }}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
}

function PracticeHeader({ title, back }: { title: string; back: string }) {
  return (
    <header className="hero">
      <button type="button" className="text-btn" onClick={() => navigate(back)}>
        Back
      </button>
      <p className="eyebrow">Surface marking</p>
      <h1>{title}</h1>
    </header>
  );
}

function ModeCard({ title, blurb, path }: { title: string; blurb: string; path: string }) {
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

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
