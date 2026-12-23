"use client";

import { useEffect, useState } from "react";
import { MicOff, VideoOff } from "lucide-react";
import type { Product } from "@/lib/products";
import { useReducedMotion } from "@/lib/reducedMotion";
import DemoShell from "./DemoShell";

const MESSAGES = [
  { mine: false, text: "Hi! I saw we both picked photography." },
  { mine: true, text: "Yes. I am also practising Spanish." },
  { mine: false, text: "I can help. Could you help me with English?" },
  { mine: true, text: "Deal. Ten minutes each?" },
  { mine: false, text: "Perfect. Vamos." },
];

const bubble = (mine: boolean) =>
  `max-w-[80%] rounded-2xl px-3 py-1.5 text-[11px] border ${
    mine ? "demo-tint demo-edge text-on-surface rounded-br-sm" : "bg-surface-mid border-outline-variant text-on-surface rounded-bl-sm"}`;

export default function TelepathyDemo({ product }: { product: Product }) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(1);
  const visible = reduced ? MESSAGES.length : count;

  useEffect(() => {
    if (visible >= MESSAGES.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), 2000);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <DemoShell accent={product.color} title="Telepathy" note="Peer-to-peer">
      <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 shrink-0 border-b border-outline-variant">
        {["Photography", "Spanish / English"].map((t) => (
          <span key={t} className="demo-tint demo-ink rounded-full px-2 py-0.5 text-[10px]">{t}</span>
        ))}
        <span className="ml-auto flex items-center gap-1.5 text-[10px] text-on-surface-variant">
          <MicOff size={12} strokeWidth={1.5} aria-hidden="true" />
          <VideoOff size={12} strokeWidth={1.5} aria-hidden="true" />
          Mic and camera off
        </span>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
        {MESSAGES.slice(0, visible).map((m) => (
          <div key={m.text} className={`flex ${m.mine ? "justify-end" : ""}`}>
            <div className={bubble(m.mine)}>{m.text}</div>
          </div>
        ))}
        {visible < MESSAGES.length && (
          <div aria-hidden="true" className={`flex ${MESSAGES[visible].mine ? "justify-end" : ""}`}>
            <div className={`${bubble(MESSAGES[visible].mine)} flex gap-1 py-2.5`}>
              {[0, 1, 2].map((i) => (
                <span key={i} className="demo-blink size-1 rounded-full bg-on-surface-variant" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        )}
      </div>
      <div aria-hidden="true" className="px-3 py-2 shrink-0 flex gap-2 border-t border-outline-variant">
        <span className="flex-1 rounded-lg px-3 py-1.5 text-[11px] bg-surface-mid border border-outline-variant text-on-surface-variant">Type a message…</span>
        <span className="demo-tint demo-ink rounded-lg px-3 py-1.5 text-[11px] font-medium">Send</span>
      </div>
    </DemoShell>
  );
}
