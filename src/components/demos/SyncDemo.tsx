"use client";

import { useEffect, useState } from "react";
import { Check, FileArchive, Laptop, Smartphone } from "lucide-react";
import type { Product } from "@/lib/products";
import { useReducedMotion } from "@/lib/reducedMotion";
import DemoShell from "./DemoShell";

const DEVICES = [
  { name: "Laptop", Icon: Laptop },
  { name: "Phone", Icon: Smartphone },
];

function Device({ name, Icon }: (typeof DEVICES)[number]) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="demo-tint demo-ink demo-edge flex size-12 items-center justify-center rounded-xl border">
        <Icon size={22} strokeWidth={1.25} aria-hidden="true" />
      </span>
      <span className="text-[10px] text-on-surface-variant">{name}</span>
    </div>
  );
}

export default function SyncDemo({ product }: { product: Product }) {
  const reduced = useReducedMotion();
  const [sent, setSent] = useState(0);
  const progress = reduced ? 100 : sent;
  const done = progress >= 100;

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setSent((p) => Math.min(100, p + 2)), 80);
    return () => clearInterval(t);
  }, [done]);

  return (
    <DemoShell accent={product.color} title="Dhurta Sync" note="Code or QR pairing">
      <div className="flex-1 overflow-y-auto flex p-4">
        <div className="m-auto flex w-full max-w-xs flex-col items-center gap-4">
          <div className="font-mono text-mono-sm text-on-surface-variant">
            Pairing code <span className="demo-ink font-semibold tracking-widest">482 913</span>
          </div>
          <div className="flex w-full items-start justify-center gap-3">
            <Device {...DEVICES[0]} />
            <div aria-hidden="true" className="mt-6 flex flex-1 items-center justify-between">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="demo-blink demo-fill size-1 rounded-full" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
            <Device {...DEVICES[1]} />
          </div>
          <div className="w-full rounded-xl border border-outline-variant bg-surface-mid p-3">
            <div className="mb-2 flex items-center gap-2 text-[11px] text-on-surface">
              <FileArchive size={16} strokeWidth={1.25} aria-hidden="true" className="demo-ink" />
              project-files.zip
              <span className="ml-auto text-[10px] text-on-surface-variant">48 MB</span>
            </div>
            <div aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-surface-highest">
              <div className="demo-fill h-full origin-left" style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
            <div className="mt-1.5 flex items-center gap-1 text-[10px] text-on-surface-variant">
              {done ? (<><Check size={12} aria-hidden="true" /> Transfer complete</>) : `${progress}% · ${(progress * 0.48).toFixed(1)} MB`}
            </div>
          </div>
          {done && !reduced && (
            <button type="button" onClick={() => setSent(0)}
              className="demo-tint demo-ink rounded-full px-4 py-1.5 text-[11px] font-medium cursor-pointer">
              Send another
            </button>
          )}
          <div className="text-[10px] text-on-surface-variant">Directly between your devices</div>
        </div>
      </div>
    </DemoShell>
  );
}
