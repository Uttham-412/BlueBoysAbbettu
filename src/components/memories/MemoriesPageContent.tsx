"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { MEMORIES_CONFIG, MEMORIES_DATA } from "@/data/memories";
import { PhotoLightbox } from "@/components/achievements/PhotoLightbox";
import { ScrollLightBloom } from "@/components/effects/ScrollLightBloom";
import { CinematicImageReveal } from "@/components/effects/CinematicImageReveal";
import { cn } from "@/lib/utils";

export const MemoriesPageContent: React.FC = () => {
  const router = useRouter();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isLeaving, setIsLeaving] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const config = MEMORIES_CONFIG;
  const memories = MEMORIES_DATA;

  // Initialize audio safely: check HEAD request first to prevent 404 console/network errors
  useEffect(() => {
    let isMounted = true;
    const audioPath = config.audioPath;

    // Perform a lightweight HEAD request to verify file existence before instantiating Audio
    fetch(audioPath, { method: "HEAD" })
      .then((res) => {
        if (!isMounted) return;
        if (res.ok) {
          const audio = new Audio(audioPath);
          audio.loop = true;
          audio.volume = 0.35;
          audioRef.current = audio;

          // Attempt automatic playback using user-interaction context from clicking Enter Archive
          audio.play().catch(() => {
            // Autoplay blocked by browser policy -> silent fail (no crash/error)
          });
        }
      })
      .catch(() => {
        // File absent or fetch blocked -> silent graceful fallback (no 404 error logged)
      });

    return () => {
      isMounted = false;
      // Guarantee audio stops immediately when unmounting / navigating away
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
    };
  }, [config.audioPath]);

  const handleBackToMain = () => {
    // Stop audio immediately
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsLeaving(true);

    setTimeout(() => {
      router.push("/");
    }, 350);
  };

  return (
    <div
      className={cn(
        "min-h-screen w-full bg-[#030408] text-white selection:bg-blue-500/30 transition-opacity duration-500 select-none overflow-x-hidden",
        isLeaving ? "opacity-0 scale-[0.99]" : "opacity-100 scale-100"
      )}
    >
      {/* Dark Intimate Atmospheric Background Overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#030408] via-[#050B18]/70 to-[#030408] pointer-events-none z-0" />

      <ScrollLightBloom>
        <div className="relative z-10 w-full py-8 sm:py-14">
          <Container size="wide">
            {/* Top Navigation Bar with Back Button */}
            <div className="w-full flex items-center justify-between pb-8 mb-10 border-b border-white/[0.08]">
              {/* Back Button */}
              <button
                type="button"
                onClick={handleBackToMain}
                className="group flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-blue-600/20 hover:border-blue-400/50 text-white font-mono text-xs uppercase tracking-widest transition-all duration-300 focus-ring cursor-pointer"
                aria-label="Back to main Blue Boys Abbettu website"
              >
                <svg
                  className="w-4 h-4 text-blue-400 transform transition-transform duration-300 group-hover:-translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span className="font-semibold text-white/90 group-hover:text-white transition-colors">
                  BACK TO BLUE BOYS ABBETTU
                </span>
              </button>
            </div>

            {/* Memories Archive Opening Header */}
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <span className="font-mono text-xs sm:text-sm uppercase tracking-cinematic text-[#F59E0B] font-semibold mb-3">
                {config.label}
              </span>
              <h1 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white uppercase">
                {config.title}
              </h1>
              <p className="font-sans text-sm sm:text-base text-content-secondary mt-4 font-light max-w-md text-balance leading-relaxed">
                {config.supportingText}
              </p>
            </div>

            {/* EDITORIAL GALLERY COMPOSITION GRID (DESKTOP & TABLET) */}
            <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 w-full items-stretch group/gallery">
              {memories.map((memory, index) => {
                const isLandscape = memory.aspectRatio === "landscape";
                const isPortrait = memory.aspectRatio === "portrait";
                const isWide = memory.aspectRatio === "wide";

                return (
                  <CinematicImageReveal key={memory.id} delayMs={(index % 6) * 50}>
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
                        "hover:scale-[1.03] hover:z-20 group-hover/gallery:opacity-60 hover:!opacity-100 shadow-xl hover:shadow-blue-950/80 cursor-pointer"
                      )}
                      aria-label={`Open memory photograph ${index + 1}`}
                    >
                      <Image
                        src={memory.image}
                        alt={`Blue Boys Abbettu memory photograph ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        loading={index < 6 ? "eager" : "lazy"}
                        priority={index < 3}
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
                  <CinematicImageReveal key={memory.id} delayMs={(index % 3) * 40}>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      className={cn(
                        "relative w-full rounded-restrained-lg overflow-hidden border border-white/10 active:scale-[0.98] transition-all focus-ring text-left block cursor-pointer",
                        isTall ? "h-64" : "h-52"
                      )}
                      aria-label={`Open memory photo ${index + 1}`}
                    >
                      <Image
                        src={memory.image}
                        alt={`Blue Boys Abbettu memory photo ${index + 1}`}
                        fill
                        sizes="100vw"
                        loading={index < 3 ? "eager" : "lazy"}
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030408]/60 via-transparent to-transparent pointer-events-none" />
                    </button>
                  </CinematicImageReveal>
                );
              })}
            </div>

            {/* Bottom Return Control Bar */}
            <div className="flex flex-col items-center text-center mt-20 pt-10 border-t border-white/[0.06] w-full">
              <button
                type="button"
                onClick={handleBackToMain}
                className="font-mono text-xs uppercase tracking-[0.25em] text-content-muted hover:text-white transition-colors cursor-pointer"
              >
                [ ← BACK TO BLUE BOYS ABBETTU ]
              </button>
            </div>
          </Container>
        </div>
      </ScrollLightBloom>

      {/* FULL-SCREEN LIGHTBOX MODAL WITH BOTTOM FILM-STRIP */}
      <PhotoLightbox
        memories={memories}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
};
