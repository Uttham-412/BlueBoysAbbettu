import React from "react";
import { cn } from "@/lib/utils";

interface TypographyProps extends React.HTMLAttributes<HTMLHeadingElement | HTMLParagraphElement | HTMLSpanElement> {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export const DisplayHeading: React.FC<TypographyProps> = ({
  children,
  className,
  as: Component = "h1",
  ...props
}) => {
  return (
    <Component
      className={cn(
        "font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-content-primary leading-[1.05]",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export const SectionHeading: React.FC<TypographyProps> = ({
  children,
  className,
  as: Component = "h2",
  ...props
}) => {
  return (
    <Component
      className={cn(
        "font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-content-primary leading-tight",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export const Subheading: React.FC<TypographyProps> = ({
  children,
  className,
  as: Component = "h3",
  ...props
}) => {
  return (
    <Component
      className={cn(
        "font-sans text-lg sm:text-xl font-semibold text-content-secondary tracking-normal",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export const Paragraph: React.FC<TypographyProps> = ({
  children,
  className,
  as: Component = "p",
  ...props
}) => {
  return (
    <Component
      className={cn(
        "font-sans text-base sm:text-lg text-content-secondary leading-relaxed font-normal max-w-3xl",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export const Label: React.FC<TypographyProps> = ({
  children,
  className,
  as: Component = "span",
  ...props
}) => {
  return (
    <Component
      className={cn(
        "font-mono text-xs uppercase tracking-cinematic font-medium text-electric text-opacity-90 inline-block",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export const Caption: React.FC<TypographyProps> = ({
  children,
  className,
  as: Component = "span",
  ...props
}) => {
  return (
    <Component
      className={cn("font-sans text-xs sm:text-sm text-content-muted font-normal", className)}
      {...props}
    >
      {children}
    </Component>
  );
};
