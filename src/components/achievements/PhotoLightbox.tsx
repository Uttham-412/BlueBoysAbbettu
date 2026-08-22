"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { Memory } from "@/data/memories";

interface PhotoLightboxProps {
  memories: Memory[];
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

  const handlePrev = useCallback(() => {
    onNavigate((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onNavigate]);

  const handleNext = useCallback(() => {
    onNavigate((currentIndex + 1) % total);
  }, [currentIndex, total, onNavigate]);

  // Keyboard navigation shortcuts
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200"
      role="dialog"
      aria-label="Full-screen Memory Photo Lightbox"
      aria-modal="true"
    >
      {/* Background Overlay Click to Close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Lightbox Modal Content */}
      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] flex flex-col items-center select-none">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors focus-ring"
          aria-label="Close Lightbox"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image Frame */}
        <div className="relative w-full h-[65vh] sm:h-[75vh] rounded-restrained-lg overflow-hidden bg-[#050A15] border border-white/10 shadow-2xl">
          <Image
            src={current.image}
            alt={current.title || `Blue Boys Abbettu memory photo #${current.id}`}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
            className="object-contain"
          />
        </div>

        {/* Caption & Navigation Controls */}
        <div className="w-full flex items-center justify-between mt-4 px-2">
          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            className="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-mono font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-full transition-colors focus-ring"
            aria-label="Previous Photo"
          >
            ← PREV
          </button>

          {/* Caption / Title */}
          <div className="flex flex-col items-center text-center max-w-md px-4">
            {current.title && (
              <h4 className="font-display text-sm sm:text-base font-bold text-white uppercase tracking-tight">
                {current.title}
              </h4>
            )}
            {current.description && (
              <p className="font-sans text-xs text-content-muted mt-1 font-light line-clamp-2">
                {current.description}
              </p>
            )}
            <span className="font-mono text-[10px] text-[#F59E0B] tracking-widest mt-1">
              {currentIndex + 1} / {total}
            </span>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-mono font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-full transition-colors focus-ring"
            aria-label="Next Photo"
          >
            NEXT →
          </button>
        </div>
      </div>
    </div>
  );
};
