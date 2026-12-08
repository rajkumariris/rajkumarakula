"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, FolderGit2, X } from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolio";

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string | null) => void;
}

export function ProjectsSection({
  selectedSkill,
  onSelectSkill,
}: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const filteredProjects = selectedSkill
    ? portfolioData.projects.filter((project) =>
        project.tech.includes(selectedSkill)
      )
    : portfolioData.projects;

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-border py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Selected Work</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Featured engineering projects
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Distributed microservices, low-latency APIs, and event-driven
            backend systems built for scale and reliability.
          </p>
        </div>

        {selectedSkill && (
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="self-start rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground sm:self-auto"
          >
            Clear filter ({selectedSkill}) ×
          </button>
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-border bg-surface p-8 text-center">
          <p className="text-sm text-muted">
            No featured projects tagged specifically with{" "}
            <span className="font-mono text-foreground">{selectedSkill}</span>.
          </p>
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="mt-3 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-surface-muted"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-foreground/25 ${
                !selectedSkill && filteredProjects.length === 3 && index === 0
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-muted">
                  <span>{project.role}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted">
                  {project.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => {
                    const active = selectedSkill === tech;
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() =>
                          onSelectSkill(active ? null : tech)
                        }
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                          active
                            ? "border-accent/40 bg-accent-soft text-accent"
                            : "border-border bg-surface-muted text-muted hover:text-foreground"
                        }`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors hover:text-accent"
                  >
                    Architecture & details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex items-center gap-4 font-mono text-xs text-muted">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground"
                      >
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground"
                      >
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-accent">
                  {activeProject.role} · {activeProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-semibold text-foreground"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {activeProject.description}
            </p>

            <div className="mt-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                Engineering Highlights
              </h4>
              <ul className="mt-2.5 space-y-2">
                {activeProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {activeProject.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-border pt-4">
              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-foreground hover:bg-surface-muted"
                >
                  View Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-xs font-medium text-background hover:opacity-90"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
