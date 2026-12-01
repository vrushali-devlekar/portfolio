"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

const NAV_LINKS = [
  { href: "/#home", id: "home", label: "HOME" },
  { href: "/projects", id: "projects", label: "PROJECTS" },
  { href: "/#services", id: "services", label: "SERVICES" },
  { href: "/#lab", id: "lab", label: "LAB" },
];

export default function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  const handleNavClick = (e: React.MouseEvent, targetId: string) => {
    setMobileOpen(false);
    if (isHome) {
      e.preventDefault();
      const el = document.getElementById(targetId);
      if (lenis && el) {
        lenis.scrollTo(el, { offset: -64, duration: 1.2 });
      } else if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = ["home", "about", "projects", "services", "lab", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[rgba(11,12,14,0.85)] backdrop-blur-[12px] border-b border-[rgba(234,232,227,0.1)]">
        <div className="max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Left: Wordmark + Left-Aligned Nav Links */}
          <div className="flex items-center gap-10 lg:gap-14">
            <Link
              href="/#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="font-display text-2xl sm:text-[26px] tracking-tight uppercase text-[#EAE8E3] leading-none hover:opacity-75 transition-opacity"
            >
              VRUSHALI
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  (isHome && activeSection === link.id) ||
                  (!isHome && link.id === "projects" && pathname.startsWith("/project"));

                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith("/#")) {
                        handleNavClick(e, link.id);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className={`font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                      isActive
                        ? "text-[#EAE8E3]"
                        : "text-[#8A8D93] hover:text-[#EAE8E3]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action: Widely Tracked Contact */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="hidden sm:inline-flex items-center font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#EAE8E3] hover:text-[#D98A3C] transition-colors duration-300"
            >
              CONTACT
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden w-9 h-9 border border-[rgba(234,232,227,0.12)] flex flex-col items-center justify-center gap-1.5 text-[#EAE8E3]"
            >
              <span
                className={`block w-4 h-[1.5px] bg-[#EAE8E3] transition-transform duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""
                }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-[#EAE8E3] transition-transform duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#0B0C0E] text-[#EAE8E3] pt-24 px-6 pb-10 flex flex-col justify-between md:hidden">
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link, idx) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith("/#")) {
                    handleNavClick(e, link.id);
                  } else {
                    setMobileOpen(false);
                  }
                }}
                className="font-display text-5xl uppercase tracking-tight leading-[0.95] border-b border-[rgba(234,232,227,0.12)] pb-4 flex items-baseline justify-between"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[#8A8D93]">0{idx + 1}</span>
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="font-display text-5xl uppercase tracking-tight leading-[0.95] border-b border-[rgba(234,232,227,0.12)] pb-4 flex items-baseline justify-between"
            >
              <span>CONTACT</span>
              <span className="font-mono text-xs text-[#D98A3C]">05</span>
            </Link>
          </nav>

          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#8A8D93]">
            <span>VRUSHALI DEVLEKAR</span>
            <span>MUMBAI // 2026</span>
          </div>
        </div>
      )}
    </>
  );
}
