"use client";

import { useSyncExternalStore } from "react";
import { festivalFor } from "@/lib/festival";

const never = () => () => {};

/** Null on the server and while hydrating: the build date must not decide what visitors see. */
export function useFestival() {
  // Held back for the first release: the page goes out without decoration.
  return useSyncExternalStore<ReturnType<typeof festivalFor>>(never, () => null, () => null);
}

/** A string of lights along the top of the nearest positioned box. */
export function Lights({ className = "top-0" }: { className?: string }) {
  if (!useFestival()) return null;
  return (
    <div aria-hidden="true" className={`lights ${className}`}>
      {Array.from({ length: 48 }, (_, i) => <span key={i} />)}
    </div>
  );
}

/** A six-armed crystal. */
const CRYSTAL = "M0-10V10M-8.7-5L8.7 5M-8.7 5L8.7-5M-3-9L0-6l3-3M-3 9L0 6l3 3M-9-1.5L-5.2-3l-.6-4M9 1.5L5.2 3l.6 4M-9 1.5L-5.2 3l-.6 4M9-1.5L5.2-3l.6-4";

/** Spread evenly without randomness: multiples of the golden ratio. */
const spread = (i: number, salt: number) => ((i + 1) * 0.618034 * salt) % 1;

/** Snow at Christmas, sparks at New Year, drifting over the page without getting in the way. */
export function Sky() {
  const festival = useFestival();
  if (!festival) return null;
  return (
    <div aria-hidden="true" className={`sky sky-${festival.id}`}>
      <span /><span />
      {festival.id === "christmas" &&
        Array.from({ length: 26 }, (_, i) => {
          const size = 9 + Math.round(spread(i, 7) * 13);
          const seconds = 14 + spread(i, 3) * 16;
          return (
            <svg key={i} viewBox="-11 -11 22 22" width={size} height={size} className="flake"
              style={{ left: `${spread(i, 1) * 100}%`, top: `${spread(i, 5) * 100}%`, animationDuration: `${seconds}s`, animationDelay: `${-spread(i, 11) * seconds}s` }}>
              <path d={CRYSTAL} />
            </svg>
          );
        })}
      {festival.id === "christmas" &&
        Array.from({ length: 14 }, (_, i) => (
          <i key={i} className="glint" style={{ left: `${spread(i, 13) * 100}%`, top: `${spread(i, 17) * 100}%`, animationDelay: `${-spread(i, 19) * 4}s` }} />
        ))}
    </div>
  );
}

export function Greeting() {
  const festival = useFestival();
  if (!festival) return null;
  return (
    <p className="greeting self-start rounded-full border border-outline-variant px-3 py-1 font-mono text-mono-sm text-on-surface">
      {festival.greeting} from Dhurta
    </p>
  );
}
