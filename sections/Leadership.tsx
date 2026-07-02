"use client";

import { motion } from "framer-motion";
import { Users2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, staggerItem } from "@/components/ui/Reveal";
import { leadership } from "@/lib/data";

export function Leadership() {
  return (
    <section id="leadership" className="section-padding bg-surface-gray/40 dark:bg-charcoal-light/30">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Leadership"
          title="Leading and organizing"
          subtitle="Roles where I've driven initiatives, communicated clearly, and brought people together."
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-3">
          {leadership.map((role) => (
            <motion.div key={role.role} variants={staggerItem}>
              <Card glass className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-soft text-lavender-600 transition-transform duration-300 group-hover:scale-110 dark:bg-charcoal-lighter dark:text-lavender-300">
                  <Users2 className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-semibold text-ink-800 dark:text-white">
                  {role.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-rose">{role.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {role.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
