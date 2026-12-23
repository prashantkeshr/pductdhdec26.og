"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import DemoShell from "./DemoShell";

const CATS = [
  { name: "Images", tools: ["Image Converter", "Image Compressor", "Image Resizer", "Crop Image"] },
  { name: "PDF", tools: ["Merge PDF", "Split PDF", "Rotate PDF", "Image to PDF"] },
  { name: "Text", tools: ["Word Counter", "Case Converter", "Text Diff", "Markdown Editor"] },
  { name: "Data", tools: ["CSV to JSON", "JSON to CSV", "CSV Viewer", "Spreadsheet Viewer"] },
  { name: "Developer", tools: ["JSON Formatter", "Regex Tester", "JWT Decoder", "UUID Generator"] },
];

export default function SuiteDemo({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <DemoShell accent={product.color} title="Dhurta Suite · 97+ tools" note="No upload">
      <div className="flex flex-1 min-h-0">
        <div className="shrink-0 w-24 overflow-y-auto border-r border-outline-variant">
          {CATS.map((cat, i) => (
            <button key={cat.name} type="button" aria-pressed={active === i}
              onClick={() => { setActive(i); setPicked(null); }}
              className={`w-full py-3 text-[11px] cursor-pointer ${active === i ? "demo-tint demo-ink font-semibold" : "text-on-surface-variant"}`}>
              {cat.name}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {CATS[active].tools.map((t, i) => (
            <button key={t} type="button" aria-pressed={picked === i} onClick={() => setPicked(i)}
              className={`w-full text-left px-3 py-2.5 mb-1 rounded-lg border flex items-center gap-2 text-[11px] cursor-pointer ${
                picked === i ? "demo-tint demo-ink demo-edge" : "border-transparent text-on-surface demo-hover"}`}>
              <span aria-hidden="true" className="demo-fill size-1 rounded-full" />
              {t}
            </button>
          ))}
        </div>
      </div>
    </DemoShell>
  );
}
