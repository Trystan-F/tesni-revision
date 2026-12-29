import type { PhysioItem } from "../data/physio";
import { useScanViewport } from "../lib/useScanViewport";

interface Props {
  item: PhysioItem;
  examView: boolean;
  showZoomControls?: boolean;
}

export function DiagramStage({ item, examView, showZoomControls = false }: Props) {
  const viewport = useScanViewport(() => undefined);
  const zoomable = showZoomControls;

  if (!item.imagePath) {
    return (
      <div className="concept-frame">
        <p className="eyebrow">No diagram in exam catalogue — concept revision</p>
        <h2>{item.title}</h2>
        <p>{item.definition}</p>
      </div>
    );
  }

  return (
    <div
      className={zoomable ? "diagram-frame diagram-frame-zoom" : "diagram-frame"}
      ref={zoomable ? viewport.frameRef : undefined}
      {...(zoomable ? viewport.frameProps : {})}
    >
      <div
        className={zoomable ? "diagram-stage diagram-stage-zoom" : "diagram-stage"}
        style={
          zoomable
            ? {
                transform: `translate(-50%, -50%) translate(${viewport.transform.x}px, ${viewport.transform.y}px) scale(${viewport.transform.scale})`,
              }
            : undefined
        }
      >
        <img src={item.imagePath} alt={item.title} draggable={false} />
        {examView &&
          item.masks.map((mask) => (
            <span
              key={mask.id}
              className="diagram-mask"
              style={{
                left: `${mask.x}%`,
                top: `${mask.y}%`,
                width: `${mask.width}%`,
                height: `${mask.height}%`,
                background: mask.fill,
              }}
            />
          ))}
      </div>
      {zoomable && (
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
