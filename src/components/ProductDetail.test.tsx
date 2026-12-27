import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import ProductDetail from "./ProductDetail";

const render = (slug: string) =>
  renderToStaticMarkup(<ProductDetail product={products.find((p) => p.slug === slug)!} variant="page" />);

describe("ProductDetail link button", () => {
  it("says Visit site for the browser, whose url is a download site", () => {
    expect(render("browser")).toContain("Visit site");
    expect(render("browser")).not.toContain("Open app");
  });

  it("says Open app for the others", () => {
    for (const p of products.filter((p) => p.url && !p.linkLabel)) expect(render(p.slug)).toContain("Open app");
  });
});

describe("Dhurta workspace window", () => {
  it("groups every Search feature on its page", () => {
    const html = render("search");
    expect(html).toContain("Dhurta workspace");
    for (const title of ["Search", "Privacy", "Yours"]) expect(html).toContain(`>${title}</h3>`);
    for (const f of products.find((p) => p.slug === "search")!.features) expect(html).toContain(f);
  });

  it("shows every Sketch and Host feature, with screens of each", () => {
    for (const slug of ["sketch", "host"]) {
      const html = render(slug);
      expect(html).toContain("Dhurta workspace");
      expect(html).toContain(`src="/screens/${slug}-desktop.webp"`);
      expect(html).toContain(`src="/screens/${slug}-mobile.webp"`);
      for (const f of products.find((p) => p.slug === slug)!.features) expect(html).toContain(f);
    }
  });

  it("is on no other page", () => {
    for (const p of products.filter((p) => !["search", "sketch", "host"].includes(p.slug))) expect(render(p.slug)).not.toContain("Dhurta workspace");
  });

  it("offers the developer browser from the store", () => {
    expect(render("black")).toContain("Get it from Microsoft");
  });
});

describe("pages with their own layout", () => {
  it("shows Search on a computer and a phone, with no line drawing", () => {
    const html = render("search");
    expect(html).toContain('alt="Dhurta Search on a computer"');
    expect(html).toContain('alt="Dhurta Search on a phone"');
    expect(html).not.toContain("line-illustration");
  });

  it("says an unreleased product is in development once, with nowhere to open it", () => {
    const soon = { ...products.find((p) => p.slug === "movi")!, status: "coming-soon" as const, url: null, features: [] };
    const html = renderToStaticMarkup(<ProductDetail product={soon} variant="page" />);
    expect(html).not.toContain("Open app");
    expect(html.match(/in development/gi)).toHaveLength(1);
    expect(html).not.toMatch(/coming soon|being built/i);
  });
});
