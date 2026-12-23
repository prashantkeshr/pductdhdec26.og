export type ProductCategory =
  | "apps"
  | "platforms"
  | "tools"
  | "developer"
  | "media"
  | "research"
  | "books";

export type ProductStatus = "live" | "beta" | "coming-soon";

export type Platform = "Web" | "Windows" | "macOS" | "Linux" | "iOS" | "Android";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  status: ProductStatus;
  color: string;
  icon: string | null;
  featured: boolean;
  tech: string[];
  features: string[];
  url: string | null;
  tags: string[];
  platforms?: Platform[];
  workflows?: string[];
  architecture?: string[];
}

export const CATEGORY_COLORS: Record<ProductCategory, string> = {
  apps: "#7c6fcd",
  platforms: "#2ea8a8",
  tools: "#c9a84c",
  developer: "#52a876",
  media: "#e06b7e",
  research: "#5ab4d6",
  books: "#4a9eff",
};

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  apps: "Apps",
  platforms: "Platforms",
  tools: "Tools",
  developer: "Developer",
  media: "Media",
  research: "Research",
  books: "Books",
};

export const products: Product[] = [
  {
    slug: "senses",
    name: "Senses",
    tagline: "Discover what matters, without noise.",
    description:
      "A media and content discovery platform that surfaces what is relevant to you using on-device processing, with a minimal data footprint.",
    category: "media",
    status: "live",
    color: "#e06b7e",
    icon: "/products/senses-icon.svg",
    featured: true,
    tech: ["Astro", "TypeScript"],
    features: ["On-device ranking", "Locally processed", "Offline-ready"],
    url: "https://senses.dhurta.org/",
    tags: ["privacy", "media", "discovery"],
  },
  {
    slug: "suite",
    name: "Dhurta Suite",
    tagline: "96 tools. Everything runs in your browser.",
    description:
      "A complete productivity suite — image editing, PDF tools, text utilities, data converters, developer helpers — all processed locally. Files never leave your device.",
    category: "tools",
    status: "live",
    color: "#52d9a4",
    icon: "/products/suite-logo.svg",
    featured: true,
    tech: ["React", "TypeScript", "WebAssembly"],
    features: ["96 integrated tools", "Locally processed", "Enterprise-ready"],
    url: "https://suite.dhurta.org/",
    tags: ["productivity", "privacy", "tools"],
  },
  {
    slug: "telepathy",
    name: "Telepathy",
    tagline: "Talk to anyone. No account needed.",
    description:
      "Peer-to-peer communication for text, voice, and video built on WebRTC. No registration, no servers storing your messages, no account required.",
    category: "platforms",
    status: "live",
    color: "#9168e0",
    icon: "/products/telepathy-icon.svg",
    featured: true,
    tech: ["React 19", "TypeScript", "WebRTC"],
    features: ["Account-free P2P", "Text, voice, video", "Locally processed"],
    url: null,
    tags: ["p2p", "privacy", "communication"],
  },
  {
    slug: "voltara",
    name: "Voltara",
    tagline: "17 HTML5 originals. Play instantly.",
    description:
      "A browser gaming platform featuring 17 original HTML5 games — no installs, no logins, no ads. Fully offline-capable as a Progressive Web App.",
    category: "media",
    status: "live",
    color: "#e05555",
    icon: "/products/voltara-icon.svg",
    featured: true,
    tech: ["React 18", "TypeScript", "HTML5 Canvas", "PWA"],
    features: ["17 original games", "No installation", "Offline play"],
    url: null,
    tags: ["gaming", "entertainment", "browser"],
  },
  {
    slug: "kernal",
    name: "Kernal",
    tagline: "The core of every coder.",
    description:
      "An offline-first developer learning platform — structured courses, live code playgrounds, and reference documentation that works without an internet connection.",
    category: "developer",
    status: "beta",
    color: "#52a876",
    icon: "/products/kernal-icon.svg",
    featured: false,
    tech: ["React", "TypeScript", "IndexedDB"],
    features: ["Full offline operation", "In-browser code execution", "Structured learning paths"],
    url: "https://kernal.dhurta.org/",
    tags: ["learning", "developer", "offline"],
  },
  {
    slug: "veda",
    name: "Veda",
    tagline: "Vital Education & Data Archive.",
    description:
      "India's universal educational knowledge layer — every school board (CBSE, ICSE and state boards), top institutions, academic streams and degree programmes in one free platform, from Class 3 to PhD.",
    category: "platforms",
    status: "live",
    color: "#7c6fcd",
    icon: "/products/veda-icon.svg",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["Every school and state board", "IITs, NITs, IISc, AIIMS and NLUs", "Class 3 to PhD, free"],
    url: "https://veda.dhurta.org/",
    tags: ["education", "knowledge", "learning"],
  },
  {
    slug: "sync",
    name: "Dhurta Sync",
    tagline: "Connect directly. No middleman.",
    description:
      "A minimal P2P connection utility — establish direct device-to-device links for file sharing and data transfer without routing through external servers.",
    category: "platforms",
    status: "beta",
    color: "#2ea8a8",
    icon: "/products/sync-logo.svg",
    featured: false,
    tech: ["WebRTC", "TypeScript"],
    features: ["Direct device-to-device", "No server routing", "Minimal data footprint"],
    url: null,
    tags: ["p2p", "sync", "files"],
  },
  {
    slug: "career-studio",
    name: "Career Studio",
    tagline: "Build your resume. Keep it yours.",
    description:
      "A local-first resume and CV builder — your data stays in local storage, never uploaded. Export to PDF or JSON. Works entirely offline.",
    category: "tools",
    status: "live",
    color: "#c9a84c",
    icon: "/products/career-studio-icon.svg",
    featured: false,
    tech: ["React", "TypeScript", "Local Storage"],
    features: ["Data never uploaded", "PDF and JSON export", "Offline-ready"],
    url: null,
    tags: ["resume", "career", "privacy"],
  },
  {
    slug: "movi",
    name: "Movi.guru",
    tagline: "Find your next watch, intelligently.",
    description:
      "A movie and content intelligence app — discover films, track what you have watched, and get recommendations based on your taste without any account or cloud profile.",
    category: "media",
    status: "beta",
    color: "#e8824a",
    icon: "/products/movi-icon.svg",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["Local watchlist", "Taste-based discovery", "No account required"],
    url: null,
    tags: ["movies", "discovery", "entertainment"],
  },
  {
    slug: "personality",
    name: "Personality",
    tagline: "Understand yourself. Grow with intention.",
    description:
      "A wellness and self-discovery app that helps you explore personality dimensions, track patterns, and set growth intentions — all stored locally on your device.",
    category: "apps",
    status: "beta",
    color: "#d47bab",
    icon: "/products/personality-icon.svg",
    featured: false,
    tech: ["Flutter", "Android"],
    features: ["On-device exploration", "Pattern tracking", "Growth intentions"],
    url: "https://personality.dhurta.org/",
    tags: ["wellness", "self-improvement", "mobile"],
  },
  {
    slug: "namebloom",
    name: "Namebloom",
    tagline: "Find the right name, the first time.",
    description:
      "A naming tool for projects, brands, and products — explore name combinations, check availability signals, and save your favorites locally.",
    category: "tools",
    status: "beta",
    color: "#d4a843",
    icon: "/products/namebloom-icon.svg",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["Name generation", "Availability signals", "Local favorites"],
    url: null,
    tags: ["naming", "branding", "tools"],
  },
  {
    slug: "sportiya",
    name: "Sportiya",
    tagline: "Track your game. Own your data.",
    description:
      "A sports performance and tracking platform for athletes and teams — log sessions, track progress, and analyze performance without sending data to third-party platforms.",
    category: "platforms",
    status: "coming-soon",
    color: "#f97316",
    icon: "/products/sportiya-icon.svg",
    featured: false,
    tech: ["React", "TypeScript"],
    features: ["Session logging", "Team tracking", "Local data"],
    url: null,
    tags: ["sports", "fitness", "tracking"],
  },
  {
    slug: "techpedia",
    name: "Techpedia",
    tagline: "Every tech concept, clearly explained.",
    description:
      "A technology encyclopedia and reference — browse concepts, protocols, and tools across computing, networking, and software engineering in one structured knowledge base.",
    category: "research",
    status: "coming-soon",
    color: "#64a0c8",
    icon: "/products/techpedia-icon.svg",
    featured: false,
    tech: ["Astro", "TypeScript"],
    features: ["Structured knowledge base", "Cross-linked concepts", "Offline reading"],
    url: null,
    tags: ["reference", "documentation", "learning"],
  },
  {
    slug: "prayogika",
    name: "Prayogika Labs",
    tagline: "Where ideas become experiments.",
    description:
      "The research and experimentation division of Dhurta — prototypes, tools, and open explorations across computing, privacy technology, and interface design.",
    category: "research",
    status: "live",
    color: "#5ab4d6",
    icon: "/products/prayogika-icon.svg",
    featured: false,
    tech: ["React", "TypeScript", "Vite", "Tailwind"],
    features: ["Open research", "Technology prototypes", "Privacy explorations"],
    url: null,
    tags: ["research", "experiments", "prototypes"],
  },
  {
    slug: "browser",
    name: "Dhurta Browser",
    tagline: "Security-by-design browsing.",
    description:
      "A security-by-design browser for environments where privacy and minimal data footprint matter — enterprise networks, shared devices, and high-security contexts.",
    category: "apps",
    status: "coming-soon",
    color: "#3ba877",
    icon: "/products/browser-icon.svg",
    featured: false,
    tech: ["Electron", "TypeScript", "Chromium"],
    features: ["Security-by-design", "Minimal data footprint", "Enterprise-ready"],
    url: "https://browser.dhurta.org/",
    tags: ["browser", "privacy", "enterprise"],
  },
  {
    slug: "books-cs",
    name: "Foundations of Computer Science & Systems Design",
    tagline: "From the Von Neumann machine to logic minimisation.",
    description:
      "A structured textbook by Dhurta.org covering how computers work from the ground up — machine architecture, interrupts and DMA, number systems, binary codes, Boolean algebra and Karnaugh maps.",
    category: "books",
    status: "live",
    color: "#4a9eff",
    icon: "/products/books-cs-icon.svg",
    featured: false,
    tech: ["Digital Book"],
    features: ["10 chapters", "Machine architecture to digital logic", "Illustrated diagrams"],
    url: null,
    tags: ["computer science", "education", "textbook"],
  },
];

