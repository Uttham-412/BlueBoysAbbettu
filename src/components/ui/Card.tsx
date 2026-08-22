import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  accentBorder?: boolean;
  glow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverable = true,
  accentBorder = false,
  glow = false,
  ...props
}) => {
  return (
    <div
      className={cn(
        "relative rounded-restrained-xl p-6 sm:p-8 overflow-hidden",
        "glass-card border border-border-subtle transition-all duration-300",
        hoverable && "glass-card-hover",
        accentBorder && "before:absolute before:top-0 before:left-0 before:right-0 before:h-[1px] before:bg-gradient-to-r before:from-transparent before:via-electric/50 before:to-transparent",
        glow && "shadow-glow-subtle",
        className
      )}
      {...props}
    >
      {/* Subtle top inner light gradient */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
      
      {children}
    </div>
  );
};
