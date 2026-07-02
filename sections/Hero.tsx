"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { profile } from "@/lib/data";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 sm:px-8"
    >
      <div className="container-narrow grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: text */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-lavender-100 bg-white/70 px-4 py-1.5 text-sm font-medium text-lavender-600 shadow-soft dark:border-charcoal-lighter dark:bg-charcoal-light dark:text-lavender-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-rose" />
            </span>
            {profile.role}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-heading text-4xl font-bold leading-tight text-ink-800 sm:text-5xl lg:text-6xl dark:text-white"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-lg font-medium text-ink-700 dark:text-ink-200"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-ink-600 dark:text-ink-300"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href={profile.resumeUrl} download>
              <Button size="lg">
                <Download className="h-4 w-4" />
                Resume
              </Button>
            </a>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg">
                <Github className="h-4 w-4" />
                GitHub
              </Button>
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="lg">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </Button>
            </a>
            <a href="#contact">
              <Button variant="ghost" size="lg">
                <Mail className="h-4 w-4" />
                Contact
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Right: photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-brand opacity-20 blur-2xl" />
          <motion.div
            animate={reduce ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="group relative rotate-2 overflow-hidden rounded-[2rem] border border-white/60 bg-white/40 p-2 shadow-soft-lg backdrop-blur-sm transition-transform duration-500 hover:rotate-0 dark:border-white/10 dark:bg-charcoal-light/40"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-gradient-soft">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 380px"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Floating status badge */}
          <motion.div
            animate={reduce ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-10 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-soft backdrop-blur-md dark:border-white/10 dark:bg-charcoal-light/80"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-brand text-white">
              <BadgeCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink-800 dark:text-white">
                Open to internships
              </p>
              <p className="text-[11px] text-ink-500 dark:text-ink-400">
                Data &amp; BI roles
              </p>
            </div>
          </motion.div>

          {/* Floating CGPA card */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-4 bottom-10 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-soft backdrop-blur-md dark:border-white/10 dark:bg-charcoal-light/80"
          >
            <p className="text-xs text-ink-500 dark:text-ink-400">CGPA</p>
            <p className="font-heading text-lg font-bold gradient-text">
              {profile.cgpa}
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-400 sm:flex"
      >
        <span className="text-xs">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
