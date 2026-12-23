import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-outline-variant">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-2xl border border-outline-variant bg-surface-mid p-6 sm:p-10">
          {/* The hub's orbit rings, seen from the edge. */}
          <svg aria-hidden="true" viewBox="0 0 400 400" fill="none" stroke="var(--color-outline)"
            className="pointer-events-none absolute -right-40 top-1/2 hidden size-[520px] -translate-y-1/2 md:block">
            {[70, 120, 170, 199].map((r, i) => <circle key={r} cx="200" cy="200" r={r} strokeOpacity={0.45 - i * 0.09} />)}
          </svg>
          <div className="relative flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-on-surface-variant">Get in touch</span>
              <SectionHeading title="Contact Dhurta">
                Reach out for product demos, research collaboration or questions about the books.
              </SectionHeading>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://dhurta.org/contact/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-label-lg font-semibold text-on-primary hover:bg-primary-hover active:bg-primary-hover">
                Open the contact form <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-high px-5 py-2.5 text-label-lg font-semibold text-on-surface hover:border-secondary active:border-secondary">
                Visit dhurta.org
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
