"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Container } from "../layout/Container";
import { MEMORIES_CONFIG, MEMORIES_DATA } from "@/data/memories";
import { PhotoLightbox } from "./PhotoLightbox";
import { ScrollLightBloom } from "@/components/effects/ScrollLightBloom";
import { CinematicImageReveal } from "@/components/effects/CinematicImageReveal";
import { cn } from "@/lib/utils";

export const AchievementsSection: React.FC = () => {
  const [isArchiveOpen, setIsArchiveOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isOpening, setIsOpening] = useState<boolean>(false);

  const config = MEMORIES_CONFIG;
  const memories = MEMORIES_DATA;

  // Handle Archive Opening Vault Animation Sequence
  const handleOpenArchive = () => {
    setIsOpening(true);
    setTimeout(() => {
      setIsArchiveOpen(true);
      setIsOpening(false);
    }, 700);
  };

  const handleCloseArchive = () => {
    setIsArchiveOpen(false);
  };

  return (
    <section
      id="achievements"
      className="relative w-full py-20 sm:py-28 bg-[#030408]/40 backdrop-blur-[2px] overflow-hidden text-white transition-colors duration-700 select-none"
    >
      <ScrollLightBloom>
        <Container size="wide" className="relative z-10">
          {/* =================================================== */}
          {/* 1. INITIAL CLOSED STATE — THE ARCHIVE INVITATION */}
          {/* =================================================== */}
          {!isArchiveOpen && (
            <div
              className={cn(
                "flex flex-col items-center text-center max-w-4xl mx-auto transition-all duration-700 ease-out motion-reduce:transition-opacity motion-reduce:transform-none",
                isOpening ? "scale-105 opacity-0 blur-sm" : "scale-100 opacity-100"
              )}
            >
              {/* Section Header Opening */}
              <span className="font-mono text-xs uppercase tracking-cinematic text-[#F59E0B] font-semibold mb-3">
                {config.label}
              </span>
              <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white uppercase">
                {config.title}
              </h2>
              <p className="font-sans text-sm sm:text-base text-content-secondary mt-4 font-light max-w-md text-balance">
                {config.supportingText}
              </p>

              {/* Atmospheric Composition Frame */}
              <div className="relative w-full max-w-2xl mt-12 sm:mt-16 py-16 sm:py-20 rounded-restrained-xl border border-white/[0.08] bg-[#050A15]/60 backdrop-blur-md flex flex-col items-center justify-center overflow-hidden shadow-2xl shadow-blue-950/40 group">
                {/* Subtle Central Royal Blue Backlight Bloom */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none transition-all duration-700 group-hover:scale-125 group-hover:bg-blue-600/25" />

                {/* AWARD-QUALITY CINEMATIC ARCHIVE BUTTON */}
                <button
                  type="button"
                  onClick={handleOpenArchive}
                  className="relative z-10 group/btn px-8 sm:px-12 py-4 sm:py-5 rounded-full border border-blue-500/30 bg-[#0A0F1D]/80 hover:bg-blue-600/20 hover:border-blue-400/60 shadow-glow-royal transition-all duration-500 ease-out focus-ring flex items-center gap-3 cursor-pointer"
                  aria-label="Open the Memory Archive"
                >
                  {/* Subtle Light Rail Illumination Line */}
                  <span className="absolute inset-0 rounded-full border border-white/10 group-hover/btn:border-blue-400/40 transition-colors pointer-events-none" />

                  {/* Tiny Gold Accent Dot */}
                  <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />

                  {/* Button Typography */}
                  <span className="font-mono text-xs sm:text-sm font-semibold tracking-[0.2em] text-white uppercase group-hover/btn:text-blue-300 transition-colors">
                    {config.openButtonText}
                  </span>

                  {/* Vault Arrow Accent */}
                  <svg
                    className="w-4 h-4 text-blue-400 transform transition-transform duration-300 group-hover/btn:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* =================================================== */}
          {/* 2. OPEN STATE — FULL-SCREEN EDITORIAL MEMORY ARCHIVE */}
          {/* =================================================== */}
          {isArchiveOpen && (
            <div className="w-full flex flex-col items-center animate-in fade-in duration-700">
              {/* Top Controls Header Bar */}
              <div className="w-full flex items-center justify-between pb-8 mb-10 border-b border-white/[0.08]">
                <div className="flex flex-col text-left">
                  <span className="font-mono text-[10px] sm:text-xs uppercase tracking-cinematic text-[#F59E0B] font-semibold">
                    {config.label}
                  </span>
                  <h3 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-white uppercase tracking-tight mt-0.5">
                    {config.title}
                  </h3>
                </div>

                {/* Minimal Close Archive Button */}
                <button
                  type="button"
                  onClick={handleCloseArchive}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/10 text-white font-mono text-xs uppercase tracking-widest transition-all focus-ring cursor-pointer"
                  aria-label="Close Archive"
                >
                  <span>{config.closeButtonText}</span>
                  <span className="text-[#F59E0B] text-base leading-none">×</span>
                </button>
              </div>

              {/* EDITORIAL GALLERY COMPOSITION GRID (DESKTOP & TABLET) */}
              <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 w-full items-stretch group/gallery">
                {memories.map((memory, index) => {
                  const isLandscape = memory.aspectRatio === "landscape";
                  const isPortrait = memory.aspectRatio === "portrait";
                  const isWide = memory.aspectRatio === "wide";

                  return (
                    <CinematicImageReveal key={memory.id} delayMs={(index % 5) * 70}>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        className={cn(
                          "relative w-full rounded-restrained-lg overflow-hidden border border-white/10 hover:border-blue-400/60 transition-all duration-500 ease-out focus-ring text-left block group/card",
                          isWide
                            ? "h-56 md:h-64 col-span-2"
                            : isPortrait
                            ? "h-64 md:h-80"
                            : isLandscape
                            ? "h-48 md:h-56"
                            : "h-44 md:h-52",
                          "hover:scale-[1.03] hover:z-20 group-hover/gallery:opacity-60 hover:!opacity-100 shadow-xl hover:shadow-blue-950/80"
                        )}
                        aria-label={`Open memory photograph ${index + 1}`}
                      >
                        <Image
                          src={memory.image}
                          alt="Blue Boys Abbettu memory photograph"
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          loading={index < 4 ? "eager" : "lazy"}
                          priority={index < 2}
                          className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
                        />
                        {/* Soft Gradient Mask */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#030408]/60 via-transparent to-transparent pointer-events-none" />

                        {/* Subtle Royal Blue Glow Frame on Hover */}
                        <div className="absolute inset-0 border border-blue-500/0 group-hover/card:border-blue-500/40 rounded-restrained-lg transition-colors pointer-events-none" />
                      </button>
                    </CinematicImageReveal>
                  );
                })}
              </div>

              {/* MOBILE 1-COLUMN EDITORIAL FLOW (390px & 430px) */}
              <div className="flex sm:hidden flex-col gap-5 w-full">
                {memories.map((memory, index) => {
                  const isTall = index % 3 === 0;
                  return (
                    <CinematicImageReveal key={memory.id} delayMs={(index % 3) * 60}>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        className={cn(
                          "relative w-full rounded-restrained-lg overflow-hidden border border-white/10 active:scale-[0.98] transition-all focus-ring text-left block",
                          isTall ? "h-64" : "h-52"
                        )}
                        aria-label={`Open memory photo ${index + 1}`}
                      >
                        <Image
                          src={memory.image}
                          alt="Blue Boys Abbettu memory photograph"
                          fill
                          sizes="100vw"
                          loading={index < 2 ? "eager" : "lazy"}
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#030408]/60 via-transparent to-transparent pointer-events-none" />
                      </button>
                    </CinematicImageReveal>
                  );
                })}
              </div>

              {/* Bottom Return Control Bar */}
              <div className="flex flex-col items-center text-center mt-16 pt-10 border-t border-white/[0.06] w-full">
                <button
                  type="button"
                  onClick={handleCloseArchive}
                  className="font-mono text-xs uppercase tracking-[0.25em] text-content-muted hover:text-white transition-colors cursor-pointer"
                >
                  [ {config.closeButtonText} ]
                </button>
              </div>
            </div>
          )}
        </Container>
      </ScrollLightBloom>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      <PhotoLightbox
        memories={memories}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
};
