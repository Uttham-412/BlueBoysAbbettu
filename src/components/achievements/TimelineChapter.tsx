"use client";

import React from "react";
import Image from "next/image";
import { Achievement } from "@/data/achievements";
import { cn } from "@/lib/utils";

interface TimelineChapterProps {
  achievement: Achievement;
  index: number;
}

export const TimelineChapter: React.FC<TimelineChapterProps> = ({
  achievement,
  index,
}) => {
  const isFeatured = achievement.isFeatured;
  const isEven = index % 2 === 0;

  if (isFeatured) {
    // Featured Dominant Central Victory Milestone
    return (
      <div className="relative w-full max-w-4xl mx-auto my-16 sm:my-24 py-8 px-4 flex flex-col items-center text-center">
        {/* Subtle Royal Blue Atmospheric Backlight Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-[500px] sm:h-[500px] rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />

        {/* Central Timeline Node */}
        <div className="relative z-10 flex flex-col items-center mb-6">
          <span className="font-mono text-xs font-bold text-[#F59E0B] tracking-widest px-3 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 mb-2">
            {achievement.year} • FEATURED CHAMPIONSHIP
          </span>
          <div className="w-4 h-4 rounded-full bg-[#F59E0B] ring-4 ring-blue-900/60 shadow-glow-royal" />
        </div>

        {/* Dominant Featured Image Frame */}
        <div className="relative z-10 w-full max-w-2xl h-56 sm:h-80 md:h-96 rounded-restrained-xl overflow-hidden border border-[#F59E0B]/40 shadow-2xl shadow-blue-950/60 group">
          <Image
            src={achievement.image}
            alt={`Featured victory — ${achievement.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            loading="lazy"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030408] via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Featured Editorial Copy */}
        <div className="relative z-10 mt-6 max-w-2xl">
          <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white uppercase tracking-tight">
            {achievement.title}
          </h3>
          {achievement.location && (
            <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] font-semibold block mt-2">
              📍 {achievement.location}
            </span>
          )}
          <p className="font-sans text-sm sm:text-base text-content-secondary mt-3 font-light leading-relaxed">
            {achievement.description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full my-12 sm:my-16">
      {/* Central Timeline Node (Desktop only indicator) */}
      <div className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 z-20 items-center justify-center">
        <div className="w-3.5 h-3.5 rounded-full bg-blue-500 ring-4 ring-[#030408] border border-blue-400" />
      </div>

      {/* Grid: Mobile single-column, Desktop alternating left/right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        {/* Left Column */}
        <div
          className={cn(
            "flex flex-col",
            isEven ? "md:text-right md:items-end order-1" : "order-2 md:order-1 md:items-start"
          )}
        >
          {isEven ? (
            // Text on Left for Even items
            <div className="max-w-md">
              <span className="font-mono text-xs font-bold text-[#F59E0B] tracking-widest block mb-1">
                {achievement.year}
              </span>
              <h4 className="font-display font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                {achievement.title}
              </h4>
              {achievement.location && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-content-muted block mt-1">
                  📍 {achievement.location}
                </span>
              )}
              <p className="font-sans text-xs sm:text-sm text-content-secondary mt-3 font-light leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ) : (
            // Image on Left for Odd items
            <div className="relative w-full h-48 sm:h-64 rounded-restrained-lg overflow-hidden border border-white/10 group shadow-lg">
              <Image
                src={achievement.image}
                alt={achievement.title}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                loading="lazy"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030408]/80 via-transparent to-transparent pointer-events-none" />
              <span className="absolute top-3 left-3 bg-blue-600/80 font-mono text-xs font-bold text-white px-2.5 py-1 rounded-restrained-md">
                {achievement.year}
              </span>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div
          className={cn(
            "flex flex-col",
            isEven ? "order-2 md:items-start" : "order-1 md:order-2 md:text-left"
          )}
        >
          {isEven ? (
            // Image on Right for Even items
            <div className="relative w-full h-48 sm:h-64 rounded-restrained-lg overflow-hidden border border-white/10 group shadow-lg">
              <Image
                src={achievement.image}
                alt={achievement.title}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                loading="lazy"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030408]/80 via-transparent to-transparent pointer-events-none" />
              <span className="absolute top-3 right-3 bg-blue-600/80 font-mono text-xs font-bold text-white px-2.5 py-1 rounded-restrained-md">
                {achievement.year}
              </span>
            </div>
          ) : (
            // Text on Right for Odd items
            <div className="max-w-md">
              <span className="font-mono text-xs font-bold text-[#F59E0B] tracking-widest block mb-1">
                {achievement.year}
              </span>
              <h4 className="font-display font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                {achievement.title}
              </h4>
              {achievement.location && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-content-muted block mt-1">
                  📍 {achievement.location}
                </span>
              )}
              <p className="font-sans text-xs sm:text-sm text-content-secondary mt-3 font-light leading-relaxed">
                {achievement.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
