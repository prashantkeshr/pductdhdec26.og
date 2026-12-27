import { describe, expect, it } from "vitest";
import { products } from "./products";
import { listData, llmsTxt, productData, productUrl } from "./seo";

const find = (slug: string) => products.find((p) => p.slug === slug)!;

describe("structured data", () => {
  it("lists every product on the home page", () => {
    expect(listData.itemListElement.map((i) => i.url)).toEqual(products.map(productUrl));
  });

  it("describes apps, books and unreleased work as what they are", () => {
    const type = (slug: string) => productData(find(slug))["@graph"][0];
    expect(type("suite")).toMatchObject({ "@type": "SoftwareApplication", url: "https://suite.dhurta.org/", operatingSystem: "Web" });
    expect(type("black")).toMatchObject({ operatingSystem: "Windows" });
    expect(type("books-cs")).toMatchObject({ "@type": "Book" });
    expect(productData({ ...find("movi"), status: "coming-soon" })["@graph"][0]).toMatchObject({ "@type": "CreativeWork" });
  });
});

describe("llms.txt", () => {
  it("names every product with its page", () => {
    const text = llmsTxt();
    for (const p of products) expect(text).toContain(`[${p.name}](${productUrl(p)})`);
  });
});
