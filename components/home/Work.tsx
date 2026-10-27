"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/lib/api";

export default function Work() {
  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  return (
    <section className="relative bg-[#f8f9fa] text-neutral-900 py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden" id="work">
      <div className="max-w-7xl mx-auto">
        
        {/* ─── SECTION 3 HEADER: SPLIT EDITORIAL ROW ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16 sm:mb-20">
          {/* Left Column: Heading + View Case Studies Button */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-950 leading-[1.08] mb-8">
              Brand Strategy &amp; <br />
              Product Design.
            </h2>

            <Link
              href="/projects"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white font-headline text-xs font-bold tracking-wider uppercase transition-all duration-300 shadow-lg group"
            >
              <span>VIEW CASE STUDIES</span>
              <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {/* Right Column: Statement Paragraphs */}
          <div className="lg:col-span-6 flex flex-col justify-end lg:pt-4">
            <p className="text-xl sm:text-2xl text-neutral-900 font-sans font-medium leading-snug tracking-tight mb-4">
              Case studies — showing how we craft strong brands and resilient architectures that harness the power of modern web technologies with cutting-edge strategy.
            </p>
            <p className="text-xs sm:text-sm text-neutral-500 font-sans leading-relaxed max-w-lg">
              We design clear visual systems, high-concurrency cloud pipelines, and fluid 3D WebGL experiences for modern ambitious products everywhere.
            </p>
          </div>
        </div>

        {/* ─── 4-CARD BALANCED HYBRID BENTO GRID ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          
          {/* ─── CARD 1: STRATEGY (WITH SYSTEM ARCHITECTURE TOPOLOGY) ─── */}
          <div className="relative rounded-2xl sm:rounded-3xl bg-[#08080A] text-white p-5 sm:p-6 flex flex-col justify-between shadow-2xl border border-white/10 hover:border-emerald-500/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500 group overflow-hidden">
            {/* Ambient emerald radial hover glow */}
            <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-emerald-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div>
              {/* Visual Top Area: Architectural Network / Wireframe Topology */}
              <div className="relative w-full h-44 sm:h-48 rounded-xl sm:rounded-2xl bg-[#0F0F14] border border-white/5 overflow-hidden flex items-center justify-center p-3 mb-5 group-hover:border-white/10 transition-colors">
                {/* Dot background texture */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(#10b981 1px, transparent 1px)`,
                    backgroundSize: "14px 14px",
                  }}
                />

                {/* System Topology Graph SVG */}
                <svg className="w-full h-full relative z-10" viewBox="0 0 200 120" fill="none">
                  {/* Connecting bus lines */}
                  <path d="M 35 60 C 70 30, 80 30, 100 60 C 120 90, 130 90, 165 60" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-40 animate-pulse" />
                  <path d="M 100 25 L 100 95" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.3" />
                  <circle cx="100" cy="60" r="22" stroke="#10b981" strokeWidth="1" strokeOpacity="0.25" />

                  {/* Core Node */}
                  <g className="transform group-hover:scale-105 transition-transform duration-500" style={{ transformOrigin: "100px 60px" }}>
                    <circle cx="100" cy="60" r="14" fill="#08080A" stroke="#10b981" strokeWidth="2" />
                    <circle cx="100" cy="60" r="4" fill="#10b981" />
                    <text x="100" y="85" textAnchor="middle" fill="#9ca3af" fontSize="7" fontFamily="monospace" letterSpacing="0.08em">CORE API</text>
                  </g>

                  {/* Node 1: Edge */}
                  <circle cx="35" cy="60" r="8" fill="#08080A" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.6" />
                  <circle cx="35" cy="60" r="2.5" fill="#10b981" />
                  <text x="35" y="78" textAnchor="middle" fill="#6b7280" fontSize="6.5" fontFamily="monospace">EDGE</text>

                  {/* Node 2: Cache */}
                  <circle cx="100" cy="25" r="7" fill="#08080A" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.6" />
                  <circle cx="100" cy="25" r="2" fill="#10b981" />
                  <text x="100" y="16" textAnchor="middle" fill="#6b7280" fontSize="6.5" fontFamily="monospace">CACHE</text>

                  {/* Node 3: Database */}
                  <circle cx="165" cy="60" r="8" fill="#08080A" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.6" />
                  <circle cx="165" cy="60" r="2.5" fill="#10b981" />
                  <text x="165" y="78" textAnchor="middle" fill="#6b7280" fontSize="6.5" fontFamily="monospace">SYNC</text>
                </svg>

                {/* Top Corner Live Metric Chip */}
                <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[9px] tracking-tight">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>99.99% SLA</span>
                </div>
              </div>

              {/* Tag & Interactive '+' Metadata Row */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider font-semibold">
                  Strategy
                </span>

                <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-light text-neutral-400 group-hover:bg-white group-hover:text-black group-hover:rotate-45 group-hover:border-white transition-all duration-300 shadow-sm select-none">
                  +
                </span>
              </div>

              {/* Headline */}
              <h3 className="font-headline text-lg sm:text-xl font-semibold text-white leading-snug tracking-tight mb-2.5 group-hover:text-emerald-300 transition-colors">
                Strategies that define the new standard
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-[13px] text-neutral-400 font-sans leading-relaxed mt-2">
              We don&apos;t just follow trends, we build the fundamental architectures that lead industries and guarantee zero downtime.
            </p>
          </div>

          {/* ─── CARD 2: GROWTH (WITH LIVE PREVIEW FRAME VELORA DEPLOY) ─── */}
          <div className="relative rounded-2xl sm:rounded-3xl bg-[#08080A] text-white p-5 sm:p-6 flex flex-col justify-between shadow-2xl border border-white/10 hover:border-indigo-500/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500 group overflow-hidden">
            {/* Ambient indigo radial hover glow */}
            <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-indigo-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div>
              {/* Visual Top Area: Browser Chrome Viewport */}
              <div className="relative w-full h-44 sm:h-48 rounded-xl sm:rounded-2xl bg-[#0F0F14] border border-white/5 overflow-hidden flex flex-col mb-5 group-hover:border-white/10 transition-colors">
                {/* Browser Top Window Bar */}
                <div className="h-6 bg-black/60 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-2.5 z-10 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500/60" />
                    <span className="w-2 h-2 rounded-full bg-amber-500/60" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/60" />
                  </div>
                  <span className="font-mono text-[9px] text-neutral-400 tracking-tight flex items-center gap-1">
                    <span className="text-[8px] opacity-70">🔒</span> velora.cloud/deploy
                  </span>
                  <div className="w-8" />
                </div>

                {/* Screenshot Frame */}
                <div className="relative w-full flex-1 overflow-hidden bg-black">
                  <img
                    src="/velora.webp"
                    alt="Your Complete Deployment Platform"
                    className="w-full h-full object-cover object-top filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Tag & Interactive '+' Metadata Row */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider font-semibold">
                  Growth
                </span>

                <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-light text-neutral-400 group-hover:bg-white group-hover:text-black group-hover:rotate-45 group-hover:border-white transition-all duration-300 shadow-sm select-none">
                  +
                </span>
              </div>

              {/* Headline */}
              <h3 className="font-headline text-lg sm:text-xl font-semibold text-white leading-snug tracking-tight mb-2.5 group-hover:text-indigo-300 transition-colors">
                High-velocity growth, backed by data
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-[13px] text-neutral-400 font-sans leading-relaxed mt-2">
              Utilizing sub-millisecond query metrics to architect high-intent pipelines and tangible digital performance.
            </p>
          </div>

          {/* ─── CARD 3: CREATIVE (WITH LIVE PREVIEW FRAME MOUNTAIN TOURS) ─── */}
          <div className="relative rounded-2xl sm:rounded-3xl bg-[#08080A] text-white p-5 sm:p-6 flex flex-col justify-between shadow-2xl border border-white/10 hover:border-amber-500/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500 group overflow-hidden">
            {/* Ambient amber radial hover glow */}
            <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-amber-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div>
              {/* Visual Top Area: Browser Chrome Viewport */}
              <div className="relative w-full h-44 sm:h-48 rounded-xl sm:rounded-2xl bg-[#0F0F14] border border-white/5 overflow-hidden flex flex-col mb-5 group-hover:border-white/10 transition-colors">
                {/* Browser Top Window Bar */}
                <div className="h-6 bg-black/60 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-2.5 z-10 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500/60" />
                    <span className="w-2 h-2 rounded-full bg-amber-500/60" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/60" />
                  </div>
                  <span className="font-mono text-[9px] text-neutral-400 tracking-tight flex items-center gap-1">
                    <span className="text-[8px] opacity-70">🔒</span> alpine-tours.world
                  </span>
                  <div className="w-8" />
                </div>

                {/* Screenshot Frame */}
                <div className="relative w-full flex-1 overflow-hidden bg-black">
                  <img
                    src="/tours.webp"
                    alt="Find Peace In The Heart Of The Mountains"
                    className="w-full h-full object-cover object-top filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Tag & Interactive '+' Metadata Row */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider font-semibold">
                  Creative
                </span>

                <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-light text-neutral-400 group-hover:bg-white group-hover:text-black group-hover:rotate-45 group-hover:border-white transition-all duration-300 shadow-sm select-none">
                  +
                </span>
              </div>

              {/* Headline */}
              <h3 className="font-headline text-lg sm:text-xl font-semibold text-white leading-snug tracking-tight mb-2.5 group-hover:text-amber-300 transition-colors">
                Radical creativity at the speed of light
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-[13px] text-neutral-400 font-sans leading-relaxed mt-2">
              Fluid visual storytelling and WebGL execution that stops users in their tracks and inspires lasting action.
            </p>
          </div>

          {/* ─── CARD 4: IMPACTFUL (WITH FULL-STACK STACK MATRIX) ─── */}
          <div className="relative rounded-2xl sm:rounded-3xl bg-[#08080A] text-white p-5 sm:p-6 flex flex-col justify-between shadow-2xl border border-white/10 hover:border-cyan-500/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-500 group overflow-hidden">
            {/* Ambient cyan radial hover glow */}
            <div className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-cyan-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div>
              {/* Visual Top Area: Full-Stack Hierarchy & Edge Distribution Matrix */}
              <div className="relative w-full h-44 sm:h-48 rounded-xl sm:rounded-2xl bg-[#0F0F14] border border-white/5 overflow-hidden flex flex-col justify-between p-3.5 mb-5 group-hover:border-white/10 transition-colors">
                {/* Dot background texture */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(#06b6d4 1px, transparent 1px)`,
                    backgroundSize: "14px 14px",
                  }}
                />

                {/* Layer 1: Edge Distribution */}
                <div className="relative z-10 flex items-center justify-between px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-[10px] font-mono text-neutral-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>Global Edge CDN</span>
                  </div>
                  <span className="text-cyan-400 text-[9px] font-semibold">&lt;35ms TTFB</span>
                </div>

                {/* Layer 2: Next.js SSR Core */}
                <div className="relative z-10 flex items-center justify-between px-3 py-1.5 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-[10px] font-mono text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    <span className="font-semibold">Next.js 15 App Core</span>
                  </div>
                  <span className="text-neutral-400 text-[9px]">Server Actions</span>
                </div>

                {/* Layer 3: Distributed State */}
                <div className="relative z-10 flex items-center justify-between px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-[10px] font-mono text-neutral-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>Redis &amp; Postgres</span>
                  </div>
                  <span className="text-cyan-400 text-[9px]">Sub-ms Cache</span>
                </div>

                {/* Bottom Corner Live Scale Chip */}
                <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-[9px] tracking-tight">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span>Global Nodes</span>
                </div>
              </div>

              {/* Tag & Interactive '+' Metadata Row */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider font-semibold">
                  Impactful
                </span>

                <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-light text-neutral-400 group-hover:bg-white group-hover:text-black group-hover:rotate-45 group-hover:border-white transition-all duration-300 shadow-sm select-none">
                  +
                </span>
              </div>

              {/* Headline */}
              <h3 className="font-headline text-lg sm:text-xl font-semibold text-white leading-snug tracking-tight mb-2.5 group-hover:text-cyan-300 transition-colors">
                Unstoppable talent, unified vision
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-[13px] text-neutral-400 font-sans leading-relaxed mt-2">
              A dedicated full-stack skillset navigating your product from inception to production scale worldwide.
            </p>
          </div>

        </div>

        {/* ─── LIVE PROJECT SPOTLIGHTS ROW (Retaining all Case Studies) ─── */}
        {projects && projects.length > 0 && (
          <div className="relative mt-20 pt-16 pb-6 border-t border-neutral-200/90 overflow-hidden">
            {/* Ambient Gradients */}
            <div className="absolute -top-20 left-10 w-96 h-96 bg-emerald-500/[0.08] rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 right-10 w-96 h-96 bg-amber-500/[0.07] rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-emerald-500/[0.02] via-transparent to-amber-500/[0.02] pointer-events-none" />

            {/* Subtle Dot Grid Pattern */}
            <div
              className="absolute inset-0 pointer-events-none opacity-60"
              style={{
                backgroundImage: `radial-gradient(#9ca3af 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
                maskImage: "radial-gradient(ellipse at center, black 65%, transparent 95%)",
                WebkitMaskImage: "radial-gradient(ellipse at center, black 65%, transparent 95%)",
              }}
            />

            <div className="relative z-10 flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase">Featured Case Studies</span>
                <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-neutral-950 mt-1">Production Builds</h3>
              </div>
              <Link href="/projects" className="text-xs font-headline font-semibold uppercase tracking-wider text-neutral-900 hover:text-emerald-700 transition-colors">
                All Projects ({projects.length}) →
              </Link>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {projects.slice(0, 4).map((p) => (
                <div key={p.slug} className="group rounded-2xl bg-white/90 backdrop-blur-sm border border-neutral-200/90 p-5 shadow-sm hover:shadow-xl hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-neutral-100">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <h4 className="font-headline font-semibold text-lg text-neutral-950 mb-1">{p.title}</h4>
                    <p className="text-xs text-neutral-500 line-clamp-2 mb-4 font-sans">{p.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono pt-3 border-t border-neutral-100 mt-auto">
                    {p.liveUrl ? (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-neutral-900 hover:text-emerald-600 transition-colors">
                        Live Preview ↗
                      </a>
                    ) : (
                      <Link href={`/projects/${p.slug}`} className="font-bold text-neutral-900 hover:text-emerald-600 transition-colors">
                        Case Study →
                      </Link>
                    )}
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-neutral-900 transition-colors">
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

