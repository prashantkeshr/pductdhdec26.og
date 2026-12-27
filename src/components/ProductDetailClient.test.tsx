import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import ProductDetailClient from "./ProductDetailClient";

const render = (slug: string) =>
  renderToStaticMarkup(<ProductDetailClient product={products.find((p) => p.slug === slug)!} />);

describe("product page live site frame", () => {
  it.each(["search", "movi", "sketch", "host"])("offers a preview of %s without loading it", (slug) => {
    const html = render(slug);
    expect(html).toContain("Start live preview");
    expect(html).not.toContain("<iframe");
  });

  it("shows a screenshot behind the button where there is one", () => {
    expect(render("search")).toContain('src="/screens/search-desktop.webp"');
    expect(render("movi")).not.toContain("/screens/");
  });

  it.each(["black", "browser", "books-cs"])("has no preview for %s", (slug) => {
    expect(render(slug)).not.toContain("Start live preview");
  });
});
