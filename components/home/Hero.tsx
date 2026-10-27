"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Instagram,
  Check,
} from "lucide-react";
import XIcon from "@/components/ui/XIcon";

export default function Hero() {
  const [currentTime, setCurrentTime] = useState({
    day: "Sunday",
    dateTime: "17:06 · 27 June 2026",
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      const day = days[now.getDay()];
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const dateNum = now.getDate();
      const month = months[now.getMonth()];
      const year = now.getFullYear();

      setCurrentTime({
        day,
        dateTime: `${hours}:${minutes} · ${dateNum} ${month} ${year}`,
      });
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance animation for portrait
      gsap.fromTo(
        ".hero-center-visual",
        { opacity: 0, scale: 0.98, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "power3.out" },
      );

      // 2. Entrance for top bar
      gsap.fromTo(
        ".hero-top-nav",
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      );

      // 3. Entrance for editorial left title
      gsap.fromTo(
        ".hero-title-anim",
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.15 },
      );

      // 4. Entrance for cards
      gsap.fromTo(
        ".hero-card-anim",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
          delay: 0.3,
        },
      );
    });

    return () => ctx.revert();
  }, []);


  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between pt-5 sm:pt-6 pb-6 sm:pb-8 px-5 sm:px-8 lg:px-12 overflow-hidden text-[#111114] select-none bg-[#EAEAEB]"
    >
      {/* ─── STUDIO CANVAS BACKGROUND & VIGNETTE ─── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft radial studio lighting spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,_#F8F8F9_0%,_#ECECEE_55%,_#E1E1E4_100%)]" />
        {/* Subtle tactile grain filter */}
        <div
          className="absolute inset-0 opacity-[0.025] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* ─── 1. TOP NAVIGATION / HEADER (PILL ON LEFT, TIME & CONTACT ON RIGHT) ─── */}
      <header className="hero-top-nav relative z-30 max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Left Segmented Pill Menu */}
        <nav
          aria-label="Main Navigation"
          className="bg-white/95 backdrop-blur-md border border-black/[0.08] p-1 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex items-center gap-0.5 sm:gap-1"
        >
          <Link
            href="/#home"
            className="bg-[#141416] text-white px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-semibold shadow-xs transition-all"
          >
            Home
          </Link>
          <Link
            href="/#about"
            className="text-neutral-600 hover:text-black px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-medium transition-colors"
          >
            Studio
          </Link>
          <Link
            href="/projects"
            className="text-neutral-600 hover:text-black px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-medium transition-colors"
          >
            Works
          </Link>
          <Link
            href="/#services"
            className="text-neutral-600 hover:text-black px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-medium transition-colors hidden xs:inline-block"
          >
            Blog
          </Link>
        </nav>

        {/* Right Info: Live Time/Date & Contact Button */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="text-right hidden sm:flex flex-col justify-center leading-tight">
            <span className="text-xs font-semibold text-neutral-800 font-sans">
              {currentTime.day}
            </span>
            <span className="text-[11px] font-mono text-neutral-500 tracking-tight">
              {currentTime.dateTime}
            </span>
          </div>

          <Link
            href="/contact"
            className="bg-[#121214] hover:bg-black text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md hover:shadow-lg active:scale-95 transition-all group"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </header>

      {/* ─── 2. CENTERPIECE SILHOUETTE PORTRAIT ─── */}
      <div className="hero-center-visual absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
        <div className="relative w-full max-w-[460px] sm:max-w-[540px] md:max-w-[620px] lg:max-w-[680px] h-[82vh] sm:h-[88vh] max-h-[880px] flex items-center justify-center pt-10 sm:pt-14">
          <img
            src="/vrushali-cutout.png"
            alt="Vrushali Devlekar"
            className="w-full h-full object-contain object-bottom grayscale contrast-125 select-none opacity-95"
          />

          {/* Torso bottom soft dissolve into canvas */}
          <div className="absolute inset-x-0 bottom-0 h-36 sm:h-44 bg-gradient-to-t from-[#EAEAEB] via-[#EAEAEB]/70 to-transparent pointer-events-none z-10" />
        </div>
      </div>

      {/* ─── 3. SPLIT EDITORIAL FOREGROUND CONTENT (LEFT & RIGHT COLUMNS) ─── */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start my-auto pt-6 sm:pt-8 pb-4">
        {/* LEFT COLUMN: PURE DESIGN / ABOUT / 400+ STAT CARD */}
        <div className="lg:col-span-6 flex flex-col items-start justify-between min-h-[480px]">
          {/* Main Huge Display Title */}
          <div className="hero-title-anim space-y-0 select-none">
            <div className="flex items-start gap-3">
              <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] xl:text-[6.2rem] font-bold tracking-tight text-[#0D0D11] leading-[0.88] uppercase">
                PURE
              </h1>
              <span className="font-mono text-xs sm:text-sm font-semibold text-neutral-500 mt-1 sm:mt-2">
                (&apos;22)
              </span>
            </div>
            <div className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] xl:text-[6.2rem] font-bold tracking-tight text-[#0D0D11] leading-[0.88] uppercase">
              DESIGN
            </div>

            {/* Monospace Eyebrow Tag */}
            <div className="flex items-center gap-2 mt-6 sm:mt-8 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-neutral-900" />
              <span className="font-mono text-xs font-bold text-neutral-800 uppercase tracking-widest">
                (ABOUT)
              </span>
            </div>

            {/* Description Subtitle */}
            <p className="text-xs sm:text-sm text-neutral-600 max-w-xs sm:max-w-sm leading-relaxed font-sans mb-3">
              Building stunning website that every shot drives income fowards.
            </p>
          </div>

          {/* Bottom-Left Dual Stats Card Container */}
          <div className="hero-card-anim bg-[#D6D6DC]/70 backdrop-blur-md border border-neutral-300/80 p-2 sm:p-2.5 rounded-2xl flex flex-col sm:flex-row gap-2.5 shadow-sm mt-8 sm:mt-10">
            {/* Sub-Card 1: 400+ Trusted Partner */}
            <div className="bg-[#17171A] text-white rounded-xl p-3.5 w-full sm:w-44 flex flex-col justify-between min-h-[142px] shadow-md border border-white/5">
              <div>
                <span className="text-2xl font-black font-sans tracking-tight block text-white leading-none">
                  400+
                </span>
                <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-wider block mt-1">
                  Trusted Partner
                </span>
              </div>

              {/* Brand logos 2x2 micro-grid */}
              <div className="grid grid-cols-2 gap-1.5 py-2 opacity-75 font-mono text-[9px] text-neutral-300">
                <span>✦ React</span>
                <span>● Next</span>
                <span>◆ TS</span>
                <span>▲ Node</span>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Verified Deliveries</span>
              </div>
            </div>

            {/* Sub-Card 2: Photo cutout with 230+ projects */}
            <div className="bg-[#121214] text-white rounded-xl p-3.5 w-full sm:w-44 relative overflow-hidden flex flex-col justify-between min-h-[142px] shadow-md border border-white/5 group">
              {/* Silhouette background image */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/port-1.webp"
                  alt="Portfolio preview"
                  className="w-full h-full object-cover object-center grayscale contrast-125 opacity-40 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-[#121214]/60 to-transparent" />
              </div>

              <div className="relative z-10">
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider block">
                  Kinsta Partner
                </span>
              </div>

              <div className="relative z-10 text-right">
                <span className="text-2xl font-black font-sans tracking-tight block text-white leading-none">
                  230+
                </span>
                <span className="text-[9px] text-neutral-300 font-sans leading-tight block mt-1">
                  Projects successfully launched worldwide
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: TRUE GROWTH BADGE / AVAILABILITY / Q INDUSTRIAL PROJECT CARD */}
        <div className="lg:col-span-6 flex flex-col items-end justify-between min-h-[520px]">
          {/* Top-Right Badge: True Growth */}
          <div className="hero-card-anim flex flex-col items-end space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md border border-neutral-300/80 px-4 py-1.5 sm:py-2 rounded-full shadow-xs">
              <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </div>
              <span className="text-xs font-semibold text-neutral-900 font-sans tracking-tight">
                True Growth
              </span>
            </div>

            {/* Availability status note */}
            <div className="text-right space-y-0.5">
              <p className="text-xs text-neutral-500 font-medium font-sans">
                We&apos;re available
              </p>
              <div className="flex items-center justify-end gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-neutral-900 font-sans">
                  for you
                </span>
              </div>
            </div>
          </div>

          {/* Bottom-Right Featured Project Card (Q Industrial 2025) */}
          <div className="hero-card-anim flex flex-col items-end mt-auto space-y-3">
            <div className="bg-[#DCDCE0]/80 backdrop-blur-md border border-neutral-300/80 p-3 sm:p-3.5 rounded-2xl w-full sm:w-80 md:w-84 shadow-sm flex flex-col justify-between">
              {/* Header row */}
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
                    Out Now
                  </span>
                  <span className="font-headline font-bold text-sm sm:text-base text-neutral-900 tracking-tight">
                    Q Industrial
                  </span>
                </div>
                <span className="bg-[#121214] text-white text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md">
                  2025
                </span>
              </div>

              {/* Action Project Visual with Progress Line & Circular Arrow Button */}
              <div className="relative w-full h-32 sm:h-36 rounded-xl overflow-hidden bg-neutral-900 group">
                <img
                  src="/studio-orbit.jpg"
                  alt="Industrial Project Preview"
                  className="w-full h-full object-cover grayscale contrast-125 opacity-90 group-hover:scale-105 transition-transform duration-500"
                />

                {/* Ambient dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                {/* Bottom left progress line */}
                <div className="absolute bottom-4 left-4 right-16 h-0.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-white rounded-full" />
                </div>

                {/* Circular Glassmorphic Action Button */}
                <Link
                  href="/projects"
                  aria-label="View Projects"
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/25 hover:bg-white/45 backdrop-blur-md border border-white/40 text-white flex items-center justify-center transition-all active:scale-95 group/btn shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Minimal Social Dock with Lucide Vector Icons */}
            <div className="bg-white/80 backdrop-blur-md border border-neutral-300/80 rounded-full px-4 py-1.5 flex items-center gap-4 text-neutral-600 shadow-xs">
              <a
                href="https://github.com/vrushali-devlekar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hover:text-black transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://x.com/vrushali_i"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter) Profile"
                className="hover:text-black transition-colors"
              >
                <XIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/vrushali-devlekar/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="hover:text-black transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.instagram.com/vrushu.fr/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="hover:text-black transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
