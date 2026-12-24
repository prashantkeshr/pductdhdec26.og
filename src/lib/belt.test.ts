import { describe, expect, it } from "vitest";
import { beltPlace } from "./belt";

const base = { count: 20, step: 80, width: 1000 };

describe("beltPlace", () => {
  it("moves an icon to the right as time passes", () => {
    expect(beltPlace({ ...base, index: 3, travel: 10 }).x).toBe(beltPlace({ ...base, index: 3, travel: 0 }).x + 10);
  });

  it("brings an icon back in from the left, out of sight, after a full lap", () => {
    const lap = base.count * base.step;
    expect(beltPlace({ ...base, index: 0, travel: lap }).x).toBe(beltPlace({ ...base, index: 0, travel: 0 }).x);
    expect(beltPlace({ ...base, index: 0, travel: 0 }).x).toBe(-base.step);
  });

  it("makes the icon in the middle the biggest and leaves far ones at normal size", () => {
    const at = (x: number) => beltPlace({ ...base, index: 0, travel: x + base.step }).scale;
    expect(at(500)).toBeCloseTo(1.45);
    expect(at(580)).toBeLessThan(at(500));
    expect(at(580)).toBeGreaterThan(1.05);
    expect(at(0)).toBeCloseTo(1);
  });
});
