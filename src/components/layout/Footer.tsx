import React from "react";
import { Container } from "./Container";
import { Badge } from "@/components/ui/Badge";
import { BRAND_CONFIG } from "@/config/brand";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#030509] border-t border-white/[0.08] py-12 sm:py-16 relative overflow-hidden">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-radial-accent opacity-20 pointer-events-none" />

      <Container>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/[0.08]">
          {/* Brand Mark Text & Official Logo */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_CONFIG.assets.logo.officialPath}
                alt={BRAND_CONFIG.assets.logo.altText}
                className="h-9 w-auto object-contain rounded-restrained-sm"
              />
              <span className="font-display font-black text-xl tracking-wider text-white uppercase">
                BLUE BOYS <span className="text-electric">ABBETTU</span>
              </span>
            </div>
            <p className="font-sans text-sm text-content-muted max-w-md font-light">
              {BRAND_CONFIG.tagline} Rooted in {BRAND_CONFIG.location}.
            </p>
          </div>

          {/* Status & Specifications */}
          <div className="flex flex-wrap items-center gap-4">
            <Badge variant="default" showDot pulseDot>
              System Operational
            </Badge>
            <span className="font-mono text-xs text-content-muted uppercase tracking-cinematic">
              24 Members • Abbettu
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-content-muted">
          <div>
            &copy; {currentYear} BLUE BOYS ABBETTU. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-content-secondary transition-colors cursor-pointer">
              Design System v1.0
            </span>
            <span className="hover:text-content-secondary transition-colors cursor-pointer">
              Architectural Specs
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
};
