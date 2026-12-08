"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrubHeading from "@/components/ui/ScrubHeading";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface StickyProjectCard {
  id: string;
  index: string;
  name: string;
  category: string;
  title: string;
  summary: string;
  tags: string[];
  image: string;
}

const STICKY_PROJECTS: StickyProjectCard[] = [
  {
    id: "chitabit",
    index: "01",
    name: "chitABit",
    category: "REALTIME MESSAGING // AI DEVBOT",
    title: "LOW-LATENCY DEVELOPER CHAT WITH EMBEDDED AI WORKFLOWS.",
    summary:
      "Real-time engineering channels, inline AI DevBot PR reviews, and zero-latency SQLite WAL persistence.",
    tags: ["React", "Socket.IO", "SQLite"],
    image: "/chitabit.png",
  },
  {
    id: "gaming-live",
    index: "02",
    name: "gaming-live",
    category: "REALTIME STREAMING // GAME ENGINE",
    title: "LOW-LATENCY INTERACTIVE GAMING & LIVE STREAMING PLATFORM.",
    summary:
      "Competitive multiplayer arena, live match telemetry, and Redis Pub/Sub synchronized leaderboards.",
    tags: ["Next.js", "Socket.IO", "Redis"],
    image: "/gaming-live.png",
  },
  {
    id: "lyven",
    index: "03",
    name: "Lyven",
    category: "AI EDUCATION // SCHOOL WORKSPACE",
    title: "THE SMART AI ASSISTANT FOR MODERN INDIAN SCHOOLS.",
    summary:
      "Localized lesson planners, AI syllabus architect, interactive lab, and automated grading templates for educators.",
    tags: ["Next.js", "TypeScript", "AI Workflows"],
    image: "/lyven.jpg",
  },
];

const WORK_HEADING_LINES = [
  "SELECTED SYSTEMS &",
  "HIGH-CONCURRENCY",
  "PRODUCTION BUILDS.",
];

const WORK_RIGHT_INDEX = [
  "FULL-STACK",
  "3D & WEBGL",
  "REALTIME",
  "SYSTEMS",
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Horizontal scroll-scrubbed 28vw watermark (xPercent: 15 -> -30)
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: 15 },
          {
            xPercent: -30,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      // 2. Sticky card scrub: scale 1 -> 0.94, opacity 1 -> 0.45 when covered
      cardRefs.current.forEach((card, idx) => {
        const nextCard = cardRefs.current[idx + 1];
        if (!card || !nextCard) return;

        gsap.fromTo(
          card,
          { scale: 1, opacity: 1 },
          {
            scale: 0.94,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 110px",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[#0B0C0E] text-[#EAE8E3] py-20 sm:py-28 px-5 sm:px-8 lg:px-12"
      style={{ overflowX: "clip" }}
    >
      {/* Scroll-Scrubbed 28vw MY WORK Watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-6 pointer-events-none select-none overflow-hidden z-0"
      >
        <div
          ref={watermarkRef}
          className="w-max whitespace-nowrap will-change-transform"
        >
          <span className="watermark-text text-[28vw] pr-24">
            MY WORK &nbsp; MY WORK &nbsp; MY WORK
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-[1260px] mx-auto">
        {/* Signature Asymmetric Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 pb-10 mb-14 border-b border-[rgba(234,232,227,0.12)]">
          <div className="w-full lg:max-w-[56%]">
            <ScrubHeading
              lines={WORK_HEADING_LINES}
              className="heading-editorial"
            />
          </div>

          <div className="w-full lg:max-w-[24%] flex flex-col items-start lg:items-end justify-between gap-6">
            <div className="font-mono text-[11px] uppercase leading-[1.45] tracking-[0.08em] text-[#8A8D93] lg:text-right">
              {WORK_RIGHT_INDEX.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EAE8E3] border border-[rgba(234,232,227,0.25)] px-4 py-2.5 hover:border-[#D98A3C] hover:text-[#D98A3C] transition-colors duration-300 ease-editorial"
            >
              <span>ALL PROJECTS (10)</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Sticky Scroll-Stacking Project Cards (52% / 48% Split with Project Image on Right) */}
        <div className="relative flex flex-col pb-6">
          {STICKY_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="sticky top-[88px] mb-[12vh] last:mb-0 w-full max-w-[1260px] min-h-[500px] lg:h-[72vh] lg:max-h-[600px] bg-[#131518] text-[#EAE8E3] border border-[rgba(234,232,227,0.12)] overflow-hidden group shadow-[0_24px_60px_rgba(0,0,0,0.65)] origin-top will-change-transform grid grid-cols-1 lg:grid-cols-[40%_60%]"
              style={{
                zIndex: idx + 1,
              }}
            >
              {/* Left Column (52%): Editorial Typography */}
              <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[rgba(234,232,227,0.12)]">
                {/* Top-Left Category Tag */}
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A8D93]">
                    <span className="text-[#D98A3C] mr-2">{project.index}</span>
                    {project.category}
                  </span>
                </div>

                {/* Middle: Condensed Uppercase Title + 2-Line Summary */}
                <div className="my-8 lg:my-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D98A3C] mb-3">
                    {project.name}
                  </p>
                  <h3 className="font-display uppercase text-2xl sm:text-3xl lg:text-[34px] leading-[1.15] tracking-[0.02em] text-[#EAE8E3] mb-4">
                    {project.title}
                  </h3>
                  <p className="font-sans text-sm text-[#8A8D93] leading-relaxed max-w-md line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                {/* Bottom-Left: Tech Stack Pill Tags + Archive Link */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 border border-[rgba(234,232,227,0.22)] font-mono text-[10px] uppercase tracking-[0.12em] text-[#EAE8E3]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/projects"
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EAE8E3] hover:text-[#D98A3C] transition-colors"
                  >
                    ARCHIVE →
                  </Link>
                </div>
              </div>

              {/* Right Column (60%): Full Project Image Preview */}
              <div className="relative bg-[#090A0C] overflow-hidden min-h-[300px] lg:min-h-0 p-4 sm:p-6">
                <Image
                  src={project.image}
                  alt={`${project.name} — ${project.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain object-center p-3 sm:p-5 group-hover:scale-[1.02] transition-transform duration-700 ease-editorial"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
