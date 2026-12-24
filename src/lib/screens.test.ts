import { afterEach, describe, expect, it, vi } from "vitest";
import { SCREENS, settleWithin } from "./screens";

describe("SCREENS", () => {
  it("opens on eport, not Search", () => {
    expect(SCREENS[0].slug).toBe("eport");
  });
});

describe("settleWithin", () => {
  afterEach(() => { vi.useRealTimers(); });

  it("gives up on a picture that never decodes", async () => {
    vi.useFakeTimers();
    const done = vi.fn();
    settleWithin(new Promise(() => {}), 3000).then(done);
    await vi.advanceTimersByTimeAsync(2999);
    expect(done).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(done).toHaveBeenCalled();
  });

  it("does not wait once the pictures are ready, or have failed", async () => {
    await expect(settleWithin(Promise.resolve(), 60_000)).resolves.toBeUndefined();
    await expect(settleWithin(Promise.reject(new Error("broken")), 60_000)).resolves.toBeUndefined();
  });
});
