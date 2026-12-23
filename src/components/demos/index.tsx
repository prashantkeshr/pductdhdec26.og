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

export function getDemo(product: Product): ReactNode {
  const Demo = DEMOS[product.slug] ?? LineIllustration;
  return <Demo product={product} />;
}
