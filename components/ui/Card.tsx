import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Rounded 2xl surface card with soft shadow and optional gradient border.
 */
export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { gradientBorder?: boolean }
>(({ className, gradientBorder, ...props }, ref) => {
  if (gradientBorder) {
    return (
      <div
        className={cn(
          "rounded-3xl bg-gradient-brand p-[1px] shadow-card",
          className
        )}
      >
        <div
          ref={ref}
          className="h-full w-full rounded-3xl bg-white p-6 dark:bg-charcoal-light"
          {...props}
        />
      </div>
    );
  }
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-3xl border border-ink-100 bg-white p-6 shadow-card dark:border-charcoal-lighter dark:bg-charcoal-light",
        className
      )}
      {...props}
    />
  );
});
Card.displayName = "Card";
