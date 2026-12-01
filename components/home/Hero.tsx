"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ROLE_TAGS = [
  "#FULL-STACK ARCHITECTURE",
  "#KINETIC UI // GLSL SHADERS",
  "#DISTRIBUTED REALTIME SYSTEMS",
  "#CREATIVE DEVELOPER",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Infinite horizontal marquee behind centered portrait
      if (marqueeTrackRef.current) {
        const marqueeTween = gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            const vel = Math.min(Math.abs(self.getVelocity()) / 400, 3.5);
            gsap.to(marqueeTween, {
              timeScale: 1 + vel,
              duration: 0.3,
              overwrite: true,
            });
          },
        });
      }

      // 2. Entrance choreography
      gsap.fromTo(
        portraitRef.current,
        { opacity: 0, y: 28, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" }
      );

      gsap.fromTo(
        ".hero-tag-line",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.35,
        }
      );

      // 3. Scroll-driven Hero Parallax: portrait down (+70px), hashtags up (-60px)
      gsap.to(portraitRef.current, {
        y: 70,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(tagsRef.current, {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[115vh] w-full bg-[#0B0C0E] text-[#EAE8E3] pt-16 overflow-hidden flex flex-col items-center justify-start"
    >
      {/* Background Infinite Horizontal Marquee (z-index: 1, 32vw) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[10vh] h-[68vh] flex items-center overflow-hidden pointer-events-none select-none z-[1]"
      >
        <div
          ref={marqueeTrackRef}
          className="flex w-max whitespace-nowrap will-change-transform"
        >
          <span className="font-display uppercase text-[32vw] leading-[0.85] tracking-[-0.03em] text-[rgba(234,232,227,0.04)] pr-12">
            VRUSHALI &bull; VRUSHALI &bull;
          </span>
          <span className="font-display uppercase text-[32vw] leading-[0.85] tracking-[-0.03em] text-[rgba(234,232,227,0.04)] pr-12">
            VRUSHALI &bull; VRUSHALI &bull;
          </span>
        </div>
      </div>

      {/* Hero Portrait Centerpiece (z-index: 2) */}
      <div
        ref={portraitRef}
        className="relative z-[2] w-full max-w-[680px] h-[88vh] mt-2 flex items-end justify-center pointer-events-none select-none"
      >
        <div
          className="relative w-full h-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 64%, transparent 98%)",
            maskImage:
              "linear-gradient(to bottom, black 64%, transparent 98%)",
          }}
        >
          <Image
            src="/vrushali-cutout.png"
            alt="Vrushali Devlekar — Full-Stack Engineer & Creative Developer"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 680px"
            className="object-contain object-bottom contrast-[1.08] brightness-[0.96]"
          />
        </div>
      </div>

      {/* Floating Hashtag Stack (z-index: 3) — NO border, NO background box, NO shadow */}
      <div
        ref={tagsRef}
        className="absolute bottom-[14%] left-1/2 -translate-x-1/2 z-[3] w-full px-4 flex flex-col items-center text-center gap-1.5 pointer-events-none"
      >
        {ROLE_TAGS.map((tag) => (
          <span
            key={tag}
            className="hero-tag-line font-mono text-[12px] font-medium uppercase tracking-[0.28em] text-[#EAE8E3]/85"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
