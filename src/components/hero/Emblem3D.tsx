"use client";

import React, { useState, useEffect } from "react";
import * as THREE from "three";
import { BRAND_CONFIG } from "@/config/brand";

/**
 * Emblem3D: Renders the official Blue Boys Abbettu transparent logo asset in 3D space.
 * 
 * Rules Enforced:
 * 1. Uses the official transparent PNG asset (/assets/brand/logo/blue-boys-logo-transparent.png).
 * 2. ZERO square blue JPEG background around the emblem.
 * 3. Mesh remains 100% STABLE (zero rotation/tilt applied to the emblem plane).
 * 4. Scale: 26% viewport height on Desktop (height ~1.85 units in 3D camera space), centered.
 * 5. 100% crisp, sharp, bright, undistorted emblem artwork.
 */
export const Emblem3D: React.FC<{ isMobile?: boolean }> = ({ isMobile = false }) => {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [aspect, setAspect] = useState<number>(1);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      BRAND_CONFIG.assets.logo.transparentPath,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        setTexture(tex);
        if (tex.image && tex.image.width && tex.image.height) {
          setAspect(tex.image.width / tex.image.height);
        }
      },
      undefined,
      (err) => {
        console.error("Error loading official transparent logo image:", err);
      }
    );
  }, []);

  if (!texture) {
    return null;
  }

  // Refined emblem scale: Height ~1.85 units on Desktop (26% viewport height), ~1.4 units on Mobile
  const planeHeight = isMobile ? 1.4 : 1.85;
  const planeWidth = planeHeight * aspect;

  return (
    <group position={[0, 0.25, 0]}>
      {/* Official Emblem Mesh with Clean Transparent Material */}
      <mesh>
        <planeGeometry args={[planeWidth, planeHeight]} />
        <meshBasicMaterial map={texture} transparent={true} alphaTest={0.02} />
      </mesh>
    </group>
  );
};
