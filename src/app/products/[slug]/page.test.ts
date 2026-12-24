import type { ResolvingMetadata } from "next";
import { describe, expect, it } from "vitest";
import { products } from "@/lib/products";
import { generateMetadata } from "./page";

const images = [{ url: new URL("https://products.dhurta.org/opengraph-image.png") }];
const parent = Promise.resolve({ openGraph: { images } }) as unknown as ResolvingMetadata;

describe("product page metadata", () => {
  it("gives each page its own social title, description and url, and keeps the shared image", async () => {
    for (const p of products) {
      const meta = await generateMetadata({ params: Promise.resolve({ slug: p.slug }) }, parent);
      expect(meta.alternates).toEqual({ canonical: `/products/${p.slug}/` });
      expect(meta.openGraph).toMatchObject({
        title: `${p.name} — Dhurta Products`,
        description: p.description,
        url: `/products/${p.slug}/`,
        images,
      });
    }
  });
});
