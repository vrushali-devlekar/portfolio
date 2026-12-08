"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrubHeading from "@/components/ui/ScrubHeading";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PLAYGROUND_LINES = [
  "EXPERIMENTAL! EXPLORE A",
  "MIX OF OPEN-SOURCE CLI TOOLS,",
  "GLSL SHADERS & KINETIC LABS.",
];

export default function Playground() {
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      gsap.fromTo(
        ".playground-line-inner",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".playground-cell",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".playground-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lab"
      ref={sectionRef}
      className="relative bg-[#0B0C0E] text-[#EAE8E3] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Scroll-Scrubbed 28vw PLAYGROUND Watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-10 pointer-events-none select-none overflow-hidden z-0"
      >
        <div
          ref={watermarkRef}
          className="w-max whitespace-nowrap will-change-transform"
        >
          <span className="watermark-text text-[28vw] pr-24">
            PLAYGROUND &nbsp; PLAYGROUND
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-[1260px] mx-auto">
        {/* Compact Asymmetric Header (Matching Reference) */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-20 sm:pb-24">
          <div className="w-full lg:ml-[14%] lg:max-w-[440px]">
            <ScrubHeading
              lines={PLAYGROUND_LINES}
              className="font-display uppercase text-[clamp(1.65rem,2.35vw,2.2rem)] leading-[1.15] tracking-[0.02em]"
            />
          </div>

          <div className="w-full lg:mr-[14%] lg:w-auto font-sans text-[10px] font-medium uppercase leading-[1.55] tracking-[0.08em] text-[#8A8D93]">
            OPEN-SOURCE LAB
          </div>
        </div>

        {/* Asymmetric Masonry Collage Grid (Reference Layout) */}
        <div className="playground-grid grid grid-cols-1 md:grid-cols-12 gap-3.5 auto-rows-[240px] sm:auto-rows-[270px]">
          {/* Tile 1: Tall Left Portrait (3 cols x 2 rows) */}
          <div className="playground-cell md:col-span-3 md:row-span-2 relative overflow-hidden bg-[#131518] group">
            <Image
              src="/services-arch.jpg"
              alt="Monochrome architectural study"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover grayscale contrast-[1.18] brightness-[0.82] group-hover:scale-105 transition-transform duration-700 ease-editorial"
            />
          </div>

          {/* Tile 2: Middle-Top Square/Landscape (4 cols x 1 row) */}
          <div className="playground-cell md:col-span-4 relative overflow-hidden bg-[#131518] p-6 flex flex-col justify-center group">
            <div className="font-mono text-[11px] space-y-1.5 text-[#8A8D93]">
              <p className="text-[#EAE8E3] font-medium">$ npx next build --turbo</p>
              <p>✓ 12 routes edge-optimized (&lt; 90ms TTFB)</p>
              <p className="text-[#D98A3C]">! 0 layout shifts · 60fps Lenis</p>
              <p>Compiled in 420ms.</p>
            </div>
          </div>

          {/* Tile 3: Right-Top Wide Tile (5 cols x 1 row) */}
          <div className="playground-cell md:col-span-5 relative overflow-hidden bg-[#131518] group">
            <Image
              src="/hero-bg-studio.jpg"
              alt="Creative engineering studio setup"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover grayscale contrast-[1.15] brightness-[0.78] group-hover:scale-105 transition-transform duration-700 ease-editorial"
            />
          </div>

          {/* Tile 4: Middle-Bottom Wide Tile (6 cols x 1 row) */}
          <div className="playground-cell md:col-span-6 relative overflow-hidden bg-[#131518] group">
            <Image
              src="/coffee-cafe.jpg"
              alt="Dark glassmorphic POS interface"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover grayscale contrast-[1.15] brightness-[0.75] group-hover:scale-105 transition-transform duration-700 ease-editorial"
            />
          </div>

          {/* Tile 5: Right-Bottom Square Tile (3 cols x 1 row) */}
          <div className="playground-cell md:col-span-3 relative overflow-hidden bg-[#131518] flex items-center justify-center group">
            <svg
              className="w-32 h-32 text-[#EAE8E3]/80 group-hover:text-[#D98A3C] group-hover:rotate-45 transition-all duration-700 ease-editorial"
              viewBox="0 0 120 120"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <polygon points="60,10 108,38 108,82 60,110 12,82 12,38" />
              <polygon points="60,24 94,44 94,76 60,96 26,76 26,44" strokeOpacity="0.5" />
              <line x1="60" y1="10" x2="60" y2="110" strokeOpacity="0.4" />
              <line x1="12" y1="38" x2="108" y2="82" strokeOpacity="0.4" />
              <line x1="108" y1="38" x2="12" y2="82" strokeOpacity="0.4" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
