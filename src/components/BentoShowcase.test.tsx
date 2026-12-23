import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import { LARGE_SLUGS } from "@/lib/bento";
import BentoShowcase from "./BentoShowcase";

const apps = products.filter((p) => p.category !== "books");
const html = renderToStaticMarkup(<BentoShowcase onSelect={() => {}} />);

describe("BentoShowcase", () => {
  it("marks each app card for the dock and leaves the book to its own section", () => {
    const slugs = [...html.matchAll(/data-product="([^"]+)"/g)].map((m) => m[1]);
    expect(slugs.sort()).toEqual(apps.map((p) => p.slug).sort());
    expect(html).toContain('id="products"');
  });

  it("links every card to its product page", () => {
    // The trailing slash comes from next.config, which this render does not read.
    for (const p of apps) expect(html).toMatch(new RegExp(`href="/products/${p.slug}/?"`));
  });

  it("puts no button or link inside a link", () => {
    for (const [, inner] of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) expect(inner).not.toMatch(/<(a|button)\b/);
  });

  it("keeps the previews inert", () => {
    expect([...html.matchAll(/\binert=""/g)]).toHaveLength(LARGE_SLUGS.length);
  });
});
