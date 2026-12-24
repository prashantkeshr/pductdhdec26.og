import { describe, expect, it } from "vitest";
import { clothShape, paintCloth, pointAt } from "./velvet";

describe("clothShape", () => {
  const shape = clothShape(1000, 14);
  const ends = shape.map((s) => s.p[3]);

  it("runs unbroken from past the left edge to past the right", () => {
    expect(shape[0].p[0][0]).toBe(-14);
    expect(ends.at(-1)![0]).toBe(1014);
    shape.slice(1).forEach((s, i) => expect(s.p[0]).toEqual(ends[i]));
  });

  it("peaks in the middle and is a mirror image", () => {
    expect(ends[3]).toEqual([500, -30]);
    const [x, y] = pointAt(shape[1].p, 0.5);
    const [mx, my] = pointAt(shape[6].p, 0.5);
    expect(mx).toBeCloseTo(1000 - x);
    expect(my).toBeCloseTo(y);
  });
});

describe("paintCloth", () => {
  it("paints dark red along the shape and leaves the rest clear", () => {
    const [width, height] = [228, 104];
    const pixels = new Uint8ClampedArray(width * height * 4);
    paintCloth(pixels, width, height, clothShape(200, 14), { radius: 14, scale: 1, left: -14, top: -64 });
    const at = (x: number, y: number) => pixels.slice(((y + 64) * width + (x + 14)) * 4).slice(0, 4);
    const [r, g, b, a] = at(100, -30);
    expect(a).toBe(255);
    expect(r).toBeGreaterThan(g * 2);
    expect(r).toBeGreaterThan(b * 2);
    expect(at(100, 30)[3]).toBe(0);
  });
});
