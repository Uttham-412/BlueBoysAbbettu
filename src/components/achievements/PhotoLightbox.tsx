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
  const [isChanging, setIsChanging] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const filmStripRef = useRef<HTMLDivElement>(null);
  const activeThumbRef = useRef<HTMLButtonElement>(null);

  // Reset loading state when photo index changes
  useEffect(() => {
    setIsLoading(true);
  }, [currentIndex]);

  const changePhoto = useCallback(
    (newIndex: number) => {
      if (isChanging) return;
      setIsChanging(true);
      setTimeout(() => {
        onNavigate(newIndex);
        setIsChanging(false);
      }, 150);
    },
    [isChanging, onNavigate]
  );

  const handlePrev = useCallback(() => {
    changePhoto((currentIndex - 1 + total) % total);
  }, [currentIndex, total, changePhoto]);

  const handleNext = useCallback(() => {
    changePhoto((currentIndex + 1) % total);
  }, [currentIndex, total, changePhoto]);

  // Touch Swipe Handling for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchEndX - touchStartX;
    const threshold = 40; // 40px swipe threshold

    if (diffX < -threshold) {
      handleNext();
    } else if (diffX > threshold) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  // Lock body scroll when lightbox modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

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

  // Auto-scroll active thumbnail into view inside desktop film-strip container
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
  const progressPercent = Math.min(100, Math.max(0, ((currentIndex + 1) / total) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-gradient-to-b from-[#030408] via-[#050C1B]/95 to-[#030408] backdrop-blur-2xl p-3 sm:p-6 animate-in fade-in duration-300 select-none overflow-hidden"
      role="dialog"
      aria-label="Full-screen Memory Photo Viewer"
      aria-modal="true"
    >
      {/* Background Click to Close */}
      <div className="absolute inset-0 z-0" onClick={onClose} />

      {/* TOP CONTROLS BAR */}
      <div className="relative z-30 w-full flex items-center justify-between pointer-events-auto px-1 sm:px-2 pt-1 pb-2">
        {/* Left: Back Button */}
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/20 border border-white/20 text-white font-mono text-xs uppercase tracking-wider backdrop-blur-md transition-colors focus-ring cursor-pointer"
          aria-label="Back to Memories Archive"
        >
          <svg className="w-3.5 h-3.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-semibold text-white">BACK</span>
        </button>

        {/* Center: Counter Indicator */}
        <div className="flex items-center gap-2 bg-black/70 px-4 py-1.5 rounded-full border border-white/15 backdrop-blur-md">
          <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-[#F59E0B]">
            {formatNumber(currentIndex + 1)}
          </span>
          <span className="font-mono text-xs text-white/40">/</span>
          <span className="font-mono text-xs sm:text-sm font-medium tracking-widest text-white/70">
            {formatNumber(total)}
          </span>
        </div>

        {/* Right: Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.08] hover:bg-white/20 border border-white/20 text-white/90 hover:text-white transition-colors focus-ring cursor-pointer"
          aria-label="Close photo viewer"
        >
          <span className="text-[#F59E0B] text-lg leading-none">×</span>
        </button>
      </div>

      {/* MAIN CENTER IMAGE FRAME WITH EXPLICIT VIEWPORT HEIGHT */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-20 w-full max-w-5xl h-[68vh] sm:h-[78vh] my-auto flex items-center justify-center touch-pan-y pointer-events-auto"
      >
        {/* Subtle Loading Spinner Indicator while image loads */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="w-8 h-8 rounded-full border-2 border-blue-500/30 border-t-[#F59E0B] animate-spin" />
          </div>
        )}

        {/* Left Side Mobile Tap Zone */}
        <div
          onClick={handlePrev}
          className="absolute left-0 top-0 bottom-0 w-[30%] z-20 cursor-pointer sm:hidden"
          aria-label="Previous photo tap zone"
        />

        {/* Right Side Mobile Tap Zone */}
        <div
          onClick={handleNext}
          className="absolute right-0 top-0 bottom-0 w-[30%] z-20 cursor-pointer sm:hidden"
          aria-label="Next photo tap zone"
        />

        {/* Photograph Container */}
        <div
          className={cn(
            "relative w-full h-full flex items-center justify-center transition-all duration-300 ease-out",
            isChanging ? "opacity-0 scale-[0.985]" : "opacity-100 scale-100"
          )}
        >
          <Image
            src={current.image}
            alt={`Blue Boys Abbettu memory photograph ${currentIndex + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            priority
            unoptimized
            onLoad={() => setIsLoading(false)}
            className="object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      {/* LEFT / RIGHT FLOATING NAVIGATION BUTTONS (DESKTOP) */}
      <button
        type="button"
        onClick={handlePrev}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-30 hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white transition-all focus-ring cursor-pointer"
        aria-label="Previous photograph"
      >
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={handleNext}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-30 hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white transition-all focus-ring cursor-pointer"
        aria-label="Next photograph"
      >
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* MOBILE MINIMAL PROGRESS BAR & SWIPE PROMPT (HIDDEN ON DESKTOP) */}
      <div className="sm:hidden relative z-30 w-full flex flex-col items-center justify-center gap-1.5 py-1.5 pointer-events-auto">
        {/* Subtle Warm Gold to Blue Progress Bar */}
        <div className="w-36 h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#F59E0B] via-blue-500 to-[#3B82F6] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-content-muted font-medium">
          SWIPE TO EXPLORE
        </span>
      </div>

      {/* DESKTOP BOTTOM FILM-STRIP THUMBNAIL NAVIGATOR (HIDDEN ON MOBILE) */}
      <div className="hidden sm:block relative z-30 w-full max-w-4xl mx-auto pt-1 pointer-events-auto">
        <div
          ref={filmStripRef}
          className="w-full overflow-x-auto py-2 px-2 no-scrollbar scroll-smooth focus-ring rounded-xl bg-black/50 border border-white/10 backdrop-blur-md"
        >
          <div className="flex items-center justify-start sm:justify-center min-w-max mx-auto gap-2">
            {memories.map((mem, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={mem.id}
                  ref={isSelected ? activeThumbRef : null}
                  type="button"
                  onClick={() => changePhoto(idx)}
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
