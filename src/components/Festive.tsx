"use client";

import { useSyncExternalStore } from "react";
import { festivalFor } from "@/lib/festival";

const never = () => () => {};

/** Null on the server and while hydrating: the build date must not decide what visitors see. */
export function useFestival() {
  return useSyncExternalStore(never, () => festivalFor(new Date(), window.location.search), () => null);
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

/** Snow at Christmas, sparks at New Year, drifting over the page without getting in the way. */
export function Sky() {
  const festival = useFestival();
  if (!festival) return null;
  return <div aria-hidden="true" className={`sky sky-${festival.id}`}><span /><span /></div>;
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
