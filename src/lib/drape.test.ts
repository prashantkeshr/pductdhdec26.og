import { describe, expect, it } from "vitest";
import { drapeShape, paintDrape } from "./drape";

describe("drapeShape", () => {
  const shape = drapeShape(1000, 400);

  it("is one unbroken length from the foot of one side to the foot of the other", () => {
    expect(shape[0].p[0]).toEqual([8, 414]);
    expect(shape.at(-1)!.p[3]).toEqual([992, 414]);
    shape.slice(1).forEach((s, i) => {
      expect(s.p[0]).toEqual(shape[i].p[3]);
      expect(s.from).toBe(shape[i].to);
    });
  });
});

describe("paintDrape", () => {
  it("paints red round the top and sides and leaves the middle clear", () => {
    const [width, height] = [360, 380];
    const pixels = new Uint8ClampedArray(width * height * 4);
    paintDrape(pixels, width, height, drapeShape(300, 300), { radius: 24, scale: 1, left: -30, top: -50 });
    const at = (x: number, y: number) => pixels.slice(((y + 50) * width + (x + 30)) * 4).slice(0, 4);
    for (const [x, y] of [[150, -12], [6, 120], [294, 120]]) {
      const [r, g, b, a] = at(x, y);
      expect(a).toBe(255);
      expect(r).toBeGreaterThan(g * 2);
      expect(r).toBeGreaterThan(b * 2);
    }
    expect(at(150, 150)[3]).toBe(0);
  });
});
