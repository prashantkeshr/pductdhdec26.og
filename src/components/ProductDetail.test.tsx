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

  it("is on no other page", () => {
    for (const p of products.filter((p) => p.slug !== "search")) expect(render(p.slug)).not.toContain("Dhurta workspace");
  });

  it("offers the developer browser from the store and Sketch nowhere", () => {
    expect(render("black")).toContain("Get it from Microsoft");
    expect(render("sketch")).not.toContain("Open app");
  });
});

describe("pages with their own layout", () => {
  it("shows Search on a computer and a phone, with no line drawing", () => {
    const html = render("search");
    expect(html).toContain('alt="Dhurta Search on a computer"');
    expect(html).toContain('alt="Dhurta Search on a phone"');
    expect(html).not.toContain("line-illustration");
  });

  it("says Sketch is in development once", () => {
    const html = render("sketch");
    expect(html.match(/in development/gi)).toHaveLength(1);
    expect(html).not.toMatch(/coming soon|being built/i);
  });
});
