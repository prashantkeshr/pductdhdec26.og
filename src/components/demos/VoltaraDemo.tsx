"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import DemoShell from "./DemoShell";

const GAMES = [
  { name: "Carrom", genre: "Table" },
  { name: "Ludo", genre: "Board" },
  { name: "8 Ball Pool", genre: "Table" },
  { name: "Chess", genre: "Board" },
  { name: "Solitaire", genre: "Puzzle" },
  { name: "Mahjong", genre: "Puzzle" },
  { name: "Sudoku", genre: "Puzzle" },
];
const GENRES = ["All", "Board", "Table", "Puzzle"];

export default function VoltaraDemo({ product }: { product: Product }) {
  const [genre, setGenre] = useState("All");
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <DemoShell accent={product.color} title="Voltara · 48 free games" note="No download">
      <div className="flex gap-1.5 px-3 py-2 overflow-x-auto shrink-0 border-b border-outline-variant">
        {GENRES.map((g) => (
          <button key={g} type="button" aria-pressed={genre === g} onClick={() => setGenre(g)}
            className={`shrink-0 px-3 py-1 rounded-full text-[10px] cursor-pointer ${genre === g ? "demo-tint demo-ink font-semibold" : "bg-surface-mid text-on-surface-variant"}`}>
            {g}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-2 grid grid-cols-2 sm:grid-cols-3 gap-1.5 content-start">
        {GAMES.filter((g) => genre === "All" || g.genre === genre).map((g) => (
          <button key={g.name} type="button" data-game={g.name} aria-pressed={picked === g.name} onClick={() => setPicked(g.name)}
            className={`rounded-xl border flex flex-col items-center gap-1 py-4 cursor-pointer ${
              picked === g.name ? "demo-tint demo-edge" : "bg-surface-mid border-outline-variant demo-hover"}`}>
            <span className="text-[11px] font-semibold text-on-surface">{g.name}</span>
            <span className={`text-[10px] ${picked === g.name ? "demo-ink font-semibold" : "text-on-surface-variant"}`}>
              {picked === g.name ? "Play" : g.genre}
            </span>
          </button>
        ))}
      </div>
    </DemoShell>
  );
}
