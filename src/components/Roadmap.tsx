import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { upcomingProducts } from "@/lib/select";
import AppIcon from "./AppIcon";
import SectionHeading from "./SectionHeading";
import SketchArt from "./SketchArt";

const upcoming = upcomingProducts();

/** Hidden, along with its nav link, while nothing is coming soon. */
export default function Roadmap() {
  if (upcoming.length === 0) return null;
  return (
    <section id="roadmap" className="scroll-mt-16 border-t border-outline-variant bg-surface-low">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-4 py-12 sm:px-8 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-5">
          <SectionHeading title="Coming next">Products in development across the Dhurta ecosystem.</SectionHeading>
        </div>
        <ul className="flex flex-col gap-4 lg:col-span-7">
          {upcoming.map((p) => (
            <li key={p.slug} className="flex min-w-0">
              <Link href={`/products/${p.slug}/`}
                className="section-panel flex w-full flex-col gap-5 rounded-2xl border border-outline-variant p-5 hover:border-secondary active:border-secondary sm:flex-row sm:items-center sm:p-6">
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <AppIcon product={p} size={48} />
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="font-headline text-title-lg text-on-surface">{p.name}</h3>
                    <p className="text-body-md text-on-surface-variant">{p.tagline}</p>
                    <span className="inline-flex items-center gap-1.5 text-label-sm font-semibold text-on-surface">
                      View its page <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </div>
                {p.slug === "sketch" && <div className="sketch-art w-full shrink-0 sm:w-56"><SketchArt /></div>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
