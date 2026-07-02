"use client";

import { GraduationCap, MapPin, Award, Languages } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Reveal, StaggerContainer, staggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { about, education, profile, stats } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="About Me"
          title="A problem solver with a data-driven mindset"
          subtitle="Blending engineering fundamentals with analytics to build insights that matter."
        />

        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          {/* Summary */}
          <Reveal direction="right">
            <Card glass className="h-full">
              <div className="space-y-4">
                {about.summary.map((p, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-ink-600 dark:text-ink-300"
                  >
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {about.highlights.map((h) => (
                  <Pill key={h}>{h}</Pill>
                ))}
              </div>
            </Card>
          </Reveal>

          {/* Profile + education cards */}
          <div className="grid gap-6">
            <Reveal direction="left">
              <Card gradientBorder>
                <h3 className="font-heading text-lg font-semibold text-ink-800 dark:text-white">
                  {profile.name}
                </h3>
                <p className="mt-1 text-sm text-lavender-600 dark:text-lavender-300">
                  {profile.role}
                </p>
                <ul className="mt-4 space-y-3 text-sm text-ink-600 dark:text-ink-300">
                  <li className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-rose" />
                    {profile.location}
                  </li>
                  <li className="flex items-center gap-3">
                    <Award className="h-4 w-4 text-rose" />
                    CGPA {profile.cgpa}
                  </li>
                  <li className="flex items-center gap-3">
                    <GraduationCap className="h-4 w-4 text-rose" />
                    {profile.graduation}
                  </li>
                  <li className="flex items-center gap-3">
                    <Languages className="h-4 w-4 text-rose" />
                    {profile.languages.join(", ")}
                  </li>
                </ul>
              </Card>
            </Reveal>

            <Reveal direction="left" delay={0.1}>
              <Card glass>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lavender-50 text-lavender-600 dark:bg-charcoal-lighter dark:text-lavender-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h4 className="font-heading font-semibold text-ink-800 dark:text-white">
                    Education
                  </h4>
                </div>
                <ul className="mt-4 space-y-4">
                  {education.map((edu) => (
                    <li
                      key={edu.degree}
                      className="border-l-2 border-lavender-200 pl-4 dark:border-charcoal-lighter"
                    >
                      <p className="text-sm font-semibold text-ink-800 dark:text-white">
                        {edu.degree}
                      </p>
                      <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-400">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-400">
                        {edu.period}
                        {edu.score ? ` · ${edu.score}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>

        {/* Stats */}
        <StaggerContainer className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <motion.div key={s.label} variants={staggerItem}>
              <Card glass className="text-center transition-transform duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                <p className="font-heading text-3xl font-bold gradient-text">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
                  {s.label}
                </p>
              </Card>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
