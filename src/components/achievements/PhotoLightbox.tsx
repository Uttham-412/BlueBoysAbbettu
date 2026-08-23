"use client";

import React, { useEffect, useCallback, useState, useRef } from "react";
import Image from "next/image";
import { MemoryPhoto } from "@/data/memories";
import { cn } from "@/lib/utils";

interface PhotoLightboxProps {
  memories: MemoryPhoto[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  memories,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}) => {
  const current = memories[currentIndex];
  const total = memories.length;

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const filmStripRef = useRef<HTMLDivElement>(null);
  const activeThumbRef = useRef<HTMLButtonElement>(null);

  const handlePrev = useCallback(() => {
    onNavigate((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onNavigate]);

  const handleNext = useCallback(() => {
    onNavigate((currentIndex + 1) % total);
  }, [currentIndex, total, onNavigate]);

  // Touch Swipe Handling for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchEndX - touchStartX;
    const threshold = 40;

    if (diffX < -threshold) {
      handleNext();
    } else if (diffX > threshold) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  // Keyboard Navigation & Esc key listener
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  // Auto-scroll active thumbnail into view inside film-strip container
  useEffect(() => {
    if (isOpen && activeThumbRef.current && filmStripRef.current) {
      const container = filmStripRef.current;
      const thumb = activeThumbRef.current;
      const scrollLeft = thumb.offsetLeft - container.clientWidth / 2 + thumb.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, scrollLeft), behavior: "smooth" });
    }
  }, [isOpen, currentIndex]);

  if (!isOpen || !current) return null;

  const formatNumber = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/95 backdrop-blur-xl p-3 sm:p-6 animate-in fade-in duration-300 select-none overflow-hidden"
      role="dialog"
      aria-label="Full-screen Memory Photo Viewer"
      aria-modal="true"
    >
      {/* Background Click to Close */}
      <div className="absolute inset-0 z-0" onClick={onClose} />

      {/* Top Controls Bar */}
      <div className="relative z-20 w-full flex items-center justify-between pointer-events-auto">
        {/* Minimal Counter */}
        <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-[#F59E0B] bg-black/60 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
          {formatNumber(currentIndex + 1)} / {formatNumber(total)}
        </span>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-white/20 text-white/80 hover:text-white font-mono text-xs uppercase tracking-wider backdrop-blur-md transition-colors focus-ring cursor-pointer"
          aria-label="Close photo viewer"
        >
          <span>CLOSE</span>
          <span className="text-[#F59E0B] text-base leading-none">×</span>
        </button>
      </div>

      {/* Main Center Image Frame */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 w-full max-w-5xl flex-1 my-2 sm:my-4 flex items-center justify-center touch-pan-y"
      >
        <Image
          src={current.image}
          alt="Blue Boys Abbettu memory photograph"
          fill
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority
          className="object-contain drop-shadow-2xl transition-all duration-300 pointer-events-auto"
        />
      </div>

      {/* Left / Right Floating Navigation Buttons (Desktop) */}
      <button
        type="button"
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white transition-all focus-ring cursor-pointer"
        aria-label="Previous photograph"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white transition-all focus-ring cursor-pointer"
        aria-label="Next photograph"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Bottom Film-Strip Thumbnail Navigator */}
      <div className="relative z-20 w-full max-w-4xl mx-auto pt-2 pointer-events-auto">
        <div
          ref={filmStripRef}
          className="w-full overflow-x-auto py-2 px-2 no-scrollbar scroll-smooth focus-ring rounded-xl bg-black/40 border border-white/10 backdrop-blur-md"
        >
          <div className="flex items-center justify-start sm:justify-center min-w-max mx-auto gap-2">
            {memories.map((mem, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={mem.id}
                  ref={isSelected ? activeThumbRef : null}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  className={cn(
                    "relative flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border transition-all duration-300 focus-ring cursor-pointer",
                    isSelected
                      ? "border-[#F59E0B] ring-2 ring-[#F59E0B]/50 scale-105 shadow-glow-royal"
                      : "border-white/20 opacity-50 hover:opacity-100 hover:border-white/50"
                  )}
                  aria-label={`View photo ${idx + 1}`}
                >
                  <Image
                    src={mem.image}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-0.5 right-0.5 font-mono text-[9px] font-bold text-white bg-black/80 px-1 rounded">
                    {formatNumber(idx + 1)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
