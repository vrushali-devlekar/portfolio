"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { SHOWCASE_PROJECTS, ShowcaseProject } from "@/lib/projectsData";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ErrorBoundary from "@/components/common/ErrorBoundary";

const FILTERS: Array<Exclude<ShowcaseProject["filterGroup"], "ALL">> = [
  "FULL-STACK",
  "SYSTEMS & CLI",
  "UI & CREATIVE",
];

export default function ProjectShowcase() {
  const [activeFilter, setActiveFilter] =
    useState<Exclude<ShowcaseProject["filterGroup"], "ALL">>("FULL-STACK");
  const [selectedProject, setSelectedProject] =
    useState<ShowcaseProject | null>(null);

  const pageRef = useRef<HTMLDivElement>(null);

  const filteredProjects = SHOWCASE_PROJECTS.filter(
    (p) => p.filterGroup === activeFilter
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-page-line",
        { yPercent: 100 },
        { yPercent: 0, duration: 0.85, stagger: 0.08, ease: "power4.out" }
      );
      gsap.fromTo(
        ".project-archive-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [activeFilter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <ErrorBoundary>
      <SmoothScroll>
        <Navbar />
        <main
          ref={pageRef}
          className="min-h-screen bg-[#0B0C0E] text-[#EAE8E3] pt-28 pb-24 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-[1440px] mx-auto">
            {/* Editorial Header */}
            <div className="pb-12 mb-12 border-b border-[rgba(234,232,227,0.12)] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div>
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8D93] mb-4">
                  <Link href="/" className="hover:text-[#D98A3C] transition-colors">
                    HOME
                  </Link>
                  <span>/</span>
                  <span className="text-[#D98A3C]">PROJECT ARCHIVE (10)</span>
                </div>

                <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[64px] text-[#EAE8E3]">
                  <span className="block overflow-hidden">
                    <span className="project-page-line block">
                      SELECTED SYSTEMS &amp;
                    </span>
                  </span>
                  <span className="block overflow-hidden">
                    <span className="project-page-line block">
                      PRODUCTION BUILDS.
                    </span>
                  </span>
                </h1>
              </div>

              <p className="font-sans text-sm sm:text-base text-[#8A8D93] max-w-md leading-relaxed">
                Complete showcase of full-stack platforms, developer CLI tooling,
                cloud pipelines, and kinetic web experiences engineered from the ground up.
              </p>
            </div>

            {/* Category Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
              <div className="flex flex-wrap gap-2">
                {FILTERS.map((filter) => {
                  const active = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] border transition-colors duration-300 ease-editorial cursor-pointer ${
                        active
                          ? "bg-[#EAE8E3] text-[#0B0C0E] border-[#EAE8E3]"
                          : "bg-[#131518] text-[#8A8D93] border-[rgba(234,232,227,0.12)] hover:text-[#EAE8E3] hover:border-[rgba(234,232,227,0.3)]"
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A8D93]">
                SHOWING {String(filteredProjects.length).padStart(2, "0")}
              </span>
            </div>

            {/* 2-Column Editorial Project Grid (Same Card Design as Landing Page) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="project-archive-card group relative h-[420px] sm:h-[460px] bg-[#131518] text-[#EAE8E3] overflow-hidden cursor-pointer shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                >
                  {/* Full-Bleed Dark/Moody Visual Preview */}
                  <div className="absolute inset-0">
                    <Image
                      src={project.image}
                      alt={`${project.name} — ${project.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover grayscale contrast-[1.18] brightness-[0.45] group-hover:scale-[1.03] group-hover:brightness-[0.55] transition-all duration-700 ease-editorial"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(19,21,24,0.45) 0%, rgba(19,21,24,0.2) 45%, rgba(19,21,24,0.88) 100%)",
                      }}
                    />
                  </div>

                  {/* Card Content Overlay (Exact Landing Page Card Layout) */}
                  <div className="relative z-10 h-full p-7 sm:p-10 flex flex-col justify-between">
                    {/* Top Bar: Bold Condensed Project Name Left & Date/Metric Right */}
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-display uppercase text-xl sm:text-2xl tracking-[0.05em] text-[#EAE8E3]">
                        {project.name}
                      </span>
                      <span className="font-display uppercase text-lg sm:text-xl tracking-[0.04em] text-[#EAE8E3]">
                        {project.badge}
                      </span>
                    </div>

                    {/* Bottom-Left: Condensed Uppercase Title + Outlined Tag Pill */}
                    <div className="max-w-lg">
                      <h2 className="font-display uppercase text-2xl sm:text-3xl tracking-[0.02em] text-[#EAE8E3] mb-5">
                        {project.title}
                      </h2>

                      <span className="inline-block px-3.5 py-1.5 border border-[rgba(234,232,227,0.45)] font-sans text-[11px] tracking-wide text-[#EAE8E3]">
                        {project.pill}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Interactive Architecture Inspection Modal */}
          {selectedProject && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.name} project details`}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 bg-[#0B0C0E]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl bg-[#131518] border border-[rgba(234,232,227,0.2)] text-[#EAE8E3] shadow-[0_32px_80px_rgba(0,0,0,0.8)] overflow-hidden"
              >
                <div className="relative h-52 sm:h-64 bg-[#0B0C0E] border-b border-[rgba(234,232,227,0.12)]">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    fill
                    sizes="768px"
                    className="object-cover grayscale contrast-[1.15] brightness-[0.55]"
                  />
                  <div className="relative z-10 h-full p-6 flex flex-col justify-between bg-gradient-to-t from-[#131518] via-transparent to-[#0B0C0E]/70">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D98A3C]">
                        {selectedProject.index} {"//"} {selectedProject.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="px-3 py-1.5 border border-[rgba(234,232,227,0.25)] bg-[#0B0C0E]/80 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EAE8E3] hover:border-[#D98A3C] hover:text-[#D98A3C] transition-colors cursor-pointer"
                      >
                        CLOSE [ESC]
                      </button>
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8D93] mb-1">
                        {selectedProject.name}
                      </p>
                      <h3 className="font-editorial text-2xl sm:text-4xl text-[#EAE8E3]">
                        {selectedProject.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <p className="font-sans text-sm sm:text-base text-[#EAE8E3]/90 leading-relaxed">
                    {selectedProject.summary}
                  </p>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8D93] mb-3">
                      KEY ENGINEERING HIGHLIGHTS
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 font-sans text-sm text-[#EAE8E3]/85"
                        >
                          <span className="font-mono text-[#D98A3C] mt-0.5">→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[rgba(234,232,227,0.12)] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 border border-[rgba(234,232,227,0.15)] bg-[#0B0C0E] font-mono text-[10px] uppercase tracking-[0.14em] text-[#EAE8E3]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/#contact"
                      onClick={() => setSelectedProject(null)}
                      className="px-5 py-2.5 bg-[#EAE8E3] text-[#0B0C0E] font-mono text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-[#D98A3C] transition-colors"
                    >
                      DISCUSS SIMILAR BUILD →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
        <Footer />
      </SmoothScroll>
    </ErrorBoundary>
  );
}
