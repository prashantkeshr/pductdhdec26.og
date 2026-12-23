import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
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
  { href: "#research", label: "Research" },
  { href: "#books", label: "Books" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#contact", label: "Contact" },
].filter((n) => n.href !== "#roadmap" || upcomingProducts().length > 0);

export function SiteNav({ onHome = true, onSearch }: { onHome?: boolean; onSearch?: () => void }) {
  const prefix = onHome ? "" : "/";
  return (
    <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="flex items-center gap-2 text-on-surface hover:text-on-primary-container transition-colors duration-150">
          <BrandMark />
          <span className="flex flex-col max-[359px]:sr-only">
            <span className="font-body text-title-md font-semibold leading-none">Dhurta</span>
            <span className="hidden sm:block font-mono text-mono-sm text-on-surface-variant leading-none mt-1">products.dhurta.org</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {NAV.map((n) => (
            <a key={n.href} href={`${prefix}${n.href}`}
              className="font-body text-label-lg font-semibold text-on-surface-variant hover:text-on-surface transition-colors duration-150">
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
    </header>
  );
}

export function SiteFooter({ productCount }: { productCount: number }) {
  return (
    <footer className="border-t border-outline-variant bg-surface-lowest">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <span className="font-body text-body-md text-on-surface-variant">
          © {new Date().getFullYear()} Dhurta Organization · products.dhurta.org
        </span>
        <div className="flex flex-wrap items-center gap-6">
          <a href="/#products" className="font-body text-label-sm font-semibold text-on-surface-variant hover:text-on-surface">{productCount} products</a>
          <a href="/#research" className="font-body text-label-sm font-semibold text-on-surface-variant hover:text-on-surface">Research</a>
          <a href="/#books" className="font-body text-label-sm font-semibold text-on-surface-variant hover:text-on-surface">Books</a>
          <a href="https://dhurta.org/contact/" target="_blank" rel="noopener noreferrer" className="font-body text-label-sm font-semibold text-on-primary-container hover:underline">Contact us</a>
        </div>
      </div>
    </footer>
  );
}
