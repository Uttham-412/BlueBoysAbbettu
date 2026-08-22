"use client";

import React, { useState } from "react";
import { Container } from "../layout/Container";
import { MEMBERS_DATA } from "@/data/members";
import { BrotherhoodOrbit } from "./BrotherhoodOrbit";
import { MemberSelector } from "./MemberSelector";
import { ScrollLightBloom } from "@/components/effects/ScrollLightBloom";

export const BrotherhoodSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <section id="team" className="relative w-full py-20 sm:py-28 bg-[#030408]/40 backdrop-blur-[2px] overflow-hidden">
      <ScrollLightBloom>
        <Container size="wide" className="relative z-10">
          {/* Section Intro Header */}
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <span className="font-mono text-xs uppercase tracking-cinematic text-[#F59E0B] font-semibold mb-3">
              THE BROTHERHOOD
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-white uppercase">
              24 MEMBERS. <span className="text-[#3B82F6]">ONE BROTHERHOOD.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-content-secondary mt-4 font-light max-w-xl text-balance">
              Different personalities. Different stories. One team, one bond, one brotherhood.
            </p>
          </div>

          {/* 3D-Styled Circular Member Orbit Stage */}
          <BrotherhoodOrbit
            members={MEMBERS_DATA}
            selectedIndex={selectedIndex}
            onSelectMember={setSelectedIndex}
          />

          {/* Compact 01-24 Member Selector Bar */}
          <MemberSelector
            members={MEMBERS_DATA}
            selectedIndex={selectedIndex}
            onSelectMember={setSelectedIndex}
          />

          {/* Section End Understated Editorial Transition */}
          <div className="flex flex-col items-center text-center mt-20 pt-10 border-t border-white/[0.06]">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-content-muted">
              24 MEMBERS.&nbsp;&nbsp;COUNTLESS MEMORIES.&nbsp;&nbsp;
              <span className="text-white font-medium">ONE BROTHERHOOD.</span>
            </span>
          </div>
        </Container>
      </ScrollLightBloom>
    </section>
  );
};

