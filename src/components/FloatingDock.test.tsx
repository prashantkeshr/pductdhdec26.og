import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MAGNIFY } from "@/lib/dock";
import { hubProducts } from "@/lib/select";
import FloatingDock from "./FloatingDock";

const html = renderToStaticMarkup(<FloatingDock onSelect={() => {}} onSearch={() => {}} />);

describe("FloatingDock", () => {
  it("offers All and the hub products as named links, then search and back to top", () => {
    const names = [...html.matchAll(/<a\b[^>]*aria-label="([^"]+)"/g)].map((m) => m[1]);
    expect(names).toEqual(["All products", ...hubProducts().map((p) => p.name)]);
    expect([...html.matchAll(/<button\b[^>]*aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual(["Search products", "Back to top"]);
    expect(html).toContain('href="#products"');
    for (const p of hubProducts()) expect(html).toMatch(new RegExp(`href="/products/${p.slug}/?"`));
  });

  it("pads the row by the amount the pointer math takes off", () => {
    expect(html).toContain(`style="padding-inline:${MAGNIFY.pad}px"`);
  });

  it("starts hidden and out of the tab order, leaving the hero clear", () => {
    expect(html).toMatch(/<nav\b[^>]*\binert=""[^>]*\bdata-hidden="true"/);
  });

  it("marks nothing as in view before the browser has looked", () => {
    expect(html).not.toContain("aria-current");
  });
});
