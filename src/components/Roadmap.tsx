import Link from "next/link";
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
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="mb-10">
          <SectionHeading title="Coming next">Products in development across the Dhurta ecosystem.</SectionHeading>
        </div>
        <ul className="flex flex-col gap-4 lg:gap-5">
          {upcoming.map((p) => (
            <li key={p.slug} className="flex min-w-0">
              <Link href={`/products/${p.slug}/`}
                className="grid w-full grid-cols-1 items-center gap-6 rounded-2xl border border-outline-variant bg-surface-mid p-6 hover:border-secondary active:border-secondary md:grid-cols-2 md:p-8">
                <div className="flex min-w-0 flex-col items-start gap-3">
                  <AppIcon product={p} size={48} />
                  <h3 className="font-headline text-headline-md text-on-surface">{p.name}</h3>
                  <p className="text-body-lg text-on-surface-variant">{p.tagline}</p>
                </div>
                {p.slug === "sketch" && <div className="sketch-art min-w-0"><SketchArt /></div>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
