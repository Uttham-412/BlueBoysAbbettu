"use client";

import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const LightningEffect: React.FC<{ isMobile?: boolean }> = ({ isMobile = false }) => {
  const flashLightRef = useRef<THREE.PointLight>(null);
  const [flashActive, setFlashActive] = useState<boolean>(false);
  const [flashPos, setFlashPos] = useState<[number, number, number]>([0, 2, -3.5]);

  useEffect(() => {
    if (isMobile) return;

    let timeoutId: NodeJS.Timeout;

    const triggerLightning = () => {
      // Position distant flash randomly behind clouds
      const x = (Math.random() - 0.5) * 8;
      const y = 1.5 + Math.random() * 2.0;
      const z = -3.5 - Math.random() * 1.5;
      setFlashPos([x, y, z]);
      setFlashActive(true);

      // Flash duration: 150ms - 250ms
      setTimeout(() => {
        setFlashActive(false);
      }, 150 + Math.random() * 100);

      // Irregular timing: 5s to 10s
      const nextDelay = 5000 + Math.random() * 5000;
      timeoutId = setTimeout(triggerLightning, nextDelay);
    };

    // Initial delay
    timeoutId = setTimeout(triggerLightning, 3000);

    return () => clearTimeout(timeoutId);
  }, [isMobile]);

  useFrame(() => {
    if (flashLightRef.current) {
      if (flashActive) {
        flashLightRef.current.intensity = 7.0 + Math.random() * 3.0;
      } else {
        flashLightRef.current.intensity = THREE.MathUtils.lerp(
          flashLightRef.current.intensity,
          0,
          0.15
        );
      }
    }
  });

  return (
    <group>
      {/* Distant Atmospheric Lightning Flash Point Light */}
      <pointLight
        ref={flashLightRef}
        position={flashPos}
        color="#93C5FD"
        distance={28}
        decay={1.3}
      />
    </group>
  );
};
