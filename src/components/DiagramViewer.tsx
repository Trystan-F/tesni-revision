import { useCallback, useEffect, useRef, useState } from "react";
import type { PhysioItem } from "../data/physio";
import { DiagramStage } from "./DiagramStage";

interface Props {
  item: PhysioItem;
  examView: boolean;
}

export function DiagramViewer({ item, examView }: Props) {
  const [magnified, setMagnified] = useState(false);
  const close = useCallback(() => setMagnified(false), []);

  return (
    <div className="diagram-viewer">
      <div className="viewer-toolbar">
        <button type="button" className="magnify-btn" onClick={() => setMagnified(true)}>
          Magnify
        </button>
      </div>
      <DiagramStage key={`${item.id}-${examView}`} item={item} examView={examView} />
      {magnified && <DiagramMagnify item={item} examView={examView} onClose={close} />}
    </div>
  );
}

function DiagramMagnify({
  item,
  examView,
  onClose,
}: {
  item: PhysioItem;
  examView: boolean;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("magnify-open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const overlay = overlayRef.current;
    const viewport = window.visualViewport;
    const sync = () => {
      if (!overlay) return;
      if (!viewport) {
        overlay.style.top = "0px";
        overlay.style.left = "0px";
        overlay.style.width = "100%";
        overlay.style.height = "100dvh";
        return;
      }
      overlay.style.top = `${viewport.offsetTop}px`;
      overlay.style.left = `${viewport.offsetLeft}px`;
      overlay.style.width = `${viewport.width}px`;
      overlay.style.height = `${viewport.height}px`;
    };
    sync();
    viewport?.addEventListener("resize", sync);
    viewport?.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("magnify-open");
      window.removeEventListener("keydown", onKey);
      viewport?.removeEventListener("resize", sync);
      viewport?.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [onClose]);

  return (
    <div ref={overlayRef} className="magnify-overlay" role="dialog" aria-modal="true" aria-label={`Magnified ${item.title}`}>
      <div className="magnify-top">
        <p className="magnify-title">
          {item.title}
          <span>
            {" "}
            · {item.weekLabel} · {item.process}
          </span>
        </p>
        <button type="button" className="magnify-close" onClick={onClose} aria-label="Close magnify">
          ×
        </button>
      </div>
      <DiagramStage key={`${item.id}-${examView}-mag`} item={item} examView={examView} showZoomControls />
    </div>
  );
}
