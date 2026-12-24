/* What search engines and AI answer engines read: structured data and llms.txt.
   Everything here comes from the product list; nothing is claimed that the pages do not say. */

import { CATEGORY_LABELS, products, STATUS_LABEL, type Product } from "./products";

export const SITE = "https://products.dhurta.org";

export const productUrl = (p: Product) => `${SITE}/products/${p.slug}/`;

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Dhurta",
  url: "https://dhurta.org",
  logo: `${SITE}/dhurta-logo.png`,
};

const maker = { "@id": ORGANIZATION["@id"] };

/** For every page: who publishes the site. */
export const siteData = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION,
    { "@type": "WebSite", "@id": `${SITE}/#website`, name: "Dhurta Products", url: `${SITE}/`, publisher: maker },
  ],
};

/** For the home page: the products it lists. */
export const listData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Dhurta products",
  itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: productUrl(p) })),
};

/** For a product's page: the thing itself, and where the page sits. */
export function productData(p: Product) {
  const shared = { name: p.name, description: p.description, url: p.url ?? productUrl(p) };
  const thing = p.category === "books"
    ? { "@type": "Book", ...shared, author: maker, publisher: maker }
    : p.status === "coming-soon"
      ? { "@type": "CreativeWork", ...shared, creator: maker }
      : {
          "@type": "SoftwareApplication",
          ...shared,
          applicationCategory: CATEGORY_LABELS[p.category],
          operatingSystem: p.platforms?.join(", ") ?? "Web",
          publisher: maker,
        };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...thing, mainEntityOfPage: productUrl(p) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Dhurta Products", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: p.name, item: productUrl(p) },
        ],
      },
    ],
  };
}

/** A plain-text guide to the site for AI assistants (https://llmstxt.org). */
export function llmsTxt() {
  const sections = Object.entries(CATEGORY_LABELS).flatMap(([category, label]) => {
    const lines = products.filter((p) => p.category === category).map((p) => {
      const at = p.url ? ` Site: ${p.url}` : "";
      return `- [${p.name}](${productUrl(p)}): ${p.description} Status: ${STATUS_LABEL[p.status]}.${at}`;
    });
    return lines.length ? [`## ${label}`, "", ...lines, ""] : [];
  });
  return [
    "# Dhurta Products",
    "",
    "> Every Dhurta product in one place: apps, platforms, tools, research and published books.",
    "",
    ...sections,
  ].join("\n");
}
