import type { ReactNode } from "react";

/** A Dhurta workspace window: a title bar over a glass body. The title names the region. */
export function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="overflow-hidden rounded-2xl border border-outline-variant bg-surface-mid">
      <div className="flex items-center gap-3 border-b border-outline-variant bg-surface-lowest/60 px-4 py-2.5 sm:px-6">
        <span aria-hidden="true" className="flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-outline/40" />)}
        </span>
        <h2 className="font-mono text-mono-sm text-on-surface-variant">{title}</h2>
      </div>
      {children}
    </section>
  );
}
