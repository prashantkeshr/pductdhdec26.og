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
    for (const p of products.filter((p) => p.url && p.slug !== "browser")) expect(render(p.slug)).toContain("Open app");
  });
});
