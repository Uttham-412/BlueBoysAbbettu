"use client";

import React, { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import { MemoryPhoto } from "@/data/memories";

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

  if (!isOpen || !current) return null;

  const formatNumber = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6 animate-in fade-in duration-300 select-none"
      role="dialog"
      aria-label="Full-screen Memory Photo Viewer"
      aria-modal="true"
    >
      {/* Background Click to Close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Top Controls Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-auto">
        {/* Minimal Counter */}
        <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-[#F59E0B] bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
          {formatNumber(currentIndex + 1)} / {formatNumber(total)}
        </span>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/20 text-white/80 hover:text-white font-mono text-xs uppercase tracking-wider backdrop-blur-md transition-colors focus-ring"
          aria-label="Close photo viewer"
        >
          <span>CLOSE</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Main Center Image Frame */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 w-full max-w-5xl h-[75vh] sm:h-[82vh] flex items-center justify-center touch-pan-y"
      >
        <Image
          src={current.image}
          alt="Blue Boys Abbettu memory photograph"
          fill
          sizes="(max-width: 1200px) 100vw, 1200px"
          priority
          className="object-contain drop-shadow-2xl transition-all duration-300"
        />
      </div>

      {/* Left / Right Floating Navigation Buttons */}
      <button
        type="button"
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white transition-all focus-ring"
        aria-label="Previous photograph"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white transition-all focus-ring"
        aria-label="Next photograph"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};
