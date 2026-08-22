"use client";

import React, { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CloudStormProps {
  isMobile?: boolean;
  isTablet?: boolean;
}

export const CloudStormAtmosphere: React.FC<CloudStormProps> = ({
  isMobile = false,
}) => {
  const backdropMeshRef = useRef<THREE.Mesh>(null);
  const mainBlueLightRef = useRef<THREE.PointLight>(null);
  const secondaryLightRef = useRef<THREE.PointLight>(null);
  const [backdropTexture, setBackdropTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      "/assets/images/hero-storm-backdrop.png",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        setBackdropTexture(tex);
      },
      undefined,
      (err) => {
        console.error("Error loading storm backdrop image:", err);
      }
    );
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Subtle organic storm backdrop drift
    if (backdropMeshRef.current) {
      backdropMeshRef.current.position.x = Math.sin(time * 0.05) * 0.2;
      backdropMeshRef.current.position.y = Math.cos(time * 0.04) * 0.15;
    }

    // Dynamic royal blue light illumination propagation behind clouds
    if (mainBlueLightRef.current) {
      const p1 = Math.sin(time * 0.25) * 0.5 + 0.5;
      const p2 = Math.cos(time * 0.18 + 1.2) * 0.3 + 0.3;
      mainBlueLightRef.current.intensity = 2.5 + p1 * 2.0 + p2 * 1.0;
      mainBlueLightRef.current.position.x = Math.sin(time * 0.12) * 2.5;
      mainBlueLightRef.current.position.y = Math.cos(time * 0.09) * 1.2;
    }

    if (secondaryLightRef.current) {
      const p3 = Math.sin(time * 0.22 + 1.8) * 0.4 + 0.4;
      secondaryLightRef.current.intensity = 1.2 + p3 * 1.5;
    }
  });

  return (
    <group>
      {/* Dynamic Royal Blue Light Source BEHIND Clouds */}
      <pointLight
        ref={mainBlueLightRef}
        position={[0, 0.6, -3.5]}
        color="#2563EB"
        distance={26}
        decay={1.4}
      />

      {/* Secondary Electric Blue Atmosphere Lighting */}
      <pointLight
        ref={secondaryLightRef}
        position={[-3.5, 1.2, -4.0]}
        color="#3B82F6"
        distance={22}
        decay={1.5}
      />

      {/* Photorealistic Storm Cloud Backdrop Plane (z = -5.0) */}
      {backdropTexture && (
        <mesh ref={backdropMeshRef} position={[0, 0, -5.0]}>
          <planeGeometry args={[18, 12]} />
          <meshBasicMaterial map={backdropTexture} transparent={false} />
        </mesh>
      )}
    </group>
  );
};
