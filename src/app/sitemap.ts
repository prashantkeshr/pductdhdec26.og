import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...products.map((p) => `/products/${p.slug}/`)].map((path) => ({
    url: `https://products.dhurta.org${path}`,
  }));
}
