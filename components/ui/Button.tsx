import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-brand text-white shadow-soft hover:shadow-glow hover:-translate-y-0.5",
        secondary:
          "bg-white/80 text-ink-800 border border-ink-200 hover:border-lavender-300 hover:text-lavender-600 hover:shadow-soft dark:bg-charcoal-light dark:text-ink-100 dark:border-charcoal-lighter dark:hover:border-lavender-500",
        ghost:
          "text-ink-600 hover:text-lavender-600 hover:bg-lavender-50 dark:text-ink-300 dark:hover:bg-charcoal-light dark:hover:text-lavender-300",
        outline:
          "border border-lavender-300 text-lavender-600 hover:bg-lavender-50 dark:border-lavender-500 dark:text-lavender-300 dark:hover:bg-charcoal-light",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
