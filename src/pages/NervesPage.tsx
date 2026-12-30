import { useState } from "react";
import { nerveById, nervesInRegion, type Nerve } from "../data/nerves";
import { nerveQuestions } from "../data/revisionQuiz";
import { markRecall } from "../lib/recall";
import { pickWeighted, recordPractice, sortByNeed } from "../lib/practiceStorage";
import { loadCardMark, saveCardMark, type CardMark } from "../lib/suiteStorage";
import { navigate } from "../lib/router";
import { SimpleQuiz } from "./MusclesPage";

interface Props {
  mode: string;
  region: string;
  nerveId?: string;
}

export function NervesPage({ mode, region, nerveId }: Props) {
  if (mode === "cards") return <NerveCards region={region} />;
  if (mode === "sequence") return <NerveSequence region={region} nerveId={nerveId} />;
  if (mode === "recall") return <NerveRecall region={region} />;
  if (mode === "match") return <NerveMatch region={region} />;
  if (mode === "quiz") return <SimpleQuiz title="Nerve quiz" back="/nerves" questions={nerveQuestions} />;
  if (mode === "detail" && nerveId) return <NerveDetail nerveId={nerveId} />;
  return <NerveHub region={region} />;
}

function NerveHub({ region }: { region: string }) {
  const pool = nervesInRegion(region);
  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/palpation")}>
          Palpation station
        </button>
        <p className="eyebrow">Practical 1 · Nerves</p>
        <h1>Roots, course and supply</h1>
        <p className="lede">
          Station question: “Please state the nerve roots of the xxx nerve, outline the nerve course.” Roots, courses
          and supply follow the nerve sheet, which covers both the lower limb and the upper limb.
        </p>
      </header>
      <RegionFilter region={region} />
      <div className="station-grid">
        <ModeCard title="Flashcards" blurb="Roots, course, landmarks, branches and supply." path={`/nerves?mode=cards&region=${region}`} />
        <ModeCard title="Sequence the course" blurb="Rebuild the nerve course in order." path={`/nerves?mode=sequence&region=${region}`} />
        <ModeCard title="Typed recall" blurb="Recall roots or the next landmark. Forgiving marking and self-mark override." path={`/nerves?mode=recall&region=${region}`} />
        <ModeCard title="Matching" blurb="Match each nerve to a key landmark from its course." path={`/nerves?mode=match&region=${region}`} />
        <ModeCard title="Mini quiz" blurb={`${nerveQuestions.length} questions framed around the station wording.`} path="/nerves?mode=quiz" />
      </div>
      <div className="station-grid">
        {pool.map((nerve) => (
          <article key={nerve.id} className="station-card">
            <p className="eyebrow">{nerve.region === "lower-limb" ? "Lower limb" : "Upper limb"}</p>
            <h3>{nerve.name}</h3>
            <p>{nerve.roots}</p>
            <button type="button" className="primary" onClick={() => navigate(`/nerves/${nerve.id}`)}>
              Open nerve
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

function NerveDetail({ nerveId }: { nerveId: string }) {
  const nerve = nerveById(nerveId);
  const [revealed, setRevealed] = useState(0);
  if (!nerve) {
    return (
      <main className="page">
        <p>That nerve is not in the set.</p>
        <button type="button" onClick={() => navigate("/nerves")}>
          Back
        </button>
      </main>
    );
  }
  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/nerves")}>
          Nerves
        </button>
        <p className="eyebrow">{nerve.region === "lower-limb" ? "Lower limb" : "Upper limb"}</p>
        <h1>{nerve.name}</h1>
        <p className="station-banner">{nerve.stationPrompt}</p>
      </header>
      <section className="phase-card">
        <h2>Roots</h2>
        <p>{nerve.roots}</p>
        <p className="muted">{nerve.formation}</p>
      </section>
      <section className="phase-card">
        <h2>Course</h2>
        <ol className="step-list">
          {nerve.course.map((step, index) => (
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
      </section>
      <section className="phase-card">
        <h2>Landmarks, branches and supply</h2>
        <dl className="field-list">
          <div>
            <dt>Landmarks</dt>
            <dd>{nerve.landmarks.join("; ")}</dd>
          </div>
          <div>
            <dt>Branches</dt>
            <dd>{nerve.branches.join("; ") || "No named branches listed"}</dd>
          </div>
          <div>
            <dt>Motor</dt>
            <dd>{nerve.motor}</dd>
          </div>
          <div>
            <dt>Sensory</dt>
            <dd>{nerve.sensory}</dd>
          </div>
          {nerve.surface && (
            <div>
              <dt>Surface marking</dt>
              <dd>{nerve.surface}</dd>
            </div>
          )}
        </dl>
      </section>
    </main>
  );
}

function NerveCards({ region }: { region: string }) {
  const pool = sortByNeed(nervesInRegion(region), (item) => `nerve:${item.id}`);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const nerve = pool[index % Math.max(pool.length, 1)];
  if (!nerve) return null;
  const mark = loadCardMark(`nerve:${nerve.id}`);

  function go(next: number) {
    setIndex(next);
    setFlipped(false);
  }

  function markCard(value: CardMark) {
    saveCardMark(`nerve:${nerve.id}`, value);
    recordPractice(`nerve:${nerve.id}`, value === "got-it");
    go((index + 1) % pool.length);
  }

  return (
    <main className="page">
      <PracticeHeader title="Nerve flashcards" />
      <article className="flash-card">
        <p className="eyebrow">
          {nerve.region} · {index + 1}/{pool.length}
        </p>
        <h2>{nerve.stationPrompt}</h2>
        {mark && <p className="muted">{mark === "got-it" ? "Marked got it" : "Needs practice"}</p>}
        {!flipped ? (
          <p>State the roots and outline the course, then flip.</p>
        ) : (
          <dl className="field-list">
            <div>
              <dt>Roots</dt>
              <dd>{nerve.roots}</dd>
            </div>
            <div>
              <dt>Course</dt>
              <dd>{nerve.course.join(" ")}</dd>
            </div>
            <div>
              <dt>Supply</dt>
              <dd>{nerve.motor}</dd>
            </div>
          </dl>
        )}
      </article>
      <div className="study-tools">
        <button type="button" onClick={() => setFlipped((value) => !value)}>
          {flipped ? "Show prompt" : "Flip card"}
        </button>
        <button type="button" onClick={() => go((index + 1) % pool.length)}>
          Next
        </button>
        <button type="button" onClick={() => markCard("needs-practice")}>
          Needs practice
        </button>
        <button type="button" onClick={() => markCard("got-it")}>
          Got it
        </button>
      </div>
    </main>
  );
}

function NerveSequence({ region, nerveId }: { region: string; nerveId?: string }) {
  const pool = nervesInRegion(region);
  const nerve = (nerveId && nerveById(nerveId)) || pool[0];
  const [picked, setPicked] = useState<number[]>([]);
  const [order] = useState(() => shuffle(nerve.course.map((_, index) => index)));

  return (
    <main className="page">
      <PracticeHeader title="Sequence the course" />
      <div className="filter-row">
        {pool.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === nerve.id ? "chip chip-on" : "chip"}
            onClick={() => navigate(`/nerves?mode=sequence&region=${region}&nerve=${item.id}`)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="station-banner">{nerve.stationPrompt}</p>
      <div className="order-pool">
        {order.map((index) => (
          <button
            key={index}
            type="button"
            className={picked.includes(index) ? "chip chip-on" : "chip"}
            onClick={() => !picked.includes(index) && setPicked((prev) => [...prev, index])}
          >
            {nerve.course[index]}
          </button>
        ))}
      </div>
      {picked.length === nerve.course.length && (
        <p className={picked.every((value, at) => value === at) ? "feedback good" : "feedback close"}>
          {picked.every((value, at) => value === at) ? "That matches the course order." : "Not quite the course order."}
        </p>
      )}
    </main>
  );
}

function NerveRecall({ region }: { region: string }) {
  const pool = nervesInRegion(region);
  const [nerve, setNerve] = useState<Nerve | null>(() => pickWeighted(pool, (item) => `nerve:${item.id}`));
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState<"exact" | "close" | "wrong" | null>(null);
  if (!nerve) return null;
  const active = nerve;

  function check() {
    const kind = markRecall(guess, active.roots, active.rootAliases);
    setResult(kind);
    recordPractice(`nerve:${active.id}`, kind !== "wrong");
  }

  function next() {
    setNerve(pickWeighted(pool, (item) => `nerve:${item.id}`));
    setGuess("");
    setResult(null);
  }

  return (
    <main className="page">
      <PracticeHeader title="Recall the nerve roots" />
      <article className="phase-card">
        <p className="station-banner">{active.stationPrompt}</p>
        <h2>State the nerve roots of the {active.name.toLowerCase()}.</h2>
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
            <p>{active.roots}</p>
            <p className="muted">{active.course.join(" ")}</p>
            <div className="study-tools">
              <button type="button" className="primary" onClick={next}>
                Next nerve
              </button>
              <button
                type="button"
                onClick={() => {
                  recordPractice(`nerve:${active.id}`, true);
                  next();
                }}
              >
                I was right
              </button>
              <button
                type="button"
                onClick={() => {
                  recordPractice(`nerve:${active.id}`, false);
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

function NerveMatch({ region }: { region: string }) {
  const pairs = nervesInRegion(region).map((nerve) => ({
    id: nerve.id,
    left: nerve.name,
    right: nerve.landmarks[0] ?? nerve.roots,
  }));
  const [leftPick, setLeftPick] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [rights] = useState(() => shuffle(pairs.map((pair) => pair.id)));

  return (
    <main className="page">
      <PracticeHeader title="Match nerves to landmarks" />
      <div className="match-grid">
        <div>
          {pairs.map((pair) => (
            <button
              key={pair.id}
              type="button"
              className={matched.has(pair.id) ? "match-item match-done" : leftPick === pair.id ? "match-item match-on" : "match-item"}
              disabled={matched.has(pair.id)}
              onClick={() => setLeftPick(pair.id)}
            >
              {pair.left}
            </button>
          ))}
        </div>
        <div>
          {rights.map((id) => {
            const pair = pairs.find((item) => item.id === id);
            if (!pair) return null;
            return (
              <button
                key={pair.id}
                type="button"
                className={matched.has(pair.id) ? "match-item match-done" : "match-item"}
                disabled={matched.has(pair.id)}
                onClick={() => {
                  if (!leftPick) return;
                  if (leftPick === pair.id) {
                    setMatched((prev) => new Set(prev).add(pair.id));
                    recordPractice(`nerve:${pair.id}`, true);
                  } else {
                    recordPractice(`nerve:${leftPick}`, false);
                  }
                  setLeftPick(null);
                }}
              >
                {pair.right}
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function RegionFilter({ region }: { region: string }) {
  return (
    <div className="filter-row">
      {[
        { id: "all", title: "All nerves" },
        { id: "lower-limb", title: "Lower limb" },
        { id: "upper-limb", title: "Upper limb" },
      ].map((item) => (
        <button
          key={item.id}
          type="button"
          className={region === item.id ? "chip chip-on" : "chip"}
          onClick={() => navigate(`/nerves?region=${item.id}`)}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
}

function PracticeHeader({ title }: { title: string }) {
  return (
    <header className="hero">
      <button type="button" className="text-btn" onClick={() => navigate("/nerves")}>
        Nerves
      </button>
      <p className="eyebrow">Nerve roots and courses</p>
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
