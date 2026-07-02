import * as React from "react";
import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  gradientBorder?: boolean;
  /** Use a translucent glassmorphic surface instead of a solid one. */
  glass?: boolean;
};

/**
 * Rounded surface card with a soft Linear-style shadow.
 * Supports an optional gradient border and a glassmorphic variant.
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, gradientBorder, glass, ...props }, ref) => {
    if (gradientBorder) {
      return (
        <div
          className={cn(
            "rounded-3xl bg-gradient-brand p-[1px] linear-shadow",
            className
          )}
        >
          <div
            ref={ref}
            className="inner-glow h-full w-full rounded-3xl bg-white/90 p-6 backdrop-blur-sm dark:bg-charcoal-light/90"
            {...props}
          />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          "inner-glow rounded-3xl p-6 linear-shadow",
          glass
            ? "border border-white/50 bg-white/60 backdrop-blur-md dark:border-white/10 dark:bg-charcoal-light/50"
            : "border border-ink-100 bg-white dark:border-charcoal-lighter dark:bg-charcoal-light",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";
