"use client";

import { BOOK_COVERS } from "@/lib/logos";
import { products } from "@/lib/products";
import AppIcon from "./AppIcon";
import { useFestival } from "./Festive";
import { Bow } from "./Garland";

/** Everything Dhurta makes, books included, as icons in one place. */
export default function ProductIcons({ onSelect }: { onSelect(slug: string): void }) {
  // At Christmas the box is wrapped like a present.
  const gift = useFestival()?.id === "christmas";

  return (
    // Not clipped, so the ribbon can fold over the edges from outside.
    <div className={`glass relative mb-10 rounded-2xl ${gift ? "gift mt-6" : ""}`}>
      {gift && (
        <div aria-hidden="true" className="gift-wrap">
          <span className="ribbon ribbon-across" />
          <span className="ribbon ribbon-down" />
          <Bow />
        </div>
      )}
      <ul aria-label="Every Dhurta product" className="grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-x-1 gap-y-2 p-3 sm:p-5">
        {products.map((p) => (
          <li key={p.slug} className="min-w-0">
            <button type="button" title={p.name} onClick={() => onSelect(p.slug)}
              className="product-chip flex w-full cursor-pointer flex-col items-center gap-2.5 rounded-xl px-1 py-3 text-on-surface-variant hover:bg-surface-high hover:text-on-surface">
              <span className="product-chip-art flex">
                {BOOK_COVERS[p.slug] ? (
                  // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is.
                  <img src={BOOK_COVERS[p.slug]} alt="" width={58} height={58} loading="lazy"
                    className="size-[58px] rounded-xl border border-outline-variant object-cover object-top" />
                ) : (
                  <AppIcon product={p} size={58} />
                )}
              </span>
              <span className="line-clamp-2 w-full break-words text-center text-label-sm leading-tight">{p.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
