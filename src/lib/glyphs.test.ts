import { describe, expect, it } from "vitest";
import { GLYPHS } from "./glyphs";
import { products } from "./products";

describe("GLYPHS", () => {
  it.each(products.map((p) => p.slug))("has path data for %s", (slug) => {
    expect(GLYPHS[slug]?.length).toBeGreaterThan(0);
    for (const d of GLYPHS[slug]) expect(d).toMatch(/^M/);
  });
});
