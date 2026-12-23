"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

/** The section links below lg, where the header has no room for them: a button and the list it shows. */
export default function SiteMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    const search = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
    if (!open || (e.key !== "Escape" && !search)) return;
    // Focus goes to the button first, so search has somewhere to return it to.
    toggle.current?.focus();
    setOpen(false);
  };

  return (
    <div ref={root} className="lg:hidden" onKeyDown={onKeyDown}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button ref={toggle} type="button" aria-label="Menu" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-sm bg-surface-high border border-outline-variant text-on-surface hover:border-secondary cursor-pointer">
        {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
      </button>
      {/* Hangs from the header, which is sticky and so the containing block. */}
      <nav id={id} aria-label="Primary" hidden={!open}
        className="absolute inset-x-0 top-full border-b border-outline-variant bg-surface-mid shadow-2xl">
        <ul className="mx-auto max-w-[1280px] max-h-[calc(100dvh-4rem)] overflow-y-auto px-4 py-2 sm:px-8">
          {links.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2.5 font-body text-label-lg font-semibold text-on-surface-variant hover:text-on-surface">
                {n.label}
              </a>
            </li>
          ))}
          {/* The header's own dhurta.org button does not fit below 360px. */}
          <li className="min-[360px]:hidden">
            <a href="https://dhurta.org" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-md px-2 py-2.5 font-body text-label-lg font-semibold text-on-surface-variant hover:text-on-surface">
              dhurta.org <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
