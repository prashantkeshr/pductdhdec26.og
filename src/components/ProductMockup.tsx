"use client";

import { useState, useEffect } from "react";

// ─── Shared bits ──────────────────────────────────────────────────────────────

function MockupShell({
  bg = "#050d1a",
  children,
}: {
  bg?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mockup-root" style={{ background: bg, color: "#e0e0e0" }}>
      {children}
    </div>
  );
}

function TopBar({
  title,
  color,
  right,
}: {
  title: string;
  color: string;
  right?: React.ReactNode;
}) {
  return (
    <div
      className="flex items-center justify-between px-3 py-2 shrink-0"
      style={{ background: `${color}12`, borderBottom: `1px solid ${color}20` }}
    >
      <span style={{ color, fontWeight: 600, fontFamily: "var(--font-display)", fontSize: 12 }}>
        {title}
      </span>
      {right}
    </div>
  );
}

// ─── Suite ────────────────────────────────────────────────────────────────────

const SUITE_CATS = [
  { name: "Images", count: 24, tools: ["Image Converter", "Background Remover", "Image Compressor", "SVG Editor"] },
  { name: "PDFs", count: 18, tools: ["PDF Merger", "PDF Splitter", "PDF to Word", "Compress PDF"] },
  { name: "Text", count: 15, tools: ["Word Counter", "Case Converter", "JSON Formatter", "Diff Checker"] },
  { name: "Data", count: 12, tools: ["CSV Editor", "Base64 Encode", "URL Encoder", "Hash Generator"] },
  { name: "Dev", count: 9, tools: ["Code Beautifier", "Regex Tester", "Color Picker", "UUID Generator"] },
  { name: "Media", count: 18, tools: ["Video Trimmer", "GIF Maker", "Audio Converter", "Podcast Editor"] },
];

