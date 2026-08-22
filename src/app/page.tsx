import React from "react";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/hero/Hero";
import { TeamIdentitySection } from "@/components/sections/TeamIdentitySection";
import { BrotherhoodSection } from "@/components/brotherhood/BrotherhoodSection";
import { AchievementsSection } from "@/components/achievements/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#030408] text-white selection:bg-blue-600/30 selection:text-white relative overflow-x-hidden">
      {/* Navigation Header */}
      <Header />

      {/* Main Page Content */}
      <main className="flex-1 flex flex-col">
        {/* Section 1: Cinematic Deep Blue Storm Hero (FROZEN & APPROVED) */}
        <Hero />

        {/* Section 2: Team Story / Identity Section (FROZEN & APPROVED) */}
        <TeamIdentitySection />

        {/* Section 3: The Brotherhood / Our Members (FROZEN & APPROVED) */}
        <BrotherhoodSection />

        {/* Section 4: Achievements / Victories */}
        <AchievementsSection />

        {/* Section 5: Contact / Connect (Final Section) */}
        <ContactSection />
      </main>
    </div>
  );
}

