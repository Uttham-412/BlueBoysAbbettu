import React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
  hasGridBackground?: boolean;
  hasAmbientGlow?: boolean;
  spacing?: "sm" | "md" | "lg" | "none";
}

export const Section: React.FC<SectionProps> = ({
  children,
  className,
  id,
  hasGridBackground = false,
  hasAmbientGlow = false,
  spacing = "md",
  ...props
}) => {
  const spacingStyles = {
    none: "py-0",
    sm: "py-12 sm:py-16",
    md: "py-16 sm:py-24 lg:py-32",
    lg: "py-24 sm:py-36 lg:py-44",
  };

  return (
    <section
      id={id}
      className={cn(
        "relative w-full overflow-hidden",
        spacingStyles[spacing],
        className
      )}
      {...props}
    >
      {/* Background Grid Accent */}
      {hasGridBackground && (
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      )}

      {/* Ambient Lighting Gradient */}
      {hasAmbientGlow && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-ambient pointer-events-none" />
      )}

      {/* Section Content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
};