export function SuiteMockup() {
  const [active, setActive] = useState(0);
  const [highlight, setHighlight] = useState<number | null>(null);
  const color = "#52d9a4";

  return (
    <MockupShell bg="#06120e">
      <TopBar title="Dhurta Suite — 96 tools" color={color}
        right={<span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#3a6a56" }}>Locally processed</span>}/>
      {/* Search bar */}
      <div className="px-3 py-2 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="rounded-lg px-3 py-1.5 text-[11px]"
          style={{ background: "rgba(255,255,255,0.05)", color: "#4a7a66" }}>
          🔍 Search 96 tools…
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="shrink-0 overflow-y-auto" style={{ width: 90, borderRight: "1px solid rgba(255,255,255,0.05)" }}>
          {SUITE_CATS.map((cat, i) => (
            <button key={cat.name} onClick={() => setActive(i)}
              className="w-full flex flex-col items-center py-2.5 gap-0.5 text-[10px] transition-colors"
              style={{ background: active === i ? `${color}18` : "transparent", color: active === i ? color : "#4a6a5a" }}>
              <span>{cat.name}</span>
              <span style={{ opacity: 0.5 }}>{cat.count}</span>
            </button>
          ))}
        </div>
        {/* Tool list */}
        <div className="flex-1 overflow-y-auto p-2">
          <div className="text-[10px] mb-2 px-1" style={{ color: "#3a6a56", fontFamily: "var(--font-mono)" }}>
            {SUITE_CATS[active].name} · {SUITE_CATS[active].count} tools
          </div>
          {SUITE_CATS[active].tools.map((t, i) => (
            <button key={t} onClick={() => setHighlight(i)}
              className="w-full text-left px-2.5 py-2 rounded-lg mb-1 text-[11px] transition-colors flex items-center gap-2"
              style={{
                background: highlight === i ? `${color}18` : "transparent",
                color: highlight === i ? color : "#b0c8bc",
                border: highlight === i ? `1px solid ${color}30` : "1px solid transparent",
              }}>
              <span style={{ width: 4, height: 4, borderRadius: "50%", background: color, display: "block", opacity: 0.6 }}/>
              {t}
            </button>
          ))}
        </div>
      </div>
    </MockupShell>
  );
}

// ─── Telepathy ────────────────────────────────────────────────────────────────

const CHAT_MSGS = [
  { from: "A", text: "Hey — no account needed?" },
  { from: "B", text: "Exactly. Pure P2P via WebRTC 🔗" },
  { from: "A", text: "And no servers store messages?" },
  { from: "B", text: "Zero servers. Direct device link 🔒" },
  { from: "A", text: "This is incredible" },
];

export function TelepathyMockup() {
  const [visible, setVisible] = useState(1);
  const [typing, setTyping] = useState(true);
  const color = "#9168e0";

  useEffect(() => {
    if (visible >= CHAT_MSGS.length) return;
    const t = setTimeout(() => {
      setTyping(false);
      setTimeout(() => { setVisible(v => v + 1); setTyping(true); }, 300);
    }, 2000 + visible * 300);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <MockupShell bg="#0a0612">
      <TopBar title="Telepathy" color={color}
        right={
          <div className="flex items-center gap-1.5">
            <span style={{ width: 6, height: 6, background: "#34d399", borderRadius: "50%", display: "block" }}/>
            <span style={{ color: "#34d399", fontSize: 10 }}>P2P connected</span>
          </div>
        }/>
      {/* Users */}
      <div className="flex px-3 py-2 gap-2 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        {["A", "B"].map((u, i) => (
          <div key={u} className="flex items-center gap-1.5">
            <div className="rounded-full flex items-center justify-center text-[10px] font-bold"
              style={{ width: 20, height: 20, background: i === 0 ? "#9168e040" : "#52a87640",
                       color: i === 0 ? "#9168e0" : "#52a876" }}>
              {u}
            </div>
            <span style={{ fontSize: 10, color: "#6b7f96" }}>User {u}</span>
          </div>
        ))}
        <div className="ml-auto text-[9px]" style={{ color: "#3a3a4a", fontFamily: "var(--font-mono)" }}>
          End-to-end
        </div>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
        {CHAT_MSGS.slice(0, visible).map((msg, i) => (
          <div key={i} className={`flex ${msg.from === "B" ? "justify-end" : ""}`}>
            {msg.from === "A"
              ? <div className="chat-bubble-left">{msg.text}</div>
              : <div className="chat-bubble-right">{msg.text}</div>
            }
          </div>
        ))}
        {visible < CHAT_MSGS.length && typing && (
          <div className="flex">
            <div className="chat-bubble-left flex gap-1 items-center">
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  width: 4, height: 4, borderRadius: "50%", background: "#6b7f96", display: "block",
                  animation: `blink 1.2s ${i * 0.2}s infinite ease-in-out`,
                }}/>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Input */}
      <div className="px-3 py-2 shrink-0 flex gap-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex-1 rounded-lg px-3 py-1.5 text-[11px]"
          style={{ background: "rgba(255,255,255,0.05)", color: "#4a3a6a" }}>
          Type a message…
        </div>
        <button className="px-3 py-1.5 rounded-lg text-[11px] font-medium"
          style={{ background: `${color}25`, color }}>
          Send
        </button>
      </div>
    </MockupShell>
  );
}

// ─── Voltara ──────────────────────────────────────────────────────────────────

const GAMES = [
  { name: "SnakeX", genre: "Arcade", emoji: "🐍" },
  { name: "TetrisPlus", genre: "Puzzle", emoji: "🧩" },
  { name: "Pong 3D", genre: "Classic", emoji: "🏓" },
  { name: "2048 XL", genre: "Puzzle", emoji: "🔢" },
  { name: "AstroBlast", genre: "Action", emoji: "🚀" },
  { name: "Memory Pro", genre: "Brain", emoji: "🧠" },
];

