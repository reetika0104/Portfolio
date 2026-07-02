"use client";

import * as React from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/lib/data";

type Status = "idle" | "sending" | "sent";

export function Contact() {
  const [status, setStatus] = React.useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    // ---------------------------------------------------------------
    // EmailJS placeholder.
    // To enable: install @emailjs/browser and replace the block below:
    //
    // import emailjs from "@emailjs/browser";
    // await emailjs.sendForm(
    //   "YOUR_SERVICE_ID",
    //   "YOUR_TEMPLATE_ID",
    //   e.currentTarget,
    //   "YOUR_PUBLIC_KEY"
    // );
    // ---------------------------------------------------------------
    await new Promise((r) => setTimeout(r, 900));

    setStatus("sent");
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setStatus("idle"), 4000);
  }

  const contactItems = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: Linkedin, label: "LinkedIn", value: "reetika-yadav", href: profile.socials.linkedin },
    { icon: Github, label: "GitHub", value: "@reetika0104", href: profile.socials.github },
    { icon: MapPin, label: "Location", value: profile.location, href: undefined },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          subtitle="Open to internships and opportunities in Data Analytics, Business Intelligence, and Software Engineering."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact details */}
          <Reveal direction="right">
            <div className="grid h-full gap-4 sm:grid-cols-2">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <Card glass className="group h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-soft text-lavender-600 transition-transform duration-300 group-hover:scale-110 dark:bg-charcoal-lighter dark:text-lavender-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-3 text-xs uppercase tracking-wider text-ink-400">
                      {item.label}
                    </p>
                    <p className="mt-1 break-words text-sm font-medium text-ink-800 dark:text-white">
                      {item.value}
                    </p>
                  </Card>
                );
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="left">
            <Card gradientBorder>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="user_name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-800 outline-none transition-colors focus:border-lavender-400 focus:ring-2 focus:ring-lavender-100 dark:border-charcoal-lighter dark:bg-charcoal dark:text-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="user_email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-800 outline-none transition-colors focus:border-lavender-400 focus:ring-2 focus:ring-lavender-100 dark:border-charcoal-lighter dark:bg-charcoal dark:text-white"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full resize-none rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-800 outline-none transition-colors focus:border-lavender-400 focus:ring-2 focus:ring-lavender-100 dark:border-charcoal-lighter dark:bg-charcoal dark:text-white"
                    placeholder="Tell me about the opportunity..."
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={status !== "idle"}
                >
                  {status === "sent" ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Message Sent
                    </>
                  ) : status === "sending" ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
                <p className="text-center text-xs text-ink-400">
                  This form uses an EmailJS placeholder. Configure your keys to
                  go live.
                </p>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
