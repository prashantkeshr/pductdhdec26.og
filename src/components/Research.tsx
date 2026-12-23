"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";

function ResearchCard({ id, label, title, body, detail, art, className }: {
  id: string; label: string; title: string; body: string; detail: string; art: ReactNode; className: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`flex min-w-0 flex-col gap-6 rounded-2xl border border-outline-variant bg-surface-mid p-5 sm:p-8 ${className}`}>
      <div className="flex justify-center border-b border-outline-variant pb-6">{art}</div>
      <div className="flex flex-1 flex-col gap-2">
        <span className="font-mono text-mono-sm text-on-surface-variant">{label}</span>
        <h3 className="font-headline text-headline-md text-on-surface">{title}</h3>
        <p className="text-pretty text-body-md text-on-surface-variant">{body}</p>
      </div>
      <div className="flex flex-col gap-3">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
          className="inline-flex cursor-pointer items-center gap-2 self-start rounded-lg border border-outline-variant px-3.5 py-2 text-label-sm font-semibold text-on-surface hover:border-secondary active:border-secondary">
          <Plus size={14} strokeWidth={1.5} aria-hidden="true" className={`transition-transform duration-150 motion-reduce:transition-none ${open ? "rotate-45" : ""}`} />
          {open ? "Hide details" : "Inspect details"}
        </button>
        <div id={id} hidden={!open} className="rounded-lg border border-outline-variant bg-surface-lowest p-4 font-mono text-mono-sm text-on-surface">
          {detail}
        </div>
      </div>
    </article>
  );
}

/** Two devices whose ranges overlap: nothing sits between them. */
function PeerArt() {
  return (
    <svg viewBox="0 0 400 160" fill="none" strokeWidth="1" role="img" aria-label="Two devices within direct reach of each other"
      className="h-auto w-full max-w-[400px]" stroke="var(--color-outline)">
      {[34, 56, 78].map((r, i) => (
        <g key={r} strokeOpacity={0.6 - i * 0.17}>
          <circle cx="140" cy="80" r={r} stroke="var(--color-tertiary)" />
          <circle cx="260" cy="80" r={r} stroke="var(--color-secondary)" />
        </g>
      ))}
      <g stroke="var(--color-on-surface)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M124 68h32v22h-32z M118 96h44" />
        <path d="M250 62h20a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3h-20a3 3 0 0 1-3-3V65a3 3 0 0 1 3-3z M257 92h6" />
      </g>
    </svg>
  );
}

/** Rings spreading from one antenna. */
function WirelessArt() {
  return (
    <svg viewBox="0 0 400 160" fill="none" strokeWidth="1" strokeLinecap="round" role="img" aria-label="Wireless signal spreading from an antenna"
      className="h-auto w-full max-w-[400px]" stroke="var(--color-secondary)">
      {[24, 46, 68, 90, 112].map((r, i) => (
        <g key={r} strokeOpacity={0.85 - i * 0.15}>
          {/* Arcs 50 degrees either side of level. */}
          <path d={`M${200 + r * 0.643} ${80 - r * 0.766}a${r} ${r} 0 0 1 0 ${r * 1.532}`} />
          <path d={`M${200 - r * 0.643} ${80 - r * 0.766}a${r} ${r} 0 0 0 0 ${r * 1.532}`} />
        </g>
      ))}
      <g stroke="var(--color-on-surface)" strokeWidth="1.25">
        <circle cx="200" cy="80" r="5" />
        <path d="M200 85v55 M186 140h28" />
      </g>
    </svg>
  );
}

export default function Research() {
  return (
    <section id="research" className="scroll-mt-16 border-y border-outline-variant bg-surface-low">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="mb-10">
          <SectionHeading title="Research and technology">
            The connection technology behind Dhurta products: peer-to-peer links and wireless research.
          </SectionHeading>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <ResearchCard id="p2p-detail" label="P2P connection" className="lg:col-span-7"
            title="Peer-to-peer connection"
            body="Devices connect to each other directly, so messages and files move between peers without passing through a central server. This is the foundation of Telepathy and Dhurta Sync."
            detail="Used in: Telepathy, Dhurta Sync · Transport: WebRTC · Accounts: not required"
            art={<PeerArt />} />
          <ResearchCard id="wireless-detail" label="Wireless technology" className="lg:col-span-5"
            title="Wireless technology"
            body="Research into short-range wireless links between nearby devices, extending direct connections to places without a shared network."
            detail="Status: research in progress · Builds on: peer-to-peer connection"
            art={<WirelessArt />} />
        </div>
      </div>
    </section>
  );
}