export function VoltaraMockup() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [genre, setGenre] = useState("All");
  const color = "#e05555";
  const genres = ["All", "Arcade", "Puzzle", "Classic", "Action", "Brain"];

  return (
    <MockupShell bg="#120606">
      <TopBar title="Voltara — 17 HTML5 Games" color={color}
        right={<span style={{ fontSize: 10, color: "#6a3a3a", fontFamily: "var(--font-mono)" }}>No install · Offline</span>}/>
      {/* Genre pills */}
      <div className="flex gap-1.5 px-3 py-2 overflow-x-auto shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        {genres.map(g => (
          <button key={g} onClick={() => setGenre(g)}
            className="shrink-0 px-2.5 py-0.5 rounded-full text-[10px]"
            style={genre === g
              ? { background: `${color}25`, color }
              : { background: "rgba(255,255,255,0.05)", color: "#6b4a4a" }}>
            {g}
          </button>
        ))}
      </div>
      {/* Game grid */}
      <div className="flex-1 p-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, alignContent: "start" }}>
        {GAMES.filter(g => genre === "All" || g.genre === genre).map((game, i) => (
          <button key={game.name}
            onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
            onClick={() => {}}
            className="rounded-xl flex flex-col items-center gap-1 py-3 transition-all"
            style={{
              background: hovered === i ? `${color}22` : "rgba(255,255,255,0.04)",
              border: `1px solid ${hovered === i ? color + "40" : "rgba(255,255,255,0.06)"}`,
            }}>
            <span style={{ fontSize: 20 }}>{game.emoji}</span>
            <span style={{ fontSize: 9, fontWeight: 600, color: hovered === i ? "#fff" : "#b0a0a0" }}>{game.name}</span>
            {hovered === i
              ? <span className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: `${color}30`, color }}>▶ Play</span>
              : <span style={{ fontSize: 9, color: "#5a4a4a" }}>{game.genre}</span>
            }
          </button>
        ))}
      </div>
    </MockupShell>
  );
}

// ─── Senses ───────────────────────────────────────────────────────────────────

const SENSES_ITEMS = [
  { tag: "Tech", title: "The Future of Local-First Apps", time: "5 min" },
  { tag: "Privacy", title: "Why Zero-Tracking Works Better", time: "4 min" },
  { tag: "Design", title: "Minimal Interfaces, Maximum Clarity", time: "3 min" },
  { tag: "Dev", title: "WebAssembly in the Browser Era", time: "6 min" },
];

export function SensesMockup() {
  const [read, setRead] = useState<number[]>([]);
  const [tab, setTab] = useState("For You");
  const color = "#e06b7e";

  return (
    <MockupShell bg="#120a0d">
      <TopBar title="Senses — Discover" color={color}/>
      <div className="flex gap-1 px-3 py-2 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        {["For You", "Tech", "Privacy", "Design"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className="px-2.5 py-0.5 rounded-full text-[10px]"
            style={tab === t ? { background: `${color}20`, color } : { color: "#6a4a52" }}>
            {t}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
        {SENSES_ITEMS.map((item, i) => (
          <button key={i} onClick={() => setRead(r => r.includes(i) ? r : [...r, i])}
            className="w-full text-left rounded-xl p-3 transition-all"
            style={{
              background: read.includes(i) ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${read.includes(i) ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.08)"}`,
              opacity: read.includes(i) ? 0.5 : 1,
            }}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[9px] px-1.5 py-0.5 rounded"
                style={{ background: `${color}15`, color }}>
                {item.tag}
              </span>
              <span style={{ fontSize: 9, color: "#4a3a40" }}>{item.time} read</span>
              {read.includes(i) && <span style={{ fontSize: 9, color: "#34d399", marginLeft: "auto" }}>✓ read</span>}
            </div>
            <div style={{ fontSize: 11, color: read.includes(i) ? "#4a4a4a" : "#e0d0d4", fontWeight: 500, lineHeight: 1.4 }}>
              {item.title}
            </div>
          </button>
        ))}
      </div>
    </MockupShell>
  );
}

// ─── Kernal ───────────────────────────────────────────────────────────────────

