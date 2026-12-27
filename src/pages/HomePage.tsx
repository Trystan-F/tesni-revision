import { scans } from "../data/scans";
import { SECTIONS, type SectionId, type StatsMap } from "../data/types";
import { masteryPercent } from "../lib/storage";
import { navigate } from "../lib/router";
import { revisionModes } from "../modes/registry";

interface Props {
  stats: StatsMap;
  section: string;
  onSection: (section: string) => void;
}

export function HomePage({ stats, section, onSection }: Props) {
  const filters = [{ id: "all", title: "All 27 scans" }, ...SECTIONS];

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">Cardiff University · HCT358</p>
        <h1>Imaging revision</h1>
        <p className="lede">
          Masked anatomy labels for physiotherapy revision. Work through one scan, or let the drill
          bring back the landmarks that still need practice.
        </p>
      </header>

      <section className="drill-card">
        <div>
          <p className="eyebrow">Random drill</p>
          <h2>One landmark at a time</h2>
          <p>Unseen and previously missed labels come up more often.</p>
        </div>
        <div className="filter-row" role="group" aria-label="Drill region">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={section === item.id ? "chip chip-on" : "chip"}
              onClick={() => onSection(item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="primary wide"
          onClick={() => navigate(`/drill?section=${section}`)}
        >
          Start random drill
        </button>
      </section>

      <section className="mode-strip" aria-label="Revision modes">
        {revisionModes.map((mode) => (
          <article key={mode.id} className={mode.available ? "mode" : "mode mode-soon"}>
            <h3>{mode.title}</h3>
            <p>{mode.description}</p>
          </article>
        ))}
      </section>

      {SECTIONS.map((group) => (
        <section key={group.id} className="section-block">
          <div className="section-head">
            <h2>{group.title}</h2>
            <p>{group.blurb}</p>
          </div>
          <div className="scan-grid">
            {scans
              .filter((scan) => scan.section === (group.id as SectionId))
              .map((scan) => {
                const progress = masteryPercent(
                  stats,
                  scan.id,
                  scan.labels.map((label) => label.id),
                );
                return (
                  <button
                    key={scan.id}
                    type="button"
                    className="scan-card"
                    onClick={() => navigate(`/study/${scan.id}`)}
                  >
                    <span className="thumb">
                      <img src={scan.imagePath} alt="" />
                      {scan.labels.flatMap((label) =>
                        label.boxes.map((box, index) => (
                          <span
                            key={`${label.id}-${index}`}
                            className="thumb-mask"
                            style={{
                              left: `${box.x}%`,
                              top: `${box.y}%`,
                              width: `${box.width}%`,
                              height: `${box.height}%`,
                            }}
                          />
                        )),
                      )}
                    </span>
                    <div className="scan-meta">
                      <span className="badge">{scan.modality}</span>
                      <span className="badge badge-soft">{scan.view}</span>
                    </div>
                    <strong>{scan.title}</strong>
                    <span className="muted">
                      {scan.labels.length} labels · {progress}% mastered
                    </span>
                    <span className="progress" aria-hidden="true">
                      <span style={{ width: `${progress}%` }} />
                    </span>
                  </button>
                );
              })}
          </div>
        </section>
      ))}
    </main>
  );
}
