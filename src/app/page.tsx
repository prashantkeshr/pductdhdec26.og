"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { products, researchAreas, timeline, CATEGORY_COLORS, CATEGORY_LABELS, type ProductCategory } from "@/lib/products";
import { ExternalLink, ArrowUpRight } from "lucide-react";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const STATUS = {
  live:          { dot: "#34d399", label: "Live" },
  beta:          { dot: "#fbbf24", label: "Beta" },
  "coming-soon": { dot: "#6b7280", label: "Soon" },
};

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(5,13,26,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="https://dhurta.org"
          className="flex items-center gap-2.5 group"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span
            className="text-[15px] font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-display)", color: "#c9a84c" }}
          >
            Dhurta
          </span>
          <span className="text-[13px] text-[#4a5a6a]" style={{ fontFamily: "var(--font-mono)" }}>
            /products
          </span>
        </a>

        <nav className="hidden sm:flex items-center gap-6">
          {["Products", "Research", "Timeline"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[13px] text-[#6b7f96] hover:text-white transition-colors duration-200"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {item}
            </a>
          ))}
          <a
            href="https://dhurta.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[13px] font-medium px-4 py-1.5 rounded-full transition-all duration-200 hover:opacity-90"
            style={{
              backgroundColor: "rgba(201,168,76,0.12)",
              color: "#c9a84c",
              border: "1px solid rgba(201,168,76,0.25)",
              fontFamily: "var(--font-display)",
            }}
          >
            dhurta.org
            <ArrowUpRight size={12} />
          </a>
        </nav>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const featured = products.filter((p) => p.featured);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      {/* Background mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] rounded-full blur-[180px]"
          style={{ backgroundColor: "rgba(201,168,76,0.07)" }}
        />
        <div
          className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full blur-[160px]"
          style={{ backgroundColor: "rgba(145,104,224,0.08)" }}
        />
        <div
          className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] rounded-full blur-[140px]"
          style={{ backgroundColor: "rgba(46,168,168,0.07)" }}
        />

        {/* Geometric grid lines */}
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — headline */}
          <div>
            {/* Spectrum dots */}
            <div className="flex items-center gap-1.5 mb-8">
              {Object.values(CATEGORY_COLORS).map((c, i) => (
                <span
                  key={i}
                  className="block rounded-full"
                  style={{ backgroundColor: c, width: 6, height: 6, opacity: 0.8 }}
                />
              ))}
              <span
                className="ml-2 text-[11px] text-[#4a5a6a]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                products.dhurta.org
              </span>
            </div>

            <h1
              className="font-semibold leading-[1.08] tracking-tight mb-6"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                color: "#ffffff",
              }}
            >
              <span className="hero-word block">Every great</span>
              <span className="hero-word block text-shimmer">product</span>
              <span className="hero-word block">starts with</span>
              <span className="hero-word block">a vision.</span>
            </h1>

            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ color: "#b8c5d6", animationDelay: "0.4s" }}
            >
              {products.length} products built by Dhurta — apps, platforms, tools,
              research, and books — all privacy-first, all crafted to last.
            </p>

            {/* Stats row */}
            <div
              className="flex flex-wrap gap-8"
              style={{ animation: "fade-up 0.7s 0.5s cubic-bezier(0.22,1,0.36,1) both" }}
            >
              {[
                { n: products.filter((p) => p.status === "live").length, label: "Live" },
                { n: products.filter((p) => p.status === "beta").length, label: "In beta" },
                { n: researchAreas.length, label: "Research areas" },
              ].map(({ n, label }) => (
                <div key={label}>
                  <div
                    className="text-3xl font-bold text-white tabular-nums"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {n}
                  </div>
                  <div className="text-[13px] mt-0.5" style={{ color: "#6b7f96" }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating product orbit */}
          <div className="relative hidden lg:flex items-center justify-center" style={{ height: 480 }}>
            <HeroOrbit products={featured} />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#c9a84c]" />
      </div>
    </section>
  );
}

// ─── Hero Orbit Illustration ───────────────────────────────────────────────

function HeroOrbit({ products: featured }: { products: typeof products }) {
  return (
    <div className="relative w-full h-full select-none">
      {/* Outer ring */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ animation: "spin-slow 60s linear infinite" }}
      >
        <circle cx="240" cy="240" r="190" stroke="rgba(201,168,76,0.08)" strokeWidth="1" strokeDasharray="4 8" />
      </svg>
      {/* Inner ring */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ animation: "spin-slow 40s linear infinite reverse" }}
      >
        <circle cx="240" cy="240" r="120" stroke="rgba(201,168,76,0.05)" strokeWidth="1" strokeDasharray="2 6" />
      </svg>

      {/* Center Dhurta mark */}
      <div
        className="absolute"
        style={{
          left: "50%",
          top: "50%",
          transform: "translate(-50%,-50%)",
        }}
      >
        <div
          className="size-16 rounded-2xl flex items-center justify-center"
          style={{
            background: "radial-gradient(circle at 40% 40%, rgba(201,168,76,0.3) 0%, rgba(5,13,26,0.8) 100%)",
            border: "1px solid rgba(201,168,76,0.3)",
          }}
        >
          <span
            className="text-2xl font-bold"
            style={{ fontFamily: "var(--font-display)", color: "#c9a84c" }}
          >
            ध
          </span>
        </div>
      </div>

      {/* Orbiting product icons */}
      {featured.map((product, i) => {
        const angle = (i / featured.length) * 2 * Math.PI - Math.PI / 2;
        const r = 170;
        const x = 240 + r * Math.cos(angle);
        const y = 240 + r * Math.sin(angle);
        const pct_x = (x / 480) * 100;
        const pct_y = (y / 480) * 100;

        return (
          <div
            key={product.slug}
            className="absolute group cursor-pointer"
            style={{
              left: `${pct_x}%`,
              top: `${pct_y}%`,
              transform: "translate(-50%,-50%)",
              animation: `float ${6 + i * 0.8}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {/* Glow */}
            <div
              className="absolute inset-0 rounded-xl blur-md scale-150 opacity-0 group-hover:opacity-60 transition-opacity duration-500"
              style={{ backgroundColor: product.color }}
            />
            {/* Card */}
            <div
              className="relative size-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{
                backgroundColor: `${product.color}20`,
                border: `1px solid ${product.color}40`,
              }}
            >
              {product.icon ? (
                <Image
                  src={product.icon}
                  alt={product.name}
                  width={28}
                  height={28}
                  style={{ width: 28, height: 28 }}
                  unoptimized
                />
              ) : (
                <span
                  className="text-lg font-bold"
                  style={{ color: product.color, fontFamily: "var(--font-display)" }}
                >
                  {product.name[0]}
                </span>
              )}
            </div>
            {/* Label on hover */}
            <div
              className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
            >
              <span
                className="text-[11px] px-2 py-1 rounded-md"
                style={{
                  fontFamily: "var(--font-display)",
                  backgroundColor: "rgba(5,13,26,0.9)",
                  color: product.color,
                  border: `1px solid ${product.color}30`,
                }}
              >
                {product.name}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Product Grid ─────────────────────────────────────────────────────────────

type Filter = ProductCategory | "all";

function ProductsSection() {
  const [active, setActive] = useState<Filter>("all");

  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  const counts: Partial<Record<Filter, number>> = { all: products.length };
  for (const p of products) counts[p.category] = (counts[p.category] ?? 0) + 1;

  const filters: Filter[] = ["all", "apps", "platforms", "tools", "developer", "media", "research", "books"];

  return (
    <section id="products" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-12">
          <p
            className="text-[11px] mb-3"
            style={{ fontFamily: "var(--font-mono)", color: "#4a5a6a", letterSpacing: "0.1em" }}
          >
            — the full catalogue
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {products.length} products.
            <br />
            <span style={{ color: "#6b7f96", fontWeight: 400 }}>One ecosystem.</span>
          </h2>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => {
            const color = f === "all" ? "#c9a84c" : CATEGORY_COLORS[f];
            const isActive = active === f;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200"
                style={
                  isActive
                    ? {
                        backgroundColor: `${color}18`,
                        color,
                        border: `1px solid ${color}40`,
                        fontFamily: "var(--font-display)",
                      }
                    : {
                        backgroundColor: "rgba(255,255,255,0.03)",
                        color: "#6b7f96",
                        border: "1px solid rgba(255,255,255,0.07)",
                        fontFamily: "var(--font-display)",
                      }
                }
              >
                {isActive && (
                  <span className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
                )}
                {f === "all" ? "All" : CATEGORY_LABELS[f]}
                <span
                  className="text-[11px] rounded-full px-1.5 py-px"
                  style={{
                    backgroundColor: isActive ? `${color}25` : "rgba(255,255,255,0.05)",
                    color: isActive ? color : "#4a5a6a",
                  }}
                >
                  {counts[f] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product mosaic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const color = CATEGORY_COLORS[product.category];
  const status = STATUS[product.status];

  return (
    <div
      className="group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer hover:-translate-y-1"
      style={{
        backgroundColor: "rgba(13,31,54,0.5)",
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
      }}
      onClick={() => product.url && window.open(product.url, "_blank")}
    >
      {/* Category accent */}
      <div
        className="accent-bar"
        style={{ backgroundColor: color }}
      />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at 20% 50%, ${color}12 0%, transparent 70%)`,
        }}
      />

      <div className="relative pl-5 pr-4 pt-5 pb-4 flex flex-col h-full gap-4">
        {/* Top row */}
        <div className="flex items-start justify-between">
          {/* Icon */}
          <div
            className="size-10 rounded-xl flex items-center justify-center overflow-hidden shrink-0"
            style={{ backgroundColor: `${color}18`, border: `1px solid ${color}28` }}
          >
            {product.icon ? (
              <Image
                src={product.icon}
                alt={product.name}
                width={24}
                height={24}
                style={{ width: 24, height: 24 }}
                className="object-contain"
                unoptimized
              />
            ) : (
              <span
                className="text-base font-bold"
                style={{ color, fontFamily: "var(--font-display)" }}
              >
                {product.name[0]}
              </span>
            )}
          </div>

          {/* Category badge */}
          <span
            className="text-[10px] font-medium px-2 py-0.5 rounded-full border shrink-0"
            style={{
              color,
              borderColor: `${color}35`,
              backgroundColor: `${color}10`,
              fontFamily: "var(--font-mono)",
            }}
          >
            {CATEGORY_LABELS[product.category]}
          </span>
        </div>

        {/* Name + tagline */}
        <div className="flex-1">
          <h3
            className="font-semibold text-[15px] text-white leading-tight mb-1.5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {product.name}
          </h3>
          <p className="text-[13px] leading-relaxed line-clamp-2" style={{ color: "#b8c5d6" }}>
            {product.tagline}
          </p>
        </div>

        {/* Features */}
        <ul className="space-y-1">
          {product.features.slice(0, 2).map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span className="size-1 rounded-full shrink-0" style={{ backgroundColor: color }} />
              <span className="text-[12px]" style={{ color: "#6b7f96" }}>{f}</span>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div
          className="flex items-center justify-between pt-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div className="flex items-center gap-1.5">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: status.dot }}
            />
            <span className="text-[11px]" style={{ color: "#6b7f96", fontFamily: "var(--font-mono)" }}>
              {status.label}
            </span>
          </div>
          {product.url && (
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <ExternalLink size={12} color="#6b7f96" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Research Section ─────────────────────────────────────────────────────────

function ResearchSection() {
  return (
    <section id="research" className="py-24 px-6" style={{ background: "rgba(13,31,54,0.3)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p
            className="text-[11px] mb-3"
            style={{ fontFamily: "var(--font-mono)", color: "#4a5a6a", letterSpacing: "0.1em" }}
          >
            — technology focus
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Research &amp; core technology
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {researchAreas.map((area, i) => (
            <div
              key={area.id}
              className="relative rounded-2xl p-6 overflow-hidden group"
              style={{
                backgroundColor: "rgba(13,31,54,0.6)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Background wash */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at 10% 50%, ${area.color}10 0%, transparent 60%)`,
                }}
              />

              {/* Number */}
              <span
                className="text-[11px] mb-4 block"
                style={{ fontFamily: "var(--font-mono)", color: area.color, opacity: 0.6 }}
              >
                0{i + 1}
              </span>

              <h3
                className="font-semibold text-white text-lg mb-2.5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {area.title}
              </h3>
              <p className="text-[14px] leading-relaxed mb-4" style={{ color: "#b8c5d6" }}>
                {area.description}
              </p>

              {/* Product pills */}
              <div className="flex flex-wrap gap-1.5">
                {area.products.map((slug) => {
                  const p = products.find((pr) => pr.slug === slug);
                  if (!p) return null;
                  return (
                    <span
                      key={slug}
                      className="text-[11px] px-2 py-0.5 rounded-full"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: area.color,
                        backgroundColor: `${area.color}12`,
                        border: `1px solid ${area.color}25`,
                      }}
                    >
                      {p.name}
                    </span>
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

// ─── Timeline ─────────────────────────────────────────────────────────────────

function TimelineSection() {
  return (
    <section id="timeline" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p
            className="text-[11px] mb-3"
            style={{ fontFamily: "var(--font-mono)", color: "#4a5a6a", letterSpacing: "0.1em" }}
          >
            — the journey
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            How Dhurta evolved
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-[88px] top-0 bottom-0 w-px hidden sm:block"
            style={{ background: "linear-gradient(to bottom, transparent, #c9a84c40, transparent)" }}
          />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={item.year} className="flex items-start gap-6 sm:gap-10 group">
                {/* Year */}
                <div
                  className="w-16 text-right shrink-0 pt-0.5"
                  style={{ fontFamily: "var(--font-mono)", color: "#c9a84c", fontSize: 13 }}
                >
                  {item.year}
                </div>

                {/* Dot */}
                <div className="relative shrink-0 hidden sm:flex items-center justify-center pt-1.5">
                  <div
                    className={`size-2.5 rounded-full ring-4 ${i === timeline.length - 1 ? "ring-[rgba(201,168,76,0.2)]" : "ring-transparent"}`}
                    style={{
                      backgroundColor: i === timeline.length - 1 ? "#c9a84c" : "#2a3a4a",
                    }}
                  />
                </div>

                {/* Event */}
                <p
                  className="text-[15px] leading-relaxed flex-1 pt-0"
                  style={{
                    color: i === timeline.length - 1 ? "#e8dcc8" : "#b8c5d6",
                    fontFamily: "var(--font-body)",
                  }}
                >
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

// ─── EcosystemMap ─────────────────────────────────────────────────────────────

const NODE_POS: Record<string, { x: number; y: number }> = {
  senses:         { x: 10, y: 22 },
  suite:          { x: 32, y: 12 },
  telepathy:      { x: 60, y: 18 },
  voltara:        { x: 82, y: 42 },
  kernal:         { x: 54, y: 50 },
  veda:           { x: 25, y: 55 },
  sync:           { x: 44, y: 33 },
  "career-studio":{ x: 12, y: 60 },
  movi:           { x: 72, y: 68 },
  personality:    { x: 30, y: 75 },
  namebloom:      { x: 52, y: 76 },
  sportiya:       { x: 76, y: 82 },
  techpedia:      { x: 18, y: 40 },
  prayogika:      { x: 44, y: 64 },
  browser:        { x: 60, y: 30 },
  "books-cs":     { x: 8, y: 80 },
};

const EDGES: [string, string][] = [
  ["telepathy","sync"],["suite","career-studio"],["kernal","veda"],
  ["kernal","techpedia"],["senses","movi"],["voltara","movi"],
  ["prayogika","kernal"],["browser","telepathy"],["browser","sync"],
  ["suite","sync"],["namebloom","career-studio"],["books-cs","kernal"],
  ["veda","suite"],["sportiya","personality"],
];

function EcosystemSection() {
  const [hovered, setHovered] = useState<string | null>(null);
  const W = 900, H = 400;

  const nodes = products.map((p) => {
    const pos = NODE_POS[p.slug] ?? { x: 50, y: 50 };
    return { product: p, x: (pos.x / 100) * W, y: (pos.y / 100) * H, r: p.featured ? 9 : 6 };
  });
  const nodeMap = new Map(nodes.map((n) => [n.product.slug, n]));

  return (
    <section className="py-16 px-6" style={{ background: "rgba(5,13,26,0.6)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-5">
          <div>
            <p
              className="text-[11px] mb-1.5"
              style={{ fontFamily: "var(--font-mono)", color: "#4a5a6a", letterSpacing: "0.1em" }}
            >
              — ecosystem map
            </p>
            <h2
              className="text-xl font-semibold text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The Dhurta constellation
            </h2>
          </div>
          <span
            className="text-[11px]"
            style={{ fontFamily: "var(--font-mono)", color: "#4a5a6a" }}
          >
            {products.length} products · hover to explore
          </span>
        </div>

        <div
          className="rounded-2xl overflow-hidden relative"
          style={{ border: "1px solid rgba(255,255,255,0.05)", background: "#050d1a" }}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full"
            style={{ height: "auto", display: "block" }}
          >
            {/* Subtle grid */}
            {Array.from({ length: 15 }).map((_, i) => (
              <line key={`v${i}`} x1={(i/14)*W} y1={0} x2={(i/14)*W} y2={H}
                stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`h${i}`} x1={0} y1={(i/6)*H} x2={W} y2={(i/6)*H}
                stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
            ))}

            {/* Edges */}
            {EDGES.map(([a, b]) => {
              const na = nodeMap.get(a), nb = nodeMap.get(b);
              if (!na || !nb) return null;
              const active = hovered === a || hovered === b;
              return (
                <line key={`${a}-${b}`}
                  x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                  stroke={active ? CATEGORY_COLORS[na.product.category] : "rgba(255,255,255,0.07)"}
                  strokeWidth={active ? 1 : 0.5}
                  strokeDasharray={active ? "none" : "3 5"}
                  style={{ transition: "all 0.3s" }}
                />
              );
            })}

            {/* Nodes */}
            {nodes.map((n) => {
              const color = CATEGORY_COLORS[n.product.category];
              const isHovered = hovered === n.product.slug;
              return (
                <g key={n.product.slug}>
                  <circle cx={n.x} cy={n.y} r={n.r + 2}
                    fill={color} opacity={isHovered ? 0.2 : 0.06}
                    style={{ transition: "all 0.3s" }} />
                  <circle cx={n.x} cy={n.y} r={n.r}
                    fill={isHovered ? color : `${color}55`}
                    stroke={color} strokeWidth={isHovered ? 1.5 : 1}
                    className="cursor-pointer"
                    style={{ transition: "all 0.3s" }}
                    onMouseEnter={() => setHovered(n.product.slug)}
                    onMouseLeave={() => setHovered(null)}
                  />
                  {isHovered && (
                    <text x={n.x} y={n.y - n.r - 6} textAnchor="middle"
                      fill={color} fontSize="9" fontFamily="var(--font-display)" fontWeight="600"
                      className="pointer-events-none select-none">
                      {n.product.name}
                    </text>
                  )}
                  <circle cx={n.x} cy={n.y} r={n.r + 8} fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHovered(n.product.slug)}
                    onMouseLeave={() => setHovered(null)} />
                </g>
              );
            })}

            {/* Vignette */}
            <defs>
              <radialGradient id="vig" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#050d1a" stopOpacity="0" />
                <stop offset="100%" stopColor="#050d1a" stopOpacity="0.65" />
              </radialGradient>
            </defs>
            <rect x={0} y={0} width={W} height={H} fill="url(#vig)" pointerEvents="none" />
          </svg>

          {/* Hovered product info bar */}
          <div
            className="absolute bottom-3 left-5 flex items-center gap-2 transition-opacity duration-200"
            style={{ opacity: hovered ? 1 : 0 }}
          >
            {hovered && (() => {
              const p = products.find((pr) => pr.slug === hovered);
              if (!p) return null;
              const c = CATEGORY_COLORS[p.category];
              return (
                <>
                  <span className="size-1.5 rounded-full" style={{ backgroundColor: c }} />
                  <span className="text-[11px] font-medium text-white" style={{ fontFamily: "var(--font-display)" }}>
                    {p.name}
                  </span>
                  <span className="text-[11px]" style={{ color: "#4a5a6a" }}>—</span>
                  <span className="text-[11px]" style={{ color: "#6b7f96" }}>{p.tagline}</span>
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      className="py-16 px-6"
      style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div
            className="font-semibold text-white mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Dhurta
          </div>
          <p className="text-[13px]" style={{ color: "#6b7f96" }}>
            Privacy-first technology, built to last.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          {[
            { label: "dhurta.org", href: "https://dhurta.org" },
            { label: "GitHub", href: "https://github.com/prashantkeshr" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[13px] transition-colors duration-200 hover:text-white"
              style={{ color: "#6b7f96", fontFamily: "var(--font-display)" }}
            >
              {label}
              <ArrowUpRight size={11} />
            </a>
          ))}
        </div>

        <p className="text-[12px]" style={{ color: "#4a5a6a", fontFamily: "var(--font-mono)" }}>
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
      <Nav />
      <Hero />
      <EcosystemSection />
      <ProductsSection />
      <ResearchSection />
      <TimelineSection />
      <Footer />
    </>
  );
}
