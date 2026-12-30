import { useState } from "react";
import { ZoomableFigure } from "../components/FigureMagnify";
import { skillById } from "../data/skills";
import { skillQuestions } from "../data/revisionQuiz";
import { assetUrl } from "../lib/assets";
import { navigate } from "../lib/router";
import { SimpleQuiz } from "./MusclesPage";

export function SkillsPage({ skillId, mode }: { skillId: string; mode: string }) {
  const skill = skillById(skillId);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [picked, setPicked] = useState<number[]>([]);
  const [order] = useState(() => (skill ? shuffle(skill.sequence.map((_, index) => index)) : []));

  if (!skill) {
    return (
      <main className="page">
        <p>That skill is not in the set.</p>
        <button type="button" onClick={() => navigate("/assessment")}>
          Assessment skills
        </button>
      </main>
    );
  }

  if (mode === "quiz") {
    return <SimpleQuiz title={`${skill.title} quiz`} back={`/skills/${skill.id}`} questions={skillQuestions} />;
  }

  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/assessment")}>
          Assessment skills
        </button>
        <p className="eyebrow">{skill.station}</p>
        <h1>{skill.title}</h1>
        <p className="lede">{skill.lede}</p>
      </header>

      <div className="figure-grid">
        {skill.images.map((image) => (
          <ZoomableFigure
            key={image.src}
            src={assetUrl(image.src)}
            alt={image.alt}
            caption={image.caption}
          />
        ))}
      </div>

      {skill.sections.map((section) => (
        <section key={section.id} className="phase-card">
          <h2>{section.title}</h2>
          <ul className="check-list">
            {section.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() =>
              setRevealed((prev) => {
                const next = new Set(prev);
                if (next.has(section.id)) next.delete(section.id);
                else next.add(section.id);
                return next;
              })
            }
          >
            {revealed.has(section.id) ? "Hide spoken checklist" : "Use as a spoken checklist"}
          </button>
          {revealed.has(section.id) && <p className="muted">Say each point aloud before you look back.</p>}
        </section>
      ))}

      <section className="phase-card">
        <h2>Order the procedure</h2>
        <div className="order-pool">
          {order.map((index) => (
            <button
              key={index}
              type="button"
              className={picked.includes(index) ? "chip chip-on" : "chip"}
              onClick={() => !picked.includes(index) && setPicked((prev) => [...prev, index])}
            >
              {skill.sequence[index]}
            </button>
          ))}
        </div>
        {picked.length === skill.sequence.length && (
          <p className={picked.every((value, at) => value === at) ? "feedback good" : "feedback close"}>
            {picked.every((value, at) => value === at) ? "That matches the procedure order." : "Not quite the procedure order."}
          </p>
        )}
      </section>

      <button type="button" className="primary" onClick={() => navigate(`/skills/${skill.id}?mode=quiz`)}>
        Open skills quiz
      </button>
    </main>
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
