"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Container } from "../layout/Container";
import { CONTACT_DATA } from "@/data/contact";

export const ContactSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const data = CONTACT_DATA;

  // Filter non-empty social links so empty configuration strings don't create broken links
  const socialItems = [
    { key: "instagram", label: "Instagram", href: data.socialLinks.instagram },
    { key: "whatsapp", label: "WhatsApp", href: data.socialLinks.whatsapp },
    { key: "email", label: "Email", href: data.socialLinks.email ? `mailto:${data.socialLinks.email}` : "" },
  ].filter((item) => item.href && item.href.trim().length > 0);

  return (
    <section id="contact" className="relative w-full py-16 sm:py-24 md:py-28 bg-[#030408] overflow-hidden text-white">
      {/* Subtle Royal Blue Atmospheric Glow Behind Central Content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />

      <Container size="wide" className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6">
        {/* 1. OFFICIAL LOGO */}
        <div
          className={`transition-all duration-700 motion-reduce:transition-opacity motion-reduce:transform-none ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          } mb-6 sm:mb-8`}
        >
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mx-auto">
            <Image
              src="/assets/brand/logo/blue-boys-logo-transparent.png"
              alt="Official Blue Boys Abbettu Logo"
              fill
              sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 128px"
              className="object-contain drop-shadow-[0_0_25px_rgba(59,130,246,0.15)]"
              priority
            />
          </div>
        </div>

        {/* 2. SECTION INTRO (LABEL + HEADING + SUPPORTING TEXT) */}
        <div
          className={`transition-all duration-700 delay-100 motion-reduce:transition-opacity motion-reduce:transform-none ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          } max-w-2xl mx-auto flex flex-col items-center`}
        >
          {/* Small Label */}
          <span className="font-mono text-xs uppercase tracking-cinematic text-[#F59E0B] font-semibold mb-3">
            {data.label}
          </span>

          {/* Main Heading */}
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-white uppercase">
            {data.title}
          </h2>

          {/* Supporting Text */}
          <p className="font-sans text-sm sm:text-base text-content-secondary mt-4 font-light max-w-md text-balance leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* 3. SOCIAL LINKS (IF CONFIGURED) */}
        {socialItems.length > 0 && (
          <div
            className={`transition-all duration-700 delay-200 motion-reduce:transition-opacity motion-reduce:transform-none ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            } flex flex-wrap items-center justify-center gap-3 sm:gap-4 my-8 sm:my-10`}
          >
            {socialItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target={item.key === "email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-blue-600/20 hover:border-blue-500/50 font-mono text-xs uppercase tracking-widest text-content-primary hover:text-white transition-all duration-300 focus-ring"
                aria-label={`Connect via ${item.label}`}
              >
                [ {item.label} ]
              </a>
            ))}
          </div>
        )}

        {/* 4. FINAL STATEMENT */}
        <div
          className={`transition-all duration-700 delay-300 motion-reduce:transition-opacity motion-reduce:transform-none ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          } flex flex-col items-center justify-center gap-1 sm:gap-2 my-10 sm:my-14`}
        >
          <span className="font-display font-black text-2xl sm:text-3xl md:text-4xl tracking-tight text-white uppercase">
            {data.finalStatement.line1}
          </span>
          <span className="font-display font-black text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#3B82F6] uppercase">
            {data.finalStatement.line2}
          </span>
          <span className="font-display font-black text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#F59E0B] uppercase">
            {data.finalStatement.line3}
          </span>
        </div>

        {/* 5. FOOTER */}
        <footer
          className={`w-full border-t border-white/[0.08] pt-8 pb-4 mt-8 sm:mt-12 transition-all duration-700 delay-400 motion-reduce:transition-opacity motion-reduce:transform-none ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-content-muted text-center sm:text-left">
            <span className="font-semibold text-white/80 uppercase tracking-wider">
              {data.footer.brand}
            </span>
            <span className="text-content-muted">{data.footer.copyright}</span>
            <span className="text-content-muted uppercase tracking-wider">
              {data.footer.location}
            </span>
          </div>
        </footer>
      </Container>
    </section>
  );
};
