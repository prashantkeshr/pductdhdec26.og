"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Product } from "@/lib/products";
import { useReducedMotion } from "@/lib/reducedMotion";
import DemoShell from "./DemoShell";

const TOPICS = ["HTML", "CSS", "JavaScript", "Python", "SQL", "Git"];
const DONE = 3;

const kw = (s: string) => <span className="code-kw">{s}</span>;
const num = (s: string) => <span className="code-num">{s}</span>;

const LINES: ReactNode[] = [
  <>{kw("function")} <span className="code-fn">binarySearch</span>{"(arr, target) {"}</>,
  <>{"  "}{kw("let")} lo = {num("0")}, hi = arr.length - {num("1")};</>,
  <>{"  "}{kw("while")} {"(lo <= hi) {"}</>,
  <>{"    "}{kw("const")} mid = (lo + hi) {">>"} {num("1")};</>,
  <>{"    "}{kw("if")} (arr[mid] === target) {kw("return")} mid;</>,
  <>{"    "}{kw("if")} {"(arr[mid] < target)"} lo = mid + {num("1")};</>,
  <>{"    "}{kw("else")} hi = mid - {num("1")};</>,
  <>{"  }"}</>,
  <>{"  "}{kw("return")} -{num("1")};</>,
  <>{"}"}</>,
];

export default function KernalDemo({ product }: { product: Product }) {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const line = reduced ? LINES.length : typed;

  useEffect(() => {
    if (line >= LINES.length) return;
    const t = setTimeout(() => setTyped((n) => n + 1), 400);
    return () => clearTimeout(t);
  }, [line]);

  return (
    <DemoShell accent={product.color} title="Kernal · Binary search" note="Offline-first">
      <div className="flex flex-1 min-h-0">
        <div className="shrink-0 w-24 sm:w-28 p-3 overflow-y-auto border-r border-outline-variant">
          <div className="demo-ink text-[10px] font-semibold mb-2">Progress</div>
          {TOPICS.map((t, i) => (
            <div key={t} className="flex items-center gap-1.5 mb-1.5">
              <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${i < DONE ? "demo-fill" : "border border-outline"}`} />
              <span className={`text-[10px] ${i < DONE ? "text-on-surface" : "text-on-surface-variant"}`}>{t}</span>
            </div>
          ))}
          <div aria-hidden="true" className="mt-3 h-1 rounded-full overflow-hidden bg-surface-highest">
            <div className="demo-fill h-full origin-left" style={{ transform: `scaleX(${DONE / TOPICS.length})` }} />
          </div>
          <div className="text-[10px] mt-1 text-on-surface-variant">{DONE} of {TOPICS.length}</div>
        </div>
        <pre className="flex-1 min-w-0 overflow-auto p-3 font-mono text-[11px] leading-[1.7] text-on-surface">
          {LINES.slice(0, line).map((l, i) => <div key={i}>{l}</div>)}
          {line < LINES.length && <span aria-hidden="true" className="demo-blink demo-fill inline-block w-1.5 h-3" />}
        </pre>
      </div>
    </DemoShell>
  );
}
