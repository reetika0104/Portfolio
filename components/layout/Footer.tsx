import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { VisitCounter } from "@/components/ui/VisitCounter";

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.853 0 1.265.641 1.265 1.41 0 .858-.546 2.14-.828 3.33-.236.995.499 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.579 0-2.394-1.72-4.068-4.177-4.068-2.845 0-4.515 2.134-4.515 4.34 0 .859.331 1.781.744 2.281a.3.3 0 0 1 .069.288c-.076.315-.245.995-.278 1.134-.043.183-.145.222-.334.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.607-6.052 3.469 0 6.165 2.472 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.526-2.292-1.148l-.623 2.377c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-100 bg-white/50 dark:border-charcoal-lighter dark:bg-charcoal-light/30">
      <div className="container-narrow px-5 py-12 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a
              href="#hero"
              className="flex items-center gap-2 font-heading text-lg font-bold text-ink-800 dark:text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand text-sm text-white">
                RY
              </span>
              {profile.name}
            </a>
            <p className="mt-3 max-w-xs text-sm text-ink-500 dark:text-ink-400">
              {profile.role}. Turning data into clear, decision-ready insights.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-heading text-sm font-semibold text-ink-800 dark:text-white">
              Navigate
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-500 transition-colors hover:text-lavender-600 dark:text-ink-400 dark:hover:text-lavender-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-heading text-sm font-semibold text-ink-800 dark:text-white">
              Connect
            </h3>
            <div className="mt-3 flex gap-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-lighter dark:text-ink-300 dark:hover:text-lavender-300"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-lighter dark:text-ink-300 dark:hover:text-lavender-300"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-lighter dark:text-ink-300 dark:hover:text-lavender-300"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href={profile.socials.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-lavender-300 hover:text-lavender-600 dark:border-charcoal-lighter dark:text-ink-300 dark:hover:text-lavender-300"
              >
                <PinterestIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-ink-100 pt-6 dark:border-charcoal-lighter">
          <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-ink-400 sm:flex-row sm:text-left">
            <span>
              &copy; {year} {profile.name}. Built with Next.js &amp; Tailwind CSS.
            </span>
            <VisitCounter />
          </div>
        </div>
      </div>
    </footer>
  );
}
