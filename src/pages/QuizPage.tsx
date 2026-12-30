import { useMemo, useState } from "react";
import { QUIZ_TOPICS, quizQuestions, questionsForTopic } from "../data/quizData";
import { questionsForRevision } from "../data/revisionQuiz";
import { navigate } from "../lib/router";

interface Props {
  topic: string;
}

export function QuizPage({ topic }: Props) {
  const questions = useMemo(() => {
    if (topic === "muscles" || topic === "surface-marking" || topic === "nerves" || topic === "assessment-skills") {
      return questionsForRevision(topic);
    }
    if (!topic || topic === "all") return quizQuestions;
    return questionsForTopic(topic);
  }, [topic]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const question = questions[index];

  if (!question) {
    return (
      <main className="page">
        <p>No questions in this topic.</p>
        <button type="button" onClick={() => navigate("/quiz")}>
          Mixed quiz
        </button>
      </main>
    );
  }

  const multi = question.answers.length > 1;
  const correct =
    picked.length === question.answers.length && question.answers.every((value) => picked.includes(value));

  function toggle(option: number) {
    if (checked) return;
    if (!multi) {
      setPicked([option]);
      return;
    }
    setPicked((prev) => (prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]));
  }

  function submit() {
    if (!picked.length) return;
    setChecked(true);
    if (correct) setScore((value) => value + 1);
  }

  function next() {
    setIndex((value) => value + 1);
    setPicked([]);
    setChecked(false);
  }

  if (index >= questions.length) {
    return (
      <main className="page">
        <h1>Quiz complete</h1>
        <p>
          {score} / {questions.length}
        </p>
        <button
          type="button"
          className="primary"
          onClick={() => {
            setIndex(0);
            setScore(0);
            setPicked([]);
            setChecked(false);
          }}
        >
          Restart
        </button>
      </main>
    );
  }

  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <p className="eyebrow">{question.official ? "Official nerve integrity quiz" : "Topic bank"}</p>
        <h1>Multiple choice</h1>
      </header>

      <div className="filter-row">
        {QUIZ_TOPICS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={(topic || "all") === item.id ? "chip chip-on" : "chip"}
            onClick={() => {
              navigate(`/quiz?topic=${item.id}`);
              setIndex(0);
              setPicked([]);
              setChecked(false);
              setScore(0);
            }}
          >
            {item.title}
          </button>
        ))}
      </div>

      <article className="phase-card">
        <p className="muted">
          Question {index + 1} of {questions.length}
          {multi ? " · more than one answer may be correct" : ""}
        </p>
        <h2>{question.prompt}</h2>
        <div className="quiz-options">
          {question.options.map((option, optionIndex) => (
            <button
              key={option}
              type="button"
              className={picked.includes(optionIndex) ? "match-item match-on" : "match-item"}
              onClick={() => toggle(optionIndex)}
            >
              {option}
            </button>
          ))}
        </div>
        {!checked ? (
          <button type="button" className="primary" onClick={submit} disabled={!picked.length}>
            Check answer
          </button>
        ) : (
          <div>
            <p className={correct ? "feedback good" : "feedback bad"}>{correct ? "Correct." : "Not quite."}</p>
            <p>{question.explanation}</p>
            <button type="button" className="primary" onClick={next}>
              Next question
            </button>
          </div>
        )}
      </article>
    </main>
  );
}
