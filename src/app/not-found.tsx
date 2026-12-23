import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteNav } from "@/components/SiteChrome";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Page not found — Dhurta Products" };

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav onHome={false} />
      <main className="flex-1 flex flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <span className="font-mono text-mono-sm text-on-surface-variant">404</span>
        <h1 className="font-headline text-headline-m sm:text-headline text-on-surface">Page not found</h1>
        <p className="max-w-prose text-body-lg text-on-surface-variant">There is nothing at this address.</p>
        <Link href="/#products" className="inline-flex items-center px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-hover text-label-lg font-semibold">
          See all products
        </Link>
      </main>
      <SiteFooter productCount={products.filter((p) => p.category !== "books").length} />
    </div>
  );
}
