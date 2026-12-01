"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

export default function Footer() {
  const pathname = usePathname();
  const lenis = useLenis();
  const isHome = pathname === "/";

  const handleScrollLink = (e: React.MouseEvent, id: string) => {
    if (isHome) {
      e.preventDefault();
      const el = document.getElementById(id);
      if (lenis && el) {
        lenis.scrollTo(el, { offset: -64, duration: 1.2 });
      } else if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="w-full bg-[#0B0C0E] text-[#EAE8E3] pt-16 pb-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* 3 Clean Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-14 border-b border-[rgba(234,232,227,0.12)]">
          {/* Column 1: Navigation */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8D93] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 font-sans text-sm font-medium">
              <li>
                <Link
                  href="/#home"
                  onClick={(e) => handleScrollLink(e, "home")}
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  onClick={(e) => handleScrollLink(e, "projects")}
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  onClick={(e) => handleScrollLink(e, "services")}
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#lab"
                  onClick={(e) => handleScrollLink(e, "lab")}
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  Lab
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Open Source */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8D93] mb-5">
              Open Source
            </h3>
            <ul className="space-y-3 font-sans text-sm font-medium">
              <li>
                <a
                  href="https://github.com/vrushali-devlekar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  OpenSourceHub
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/vrushali-devlekar/env-guard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  env-guard
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Social */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8D93] mb-5">
              Social
            </h3>
            <ul className="space-y-3 font-sans text-sm font-medium">
              <li>
                <a
                  href="https://www.linkedin.com/in/vrushali-devlekar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/vrushali_i"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D98A3C] transition-colors"
                >
                  X / Twitter
                </a>
              </li>
              <li>
                <a
                  href="mailto:vdevlekar81@gmail.com"
                  className="font-mono text-xs sm:text-sm hover:text-[#D98A3C] transition-colors"
                >
                  vdevlekar81@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A8D93]">
          <span className="text-[#EAE8E3] font-medium">
            VRUSHALI DEVLEKAR &copy; 2026
          </span>
          <span>ALL RIGHTS RESERVED</span>
        </div>
      </div>
    </footer>
  );
}
