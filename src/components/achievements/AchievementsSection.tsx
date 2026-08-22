"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Container } from "../layout/Container";
import { MEMORIES_DATA, Memory } from "@/data/memories";
import { PhotoLightbox } from "./PhotoLightbox";
import { cn } from "@/lib/utils";

import { ScrollLightBloom } from "@/components/effects/ScrollLightBloom";
import { CinematicImageReveal } from "@/components/effects/CinematicImageReveal";

export const AchievementsSection: React.FC = () => {
  const [featuredIndex, setFeaturedIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const selectorRef = useRef<HTMLDivElement>(null);

  const featuredMemory = MEMORIES_DATA[featuredIndex];

  return (
    <section id="achievements" className="relative w-full py-20 sm:py-28 bg-[#030408]/85 backdrop-blur-[2px] overflow-hidden">
      <ScrollLightBloom>
        <Container size="wide" className="relative z-10">
          {/* Section Intro Header */}
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-cinematic text-[#F59E0B] font-semibold mb-3">
              ACHIEVEMENTS & MEMORIES
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-white uppercase">
              MOMENTS THAT <span className="text-[#3B82F6]">MADE US.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-content-secondary mt-4 font-light max-w-xl text-balance">
              Every moment, every celebration, every memory — captured like moments from our journey together.
            </p>
          </div>

          {/* LARGE FEATURED PHOTOGRAPH SPOTLIGHT WITH CINEMATIC REVEAL */}
          <div className="relative w-full max-w-4xl mx-auto mb-10 sm:mb-14">
            <CinematicImageReveal>
              <div className="relative z-10 w-full h-64 sm:h-96 md:h-[480px] rounded-restrained-xl overflow-hidden border border-blue-500/30 shadow-2xl shadow-blue-950/60 group">
                <Image
                  src={featuredMemory.image}
                  alt={featuredMemory.title || "Featured Blue Boys Abbettu memory photograph"}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  priority
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030408] via-transparent to-transparent pointer-events-none" />

                {/* Click to Expand Lightbox Trigger */}
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full border border-white/20 backdrop-blur-md transition-all duration-200 focus-ring"
                  aria-label="Open full-screen photo viewer"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </button>

                {/* Featured Photo Caption Bar */}
                {(featuredMemory.title || featuredMemory.description) && (
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-restrained-lg bg-[#050A15]/85 border border-white/10 backdrop-blur-md">
                    {featuredMemory.title && (
                      <h3 className="font-display font-bold text-base sm:text-lg text-white uppercase tracking-tight">
                        {featuredMemory.title}
                      </h3>
                    )}
                    {featuredMemory.description && (
                      <p className="font-sans text-xs sm:text-sm text-content-muted mt-1 font-light">
                        {featuredMemory.description}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </CinematicImageReveal>
          </div>

          {/* MOBILE HORIZONTAL SWIPEABLE PHOTO SELECTOR */}
          <div className="block sm:hidden w-full mb-8">
            <span className="font-mono text-[10px] uppercase tracking-wider text-content-muted block mb-2 px-1 text-center">
              SWIPE TO EXPLORE MEMORIES ({featuredIndex + 1} / {MEMORIES_DATA.length})
            </span>
            <div
              ref={selectorRef}
              className="flex items-center gap-3 overflow-x-auto py-2 px-1 no-scrollbar scroll-smooth focus-ring"
            >
              {MEMORIES_DATA.map((memory, index) => {
                const isSelected = index === featuredIndex;
                return (
                  <button
                    key={memory.id}
                    type="button"
                    onClick={() => setFeaturedIndex(index)}
                    className={cn(
                      "relative flex-shrink-0 w-24 h-20 rounded-restrained-md overflow-hidden transition-all duration-300 focus-ring",
                      isSelected
                        ? "ring-2 ring-[#3B82F6] scale-105 shadow-glow-royal"
                        : "opacity-60 hover:opacity-100"
                    )}
                    aria-label={`Select memory photo ${index + 1}`}
                  >
                    <Image
                      src={memory.image}
                      alt={`Memory thumbnail ${index + 1}`}
                      fill
                      sizes="100px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* DOCUMENTARY MEMORY FILM FLOW COMPOSITION GRID (Desktop/Tablet) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
            {MEMORIES_DATA.map((memory, index) => {
              const isSelected = index === featuredIndex;
              // Documentary rhythm: vary card height dynamically for film-flow composition
              const isTall = index % 5 === 0;
              const isWide = index % 7 === 0;

              return (
                <CinematicImageReveal key={memory.id} delayMs={(index % 4) * 80}>
                  <button
                    type="button"
                    onClick={() => setFeaturedIndex(index)}
                    className={cn(
                      "group relative w-full rounded-restrained-lg overflow-hidden border transition-all duration-300 ease-out focus-ring text-left block",
                      isTall
                        ? "h-48 sm:h-64"
                        : isWide
                        ? "h-44 sm:h-56 col-span-2 sm:col-span-2"
                        : "h-40 sm:h-52",
                      isSelected
                        ? "border-[#3B82F6] ring-2 ring-[#3B82F6]/50 shadow-lg shadow-blue-950/60 scale-[1.01]"
                        : "border-white/10 hover:border-white/30 hover:scale-[1.01]"
                    )}
                    aria-label={`Select photo ${index + 1}: ${memory.title || "Blue Boys Abbettu memory"}`}
                  >
                    <Image
                      src={memory.image}
                      alt={memory.title || `Blue Boys Abbettu memory #${memory.id}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030408]/85 via-transparent to-transparent pointer-events-none" />

                    {/* Number Tag & Documentary Label */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-white px-2 py-0.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-sm">
                        #{index + 1 < 10 ? `0${index + 1}` : index + 1}
                      </span>
                    </div>

                    {memory.title && (
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 opacity-90 group-hover:opacity-100 transition-opacity">
                        <span className="font-sans text-xs font-medium text-white truncate block">
                          {memory.title}
                        </span>
                      </div>
                    )}
                  </button>
                </CinematicImageReveal>
              );
            })}
          </div>

          {/* SECTION END EDITORIAL STATEMENT */}
          <div className="flex flex-col items-center text-center mt-20 pt-10 border-t border-white/[0.06]">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-content-muted">
              24 MEMBERS.&nbsp;&nbsp;COUNTLESS MEMORIES.&nbsp;&nbsp;
              <span className="text-white font-medium">ONE BROTHERHOOD.</span>
            </span>
          </div>
        </Container>
      </ScrollLightBloom>

      {/* FULL-SCREEN LIGHTBOX MODAL */}
      <PhotoLightbox
        memories={MEMORIES_DATA}
        currentIndex={featuredIndex}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onNavigate={setFeaturedIndex}
      />
    </section>
  );
};

