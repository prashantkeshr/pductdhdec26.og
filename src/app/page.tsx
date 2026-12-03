"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products, researchAreas, timeline, CATEGORY_COLORS, CATEGORY_LABELS, type ProductCategory } from "@/lib/products";
import { ArrowUpRight, ArrowRight, ExternalLink } from "lucide-react";

// ─── helpers ─────────────────────────────────────────────────────────────────

const STATUS = {
  live:          { dot: "#34d399", label: "Live" },
  beta:          { dot: "#fbbf24", label: "Beta" },
  "coming-soon": { dot: "#6b7f96", label: "Soon" },
};

const CAT_ICONS: Record<string, string> = {
  apps: "◎", platforms: "⬡", tools: "⚙", developer: "</>",
  media: "▶", research: "⬟", books: "▣",
};

type Filter = ProductCategory | "all";

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav({ minimal }: { minimal?: boolean }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50"
      style={{ background: "rgba(5,13,26,0.85)", backdropFilter: "blur(16px)",
               borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span style={{ fontFamily: "var(--font-display)", color: "#c9a84c", fontWeight: 600, fontSize: 15 }}>
            Dhurta
          </span>
          <span style={{ fontFamily: "var(--font-mono)", color: "#3a4a5a", fontSize: 12 }}>/products</span>
        </Link>
        {!minimal && (
          <nav className="hidden sm:flex items-center gap-5">
            {["#products", "#research", "#timeline"].map((h) => (
              <a key={h} href={h}
                className="text-[13px] transition-colors hover:text-white"
                style={{ color: "#6b7f96", fontFamily: "var(--font-display)" }}>
                {h.slice(1).charAt(0).toUpperCase() + h.slice(2)}
              </a>
            ))}
            <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 text-[13px] font-medium px-3.5 py-1.5 rounded-full"
              style={{ background: "rgba(201,168,76,0.12)", color: "#c9a84c",
                       border: "1px solid rgba(201,168,76,0.25)", fontFamily: "var(--font-display)" }}>
              dhurta.org <ArrowUpRight size={11} />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const featured = products.filter((p) => p.featured);
  const grid = products.filter((_, i) => i < 12);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-14">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-[-5%] left-[25%] w-[700px] h-[700px] rounded-full blur-[200px]"
          style={{ background: "rgba(201,168,76,0.06)" }} />
        <div className="absolute top-[30%] right-[0%] w-[500px] h-[500px] rounded-full blur-[180px]"
          style={{ background: "rgba(145,104,224,0.07)" }} />
        <div className="absolute bottom-[0%] left-[-5%] w-[400px] h-[400px] rounded-full blur-[160px]"
          style={{ background: "rgba(46,168,168,0.06)" }} />
        <svg className="absolute inset-0 w-full h-full opacity-30" aria-hidden>
          <defs>
            <pattern id="g" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M52 0L0 0 0 52" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#g)"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <div className="flex items-center gap-2 mb-7">
            {Object.values(CATEGORY_COLORS).map((c, i) => (
              <span key={i} className="rounded-full" style={{ background: c, width: 7, height: 7, opacity: 0.8, display: "block" }}/>
            ))}
            <span style={{ fontFamily: "var(--font-mono)", color: "#3a4a5a", fontSize: 11, marginLeft: 6 }}>
              products.dhurta.org
            </span>
          </div>
          <h1 className="font-semibold leading-[1.06] tracking-tight mb-6"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem,6vw,5.2rem)", color: "#fff" }}>
            <span className="hero-word block">16 products.</span>
            <span className="hero-word block text-shimmer">One universe.</span>
          </h1>
          <p className="text-lg leading-relaxed mb-10 max-w-md" style={{ color: "#b8c5d6" }}>
            Apps, platforms, tools, developer utilities, media, research, and books — all built
            privacy-first, all crafted to last.
          </p>
          <div className="flex flex-wrap gap-7 mb-10">
            {[
              { n: products.filter(p => p.status === "live").length,   l: "Live" },
              { n: products.filter(p => p.status === "beta").length,   l: "In beta" },
              { n: products.filter(p => p.status === "coming-soon").length, l: "Coming soon" },
            ].map(({ n, l }) => (
              <div key={l}>
                <div className="text-3xl font-bold text-white tabular-nums"
                  style={{ fontFamily: "var(--font-display)" }}>{n}</div>
                <div className="text-[12px] mt-0.5" style={{ color: "#6b7f96" }}>{l}</div>
              </div>
            ))}
          </div>
          <a href="#products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-[14px] transition-all hover:opacity-90"
            style={{ background: "rgba(201,168,76,0.15)", color: "#c9a84c",
                     border: "1px solid rgba(201,168,76,0.3)", fontFamily: "var(--font-display)" }}>
            Explore all products <ArrowRight size={14}/>
          </a>
        </div>

        {/* Right — floating icon mosaic */}
        <div className="relative hidden lg:grid" style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: 12, padding: "24px 0" }}>
          {grid.map((p, i) => {
            const color = CATEGORY_COLORS[p.category];
            const delay = `${i * 0.4}s`;
            const dur = `${6 + (i % 4)}s`;
            return (
              <Link key={p.slug} href={`/products/${p.slug}/`}
                className="flex flex-col items-center justify-center rounded-2xl p-3 gap-2 group"
                style={{
                  background: `${color}10`,
                  border: `1px solid ${color}25`,
                  aspectRatio: "1",
                  animation: `float ${dur} ease-in-out infinite`,
                  animationDelay: delay,
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = `${color}22`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${color}50`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = `${color}10`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${color}25`;
                }}
              >
                {p.icon ? (
                  <Image src={p.icon} alt={p.name} width={28} height={28}
                    style={{ width: 28, height: 28 }} className="object-contain" unoptimized/>
                ) : (
                  <span className="text-lg font-bold" style={{ color, fontFamily: "var(--font-display)" }}>
                    {p.name[0]}
                  </span>
                )}
                <span className="text-[9px] text-center leading-tight opacity-70"
                  style={{ color: "#b8c5d6", fontFamily: "var(--font-display)" }}>
                  {p.name.length > 10 ? p.name.slice(0, 9) + "…" : p.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#c9a84c]"/>
      </div>
    </section>
  );
}

// ─── Category tiles ───────────────────────────────────────────────────────────

function CategoryTiles({ active, onChange }: {
  active: Filter;
  onChange: (f: Filter) => void;
}) {
  const counts: Partial<Record<Filter, number>> = { all: products.length };
  for (const p of products) counts[p.category] = (counts[p.category] ?? 0) + 1;

  const cats: Filter[] = ["all", "apps", "platforms", "tools", "developer", "media", "research", "books"];

  return (
    <div className="max-w-7xl mx-auto px-6 pb-10">
      <div className="flex flex-wrap gap-3">
        {cats.map((c) => {
          const color = c === "all" ? "#c9a84c" : CATEGORY_COLORS[c];
          const isActive = active === c;
          return (
            <button key={c} onClick={() => onChange(c)}
              className="cat-card flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-[13px] font-medium"
              style={isActive
                ? { background: `${color}18`, color, border: `1px solid ${color}40`,
                    fontFamily: "var(--font-display)", boxShadow: `0 0 20px ${color}18` }
                : { background: "rgba(255,255,255,0.03)", color: "#6b7f96",
                    border: "1px solid rgba(255,255,255,0.06)", fontFamily: "var(--font-display)" }
              }>
              {c !== "all" && (
                <span className="text-[13px]" style={{ color: isActive ? color : "#4a5a6a" }}>
                  {CAT_ICONS[c]}
                </span>
              )}
              {c === "all" ? "All products" : CATEGORY_LABELS[c]}
              <span className="text-[11px] rounded-full px-1.5 py-px"
                style={{ background: isActive ? `${color}20` : "rgba(255,255,255,0.05)",
                         color: isActive ? color : "#4a5a6a" }}>
                {counts[c] ?? 0}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Product card ─────────────────────────────────────────────────────────────

function ProductCard({ product, large }: { product: (typeof products)[number]; large?: boolean }) {
  const color = CATEGORY_COLORS[product.category];
  const status = STATUS[product.status];

  return (
    <Link href={`/products/${product.slug}/`} className="product-card block h-full rounded-2xl"
      style={{
        background: `linear-gradient(135deg, ${color}0a 0%, rgba(13,31,54,0.5) 60%)`,
        border: `1px solid ${color}20`,
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${color}50`;
        el.style.boxShadow = `0 0 40px ${color}18, 0 20px 60px rgba(0,0,0,0.3)`;
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${color}20`;
        el.style.boxShadow = "";
      }}>
      {/* Glow blob */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 20% 30%, ${color}15 0%, transparent 65%)` }}/>

      <div className="relative p-5 flex flex-col h-full gap-3">
        {/* Top row */}
        <div className="flex items-start justify-between">
          <div className="rounded-xl flex items-center justify-center overflow-hidden"
            style={{ width: large ? 52 : 42, height: large ? 52 : 42,
                     background: `${color}18`, border: `1px solid ${color}28` }}>
            {product.icon ? (
              <Image src={product.icon} alt={product.name}
                width={large ? 28 : 22} height={large ? 28 : 22}
                style={{ width: large ? 28 : 22, height: large ? 28 : 22 }}
                className="object-contain" unoptimized/>
            ) : (
              <span style={{ color, fontFamily: "var(--font-display)", fontWeight: 700,
                             fontSize: large ? 20 : 16 }}>
                {product.name[0]}
              </span>
            )}
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full border shrink-0"
            style={{ color, borderColor: `${color}30`, background: `${color}0d`,
                     fontFamily: "var(--font-mono)" }}>
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>

        {/* Name + tagline */}
        <div className="flex-1">
          <h3 className="font-semibold text-white leading-tight mb-1"
            style={{ fontFamily: "var(--font-display)", fontSize: large ? 18 : 15 }}>
            {product.name}
          </h3>
          <p className="leading-relaxed line-clamp-2"
            style={{ color: "#b8c5d6", fontSize: large ? 13 : 12 }}>
            {product.tagline}
          </p>
        </div>

        {/* Features (large cards show more) */}
        {large && (
          <ul className="space-y-1">
            {product.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="rounded-full shrink-0" style={{ background: color, width: 4, height: 4 }}/>
                <span className="text-[12px]" style={{ color: "#6b7f96" }}>{f}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full" style={{ background: status.dot, width: 6, height: 6, display: "block" }}/>
            <span style={{ color: "#6b7f96", fontFamily: "var(--font-mono)", fontSize: 11 }}>
              {status.label}
            </span>
          </div>
          <span className="flex items-center gap-1 text-[12px] font-medium transition-opacity opacity-0 group-hover:opacity-100"
            style={{ color }}>
            Explore <ArrowRight size={11}/>
          </span>
        </div>
      </div>
    </Link>
  );
}

// ─── Products section ─────────────────────────────────────────────────────────

function ProductsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter);

  return (
    <section id="products" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <p style={{ fontFamily: "var(--font-mono)", color: "#3a4a5a", fontSize: 11,
                      letterSpacing: "0.1em", marginBottom: 10 }}>— the full catalogue</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}>
            {products.length} products.{" "}
            <span style={{ color: "#6b7f96", fontWeight: 400 }}>One ecosystem.</span>
          </h2>
        </div>
        <CategoryTiles active={filter} onChange={setFilter}/>

        {/* Bento grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridAutoRows: "220px",
          gap: 14,
        }}>
          {filtered.map((product) => (
            <div key={product.slug}
              style={product.featured
                ? { gridColumn: "span 2", gridRow: "span 2" }
                : {}}>
              <ProductCard product={product} large={product.featured}/>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24" style={{ color: "#4a5a6a" }}>
            No products in this category yet.
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Research section ─────────────────────────────────────────────────────────

function ResearchSection() {
  return (
    <section id="research" className="py-20 px-6" style={{ background: "rgba(13,31,54,0.3)" }}>
      <div className="max-w-7xl mx-auto">
        <p style={{ fontFamily: "var(--font-mono)", color: "#3a4a5a", fontSize: 11,
                    letterSpacing: "0.1em", marginBottom: 10 }}>— technology focus</p>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-12"
          style={{ fontFamily: "var(--font-display)" }}>
          Research &amp; core technology
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {researchAreas.map((area, i) => (
            <div key={area.id} className="relative rounded-2xl p-7 overflow-hidden group"
              style={{ background: "rgba(13,31,54,0.6)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 10% 50%, ${area.color}10 0%, transparent 60%)` }}/>

              <span style={{ fontFamily: "var(--font-mono)", color: area.color, opacity: 0.5, fontSize: 11, display: "block", marginBottom: 16 }}>
                0{i + 1}
              </span>
              <h3 className="font-semibold text-white text-lg mb-2.5" style={{ fontFamily: "var(--font-display)" }}>
                {area.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "#b8c5d6" }}>{area.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {area.products.map((slug) => {
                  const p = products.find(pr => pr.slug === slug);
                  if (!p) return null;
                  return (
                    <Link key={slug} href={`/products/${slug}/`}
                      className="text-[11px] px-2 py-0.5 rounded-full transition-opacity hover:opacity-80"
                      style={{ color: area.color, background: `${area.color}12`,
                               border: `1px solid ${area.color}25`, fontFamily: "var(--font-mono)" }}>
                      {p.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Timeline section ─────────────────────────────────────────────────────────

function TimelineSection() {
  return (
    <section id="timeline" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <p style={{ fontFamily: "var(--font-mono)", color: "#3a4a5a", fontSize: 11,
                    letterSpacing: "0.1em", marginBottom: 10 }}>— the journey</p>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-14"
          style={{ fontFamily: "var(--font-display)" }}>
          How Dhurta evolved
        </h2>

        <div className="relative">
          <div className="absolute left-[88px] top-0 bottom-0 w-px hidden sm:block"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.3), transparent)" }}/>
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={item.year} className="flex items-start gap-8 sm:gap-10">
                <div className="w-14 text-right shrink-0 pt-0.5"
                  style={{ fontFamily: "var(--font-mono)", color: "#c9a84c", fontSize: 13 }}>
                  {item.year}
                </div>
                <div className="shrink-0 hidden sm:flex items-center justify-center pt-1.5">
                  <div className="rounded-full ring-4"
                    style={{
                      width: 10, height: 10,
                      background: i === timeline.length - 1 ? "#c9a84c" : "#2a3a4a",
                      outline: i === timeline.length - 1 ? "4px solid rgba(201,168,76,0.2)" : "none",
                      outlineOffset: "2px",
                    }}/>
                </div>
                <p style={{ color: i === timeline.length - 1 ? "#e8dcc8" : "#b8c5d6", fontSize: 15, lineHeight: 1.6, flex: 1 }}>
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-14 px-6" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <div className="font-semibold text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>Dhurta</div>
          <p className="text-[13px]" style={{ color: "#6b7f96" }}>Privacy-first technology, built to last.</p>
        </div>
        <div className="flex gap-5">
          {[{ label: "dhurta.org", href: "https://dhurta.org" },
            { label: "GitHub", href: "https://github.com/prashantkeshr" }].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 text-[13px] transition-colors hover:text-white"
              style={{ color: "#6b7f96", fontFamily: "var(--font-display)" }}>
              {label} <ArrowUpRight size={11}/>
            </a>
          ))}
        </div>
        <p style={{ color: "#3a4a5a", fontFamily: "var(--font-mono)", fontSize: 11 }}>
          © {new Date().getFullYear()} Dhurta
        </p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Nav/>
      <Hero/>
      <ProductsSection/>
      <ResearchSection/>
      <TimelineSection/>
      <Footer/>
    </>
  );
}
