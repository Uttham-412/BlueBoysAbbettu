"use client";

import React from "react";
import Image from "next/image";
import { Achievement } from "@/data/achievements";
import { cn } from "@/lib/utils";

interface AchievementCardProps {
  achievement: Achievement;
  index: number;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
}) => {
  const isChampionship = achievement.category === "CHAMPIONSHIP";

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-restrained-lg overflow-hidden bg-[#0A0F1D]/80 border transition-all duration-300 ease-out focus-within:ring-2 focus-within:ring-[#F59E0B]",
        isChampionship
          ? "border-[#F59E0B]/30 hover:border-[#F59E0B]/60 shadow-lg shadow-blue-950/40"
          : "border-white/10 hover:border-blue-500/40"
      )}
      style={{ willChange: "transform, opacity" }}
    >
      {/* Trophy Image Header Container */}
      <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-[#050A15]">
        <Image
          src={achievement.image}
          alt={`Blue Boys Abbettu victory — ${achievement.title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-[#0A0F1D]/40 to-transparent pointer-events-none" />

        {/* Gold Year Badge */}
        <div className="absolute top-3 left-3 bg-[#F59E0B] text-black font-mono text-xs font-bold px-2.5 py-1 rounded-restrained-md shadow-md">
          {achievement.year}
        </div>

        {/* Category Pill */}
        <div
          className={cn(
            "absolute top-3 right-3 font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider",
            isChampionship
              ? "bg-blue-600/80 text-white border border-blue-400/40"
              : "bg-white/10 text-content-secondary border border-white/10"
          )}
        >
          {achievement.category}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <h3 className="font-display font-black text-lg sm:text-xl text-white uppercase tracking-tight group-hover:text-[#3B82F6] transition-colors duration-200">
          {achievement.title}
        </h3>

        {/* Location Metadata */}
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B] font-medium mt-1">
          📍 {achievement.location}
        </span>

        {/* Description */}
        <p className="font-sans text-xs sm:text-sm text-content-muted mt-3 font-light leading-relaxed flex-1">
          {achievement.description}
        </p>
      </div>
    </div>
  );
};
