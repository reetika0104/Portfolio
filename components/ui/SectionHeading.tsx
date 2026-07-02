import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

/**
 * Consistent section header with eyebrow label, title, and optional subtitle.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      <span className="inline-block rounded-full bg-lavender-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-lavender-600 dark:bg-charcoal-light dark:text-lavender-300">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-heading text-3xl font-bold text-ink-800 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-ink-600 dark:text-ink-300">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
