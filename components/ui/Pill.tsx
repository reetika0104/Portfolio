import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Small rounded tag used for tech stacks and skills.
 */
export function Pill({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-lavender-100 bg-lavender-50 px-3 py-1 text-xs font-medium text-lavender-700 transition-colors dark:border-charcoal-lighter dark:bg-charcoal-lighter dark:text-lavender-200",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
