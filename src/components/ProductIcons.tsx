"use client";

import type { CSSProperties, PointerEvent } from "react";
import { BOOK_COVERS } from "@/lib/logos";
import { products } from "@/lib/products";
import AppIcon from "./AppIcon";
import Drape from "./Drape";

/** Moves the pool of light to the mouse. Written to the element, so nothing re-renders. */
function light(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--light-x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--light-y", `${e.clientY - box.top}px`);
}

/** Everything Dhurta makes, books included, as small icons in one place. */
export default function ProductIcons({ onSelect }: { onSelect(slug: string): void }) {
  return (
    <div className="launcher relative mb-10 overflow-hidden rounded-3xl" onPointerMove={light}>
      {/* Soft colour drifting behind the glass. */}
      <div aria-hidden="true" className="launcher-aurora"><span /><span /><span /></div>
      <Drape className="drape-small relative" />
      <ul aria-label="Every Dhurta product" className="relative grid grid-cols-[repeat(auto-fill,minmax(4.75rem,1fr))] gap-x-1 gap-y-3 p-4 sm:p-6">
        {products.map((p) => (
          <li key={p.slug} className="min-w-0" style={{ "--accent": p.color } as CSSProperties}>
            <button type="button" title={p.name} onClick={() => onSelect(p.slug)}
              className="product-chip flex w-full cursor-pointer flex-col items-center gap-2 px-0.5 py-1 text-on-surface-variant hover:text-on-surface">
              <span className="product-chip-art">
                {BOOK_COVERS[p.slug] ? (
                  // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is.
                  <img src={BOOK_COVERS[p.slug]} alt="" width={40} height={40} loading="lazy" className="size-10 rounded-lg object-cover object-top" />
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
  );
}
