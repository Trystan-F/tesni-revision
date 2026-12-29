import { useMemo, useState } from "react";
import { CARD_CATEGORIES, cardsInCategory, type Flashcard } from "../data/practicalData";
import { loadAllCardMarks, loadCardMark, saveCardMark, type CardMark } from "../lib/suiteStorage";
import { navigate } from "../lib/router";

interface Props {
  category: string;
}

function weightedOrder(cards: Flashcard[]): Flashcard[] {
  const marks = loadAllCardMarks();
  const rank = (card: Flashcard) => {
    const mark = marks[card.id];
    if (mark === "needs-practice") return 0;
    if (!mark) return 1;
    return 2;
  };
  return [...cards].sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title));
}

export function FlashcardsPage({ category }: Props) {
  const pool = useMemo(() => weightedOrder(cardsInCategory(category)), [category]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const card = pool[index % Math.max(pool.length, 1)];
  const mark = card ? loadCardMark(card.id) : null;

  if (!card) {
    return (
      <main className="page">
        <p>No cards in this set.</p>
        <button type="button" onClick={() => navigate("/")}>
          Home
        </button>
      </main>
    );
  }

  function go(next: number) {
    setIndex(next);
    setFlipped(false);
    setRevealed(new Set());
  }

  function markCard(value: CardMark) {
    saveCardMark(card.id, value);
    go((index + 1) % pool.length);
  }

  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <p className="eyebrow">Practical revision</p>
        <h1>Flashcards</h1>
        <p className="lede">
          Flip the card, or reveal one field at a time. Cards marked “needs practice” come first.
        </p>
      </header>

      <div className="filter-row">
        {CARD_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={category === item.id || (!category && item.id === "all") ? "chip chip-on" : "chip"}
            onClick={() => {
              navigate(`/flashcards?category=${item.id}`);
              setIndex(0);
              setFlipped(false);
              setRevealed(new Set());
            }}
          >
            {item.title}
          </button>
        ))}
      </div>

      <article className={`flash-card ${flipped ? "flash-flipped" : ""}`}>
        <p className="eyebrow">
          {card.group} · {index + 1}/{pool.length}
        </p>
        <h2>{card.title}</h2>
        {mark && <p className="muted">{mark === "got-it" ? "Marked got it" : "Needs practice"}</p>}
        {!flipped ? (
          <p>Recall the fields, then flip or reveal them one by one.</p>
        ) : (
          <dl className="field-list">
            {card.fields.map((field) => (
              <div key={field.label}>
                <dt>{field.label}</dt>
                <dd>{field.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {!flipped && (
          <div className="field-reveal">
            {card.fields.map((field) => (
              <button
                key={field.label}
                type="button"
                className="reveal-btn"
                onClick={() =>
                  setRevealed((prev) => {
                    const next = new Set(prev);
                    if (next.has(field.label)) next.delete(field.label);
                    else next.add(field.label);
                    return next;
                  })
                }
              >
                {revealed.has(field.label) ? `${field.label}: ${field.value}` : `Reveal ${field.label}`}
              </button>
            ))}
          </div>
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
