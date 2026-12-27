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
  /** Text of the button leading to `url`, where "Open app" would be wrong. */
  linkLabel?: string;
  tags: string[];
  platforms?: Platform[];
  /** Features under headings, shown in a workspace window on the product page. */
  featureGroups?: { title: string; items: string[] }[];
  workflows?: string[];
  architecture?: string[];
}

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
    // The url is where the app is downloaded, not the app itself.
    linkLabel: "Visit site",
    platforms: ["Windows", "macOS", "Linux", "Android"],
    tags: ["browser", "privacy", "desktop"],
  },
  {
    slug: "search",
    name: "Dhurta Search",
    tagline: "Your Search. Your Device. Your Control.",
    description:
      "A privacy-first, AI-powered search engine for web, images, videos, news and shopping. No tracking and no cookies.",
    category: "platforms",
    status: "live",
    color: "#e0a52f",
    featured: false,
    tech: ["React", "TypeScript", "Vite", "PWA"],
    features: ["Private search with AI mode", "Web, images, videos, news and shopping", "No tracking or cookies", "Installable app", "Themes and search engines to choose", "Bookmarks and history stored locally"],
    url: "https://search.dhurta.com/",
    featureGroups: [
      { title: "Search", items: ["Private search with AI mode", "Web, images, videos, news and shopping"] },
      { title: "Privacy", items: ["No tracking or cookies"] },
      { title: "Yours", items: ["Installable app", "Themes and search engines to choose", "Bookmarks and history stored locally"] },
    ],
    tags: ["search", "privacy", "ai"],
  },
  {
    slug: "motorx",
    name: "Motorx",
    tagline: "Every machine that moves.",
    description:
      "A vehicle encyclopedia with photos and specifications for cars, motorcycles, trucks, buses, construction, farm and mining machines, aircraft, helicopters, drones, missiles and trains.",
    category: "platforms",
    status: "beta",
    color: "#ff6b1a",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["Cars, motorcycles, trucks and buses", "Construction, farm and mining machines", "Aircraft, drones, missiles and trains", "Photos and specifications"],
    url: "https://motorx.eport.live/",
    tags: ["vehicles", "encyclopedia", "reference"],
  },
  {
    slug: "panchang",
    name: "KAAL Panchang",
    tagline: "Time, tradition and cosmos.",
    description:
      "Indian Panchang, calendar, astronomy and celestial intelligence: Tithi, Nakshatra, Muhurat, Choghadiya, festivals, Kundli and more.",
    category: "apps",
    status: "beta",
    color: "#c9a35b",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["Tithi, Nakshatra, Yoga and Karana", "Muhurat and Choghadiya", "Festivals, Vrat and holidays", "Kundli birth charts"],
    url: "https://tithi.hle.co.in/",
    tags: ["panchang", "calendar", "astronomy"],
  },
  {
    slug: "eport",
    name: "eport",
    tagline: "Connecting global trade. Simplifying international commerce.",
    description:
      "An independent platform for international trade information, export-import education, maritime intelligence and trade documentation.",
    category: "platforms",
    status: "beta",
    color: "#4a93c4",
    featured: false,
    tech: ["TypeScript", "Vite"],
    features: ["Every figure shown with its source", "No accounts, nothing uploaded", "Country profiles and trade indicators", "Independent of any government"],
    url: "https://eport.live/",
    tags: ["trade", "maritime", "reference"],
  },
  {
    slug: "black",
    name: "Dhurta Developer Browser",
    tagline: "The developer and advanced privacy edition of Dhurta Browser.",
    description:
      "A developer browser with Tor and VPN routing, anti-fingerprinting and zero telemetry, plus CSS inspector overlays, isolated storage containers and an MCP server bridge.",
    category: "developer",
    status: "live",
    color: "#c79a3b",
    featured: false,
    tech: ["Electron", "React", "TypeScript", "Vite"],
    features: ["Tor and VPN routing", "Anti-fingerprinting", "CSS inspector and storage containers", "Zero telemetry"],
    url: "https://apps.microsoft.com/detail/9N408TJZ6G49",
    linkLabel: "Get it from Microsoft",
    platforms: ["Windows"],
    tags: ["browser", "privacy", "developer"],
  },
  {
    slug: "sketch",
    name: "Dhurta Sketch",
    tagline: "One canvas. Every creative possibility.",
    description:
      "One canvas for sketching, vector design, pictures, diagrams, interfaces and presentations. Private and local-first: no account and no server.",
    category: "apps",
    status: "live",
    color: "#c06bd0",
    featured: false,
    tech: ["React", "TypeScript", "Vite"],
    features: ["Infinite canvas with pages and frames", "Pencil, brushes, highlighter and eraser", "Shape correction for hand-drawn strokes", "Shapes, text, images and gradients", "Pen tool and shape combining", "Components, auto layout and click-through prototypes", "Flowchart, UML, ER and network shapes", "Connectors that stay attached", "Mind maps and automatic layout", "Presentation mode", "PNG, SVG, PDF and PowerPoint export", "draw.io and Excalidraw import", "No account", "Projects saved in your browser", "Works offline after the first visit"],
    url: "https://sketch.dhurta.com/",
    featureGroups: [
      { title: "Draw", items: ["Infinite canvas with pages and frames", "Pencil, brushes, highlighter and eraser", "Shape correction for hand-drawn strokes"] },
      { title: "Design", items: ["Shapes, text, images and gradients", "Pen tool and shape combining", "Components, auto layout and click-through prototypes"] },
      { title: "Diagrams", items: ["Flowchart, UML, ER and network shapes", "Connectors that stay attached", "Mind maps and automatic layout"] },
      { title: "Present and export", items: ["Presentation mode", "PNG, SVG, PDF and PowerPoint export", "draw.io and Excalidraw import"] },
      { title: "Yours", items: ["No account", "Projects saved in your browser", "Works offline after the first visit"] },
    ],
    tags: ["sketch", "drawing", "design", "diagrams", "workspace"],
  },
  {
    slug: "host",
    name: "Dhurta Host",
    tagline: "Your Windows PC, from any browser.",
    description:
      "Secure browser-based remote desktop for your own Windows PC: see the screen, use the mouse and keyboard, move files and chat. Self-hosted, with no paid services.",
    category: "apps",
    status: "beta",
    color: "#e0447c",
    featured: false,
    tech: ["C#", ".NET 8", "React", "TypeScript"],
    features: ["Your actual Windows screen, live", "Mouse, keyboard and touch control", "Screenshots and recording", "Clipboard text both ways", "File transfer", "Chat, camera and microphone", "End-to-end encrypted screen, input, chat and files", "Password sign-in and access keys", "No router ports opened", "Small host app on your PC", "Connect with a QR code or link", "Reconnects after network drops"],
    url: "https://host.dhurta.com/",
    platforms: ["Web", "Windows"],
    featureGroups: [
      { title: "Screen and control", items: ["Your actual Windows screen, live", "Mouse, keyboard and touch control", "Screenshots and recording"] },
      { title: "Share", items: ["Clipboard text both ways", "File transfer", "Chat, camera and microphone"] },
      { title: "Security", items: ["End-to-end encrypted screen, input, chat and files", "Password sign-in and access keys", "No router ports opened"] },
      { title: "Setup", items: ["Small host app on your PC", "Connect with a QR code or link", "Reconnects after network drops"] },
    ],
    tags: ["remote desktop", "windows", "remote access", "workspace"],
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
