"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type Product, products, CATEGORY_COLORS, CATEGORY_LABELS } from "@/lib/products";
import { ArrowLeft, ExternalLink, ArrowUpRight, Maximize2 } from "lucide-react";
import { getProductMockup } from "./ProductMockup";

const STATUS = {
  live:          { dot: "#34d399", label: "Live", bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.25)" },
  beta:          { dot: "#fbbf24", label: "Beta", bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.25)" },
  "coming-soon": { dot: "#6b7280", label: "Coming Soon", bg: "rgba(107,114,128,0.1)", border: "rgba(107,114,128,0.25)" },
};

function BrowserPreview({ product }: { product: Product }) {
  const [iframeError, setIframeError] = useState(false);
  const color = CATEGORY_COLORS[product.category];
  const displayUrl = product.url ?? `${product.slug}.dhurta.app`;
  const showIframe = product.url && !iframeError;

  return (
    <div className="browser-chrome" style={{ height: 440 }}>
      {/* Chrome bar */}
      <div className="browser-bar">
        <div className="browser-dots">
          <span style={{ background: "#ff5f57" }}/>
          <span style={{ background: "#ffbd2e" }}/>
          <span style={{ background: "#28c940" }}/>
        </div>
        <div className="browser-url">{displayUrl}</div>
        {product.url && (
          <a href={product.url} target="_blank" rel="noopener noreferrer"
            className="shrink-0 hover:opacity-80 transition-opacity"
            title="Open in new tab">
            <Maximize2 size={12} color="#6b7f96"/>
          </a>
        )}
      </div>
      {/* Content */}
      <div className="browser-content">
        {showIframe ? (
          <iframe
            src={product.url!}
            className="w-full h-full border-0"
            style={{ width: "100%", height: "100%" }}
            onError={() => setIframeError(true)}
            title={`${product.name} live preview`}
          />
        ) : (
          getProductMockup(product)
        )}
      </div>
    </div>
  );
}

