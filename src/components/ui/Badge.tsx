import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline" | "success";
  showDot?: boolean;
  pulseDot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  showDot = false,
  pulseDot = false,
  className,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[11px] font-medium uppercase tracking-cinematic select-none border transition-colors";

  const variants = {
    default:
      "bg-background-elevated/80 text-content-secondary border-border-subtle backdrop-blur-md",
    accent:
      "bg-electric/10 text-electric border-electric/30 backdrop-blur-md",
    outline:
      "bg-transparent text-content-primary border-border-medium",
    success:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 backdrop-blur-md",
  };

  const dotColors = {
    default: "bg-content-muted",
    accent: "bg-electric",
    outline: "bg-white",
    success: "bg-emerald-400",
  };

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props}>
      {showDot && (
        <span className="relative flex h-2 w-2">
          {pulseDot && (
            <span
              className={cn(
                "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                dotColors[variant]
              )}
            />
          )}
          <span
            className={cn(
              "relative inline-flex rounded-full h-2 w-2",
              dotColors[variant]
            )}
          />
        </span>
      )}
      <span>{children}</span>
    </div>
  );
};
