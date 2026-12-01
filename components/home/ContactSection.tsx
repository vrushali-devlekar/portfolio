"use client";

import { useState, FormEvent } from "react";
import ScrubHeading from "@/components/ui/ScrubHeading";

const CONTACT_LINES = [
  "LET'S BUILD SOMETHING",
  "EXCEPTIONAL TOGETHER.",
];

export default function ContactSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
    const subject = encodeURIComponent("Portfolio Inquiry — Vrushali Devlekar");
    const body = encodeURIComponent(`From: ${email}\n\n${message}`);
    window.location.href = `mailto:vdevlekar81@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative bg-[#071411] text-[#EAE8E3] py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Subcopy */}
        <div className="lg:col-span-6">
          <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8D93] mb-4">
            06 // INITIATE COLLABORATION
          </span>
          <ScrubHeading
            lines={CONTACT_LINES}
            className="heading-editorial mb-6"
          />
          <p className="font-sans text-base text-[#8A8D93] max-w-lg leading-relaxed">
            Available for select full-stack architecture, creative WebGL development, and technical collaborations.
          </p>
        </div>

        {/* Right Column: Minimalist Contact Form */}
        <div className="lg:col-span-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="contact-email" className="sr-only">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Your Email"
                className="w-full bg-[#131518] border border-[rgba(234,232,227,0.12)] px-4 py-4 font-mono text-xs text-[#EAE8E3] placeholder:text-[#4E5157] focus:outline-none focus:border-[#D98A3C] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Your Message *"
                className="w-full bg-[#131518] border border-[rgba(234,232,227,0.12)] px-4 py-4 font-mono text-xs text-[#EAE8E3] placeholder:text-[#4E5157] focus:outline-none focus:border-[#D98A3C] transition-colors resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              {submitted ? (
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D98A3C]">
                  DISPATCHED // OPENING MAIL CLIENT
                </span>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A8D93]">
                  RESPONSE &lt; 24H
                </span>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#EAE8E3] text-[#0B0C0E] border border-[#EAE8E3] font-mono text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#D98A3C] hover:border-[#D98A3C] transition-colors duration-300 ease-editorial cursor-pointer"
              >
                <span>CONTACT ME</span>
                <span>→</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
