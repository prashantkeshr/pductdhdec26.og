import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./reducedMotion";

/**
 * For a figure that draws itself. "static" shows full values: on the server, under reduced motion and
 * for a figure with any part on screen when first seen. One out of sight waits, then draws.
 */
export function useDrawOnView<T extends Element>() {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const [state, setState] = useState<"static" | "waiting" | "drawn">("static");

  useEffect(() => {
    if (reduced) return;
    let waited = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Also clears a "waiting" left from before reduced motion was switched on and off again.
        setState(waited ? "drawn" : "static");
        observer.disconnect();
      } else {
        waited = true;
        setState("waiting");
      }
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [reduced]);

  return [ref, reduced ? "static" : state] as const;
}
