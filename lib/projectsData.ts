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
    id: "env-guard",
    index: "01",
    name: "env-guard",
    category: "DEVELOPER CLI // SECRET GUARD",
    filterGroup: "SYSTEMS & CLI",
    badge: "2026",
    title: "ZERO-DEP ENVIRONMENT VALIDATION & SECRET LEAK GUARD CLI.",
    summary:
      "Fast pre-commit and CI environment schema validator that audits .env files against typed contracts and blocks accidental secret leaks in staged diffs.",
    pill: "Node.js • TypeScript • CLI",
    stack: ["Node.js", "TypeScript", "AST Diffing", "Zero Dependencies"],
    highlights: [
      "Validates 100% of required environment keys in under 20ms",
      "Detects high-entropy tokens and private keys before commit",
      "Drop-in CI/CD exit codes with clear terminal diagnostics",
    ],
    image: "/services-arch.jpg",
    featuredOnHome: true,
  },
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
    image: "/game.webp",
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
    id: "alvy-scss-web",
    index: "05",
    name: "ALVY-SCSS-WEB",
    category: "EDITORIAL DESIGN // SCSS ARCHITECTURE",
    filterGroup: "UI & CREATIVE",
    badge: "SWISS",
    title: "MODULAR SWISS-EDITORIAL STUDIO SHOWCASE IN PURE SCSS.",
    summary:
      "Bespoke studio web architecture built with strict 12-column CSS Grid discipline, fluid clamp() typography scales, and zero framework overhead.",
    pill: "HTML5 • SCSS • CSS Grid",
    stack: ["SCSS", "CSS Grid", "Fluid Typography", "Vanilla JS"],
    highlights: [
      "100/100 Lighthouse performance with zero runtime CSS overhead",
      "Modular SCSS partials for tokens, mixins, and grid tracks",
      "Asymmetric editorial layout with responsive breakpoint parity",
    ],
    image: "/hero-bg-studio.jpg",
  },
  {
    id: "bidverify-work",
    index: "06",
    name: "bidverify-work",
    category: "FINTECH & WORKFLOW // VERIFICATION",
    filterGroup: "FULL-STACK",
    badge: "VERIFIED",
    title: "TRUSTED BID VERIFICATION & VENDOR AUDIT PLATFORM.",
    summary:
      "End-to-end procurement and bid-validation platform featuring deterministic audit trails, role-based approvals, and real-time proposal scoring.",
    pill: "Next.js • TypeScript • PostgreSQL",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Zod"],
    highlights: [
      "Deterministic state machine for multi-stage bid approvals",
      "Schema-validated vendor submissions with immutable audit logs",
      "Role-isolated reviewer dashboards with instant filtering",
    ],
    image: "/studio-orbit.jpg",
  },
  {
    id: "tech-us",
    index: "07",
    name: "tech-us",
    category: "SAAS PLATFORM // ENGINEERING HUB",
    filterGroup: "FULL-STACK",
    badge: "2026",
    title: "COLLABORATIVE TECH COMMUNITY & RESOURCE PORTAL.",
    summary:
      "Full-stack developer knowledge hub with curated technical tracks, interactive discussions, and fast client-side query caching.",
    pill: "React • Node.js • MongoDB",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    highlights: [
      "Indexed full-text search across technical guides and threads",
      "Optimistic UI mutations for bookmarks and community votes",
      "Clean dark-mode reading ergonomics with keyboard navigation",
    ],
    image: "/services-team.jpg",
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
];
