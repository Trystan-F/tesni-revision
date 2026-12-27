import { useEffect, useRef, useState, type PointerEvent } from "react";

export interface ScanTransform {
  scale: number;
  x: number;
  y: number;
}

const MIN = 1;
const MAX = 5;

export function useScanViewport(onSelect: (labelId: string) => void) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<ScanTransform>({ scale: 1, x: 0, y: 0 });
  const transformRef = useRef(transform);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const lastTap = useRef(0);

  function commit(next: ScanTransform) {
    transformRef.current = next;
    setTransform(next);
  }

  function clamp(next: ScanTransform): ScanTransform {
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
    const prev = transformRef.current;
    const scale = Math.min(MAX, Math.max(MIN, nextScale));
    const ratio = scale / prev.scale;
    commit(
      clamp({
        scale,
        x: cx - (cx - prev.x) * ratio,
        y: cy - (cy - prev.y) * ratio,
      }),
    );
  }

  function zoomBy(factor: number) {
    const frame = frameRef.current;
    if (!frame) {
      commit(clamp({ ...transformRef.current, scale: transformRef.current.scale * factor }));
      return;
    }
    const rect = frame.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, transformRef.current.scale * factor);
  }

  function reset() {
    commit({ scale: 1, x: 0, y: 0 });
  }

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const factor = event.deltaY < 0 ? 1.12 : 0.89;
      zoomAt(event.clientX, event.clientY, transformRef.current.scale * factor);
    };
    frame.addEventListener("wheel", onWheel, { passive: false });
    return () => frame.removeEventListener("wheel", onWheel);
  }, []);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y),
        scale: transformRef.current.scale,
      };
      drag.current = null;
      return;
    }
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      ox: transformRef.current.x,
      oy: transformRef.current.y,
    };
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
    if (drag.current && transformRef.current.scale > 1) {
      const dx = event.clientX - drag.current.x;
      const dy = event.clientY - drag.current.y;
      commit(clamp({ ...transformRef.current, x: drag.current.ox + dx, y: drag.current.oy + dy }));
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
      zoomAt(event.clientX, event.clientY, transformRef.current.scale > 1.2 ? 1 : 2.4);
      lastTap.current = 0;
      return;
    }
    lastTap.current = now;

    const hit = document.elementFromPoint(event.clientX, event.clientY);
    const labelId = hit?.closest("[data-label-id]")?.getAttribute("data-label-id");
    if (labelId) onSelect(labelId);
  }

  return {
    frameRef,
    transform,
    reset,
    zoomBy,
    frameProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
}
