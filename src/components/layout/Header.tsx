"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { cn } from "@/lib/utils";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Story");

  const navLinks = [
    { name: "Story", href: "#story" },
    { name: "Team", href: "#team" },
    { name: "Achievements & Memories", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // IntersectionObserver to auto-update active nav link on scroll
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            const matchingLink = navLinks.find((l) => l.href === `#${id}`);
            if (matchingLink) {
              setActiveLink(matchingLink.name);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      sections.forEach((sec) => observer.unobserve(sec));
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 overflow-x-hidden",
        isScrolled
          ? "bg-[#030408]/90 backdrop-blur-md py-3.5 border-b border-white/[0.06]"
          : "bg-gradient-to-b from-[#030408]/90 via-[#030408]/30 to-transparent py-5 sm:py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Brand Logo Mark */}
          <a
            href="#"
            className="group flex items-center gap-3 focus-ring rounded-restrained-md p-1 -m-1"
            aria-label={BRAND_CONFIG.name}
          >
            <img
              src={BRAND_CONFIG.assets.logo.officialPath}
              alt={BRAND_CONFIG.assets.logo.altText}
              className="h-7 w-auto object-contain rounded-restrained-sm"
            />
            <span className="font-display font-bold text-xs sm:text-sm tracking-wider uppercase text-white group-hover:text-blue-400 transition-colors">
              BLUE BOYS <span className="text-[#3B82F6]">ABBETTU</span>
            </span>
          </a>

          {/* Center/Right: Minimal Navigation Links with Gold Indicator */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => {
              const isActive = link.name === activeLink;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.name)}
                  className="relative text-xs font-mono uppercase tracking-widest text-content-secondary hover:text-white transition-colors py-1 focus-ring"
                >
                  {link.name}
                  {/* Active Link Warm Gold Underline Bar with Smooth Transition */}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 right-0 h-[2px] bg-[#F59E0B] rounded-full transition-all duration-300 ease-out",
                      isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-9 h-9 text-content-secondary hover:text-white focus-ring"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 pb-6 border-t border-white/10 bg-[#030408]/98 backdrop-blur-2xl rounded-restrained-xl px-5 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.name);
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    "px-3.5 py-3 text-sm font-mono uppercase tracking-widest rounded-restrained-md transition-colors",
                    link.name === activeLink
                      ? "text-[#F59E0B] bg-white/5 font-medium"
                      : "text-content-secondary hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
