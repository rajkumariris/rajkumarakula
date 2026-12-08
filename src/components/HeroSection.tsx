"use client";

import React, { useState } from "react";
import { ArrowDownRight, Check, Copy, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const { profile } = portfolioData;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {profile.availability}
        </span>
        <span className="inline-flex items-center gap-1.5 px-1">
          <MapPin className="h-3.5 w-3.5" />
          {profile.location}
        </span>
      </div>

      <div className="mt-8 max-w-3xl">
        <p className="font-mono text-sm text-accent">
          {profile.name} · {profile.role}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
          {profile.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.bio}
        </p>
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a
          href="#skills"
          className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Explore Tech Stack
          <ArrowDownRight className="h-4 w-4" />
        </a>
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-surface-muted"
        >
          View Projects
        </a>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-4 py-2.5 font-mono text-xs text-muted transition-colors hover:border-foreground/25 hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" />
              Copied {profile.email}
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              {profile.email}
            </>
          )}
        </button>
      </div>

      <div className="mt-14 grid grid-cols-1 divide-y divide-border rounded-xl border border-border bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {profile.metrics.map((metric) => (
          <div key={metric.label} className="px-6 py-5">
            <div className="font-mono text-xs uppercase tracking-wider text-muted">
              {metric.label}
            </div>
            <div className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground">
              {metric.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
