import { describe, expect, it } from "vitest";
import { HUB_SLUGS } from "./select";
import { HUB_RINGS, hubPosition, opensOnClick, tooltipPlacement } from "./hub";

const positions = HUB_SLUGS.map((_, i) => hubPosition(i));
const radius = ({ x, y }: { x: number; y: number }) => Math.hypot(x - 50, y - 50);

describe("hubPosition", () => {
  it("starts at the top and alternates between the outer and inner ring", () => {
    expect(positions[0]).toEqual({ x: 50, y: 50 - HUB_RINGS.outer });
    positions.forEach((p, i) => expect(radius(p)).toBeCloseTo(i % 2 ? HUB_RINGS.inner : HUB_RINGS.outer, 1));
  });

  it("runs clockwise", () => {
    expect(positions[2]).toEqual({ x: 50 + HUB_RINGS.outer, y: 50 });
    expect(positions[4]).toEqual({ x: 50, y: 50 + HUB_RINGS.outer });
  });

  it("keeps a 56px icon inside and clear of its neighbours on a 282px stage", () => {
    const px = positions.map((p) => ({ x: (p.x / 100) * 282, y: (p.y / 100) * 282 }));
    px.forEach((a, i) => {
      expect(Math.min(a.x, a.y)).toBeGreaterThanOrEqual(28);
      expect(Math.max(a.x, a.y)).toBeLessThanOrEqual(282 - 28);
      px.slice(i + 1).forEach((b) => expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(64));
    });
  });
});

describe("tooltipPlacement", () => {
  it("opens toward the middle of the stage", () => {
    expect(tooltipPlacement(hubPosition(0))).toEqual({ side: "below", align: "center" });
    expect(tooltipPlacement(hubPosition(2))).toEqual({ side: "above", align: "end" });
    expect(tooltipPlacement(hubPosition(4))).toEqual({ side: "above", align: "center" });
    expect(tooltipPlacement(hubPosition(6))).toEqual({ side: "above", align: "start" });
  });
});

describe("opensOnClick", () => {
  const click = { pointerType: "touch", wasShowing: false, detail: 1 };

  it("makes the first touch or pen tap show the tooltip only", () => {
    expect(opensOnClick(click)).toBe(false);
    expect(opensOnClick({ ...click, pointerType: "pen" })).toBe(false);
  });

  it("opens on the second tap", () => {
    expect(opensOnClick({ ...click, wasShowing: true })).toBe(true);
  });

  it("opens at once for a mouse or the keyboard", () => {
    expect(opensOnClick({ ...click, pointerType: "mouse" })).toBe(true);
    expect(opensOnClick({ ...click, detail: 0 })).toBe(true);
  });
});
