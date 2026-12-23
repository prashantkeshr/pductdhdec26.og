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

export const STATUS_LABEL: Record<ProductStatus, string> = {
  live: "Live",
  beta: "Beta",
  "coming-soon": "Coming soon",
};

/** Dot color classes that go with STATUS_LABEL. */
export const STATUS_DOT: Record<ProductStatus, string> = {
  live: "bg-tertiary",
  beta: "bg-secondary",
  "coming-soon": "bg-outline",
};

export const products: Product[] = [
  {
    slug: "senses",
    name: "Senses",
    tagline: "Free photos, videos, music and 3D models.",
    description:
      "Discover and download free photos, videos, illustrations, vectors, music and 3D models.",
    category: "media",
    status: "live",
    color: "#e06b7e",
    featured: true,
    tech: ["Astro", "React", "TypeScript", "Tailwind CSS"],
    features: ["Free photos, videos and illustrations", "Vectors and 3D models", "Music and sounds"],
    url: "https://senses.dhurta.org/",
    tags: ["media", "photos", "discovery"],
  },
  {
    slug: "suite",
    name: "Dhurta Suite",
    tagline: "97+ tools. Everything runs in your browser.",
    description:
      "Free online tools for images, PDF, text, data and developers that run entirely in your browser. No upload, no sign-up, works on mobile.",
    category: "tools",
    status: "live",
    color: "#52d9a4",
    featured: true,
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    features: ["97+ free tools", "No upload, no sign-up", "Works on mobile"],
    url: "https://suite.dhurta.org/",
    tags: ["productivity", "privacy", "tools"],
  },
  {
    slug: "telepathy",
    name: "Telepathy",
    tagline: "Meet someone new. Find something in common.",
    description:
      "Meet new people by shared interests or language exchange. Chat by text, voice or video, peer-to-peer. No account; camera and mic stay off until you choose.",
    category: "platforms",
    status: "live",
    color: "#9168e0",
    featured: true,
    tech: ["React 19", "TypeScript", "Vite", "WebRTC"],
    features: ["Interests and language exchange", "Text, voice and video", "No account"],
    url: "https://telepathy.dhurta.com/",
    tags: ["p2p", "privacy", "communication"],
  },
  {
    slug: "voltara",
    name: "Voltara",
    tagline: "48 free browser games. Play instantly.",
    description:
      "Play 48 free browser games: carrom, ludo, 8 ball pool, chess, solitaire, mahjong, sudoku and more. No download, no account, works on phone and desktop.",
    category: "media",
    status: "live",
    color: "#e05555",
    featured: true,
    tech: ["React 18", "TypeScript", "Vite", "HTML5", "PWA"],
    features: ["48 free games", "No download, no account", "Phone and desktop"],
    url: "https://voltara.dhurta.com/",
    tags: ["gaming", "entertainment", "browser"],
  },
  {
    slug: "kernal",
    name: "Kernal",
    tagline: "The core of every coder.",
    description:
      "A free, offline-first developer learning platform. Learn HTML, CSS, JavaScript, Python, SQL, Git and more, entirely in your browser. No account required.",
    category: "developer",
    status: "beta",
    color: "#52a876",
    featured: false,
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    features: ["Offline-first", "In-browser practice", "No account required"],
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
      "Send files, text and messages directly between your devices. No account, no upload, no size limit. Pair with a code or QR.",
    category: "platforms",
    status: "beta",
    color: "#2ea8a8",
    featured: false,
    tech: ["JavaScript", "WebRTC", "PWA"],
    features: ["Files, text and chat", "Pair with a code or QR", "No account, no upload"],
    url: "https://sync.dhurta.com/",
    tags: ["p2p", "sync", "files"],
  },
  {
    slug: "career-studio",
    name: "Career Studio",
    tagline: "Build your resume. Keep it yours.",
    description:
      "Build resumes, CVs, cover letters, portfolios and personal websites free in your browser. 12 templates, PDF and DOCX export, ATS job match and PDF tools, with no sign-up.",
    category: "tools",
    status: "live",
    color: "#c9a84c",
    featured: false,
    tech: ["React", "TypeScript", "Vite", "IndexedDB"],
    features: ["12 templates", "PDF and DOCX export", "No sign-up"],
    url: "https://careerstudio.dhurta.org/",
    tags: ["resume", "career", "privacy"],
  },
  {
    slug: "movi",
    name: "Movi.guru",
    tagline: "Ratings, rankings and where to watch.",
    description:
      "Browse 50,000 films by genre, decade and mood. See ratings, top charts, cast, trailers and where to stream in 6 countries.",
    category: "media",
    status: "beta",
    color: "#e8824a",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["50,000 films", "Ratings and top charts", "Where to stream in 6 countries"],
    url: "https://movi.guru/",
    tags: ["movies", "discovery", "entertainment"],
  },
  {
    slug: "personality",
    name: "Personality",
    tagline: "Know your body. Shape your personality.",
    description:
      "Personality reads 478 face points and 33 body points live on your device, then builds training that levels up, food for your day, your style, yoga and Indian martial arts.",
    category: "apps",
    status: "beta",
    color: "#d47bab",
    featured: false,
    tech: ["Flutter", "React", "TypeScript", "MediaPipe"],
    features: ["Live face and body scan", "Training that levels up", "Food, style and yoga"],
    url: "https://personality.dhurta.org/",
    tags: ["wellness", "fitness", "self-improvement"],
  },
  {
    slug: "namebloom",
    name: "BabyBloom",
    tagline: "Meaningful baby names and parenting wisdom.",
    description:
      "Discover 1000+ meaningful baby names from Indian, Arabic, Japanese, Chinese, Korean, African and global cultures. Explore birth Panchang, name meanings and parenting wisdom.",
    category: "tools",
    status: "beta",
    color: "#d4a843",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["1000+ baby names", "Birth Panchang", "Parenting guidance"],
    url: "https://babybloom.hle.co.in/",
    tags: ["baby names", "parenting", "panchang"],
  },
  {
    slug: "sportiya",
    name: "Sportiya",
    tagline: "The connected global sports encyclopedia.",
    description:
      "Sportiya connects sports, countries, competitions, teams, athletes, matches, rankings, records and history in one static, source-attributed sports encyclopedia.",
    category: "platforms",
    status: "live",
    color: "#f97316",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["Athletes, teams and competitions", "Rankings and records", "Source-attributed"],
    url: "https://sportiya.eport.live/",
    tags: ["sports", "encyclopedia", "reference"],
  },
  {
    slug: "techpedia",
    name: "Techpedia",
    tagline: "Explore technology. Understand every device.",
    description:
      "Techpedia is a global technology encyclopedia. Search devices, components, brands, technologies, tutorials and troubleshooting guides.",
    category: "research",
    status: "live",
    color: "#64a0c8",
    featured: false,
    tech: ["Astro", "React", "Tailwind CSS"],
    features: ["Devices, components and brands", "Comparisons and troubleshooting", "English and Hindi"],
    url: "https://techpedia.live/",
    tags: ["reference", "technology", "learning"],
  },
  {
    slug: "prayogika",
    name: "Prayogika",
    tagline: "Free interactive science and engineering labs.",
    description:
      "Free browser-based interactive labs for Physics, Chemistry, Biology, Mathematics, Mechanical Engineering and Electrical Engineering. No login required.",
    category: "research",
    status: "live",
    color: "#5ab4d6",
    featured: false,
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js"],
    features: ["40+ interactive labs", "Science, maths and engineering", "No login required"],
    url: "https://practiclelab.dhurta.org/",
    tags: ["education", "science", "labs"],
  },
  {
    slug: "browser",
    name: "Dhurta Browser",
    tagline: "Software that answers to no one but you.",
    description:
      "A privacy browser for Windows, macOS, Linux and Android, with Tor-based Ghost Mode, the Chakra Shield one-switch protection bundle and an Omni self-audit dashboard.",
    category: "apps",
    status: "live",
    color: "#3ba877",
    featured: false,
    tech: ["Electron", "React", "TypeScript", "Vite"],
    features: ["Tor Ghost Mode", "Chakra Shield", "Omni self-audit dashboard"],
    url: "https://browser.dhurta.org/",
    platforms: ["Windows", "macOS", "Linux", "Android"],
    tags: ["browser", "privacy", "desktop"],
  },
  {
    slug: "books-cs",
    name: "Foundations of Computer Science & Systems Design",
    tagline: "From Digital Logic to Software Architecture.",
    description:
      "An integrated Python-driven textbook by Dhurta Organisation for diploma and undergraduate computer science: computing fundamentals, number systems, Boolean logic, logic design, Python programming, AI architecture and green computing.",
    category: "books",
    status: "live",
    color: "#4a9eff",
    featured: false,
    tech: ["Digital Book"],
    features: ["18 chapters in 6 parts", "18 Python labs", "90+ diagrams"],
    url: null,
    tags: ["computer science", "education", "textbook"],
  },
];

export const researchAreas = [
  {
    id: "p2p",
    title: "Peer-to-Peer Networks",
    description: "Direct device communication without intermediary servers — applied in Telepathy and Sync.",
    color: "#2ea8a8",
    products: ["telepathy", "sync"],
  },
  {
    id: "local-first",
    title: "Local-First Computing",
    description: "Data lives on your device, not in someone else's cloud, as in Suite, Career Studio and Kernal.",
    color: "#52a876",
    products: ["suite", "career-studio", "kernal"],
  },
  {
    id: "privacy-tech",
    title: "Privacy Technology",
    description: "Designs that eliminate unnecessary data collection at the design level, not as a toggle.",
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
  { year: "2024", event: "Voltara launches. Veda goes live." },
  { year: "2025", event: "Prayogika Labs opens. P2P research expands to Sync." },
  { year: "2026", event: "16 products across 7 categories. products.dhurta.org launched." },
];
