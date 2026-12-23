"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, RotateCw } from "lucide-react";
import { type Product, products, CATEGORY_LABELS } from "@/lib/products";
import { getProductMockup } from "./ProductMockup";
import { SiteNav, SiteFooter } from "./SiteChrome";

const STATUS_LABEL = { live: "Live", beta: "Beta", "coming-soon": "Coming soon" } as const;

function ProductIcon({ product, size }: { product: Product; size: number }) {
  if (!product.icon) {
    return <span className="font-headline text-on-primary-container" style={{ fontSize: size * 0.7 }}>{product.name[0]}</span>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={product.icon} alt="" width={size} height={size} className="object-contain" style={{ width: size, height: size }} />;
}

function LiveContainer({ product }: { product: Product }) {
  const [mode, setMode] = useState<"live" | "preview">(product.url ? "live" : "preview");
  const [reloadKey, setReloadKey] = useState(0);
  const label = mode === "live" && product.url ? product.url : `preview://${product.slug}`;
  const tab = (active: boolean) =>
    active
      ? "px-3 py-1 rounded-sm bg-primary text-on-primary font-body text-label-sm font-semibold cursor-pointer"
      : "px-3 py-1 rounded-sm bg-surface-high border border-outline-variant text-on-surface font-body text-label-sm font-semibold hover:border-primary cursor-pointer";

  return (
    <div className="bg-surface-mid/85 backdrop-blur-md border border-outline-variant rounded-md overflow-hidden flex flex-col">
      <div className="bg-surface-lowest border-b border-outline-variant px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
          <span className="font-mono text-mono-sm text-on-surface-variant truncate">{label}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {product.url && (
            <div className="flex items-center gap-1" role="group" aria-label="Container view">
              <button type="button" aria-pressed={mode === "live"} onClick={() => setMode("live")} className={tab(mode === "live")}>Live site</button>
              <button type="button" aria-pressed={mode === "preview"} onClick={() => setMode("preview")} className={tab(mode === "preview")}>Preview</button>
            </div>
          )}
          <button type="button" onClick={() => setReloadKey((k) => k + 1)} aria-label="Reload"
            className="p-1.5 rounded-sm bg-surface-high border border-outline-variant text-on-surface hover:border-primary cursor-pointer">
            <RotateCw size={14} aria-hidden="true" />
          </button>
          {product.url && (
            <a href={product.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-sm bg-primary text-on-primary font-body text-label-sm font-semibold hover:bg-primary-hover">
              Pop out <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <div className="relative w-full h-[460px] sm:h-[540px] bg-surface-lowest" key={`${mode}-${reloadKey}`}>
        {mode === "live" && product.url ? (
          <iframe src={product.url} title={`${product.name} live site`} loading="lazy" className="w-full h-full border-0 bg-surface-lowest" />
        ) : (
          getProductMockup(product)
        )}
      </div>
    </div>
  );
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const [active, setActive] = useState<string | null>(null);
  const others = products;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav onHome={false} />
      <main className="flex-1">
        <section className="border-b border-outline-variant bg-surface-low">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-8 flex flex-col gap-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <Link href="/#products" className="inline-flex items-center gap-1 self-start whitespace-nowrap shrink-0 text-on-surface-variant hover:text-on-primary-container transition-colors duration-150 font-body text-label-lg font-semibold">
                <ArrowLeft size={18} aria-hidden="true" /> All products
              </Link>
              <nav aria-label="Switch product" className="flex flex-wrap items-center gap-1">
                {others.map((p) => (
                  <Link key={p.slug} href={`/products/${p.slug}/`} aria-current={p.slug === product.slug ? "page" : undefined}
                    className={p.slug === product.slug
                      ? "px-3 py-1 rounded-full bg-primary text-on-primary font-body text-label-sm font-semibold"
                      : "px-3 py-1 rounded-full bg-surface-high border border-outline-variant text-on-surface font-body text-label-sm font-semibold hover:border-primary"}>
                    {p.category === "books" ? "Book" : p.name}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-6">
                {product.url ? (
                  <a href={product.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${product.name}`}
                    className="w-16 h-16 rounded-md bg-surface-mid/80 backdrop-blur-md border border-outline-variant hover:border-primary flex items-center justify-center shrink-0">
                    <ProductIcon product={product} size={36} />
                  </a>
                ) : (
                  <div className="w-16 h-16 rounded-md bg-surface-mid/80 border border-outline-variant flex items-center justify-center shrink-0">
                    <ProductIcon product={product} size={36} />
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-headline text-headline-m md:text-headline text-on-surface">{product.name}</h1>
                    <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container">
                      {CATEGORY_LABELS[product.category].toUpperCase()}
                    </span>
                    <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded-full bg-surface-high border border-outline-variant text-on-surface-variant">
                      {STATUS_LABEL[product.status]}
                    </span>
                  </div>
                  <p className="font-body text-title-md text-on-surface">{product.tagline}</p>
                  <p className="font-body text-body-lg text-on-surface-variant max-w-prose">{product.description}</p>
                </div>
              </div>
              {product.url && (
                <a href={product.url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-sm bg-surface-high border border-outline-variant hover:border-primary text-on-surface font-body text-label-lg font-semibold whitespace-nowrap shrink-0">
                  Open {product.name} <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-surface-mid/80 backdrop-blur-md border border-outline-variant rounded-md p-6 flex flex-col gap-4">
              <span className="font-mono text-mono-sm text-tertiary">KEY FEATURES</span>
              <ul className="flex flex-col gap-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 font-body text-body-md text-on-surface">
                    <CheckCircle2 size={18} className="text-tertiary mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-mid/80 backdrop-blur-md border border-outline-variant rounded-md p-6 flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-secondary">FEATURE INTERACTION</span>
              <p className="font-body text-body-md text-on-surface-variant">Pick a feature to see what it does in {product.name}.</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {product.features.map((f) => (
                  <button key={f} type="button" aria-pressed={active === f} onClick={() => setActive(f)}
                    className={active === f
                      ? "px-3 py-1 rounded-full bg-tertiary text-surface font-body text-label-sm font-semibold cursor-pointer"
                      : "px-3 py-1 rounded-full bg-surface-high border border-outline-variant text-on-surface font-body text-label-sm font-semibold hover:border-tertiary cursor-pointer"}>
                    {f}
                  </button>
                ))}
              </div>
              <div aria-live="polite" className="mt-1 p-2 rounded-sm bg-surface-lowest border border-outline-variant font-mono text-mono-sm text-tertiary">
                {active ? `${product.name} · ${active}` : "Ready. Select a feature above."}
              </div>
            </div>

            <div className="bg-surface-mid/80 backdrop-blur-md border border-outline-variant rounded-md p-6 flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-on-primary-container">BUILT WITH</span>
              <div className="flex flex-wrap gap-1">
                {product.tech.map((t) => (
                  <span key={t} className="px-2.5 py-0.5 rounded-full bg-surface-high border border-outline-variant font-mono text-mono-sm text-on-surface-variant">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <LiveContainer product={product} />
          </div>
        </section>
      </main>
      <SiteFooter productCount={products.filter((p) => p.category !== "books").length} />
    </div>
  );
}
