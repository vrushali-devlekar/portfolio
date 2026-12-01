"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrubHeading from "@/components/ui/ScrubHeading";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CAPABILITY_INDEX = [
  "TYPESCRIPT / NEXT.JS",
  "REACT / RUST",
  "THREE.JS / GLSL",
  "NODE.JS / POSTGRESQL",
  "DOCKER / DISTRIBUTED SYSTEMS",
  "SYSTEMS ARCHITECTURE",
];

const INTRO_LINES = [
  "BUILDING DIGITAL",
  "ADVANTAGE THROUGH",
  "HARDENED CODE.",
  "CRAFT OVER BOILERPLATE.",
];

const STATEMENT_LINES = [
  "WE SYNTHESIZE",
  "FULL-STACK RELIABILITY",
  "WITH FLUID THREE.JS &",
  "WEBGL INTERACTIVITY.",
];

export default function About() {
  const lenis = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const introTriggerRef = useRef<HTMLDivElement>(null);
  const splitTriggerRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Line-by-line masked reveal for intro heading
      gsap.fromTo(
        ".intro-line-inner",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: {
            trigger: introTriggerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".intro-bio-reveal",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: introTriggerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      // 2. Horizontal scroll-scrubbed 28vw MY WORK watermark (xPercent: 15 -> -30)
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: 15 },
          {
            xPercent: -30,
            ease: "none",
            scrollTrigger: {
              trigger: splitTriggerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      // 3. Line-by-line masked reveal for lower split statement
      gsap.fromTo(
        ".statement-line-inner",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: {
            trigger: splitTriggerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".capability-row",
        { opacity: 0, x: 20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: splitTriggerRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToTarget = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (lenis && el) {
      lenis.scrollTo(el, { offset: -64, duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 -mt-[10vh] bg-gradient-to-b from-transparent via-[#0B0C0E] via-15% to-[#0B0C0E] text-[#EAE8E3] overflow-hidden"
    >
      {/* Top Editorial Intro & Philosophy Split (Up & Down Staggered Rhythm) */}
      <div
        ref={introTriggerRef}
        className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-24 sm:pb-32"
      >
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16 items-start">
          {/* Upper Left: Condensed Display Heading (Scroll-Scrubbed Gray -> White) */}
          <div className="w-full lg:max-w-[50%]">
            <ScrubHeading
              lines={INTRO_LINES}
              className="font-display uppercase text-[clamp(1.7rem,2.7vw,2.4rem)] leading-[1.15] tracking-[0.02em]"
            />
          </div>

          {/* Lower Right: Bio Paragraph & CTAs placed down */}
          <div className="w-full lg:max-w-[340px] lg:mt-44 flex flex-col justify-between intro-bio-reveal">
            <p className="font-sans uppercase text-[11px] sm:text-xs leading-[1.5] tracking-[0.04em] text-[#8A8D93] mb-8">
              Engineering scalable web platforms with tactile 60fps micro-interactions.
              Deterministic state, zero bloat, and edge-cached global performance (&lt; 90ms TTFB).
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#services"
                onClick={(e) => scrollToTarget(e, "services")}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-[#EAE8E3] text-[#0B0C0E] font-mono text-[11px] font-medium uppercase tracking-[0.2em] hover:bg-[#D98A3C] transition-colors duration-300 ease-editorial"
              >
                ABOUT ME
              </a>
              <Link
                href="/#projects"
                onClick={(e) => scrollToTarget(e, "projects")}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-transparent border border-[rgba(234,232,227,0.25)] text-[#EAE8E3] font-mono text-[11px] font-medium uppercase tracking-[0.2em] hover:border-[#D98A3C] hover:text-[#D98A3C] transition-colors duration-300 ease-editorial group"
              >
                <span>MY WORK</span>
                <svg
                  className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300 ease-editorial"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Split Statement with Scroll-Scrubbed 28vw MY WORK Watermark */}
      <div
        ref={splitTriggerRef}
        className="relative border-t border-[rgba(234,232,227,0.12)] py-20 sm:py-28 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden z-0"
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

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row justify-between gap-10 items-start lg:items-end">
          {/* Left Column (56%): Display Heading (Scroll-Scrubbed Gray -> White) */}
          <div className="w-full lg:max-w-[56%]">
            <ScrubHeading
              as="h3"
              lines={STATEMENT_LINES}
              className="heading-editorial"
            />
          </div>

          {/* Right Column (24%): Stacked Capability Index */}
          <div className="w-full lg:max-w-[24%]">
            <div className="border-t border-[rgba(234,232,227,0.12)]">
              {CAPABILITY_INDEX.map((item, idx) => (
                <div
                  key={item}
                  className="capability-row flex items-center justify-between py-3 border-b border-[rgba(234,232,227,0.12)] font-mono text-[11px] uppercase tracking-[0.08em] leading-[1.45]"
                >
                  <span className="text-[#EAE8E3] font-medium">{item}</span>
                  <span className="text-[#D98A3C]">0{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
