"use client";

import React, { useState, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Emblem3D } from "./Emblem3D";

function MouseCameraRig({ isMobile = false }: { isMobile?: boolean }) {
  const targetPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current.x = (e.clientX / window.innerWidth - 0.5) * 0.45;
      targetPos.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.45;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isMobile]);

  useFrame((state) => {
    if (isMobile) return;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetPos.current.x,
      0.035
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetPos.current.y,
      0.035
    );
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

export const HeroCanvas: React.FC = () => {
  const [deviceTier, setDeviceTier] = useState<"mobile" | "tablet" | "desktop">("desktop");

  useEffect(() => {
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

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={isMobile ? [1, 1] : isTablet ? [1, 1.5] : [1, 2]}
      >
        <ambientLight intensity={0.6} color="#001845" />

        <directionalLight
          position={[4, 5, 3]}
          intensity={2.2}
          color="#1D4ED8"
        />

        <directionalLight
          position={[-4, 2, -2]}
          intensity={0.7}
          color="#F59E0B"
        />

        <MouseCameraRig isMobile={isMobile} />

        <Emblem3D isMobile={isMobile} />
      </Canvas>
    </div>
  );
};

