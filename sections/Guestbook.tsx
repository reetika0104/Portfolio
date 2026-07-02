"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const AVATARS = [
  { id: "aria", label: "Aria" },
  { id: "maya", label: "Maya" },
  { id: "kabir", label: "Kabir" },
  { id: "veer", label: "Veer" },
];

type Comment = {
  id: number;
  name: string;
  avatar: string;
  message: string;
  created_at: string;
};

function avatarSrc(id: string) {
  const known = AVATARS.some((a) => a.id === id);
  return `/avatars/${known ? id : "aria"}.svg`;
}

function formatDate(value: string) {
  // SQLite datetime('now') returns UTC "YYYY-MM-DD HH:MM:SS"
  const iso = value.includes("T") ? value : value.replace(" ", "T") + "Z";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function Guestbook() {
  const [comments, setComments] = React.useState<Comment[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [name, setName] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [avatar, setAvatar] = React.useState(AVATARS[0].id);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    fetch("/api/comments")
      .then((r) => r.json())
      .then((data) => {
        if (active && Array.isArray(data.comments)) setComments(data.comments);
      })
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !message.trim()) {
      setError("Please add your name and a message.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), avatar, message: message.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setComments((prev) => [data.comment as Comment, ...prev]);
      setName("");
      setMessage("");
      setAvatar(AVATARS[0].id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to post comment.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="guestbook" className="section-padding bg-surface-gray/40 dark:bg-charcoal-light/30">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Guestbook"
          title="Leave a note"
          subtitle="Say hi, share feedback, or drop a note. Your message appears here for everyone to see."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Form */}
          <Reveal direction="right">
            <Card glass className="h-full">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="gb-name"
                    className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200"
                  >
                    Your name
                  </label>
                  <input
                    id="gb-name"
                    type="text"
                    value={name}
                    maxLength={40}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-800 outline-none transition-colors focus:border-lavender-400 focus:ring-2 focus:ring-lavender-100 dark:border-charcoal-lighter dark:bg-charcoal dark:text-white"
                    placeholder="Jane Doe"
                  />
                </div>

                <div>
                  <span className="mb-2 block text-sm font-medium text-ink-700 dark:text-ink-200">
                    Pick an avatar
                  </span>
                  <div className="flex gap-3">
                    {AVATARS.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setAvatar(a.id)}
                        aria-label={`Select avatar ${a.label}`}
                        aria-pressed={avatar === a.id}
                        className={cn(
                          "relative h-14 w-14 overflow-hidden rounded-full ring-2 transition-all",
                          avatar === a.id
                            ? "ring-lavender-500 ring-offset-2 ring-offset-white dark:ring-offset-charcoal-light"
                            : "ring-transparent hover:ring-lavender-200"
                        )}
                      >
                        <Image
                          src={`/avatars/${a.id}.svg`}
                          alt={a.label}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gb-message"
                    className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="gb-message"
                    rows={3}
                    value={message}
                    maxLength={400}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-800 outline-none transition-colors focus:border-lavender-400 focus:ring-2 focus:ring-lavender-100 dark:border-charcoal-lighter dark:bg-charcoal dark:text-white"
                    placeholder="Loved your dashboards!"
                  />
                  <p className="mt-1 text-right text-xs text-ink-400">
                    {message.length}/400
                  </p>
                </div>

                {error && (
                  <p className="text-sm text-rose-dark dark:text-rose-light">{error}</p>
                )}

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Post Comment
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </Reveal>

          {/* Comments list */}
          <Reveal direction="left">
            <div className="space-y-4">
              {loading ? (
                <div className="flex items-center justify-center gap-2 py-16 text-ink-400">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Loading notes...
                </div>
              ) : comments.length === 0 ? (
                <Card glass className="flex flex-col items-center gap-3 py-16 text-center">
                  <MessageCircle className="h-8 w-8 text-lavender-400" />
                  <p className="text-sm text-ink-500 dark:text-ink-400">
                    No notes yet. Be the first to leave one!
                  </p>
                </Card>
              ) : (
                <div className="max-h-[520px] space-y-4 overflow-y-auto pr-1">
                  <AnimatePresence initial={false}>
                    {comments.map((c) => (
                      <motion.div
                        key={c.id}
                        layout
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        <Card glass className="flex gap-4">
                          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                            <Image
                              src={avatarSrc(c.avatar)}
                              alt=""
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2">
                              <p className="font-heading text-sm font-semibold text-ink-800 dark:text-white">
                                {c.name}
                              </p>
                              <span className="text-xs text-ink-400">
                                {formatDate(c.created_at)}
                              </span>
                            </div>
                            <p className="mt-1 break-words text-sm text-ink-600 dark:text-ink-300">
                              {c.message}
                            </p>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
