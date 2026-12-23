"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, RotateCw } from "lucide-react";
import { type Product, products } from "@/lib/products";
import { SiteNav, SiteFooter } from "./SiteChrome";
import ProductDetail from "./ProductDetail";
import Showcase from "./Showcase";

function LiveSite({ name, url }: { name: string; url: string }) {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-mid">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant bg-surface-lowest px-4 py-2.5 sm:px-6">
        <span className="min-w-0 truncate font-mono text-mono-sm text-on-surface-variant">{url}</span>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => setReloadKey((k) => k + 1)} aria-label="Reload"
            className="cursor-pointer rounded-sm border border-outline-variant bg-surface-high p-1.5 text-on-surface hover:border-primary">
            <RotateCw size={14} aria-hidden="true" />
          </button>
          <a href={url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-sm bg-primary px-3 py-1 text-label-sm font-semibold text-on-primary hover:bg-primary-hover">
            Pop out <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
      <iframe key={reloadKey} src={url} title={`${name} live site`} loading="lazy" className="h-[460px] w-full border-0 bg-surface-lowest sm:h-[540px]" />
    </div>
  );
}

export default function ProductDetailClient({ product }: { product: Product }) {
  return (
    <Showcase>
      {({ openSearch }) => (
        <div className="min-h-screen flex flex-col">
          <SiteNav onHome={false} onSearch={openSearch} />
          <main className="flex-1">
            <div className="border-b border-outline-variant bg-surface-low">
              <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <Link href="/#products" className="inline-flex items-center gap-1 self-start whitespace-nowrap shrink-0 text-on-surface-variant hover:text-on-primary-container transition-colors duration-150 font-body text-label-lg font-semibold">
                  <ArrowLeft size={18} aria-hidden="true" /> All products
                </Link>
                <nav aria-label="Switch product" className="flex flex-wrap items-center gap-1">
                  {products.map((p) => (
                    <Link key={p.slug} href={`/products/${p.slug}/`} aria-current={p.slug === product.slug ? "page" : undefined}
                      className={p.slug === product.slug
                        ? "px-3 py-1 rounded-full bg-primary text-on-primary font-body text-label-sm font-semibold"
                        : "px-3 py-1 rounded-full bg-surface-high border border-outline-variant text-on-surface font-body text-label-sm font-semibold hover:border-primary"}>
                      {p.category === "books" ? "Book" : p.name}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>

            <ProductDetail product={product} variant="page" />

            {product.url && (
              <section aria-label="Live site" className="max-w-[1280px] mx-auto px-4 sm:px-8 pb-12">
                <LiveSite name={product.name} url={product.url} />
              </section>
            )}
          </main>
          <SiteFooter productCount={products.filter((p) => p.category !== "books").length} />
        </div>
      )}
    </Showcase>
  );
}
