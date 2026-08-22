"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const HeroContent: React.FC = () => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-between w-full h-full px-4 sm:px-6 lg:px-8 pt-24 pb-8 text-center pointer-events-none">
      {/* Top Space for Navigation */}
      <div className="h-4" />

      {/* Supporting Editorial Statement (Exact Target Matching) */}
      <div className="flex flex-col items-center mt-auto mb-4 pointer-events-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col items-center gap-1"
        >
          <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-content-secondary font-light">
            ONE TEAM.&nbsp;&nbsp;<span className="text-[#F59E0B] font-medium tracking-[0.35em]">ONE BROTHERHOOD.</span>
          </span>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator with Target Gold Bar Accent */}
      <motion.a
        href="#identity"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="pointer-events-auto flex flex-col items-center gap-1.5 group cursor-pointer focus-ring rounded-full p-2"
        aria-label="Scroll to enter"
      >
        <span className="font-mono text-[10px] uppercase tracking-cinematic text-content-muted group-hover:text-amber-400 transition-colors">
          SCROLL TO ENTER
        </span>
        <div className="w-6 h-[2px] bg-[#F59E0B]/70 rounded-full my-0.5" />
        <ChevronDown className="w-3.5 h-3.5 text-[#F59E0B] animate-bounce" />
      </motion.a>
    </div>
  );
};
