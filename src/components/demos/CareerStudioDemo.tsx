"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import DemoShell from "./DemoShell";

const SECTIONS = {
  Personal: [["Alex Chen", "Product designer"]],
  Experience: [["Lead Designer", "Northwind Studio"], ["UX Engineer", "Harbor Works"]],
  Education: [["B.Des, Interaction Design", "Sample University"]],
  Skills: [["Design systems", "Prototyping, research"]],
  Projects: [["Transit app redesign", "Case study"]],
};
type Section = keyof typeof SECTIONS;

export default function CareerStudioDemo({ product }: { product: Product }) {
  const [section, setSection] = useState<Section>("Experience");

  return (
    <DemoShell accent={product.color} title="Career Studio" note="No sign-up">
      <div className="flex flex-1 min-h-0">
        <div className="shrink-0 w-24 py-2 overflow-y-auto border-r border-outline-variant">
          {(Object.keys(SECTIONS) as Section[]).map((s) => (
            <button key={s} type="button" aria-pressed={section === s} onClick={() => setSection(s)}
              className={`w-full text-left px-3 py-2 border-l-2 text-[11px] cursor-pointer ${
                section === s ? "demo-tint demo-ink demo-edge font-semibold" : "border-transparent text-on-surface-variant"}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <div className="rounded-lg border border-outline-variant bg-surface-mid p-3">
            <div className="mb-2 pb-2 border-b border-outline-variant">
              <div className="font-display text-[13px] font-bold text-on-surface">Alex Chen</div>
              <div className="text-[10px] text-on-surface-variant">Product designer · Portfolio</div>
            </div>
            <div className="demo-ink mb-1 text-[10px] font-semibold">{section}</div>
            {SECTIONS[section].map(([title, detail]) => (
              <div key={title} className="mb-1.5">
                <div className="text-[11px] text-on-surface">{title}</div>
                <div className="text-[10px] text-on-surface-variant">{detail}</div>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="mt-2 flex flex-wrap gap-2">
            <span className="demo-tint demo-ink rounded-lg px-3 py-1.5 text-[10px] font-medium">Export PDF</span>
            <span className="rounded-lg border border-outline-variant px-3 py-1.5 text-[10px] text-on-surface-variant">Export DOCX</span>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
