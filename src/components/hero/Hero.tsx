import React from "react";
import { HeroCanvas } from "./HeroCanvas";
import { HeroContent } from "./HeroContent";

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen min-h-[620px] overflow-hidden bg-transparent z-10">
      {/* 3D Emblem Canvas */}
      <HeroCanvas />

      {/* Foreground Editorial Overlay */}
      <HeroContent />
    </section>
  );
};

