import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { reducedMotionStore, useReducedMotion } from "./reducedMotion";

afterEach(() => vi.unstubAllGlobals());

function stubMedia(matches: boolean) {
  const media = { matches, addEventListener: vi.fn(), removeEventListener: vi.fn() };
  const matchMedia = vi.fn(() => media);
  vi.stubGlobal("window", { matchMedia });
  return { media, matchMedia };
}

describe("useReducedMotion", () => {
  it("is false in the server markup, which hydration repeats, even when the visitor prefers reduced motion", () => {
    stubMedia(true);
    const Probe = () => <>{String(useReducedMotion())}</>;
    expect(renderToStaticMarkup(<Probe />)).toBe("false");
  });

  it("reads and follows the media query in the browser", () => {
    const { media, matchMedia } = stubMedia(true);
    expect(reducedMotionStore.get()).toBe(true);
    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
    const notify = () => {};
    const unsubscribe = reducedMotionStore.subscribe(notify);
    expect(media.addEventListener).toHaveBeenCalledWith("change", notify);
    unsubscribe();
    expect(media.removeEventListener).toHaveBeenCalledWith("change", notify);
  });
});
