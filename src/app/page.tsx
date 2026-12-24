"use client";

import { products } from "@/lib/products";
import { SiteNav, SiteFooter } from "@/components/SiteChrome";
import HeroDevices from "@/components/HeroDevices";
import { Greeting } from "@/components/Festive";
import Garland from "@/components/Garland";
import HeroEcosystem from "@/components/HeroEcosystem";
import IconBelt from "@/components/IconBelt";
import SearchSpotlight from "@/components/SearchSpotlight";
import SectionHeading from "@/components/SectionHeading";
import AppIcon from "@/components/AppIcon";
import { hubProducts } from "@/lib/select";
import JsonLd from "@/components/JsonLd";
import { listData } from "@/lib/seo";
import BentoShowcase from "@/components/BentoShowcase";
import Research from "@/components/Research";
import Books from "@/components/Books";
import Roadmap from "@/components/Roadmap";
import Contact from "@/components/Contact";
import Showcase from "@/components/Showcase";

const apps = products.filter((p) => p.category !== "books");

function Hero() {
  return (
    <section id="hero" tabIndex={-1} className="relative overflow-hidden border-b border-outline-variant bg-surface-low scroll-mt-16 focus:outline-none">
      <Garland />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Greeting />
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-high/80 backdrop-blur-md border border-outline-variant">
            <span className="w-2 h-2 rounded-full bg-tertiary" />
            <span className="font-mono text-mono-sm text-on-surface">DHURTA · {apps.length} PRODUCTS</span>
          </div>
          <h1 className="font-headline text-display-m md:text-display text-on-surface text-balance">
            Every Dhurta product, live in one place.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Apps, platforms, tools and research from one family. Pick a product from the hub below, or explore the full list.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a href="#products" className="inline-flex items-center px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 font-body text-label-lg font-semibold">
              Explore all apps
            </a>
            <a href="#contact" className="inline-flex items-center px-5 py-2.5 rounded-lg bg-surface-high/80 backdrop-blur-md text-on-surface border border-outline-variant hover:border-secondary transition-colors duration-150 font-body text-label-lg font-semibold">
              Contact us
            </a>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <HeroDevices />
        </div>
      </div>
    </section>
  );
}

/** The orbit of app icons, in its own band under the hero. */
function Ecosystem({ onSelect }: { onSelect(slug: string): void }) {
  return (
    <section id="ecosystem" className="scroll-mt-16 border-b border-outline-variant">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading title="The Dhurta ecosystem">
            The main apps around one centre. Pick an icon for its details.
          </SectionHeading>
          {/* The icons by name, where there is room beside the orbit. */}
          <ul aria-label="Apps in the orbit" className="hidden grid-cols-2 gap-2 lg:grid">
            {hubProducts().map((p) => (
              <li key={p.slug} className="min-w-0">
                <button type="button" onClick={() => onSelect(p.slug)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-outline-variant bg-surface-mid p-2.5 text-left text-label-lg font-semibold text-on-surface hover:border-secondary">
                  <AppIcon product={p} size={32} />
                  <span className="min-w-0 truncate">{p.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <HeroEcosystem onSelect={onSelect} />
        </div>
        <div className="min-w-0 lg:col-span-12">
          <IconBelt onSelect={onSelect} />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Showcase dock>
      {({ openSearch, openDetail, openFromCard }) => (
        <div className="has-dock min-h-screen flex flex-col">
          <SiteNav onSearch={openSearch} />
          <main className="flex-1">
            <JsonLd data={listData} />
            <Hero />
            <Ecosystem onSelect={openDetail} />
            <SearchSpotlight />
            <BentoShowcase onSelect={openFromCard} />
            <Research />
            <Books />
            <Roadmap />
            <Contact />
          </main>
          <SiteFooter />
        </div>
      )}
    </Showcase>
  );
}
