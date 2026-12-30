import { useMemo, useState } from "react";
import {
  MUSCLE_FIELDS,
  MUSCLE_REGIONS,
  muscleFieldValue,
  musclesInRegion,
  type Muscle,
  type MuscleField,
} from "../data/muscles";
import { muscleMatchPairs, muscleQuestions } from "../data/revisionQuiz";
import { markRecall } from "../lib/recall";
import { loadPractice, pickWeighted, recordPractice, sortByNeed } from "../lib/practiceStorage";
import { loadCardMark, saveCardMark, type CardMark } from "../lib/suiteStorage";
import { navigate } from "../lib/router";

interface Props {
  mode: string;
  region: string;
}

export function MusclesPage({ mode, region }: Props) {
  if (mode === "cards") return <MuscleCards region={region} />;
  if (mode === "quiz") return <MuscleQuiz region={region} />;
  if (mode === "recall") return <MuscleRecall region={region} />;
  if (mode === "match") return <MuscleMatch region={region} />;
  return <MuscleHub region={region} />;
}

function MuscleHub({ region }: { region: string }) {
  const pool = musclesInRegion(region);
  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/palpation")}>
          Palpation station
        </button>
        <p className="eyebrow">Practical 1 · Muscle booklet</p>
        <h1>Origins and insertions</h1>
        <p className="lede">
          {pool.length} muscles in this filter. Choose which fields to test, reverse the card, and spend more time on
          muscles you miss.
        </p>
      </header>
      <RegionFilter region={region} path="/muscles" />
      <div className="station-grid">
        <ModeCard title="Flashcards" blurb="Filter fields, reverse origin or insertion to muscle, mark got it or needs practice." path={`/muscles?mode=cards&region=${region}`} />
        <ModeCard title="Mini quiz" blurb="Multiple choice with distractors from the same region." path={`/muscles?mode=quiz&region=${region}`} />
        <ModeCard title="Typed recall" blurb="Type the origin, insertion, action or name. Forgiving marking, plus a self-mark override." path={`/muscles?mode=recall&region=${region}`} />
        <ModeCard title="Matching" blurb="Match each muscle to its origin, insertion, action or innervation." path={`/muscles?mode=match&region=${region}`} />
      </div>
      <section className="phase-card">
        <h2>Booklet list</h2>
        <p className="muted">Wording follows the muscle booklet. Open a card set to start memorising.</p>
        <div className="muscle-table-wrap">
          <table className="muscle-table">
            <thead>
              <tr>
                <th>Muscle</th>
                <th>Origin</th>
                <th>Insertion</th>
                <th>Action</th>
                <th>Innervation</th>
              </tr>
            </thead>
            <tbody>
              {pool.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.origin}</td>
                  <td>{item.insertion}</td>
                  <td>{item.action}</td>
                  <td>{item.innervation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function MuscleCards({ region }: { region: string }) {
  const [fields, setFields] = useState<MuscleField[]>(["origin", "insertion"]);
  const [reverse, setReverse] = useState(false);
  const pool = useMemo(() => sortByNeed(musclesInRegion(region), (item) => `muscle:${item.id}`), [region]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = pool[index % Math.max(pool.length, 1)];
  const mark = card ? loadCardMark(`muscle:${card.id}`) : null;

  if (!card) return <Empty region={region} />;

  function go(next: number) {
    setIndex(next);
    setFlipped(false);
  }

  function markCard(value: CardMark) {
    saveCardMark(`muscle:${card.id}`, value);
    recordPractice(`muscle:${card.id}`, value === "got-it");
    go((index + 1) % pool.length);
  }

  const prompt = reverse
    ? fields.map((field) => `${field}: ${muscleFieldValue(card, field)}`).join(" · ")
    : card.name;

  return (
    <main className="page">
      <PracticeHeader title="Muscle flashcards" back="/muscles" />
      <RegionFilter region={region} path="/muscles?mode=cards" />
      <div className="filter-row">
        {MUSCLE_FIELDS.map((field) => (
          <button
            key={field.id}
            type="button"
            className={fields.includes(field.id) ? "chip chip-on" : "chip"}
            onClick={() =>
              setFields((prev) =>
                prev.includes(field.id) ? prev.filter((item) => item !== field.id) : [...prev, field.id],
              )
            }
          >
            {field.title}
          </button>
        ))}
        <button type="button" className={reverse ? "chip chip-on" : "chip"} onClick={() => setReverse((value) => !value)}>
          {reverse ? "Reverse: attachments to muscle" : "Forward: muscle to attachments"}
        </button>
      </div>
      <article className="flash-card">
        <p className="eyebrow">
          {card.region} · {index + 1}/{pool.length}
        </p>
        <h2>{prompt || "Choose at least one field"}</h2>
        {mark && <p className="muted">{mark === "got-it" ? "Marked got it" : "Needs practice"}</p>}
        {!flipped ? (
          <p>{reverse ? "Name the muscle, then flip." : "Recall the selected fields, then flip."}</p>
        ) : (
          <dl className="field-list">
            {reverse && (
              <div>
                <dt>Muscle</dt>
                <dd>{card.name}</dd>
              </div>
            )}
            {MUSCLE_FIELDS.map((field) => (
              <div key={field.id}>
                <dt>{field.title}</dt>
                <dd>{muscleFieldValue(card, field.id)}</dd>
              </div>
            ))}
            {card.note && (
              <div>
                <dt>Booklet note</dt>
                <dd>{card.note}</dd>
              </div>
            )}
          </dl>
        )}
      </article>
      <div className="study-tools">
        <button type="button" onClick={() => go((index - 1 + pool.length) % pool.length)}>
          Previous
        </button>
        <button type="button" className="primary" onClick={() => setFlipped((value) => !value)}>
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

function MuscleQuiz({ region }: { region: string }) {
  const ids = new Set(musclesInRegion(region).map((item) => item.id));
  const questions = muscleQuestions.filter((question) => {
    const muscleId = question.id.replace(/^mq-/, "").replace(/-(origin|insertion|reverse|nerve)$/, "");
    return region === "all" || ids.has(muscleId);
  });
  return <SimpleQuiz title="Muscle mini quiz" back="/muscles" questions={questions} />;
}

function MuscleRecall({ region }: { region: string }) {
  const pool = musclesInRegion(region);
  const [field, setField] = useState<MuscleField | "name">("origin");
  const [reverse, setReverse] = useState(false);
  const [current, setCurrent] = useState<Muscle | null>(() => pickWeighted(pool, (item) => `muscle:${item.id}`));
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState<"exact" | "close" | "wrong" | null>(null);

  if (!current) return <Empty region={region} />;
  const active = current;

  const answer = reverse || field === "name" ? active.name : muscleFieldValue(active, field);
  const aliases =
    reverse || field === "name"
      ? active.aliases
      : field === "innervation"
        ? innervationAliases(active.innervation)
        : [];
  const prompt = reverse
    ? `Name the muscle. ${field === "name" ? "Origin" : field}: ${muscleFieldValue(active, field === "name" ? "origin" : field)}`
    : `${field === "name" ? "Name" : field} of ${active.name}`;

  function check() {
    const kind = markRecall(guess, answer, aliases);
    setResult(kind);
    recordPractice(`muscle:${active.id}`, kind !== "wrong");
  }

  function next() {
    setCurrent(pickWeighted(pool, (item) => `muscle:${item.id}`, loadPractice()));
    setGuess("");
    setResult(null);
  }

  function override(correct: boolean) {
    recordPractice(`muscle:${active.id}`, correct);
    next();
  }

  return (
    <main className="page">
      <PracticeHeader title="Typed muscle recall" back="/muscles" />
      <RegionFilter region={region} path="/muscles?mode=recall" />
      <div className="filter-row">
        {MUSCLE_FIELDS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={!reverse && field === item.id ? "chip chip-on" : "chip"}
            onClick={() => {
              setField(item.id);
              setReverse(false);
              setResult(null);
            }}
          >
            {item.title}
          </button>
        ))}
        <button
          type="button"
          className={reverse ? "chip chip-on" : "chip"}
          onClick={() => {
            setReverse(true);
            setResult(null);
          }}
        >
          Attachments to muscle
        </button>
      </div>
      <article className="phase-card">
        <p className="muted">Items you miss come back more often.</p>
        <h2>{prompt}</h2>
        <label className="answer-label" htmlFor="muscle-recall">
          Your answer
        </label>
        <div className="answer-row">
          <input
            id="muscle-recall"
            value={guess}
            onChange={(event) => setGuess(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !result) check();
            }}
          />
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
            <p>{answer}</p>
            <div className="study-tools">
              <button type="button" className="primary" onClick={next}>
                Next muscle
              </button>
              <button type="button" onClick={() => override(true)}>
                I was right
              </button>
              <button type="button" onClick={() => override(false)}>
                I was wrong
              </button>
            </div>
          </div>
        )}
      </article>
    </main>
  );
}

