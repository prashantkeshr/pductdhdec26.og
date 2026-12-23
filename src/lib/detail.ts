import type { Product } from "./products";

export interface DetailTab {
  id: "workflows" | "architecture";
  label: string;
  items: string[];
}

/** One tab per field that has content, so an empty field is never shown. */
export function detailTabs(product: Product): DetailTab[] {
  return ([
    { id: "workflows", label: "Workflows", items: product.workflows ?? [] },
    { id: "architecture", label: "Architecture", items: product.architecture ?? [] },
  ] satisfies DetailTab[]).filter((t) => t.items.length > 0);
}
