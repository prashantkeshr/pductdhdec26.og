import { describe, expect, it } from "vitest";
import { nearestMiddle } from "./nearest";

const box = (top: number) => ({ top, bottom: top + 200 });

describe("nearestMiddle", () => {
  it("picks the box closest to the middle of the screen", () => {
    expect(nearestMiddle([box(-100), box(280), box(600)], 800)).toBe(1);
    expect(nearestMiddle([box(100), box(700)], 800)).toBe(0);
  });

  it("picks none when all are out of sight", () => {
    expect(nearestMiddle([box(-300), box(900)], 800)).toBeNull();
    expect(nearestMiddle([], 800)).toBeNull();
  });
});
