import { isExamScan } from "../data/exam";
import { scans } from "../data/scans";
import { SECTIONS, type SectionId, type StatsMap } from "../data/types";
import { masteryPercent } from "../lib/storage";
import { navigate } from "../lib/router";

interface Props {
  stats: StatsMap;
  section: string;
  examOnly: boolean;
  onSection: (section: string) => void;
  onExamOnly: (examOnly: boolean) => void;
}

export function ImagingPage({ stats, section, examOnly, onSection, onExamOnly }: Props) {
  const filters = [{ id: "all", title: examOnly ? "Exam scans" : "All 27 scans" }, ...SECTIONS];
  const visible = scans.filter((scan) => {
    if (examOnly && !isExamScan(scan.id)) return false;
    if (section !== "all" && scan.section !== section) return false;
    return true;
  });

  return (
    <main className="page">
      <header className="hero">
        <button type="button" className="text-btn" onClick={() => navigate("/")}>
          Home
        </button>
        <p className="eyebrow">Theory station 1 · 30%</p>
        <h1>Radiographic imaging</h1>
        <p className="lede">
          Name the modality, view and masked landmarks, then rehearse structure–function and pathology.
        </p>
      </header>

      <section className="drill-card">
        <div>
          <p className="eyebrow">Random drill</p>
          <h2>One landmark at a time</h2>
          <p>Unseen and previously missed labels come up more often.</p>
        </div>
        <div className="filter-row" role="group" aria-label="Scan set">
          <button type="button" className={examOnly ? "chip chip-on" : "chip"} onClick={() => onExamOnly(true)}>
            Exam only (22)
          </button>
          <button type="button" className={!examOnly ? "chip chip-on" : "chip"} onClick={() => onExamOnly(false)}>
            All 27
          </button>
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
          onClick={() => navigate(`/drill?section=${section}&exam=${examOnly ? "1" : "0"}`)}
        >
          Start random drill
        </button>
      </section>

      {SECTIONS.map((group) => {
        const groupScans = visible.filter((scan) => scan.section === (group.id as SectionId));
        if (!groupScans.length) return null;
        return (
          <section key={group.id} className="section-block">
            <div className="section-head">
              <h2>{group.title}</h2>
              <p>{group.blurb}</p>
            </div>
            <div className="scan-grid">
              {groupScans.map((scan) => {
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
                      {isExamScan(scan.id) ? (
                        <span className="badge badge-exam">Exam</span>
                      ) : (
                        <span className="badge badge-soft">Practice only</span>
                      )}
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
        );
      })}
    </main>
  );
}
