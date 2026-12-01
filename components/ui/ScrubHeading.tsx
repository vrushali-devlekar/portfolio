"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrubHeadingProps {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export default function ScrubHeading({
  lines,
  className = "",
  as: Tag = "h2",
}: ScrubHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>(".scrub-word");
      if (!words.length) return;

      gsap.fromTo(
        words,
        { color: "#4E5157" },
        {
          color: "#EAE8E3",
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "top 28%",
            scrub: true,
          },
        }
      );
    }, headingRef);

    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={headingRef} className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <span key={`${line}-${lineIdx}`} className="block">
            {words.map((word, wordIdx) => (
              <span
                key={`${word}-${wordIdx}`}
                className="scrub-word inline-block text-[#4E5157] will-change-[color]"
              >
                {word}
                {wordIdx < words.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
