"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products, CATEGORY_LABELS, type Product, type ProductCategory } from "@/lib/products";
import { SiteNav, SiteFooter } from "@/components/SiteChrome";

const apps = products.filter((p) => p.category !== "books");
const books = products.filter((p) => p.category === "books");
const upcoming = products.filter((p) => p.status === "coming-soon");
const featured = apps.filter((p) => p.status === "live");

const STATUS_LABEL = { live: "Live", beta: "Beta", "coming-soon": "Coming soon" } as const;
const STATUS_DOT = { live: "bg-tertiary", beta: "bg-secondary", "coming-soon": "bg-outline" } as const;

const ACCENTS = ["text-primary", "text-secondary", "text-tertiary"] as const;
const HOVER_BORDERS = ["hover:border-primary", "hover:border-secondary", "hover:border-tertiary"] as const;
const OFFSETS = ["", "translate-y-3", "-translate-y-2", "translate-y-2", "-translate-y-3", "translate-y-1", "-translate-y-1"];

function ProductIcon({ product, size }: { product: Product; size: number }) {
  if (!product.icon) {
    return <span className="font-headline text-primary" style={{ fontSize: size * 0.7 }}>{product.name[0]}</span>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={product.icon} alt="" width={size} height={size} className="object-contain" style={{ width: size, height: size }} />;
}

function Hero() {
  const [hint, setHint] = useState("Hover or tap an icon");
  return (
    <section id="top" className="relative overflow-hidden border-b border-outline-variant bg-surface-low">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-high/80 backdrop-blur-md border border-outline-variant">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-mono text-mono-sm text-on-surface">DHURTA · {apps.length} PRODUCTS</span>
          </div>
          <h1 className="font-headline text-display-m md:text-display text-on-surface text-balance">
            Every Dhurta product, live in one place.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Hover any icon to preview it, browse the featured rail, or open a product to try it right here on the page.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a href="#products" className="inline-flex items-center px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 font-body text-label-lg font-semibold">
              Browse all {apps.length} products
            </a>
            <a href="#contact" className="inline-flex items-center px-5 py-2.5 rounded-sm bg-surface-high/80 backdrop-blur-md text-on-surface border border-outline-variant hover:border-secondary transition-colors duration-150 font-body text-label-lg font-semibold">
              Contact us
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative bg-surface-lowest/70 backdrop-blur-md border border-outline-variant rounded-lg p-5 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="font-mono text-mono-sm text-tertiary">INTERACTIVE ICON MATRIX</span>
              <span aria-live="polite" className="font-mono text-mono-sm text-on-surface-variant truncate">{hint}</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-4 items-center justify-items-center py-4">
              {apps.map((p, i) => (
                <Link key={p.slug} href={`/products/${p.slug}/`} aria-label={p.name}
                  onMouseEnter={() => setHint(`${p.name} · ${p.tagline}`)}
                  onFocus={() => setHint(`${p.name} · ${p.tagline}`)}
                  className={`scatter-tile ${OFFSETS[i % OFFSETS.length]} relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-surface-mid/75 backdrop-blur-md border border-outline-variant ${HOVER_BORDERS[i % 3]} hover:scale-110 transition-transform duration-150 flex items-center justify-center`}>
                  <ProductIcon product={p} size={32} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RailCard({ p, i, hidden }: { p: Product; i: number; hidden?: boolean }) {
  return (
    <Link href={`/products/${p.slug}/`} aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined}
      className={`w-[300px] sm:w-[340px] shrink-0 rounded-md bg-surface-mid/90 backdrop-blur-md border border-outline-variant ${HOVER_BORDERS[i % 3]} p-6 flex flex-col justify-between gap-4 transition-colors duration-150`}>
      <div className="flex items-center justify-between gap-3">
        <span className={`font-mono text-mono-sm ${ACCENTS[i % 3]}`}>{CATEGORY_LABELS[p.category].toUpperCase()}</span>
        <span className="font-mono text-mono-sm text-on-surface-variant truncate">
          {p.url ? new URL(p.url).hostname : STATUS_LABEL[p.status]}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <ProductIcon product={p} size={40} />
        <div>
          <h3 className="font-headline text-headline-md text-on-surface">{p.name}</h3>
          <p className="font-body text-body-md text-on-surface-variant mt-1">{p.tagline}</p>
        </div>
      </div>
    </Link>
  );
}

function FeaturedRail() {
  return (
    <section id="showcase" className="border-b border-outline-variant bg-surface-lowest py-8 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 mb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-primary" />
          <h2 className="font-headline text-title-lg text-on-surface">Featured releases</h2>
        </div>
        <span className="font-mono text-mono-sm text-on-surface-variant hidden sm:block">AUTO-SLIDING · HOVER TO PAUSE</span>
      </div>
      <div className="cinema-rail w-full overflow-hidden">
        <div className="cinema-track gap-6 px-4 sm:px-8">
          {featured.map((p, i) => <RailCard key={p.slug} p={p} i={i} />)}
          {featured.map((p, i) => <RailCard key={`${p.slug}-dup`} p={p} i={i} hidden />)}
        </div>
      </div>
    </section>
  );
}

type Filter = ProductCategory | "all";

function ProductsGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const cats = Array.from(new Set(apps.map((p) => p.category)));
  const shown = filter === "all" ? apps : apps.filter((p) => p.category === filter);
  const pill = (active: boolean) =>
    active
      ? "px-4 py-1.5 rounded-full bg-primary text-on-primary font-body text-label-sm font-semibold cursor-pointer"
      : "px-4 py-1.5 rounded-full bg-surface-high border border-outline-variant text-on-surface font-body text-label-sm font-semibold hover:border-primary cursor-pointer";

  return (
    <section id="products" className="max-w-[1280px] mx-auto px-4 sm:px-8 py-section scroll-mt-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="font-headline text-headline-m md:text-headline text-on-surface">All Dhurta products</h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Open any product to see its features and try it live on the page.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter products">
          <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")} className={pill(filter === "all")}>
            All ({apps.length})
          </button>
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={pill(filter === c)}>
              {CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {shown.map((p) => (
          <Link key={p.slug} href={`/products/${p.slug}/`}
            className="h-full bg-surface-mid/80 backdrop-blur-md border border-outline-variant hover:border-primary rounded-md p-6 flex flex-col justify-between gap-4 transition-colors duration-150">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-sm bg-surface-high border border-outline-variant flex items-center justify-center shrink-0">
                <ProductIcon product={p} size={28} />
              </div>
              <div className="min-w-0">
                <h3 className="font-body text-title-lg font-semibold text-on-surface">{p.name}</h3>
                <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface-variant">
                  <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[p.status]}`} />
                  {STATUS_LABEL[p.status]}
                </span>
              </div>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">{p.tagline}</p>
            <span className="font-body text-label-sm font-semibold text-on-primary-container">Open product →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ResearchCard({ id, label, labelClass, hoverClass, title, body, detail, art }: {
  id: string; label: string; labelClass: string; hoverClass: string;
  title: string; body: string; detail: string; art: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <article className="bg-surface-mid/75 backdrop-blur-md border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col justify-between gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <span className={`font-mono text-mono-sm ${labelClass}`}>{label}</span>
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
            className={`px-3 py-1 rounded-full bg-surface-high border border-outline-variant text-on-surface font-body text-label-sm font-semibold ${hoverClass} cursor-pointer`}>
            {open ? "Hide details" : "Inspect details"}
          </button>
        </div>
        <h3 className="font-headline text-headline-md text-on-surface">{title}</h3>
        <p className="font-body text-body-md text-on-surface-variant">{body}</p>
        <div id={id} hidden={!open} className={`p-4 rounded-sm bg-surface-lowest border border-outline-variant font-mono text-mono-sm ${labelClass}`}>
          {detail}
        </div>
      </div>
      <div className="bg-surface-lowest/80 border border-outline-variant rounded-sm p-4 flex items-center justify-center">{art}</div>
    </article>
  );
}

function Research() {
  return (
    <section id="research" className="border-y border-outline-variant bg-surface-low scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-section">
        <div className="mb-8">
          <h2 className="font-headline text-headline-m md:text-headline text-on-surface">Research and technology</h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            The connection technology behind Dhurta products: peer-to-peer links and wireless research.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ResearchCard id="p2p-detail" label="P2P CONNECTION" labelClass="text-tertiary" hoverClass="hover:border-tertiary"
            title="Peer-to-peer connection"
            body="Devices connect to each other directly, so messages and files move between peers without passing through a central server. This is the foundation of Telepathy and Dhurta Sync."
            detail="Used in: Telepathy, Dhurta Sync · Transport: WebRTC · Accounts: not required"
            art={
              <svg viewBox="0 0 360 110" fill="none" className="w-full max-w-[360px]" role="img" aria-label="Four devices linked directly to each other">
                <line x1="60" y1="55" x2="180" y2="25" stroke="#6A9CFF" strokeOpacity="0.45" strokeWidth="1.5" />
                <line x1="60" y1="55" x2="180" y2="85" stroke="#00D1B2" strokeOpacity="0.45" strokeWidth="1.5" />
                <line x1="180" y1="25" x2="300" y2="55" stroke="#6A9CFF" strokeOpacity="0.45" strokeWidth="1.5" />
                <line x1="180" y1="85" x2="300" y2="55" stroke="#00D1B2" strokeOpacity="0.45" strokeWidth="1.5" />
                <circle cx="60" cy="55" r="9" fill="#E50914" className="signal-animate" />
                <circle cx="180" cy="25" r="8" fill="#6A9CFF" className="signal-animate" />
                <circle cx="180" cy="85" r="8" fill="#00D1B2" className="signal-animate" />
                <circle cx="300" cy="55" r="9" fill="#E50914" className="signal-animate" />
              </svg>
            } />
          <ResearchCard id="wireless-detail" label="WIRELESS TECHNOLOGY" labelClass="text-secondary" hoverClass="hover:border-secondary"
            title="Wireless technology"
            body="Research into short-range wireless links between nearby devices, extending direct connections to places without a shared network."
            detail="Status: research in progress · Builds on: peer-to-peer connection"
            art={
              <svg viewBox="0 0 360 110" fill="none" className="w-full max-w-[360px]" role="img" aria-label="Wireless signal waves">
                <path d="M20 55 Q60 15, 100 55 T180 55 T260 55 T340 55" stroke="#E50914" strokeWidth="2.2" />
                <path d="M20 55 Q45 28, 70 55 T120 55 T170 55 T220 55 T270 55 T320 55" stroke="#00D1B2" strokeWidth="1.8" strokeDasharray="4 3" />
                <circle cx="100" cy="55" r="4" fill="#6A9CFF" className="signal-animate" />
                <circle cx="180" cy="55" r="4" fill="#6A9CFF" className="signal-animate" />
                <circle cx="260" cy="55" r="4" fill="#6A9CFF" className="signal-animate" />
              </svg>
            } />
        </div>
      </div>
    </section>
  );
}

function Books() {
  return (
    <section id="books" className="max-w-[1280px] mx-auto px-4 sm:px-8 py-section scroll-mt-16">
      <div className="mb-8">
        <h2 className="font-headline text-headline-m md:text-headline text-on-surface">Published books</h2>
        <p className="font-body text-body-md text-on-surface-variant mt-1">Textbooks written and published by Dhurta.org.</p>
      </div>
      <div className="flex flex-col gap-6">
        {books.map((b, i) => (
          <article key={b.slug} className="bg-surface-mid/80 backdrop-blur-md border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-start gap-6">
              <div className="w-24 h-32 rounded-sm bg-primary text-on-primary p-2 flex flex-col justify-between shrink-0">
                <span className="font-mono text-mono-sm">BOOK {String(i + 1).padStart(2, "0")}</span>
                <span className="font-headline text-title-md leading-tight">CS &amp; Systems</span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-on-surface">{b.name}</h3>
                <p className="font-body text-body-md text-on-surface-variant max-w-prose">{b.description}</p>
                <span className="font-mono text-mono-sm text-tertiary">{b.features.join(" · ")}</span>
              </div>
            </div>
            <Link href={`/products/${b.slug}/`}
              className="px-5 py-2.5 rounded-sm bg-surface-high border border-outline-variant hover:border-primary text-on-surface font-body text-label-lg font-semibold whitespace-nowrap shrink-0">
              View the book
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section id="roadmap" className="border-t border-outline-variant bg-surface-low scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-section">
        <div className="mb-8">
          <h2 className="font-headline text-headline-m md:text-headline text-on-surface">Coming next</h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">Products in development across the Dhurta ecosystem.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcoming.map((p, i) => (
            <Link key={p.slug} href={`/products/${p.slug}/`}
              className={`bg-surface-mid/75 backdrop-blur-md border border-outline-variant ${HOVER_BORDERS[i % 3]} rounded-md p-6 flex flex-col gap-2 transition-colors duration-150`}>
              <div className="flex items-center justify-between">
                <span className={`font-mono text-mono-sm ${i % 3 === 0 ? "text-on-primary-container" : ACCENTS[i % 3]}`}>COMING SOON</span>
                <ProductIcon product={p} size={28} />
              </div>
              <h3 className="font-body text-title-lg font-semibold text-on-surface">{p.name}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{p.tagline}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-outline-variant bg-surface scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-section">
        <div className="bg-surface-mid/80 backdrop-blur-md border border-outline-variant rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-on-primary-container">GET IN TOUCH</span>
            <h2 className="font-headline text-headline-m md:text-headline text-on-surface">Contact Dhurta</h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Reach out for product demos, research collaboration or questions about the books.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
            <a href="https://dhurta.org/contact/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-container font-body text-label-lg font-semibold">
              Open the contact form <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-surface-high border border-outline-variant hover:border-secondary text-on-surface font-body text-label-lg font-semibold">
              Visit dhurta.org
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <FeaturedRail />
        <ProductsGrid />
        <Research />
        <Books />
        <Roadmap />
        <Contact />
      </main>
      <SiteFooter productCount={apps.length} />
    </div>
  );
}
