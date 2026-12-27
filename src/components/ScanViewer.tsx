import { useCallback, useState } from "react";
import type { Scan } from "../data/types";
import { MagnifyOverlay, type MagnifyAnswer } from "./MagnifyOverlay";
import { ScanStage } from "./ScanStage";

interface Props {
  scan: Scan;
  activeId: string | null;
  revealedIds: Set<string>;
  onSelect: (labelId: string) => void;
  answer?: MagnifyAnswer | null;
}

export function ScanViewer({ scan, activeId, revealedIds, onSelect, answer }: Props) {
  const [magnified, setMagnified] = useState(false);
  const closeMagnify = useCallback(() => setMagnified(false), []);

  return (
    <div className="viewer">
      <div className="viewer-toolbar">
        <button type="button" className="magnify-btn" onClick={() => setMagnified(true)}>
          Magnify
        </button>
      </div>
      <ScanStage
        key={scan.id}
        scan={scan}
        activeId={activeId}
        revealedIds={revealedIds}
        onSelect={onSelect}
      />
      {magnified && (
        <MagnifyOverlay
          scan={scan}
          activeId={activeId}
          revealedIds={revealedIds}
          onSelect={onSelect}
          onClose={closeMagnify}
          answer={answer}
        />
      )}
    </div>
  );
}
