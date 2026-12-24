"use client";

import { BOOK_COVERS } from "@/lib/logos";
import { products } from "@/lib/products";
import AppIcon from "./AppIcon";
import { useFestival } from "./Festive";
import Garland from "./Garland";
import VelvetDrapery from "./VelvetDrapery";

/** Everything Dhurta makes, books included, as small icons in one place. */
export default function ProductIcons({ onSelect }: { onSelect(slug: string): void }) {
  const christmas = useFestival()?.id === "christmas";

  return (
    // The cloth lies over the outside of the box; only the box itself is clipped.
    <div className={`relative mb-10 ${christmas ? "velvet-room" : ""}`}>
    {christmas && <VelvetDrapery />}
    <div className="glass overflow-hidden rounded-2xl">
    <Garland small />
    <ul aria-label="Every Dhurta product" className="grid grid-cols-[repeat(auto-fill,minmax(4.75rem,1fr))] gap-1 rounded-2xl p-3 sm:p-4">
      {products.map((p) => (
        <li key={p.slug} className="min-w-0">
          <button type="button" title={p.name} onClick={() => onSelect(p.slug)}
            className="product-chip flex w-full cursor-pointer flex-col items-center gap-2 rounded-xl px-1 py-2.5 text-on-surface-variant hover:bg-surface-high hover:text-on-surface">
            <span className="product-chip-art flex">
              {BOOK_COVERS[p.slug] ? (
                // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is.
                <img src={BOOK_COVERS[p.slug]} alt="" width={40} height={40} loading="lazy"
                  className="size-10 rounded-lg border border-outline-variant object-cover object-top" />
              ) : (
                <AppIcon product={p} size={40} />
              )}
            </span>
            <span className="line-clamp-2 w-full break-words text-center text-label-sm leading-tight">{p.name}</span>
          </button>
        </li>
      ))}
    </ul>
    </div>
    </div>
  );
}
