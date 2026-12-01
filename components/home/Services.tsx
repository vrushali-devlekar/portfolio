"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrubHeading from "@/components/ui/ScrubHeading";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServiceItem {
  id: string;
  title: string;
  image: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "full-stack",
    title: "FULL-STACK ARCHITECTURE",
    image: "/studio-orbit.jpg",
  },
  {
    id: "interactive-3d",
    title: "3D & WEBGL EXPERIENCES",
    image: "/hero-bg-studio.jpg",
  },
  {
    id: "cloud-realtime",
    title: "CLOUD & REALTIME",
    image: "/lan-courier.jpg",
  },
  {
    id: "ui-ux",
    title: "UI/UX & SYSTEMS",
    image: "/services-arch.jpg",
  },
];

const HEADER_LINES = [
  "AS AN ENGINEER, WE HAVE A DEEP",
  "PASSION FOR CREATING VISUALLY",
  "COMPELLING AND RESILIENT",
  "SYSTEMS. FROM 3D WEBGL TO CLOUD,",
  "HERE IS WHAT WE BUILD.",
];

const SERVICES_RIGHT_INDEX = [
  "ARCHITECTURE",
  "INTERACTIVE",
  "CLOUD",
  "UI/UX",
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number>(2);

  const introSectionRef = useRef<HTMLElement>(null);
  const listSectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Horizontal scroll-scrubbed 28vw SERVICES watermark (xPercent: 15 -> -30)
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: 15 },
          {
            xPercent: -30,
            ease: "none",
            scrollTrigger: {
              trigger: introSectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      // 2. Masked line-by-line heading reveal
      gsap.fromTo(
        ".services-line-inner",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: {
            trigger: introSectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      // 3. Staggered service row cascade (yPercent: 100 -> 0, stagger: 0.12)
      gsap.fromTo(
        ".service-title-inner",
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: listSectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const activeService = SERVICES[activeIndex];

  return (
    <>
      {/* SECTION 1: Full-Height Services Intro with 28vw Scroll-Scrubbed Watermark */}
      <section
        id="services"
        ref={introSectionRef}
        className="relative min-h-screen flex flex-col justify-center bg-[#0B0C0E] text-[#EAE8E3] px-5 sm:px-8 lg:px-12 overflow-hidden"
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
              SERVICES &nbsp; SERVICES &nbsp; SERVICES
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="w-full lg:ml-[14%] lg:max-w-[440px]">
            <ScrubHeading
              lines={HEADER_LINES}
              className="font-display uppercase text-[clamp(1.65rem,2.35vw,2.2rem)] leading-[1.15] tracking-[0.02em]"
            />
          </div>

          <div className="w-full lg:mr-[14%] lg:w-auto font-sans text-[10px] font-medium uppercase leading-[1.55] tracking-[0.08em] text-[#8A8D93]">
            {SERVICES_RIGHT_INDEX.map((label) => (
              <div key={label}>{label}</div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Services Hover Showcase (Exact Reference Layout) */}
      <section
        ref={listSectionRef}
        className="relative min-h-screen flex flex-col justify-center bg-[#0B0C0E] text-[#EAE8E3] py-20 px-5 sm:px-8 lg:px-12 overflow-hidden"
      >
        <div className="max-w-[1260px] w-full mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-16">
          {/* Left: Clean Stacked Condensed Titles with Active Underline */}
          <div className="flex flex-col items-start gap-6 sm:gap-8">
            {SERVICES.map((service, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={service.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="text-left group focus:outline-none cursor-pointer"
                >
                  <div className="overflow-hidden">
                    <span
                      className={`service-title-inner block font-display uppercase text-2xl sm:text-4xl lg:text-[40px] leading-[1.15] tracking-[0.02em] transition-colors duration-300 ease-editorial will-change-transform ${
                        isActive
                          ? "text-[#EAE8E3]"
                          : "text-[#4E5157] group-hover:text-[#EAE8E3]"
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>
                  <span
                    className={`block h-[1px] mt-2 transition-all duration-300 ease-editorial ${
                      isActive
                        ? "w-full bg-[#EAE8E3]"
                        : "w-0 bg-[#EAE8E3] group-hover:w-full"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Frameless Rectangular Media Preview with Centered Play Icon */}
          <div className="w-full lg:w-[540px] shrink-0">
            <div className="relative w-full aspect-[16/10] bg-[#131518] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
              <Image
                key={activeService.image}
                src={activeService.image}
                alt={activeService.title}
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover grayscale contrast-[1.12] brightness-[0.82] transition-all duration-500 ease-editorial"
              />
              {/* Centered Minimalist Play Triangle */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg
                  className="w-12 h-12 text-[#EAE8E3]/85 drop-shadow-md"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <polygon points="18,12 36,24 18,36" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
