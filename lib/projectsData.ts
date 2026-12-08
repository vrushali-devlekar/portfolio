export interface ShowcaseProject {
  id: string;
  index: string;
  name: string;
  category: string;
  filterGroup: "ALL" | "FULL-STACK" | "SYSTEMS & CLI" | "UI & CREATIVE";
  badge: string;
  title: string;
  summary: string;
  pill: string;
  stack: string[];
  highlights: string[];
  image: string;
  featuredOnHome?: boolean;
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "gaming-live",
    index: "02",
    name: "gaming-live",
    category: "REALTIME STREAMING // GAME ENGINE",
    filterGroup: "FULL-STACK",
    badge: "60FPS",
    title: "LOW-LATENCY INTERACTIVE GAMING & LIVE STREAMING PLATFORM.",
    summary:
      "Real-time multiplayer lobby, live match telemetry, and synchronized spectator chat engineered for sub-50ms state propagation.",
    pill: "Next.js • Socket.IO • Redis",
    stack: ["Next.js", "Socket.IO", "Redis Pub/Sub", "PostgreSQL"],
    highlights: [
      "60fps live scoreboard and event stream synchronization",
      "Redis-backed room state and horizontal WebSocket scaling",
      "Responsive dark HUD designed for high-density match data",
    ],
    image: "/gaming-live.png",
    featuredOnHome: true,
  },
  {
    id: "coffee-cafe",
    index: "03",
    name: "coffee-cafe",
    category: "COMMERCE & POS // GLASSMORPHIC UI",
    filterGroup: "UI & CREATIVE",
    badge: "2026",
    title: "ARTISAN CAFE E-COMMERCE & DARK GLASSMORPHIC POS SYSTEM.",
    summary:
      "Editorial digital storefront and interactive order-builder combining tactile micro-interactions, custom roast filtering, and instant cart state.",
    pill: "React • Tailwind CSS • Motion",
    stack: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Tactile menu exploration with zero-jank motion choreography",
      "ISR-cached catalog for sub-second first contentful paint",
      "Unified desktop POS and mobile-first ordering flow",
    ],
    image: "/coffee-cafe.jpg",
    featuredOnHome: true,
  },
  {
    id: "devops-deploy",
    index: "04",
    name: "DevOps_Deploy",
    category: "CLOUD INFRASTRUCTURE // CI/CD",
    filterGroup: "SYSTEMS & CLI",
    badge: "< 90ms",
    title: "CONTAINERIZED DEPLOYMENT PIPELINE & EDGE PROVISIONING.",
    summary:
      "Automated build-and-ship control plane with Server-Sent Events (SSE) log streaming, Dockerized worker isolation, and zero-downtime Nginx routing.",
    pill: "Docker • AWS EC2 • Nginx",
    stack: ["Docker", "AWS EC2", "Nginx", "Node.js", "SSE"],
    highlights: [
      "Real-time build log streaming via SSE with <100ms lag",
      "Automated container health checks and rollback safeguards",
      "Edge-cached static assets paired with hardened API gateways",
    ],
    image: "/velora.webp",
    featuredOnHome: true,
  },
  {
    id: "justgetvisible-task",
    index: "08",
    name: "justgetvisible_task",
    category: "GROWTH ENGINEERING // ANALYTICS UI",
    filterGroup: "UI & CREATIVE",
    badge: "99+ CWV",
    title: "HIGH-CONVERSION VISIBILITY & CAMPAIGN TELEMETRY APP.",
    summary:
      "Precision-crafted landing and analytics interface engineered for Core Web Vitals, crisp data hierarchy, and accessible interactive controls.",
    pill: "Next.js • Tailwind CSS • TypeScript",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WCAG AA"],
    highlights: [
      "99+ Core Web Vitals score across mobile and desktop",
      "Accessible keyboard-first interactive filter and metric cards",
      "Modular component primitives with strict visual rhythm",
    ],
    image: "/tours.webp",
  },
  {
    id: "projectflow",
    index: "09",
    name: "ProjectFlow",
    category: "PRODUCTIVITY // SPRINT ORCHESTRATION",
    filterGroup: "FULL-STACK",
    badge: "REALTIME",
    title: "KANBAN & SPRINT WORKFLOW ENGINE FOR ENGINEERING TEAMS.",
    summary:
      "Lightweight project orchestration cockpit with drag-and-drop sprint boards, milestone burn-down tracking, and instant status sync.",
    pill: "React • TypeScript • State Sync",
    stack: ["React", "TypeScript", "REST API", "Tailwind CSS"],
    highlights: [
      "60fps drag-and-drop task transitions with optimistic updates",
      "Sprint velocity and blocker telemetry at a glance",
      "Keyboard shortcuts for rapid issue triage and assignment",
    ],
    image: "/lan-courier.jpg",
  },
  {
    id: "modern-website",
    index: "10",
    name: "Modern-website",
    category: "CREATIVE WEB // GSAP & LENIS",
    filterGroup: "UI & CREATIVE",
    badge: "60FPS",
    title: "KINETIC MOTION & SMOOTH-SCROLL EDITORIAL EXPERIENCE.",
    summary:
      "Interactive web showcase blending smooth inertia scrolling, scroll-scrubbed typographic reveals, and tactile hover micro-interactions.",
    pill: "GSAP • Lenis • Creative UI",
    stack: ["GSAP", "Lenis", "JavaScript", "CSS3"],
    highlights: [
      "ScrollTrigger-choreographed section transitions at 60fps",
      "Masked headline reveals and parallax media framing",
      "Responsive fluid layout across ultra-wide and mobile viewports",
    ],
    image: "/services-arch.jpg",
  },
  {
    id: "lyven",
    index: "11",
    name: "Lyven",
    category: "AI EDUCATION // SCHOOL WORKSPACE",
    filterGroup: "FULL-STACK",
    badge: "2026",
    title: "THE SMART AI ASSISTANT FOR MODERN INDIAN SCHOOLS.",
    summary:
      "Localized lesson planners, AI syllabus architect, interactive lab, and automated grading templates built to save educators 10+ hours a week.",
    pill: "Next.js • TypeScript • AI Workflows",
    stack: ["Next.js", "TypeScript", "AI Workflows", "Tailwind CSS"],
    highlights: [
      "AI Syllabus Architect and hyper-local classroom content generation",
      "Interactive Lab, Quiz Generator, and Rubric Generator in one control center",
      "Clean educator dashboard with weekly asset and topic telemetry",
    ],
    image: "/lyven.jpg",
  },
  {
    id: "chitabit",
    index: "12",
    name: "chitAbit",
    category: "REALTIME MESSAGING // AI DEVBOT",
    filterGroup: "FULL-STACK",
    badge: "60FPS",
    title: "LOW-LATENCY DEVELOPER CHAT WITH EMBEDDED AI WORKFLOWS.",
    summary:
      "IDE-inspired developer workspace with Socket.IO real-time messaging, direct DMs, groups, and embedded devbot.ai workflows.",
    pill: "React • Socket.IO • SQLite",
    stack: ["React", "Socket.IO", "TypeScript", "SQLite"],
    highlights: [
      "IDE-native workspace UI with Explorer, Channels, DMs, and Groups",
      "Embedded devbot.ai assistant directly inside the messaging flow",
      "Real-time Socket.IO connection with low-latency message delivery",
    ],
    image: "/chitabit.png",
  },
];
