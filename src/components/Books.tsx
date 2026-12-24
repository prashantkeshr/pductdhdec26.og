import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BOOK_COVERS } from "@/lib/logos";
import { products } from "@/lib/products";
import LineArt, { type Stroke } from "./LineArt";
import SectionHeading from "./SectionHeading";

const books = products.filter((p) => p.category === "books");

/** An open textbook, its pages holding a diagram and lines of text, with a pen beside it. */
const ART: Stroke[] = [
  { d: "M200 70C160 44 100 44 44 60V224C100 208 160 208 200 236", ink: "on-surface" },
  { d: "M200 70C240 44 300 44 356 60V224C300 208 240 208 200 236", ink: "on-surface" },
  { d: "M200 70V236", ink: "on-surface" },
  { d: "M44 72L28 78V244C90 228 160 230 200 252C240 230 310 228 372 244V78L356 72" },
  { d: "M70 92c34-8 68-6 104 6M70 116c34-8 68-6 104 6M70 140c34-8 68-6 104 6" },
  { d: "M70 164c20-4 40-4 62 0M70 188c34-8 68-6 104 6" },
  { d: "M254 86h50v30h-50ZM230 158h40v28h-40ZM296 158h40v28h-40Z", ink: "secondary" },
  { d: "M279 116v20M250 158v-22h66v22", ink: "secondary" },
  { d: "M118 30l10-18M148 34V14M178 30l-8-18", ink: "tertiary" },
  { d: "M322 26l42-18 8 18-42 18-18 2Z", ink: "tertiary" },
];

export default function Books() {
  return (
    <section id="books" className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-8 lg:py-24">
      <div className="mb-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <SectionHeading title="Published books">Textbooks written and published by Dhurta.org.</SectionHeading>
        <div className="mx-auto w-full max-w-[300px] shrink-0 md:mx-0">
          <LineArt strokes={ART} />
        </div>
      </div>
      <div className="flex flex-col gap-5">
        {books.map((b) => (
          <article key={b.slug} className="section-panel grid grid-cols-1 overflow-hidden rounded-2xl border border-outline-variant md:grid-cols-12">
            {BOOK_COVERS[b.slug] && (
              <div className="relative flex items-center justify-center border-b border-outline-variant bg-surface-lowest px-6 py-12 md:col-span-5 md:border-b-0 md:border-r lg:col-span-4">
                <svg aria-hidden="true" viewBox="0 0 320 320" fill="none" stroke="var(--color-outline)" strokeOpacity="0.3" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
                  {[90, 125, 160, 195].map((r) => <circle key={r} cx="160" cy="160" r={r} />)}
                </svg>
                <div className="book-stand relative">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is. */}
                  <img src={BOOK_COVERS[b.slug]} alt={`Cover of ${b.name}`} width={208} height={296} loading="lazy"
                    className="relative h-auto w-44 rounded-l-[2px] rounded-r-md border border-outline-variant lg:w-52" />
                </div>
              </div>
            )}
            <div className="flex min-w-0 flex-col justify-center gap-6 p-5 sm:p-10 md:col-span-7 lg:col-span-8 lg:p-12">
              <div className="flex flex-col gap-3">
                <h3 className="text-balance break-words font-headline text-headline-md text-on-surface">{b.name}</h3>
                <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">{b.description}</p>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {b.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 rounded-xl border border-outline-variant bg-surface-mid px-4 py-3 text-body-md text-on-surface">
                    <Check size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-tertiary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={`/products/${b.slug}/`}
                className="inline-flex items-center gap-2 self-start rounded-lg bg-primary px-5 py-2.5 text-label-lg font-semibold text-on-primary hover:bg-primary-hover active:bg-primary-hover">
                View the book <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
