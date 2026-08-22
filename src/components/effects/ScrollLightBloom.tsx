"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollLightBloomProps {
  children?: React.ReactNode;
  className?: string;
}

export const ScrollLightBloom: React.FC<ScrollLightBloomProps> = ({
  children,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isBloomed, setIsBloomed] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsBloomed(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);

    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Subtle Royal Blue Atmospheric Light Bloom */}
      <div
        aria-hidden="true"
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] sm:w-[650px] sm:h-[650px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none transition-all duration-1000 ease-out motion-reduce:transition-opacity motion-reduce:transform-none ${
          isBloomed ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      />
      {children}
    </div>
  );
};
