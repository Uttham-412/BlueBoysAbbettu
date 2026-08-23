"use client";

import React, { useRef, useEffect } from "react";
import { Member } from "@/data/members";
import { cn } from "@/lib/utils";

interface MemberSelectorProps {
  members: Member[];
  selectedIndex: number;
  onSelectMember: (index: number) => void;
}

export const MemberSelector: React.FC<MemberSelectorProps> = ({
  members,
  selectedIndex,
  onSelectMember,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeBtnRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll active number button into view horizontally on mobile / overflow
  useEffect(() => {
    if (activeBtnRef.current && containerRef.current) {
      const container = containerRef.current;
      const btn = activeBtnRef.current;
      const scrollLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, scrollLeft), behavior: "smooth" });
    }
  }, [selectedIndex]);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 mt-8">
      {/* Horizontally scrollable container without left-side negative overflow clipping */}
      <div
        ref={containerRef}
        className="w-full overflow-x-auto py-3 px-2 no-scrollbar scroll-smooth focus-ring rounded-restrained-lg"
      >
        <div className="flex items-center justify-start sm:justify-center min-w-max mx-auto gap-1.5 sm:gap-2">
          {members.map((member, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={member.id}
                ref={isSelected ? activeBtnRef : null}
                type="button"
                onClick={() => onSelectMember(index)}
                className={cn(
                  "relative flex-shrink-0 flex flex-col items-center justify-center min-w-[36px] sm:min-w-[40px] h-9 sm:h-10 px-2 rounded-restrained-md font-mono text-xs sm:text-sm font-medium transition-all duration-300 focus-ring",
                  isSelected
                    ? "text-white bg-blue-600/30 border border-blue-500/40 shadow-glow-royal"
                    : "text-content-muted hover:text-content-primary hover:bg-white/5 border border-transparent"
                )}
                aria-label={`Select member ${member.number} - ${member.name}`}
                aria-pressed={isSelected}
              >
                <span>{member.number}</span>
                {/* Active Gold Indicator Bar */}
                {isSelected && (
                  <span className="absolute bottom-1 w-3 h-[2px] bg-[#F59E0B] rounded-full animate-in fade-in duration-200" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
