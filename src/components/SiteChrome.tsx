import { Lights, Sky } from "./Festive";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { CATEGORY_LABELS, products, type ProductCategory } from "@/lib/products";
import { ORG_LOGO } from "@/lib/logos";
import { upcomingProducts } from "@/lib/select";
import SiteMenu from "./SiteMenu";
import { ThemeToggle } from "./ThemeToggle";

export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is.
    <img src={ORG_LOGO} alt="" width={size} height={size} className="object-contain shrink-0" />
  );
}

const NAV = [
  { href: "#ecosystem", label: "Ecosystem" },
  { href: "#products", label: "Products" },
  { href: "#dhurta-search", label: "Dhurta Search" },
  { href: "#research", label: "Research" },
  { href: "#books", label: "Books" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#contact", label: "Contact" },
].filter((n) => n.href !== "#roadmap" || upcomingProducts().length > 0);

export function SiteNav({ onHome = true, onSearch }: { onHome?: boolean; onSearch?: () => void }) {
  const prefix = onHome ? "" : "/";
  return (
    <>
    <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="flex items-center gap-2 text-on-surface hover:text-on-primary-container transition-colors duration-150">
          <BrandMark />
          <span className="flex flex-col max-[359px]:sr-only">
            <span className="font-body text-title-md font-semibold leading-none">Dhurta</span>
            <span className="hidden sm:block font-mono text-mono-sm text-on-surface-variant leading-none mt-1">products.dhurta.org</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-6">
          {NAV.map((n) => (
            <a key={n.href} href={`${prefix}${n.href}`}
              className="whitespace-nowrap font-body text-label-lg font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-150">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {onSearch && (
            <button type="button" onClick={onSearch} aria-label="Search products" title="Search (Ctrl or Cmd + K)" aria-keyshortcuts="Control+K Meta+K"
              className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-sm bg-surface-high border border-outline-variant text-on-surface hover:border-secondary cursor-pointer">
              <Search size={16} aria-hidden="true" />
            </button>
          )}
          <ThemeToggle />
          <SiteMenu links={NAV.map((n) => ({ ...n, href: `${prefix}${n.href}` }))} />
          <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer"
            className="max-[383px]:hidden inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-150 whitespace-nowrap font-body text-label-lg font-semibold">
            dhurta.org <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      {!onHome && <Lights className="top-full" />}
    </header>
    <Sky />
    </>
  );
}

const productGroups = (Object.keys(CATEGORY_LABELS) as ProductCategory[])
  .map((key) => ({ key, label: CATEGORY_LABELS[key], items: products.filter((p) => p.category === key) }))
  .filter((g) => g.items.length > 0);

const footerLink = "inline-block py-1 text-body-md text-on-surface-variant hover:text-on-surface hover:underline";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-outline-variant bg-surface-lowest">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#00f5d4] via-[#2563eb] to-[#7b2cbf]" />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 pt-14 pb-8 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-md flex-col gap-4">
            <span className="flex items-center gap-3">
              <BrandMark size={44} />
              <span className="font-headline text-headline-md font-semibold text-on-surface">Dhurta</span>
            </span>
            <p className="text-pretty text-body-lg text-on-surface-variant">Apps, platforms, tools and research from one family.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://dhurta.org/contact/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-label-lg font-semibold text-on-primary hover:bg-primary-hover">
              Contact us <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-high px-5 py-2.5 text-label-lg font-semibold text-on-surface hover:border-secondary">
              dhurta.org <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="All products" className="border-t border-outline-variant pt-10">
          <div className="columns-2 gap-6 md:columns-4">
            {productGroups.map((g) => (
              <div key={g.key} className="mb-8 min-w-0 break-inside-avoid">
                <h2 className="mb-2 font-mono text-mono-md text-on-surface">{g.label}</h2>
                <ul>
                  {g.items.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}/`} prefetch={false} className={`${footerLink} break-words`}>{p.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <div className="flex flex-col gap-4 border-t border-outline-variant pt-6 lg:flex-row lg:items-center lg:justify-between">
          <span className="text-body-md text-on-surface-variant">
            © {new Date().getFullYear()} Dhurta Organization · products.dhurta.org
          </span>
          <nav aria-label="Sections">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {NAV.map((n) => (
                <li key={n.href}><a href={`/${n.href}`} className={footerLink}>{n.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
