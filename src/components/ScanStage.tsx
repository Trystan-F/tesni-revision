import type { Scan, ScanLabel } from "../data/types";
import { useScanViewport } from "../lib/useScanViewport";

interface Props {
  scan: Scan;
  activeId: string | null;
  revealedIds: Set<string>;
  onSelect: (labelId: string) => void;
  showZoomControls?: boolean;
}

export function ScanStage({
  scan,
  activeId,
  revealedIds,
  onSelect,
  showZoomControls = false,
}: Props) {
  const viewport = useScanViewport(onSelect);

  return (
    <div className="viewer-frame" ref={viewport.frameRef} {...viewport.frameProps}>
      <div
        className="viewer-stage"
        style={{
          transform: `translate(-50%, -50%) translate(${viewport.transform.x}px, ${viewport.transform.y}px) scale(${viewport.transform.scale})`,
        }}
      >
        <img src={scan.imagePath} alt={`${scan.title}, ${scan.view}`} draggable={false} />
        {scan.labels.map((label) => (
          <LabelMasks
            key={label.id}
            label={label}
            active={label.id === activeId}
            revealed={revealedIds.has(label.id)}
          />
        ))}
      </div>
      {showZoomControls && (
        <div
          className="magnify-zoom"
          role="group"
          aria-label="Zoom"
          onPointerDown={(event) => event.stopPropagation()}
          onPointerUp={(event) => event.stopPropagation()}
        >
          <button type="button" onClick={() => viewport.zoomBy(1.25)} aria-label="Zoom in">
            +
          </button>
          <button type="button" onClick={() => viewport.zoomBy(1 / 1.25)} aria-label="Zoom out">
            −
          </button>
          <button type="button" onClick={viewport.reset}>
            Reset
          </button>
        </div>
      )}
    </div>
  );
}

function LabelMasks({
  label,
  active,
  revealed,
}: {
  label: ScanLabel;
  active: boolean;
  revealed: boolean;
}) {
  if (revealed) return null;
  return (
    <>
      {label.boxes.map((box, index) => (
        <button
          key={`${label.id}-${index}`}
          type="button"
          data-label-id={label.id}
          className={`mask ${active ? "mask-active" : ""}`}
          style={{
            left: `${box.x}%`,
            top: `${box.y}%`,
            width: `${box.width}%`,
            height: `${box.height}%`,
          }}
          aria-label={active ? "Active blanked label" : "Blanked label"}
        />
      ))}
    </>
  );
}
