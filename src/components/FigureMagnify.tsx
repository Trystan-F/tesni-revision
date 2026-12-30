import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  alt: string;
  onClose: () => void;
}

export function FigureMagnify({ src, alt, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("magnify-open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.body.classList.remove("magnify-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  function zoom(next: number) {
    const clamped = Math.min(4, Math.max(1, next));
    setScale(clamped);
    if (clamped === 1) setOffset({ x: 0, y: 0 });
  }

  return (
    <div ref={overlayRef} className="magnify-overlay" role="dialog" aria-modal="true" aria-label={`Magnified ${alt}`}>
      <div className="magnify-top">
        <p className="magnify-title">{alt}</p>
        <div className="figure-zoom-controls">
          <button type="button" onClick={() => zoom(scale + 0.4)}>
            +
          </button>
          <button type="button" onClick={() => zoom(scale - 0.4)}>
            −
          </button>
        </div>
        <button type="button" className="magnify-close" onClick={onClose} aria-label="Close magnify">
          ×
        </button>
      </div>
      <div
        className="figure-magnify-frame"
        onWheel={(event) => {
          event.preventDefault();
          zoom(scale + (event.deltaY < 0 ? 0.2 : -0.2));
        }}
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
        }}
        onPointerMove={(event) => {
          if (!drag.current || scale === 1) return;
          setOffset({
            x: drag.current.ox + event.clientX - drag.current.x,
            y: drag.current.oy + event.clientY - drag.current.y,
          });
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
        />
      </div>
    </div>
  );
}

export function ZoomableFigure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [open, setOpen] = useState(false);
  return (
    <figure className="figure-card">
      <button type="button" className="figure-zoom-btn" onClick={() => setOpen(true)}>
        <img src={src} alt={alt} />
      </button>
      <figcaption>
        {caption}{" "}
        <button type="button" className="text-btn" onClick={() => setOpen(true)}>
          Magnify
        </button>
      </figcaption>
      {open && <FigureMagnify src={src} alt={alt} onClose={() => setOpen(false)} />}
    </figure>
  );
}