export const researchAreas = [
  {
    id: "p2p",
    title: "Peer-to-Peer Networks",
    description: "Direct device communication without intermediary servers — applied in Telepathy, Sync, and the upcoming distributed storage layer.",
    color: "#2ea8a8",
    products: ["telepathy", "sync"],
  },
  {
    id: "local-first",
    title: "Local-First Computing",
    description: "Data lives on your device, not in someone else's cloud. Every Dhurta product processes and stores locally by default.",
    color: "#52a876",
    products: ["suite", "career-studio", "kernal"],
  },
  {
    id: "privacy-tech",
    title: "Privacy Technology",
    description: "Enterprise-grade security architectures that eliminate unnecessary data collection at the design level — not as a toggle.",
    color: "#9168e0",
    products: ["browser", "senses", "telepathy"],
  },
  {
    id: "web-native",
    title: "Web-Native Applications",
    description: "Full-capability apps delivered through the browser — WebAssembly, IndexedDB, WebRTC, and Service Workers as first-class tools.",
    color: "#e06b7e",
    products: ["suite", "voltara", "veda"],
  },
];

export const timeline = [
  { year: "2022", event: "Dhurta founded. First research into local-first architecture." },
  { year: "2023", event: "Dhurta Suite reaches 50 tools. Telepathy alpha ships." },
  { year: "2024", event: "Voltara launches with 17 original games. Veda goes live." },
  { year: "2025", event: "Prayogika Labs opens. P2P research expands to Sync." },
  { year: "2026", event: "16 products across 7 categories. products.dhurta.org launched." },
];