function FeatureItem({ text, color, index }: { text: string; color: string; index: number }) {
  return (
    <div className="flex items-start gap-3 group"
      style={{ animation: `fade-up 0.5s ${index * 0.08}s cubic-bezier(0.22,1,0.36,1) both` }}>
      <div className="flex items-center justify-center rounded-lg shrink-0 mt-0.5"
        style={{ width: 22, height: 22, background: `${color}18`, border: `1px solid ${color}25`,
                 fontFamily: "var(--font-mono)", fontSize: 10, color }}>
        {index + 1}
      </div>
      <span style={{ fontSize: 14, color: "#b8c5d6", lineHeight: 1.5 }}>{text}</span>
    </div>
  );
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const color = CATEGORY_COLORS[product.category];
  const status = STATUS[product.status];
  const related = products
    .filter(p => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  return (
    <>
      {/* ── Sticky nav ── */}
      <header className="fixed top-0 left-0 right-0 z-50"
        style={{ background: "rgba(5,13,26,0.9)", backdropFilter: "blur(16px)",
                 borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <ArrowLeft size={14} color="#6b7f96" style={{ transition: "transform 0.2s" }}/>
            <span style={{ fontFamily: "var(--font-display)", color: "#6b7f96", fontSize: 13,
                           transition: "color 0.2s" }}
              onMouseEnter={e => { (e.target as HTMLElement).style.color = "#fff"; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.color = "#6b7f96"; }}>
              All products
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: "var(--font-mono)", color: "#3a4a5a", fontSize: 11 }}>
              {CATEGORY_LABELS[product.category]}
            </span>
            {product.url && (
              <a href={product.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-opacity hover:opacity-80"
                style={{ background: `${color}18`, color, border: `1px solid ${color}35`,
                         fontFamily: "var(--font-display)" }}>
                Visit site <ExternalLink size={11}/>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative pt-14 overflow-hidden" style={{ minHeight: "52vh" }}>
        {/* Background gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0"
            style={{ background: `radial-gradient(ellipse at 30% 50%, ${color}18 0%, transparent 65%)` }}/>
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(5,13,26,0) 50%, #050d1a 100%)" }}/>
          <svg className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
            <defs>
              <pattern id="ph" width="52" height="52" patternUnits="userSpaceOnUse">
                <path d="M52 0L0 0 0 52" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ph)"/>
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="max-w-3xl">
            {/* Category breadcrumb */}
            <div className="flex items-center gap-2 mb-6"
              style={{ animation: "fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both" }}>
              <span className="text-[11px] px-2.5 py-1 rounded-full"
                style={{ background: `${color}18`, color, border: `1px solid ${color}30`,
                         fontFamily: "var(--font-mono)" }}>
                {CATEGORY_LABELS[product.category]}
              </span>
              <span style={{ color: "#3a4a5a", fontSize: 11 }}>·</span>
              <div className="flex items-center gap-1.5">
                <span className="rounded-full" style={{ background: status.dot, width: 6, height: 6, display: "block" }}/>
                <span style={{ fontSize: 11, color: "#6b7f96", fontFamily: "var(--font-mono)" }}>
                  {status.label}
                </span>
              </div>
            </div>

            {/* Icon + name */}
            <div className="flex items-center gap-5 mb-5"
              style={{ animation: "fade-up 0.5s 0.07s cubic-bezier(0.22,1,0.36,1) both" }}>
              <div className="rounded-2xl flex items-center justify-center overflow-hidden"
                style={{ width: 68, height: 68, background: `${color}18`, border: `1px solid ${color}30`,
                         boxShadow: `0 0 40px ${color}25` }}>
                {product.icon ? (
                  <Image src={product.icon} alt={product.name} width={36} height={36}
                    style={{ width: 36, height: 36 }} className="object-contain" unoptimized/>
                ) : (
                  <span style={{ color, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28 }}>
                    {product.name[0]}
                  </span>
                )}
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-semibold text-white leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}>
                  {product.name}
                </h1>
                <p className="text-lg mt-1" style={{ color: "#b8c5d6" }}>{product.tagline}</p>
              </div>
            </div>

            {/* CTA row */}
            <div className="flex flex-wrap gap-3"
              style={{ animation: "fade-up 0.5s 0.14s cubic-bezier(0.22,1,0.36,1) both" }}>
              {product.url && (
                <a href={product.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-[14px] transition-all hover:opacity-90"
                  style={{ background: color, color: "#050d1a", fontFamily: "var(--font-display)" }}>
                  Visit {product.name} <ExternalLink size={13}/>
                </a>
              )}
              <a href="#preview"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-[14px]"
                style={{ background: `${color}15`, color, border: `1px solid ${color}30`,
                         fontFamily: "var(--font-display)" }}>
                Experience live ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main content ── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

          {/* Left — story */}
          <div className="lg:col-span-3 space-y-10">
            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold text-white mb-4"
                style={{ fontFamily: "var(--font-display)" }}>
                About {product.name}
              </h2>
              <p style={{ color: "#b8c5d6", lineHeight: 1.75, fontSize: 15 }}>{product.description}</p>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-xl font-semibold text-white mb-5"
                style={{ fontFamily: "var(--font-display)" }}>
                What it does
              </h2>
              <div className="space-y-3.5">
                {product.features.map((f, i) => (
                  <FeatureItem key={f} text={f} color={color} index={i}/>
                ))}
              </div>
            </div>

            {/* Tech stack */}
            <div>
              <h2 className="text-xl font-semibold text-white mb-4"
                style={{ fontFamily: "var(--font-display)" }}>
                Built with
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.tech.map(t => (
                  <span key={t} className="text-[12px] px-3 py-1.5 rounded-full"
                    style={{ background: `${color}10`, color: "#b8c5d6",
                             border: "1px solid rgba(255,255,255,0.08)", fontFamily: "var(--font-mono)" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-white mb-4"
                  style={{ fontFamily: "var(--font-display)" }}>
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map(tag => (
                    <span key={tag} style={{ fontSize: 12, color: "#4a5a6a", fontFamily: "var(--font-mono)" }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right — sticky preview */}
          <div id="preview" className="lg:col-span-2 lg:sticky" style={{ top: 80 }}>
            <div className="mb-3 flex items-center justify-between">
              <span style={{ fontFamily: "var(--font-display)", fontSize: 13, color: "#6b7f96" }}>
                Live preview
              </span>
              {product.url && (
                <a href={product.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[12px] transition-opacity hover:opacity-80"
                  style={{ color, fontFamily: "var(--font-display)" }}>
                  Open full <ArrowUpRight size={11}/>
                </a>
              )}
            </div>
            <BrowserPreview product={product}/>

            {/* Product URL badge */}
            {product.url && (
              <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ width: 6, height: 6, background: "#34d399", borderRadius: "50%", display: "block" }}/>
                <span style={{ fontSize: 11, color: "#6b7f96", fontFamily: "var(--font-mono)",
                               flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {product.url}
                </span>
                <a href={product.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={11} color="#6b7f96"/>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Related products ── */}
      {related.length > 0 && (
        <section className="py-16 px-6" style={{ background: "rgba(13,31,54,0.3)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-semibold text-white mb-8"
              style={{ fontFamily: "var(--font-display)" }}>
              More {CATEGORY_LABELS[product.category]}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map(p => {
                const c = CATEGORY_COLORS[p.category];
                return (
                  <Link key={p.slug} href={`/products/${p.slug}/`}
                    className="product-card rounded-2xl p-5 block"
                    style={{ background: `${c}0a`, border: `1px solid ${c}18` }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = `${c}40`; el.style.boxShadow = `0 0 30px ${c}12`; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = `${c}18`; el.style.boxShadow = ""; }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="rounded-xl flex items-center justify-center overflow-hidden"
                        style={{ width: 36, height: 36, background: `${c}18`, border: `1px solid ${c}25` }}>
                        {p.icon ? (
                          <Image src={p.icon} alt={p.name} width={20} height={20}
                            style={{ width: 20, height: 20 }} className="object-contain" unoptimized/>
                        ) : (
                          <span style={{ color: c, fontFamily: "var(--font-display)", fontWeight: 700 }}>{p.name[0]}</span>
                        )}
                      </div>
                      <div>
                        <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "#fff" }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "#6b7f96" }}>{p.tagline.slice(0, 32)}…</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full" style={{ background: STATUS[p.status].dot, width: 5, height: 5, display: "block" }}/>
                      <span style={{ fontSize: 10, color: "#6b7f96", fontFamily: "var(--font-mono)" }}>
                        {STATUS[p.status].label}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="py-12 px-6" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" style={{ fontFamily: "var(--font-display)", color: "#c9a84c", fontWeight: 600, fontSize: 14 }}>
            ← All Dhurta Products
          </Link>
          <p style={{ fontSize: 11, color: "#3a4a5a", fontFamily: "var(--font-mono)" }}>
            © {new Date().getFullYear()} Dhurta
          </p>
        </div>
      </footer>
    </>
  );
}
