import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import robots from "./robots";
import sitemap from "./sitemap";

describe("site files", () => {
  it("lists the home page and every product page", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toEqual([
      "https://products.dhurta.org/",
      ...products.map((p) => `https://products.dhurta.org/products/${p.slug}/`),
    ]);
  });

  it("points crawlers at the sitemap", () => {
    expect(robots().sitemap).toBe("https://products.dhurta.org/sitemap.xml");
  });
});
