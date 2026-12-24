import { ArrowUpRight, BookOpen, FlaskConical, MonitorPlay } from "lucide-react";
import LineArt, { type Stroke } from "./LineArt";
import SectionHeading from "./SectionHeading";

const TOPICS = [
  { label: "Product demos", icon: MonitorPlay },
  { label: "Research collaboration", icon: FlaskConical },
  { label: "Questions about the books", icon: BookOpen },
];

/** A message leaving a screen and arriving as a letter. */
const ART: Stroke[] = [
  { d: "M20 250H380" },
  { d: "M40 150h112a8 8 0 0 1 8 8v66H32v-66a8 8 0 0 1 8-8Z", ink: "on-surface" },
  { d: "M20 224h152l-10 14H30Z", ink: "on-surface" },
  { d: "M52 172h60M52 188h88M52 204h40" },
  { d: "M248 62h124a6 6 0 0 1 6 6v82a6 6 0 0 1-6 6H248a6 6 0 0 1-6-6V68a6 6 0 0 1 6-6Z", ink: "on-surface" },
  { d: "M244 66l66 50 66-50", ink: "secondary" },
  { d: "M244 152l46-48M376 152l-46-48", ink: "secondary" },
  { d: "M96 138C100 70 168 40 226 92", ink: "tertiary" },
  { d: "M208 90l19 3-4-19", ink: "tertiary" },
  { d: "M150 44h.5M188 30h.5M352 34h.5M214 196h.5", ink: "tertiary" },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-outline-variant">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="section-panel overflow-hidden rounded-2xl border border-outline-variant">
          <div className="grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="flex min-w-0 flex-col items-start gap-8 lg:col-span-7">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm text-tertiary">Get in touch</span>
                <SectionHeading title="Contact Dhurta">
                  Reach out for product demos, research collaboration or questions about the books.
                </SectionHeading>
              </div>
              <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
                {TOPICS.map(({ label, icon: Icon }) => (
                  <li key={label} className="flex items-center gap-3 rounded-xl border border-outline-variant bg-surface-mid p-4 sm:flex-col sm:items-start">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-tertiary" />
                    <span className="text-label-lg font-semibold text-on-surface">{label}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a href="https://dhurta.org/contact/" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-label-lg font-semibold text-on-primary hover:bg-primary-hover active:bg-primary-hover">
                  Open the contact form <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-high px-5 py-2.5 text-label-lg font-semibold text-on-surface hover:border-secondary active:border-secondary">
                  Visit dhurta.org <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[440px] lg:col-span-5">
              <LineArt strokes={ART} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
