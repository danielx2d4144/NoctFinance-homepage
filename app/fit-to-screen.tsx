"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Scales a section down just far enough to be taken in without scrolling.
   Nothing is rearranged and no part is trimmed: the heading, the tabs, the
   drawing and the write-up all shrink together, by the same amount, and only
   on windows too short to hold the section at full size. */
export function FitToScreen({
  children,
  reserve = 104,
  min = 0.74,
}: {
  children: ReactNode;
  /** Room left for the sticky nav and a little breathing space. */
  reserve?: number;
  /** Below this the type would be too small to read, so we stop and let it scroll. */
  min?: number;
}) {
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    /* Only the two-column desktop layout is worth scaling. On a phone the
       section is several screens tall whatever we do. */
    const wide = window.matchMedia("(min-width: 900px)");

    const measure = () => {
      const el = inner.current;
      if (!el) return;
      /* offsetHeight is the laid-out height and ignores the transform, so this
         never feeds back into itself. */
      const natural = el.offsetHeight;
      if (!natural) return;
      const k = wide.matches ? Math.min(1, Math.max(min, (window.innerHeight - reserve) / natural)) : 1;
      setScale(k);
      setHeight(k < 1 ? Math.round(natural * k) : null);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(inner.current as Element);
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, [reserve, min]);

  return (
    <div className="fit" style={height ? { height } : undefined}>
      <div ref={inner} className="fit-in" style={scale < 1 ? { transform: `scale(${scale})` } : undefined}>
        {children}
      </div>
    </div>
  );
}
