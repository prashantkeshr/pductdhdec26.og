import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CATEGORY_LABELS, products, STATUS_LABEL } from "@/lib/products";
import { BeltCard } from "./IconBelt";

describe("BeltCard", () => {
  it("gives the name, what it is, its category and its status", () => {
    const product = products.find((p) => p.slug === "voltara")!;
    const html = renderToStaticMarkup(<BeltCard product={product} onOpen={() => {}} />);
    for (const text of [product.name, product.tagline, CATEGORY_LABELS[product.category], STATUS_LABEL[product.status], "View details"]) {
      expect(html).toContain(text);
    }
  });
});
