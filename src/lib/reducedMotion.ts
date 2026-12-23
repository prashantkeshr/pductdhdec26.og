import { useSyncExternalStore } from "react";

const media = () => window.matchMedia("(prefers-reduced-motion: reduce)");

export const reducedMotionStore = {
  subscribe(onChange: () => void) {
    const query = media();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  },
  get: () => media().matches,
};

/**
 * False on the server and while hydrating, then the visitor's preference, so both renders agree.
 * framer-motion's hook of the same name differs between the two.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(reducedMotionStore.subscribe, reducedMotionStore.get, () => false);
}
