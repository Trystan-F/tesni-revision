import { useState } from "react";
import { pathologies, pathologyById } from "../data/pathologies";
import { loadPathologyNote, savePathologyNote } from "../lib/suiteStorage";
import { navigate } from "../lib/router";

export function PathologiesPage() {
  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <p className="eyebrow">Theory phase 3 · Practical adaptation</p>
        <h1>Pathologies and synthesis</h1>
        <p className="lede">
          The eight exam conditions. Use each card to rehearse how findings change and what that means
          for function.
        </p>
      </header>
      <div className="station-grid">
        {pathologies.map((item) => (
          <article key={item.id} className="station-card">
            <p className="eyebrow">{item.week}</p>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <button type="button" className="primary" onClick={() => navigate(`/pathologies/${item.id}`)}>
              Open card
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

export function PathologyDetailPage({ pathologyId }: { pathologyId: string }) {
  const item = pathologyById(pathologyId);
  const [note, setNote] = useState(() => (item ? loadPathologyNote(item.id) : ""));

  if (!item) {
    return (
      <main className="page">
        <p>That pathology is not in the exam set.</p>
        <button type="button" onClick={() => navigate("/pathologies")}>
          Back
        </button>
      </main>
    );
  }

  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/pathologies")}>
          Pathologies
        </button>
        <p className="eyebrow">{item.week}</p>
        <h1>{item.title}</h1>
        <p className="lede">{item.summary}</p>
      </header>

      <section className="phase-card">
        <h2>Findings that change</h2>
        <ul>
          {item.findings.map((finding) => (
            <li key={finding}>{finding}</li>
          ))}
        </ul>
      </section>
      <section className="phase-card">
        <h2>Functional impact</h2>
        <ul>
          {item.functionImpact.map((finding) => (
            <li key={finding}>{finding}</li>
          ))}
        </ul>
      </section>
      <section className="phase-card">
        <h2>Practical station 3 prompts</h2>
        <ul>
          {item.adaptation.map((finding) => (
            <li key={finding}>{finding}</li>
          ))}
        </ul>
        <p className="muted">Links: {item.links.join(" · ")}</p>
      </section>
      <section className="phase-card">
        <h2>My notes</h2>
        <textarea
          className="note-box"
          value={note}
          onChange={(event) => {
            setNote(event.target.value);
            savePathologyNote(item.id, event.target.value);
          }}
          placeholder="Write the adaptation answer you would give after the assessment skill."
        />
      </section>
    </main>
  );
}
