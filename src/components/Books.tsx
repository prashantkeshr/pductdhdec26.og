import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BOOK_COVERS } from "@/lib/logos";
import { products } from "@/lib/products";
import SectionHeading from "./SectionHeading";

const books = products.filter((p) => p.category === "books");

export default function Books() {
  return (
    <section id="books" className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-8 lg:py-24">
      <div className="mb-10">
        <SectionHeading title="Published books">Textbooks written and published by Dhurta.org.</SectionHeading>
      </div>
      <div className="flex flex-col gap-5">
        {books.map((b) => (
          <article key={b.slug} className="grid grid-cols-1 overflow-hidden rounded-2xl border border-outline-variant bg-surface-mid md:grid-cols-12">
            {BOOK_COVERS[b.slug] && (
              <div className="relative flex items-center justify-center border-b border-outline-variant bg-surface-lowest px-6 py-10 md:col-span-4 md:border-b-0 md:border-r">
                <svg aria-hidden="true" viewBox="0 0 320 320" fill="none" stroke="var(--color-outline)" strokeOpacity="0.3" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
                  {[90, 125, 160, 195].map((r) => <circle key={r} cx="160" cy="160" r={r} />)}
                </svg>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is. */}
                <img src={BOOK_COVERS[b.slug]} alt={`Cover of ${b.name}`} width={176} height={251} loading="lazy"
                  className="relative h-auto w-44 rounded-md border border-outline-variant shadow-2xl shadow-black/40" />
              </div>
            )}
            <div className="flex min-w-0 flex-col justify-center gap-5 p-5 sm:p-10 md:col-span-8">
              <div className="flex flex-col gap-3">
                <h3 className="text-balance break-words font-headline text-headline-md text-on-surface">{b.name}</h3>
                <p className="max-w-prose text-pretty text-body-lg text-on-surface-variant">{b.description}</p>
              </div>
              <ul className="flex flex-col border-t border-outline-variant sm:flex-row sm:flex-wrap">
                {b.features.map((f) => (
                  <li key={f} className="border-b border-outline-variant py-3 font-mono text-mono-md text-on-surface sm:mr-8 sm:border-b-0">{f}</li>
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
