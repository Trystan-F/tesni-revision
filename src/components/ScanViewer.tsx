import { useRef, useState, type PointerEvent, type WheelEvent } from "react";
import type { Scan, ScanLabel } from "../data/types";

interface Props {
  scan: Scan;
  activeId: string | null;
  revealedIds: Set<string>;
  onSelect: (labelId: string) => void;
}

interface Transform {
  scale: number;
  x: number;
  y: number;
}

const MIN = 1;
const MAX = 5;

export function ScanViewer({ scan, activeId, revealedIds, onSelect }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<Transform>({ scale: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const lastTap = useRef(0);

  function clamp(next: Transform): Transform {
    const scale = Math.min(MAX, Math.max(MIN, next.scale));
    if (scale === 1) return { scale: 1, x: 0, y: 0 };
    const frame = frameRef.current;
    if (!frame) return { ...next, scale };
    const maxX = ((scale - 1) * frame.clientWidth) / 2 + 24;
    const maxY = ((scale - 1) * frame.clientHeight) / 2 + 24;
    return {
      scale,
      x: Math.min(maxX, Math.max(-maxX, next.x)),
      y: Math.min(maxY, Math.max(-maxY, next.y)),
    };
  }

  function zoomAt(clientX: number, clientY: number, nextScale: number) {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const cx = clientX - rect.left - rect.width / 2;
    const cy = clientY - rect.top - rect.height / 2;
    setTransform((prev) => {
      const scale = Math.min(MAX, Math.max(MIN, nextScale));
      const ratio = scale / prev.scale;
      return clamp({
        scale,
        x: cx - (cx - prev.x) * ratio,
        y: cy - (cy - prev.y) * ratio,
      });
    });
  }

  function onWheel(event: WheelEvent<HTMLDivElement>) {
    event.preventDefault();
    const factor = event.deltaY < 0 ? 1.12 : 0.89;
    zoomAt(event.clientX, event.clientY, transform.scale * factor);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale: transform.scale };
      drag.current = null;
      return;
    }
    drag.current = { x: event.clientX, y: event.clientY, ox: transform.x, oy: transform.y };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      zoomAt(midX, midY, pinch.current.scale * (dist / pinch.current.dist));
      return;
    }
    if (drag.current && transform.scale > 1) {
      const dx = event.clientX - drag.current.x;
      const dy = event.clientY - drag.current.y;
      setTransform((prev) => clamp({ ...prev, x: drag.current!.ox + dx, y: drag.current!.oy + dy }));
    }
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    drag.current = null;
    if (!start) return;
    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    if (moved > 8) return;

    const now = Date.now();
    if (now - lastTap.current < 280) {
      zoomAt(event.clientX, event.clientY, transform.scale > 1.2 ? 1 : 2.4);
      lastTap.current = 0;
      return;
    }
    lastTap.current = now;

    const hit = document.elementFromPoint(event.clientX, event.clientY);
    const labelId = hit?.closest("[data-label-id]")?.getAttribute("data-label-id");
    if (labelId) onSelect(labelId);
  }

  return (
    <div className="viewer">
      <div
        ref={frameRef}
        className="viewer-frame"
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="viewer-stage"
          style={{
            transform: `translate(-50%, -50%) translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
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
      </div>
      <div className="zoom-bar">
        <button type="button" onClick={() => setTransform((prev) => clamp({ ...prev, scale: prev.scale * 1.25 }))}>
          Zoom in
        </button>
        <button type="button" onClick={() => setTransform((prev) => clamp({ ...prev, scale: prev.scale / 1.25 }))}>
          Zoom out
        </button>
        <button type="button" onClick={() => setTransform({ scale: 1, x: 0, y: 0 })}>
          Reset zoom
        </button>
      </div>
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
