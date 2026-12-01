"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TestimonialSlide {
  id: string;
  quote: string;
  captionLine1: string;
  captionLine2: string;
  image: string;
}

const SLIDES: TestimonialSlide[] = [
  {
    id: "miidaystudio",
    quote:
      '"VRUSHALI ARCHITECTED OUR FULL-STACK PLATFORM FROM SCRATCH WITH SUB-90MS LATENCY AND A VISUAL SYSTEM THAT IMMEDIATELY SET US APART."',
    captionLine1: "Arnay Tiwari -",
    captionLine2: "MiidayStudio",
    image: "/services-team.jpg",
  },
  {
    id: "engineering-lead",
    quote:
      '"RARE COMBINATION OF DEEP BACKEND SYSTEMS RIGOR AND 60FPS WEBGL MOTION CRAFT. ZERO BOILERPLATE, PURE EXECUTION."',
    captionLine1: "Vikrant Choudhary -",
    captionLine2: "Engineering Lead",
    image: "/services-arch.jpg",
  },
  {
    id: "studioorbit",
    quote:
      '"TURNING COMPLEX REALTIME WEBRTC AND DISTRIBUTED WORKFLOWS INTO AN EFFORTLESS, EDITORIAL USER INTERFACE."',
    captionLine1: "StudioOrbit, Product Team -",
    captionLine2: "Visual QA Partner",
    image: "/studio-orbit.jpg",
  },
];

const HEADER_LINES = ["Testimonials from the", "hearts of our clients!"];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const slideContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonials-line-inner",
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!slideContentRef.current) return;
    gsap.fromTo(
      slideContentRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
    );
  }, [current]);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  };

  const slide = SLIDES[current];

  return (
    <section
      ref={sectionRef}
      aria-label="Client testimonials"
      className="relative min-h-screen flex flex-col justify-center bg-[#071411] text-[#EAE8E3] py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1260px] w-full mx-auto flex items-center justify-between gap-4 sm:gap-8">
        {/* Far Left Compact PR / EV Button */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="shrink-0 w-9 h-11 bg-[#EAE8E3] text-[#0B0C0E] flex flex-col items-center justify-center font-mono text-[9px] font-bold leading-[1.15] tracking-[0.12em] uppercase hover:bg-[#D98A3C] transition-colors duration-300 cursor-pointer"
        >
          <span>PR</span>
          <span>EV</span>
        </button>

        {/* Center Block: Header aligned over Portrait + Quote */}
        <div className="flex-1 max-w-[780px] mx-auto">
          {/* Header Block */}
          <div className="mb-8">
            <h2 className="font-display uppercase text-2xl sm:text-3xl lg:text-[34px] leading-[1.15] tracking-[0.02em] text-[#EAE8E3] mb-3">
              {HEADER_LINES.map((line) => (
                <span key={line} className="line-mask block overflow-hidden">
                  <span className="testimonials-line-inner line-inner block will-change-transform">
                    {line}
                  </span>
                </span>
              ))}
            </h2>
            <p className="font-sans text-[11px] leading-[1.45] text-[#8A8D93] max-w-[230px]">
              Deterministic architecture, sub-90ms latency, and uncompromised visual craft.
            </p>
          </div>

          {/* Slide Content: Vertical Portrait Left + Condensed Uppercase Quote Right */}
          <div
            ref={slideContentRef}
            className="flex flex-col md:flex-row items-start md:items-center gap-8 lg:gap-10"
          >
            {/* Vertical Portrait + 2-Line Caption Below */}
            <div className="shrink-0 w-[220px] sm:w-[240px]">
              <div className="relative w-[220px] sm:w-[240px] h-[270px] sm:h-[290px] overflow-hidden bg-[#131518]">
                <Image
                  key={slide.image}
                  src={slide.image}
                  alt={slide.captionLine1}
                  fill
                  sizes="240px"
                  className="object-cover grayscale contrast-[1.15] brightness-[0.88]"
                />
              </div>
              <div className="mt-3 font-sans text-[10px] leading-[1.4] text-[#8A8D93]">
                <div>{slide.captionLine1}</div>
                <div>{slide.captionLine2}</div>
              </div>
            </div>

            {/* Condensed Uppercase Quote on Right */}
            <blockquote className="font-display uppercase text-lg sm:text-xl lg:text-[23px] leading-[1.18] tracking-[0.02em] text-[#EAE8E3] max-w-[420px]">
              {slide.quote}
            </blockquote>
          </div>
        </div>

        {/* Far Right Compact NE / XT Button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonial"
          className="shrink-0 w-9 h-11 bg-[#EAE8E3] text-[#0B0C0E] flex flex-col items-center justify-center font-mono text-[9px] font-bold leading-[1.15] tracking-[0.12em] uppercase hover:bg-[#D98A3C] transition-colors duration-300 cursor-pointer"
        >
          <span>NE</span>
          <span>XT</span>
        </button>
      </div>
    </section>
  );
}
