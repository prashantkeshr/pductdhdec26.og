"use client";

import type { CSSProperties } from "react";
import { useDrawOnView } from "@/lib/draw";

export interface Stroke {
  d: string;
  /** A theme colour name; the outline colour when left out. */
  ink?: "tertiary" | "secondary" | "on-surface";
}

/** Original line drawing for a section. Decorative; it draws itself once when scrolled to. */
export default function LineArt({ strokes }: { strokes: Stroke[] }) {
  const [ref, state] = useDrawOnView<SVGSVGElement>();
  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 400 280" data-draw={state} className="line-art h-auto w-full">
      {strokes.map(({ d, ink = "outline" }, i) => (
        <path key={d} d={d} pathLength={1} stroke={`var(--color-${ink})`} style={{ "--i": i } as CSSProperties} />
      ))}
    </svg>
  );
}
