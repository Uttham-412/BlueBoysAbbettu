"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Member } from "@/data/members";
import { cn } from "@/lib/utils";

interface BrotherhoodOrbitProps {
  members: Member[];
  selectedIndex: number;
  onSelectMember: (index: number) => void;
}

export const BrotherhoodOrbit: React.FC<BrotherhoodOrbitProps> = ({
  members,
  selectedIndex,
  onSelectMember,
}) => {
  const total = members.length;
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const orbitContainerRef = useRef<HTMLDivElement>(null);

  // Calculate relative circular offset (-12 to +12)
  const getRelativeOffset = (index: number) => {
    let diff = index - selectedIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Touch / Pointer Swipe Handlers for Mobile
  const handlePointerDown = (e: React.PointerEvent) => {
    setTouchStartX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (touchStartX === null) return;
    const diffX = e.clientX - touchStartX;
    const threshold = 40; // 40px swipe threshold

    if (diffX < -threshold) {
      // Swiped Left -> Next Member
      onSelectMember((selectedIndex + 1) % total);
    } else if (diffX > threshold) {
      // Swiped Right -> Previous Member
      onSelectMember((selectedIndex - 1 + total) % total);
    }
    setTouchStartX(null);
  };

  const currentMember = members[selectedIndex];

  return (
    <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center py-6 sm:py-10 select-none">
      {/* Subtle Royal Blue Atmospheric Backlight Glow behind Orbit */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />

      {/* 3D Circular Orbit Stage */}
      <div
        ref={orbitContainerRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative w-full h-[280px] sm:h-[360px] md:h-[400px] flex items-center justify-center overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
      >
        {members.map((member, index) => {
          const offset = getRelativeOffset(index);
          const absOffset = Math.abs(offset);

          // Render only 5 visible members in orbit viewport for max 60fps performance
          if (absOffset > 3) return null;

          const isCenter = offset === 0;

          // Compute 3D perspective transforms dynamically based on offset
          // Mobile offsets: 110px, Desktop offsets: 220px
          let translateX = 0;
          let translateZ = 0;
          let scale = 1;
          let opacity = 1;
          let zIndex = 30 - absOffset * 10;

          if (offset === 0) {
            translateX = 0;
            translateZ = 0;
            scale = 1;
            opacity = 1;
          } else if (offset === 1) {
            translateX = 130;
            scale = 0.72;
            opacity = 0.55;
          } else if (offset === -1) {
            translateX = -130;
            scale = 0.72;
            opacity = 0.55;
          } else if (offset === 2) {
            translateX = 240;
            scale = 0.55;
            opacity = 0.25;
          } else if (offset === -2) {
            translateX = -240;
            scale = 0.55;
            opacity = 0.25;
          } else if (offset >= 3) {
            translateX = 320;
            scale = 0.4;
            opacity = 0.1;
          } else if (offset <= -3) {
            translateX = -320;
            scale = 0.4;
            opacity = 0.1;
          }

          return (
            <button
              key={member.id}
              type="button"
              onClick={() => onSelectMember(index)}
              style={{
                transform: `translate3d(${translateX}px, 0, ${translateZ}px) scale(${scale})`,
                opacity,
                zIndex,
              }}
              className={cn(
                "absolute transition-all duration-700 ease-out focus-ring rounded-full p-1",
                isCenter ? "cursor-default" : "cursor-pointer hover:opacity-80"
              )}
              aria-label={`View ${member.name} (${member.number})`}
            >
              {/* Circular Member Portrait Frame */}
              <div
                className={cn(
                  "relative rounded-full overflow-hidden transition-all duration-500",
                  isCenter
                    ? "w-44 h-44 sm:w-60 sm:h-60 md:w-72 md:h-72 ring-2 ring-[#F59E0B]/80 shadow-2xl shadow-blue-950/80"
                    : "w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 ring-1 ring-white/20"
                )}
              >
                <Image
                  src={member.image}
                  alt={`Blue Boys Abbettu member — ${member.name}`}
                  fill
                  sizes="(max-width: 768px) 180px, 300px"
                  priority={isCenter}
                  className="object-cover"
                />

                {/* Center Member Atmospheric Overlay */}
                {isCenter && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030408]/60 via-transparent to-transparent pointer-events-none" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Center Member Editorial Information */}
      <div className="flex flex-col items-center text-center mt-4 sm:mt-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
        {/* Number */}
        <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-[#F59E0B]">
          {currentMember.number}
        </span>

        {/* Member Name */}
        <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-white uppercase mt-1">
          {currentMember.name}
        </h3>

        {/* Member Role */}
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-cinematic text-content-muted mt-1">
          {currentMember.role}
        </span>
      </div>
    </div>
  );
};
