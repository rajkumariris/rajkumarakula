"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { ContactSection } from "./ContactSection";
import { ExperienceSection } from "./ExperienceSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";

export function PortfolioShell() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <HeroSection />
        <SkillsSection
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
        <ProjectsSection
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
        <ExperienceSection />
        <ContactSection />
      </main>
      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-muted sm:flex-row">
          <span className="font-mono">
            © 2026 {portfolioData.profile.name}
          </span>
          <span className="font-mono">
            Built with Next.js, TypeScript & Tailwind CSS
          </span>
        </div>
      </footer>
    </div>
  );
}
