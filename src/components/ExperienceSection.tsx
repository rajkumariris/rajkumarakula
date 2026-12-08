import React from "react";
import { Award, Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-border py-20"
    >
      <div>
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
          <Briefcase className="h-3.5 w-3.5" />
          <span>Experience</span>
        </div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Where I&apos;ve built & shipped
        </h2>
      </div>

      <div className="mt-10 space-y-8">
        {portfolioData.experience.map((job) => (
          <div
            key={`${job.company}-${job.period}`}
            className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-surface p-6 md:grid-cols-12"
          >
            <div className="md:col-span-4">
              <p className="font-mono text-xs text-accent">{job.period}</p>
              <h3 className="mt-1.5 text-base font-semibold text-foreground">
                {job.role}
              </h3>
              <p className="text-sm text-muted">
                {job.company} · {job.location}
              </p>
            </div>

            <div className="md:col-span-8">
              <p className="text-sm leading-relaxed text-muted">
                {job.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {job.achievements.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {portfolioData.achievements.length > 0 && (
        <div className="mt-10 rounded-xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <Award className="h-3.5 w-3.5" />
            <span>Achievements</span>
          </div>
          <ul className="mt-3 space-y-2">
            {portfolioData.achievements.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-2.5 text-sm text-foreground"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>
                  <strong className="font-medium">{item.title}:</strong>{" "}
                  <span className="text-muted">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
