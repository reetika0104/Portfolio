"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, staggerItem } from "@/components/ui/Reveal";
import { certifications } from "@/lib/data";
import { getIcon } from "@/lib/icons";

export function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous learning"
          subtitle="Credentials that back up my hands-on experience."
        />

        <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => {
            const Icon = getIcon(cert.icon);
            return (
              <motion.div key={cert.title} variants={staggerItem}>
                <Card glass className="group flex h-full flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-soft text-lavender-600 transition-transform duration-300 group-hover:scale-110 dark:bg-charcoal-lighter dark:text-lavender-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading font-semibold text-ink-800 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
                    {cert.issuer} &middot; {cert.date}
                  </p>
                  <div className="mt-auto pt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="ghost" size="sm" className="px-0">
                        View Credential
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    </a>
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
