import { STATUS_LABEL, type Product, type ProductCategory } from "@/lib/products";
import AppIcon from "../AppIcon";
import DemoShell from "./DemoShell";

/** Hairline drawings on a 320 x 120 field. The middle is left clear for the product's own icon. */
const MOTIFS: Record<ProductCategory, string[]> = {
  media: [
    "M28 22H108V98H28Z", "M40 12H120V22", "M28 80L54 56L74 74L88 62L108 82",
    "M212 22H292V98H212Z", "M200 108H280V98", "M240 46L268 60L240 74Z",
    "M108 60H128", "M192 60H212",
  ],
  platforms: [
    "M160 8a52 52 0 1 0 .1 0", "M160 8C120 30 120 90 160 112", "M160 8C200 30 200 90 160 112",
    "M20 60H108", "M212 60H300", "M44 30H116", "M204 30H276", "M44 90H116", "M204 90H276",
  ],
  tools: [
    "M24 24H296", "M24 96H296", "M56 12V108", "M264 12V108",
    "M160 10a50 50 0 1 0 .1 0", "M110 96L160 10L210 96",
  ],
  developer: [
    "M92 30L60 60L92 90", "M228 30L260 60L228 90", "M20 24H48", "M20 42H40", "M20 96H52",
    "M272 24H300", "M280 78H300", "M268 96H300",
  ],
  apps: [
    "M20 16H120V104H20Z", "M20 32H120", "M32 48H88", "M32 62H104", "M32 76H72",
    "M214 16H290V104H214Z", "M214 32H290", "M228 48H276V88H228Z", "M120 60H128", "M192 60H214",
  ],
  research: [
    "M36 60C36 28 284 28 284 60S36 92 36 60Z", "M92 14C132 -4 268 92 228 106S52 32 92 14Z",
    "M228 14C268 32 132 124 92 106S188 -4 228 14Z", "M14 60H36", "M284 60H306",
  ],
  books: [
    "M24 22C64 10 104 16 128 34V106C104 90 64 86 24 96Z", "M296 22C256 10 216 16 192 34V106C216 90 256 86 296 96Z",
    "M40 36C62 32 88 34 108 44", "M40 52C62 48 88 50 108 60", "M40 68C62 64 88 66 108 76",
    "M280 36C258 32 232 34 212 44", "M280 52C258 48 232 50 212 60", "M280 68C258 64 232 66 212 76",
  ],
};

/** Shown for products without a demo: line art plus the product's own copy, nothing invented. */
export default function LineIllustration({ product, bare }: { product: Product; bare?: boolean }) {
  return (
    <DemoShell accent={product.color} title={product.name} note={STATUS_LABEL[product.status]} sample={false}>
      <div className="line-illustration flex-1 overflow-y-auto flex px-4 py-5">
        <div className="m-auto flex w-full max-w-sm flex-col items-center gap-4 text-center">
          <div className="relative flex w-full items-center justify-center">
            <svg aria-hidden="true" viewBox="0 0 320 120" className="demo-art w-full h-auto">
              {MOTIFS[product.category].map((d) => <path key={d} d={d} pathLength={1} />)}
            </svg>
            <span className="absolute inset-0 flex items-center justify-center">
              <AppIcon product={product} size={56} />
            </span>
          </div>
          {!bare && (
            <>
              <p className="text-body-md text-on-surface-variant">{product.description}</p>
              <ul className="w-full border-t border-outline-variant">
                {product.features.map((f) => (
                  <li key={f} className="border-b border-outline-variant py-2 text-label-sm text-on-surface">{f}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </DemoShell>
  );
}
