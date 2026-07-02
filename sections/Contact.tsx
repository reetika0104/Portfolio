"use client";

import * as React from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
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
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-charcoal via-[#241f38] to-charcoal p-6 shadow-soft-lg sm:p-10 lg:p-14">
          {/* Ambient glow blobs */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-lavender-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-rose/20 blur-3xl" />

          <div className="relative">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-lavender-200">
              Contact
            </span>
            <h2 className="mt-4 max-w-xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Let&apos;s build{" "}
              <span className="bg-gradient-to-r from-lavender-300 to-rose-light bg-clip-text text-transparent">
                something great.
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-300">
              Open to internships and opportunities in Data Analytics, Business
              Intelligence, and Software Engineering. Let&apos;s connect.
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {/* Contact details */}
              <Reveal direction="right">
                <div className="grid h-full gap-4 sm:grid-cols-2">
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    const inner = (
                      <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand text-white transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="mt-3 text-xs uppercase tracking-wider text-ink-400">
                          {item.label}
                        </p>
                        <p className="mt-1 break-words text-sm font-medium text-white">
                          {item.value}
                        </p>
                      </div>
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
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-ink-200"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="user_name"
                        type="text"
                        required
                        autoComplete="name"
                        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-ink-500 focus:border-lavender-400 focus:ring-2 focus:ring-lavender-500/30"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-ink-200"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="user_email"
                        type="email"
                        required
                        autoComplete="email"
                        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-ink-500 focus:border-lavender-400 focus:ring-2 focus:ring-lavender-500/30"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-ink-200"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        className="w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-ink-500 focus:border-lavender-400 focus:ring-2 focus:ring-lavender-500/30"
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
                    <p className="text-center text-xs text-ink-500">
                      This form uses an EmailJS placeholder. Configure your keys
                      to go live.
                    </p>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
