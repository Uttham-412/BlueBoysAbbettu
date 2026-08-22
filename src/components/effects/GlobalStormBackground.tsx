"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export const GlobalStormBackground: React.FC = () => {
  const [lightningState, setLightningState] = useState<{
    active: boolean;
    x: number;
    y: number;
    intensity: number;
  }>({
    active: false,
    x: 50,
    y: 30,
    intensity: 0.8,
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Detect reduced motion user setting
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);

    if (mediaQuery.matches) return () => mediaQuery.removeEventListener("change", handleChange);

    // Natural distant lightning timer (flashes every 7s to 14s)
    let timeoutId: NodeJS.Timeout;

    const triggerLightning = () => {
      const x = 15 + Math.random() * 70; // 15% - 85% horizontal span
      const y = 12 + Math.random() * 35; // 12% - 47% top cloud region
      const intensity = 0.7 + Math.random() * 0.3;

      setLightningState({ active: true, x, y, intensity });

      // Lightning flash duration: 180ms - 280ms
      setTimeout(() => {
        setLightningState((prev) => ({ ...prev, active: false }));
      }, 180 + Math.random() * 100);

      // Next lightning occurrence in 5.5s - 11s (~20% more frequent)
      const nextDelay = 5500 + Math.random() * 5500;
      timeoutId = setTimeout(triggerLightning, nextDelay);
    };

    timeoutId = setTimeout(triggerLightning, 4000);

    return () => {
      clearTimeout(timeoutId);
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#030408] select-none">
      {/* LAYER 1: Deep Photorealistic Storm Clouds with Organic Slow Drift */}
      <div
        className={`absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] ${
          prefersReducedMotion ? "" : "animate-storm-drift"
        }`}
      >
        <Image
          src="/assets/images/hero-storm-backdrop.png"
          alt="Blue Boys Abbettu Photorealistic Storm Atmosphere"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85 scale-105"
        />
      </div>

      {/* LAYER 2: Volumetric Atmospheric Density & Royal Blue Illumination */}
      <div
        className={`absolute inset-0 bg-radial-storm mix-blend-screen opacity-70 ${
          prefersReducedMotion ? "" : "animate-pulse-slow"
        }`}
      />

      {/* LAYER 3: Dynamic Royal Blue Core Atmosphere Light Source */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[900px] sm:h-[900px] rounded-full bg-blue-600/15 blur-[140px] pointer-events-none" />

      {/* LAYER 4: Distant Natural Lightning Flash Overlay */}
      <div
        className={`absolute inset-0 transition-opacity duration-150 ease-out pointer-events-none ${
          lightningState.active ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Distant lightning radial illumination behind clouds */}
        <div
          className="absolute rounded-full bg-blue-200/40 blur-[100px] transition-all duration-150"
          style={{
            left: `${lightningState.x}%`,
            top: `${lightningState.y}%`,
            width: `${320 * lightningState.intensity}px`,
            height: `${320 * lightningState.intensity}px`,
            transform: "translate(-50%, -50%)",
          }}
        />
        {/* Subtle sky ambient flash peak */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-blue-400/15 via-blue-600/5 to-transparent"
          style={{ opacity: lightningState.intensity }}
        />
      </div>

      {/* LAYER 5: Dark Vignette Horizon Edge Framing */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030408]/30 via-transparent to-[#030408]/80 pointer-events-none" />
    </div>
  );
};
