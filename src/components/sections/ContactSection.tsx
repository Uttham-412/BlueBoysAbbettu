"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Container } from "../layout/Container";
import { CONTACT_DATA } from "@/data/contact";
import { ScrollLightBloom } from "@/components/effects/ScrollLightBloom";

export const ContactSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const data = CONTACT_DATA;

  return (
    <section id="contact" className="relative w-full py-16 sm:py-24 md:py-28 bg-gradient-to-b from-[#030408]/40 via-[#030408]/65 to-[#030408]/90 backdrop-blur-[2px] overflow-hidden text-white">
      <ScrollLightBloom>
        <Container size="wide" className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6">

          {/* 1. OFFICIAL LOGO */}
          <div
            className={`transition-all duration-700 motion-reduce:transition-opacity motion-reduce:transform-none ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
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
            className={`transition-all duration-700 delay-100 motion-reduce:transition-opacity motion-reduce:transform-none ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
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

          {/* 3. ELEGANT CONTACT CLUSTER (INSTAGRAM | CALL | LOCATION) */}
          <div
            className={`transition-all duration-700 delay-200 motion-reduce:transition-opacity motion-reduce:transform-none ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              } flex flex-col lg:flex-row items-stretch justify-center gap-3 sm:gap-4 my-8 sm:my-10 w-full max-w-4xl mx-auto`}
          >
            {/* Instagram Contact Item */}
            <a
              href="https://www.instagram.com/blue_boys_abbettu_official/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 px-5 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-blue-600/15 hover:border-blue-500/40 transition-all duration-300 transform hover:scale-[1.02] focus-ring"
              aria-label="Visit official Instagram account @blue_boys_abbettu_official"
            >
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#F59E0B] group-hover:text-blue-400 group-hover:border-blue-500/30 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="font-mono text-[10px] uppercase tracking-wider text-content-muted">Instagram</span>
                <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-[#3B82F6] transition-colors">
                  @blue_boys_abbettu_official
                </span>
              </div>
            </a>

            {/* Phone Contact Item */}
            <div className="flex items-center gap-3.5 px-5 py-3.5 rounded-xl border border-white/10 bg-white/[0.03]">
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#F59E0B]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="font-mono text-[10px] uppercase tracking-wider text-content-muted">Phone Contact</span>
                <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-white">
                  <a href="tel:+918296834354" className="hover:text-[#3B82F6] transition-colors focus-ring">
                    82968 34354
                  </a>
                  <span className="text-white/30">•</span>
                  <a href="tel:+919482402608" className="hover:text-[#3B82F6] transition-colors focus-ring">
                    94824 02608
                  </a>
                </div>
              </div>
            </div>

            {/* Location Contact Item */}
            <a
              href="https://maps.app.goo.gl/WrBYZ2PcR6wxbinP8?g_st=ac"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 px-5 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-blue-600/15 hover:border-blue-500/40 transition-all duration-300 transform hover:scale-[1.02] focus-ring"
              aria-label="Open location in Google Maps: Abbetu, Mangalore, Karnataka, India"
            >
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#F59E0B] group-hover:text-blue-400 group-hover:border-blue-500/30 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="font-mono text-[10px] uppercase tracking-wider text-content-muted">Location</span>
                <span className="font-mono text-xs sm:text-sm font-semibold text-white group-hover:text-[#3B82F6] transition-colors">
                  Abbetu, Mangalore, Karnataka, India
                </span>
              </div>
            </a>
          </div>

          {/* 4. FINAL STATEMENT */}
          <div
            className={`transition-all duration-700 delay-300 motion-reduce:transition-opacity motion-reduce:transform-none ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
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
            className={`w-full border-t border-white/[0.08] pt-8 pb-4 mt-8 sm:mt-12 transition-all duration-700 delay-400 motion-reduce:transition-opacity motion-reduce:transform-none ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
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
      </ScrollLightBloom>
    </section>
  );
};