export function KernalMockup() {
  const [line, setLine] = useState(0);
  const color = "#52a876";
  const lines = [
    <span key={0}><span className="code-kw">function</span> <span className="code-fn">binarySearch</span>{"(arr, target) {"}</span>,
    <span key={1}>{"  "}<span className="code-kw">let</span> lo = <span className="code-num">0</span>, hi = arr.length - <span className="code-num">1</span>;</span>,
    <span key={2}>{"  "}<span className="code-kw">while</span> (lo {"<="} hi) {"{"}</span>,
    <span key={3}>{"    "}<span className="code-kw">const</span> mid = Math.floor((lo + hi) / <span className="code-num">2</span>);</span>,
    <span key={4}>{"    "}<span className="code-kw">if</span> (arr[mid] === target) <span className="code-kw">return</span> mid;</span>,
    <span key={5}>{"    "}<span className="code-kw">if</span> (arr[mid] {"<"} target) lo = mid + <span className="code-num">1</span>;</span>,
    <span key={6}>{"    "}<span className="code-kw">else</span> hi = mid - <span className="code-num">1</span>;</span>,
    <span key={7}>{"  }}\n  "}<span className="code-kw">return</span> -<span className="code-num">1</span>;</span>,
    <span key={8}>{"}"}</span>,
  ];

  useEffect(() => {
    if (line >= lines.length) return;
    const t = setTimeout(() => setLine(l => l + 1), 400);
    return () => clearTimeout(t);
  }, [line]);

  return (
    <MockupShell bg="#060e09">
      <TopBar title="Kernal — Binary Search" color={color}
        right={<span style={{ fontSize: 9, color: "#3a6a4a", fontFamily: "var(--font-mono)" }}>Offline mode</span>}/>
      <div className="flex flex-1 overflow-hidden">
        {/* Lesson panel */}
        <div className="shrink-0 p-3 overflow-y-auto" style={{ width: 110, borderRight: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="text-[10px] mb-2" style={{ color: `${color}99` }}>Progress</div>
          {["Arrays", "Sorting", "Searching", "Trees", "Graphs"].map((topic, i) => (
            <div key={topic} className="flex items-center gap-1.5 mb-1.5">
              <span style={{ width: 5, height: 5, borderRadius: "50%",
                background: i <= 2 ? color : "rgba(255,255,255,0.1)", display: "block", flexShrink: 0 }}/>
              <span style={{ fontSize: 10, color: i <= 2 ? "#b0d4bc" : "#3a4a3a" }}>{topic}</span>
            </div>
          ))}
          <div className="mt-3 rounded-lg overflow-hidden" style={{ height: 4, background: "rgba(255,255,255,0.08)" }}>
            <div style={{ width: "60%", height: "100%", background: color, borderRadius: 4,
                          transition: "width 1s ease" }}/>
          </div>
          <div className="text-[9px] mt-1" style={{ color: "#3a6a4a" }}>60% done</div>
        </div>
        {/* Code */}
        <div className="flex-1 overflow-auto p-3 font-mono text-[11px]" style={{ lineHeight: 1.7 }}>
          {lines.slice(0, line).map((l, i) => (
            <div key={i}>{l}</div>
          ))}
          {line < lines.length && (
            <span style={{ animation: "blink 1s step-end infinite", color }}>▌</span>
          )}
        </div>
      </div>
    </MockupShell>
  );
}

// ─── Veda ─────────────────────────────────────────────────────────────────────

const VEDA_CARDS = [
  { col: "Requirements", text: "User can export specs as PDF", tag: "P0" },
  { col: "In Progress", text: "Build user flow diagram tool", tag: "P1" },
  { col: "Done", text: "Define core entity models", tag: "P0" },
  { col: "Done", text: "Setup API schema format", tag: "P2" },
];

export function VedaMockup() {
  const color = "#7c6fcd";
  const cols = ["Requirements", "In Progress", "Done"];

  return (
    <MockupShell bg="#09080f">
      <TopBar title="Veda — Project Spec" color={color}
        right={<span style={{ fontSize: 9, color: "#4a3a8a", fontFamily: "var(--font-mono)" }}>3 collaborators</span>}/>
      <div className="flex gap-2 p-2 flex-1 overflow-x-auto">
        {cols.map(col => (
          <div key={col} className="shrink-0" style={{ width: 110 }}>
            <div className="text-[10px] font-semibold mb-2 px-1"
              style={{ color: `${color}99`, fontFamily: "var(--font-display)" }}>
              {col}
            </div>
            <div className="space-y-1.5">
              {VEDA_CARDS.filter(c => c.col === col).map((card, i) => (
                <div key={i} className="rounded-lg p-2.5"
                  style={{ background: `${color}12`, border: `1px solid ${color}20` }}>
                  <div className="text-[10px] leading-tight mb-1.5" style={{ color: "#c8c0e8" }}>
                    {card.text}
                  </div>
                  <span className="text-[9px] px-1.5 py-px rounded"
                    style={{ background: `${color}25`, color }}>
                    {card.tag}
                  </span>
                </div>
              ))}
              {col === "Requirements" && (
                <div className="rounded-lg p-2 text-[10px] text-center"
                  style={{ border: `1px dashed ${color}20`, color: `${color}50` }}>
                  + Add card
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </MockupShell>
  );
}

// ─── Sync ─────────────────────────────────────────────────────────────────────

export function SyncMockup() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const color = "#2ea8a8";

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { setDone(true); return 100; }
        return p + 2;
      });
    }, 80);
    return () => clearInterval(t);
  }, [done]);

  return (
    <MockupShell bg="#060f0f">
      <TopBar title="Dhurta Sync" color={color}
        right={<span style={{ fontSize: 9, color: "#2a6a6a", fontFamily: "var(--font-mono)" }}>P2P direct</span>}/>
      <div className="flex flex-1 flex-col items-center justify-center gap-5 p-4">
        {/* Two device icons */}
        <div className="flex items-center gap-6">
          {["Device A", "Device B"].map((d, i) => (
            <div key={d} className="flex flex-col items-center gap-1">
              <div className="rounded-xl flex items-center justify-center"
                style={{ width: 44, height: 44, background: `${color}18`, border: `1px solid ${color}30` }}>
                <span style={{ fontSize: 20 }}>{i === 0 ? "💻" : "📱"}</span>
              </div>
              <span style={{ fontSize: 9, color: "#2a6a6a" }}>{d}</span>
            </div>
          ))}
          {/* Animated line */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-0.5">
            {[0,1,2,3,4].map(i => (
              <span key={i} style={{
                width: 4, height: 4, borderRadius: "50%", background: color,
                animation: `blink 1.2s ${i * 0.15}s infinite ease-in-out`,
                opacity: 0.6,
              }}/>
            ))}
          </div>
        </div>

        {/* File being transferred */}
        <div className="w-full max-w-xs rounded-xl p-3"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-2 mb-2">
            <span style={{ fontSize: 16 }}>📦</span>
            <span style={{ fontSize: 11, color: "#c0d8d8" }}>project-files.zip</span>
            <span style={{ fontSize: 9, color: "#2a6a6a", marginLeft: "auto" }}>48 MB</span>
          </div>
          <div className="rounded-full overflow-hidden" style={{ height: 4, background: "rgba(255,255,255,0.07)" }}>
            <div style={{ width: `${progress}%`, height: "100%", background: color, borderRadius: 4,
                          transition: "width 0.1s linear" }}/>
          </div>
          <div className="flex justify-between mt-1">
            <span style={{ fontSize: 9, color: "#2a6a6a" }}>
              {done ? "✓ Transfer complete" : `${progress}% — ${(progress * 0.48).toFixed(1)} MB`}
            </span>
            {!done && <span style={{ fontSize: 9, color: "#2a6a6a" }}>~{Math.ceil((100 - progress) * 0.08)}s</span>}
          </div>
        </div>

        {done && (
          <button onClick={() => { setProgress(0); setDone(false); }}
            className="text-[11px] px-4 py-1.5 rounded-full font-medium"
            style={{ background: `${color}20`, color }}>
            Send another
          </button>
        )}

        <div className="text-[10px]" style={{ color: "#1a4a4a" }}>No server routing · End-to-end</div>
      </div>
    </MockupShell>
  );
}

// ─── Career Studio ────────────────────────────────────────────────────────────

export function CareerStudioMockup() {
  const color = "#c9a84c";
  return (
    <MockupShell bg="#0f0d06">
      <TopBar title="Career Studio" color={color}
        right={<span style={{ fontSize: 9, color: "#6a5a2a", fontFamily: "var(--font-mono)" }}>Local storage only</span>}/>
      <div className="flex flex-1 overflow-hidden">
        {/* Left nav */}
        <div className="shrink-0 py-2" style={{ width: 90, borderRight: "1px solid rgba(255,255,255,0.05)" }}>
          {["Personal", "Experience", "Education", "Skills", "Projects"].map((s, i) => (
            <button key={s} className="w-full text-left px-3 py-1.5 text-[10px] transition-colors"
              style={{ color: i === 1 ? color : "#5a4a2a", background: i === 1 ? `${color}15` : "transparent",
                       borderLeft: i === 1 ? `2px solid ${color}` : "2px solid transparent" }}>
              {s}
            </button>
          ))}
        </div>
        {/* Resume preview */}
        <div className="flex-1 overflow-y-auto p-3">
          <div className="rounded-lg p-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="mb-2 pb-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#e8d4a0", fontFamily: "var(--font-display)" }}>Alex Chen</div>
              <div style={{ fontSize: 10, color: "#7a6a4a" }}>Senior Product Designer · Portfolio</div>
            </div>
            <div className="mb-1" style={{ fontSize: 10, fontWeight: 600, color: color }}>Experience</div>
            {[
              { role: "Lead Designer", co: "Dhurta Labs" },
              { role: "UX Engineer", co: "OpenCraft" },
            ].map(e => (
              <div key={e.co} className="mb-1.5">
                <div style={{ fontSize: 10, color: "#c8b480" }}>{e.role}</div>
                <div style={{ fontSize: 9, color: "#5a4a2a" }}>{e.co}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            <button className="text-[10px] px-3 py-1.5 rounded-lg font-medium"
              style={{ background: `${color}20`, color }}>Export PDF</button>
            <button className="text-[10px] px-3 py-1.5 rounded-lg"
              style={{ background: "rgba(255,255,255,0.05)", color: "#7a6a4a" }}>Export JSON</button>
          </div>
        </div>
      </div>
    </MockupShell>
  );
}

// ─── Movi ─────────────────────────────────────────────────────────────────────

const MOVIES = [
  { title: "Dune: Part Two", genre: "Sci-Fi", rating: "8.9" },
  { title: "Oppenheimer", genre: "Drama", rating: "8.4" },
  { title: "Past Lives", genre: "Romance", rating: "7.9" },
  { title: "Poor Things", genre: "Fantasy", rating: "7.8" },
];

export function MoviMockup() {
  const [saved, setSaved] = useState<number[]>([]);
  const color = "#e8824a";

  return (
    <MockupShell bg="#100806">
      <TopBar title="Movi.guru — Discover" color={color}
        right={<span style={{ fontSize: 9, color: "#6a4a2a", fontFamily: "var(--font-mono)" }}>No account</span>}/>
      <div className="flex gap-1 px-3 py-2 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        {["Trending", "Sci-Fi", "Drama", "Watched"].map(t => (
          <button key={t} className="text-[10px] px-2.5 py-0.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.05)", color: "#6a4a2a" }}>
            {t}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
        {MOVIES.map((m, i) => (
          <div key={i} className="rounded-xl overflow-hidden flex"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
            {/* Poster */}
            <div className="shrink-0 flex items-center justify-center"
              style={{ width: 44, background: `${color}15`, fontSize: 20 }}>
              🎬
            </div>
            <div className="flex-1 p-2.5">
              <div className="flex items-start justify-between">
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#e8c0a0" }}>{m.title}</div>
                  <div style={{ fontSize: 9, color: "#6a4a2a" }}>{m.genre}</div>
                </div>
                <div className="flex items-center gap-1">
                  <span style={{ fontSize: 9, color: "#f5c842" }}>★</span>
                  <span style={{ fontSize: 9, color: "#b0a090" }}>{m.rating}</span>
                </div>
              </div>
              <div className="flex gap-1.5 mt-1.5">
                <button onClick={() => setSaved(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i])}
                  className="text-[9px] px-2 py-0.5 rounded-full"
                  style={{ background: saved.includes(i) ? `${color}30` : "rgba(255,255,255,0.08)",
                           color: saved.includes(i) ? color : "#6a4a2a" }}>
                  {saved.includes(i) ? "✓ Saved" : "+ Watchlist"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MockupShell>
  );
}

// ─── Personality ──────────────────────────────────────────────────────────────

const QUIZ_Q = [
  { q: "You prefer working alone or with others?", a: ["Solo", "Small team", "Large group"] },
  { q: "When stressed, you tend to:", a: ["Retreat inward", "Talk it through", "Get active"] },
];

export function PersonalityMockup() {
  const [qi, setQi] = useState(0);
  const [answered, setAnswered] = useState<string[]>([]);
  const color = "#d47bab";
  const q = QUIZ_Q[qi % QUIZ_Q.length];

  return (
    <MockupShell bg="#100910">
      <TopBar title="Personality — Self-discovery" color={color}
        right={<span style={{ fontSize: 9, color: "#5a3a5a", fontFamily: "var(--font-mono)" }}>On-device</span>}/>
      <div className="flex flex-1 flex-col p-4 gap-4">
        {/* Progress */}
        <div>
          <div className="flex justify-between text-[10px] mb-1" style={{ color: "#5a3a5a" }}>
            <span>Question {qi + 1} of 12</span>
            <span>{Math.round(((qi) / 12) * 100)}% complete</span>
          </div>
          <div className="rounded-full overflow-hidden" style={{ height: 3, background: "rgba(255,255,255,0.08)" }}>
            <div style={{ width: `${(qi / 12) * 100}%`, height: "100%", background: color,
                          borderRadius: 4, transition: "width 0.5s ease" }}/>
          </div>
        </div>
        {/* Question */}
        <div className="rounded-xl p-4" style={{ background: `${color}10`, border: `1px solid ${color}20` }}>
          <div style={{ fontSize: 12, color: "#e0c0d8", lineHeight: 1.5, fontWeight: 500 }}>{q.q}</div>
        </div>
        {/* Options */}
        <div className="space-y-2">
          {q.a.map((opt) => (
            <button key={opt}
              onClick={() => { setAnswered(a => [...a, opt]); setQi(i => i + 1); }}
              className="w-full text-left rounded-xl px-4 py-2.5 text-[12px] transition-all"
              style={{ background: "rgba(255,255,255,0.04)", color: "#c0a0c0",
                       border: "1px solid rgba(255,255,255,0.08)" }}
              onMouseEnter={e => { (e.target as HTMLElement).style.background = `${color}18`; (e.target as HTMLElement).style.borderColor = `${color}40`; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.background = "rgba(255,255,255,0.04)"; (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}>
              {opt}
            </button>
          ))}
        </div>
        {answered.length > 0 && (
          <div style={{ fontSize: 10, color: "#5a3a5a", textAlign: "center" }}>
            {answered.length} answered · stored locally
          </div>
        )}
      </div>
    </MockupShell>
  );
}

// ─── Namebloom ────────────────────────────────────────────────────────────────

const NAME_SUGGESTIONS = ["Lumiqo", "Prixel", "Veranu", "Nexalto", "Briqua", "Cendova", "Trelvix", "Auramiq"];

export function NamebloomMockup() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const color = "#d4a843";

  function generate() {
    if (!input.trim()) return;
    setLoading(true);
    setResults([]);
    setTimeout(() => {
      setResults(NAME_SUGGESTIONS.slice(0, 5).map(n =>
        input.length > 2 ? input.slice(0, 2) + n.slice(2) : n
      ));
      setLoading(false);
    }, 800);
  }

  return (
    <MockupShell bg="#0f0d06">
      <TopBar title="Namebloom — Name Generator" color={color}/>
      <div className="flex flex-1 flex-col p-4 gap-4">
        <div>
          <div style={{ fontSize: 10, color: "#6a5a2a", marginBottom: 6 }}>Describe your project or brand:</div>
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && generate()}
              placeholder="e.g. privacy app…"
              className="flex-1 rounded-lg px-3 py-2 text-[11px] outline-none"
              style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${color}25`,
                       color: "#e8d4a0", fontFamily: "var(--font-body)" }}/>
            <button onClick={generate}
              className="px-3 py-2 rounded-lg text-[11px] font-medium"
              style={{ background: `${color}20`, color }}>
              Generate
            </button>
          </div>
        </div>
        {loading && (
          <div className="flex gap-1 justify-center py-4">
            {[0,1,2].map(i => (
              <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: color,
                                     display: "block", animation: `blink 1s ${i * 0.2}s infinite` }}/>
            ))}
          </div>
        )}
        {results.length > 0 && (
          <div className="space-y-1.5">
            <div style={{ fontSize: 10, color: "#6a5a2a" }}>{results.length} name ideas:</div>
            {results.map((r, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl px-3 py-2"
                style={{ background: `${color}${i === 0 ? "18" : "0a"}`,
                         border: `1px solid ${color}${i === 0 ? "35" : "15"}`,
                         animation: `slide-right 0.3s ${i * 0.08}s both` }}>
                <span style={{ fontSize: 12, color: i === 0 ? color : "#a08040", fontWeight: i === 0 ? 600 : 400 }}>{r}</span>
                {i === 0 && <span style={{ fontSize: 9, color: "#6a5a2a" }}>⭐ Top pick</span>}
              </div>
            ))}
          </div>
        )}
        {!loading && results.length === 0 && (
          <div className="text-center py-6" style={{ color: "#3a3020", fontSize: 11 }}>
            Enter a keyword and press Generate
          </div>
        )}
      </div>
    </MockupShell>
  );
}

// ─── Generic fallback mockups ──────────────────────────────────────────────────

function GenericMockup({ name, color, description, features }: {
  name: string; color: string; description: string; features: string[];
}) {
  return (
    <MockupShell bg="#070d14">
      <TopBar title={name} color={color}/>
      <div className="flex flex-1 flex-col items-center justify-center p-6 gap-5 text-center">
        <div className="rounded-2xl flex items-center justify-center"
          style={{ width: 64, height: 64, background: `${color}15`, border: `1px solid ${color}25` }}>
          <span style={{ fontSize: 28, color, fontFamily: "var(--font-display)", fontWeight: 700 }}>
            {name[0]}
          </span>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#e0e0e0", fontFamily: "var(--font-display)", marginBottom: 6 }}>
            {name}
          </div>
          <div style={{ fontSize: 12, color: "#6b7f96", lineHeight: 1.5, maxWidth: 200 }}>
            {description}
          </div>
        </div>
        <div className="space-y-1.5 w-full">
          {features.map(f => (
            <div key={f} className="flex items-center gap-2 px-3 py-2 rounded-xl"
              style={{ background: `${color}08`, border: `1px solid ${color}15` }}>
              <span style={{ width: 5, height: 5, background: color, borderRadius: "50%", display: "block", flexShrink: 0 }}/>
              <span style={{ fontSize: 11, color: "#a0b0c0" }}>{f}</span>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 10, color: "#2a3a4a", fontFamily: "var(--font-mono)" }}>
          Coming soon · Stay tuned
        </div>
      </div>
    </MockupShell>
  );
}

// ─── Mockup registry ──────────────────────────────────────────────────────────

import { CATEGORY_COLORS } from "@/lib/products";

export function getProductMockup(product: { slug: string; name: string; color: string; description: string; features: string[] }) {
  switch (product.slug) {
    case "suite":        return <SuiteMockup/>;
    case "telepathy":    return <TelepathyMockup/>;
    case "voltara":      return <VoltaraMockup/>;
    case "senses":       return <SensesMockup/>;
    case "kernal":       return <KernalMockup/>;
    case "veda":         return <VedaMockup/>;
    case "sync":         return <SyncMockup/>;
    case "career-studio":return <CareerStudioMockup/>;
    case "movi":         return <MoviMockup/>;
    case "personality":  return <PersonalityMockup/>;
    case "namebloom":    return <NamebloomMockup/>;
    default:
      return <GenericMockup name={product.name} color={product.color}
        description={product.description} features={product.features}/>;
  }
}
