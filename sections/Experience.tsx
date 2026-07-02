"use client";

import { Briefcase } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-surface-gray/40 dark:bg-charcoal-light/30">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've applied my skills"
          subtitle="Hands-on programs and internships that shaped my analytics and collaboration abilities."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-lavender-300 via-rose-light to-transparent sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {experiences.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal
                  key={exp.role}
                  direction={left ? "right" : "left"}
                  className={`relative sm:w-1/2 ${
                    left ? "sm:pr-10" : "sm:ml-auto sm:pl-10"
                  }`}
                >
                  {/* Dot */}
                  <span
                    className={`absolute top-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-brand text-white shadow-soft left-0 -translate-x-1/2 ${
                      left
                        ? "sm:left-auto sm:right-0 sm:translate-x-1/2"
                        : "sm:left-0 sm:-translate-x-1/2"
                    }`}
                  >
                    <Briefcase className="h-4 w-4" />
                  </span>

                  <Card glass className="ml-8 sm:ml-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading font-semibold text-ink-800 dark:text-white">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-medium text-lavender-600 dark:text-lavender-300">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-rose">
                      {exp.org}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {exp.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex gap-2 text-sm text-ink-600 dark:text-ink-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender-400" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.skills.map((s) => (
                        <Pill key={s}>{s}</Pill>
                      ))}
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
