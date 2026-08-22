import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = "primary",
      size = "md",
      leftIcon,
      rightIcon,
      isLoading,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-sans font-semibold rounded-restrained-md transition-all duration-200 focus-ring disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none active:scale-[0.98]";

    const variants = {
      primary:
        "bg-brand-primary text-white hover:bg-blue-600 shadow-glow-subtle hover:shadow-glow-accent border border-blue-500/30",
      secondary:
        "bg-background-elevated text-content-primary hover:bg-background-hover border border-border-subtle hover:border-border-medium",
      outline:
        "bg-transparent text-content-primary border border-border-subtle hover:border-electric/50 hover:bg-electric/5 hover:text-white",
      ghost:
        "bg-transparent text-content-secondary hover:text-content-primary hover:bg-white/5",
      accent:
        "bg-electric/10 text-electric border border-electric/30 hover:bg-electric/20 hover:border-electric/60 shadow-glow-accent",
    };

    const sizes = {
      sm: "text-xs px-3 py-1.5 gap-1.5 tracking-wider uppercase font-mono",
      md: "text-sm px-5 py-2.5 gap-2",
      lg: "text-base px-7 py-3.5 gap-2.5",
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        ) : leftIcon ? (
          <span className="inline-flex shrink-0">{leftIcon}</span>
        ) : null}
        
        <span>{children}</span>

        {!isLoading && rightIcon ? (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        ) : null}
      </button>
    );
  }
);

Button.displayName = "Button";
