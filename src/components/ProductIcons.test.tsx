import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import ProductIcons from "./ProductIcons";

describe("ProductIcons", () => {
  it("has one button for every product, books included", () => {
    const html = renderToStaticMarkup(<ProductIcons onSelect={() => {}} />);
    expect(html.match(/<button/g)).toHaveLength(products.length);
    for (const p of products) expect(html).toContain(`title="${p.name.replaceAll("&", "&amp;")}"`);
  });
});
