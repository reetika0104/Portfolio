"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Target, Lightbulb, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { projects, type Project } from "@/lib/data";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

const accentGradient: Record<Project["accent"], string> = {
  lavender: "from-lavender-400 to-lavender-600",
  rose: "from-rose-light to-rose",
  violet: "from-lavender-300 to-rose",
};

export function Projects() {
  const [selected, setSelected] = React.useState<Project | null>(null);

  return (
    <section id="projects" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Projects"
          title="Work I'm proud of"
          subtitle="A selection of analytics and engineering projects, from ETL pipelines to interactive dashboards."
        />

        <div className="space-y-8">
          {projects.map((project, i) => {
            const Icon = getIcon(project.icon);
            const reversed = i % 2 === 1;
            return (
              <Reveal key={project.id} direction={reversed ? "left" : "right"}>
                <Card className="overflow-hidden p-0">
                  <div
                    className={cn(
                      "grid gap-0 lg:grid-cols-2",
                      reversed && "lg:[direction:rtl]"
                    )}
                  >
                    {/* Illustration */}
                    <div
                      className={cn(
                        "relative flex min-h-[220px] items-center justify-center bg-gradient-to-br p-10 lg:[direction:ltr]",
                        accentGradient[project.accent]
                      )}
                    >
                      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_30%,white_1px,transparent_1px)] [background-size:24px_24px]" />
                      <motion.div
                        whileHover={{ scale: 1.08, rotate: 3 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm"
                      >
                        <Icon className="h-12 w-12 text-white" />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-8 lg:[direction:ltr]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-lavender-500">
                        {project.timeline}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-bold text-ink-800 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                        {project.problem}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <Pill key={t}>{t}</Pill>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Button size="sm" onClick={() => setSelected(project)}>
                          Learn More
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="secondary" size="sm">
                            <Github className="h-4 w-4" />
                            GitHub
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Detail modal */}
      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
      >
        {selected && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-lavender-500">
              {selected.timeline}
            </p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-ink-800 dark:text-white">
              {selected.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {selected.tech.map((t) => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>

            <div className="mt-6 space-y-5">
              <DetailBlock
                icon={<Target className="h-4 w-4" />}
                label="Problem"
                text={selected.problem}
              />
              <DetailBlock
                icon={<Lightbulb className="h-4 w-4" />}
                label="Solution"
                text={selected.solution}
              />

              <div>
                <h4 className="mb-2 flex items-center gap-2 font-heading text-sm font-semibold text-ink-800 dark:text-white">
                  <Sparkles className="h-4 w-4 text-rose" />
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {selected.features.map((f) => (
                    <li
                      key={f}
                      className="flex gap-2 text-sm text-ink-600 dark:text-ink-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-gradient-soft p-4 dark:bg-charcoal-lighter">
                <h4 className="font-heading text-sm font-semibold text-ink-800 dark:text-white">
                  Impact
                </h4>
                <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
                  {selected.impact}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={selected.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button>
                  <Github className="h-4 w-4" />
                  View on GitHub
                </Button>
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

function DetailBlock({
  icon,
  label,
  text,
}: {
  icon: React.ReactNode;
  label: string;
  text: string;
}) {
  return (
    <div>
      <h4 className="mb-1 flex items-center gap-2 font-heading text-sm font-semibold text-ink-800 dark:text-white">
        <span className="text-rose">{icon}</span>
        {label}
      </h4>
      <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
        {text}
      </p>
    </div>
  );
}
