import React from "react";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/hero/Hero";
import { TeamIdentitySection } from "@/components/sections/TeamIdentitySection";
import { BrotherhoodSection } from "@/components/brotherhood/BrotherhoodSection";
import { AchievementsSection } from "@/components/achievements/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { GlobalStormBackground } from "@/components/effects/GlobalStormBackground";
import { ScrollProgress } from "@/components/effects/ScrollProgress";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#030408] text-white selection:bg-blue-600/30 selection:text-white relative overflow-x-hidden">
      {/* 1. Persistent Global Photorealistic Storm Atmosphere */}
      <GlobalStormBackground />

      {/* 2. Tiny Restrained Scroll Progress Bar */}
      <ScrollProgress />

      {/* 3. Fixed Navigation Header */}
      <Header />

      {/* 4. Main Cinematic Page Sections */}
      <main className="flex-1 flex flex-col relative z-10">
        {/* Section 1: Hero (Maximum Storm Intensity) */}
        <Hero />

        {/* Section 2: Story (Atmospheric Calmer Storm World) */}
        <TeamIdentitySection />

        {/* Section 3: Brotherhood (Member Orbit over Storm) */}
        <BrotherhoodSection />

        {/* Section 4: Achievements & Memories (Memory Film Flow over Storm) */}
        <AchievementsSection />

        {/* Section 5: Contact & Connect (Storm Fades to Near-Black) */}
        <ContactSection />
      </main>
    </div>
  );
}


