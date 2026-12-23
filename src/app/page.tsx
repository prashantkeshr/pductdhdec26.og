"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { products, CATEGORY_LABELS, STATUS_DOT, STATUS_LABEL, type ProductCategory } from "@/lib/products";
import { SiteNav, SiteFooter } from "@/components/SiteChrome";
import AppIcon from "@/components/AppIcon";
import { upcomingProducts } from "@/lib/select";
import { BOOK_COVERS } from "@/lib/logos";
import HeroEcosystem from "@/components/HeroEcosystem";

const apps = products.filter((p) => p.category !== "books");
const books = products.filter((p) => p.category === "books");
const upcoming = upcomingProducts();

const ACCENTS = ["text-on-primary-container", "text-secondary", "text-tertiary"] as const;
const HOVER_BORDERS = ["hover:border-primary", "hover:border-secondary", "hover:border-tertiary"] as const;

function Hero({ onSelect }: { onSelect(slug: string): void }) {
  return (
    <section id="ecosystem" className="relative overflow-hidden border-b border-outline-variant bg-surface-low scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-high/80 backdrop-blur-md border border-outline-variant">
            <span className="w-2 h-2 rounded-full bg-tertiary" />
            <span className="font-mono text-mono-sm text-on-surface">DHURTA · {apps.length} PRODUCTS</span>
          </div>
          <h1 className="font-headline text-display-m md:text-display text-on-surface text-balance">
            Every Dhurta product, live in one place.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Apps, platforms, tools and research from one family. Pick a product from the hub, or explore the full list.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a href="#products" className="inline-flex items-center px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-body text-label-lg font-semibold">
              Explore all apps
            </a>
            <a href="#contact" className="inline-flex items-center px-5 py-2.5 rounded-sm bg-surface-high/80 backdrop-blur-md text-on-surface border border-outline-variant hover:border-secondary transition-colors duration-150 font-body text-label-lg font-semibold">
              Contact us
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <HeroEcosystem onSelect={onSelect} />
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
              <AppIcon product={p} size={48} />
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
        {books.map((b) => (
          <article key={b.slug} className="bg-surface-mid/80 backdrop-blur-md border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-start gap-6">
              {BOOK_COVERS[b.slug] && (
                // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is.
                <img src={BOOK_COVERS[b.slug]} alt={`Cover of ${b.name}`} width={96} height={137} loading="lazy"
                  className="w-24 h-auto rounded-sm border border-outline-variant shrink-0" />
              )}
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
  if (upcoming.length === 0) return null;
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
                <span className={`font-mono text-mono-sm ${ACCENTS[i % 3]}`}>COMING SOON</span>
                <AppIcon product={p} size={40} />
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-hover font-body text-label-lg font-semibold">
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
  // Until the detail drawer exists, selecting a product opens its page.
  const router = useRouter();
  const openProduct = (slug: string) => router.push(`/products/${slug}/`);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <main className="flex-1">
        <Hero onSelect={openProduct} />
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
