"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface CinematicImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const CinematicImageReveal: React.FC<CinematicImageRevealProps> = ({
  children,
  className = "",
  delayMs = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsRevealed(true);
          }, delayMs);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => {
      if (node) observer.unobserve(node);
    };
  }, [delayMs]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative transition-all duration-700 ease-out motion-reduce:transition-opacity motion-reduce:transform-none motion-reduce:clip-none",
        isRevealed
          ? "opacity-100 translate-y-0 scale-100 [clip-path:inset(0%_0%_0%_0%)]"
          : "opacity-0 translate-y-3 scale-[0.98] [clip-path:inset(4%_4%_4%_4%)]",
        className
      )}
    >
      {children}
    </div>
  );
};
