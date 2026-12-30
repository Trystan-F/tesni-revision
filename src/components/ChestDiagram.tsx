import type { ChestView, MarkingPoint } from "../data/marking";

interface Props {
  view: ChestView;
  points: MarkingPoint[];
  activeId?: string | null;
  revealed?: Set<string>;
  onPick?: (id: string) => void;
}

export function ChestDiagram({ view, points, activeId, revealed, onPick }: Props) {
  const visible = points.filter((point) => point.view === view);

  return (
    <div className="chest-wrap">
      <svg className="chest-svg" viewBox="0 0 100 100" role="img" aria-label={`${view} chest schematic`}>
        <rect x="0" y="0" width="100" height="100" fill="#f4efe6" />
        {view === "anterior" ? <AnteriorChest /> : <PosteriorChest />}
        {visible.map((point) => {
          const shown = !revealed || revealed.has(point.id) || activeId === point.id;
          return (
            <g key={point.id}>
              <circle
                cx={point.x}
                cy={point.y}
                r={activeId === point.id ? 3.4 : 2.8}
                className={activeId === point.id ? "chest-dot chest-dot-on" : "chest-dot"}
                onClick={() => onPick?.(point.id)}
              />
              {shown && (
                <text x={point.x > 50 ? point.x + 3.6 : point.x - 5.4} y={point.y - 2.4} className="chest-label">
                  {point.order}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <p className="muted">
        Schematic {view} chest for placing and identifying landmarks. Distances such as 3 cm and 9 cm are learned from
        the marking sheet, not measured on this drawing.
      </p>
    </div>
  );
}

function AnteriorChest() {
  return (
    <g fill="none" stroke="#6b5a48" strokeWidth="0.6">
      <path d="M50 8 v10" />
      <path d="M38 18 h24" />
      <path d="M42 20 v42" />
      <path d="M58 20 v42" />
      <path d="M50 20 v46" strokeDasharray="1.5 1.2" />
      {[24, 28, 32, 36, 40, 44, 48, 52, 56, 60].map((y, index) => (
        <path key={y} d={`M${28 - index} ${y} Q50 ${y + 3} ${72 + index} ${y}`} />
      ))}
      <path d="M30 18 Q22 40 24 70" />
      <path d="M70 18 Q78 40 76 70" />
      <text x="52" y="8" className="chest-caption">
        Midline
      </text>
      <text x="8" y="12" className="chest-caption">
        Patient right
      </text>
      <text x="78" y="12" className="chest-caption">
        Patient left
      </text>
    </g>
  );
}

function PosteriorChest() {
  return (
    <g fill="none" stroke="#6b5a48" strokeWidth="0.6">
      <path d="M50 10 v78" />
      <path d="M28 22 h16 l-2 28 h-12 z" />
      <path d="M56 22 h16 l2 28 h-12 z" />
      {[28, 34, 40, 46, 52, 58, 64, 70, 76].map((y) => (
        <path key={y} d={`M30 ${y} h40`} />
      ))}
      <text x="46" y="8" className="chest-caption">
        Spine
      </text>
      <text x="47" y="16" className="chest-caption">
        C7
      </text>
      <text x="46" y="74" className="chest-caption">
        T10
      </text>
    </g>
  );
}
