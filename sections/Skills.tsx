"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, staggerItem } from "@/components/ui/Reveal";
import { skillCategories } from "@/lib/data";
import { getIcon } from "@/lib/icons";

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-surface-gray/40 dark:bg-charcoal-light/30">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Skills"
          title="Tools and technologies I work with"
          subtitle="From querying and wrangling data to modeling and visualizing it clearly."
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => {
            const Icon = getIcon(cat.icon);
            return (
              <motion.div key={cat.title} variants={staggerItem}>
                <Card glass className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-soft text-lavender-600 transition-transform duration-300 group-hover:scale-110 dark:bg-charcoal-lighter dark:text-lavender-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-ink-800 dark:text-white">
                      {cat.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <Pill key={skill}>{skill}</Pill>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
