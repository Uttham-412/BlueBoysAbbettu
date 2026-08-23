"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "../layout/Container";
import { MEMORIES_CONFIG } from "@/data/memories";
import { ScrollLightBloom } from "@/components/effects/ScrollLightBloom";
import { cn } from "@/lib/utils";

export const AchievementsSection: React.FC = () => {
  const router = useRouter();
  const [isOpening, setIsOpening] = useState<boolean>(false);
  const config = MEMORIES_CONFIG;

  // Handle Archive Entry Vault Transition Sequence
  const handleOpenArchive = () => {
    setIsOpening(true);
    setTimeout(() => {
      router.push("/memories");
    }, 700);
  };

  return (
    <section
      id="achievements"
      className="relative w-full py-20 sm:py-28 bg-[#030408]/40 backdrop-blur-[2px] overflow-hidden text-white transition-colors duration-700 select-none"
    >
      <ScrollLightBloom>
        <Container size="wide" className="relative z-10">
          {/* ARCHIVE INVITATION ENTRY ON MAIN PAGE */}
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

              {/* AWARD-QUALITY CINEMATIC ARCHIVE ENTRY BUTTON */}
              <button
                type="button"
                onClick={handleOpenArchive}
                className="relative z-10 group/btn px-8 sm:px-12 py-4 sm:py-5 rounded-full border border-blue-500/30 bg-[#0A0F1D]/80 hover:bg-blue-600/20 hover:border-blue-400/60 shadow-glow-royal transition-all duration-500 ease-out focus-ring flex items-center gap-3 cursor-pointer"
                aria-label="Enter the Memory Archive"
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
        </Container>
      </ScrollLightBloom>
    </section>
  );
};
