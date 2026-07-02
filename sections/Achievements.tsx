"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, staggerItem } from "@/components/ui/Reveal";
import { achievements } from "@/lib/data";
import { getIcon } from "@/lib/icons";

export function Achievements() {
  return (
    <section id="achievements" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition and wins"
          subtitle="Moments that reflect my drive to build and compete."
        />

        <StaggerContainer className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {achievements.map((a) => {
            const Icon = getIcon(a.icon);
            const card = (
              <Card
                gradientBorder
                className="group h-full transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-soft">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-rose">
                      {a.rank}
                    </p>
                    <h3 className="font-heading text-lg font-bold text-ink-800 dark:text-white">
                      {a.title}
                    </h3>
                    <p className="text-sm text-ink-500 dark:text-ink-400">
                      {a.event}
                    </p>
                  </div>
                  {a.credentialUrl && (
                    <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-ink-300 transition-colors group-hover:text-lavender-500" />
                  )}
                </div>
              </Card>
            );
            return (
              <motion.div key={a.event} variants={staggerItem}>
                {a.credentialUrl ? (
                  <a
                    href={a.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${a.title} certificate`}
                  >
                    {card}
                  </a>
                ) : (
                  card
                )}
              </motion.div>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
