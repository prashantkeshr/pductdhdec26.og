import type { ComponentType, ReactNode } from "react";
import type { Product } from "@/lib/products";
import CareerStudioDemo from "./CareerStudioDemo";
import KernalDemo from "./KernalDemo";
import LineIllustration from "./LineIllustration";
import SuiteDemo from "./SuiteDemo";
import SyncDemo from "./SyncDemo";
import TelepathyDemo from "./TelepathyDemo";
import VoltaraDemo from "./VoltaraDemo";

const DEMOS: Record<string, ComponentType<{ product: Product }>> = {
  suite: SuiteDemo,
  telepathy: TelepathyDemo,
  voltara: VoltaraDemo,
  kernal: KernalDemo,
  sync: SyncDemo,
  "career-studio": CareerStudioDemo,
};

export const hasDemo = (product: Product) => product.slug in DEMOS;

/** `bare` leaves the description and features out of the illustration, for places that already show them. */
export function getDemo(product: Product, { bare = false } = {}): ReactNode {
  const Demo = DEMOS[product.slug];
  return Demo ? <Demo product={product} /> : <LineIllustration product={product} bare={bare} />;
}