function MuscleMatch({ region }: { region: string }) {
  const [field, setField] = useState<MuscleField>("origin");
  const pairs = muscleMatchPairs(region, field);
  return (
    <main className="page">
      <PracticeHeader title="Muscle matching" back="/muscles" />
      <RegionFilter region={region} path="/muscles?mode=match" />
      <div className="filter-row">
        {MUSCLE_FIELDS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={field === item.id ? "chip chip-on" : "chip"}
            onClick={() => setField(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <MatchBoard key={`${region}-${field}`} pairs={pairs} />
    </main>
  );
}

function MatchBoard({ pairs }: { pairs: { id: string; left: string; right: string }[] }) {
  const [leftPick, setLeftPick] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [rights] = useState(() => shuffle(pairs.map((pair) => pair.id)));
  const [feedback, setFeedback] = useState<string | null>(null);

  function chooseRight(id: string) {
    if (!leftPick || matched.has(id)) return;
    if (leftPick === id) {
      setMatched((prev) => new Set(prev).add(id));
      recordPractice(`muscle:${id}`, true);
      setFeedback("Matched.");
    } else {
      recordPractice(`muscle:${leftPick}`, false);
      setFeedback("Not that pair. Try again.");
    }
    setLeftPick(null);
  }

  return (
    <>
      {feedback && <p className={feedback.startsWith("Matched") ? "feedback good" : "feedback bad"}>{feedback}</p>}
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
                onClick={() => chooseRight(pair.id)}
              >
                {pair.right}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

export function SimpleQuiz({
  title,
  back,
  questions,
}: {
  title: string;
  back: string;
  questions: { id: string; prompt: string; options: string[]; answers: number[]; explanation: string }[];
}) {
  const ordered = useMemo(() => sortByNeed(questions, (item) => item.id), [questions]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const question = ordered[index];

  if (!ordered.length) {
    return (
      <main className="page">
        <p>No questions in this set.</p>
        <button type="button" onClick={() => navigate(back)}>
          Back
        </button>
      </main>
    );
  }

  if (index >= ordered.length || !question) {
    return (
      <main className="page">
        <h1>Quiz complete</h1>
        <p>
          {score} / {ordered.length}
        </p>
        <button type="button" className="primary" onClick={() => navigate(back)}>
          Back
        </button>
      </main>
    );
  }

  const correct = picked !== null && question.answers.includes(picked);

  return (
    <main className="page">
      <PracticeHeader title={title} back={back} />
      <article className="phase-card">
        <p className="muted">
          Question {index + 1} of {ordered.length} · weaker items appear first
        </p>
        <h2>{question.prompt}</h2>
        <div className="quiz-options">
          {question.options.map((option, optionIndex) => (
            <button
              key={`${question.id}-${option}`}
              type="button"
              className={picked === optionIndex ? "match-item match-on" : "match-item"}
              onClick={() => !checked && setPicked(optionIndex)}
            >
              {option}
            </button>
          ))}
        </div>
        {!checked ? (
          <button
            type="button"
            className="primary"
            disabled={picked === null}
            onClick={() => {
              setChecked(true);
              recordPractice(question.id, correct);
              if (correct) setScore((value) => value + 1);
            }}
          >
            Check answer
          </button>
        ) : (
          <div>
            <p className={correct ? "feedback good" : "feedback bad"}>{correct ? "Correct." : "Not quite."}</p>
            <p>{question.explanation}</p>
            <button
              type="button"
              className="primary"
              onClick={() => {
                setIndex((value) => value + 1);
                setPicked(null);
                setChecked(false);
              }}
            >
              Next question
            </button>
          </div>
        )}
      </article>
    </main>
  );
}

function RegionFilter({ region, path }: { region: string; path: string }) {
  return (
    <div className="filter-row">
      {MUSCLE_REGIONS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={region === item.id ? "chip chip-on" : "chip"}
          onClick={() => navigate(`${path}${path.includes("?") ? "&" : "?"}region=${item.id}`)}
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
      <p className="eyebrow">Practical revision</p>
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

function Empty({ region }: { region: string }) {
  return (
    <main className="page">
      <p>No muscles in {region}.</p>
      <button type="button" onClick={() => navigate("/muscles")}>
        Back
      </button>
    </main>
  );
}

function innervationAliases(value: string): string[] {
  if (value === "Posterior interosseous nerve") {
    return ["PIN", "posterior interosseous", "posterior interosseous nerve (PIN)"];
  }
  if (value === "Anterior interosseous nerve") {
    return ["AIN", "anterior interosseous", "anterior interosseous nerve (AIN)"];
  }
  if (value.startsWith("Anterior interosseous nerve (lateral half)")) {
    return ["AIN and ulnar nerve", "anterior interosseous and ulnar", "AIN lateral half and ulnar medial part"];
  }
  if (value.startsWith("Musculocutaneous nerve, with radial")) {
    return ["musculocutaneous nerve", "musculocutaneous and radial", "musculocutaneous with radial to lateral brachialis"];
  }
  return [];
}

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
