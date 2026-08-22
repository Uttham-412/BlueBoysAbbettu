"use client";

import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { CloudStormAtmosphere } from "@/components/hero/CloudStormAtmosphere";
import { LightningEffect } from "@/components/hero/LightningEffect";

export const GlobalStormBackground: React.FC = () => {
  const [deviceTier, setDeviceTier] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setDeviceTier("mobile");
      } else if (w < 1024) {
        setDeviceTier("tablet");
      } else {
        setDeviceTier("desktop");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = deviceTier === "mobile";
  const isTablet = deviceTier === "tablet";

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#030408]">
      {/* Photorealistic Hero Storm Canvas fixed globally in the background */}
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        dpr={isMobile ? [1, 1] : isTablet ? [1, 1.25] : [1, 1.5]}
      >
        <color attach="background" args={["#030408"]} />
        <fog attach="fog" args={["#030408", 3.2, 14]} />

        {/* Midnight Blue Ambient Base Lighting */}
        <ambientLight intensity={0.55} color="#001845" />

        {/* Directional Royal Blue Illumination Source */}
        <directionalLight position={[4, 5, 3]} intensity={2.2} color="#1D4ED8" />

        {/* Subtle Warm Gold Accent Illumination (Behind) */}
        <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#F59E0B" />

        {/* Photorealistic Volumetric Storm Clouds */}
        <CloudStormAtmosphere isMobile={isMobile} isTablet={isTablet} />

        {/* Distant Electric Blue Lightning Flashes */}
        <LightningEffect isMobile={isMobile} />
      </Canvas>
    </div>
  );
};
