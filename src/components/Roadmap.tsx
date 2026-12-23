import Link from "next/link";
import { STATUS_LABEL } from "@/lib/products";
import { upcomingProducts } from "@/lib/select";
import AppIcon from "./AppIcon";
import SectionHeading from "./SectionHeading";

const upcoming = upcomingProducts();

/** Hidden, along with its nav link, while nothing is coming soon. */
export default function Roadmap() {
  if (upcoming.length === 0) return null;
  return (
    <section id="roadmap" className="scroll-mt-16 border-t border-outline-variant bg-surface-low">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="mb-10">
          <SectionHeading title="Coming next">Products in development across the Dhurta ecosystem.</SectionHeading>
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {upcoming.map((p) => (
            <li key={p.slug} className="flex min-w-0">
              <Link href={`/products/${p.slug}/`}
                className="flex w-full flex-col gap-3 rounded-2xl border border-outline-variant bg-surface-mid p-6 hover:border-secondary active:border-secondary">
                <div className="flex items-center justify-between gap-3">
                  <AppIcon product={p} size={48} />
                  <span className="font-mono text-mono-sm text-on-surface-variant">{STATUS_LABEL[p.status]}</span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">{p.name}</h3>
                <p className="text-body-md text-on-surface-variant">{p.tagline}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
