import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GLYPHS } from "./glyphs";
import { BOOK_COVERS, LOGOS, ORG_LOGO } from "./logos";
import { products } from "./products";

const publicFile = (url: string) => join(__dirname, "../../public", url);

describe("product icons", () => {
  it.each(products.map((p) => p.slug))("%s has a logo file or a glyph", (slug) => {
    if (LOGOS[slug]) expect(existsSync(publicFile(LOGOS[slug]))).toBe(true);
    else expect(GLYPHS[slug]?.length).toBeGreaterThan(0);
  });

  it("keeps a glyph only for a product without a logo", () => {
    expect(Object.keys(GLYPHS)).toEqual(["books-cs", "sketch"]);
    for (const d of Object.values(GLYPHS).flat()) expect(d).toMatch(/^M/);
  });

  it("has no logo entry for an unknown product, and no unused logo file", () => {
    const slugs = products.map((p) => p.slug);
    for (const slug of Object.keys(LOGOS)) expect(slugs).toContain(slug);
    const used = Object.values(LOGOS).map((url) => url.replace("/products/", ""));
    const files = readdirSync(publicFile("/products")).filter((f) => !f.includes("-og."));
    expect(files.sort()).toEqual(used.sort());
  });

  it("has a cover file for the book", () => {
    expect(existsSync(publicFile(BOOK_COVERS["books-cs"]))).toBe(true);
  });

  it("keeps every logo and cover at 60 KB or less", () => {
    for (const url of [...Object.values(LOGOS), ...Object.values(BOOK_COVERS), ORG_LOGO]) {
      expect(statSync(publicFile(url)).size, url).toBeLessThanOrEqual(60 * 1024);
    }
  });
});
