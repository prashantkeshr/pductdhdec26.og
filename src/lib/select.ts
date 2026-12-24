import { products, type Platform, type Product } from "./products";

export const HUB_SLUGS = [
  "search",
  "senses",
  "suite",
  "telepathy",
  "voltara",
  "veda",
  "kernal",
  "personality",
  "browser",
] as const;

export function hubProducts(): Product[] {
  return HUB_SLUGS.map((slug) => {
    const product = products.find((p) => p.slug === slug);
    if (!product) throw new Error(`Hub product "${slug}" is not in products`);
    return product;
  });
}

export function searchProducts(query: string): Product[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return products;
  return products.filter((p) =>
    [p.name, p.tagline, ...p.features, ...p.tags].some((text) =>
      text.toLowerCase().includes(needle),
    ),
  );
}

/** Listed platforms win; otherwise "Web" is claimed only for a product with an address. */
export function getPlatforms(p: Product): Platform[] {
  return p.platforms ?? (p.url ? ["Web"] : []);
}

/** The address to show in a frame: none where `url` is a store or download page (`linkLabel`). */
export function embedUrl(p: Product): string | null {
  return p.linkLabel ? null : p.url;
}

export function upcomingProducts(list: Product[] = products): Product[] {
  return list.filter((p) => p.status === "coming-soon");
}
