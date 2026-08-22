import React from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  DisplayHeading,
  Paragraph,
  Label,
  Caption,
} from "@/components/ui/Typography";
import { Shield, ArrowRight, Compass, Users, Sparkles, Terminal } from "lucide-react";

export const HeroPlaceholder: React.FC = () => {
  const foundationMetrics = [
    {
      icon: <Users className="w-5 h-5 text-electric" />,
      label: "COLLECTIVE SIZE",
      val: "24 Members",
      sub: "Bonded team community in Abbettu",
    },
    {
      icon: <Compass className="w-5 h-5 text-electric" />,
      label: "DESIGN SYSTEM",
      val: "Agency Standard",
      sub: "Obsidian navy • Electric blue accents",
    },
    {
      icon: <Terminal className="w-5 h-5 text-electric" />,
      label: "FOUNDATION PHASE",
      val: "Phase 01: Core UI",
      sub: "Prepared for GSAP, Motion & 3D",
    },
  ];

  return (
    <Section id="foundation" hasGridBackground hasAmbientGlow spacing="lg" className="pt-28 sm:pt-36 lg:pt-44">
      <Container>
        <div className="flex flex-col items-start max-w-5xl">
          {/* Status Badge */}
          <div className="mb-6 sm:mb-8">
            <Badge variant="accent" showDot pulseDot>
              24-Member Collective • Est. Abbettu
            </Badge>
          </div>

          {/* Cinematic Hero Display Headline */}
          <DisplayHeading className="mb-6 tracking-tight">
            BLUE BOYS{" "}
            <span className="bg-gradient-to-r from-electric via-blue-400 to-brand-primary bg-clip-text text-transparent drop-shadow-sm">
              ABBETTU
            </span>
          </DisplayHeading>

          {/* Subtitle / Ethos */}
          <Paragraph className="mb-10 text-content-secondary text-lg sm:text-xl md:text-2xl font-normal leading-relaxed max-w-3xl">
            An award-winning digital experience foundation engineered for a 24-member team collective. 
            Built on unity, discipline, and uncompromising visual craftsmanship.
          </Paragraph>

          {/* Primary Action Group */}
          <div className="flex flex-wrap items-center gap-4 mb-16 sm:mb-20">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Foundation
            </Button>

            <Button variant="outline" size="lg">
              Design Specifications
            </Button>
          </div>

          {/* Foundation Metrics Showcase Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {foundationMetrics.map((item) => (
              <Card key={item.label} accentBorder hoverable className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-restrained-md bg-background/80 border border-border-subtle">
                    {item.icon}
                  </div>
                  <Label className="text-[10px]">{item.label}</Label>
                </div>
                <div className="mt-1">
                  <h4 className="font-display font-bold text-xl sm:text-2xl text-content-primary">
                    {item.val}
                  </h4>
                  <Caption className="mt-1 inline-block">{item.sub}</Caption>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};
