"use client";

import React, { useState } from "react";
import { Activity, Code2, Cpu, Database, Server } from "lucide-react";
import { portfolioData, SkillCategory } from "@/data/portfolio";

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string | null) => void;
}

const categories: Array<"All" | SkillCategory> = [
  "All",
  "Languages",
  "Backend & APIs",
  "Data & Streaming",
  "Cloud & Observability",
];

const categoryIcons: Record<SkillCategory, React.ReactNode> = {
  Languages: <Code2 className="h-4 w-4 text-accent" />,
  "Backend & APIs": <Server className="h-4 w-4 text-accent" />,
  "Data & Streaming": <Database className="h-4 w-4 text-accent" />,
  "Cloud & Observability": <Activity className="h-4 w-4 text-accent" />,
};

const levelStyles = {
  Core: "border-accent/30 bg-accent-soft text-accent",
  Proficient: "border-border bg-surface-muted text-foreground",
  Familiar: "border-border bg-transparent text-muted",
} as const;

export function SkillsSection({
  selectedSkill,
  onSelectSkill,
}: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>(
    "All"
  );

  const visibleSkills =
    activeCategory === "All"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === activeCategory);

  const projectCountForSkill = (skillName: string) =>
    portfolioData.projects.filter((p) => p.tech.includes(skillName)).length;

  return (
    <section id="skills" className="scroll-mt-24 border-t border-border py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <Cpu className="h-3.5 w-3.5" />
            <span>Skills & Tech Stack</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Backend, distributed systems &amp; cloud toolkit
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Filter by layer or click any technology to highlight projects built
            with it below.
          </p>
        </div>

        {selectedSkill && (
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="self-start rounded-lg border border-accent/30 bg-accent-soft px-3 py-1.5 font-mono text-xs text-accent transition-opacity hover:opacity-80 sm:self-auto"
          >
            Filtering projects: {selectedSkill} ×
          </button>
        )}
      </div>

      {/* Stack Architecture Overview */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioData.skillGroups.map((group) => {
          const isSelectedCategory = activeCategory === group.category;
          return (
            <button
              key={group.category}
              type="button"
              onClick={() =>
                setActiveCategory(
                  isSelectedCategory ? "All" : group.category
                )
              }
              className={`group rounded-xl border p-4 text-left transition-colors ${
                isSelectedCategory
                  ? "border-accent/50 bg-accent-soft/40"
                  : "border-border bg-surface hover:border-foreground/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background">
                  {categoryIcons[group.category]}
                </span>
                <span className="font-mono text-xs text-muted">
                  {
                    portfolioData.skills.filter(
                      (s) => s.category === group.category
                    ).length
                  }{" "}
                  tools
                </span>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                {group.category}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-accent">
                {group.tagline}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {group.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Category Filter Tabs */}
      <div
        className="mt-8 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter skills by category"
      >
        {categories.map((category) => {
          const active = activeCategory === category;
          const count =
            category === "All"
              ? portfolioData.skills.length
              : portfolioData.skills.filter((s) => s.category === category)
                  .length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(category)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-surface text-muted hover:border-foreground/25 hover:text-foreground"
              }`}
            >
              <span>{category}</span>
              <span
                className={`font-mono text-[11px] ${
                  active ? "opacity-75" : "text-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Skill Grid */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visibleSkills.map((skill) => {
          const isSelected = selectedSkill === skill.name;
          const relatedProjects = projectCountForSkill(skill.name);

          return (
            <button
              key={skill.name}
              type="button"
              onClick={() =>
                onSelectSkill(isSelected ? null : skill.name)
              }
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                isSelected
                  ? "border-accent bg-accent-soft/50 ring-1 ring-accent/30"
                  : "border-border bg-surface hover:border-foreground/25"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {skill.name}
                  </span>
                  <span
                    className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] ${
                      levelStyles[skill.level]
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-2.5 font-mono text-[11px] text-muted">
                <span>{skill.experience}</span>
                <span>
                  {relatedProjects > 0
                    ? `${relatedProjects} project${relatedProjects > 1 ? "s" : ""}`
                    : skill.category}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
