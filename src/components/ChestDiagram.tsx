import {
  CHEST_VIEWBOX,
  CLAVICLE_Y,
  MAL_CM,
  MCL_CM,
  MIDLINE_X,
  ribY,
  sideSign,
  STERNAL_ANGLE_Y,
  vertebraY,
  xFromMidline,
} from "../data/chestGeometry";
import { outlinesFor, type ChestView, type MarkingGroup, type MarkingPoint } from "../data/marking";

interface Props {
  view: ChestView;
  group: MarkingGroup | "all";
  points: MarkingPoint[];
  activeId?: string | null;
  revealed?: Set<string>;
  showOutlines?: boolean;
  onPick?: (id: string) => void;
}

export function ChestDiagram({ view, group, points, activeId, revealed, showOutlines, onPick }: Props) {
  const visible = points.filter((point) => point.view === view);
  const outlines = outlinesFor(group, view);

  return (
    <div className="chest-wrap">
      <svg
        className="chest-svg"
        viewBox={`0 0 ${CHEST_VIEWBOX.width} ${CHEST_VIEWBOX.height}`}
        role="img"
        aria-label={`${view} chest schematic`}
      >
        <rect x="0" y="0" width={CHEST_VIEWBOX.width} height={CHEST_VIEWBOX.height} fill="#f4efe6" />
        {view === "anterior" ? <AnteriorChest /> : <PosteriorChest />}
        {showOutlines &&
          outlines.map((outline) => {
            const coords = outline.pointIds
              .map((id) => visible.find((point) => point.id === id))
              .filter((point): point is MarkingPoint => Boolean(point));
            if (coords.length < 2) return null;
            if (revealed && !outline.pointIds.every((id) => revealed.has(id) || id === activeId)) return null;
            return (
              <polyline
                key={outline.id}
                className="chest-outline"
                points={coords.map((point) => `${point.x},${point.y}`).join(" ")}
              />
            );
          })}
        <rect
          x="0"
          y="0"
          width={CHEST_VIEWBOX.width}
          height={CHEST_VIEWBOX.height}
          fill="transparent"
          onClick={(event) => {
            if (!onPick) return;
            const svg = event.currentTarget.ownerSVGElement;
            if (!svg) return;
            const box = svg.getBoundingClientRect();
            const x = ((event.clientX - box.left) / box.width) * CHEST_VIEWBOX.width;
            const y = ((event.clientY - box.top) / box.height) * CHEST_VIEWBOX.height;
            const nearest = visible
              .map((point) => ({ point, dist: Math.hypot(point.x - x, point.y - y) }))
              .sort((a, b) => a.dist - b.dist)[0];
            if (nearest && nearest.dist <= 22) onPick(nearest.point.id);
          }}
        />
        {visible.map((point) => {
          const shown = !revealed || revealed.has(point.id) || activeId === point.id;
          const labelRight = point.x >= MIDLINE_X;
          return (
            <g key={point.id} pointerEvents="none">
              <circle
                cx={point.x}
                cy={point.y}
                r={activeId === point.id ? 8 : 6.5}
                className={activeId === point.id ? "chest-dot chest-dot-on" : "chest-dot"}
              />
              {shown && (
                <text
                  x={point.x + (labelRight ? 11 : -11)}
                  y={point.y - 9}
                  textAnchor={labelRight ? "start" : "end"}
                  className="chest-label"
                >
                  {point.order}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <p className="muted">
        {view === "anterior" ? "Anterior" : "Posterior"} view. Points sit on the named rib, cartilage border, space or
        vertebral level. Distances use the same scale as the drawing: 3 cm, 9 cm, 2.5 cm and 1.75 cm.
      </p>
    </div>
  );
}

function AnteriorChest() {
  const ribs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  return (
    <g>
      <path d="M200 42 v28" fill="none" stroke="#6b5a48" strokeWidth="2" />
      <path d="M168 70 h64 v18 h-10 v250 h-44 v-250 h-10 z" fill="#efe4d2" stroke="#6b5a48" strokeWidth="1.6" />
      <path d={`M176 ${STERNAL_ANGLE_Y} h48`} stroke="#8a3d32" strokeWidth="2" />
      <text x="252" y={STERNAL_ANGLE_Y + 4} className="chest-caption">
        Sternal angle
      </text>
      <path d={`M${xFromMidline("anterior", "right", 3.2)} ${CLAVICLE_Y} Q150 78 118 92`} fill="none" stroke="#6b5a48" strokeWidth="3" />
      <path d={`M${xFromMidline("anterior", "left", 3.2)} ${CLAVICLE_Y} Q250 78 282 92`} fill="none" stroke="#6b5a48" strokeWidth="3" />
      {ribs.map((rib) => (
        <g key={rib}>
          <path d={ribPath("anterior", "right", rib)} fill="none" stroke="#6b5a48" strokeWidth="1.5" />
          <path d={ribPath("anterior", "left", rib)} fill="none" stroke="#6b5a48" strokeWidth="1.5" />
          <text x={xFromMidline("anterior", "right", 1.1)} y={ribY("anterior", rib, 1.1) + 4} className="chest-caption">
            {rib}
          </text>
          <text x={xFromMidline("anterior", "left", 1.1)} y={ribY("anterior", rib, 1.1) + 4} className="chest-caption">
            {rib}
          </text>
        </g>
      ))}
      <path
        d={`M${xFromMidline("anterior", "right", MCL_CM)} 96 V${ribY("anterior", 10, MCL_CM) + 16}`}
        stroke="#3d6f8a"
        strokeDasharray="5 4"
        fill="none"
      />
      <path
        d={`M${xFromMidline("anterior", "left", MCL_CM)} 96 V${ribY("anterior", 10, MCL_CM) + 16}`}
        stroke="#3d6f8a"
        strokeDasharray="5 4"
        fill="none"
      />
      <path
        d={`M${xFromMidline("anterior", "right", MAL_CM)} 110 V${ribY("anterior", 10, MAL_CM) + 18}`}
        stroke="#6a4f8a"
        strokeDasharray="4 4"
        fill="none"
      />
      <path
        d={`M${xFromMidline("anterior", "left", MAL_CM)} 110 V${ribY("anterior", 10, MAL_CM) + 18}`}
        stroke="#6a4f8a"
        strokeDasharray="4 4"
        fill="none"
      />
      <line x1={MIDLINE_X} y1="70" x2={MIDLINE_X} y2={ribY("anterior", 10, 0) + 20} stroke="#8a3d32" strokeDasharray="3 4" />
      <text x="200" y="28" textAnchor="middle" className="chest-caption">
        Midline
      </text>
      <text x="28" y="28" className="chest-caption">
        Patient right
      </text>
      <text x="300" y="28" className="chest-caption">
        Patient left
      </text>
      <text x={xFromMidline("anterior", "left", MCL_CM) + 4} y="92" className="chest-caption">
        MCL
      </text>
      <text x={xFromMidline("anterior", "left", MAL_CM) - 28} y="108" className="chest-caption">
        MAL
      </text>
    </g>
  );
}

function PosteriorChest() {
  const ribs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const vertebrae: Array<"C7" | number> = ["C7", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  return (
    <g>
      <rect x="188" y="64" width="24" height="400" rx="8" fill="#efe4d2" stroke="#6b5a48" />
      {vertebrae.map((level) => (
        <g key={String(level)}>
          <line x1="188" y1={vertebraY(level)} x2="212" y2={vertebraY(level)} stroke="#6b5a48" />
          <text x="168" y={vertebraY(level) + 4} textAnchor="end" className="chest-caption">
            {level === "C7" ? "C7" : `T${level}`}
          </text>
        </g>
      ))}
      {ribs.map((rib) => (
        <g key={rib}>
          <path d={ribPath("posterior", "right", rib)} fill="none" stroke="#6b5a48" strokeWidth="1.5" />
          <path d={ribPath("posterior", "left", rib)} fill="none" stroke="#6b5a48" strokeWidth="1.5" />
          <text x={xFromMidline("posterior", "right", 5.4)} y={ribY("posterior", rib, 5.4) - 4} className="chest-caption">
            {rib}
          </text>
        </g>
      ))}
      <path d="M220 150 L274 136 L292 230 L248 292 Z" fill="none" stroke="#6b5a48" strokeWidth="1.6" />
      <path d="M180 150 L126 136 L108 230 L152 292 Z" fill="none" stroke="#6b5a48" strokeWidth="1.6" />
      <line
        x1={xFromMidline("posterior", "right", 8.5)}
        y1="292"
        x2={xFromMidline("posterior", "right", 8.5)}
        y2={ribY("posterior", 10, 8.5)}
        stroke="#6b5a48"
        strokeDasharray="3 3"
      />
      <line
        x1={xFromMidline("posterior", "left", 8.5)}
        y1="292"
        x2={xFromMidline("posterior", "left", 8.5)}
        y2={ribY("posterior", 10, 8.5)}
        stroke="#6b5a48"
        strokeDasharray="3 3"
      />
      <text x="300" y="168" className="chest-caption">
        Scapula
      </text>
      <text x={xFromMidline("posterior", "right", 8.5) + 8} y={ribY("posterior", 10, 8.5) + 16} className="chest-caption">
        Scapular line
      </text>
      <text x="300" y="28" className="chest-caption">
        Patient right
      </text>
      <text x="28" y="28" className="chest-caption">
        Patient left
      </text>
      <text x="168" y="28" textAnchor="middle" className="chest-caption">
        Spine
      </text>
    </g>
  );
}

function ribPath(view: ChestView, side: "left" | "right", rib: number): string {
  const startCm = view === "anterior" ? 2.4 : 1.6;
  const endCm = view === "anterior" ? 17.5 : 16;
  const start = {
    x: xFromMidline(view, side, startCm),
    y: ribY(view, rib, startCm),
  };
  const end = {
    x: xFromMidline(view, side, endCm),
    y: ribY(view, rib, endCm),
  };
  const midX = (start.x + end.x) / 2 + sideSign(view, side) * 8;
  const midY = (start.y + end.y) / 2 + 6;
  return `M${start.x} ${start.y} Q${midX} ${midY} ${end.x} ${end.y}`;
}
