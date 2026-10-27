"use client";

import { motion } from "framer-motion";
import { EditorialNumber } from "@/components/ui/EditorialNumber";

interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Full-Stack Web Architecture",
    description:
      "Engineering resilient, type-safe web applications using Next.js App Router, React, and modular backend APIs built for velocity, security, and scalability.",
  },
  {
    number: "02",
    title: "3D & Interactive Experiences",
    description:
      "Crafting fluid 60fps WebGL shaders, Three.js 3D scenes, and tactile kinetic choreographies that elevate brand identity and user engagement.",
  },
  {
    number: "03",
    title: "Cloud & Realtime Systems",
    description:
      "Architecting distributed microservices, sub-millisecond Redis caching layers, WebSockets, and resilient cloud infrastructure.",
  },
  {
    number: "04",
    title: "DevOps & Global Performance",
    description:
      "Hardening production delivery with Docker, automated CI/CD workflows, edge caching strategies, and sub-100ms global TTFB.",
  },
];

export default function Services() {
  return (
    <section
      className="relative bg-[#070709] py-20 sm:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden text-white border-t border-white/5"
      id="services"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] bg-amber-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-[500px] h-[500px] bg-cyan-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-12 border-b border-white/10">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-mono text-xs tracking-widest text-zinc-400 uppercase">
                03 CAPABILITIES &amp; ARCHITECTURE
              </span>
            </div>

            <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight uppercase leading-tight">
              SERVICES &amp; DIGITAL SYSTEMS
            </h2>
          </div>

          <p className="text-sm text-zinc-400 font-sans max-w-md leading-relaxed">
            Synthesizing full-stack engineering reliability, interactive 3D WebGL visuals, and resilient cloud architectures.
          </p>
        </div>

        {/* ─── STAGGERED 2-ROW BENTO GRID (MATCHING REFERENCE DESIGN) ─── */}
        <div className="space-y-6">
          {/* ─── ROW 1: [OFFSET] [01] [PHOTO 1] [02] ─── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* Column 1: Empty on desktop to create the offset */}
            <div className="hidden lg:block pointer-events-none" />

            {/* Card 01 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="bg-white text-neutral-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl min-h-[270px] sm:min-h-[290px] border border-black/5 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="text-neutral-900 group-hover:text-black transition-colors duration-300">
                <EditorialNumber value={SERVICES[0].number} className="h-12 sm:h-14 w-auto" />
              </div>
              <div className="mt-8">
                <h3 className="font-headline font-bold text-base sm:text-lg text-neutral-900 mb-2 leading-snug">
                  {SERVICES[0].title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                  {SERVICES[0].description}
                </p>
              </div>
            </motion.div>

            {/* Photo 1: Neoclassical Architecture Columns */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl min-h-[270px] sm:min-h-[290px] group border border-white/10"
            >
              <img
                src="/services-arch.jpg"
                alt="Architectural Columns and Perspective"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Card 02 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white text-neutral-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl min-h-[270px] sm:min-h-[290px] border border-black/5 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="text-neutral-900 group-hover:text-black transition-colors duration-300">
                <EditorialNumber value={SERVICES[1].number} className="h-12 sm:h-14 w-auto" />
              </div>
              <div className="mt-8">
                <h3 className="font-headline font-bold text-base sm:text-lg text-neutral-900 mb-2 leading-snug">
                  {SERVICES[1].title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                  {SERVICES[1].description}
                </p>
              </div>
            </motion.div>
          </div>

          {/* ─── ROW 2: [03] [PHOTO 2] [04] [OFFSET] ─── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* Card 03 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white text-neutral-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl min-h-[270px] sm:min-h-[290px] border border-black/5 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="text-neutral-900 group-hover:text-black transition-colors duration-300">
                <EditorialNumber value={SERVICES[2].number} className="h-12 sm:h-14 w-auto" />
              </div>
              <div className="mt-8">
                <h3 className="font-headline font-bold text-base sm:text-lg text-neutral-900 mb-2 leading-snug">
                  {SERVICES[2].title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                  {SERVICES[2].description}
                </p>
              </div>
            </motion.div>

            {/* Photo 2: Creative Engineering Team Collaboration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl min-h-[270px] sm:min-h-[290px] group border border-white/10"
            >
              <img
                src="/services-team.jpg"
                alt="Engineering Team Collaborating around Table"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Card 04 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white text-neutral-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl min-h-[270px] sm:min-h-[290px] border border-black/5 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="text-neutral-900 group-hover:text-black transition-colors duration-300">
                <EditorialNumber value={SERVICES[3].number} className="h-12 sm:h-14 w-auto" />
              </div>
              <div className="mt-8">
                <h3 className="font-headline font-bold text-base sm:text-lg text-neutral-900 mb-2 leading-snug">
                  {SERVICES[3].title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                  {SERVICES[3].description}
                </p>
              </div>
            </motion.div>

            {/* Column 4: Empty on desktop to complete the staggered flow */}
            <div className="hidden lg:block pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
