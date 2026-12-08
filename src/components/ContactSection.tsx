"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-border py-20"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <Mail className="h-3.5 w-3.5" />
            <span>Contact</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Let&apos;s build something solid
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Interested in working together or chatting about Java backend
            engineering, microservices, or distributed systems? Drop a note or
            reach out directly.
          </p>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={handleCopy}
              className="flex w-full items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-left transition-colors hover:border-foreground/25"
            >
              <div>
                <div className="font-mono text-[11px] text-muted">Email</div>
                <div className="text-sm font-medium text-foreground">
                  {profile.email}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </span>
            </button>

            {profile.phone && (
              <a
                href={`tel:${profile.phone}`}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-left transition-colors hover:border-foreground/25"
              >
                <div>
                  <div className="font-mono text-[11px] text-muted">Phone</div>
                  <div className="text-sm font-medium text-foreground">
                    {profile.phone}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </span>
              </a>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground/25"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground/25"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
              )}
              {profile.x && (
                <a
                  href={profile.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground/25"
                >
                  X / Twitter
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="rounded-xl border border-border bg-surface p-6">
            {sent ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  Message prepared
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Thanks, {name}. You can also open this directly in your email
                  client below.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(
                      `Portfolio inquiry from ${name}`
                    )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background"
                  >
                    Open Email Client
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-muted hover:text-foreground"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-muted"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-muted"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or problem you're working on..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-[11px] text-muted">
                    Replies within 24h
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
                  >
                    Send Message
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
