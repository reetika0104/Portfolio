import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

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
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-ink-100 pt-6 text-center text-sm text-ink-400 dark:border-charcoal-lighter">
          &copy; {year} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
