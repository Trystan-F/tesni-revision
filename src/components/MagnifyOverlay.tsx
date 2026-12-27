import { useEffect, useRef } from "react";
import type { Scan, ScanLabel } from "../data/types";
import { AnswerPanel, type AttemptOutcome } from "./AnswerPanel";
import { ScanStage } from "./ScanStage";

export interface MagnifyAnswer {
  label: ScanLabel;
  resolved: AttemptOutcome | null;
  onResolved: (outcome: AttemptOutcome) => void;
  onMiss?: () => void;
  onNext?: () => void;
  nextLabel?: string;
}

interface Props {
  scan: Scan;
  activeId: string | null;
  revealedIds: Set<string>;
  onSelect: (labelId: string) => void;
  onClose: () => void;
  answer?: MagnifyAnswer | null;
}

export function MagnifyOverlay({
  scan,
  activeId,
  revealedIds,
  onSelect,
  onClose,
  answer,
}: Props) {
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
    <div
      ref={overlayRef}
      className="magnify-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Magnified ${scan.title}`}
    >
      <div className="magnify-top">
        <p className="magnify-title">
          {scan.title}
          <span>
            {" "}
            · {scan.modality} · {scan.view}
          </span>
        </p>
        <button type="button" className="magnify-close" onClick={onClose} aria-label="Close magnify">
          ×
        </button>
      </div>

      <ScanStage
        key={scan.id}
        scan={scan}
        activeId={activeId}
        revealedIds={revealedIds}
        onSelect={onSelect}
        showZoomControls
      />

      <div className="magnify-dock">
        {answer ? (
          <AnswerPanel
            key={`${answer.label.id}-${answer.resolved ?? "open"}`}
            label={answer.label}
            resolved={answer.resolved}
            onResolved={answer.onResolved}
            onMiss={answer.onMiss}
            onNext={answer.onNext}
            nextLabel={answer.nextLabel}
            compact
          />
        ) : (
          <p className="magnify-done">All labels on this scan are open.</p>
        )}
      </div>
    </div>
  );
}
