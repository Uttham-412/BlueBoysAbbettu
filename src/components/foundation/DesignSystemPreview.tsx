import React from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  DisplayHeading,
  SectionHeading,
  Paragraph,
  Label,
  Caption,
} from "@/components/ui/Typography";
import { Layers, Sparkles, Cpu, ShieldCheck, ArrowUpRight } from "lucide-react";

export const DesignSystemPreview: React.FC = () => {
  const colorTokens = [
    { name: "Primary Background", code: "#06080E", bg: "bg-[#06080E]", border: "border-white/10" },
    { name: "Layered Surface 1", code: "#0D111A", bg: "bg-[#0D111A]", border: "border-white/10" },
    { name: "Layered Surface 2", code: "#131926", bg: "bg-[#131926]", border: "border-white/10" },
    { name: "Deep Brand Blue", code: "#1D4ED8", bg: "bg-[#1D4ED8]", border: "border-blue-400/30" },
    { name: "Electric Accent", code: "#38BDF8", bg: "bg-[#38BDF8]", border: "border-sky-300/40" },
    { name: "Soft White Text", code: "#F8FAFC", bg: "bg-[#F8FAFC]", border: "border-white" },
  ];

  const futureModules = [
    { title: "GSAP / Motion", desc: "Cinematic timeline animations & layout transitions", status: "Prepared" },
    { title: "Lenis Smooth Scroll", desc: "Fluid inertia viewport scrolling mechanics", status: "Prepared" },
    { title: "Three.js / R3F", desc: "Low-overhead GPU 3D scene canvas hooks", status: "Prepared" },
    { title: "Firebase Services", desc: "Realtime data sync & team authentication", status: "Prepared" },
  ];

  return (
    <Section id="system-tokens" hasGridBackground spacing="lg">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-start gap-4 mb-16">
          <Badge variant="accent" showDot>
            FOUNDATION SPECIFICATIONS
          </Badge>
          <SectionHeading>Centralized Design Tokens & Language</SectionHeading>
          <Paragraph>
            Engineered with strict design tokens for color harmony, precise typography scales,
            restrained surface elevation, and future-ready architectural slots.
          </Paragraph>
        </div>

        {/* Tokens Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Color Palette Card */}
          <Card accentBorder glow className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-restrained-md bg-electric/10 border border-electric/30">
                <Layers className="w-5 h-5 text-electric" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-content-primary">
                  Color System Architecture
                </h3>
                <Caption>Obsidian depth with sharp electric blue highlights</Caption>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {colorTokens.map((color) => (
                <div
                  key={color.name}
                  className="p-3 rounded-restrained-md bg-background/60 border border-border-subtle flex flex-col gap-2"
                >
                  <div
                    className={`w-full h-8 rounded-restrained-sm ${color.bg} border ${color.border} shadow-inner`}
                  />
                  <div className="flex flex-col">
                    <span className="font-sans text-xs font-medium text-content-primary truncate">
                      {color.name}
                    </span>
                    <span className="font-mono text-[10px] text-content-muted">
                      {color.code}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Prepared Libraries Card */}
          <Card accentBorder glow className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-restrained-md bg-brand-primary/20 border border-brand-primary/40">
                <Cpu className="w-5 h-5 text-electric" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-content-primary">
                  Future Engine Integration Slots
                </h3>
                <Caption>Zero bloat today • Drop-in ready for future upgrades</Caption>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {futureModules.map((module) => (
                <div
                  key={module.title}
                  className="p-4 rounded-restrained-md bg-background/50 border border-border-subtle flex flex-col justify-between gap-3 group hover:border-electric/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-content-primary">
                      {module.title}
                    </span>
                    <Badge variant="accent" className="text-[9px] px-2 py-0.5">
                      {module.status}
                    </Badge>
                  </div>
                  <p className="font-sans text-xs text-content-muted leading-snug">
                    {module.desc}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* UI Primitives Live Sandbox Showcase */}
        <Card className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-subtle">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-electric" />
              <h3 className="font-display text-lg font-bold text-content-primary">
                Reusable UI Primitives & Micro-interactions
              </h3>
            </div>
            <Badge variant="outline">200–500ms GPU Transitions</Badge>
          </div>

          {/* Component Demos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Button Demos */}
            <div className="flex flex-col gap-3">
              <Label>Button Variants</Label>
              <div className="flex flex-col gap-2.5">
                <Button variant="primary" size="sm">
                  Primary Action
                </Button>
                <Button variant="secondary" size="sm">
                  Secondary Action
                </Button>
                <Button variant="outline" size="sm" rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}>
                  Outline Button
                </Button>
                <Button variant="accent" size="sm">
                  Electric Accent
                </Button>
              </div>
            </div>

            {/* Typography Hierarchy */}
            <div className="flex flex-col gap-3">
              <Label>Typography Hierarchy</Label>
              <div className="flex flex-col gap-1.5 p-4 rounded-restrained-md bg-background/60 border border-border-subtle">
                <span className="font-display font-bold text-lg text-content-primary">
                  Display Heading
                </span>
                <span className="font-sans font-semibold text-sm text-content-secondary">
                  Section Subheading
                </span>
                <span className="font-sans text-xs text-content-muted">
                  Body paragraph text with comfortable tracking & reading line height.
                </span>
                <span className="font-mono text-[10px] text-electric uppercase tracking-cinematic mt-1">
                  LABEL MONOSPACE METADATA
                </span>
              </div>
            </div>

            {/* Border & Surface Specs */}
            <div className="flex flex-col gap-3">
              <Label>Surface & Border System</Label>
              <div className="flex flex-col gap-3 p-4 rounded-restrained-md bg-background/60 border border-border-subtle">
                <div className="flex items-center justify-between text-xs font-mono text-content-secondary">
                  <span>Thin Border:</span>
                  <span className="text-content-muted">1px rgba(255,255,255,0.08)</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-content-secondary">
                  <span>Corner Radius:</span>
                  <span className="text-content-muted">Restrained (8px - 16px)</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-content-secondary">
                  <span>Accessibility:</span>
                  <span className="text-emerald-400 font-bold">WCAG AA Compliant</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  );
};
