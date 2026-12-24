"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { bentoTiles, cardIconId, type BentoTile } from "@/lib/bento";
import { onShowAll } from "@/lib/dock";
import { CATEGORY_LABELS, STATUS_DOT, STATUS_LABEL, products, type ProductCategory } from "@/lib/products";
import AppIcon from "./AppIcon";
import ProductIcons from "./ProductIcons";
import { getDemo } from "./demos";
import SectionHeading from "./SectionHeading";

const apps = products.filter((p) => p.category !== "books");
const categories = Array.from(new Set(apps.map((p) => p.category)));

type Filter = ProductCategory | "all";

// Written out in full so Tailwind can see the class names.
const LG_SPAN: Record<BentoTile["lg"], string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

type OnSelect = (slug: string, iconLayoutId: string) => void;

function Card({ tile, index, iconId, onSelect }: { tile: BentoTile; index: number; iconId: string; onSelect: OnSelect }) {
  const { product: p, large } = tile;
  const banner = large && tile.lg === 12;

  return (
    <li
      data-product={p.slug}
      className={`bento-item flex min-w-0 ${tile.sm === 2 ? "sm:col-span-2" : ""} ${LG_SPAN[tile.lg]}`}
      style={{ "--i": index, "--accent": p.color } as CSSProperties}
    >
      <article className={`bento-card relative flex w-full min-w-0 flex-col gap-5 rounded-2xl p-5 sm:p-6 ${banner ? "lg:grid lg:grid-cols-[2fr_3fr] lg:grid-rows-[1fr_auto] lg:gap-x-10" : ""}`}>
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <AppIcon product={p} size={large ? 56 : 48} layoutId={iconId} />
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline-variant px-2.5 py-1 font-mono text-mono-sm text-on-surface-variant">
              <span aria-hidden="true" className={`size-1.5 rounded-full ${STATUS_DOT[p.status]}`} />
              {STATUS_LABEL[p.status]}
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className={`break-words font-headline text-on-surface ${large ? "text-headline-md" : "text-title-lg"}`}>{p.name}</h3>
            <p className={`text-pretty text-on-surface-variant ${large ? "text-body-lg" : "text-body-md"}`}>{p.tagline}</p>
          </div>
          <ul aria-label={`${p.name} features`} className="flex flex-wrap gap-1.5">
            {p.features.slice(0, 3).map((f) => (
              <li key={f} className="rounded-md border border-outline-variant bg-surface-high/60 px-2.5 py-1 text-label-sm text-on-surface">
                {f}
              </li>
            ))}
          </ul>
        </div>

        {large && (
          // A picture of the app: inert, so the whole card stays one tap target.
          <div inert className={`bento-preview mt-auto h-[23rem] overflow-hidden rounded-xl border border-outline-variant ${banner ? "lg:col-start-2 lg:row-span-2 lg:row-start-1" : ""}`}>
            {getDemo(p)}
          </div>
        )}

        <div className={`flex items-center justify-between gap-3 border-t border-outline-variant pt-4 ${large ? "" : "mt-auto"}`}>
          <span className="font-mono text-mono-sm text-on-surface-variant">{CATEGORY_LABELS[p.category]}</span>
          <Link
            href={`/products/${p.slug}/`}
            aria-label={`Full details of ${p.name}`}
            onNavigate={(e) => {
              e.preventDefault();
              onSelect(p.slug, iconId);
            }}
            // The ::after stretches the link over the card.
            className="inline-flex items-center gap-1.5 rounded-sm text-label-lg font-semibold text-on-surface after:absolute after:inset-0 after:rounded-2xl"
          >
            Full details
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" className="bento-arrow" />
          </Link>
        </div>
      </article>
    </li>
  );
}

export default function BentoShowcase({ onSelect }: { onSelect: OnSelect }) {
  // `grid` counts the sets of cards shown so far.
  const [{ filter, grid }, setView] = useState<{ filter: Filter; grid: number }>({ filter: "all", grid: 0 });
  // Cards animate in only after a filter is used, never on first load.
  const [filtered, setFiltered] = useState(false);
  const shown = filter === "all" ? apps : apps.filter((p) => p.category === filter);
  const options: Filter[] = ["all", ...categories];

  const show = (next: Filter) => setView((v) => (v.filter === next ? v : { filter: next, grid: v.grid + 1 }));

  useEffect(() => onShowAll(() => show("all")), []);

  return (
    <section id="products" className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-8 lg:py-24">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading title="All Dhurta products">
          Open any product to see its features, or go to its page to try it live.
        </SectionHeading>
        <div role="group" aria-label="Filter products" className="flex flex-wrap gap-1 self-start rounded-2xl border border-outline-variant bg-surface-mid p-1 lg:self-auto lg:justify-end">
          {options.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => { show(c); setFiltered(true); }}
              className={`cursor-pointer rounded-xl px-3.5 py-2 text-label-sm font-semibold ${
                filter === c ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface active:text-on-surface"
              }`}
            >
              {c === "all" ? `All (${apps.length})` : CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      <ProductIcons onSelect={(slug) => onSelect(slug, "")} />

      <ul key={grid} className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5 ${filtered ? "bento-enter" : ""}`}>
        {bentoTiles(shown).map((tile, i) => (
          <Card key={tile.product.slug} tile={tile} index={i} iconId={cardIconId(tile.product.slug, grid)} onSelect={onSelect} />
        ))}
      </ul>
    </section>
  );
}
