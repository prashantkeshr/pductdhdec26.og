import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteNav } from "./SiteChrome";

describe("SiteNav below xl", () => {
  const html = renderToStaticMarkup(<SiteNav />);

  it("has a closed menu button that names the list it controls", () => {
    const [, id] = html.match(/aria-expanded="false" aria-controls="([^"]+)"/)!;
    expect(html).toContain(`id="${id}" aria-label="Primary" hidden=""`);
  });

  it("lists the same sections in the menu as in the wide header", () => {
    const [wide, menu] = [...html.matchAll(/<nav\b[^>]*>([\s\S]*?)<\/nav>/g)].map(
      ([, inner]) => [...inner.matchAll(/href="([#/][^"]*)"/g)].map((m) => m[1]),
    );
    expect(menu).toEqual(wide);
    expect(wide.length).toBeGreaterThan(0);
  });
});
