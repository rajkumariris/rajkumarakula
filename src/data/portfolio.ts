export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Cloud & DevOps";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  level: "Core" | "Proficient" | "Familiar";
  experience: string;
  summary: string;
}

export interface SkillGroup {
  category: SkillCategory;
  tagline: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  year: string;
  role: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  tech: string[];
}

export const portfolioData = {
  profile: {
    name: "Alex Mercer",
    handle: "alexmercer.dev",
    role: "Software Engineer",
    headline: "Building fast, resilient web software and developer tools.",
    bio: "I design and ship full-stack TypeScript applications, distributed backend services, and minimal interfaces that stay fast under real-world load.",
    location: "San Francisco, CA",
    availability: "Open to Software Engineering roles",
    email: "alex@alexmercer.dev",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    x: "https://x.com",
    resumeUrl: "#contact",
    metrics: [
      { label: "Years Experience", value: "5+" },
      { label: "Production Systems", value: "18" },
      { label: "Primary Focus", value: "Full-Stack & Systems" },
    ],
  },

  skillGroups: [
    {
      category: "Languages",
      tagline: "Strongly typed foundations",
      description:
        "Writing predictable, maintainable code across web runtimes, APIs, and CLI tooling.",
    },
    {
      category: "Frontend",
      tagline: "Accessible, responsive UI",
      description:
        "Component architectures with crisp typography, zero-jank interactions, and SSR.",
    },
    {
      category: "Backend",
      tagline: "APIs, data & reliability",
      description:
        "Low-latency HTTP services, relational modeling, caching, and background workers.",
    },
    {
      category: "Cloud & DevOps",
      tagline: "Shipping & observability",
      description:
        "Containerized deployments, CI/CD pipelines, edge caching, and telemetry.",
    },
  ] satisfies SkillGroup[],

  skills: [
    {
      name: "TypeScript",
      category: "Languages",
      level: "Core",
      experience: "5 yrs",
      summary: "End-to-end type safety across Next.js apps, Node services, and SDKs.",
    },
    {
      name: "Python",
      category: "Languages",
      level: "Proficient",
      experience: "4 yrs",
      summary: "Data pipelines, automation scripts, and FastAPI microservices.",
    },
    {
      name: "Go",
      category: "Languages",
      level: "Proficient",
      experience: "2 yrs",
      summary: "Concurrent network services, CLIs, and lightweight workers.",
    },
    {
      name: "SQL",
      category: "Languages",
      level: "Core",
      experience: "5 yrs",
      summary: "Schema design, query tuning, indexing, and transactional integrity.",
    },
    {
      name: "React",
      category: "Frontend",
      level: "Core",
      experience: "5 yrs",
      summary: "Server/Client component composition, hooks, and state architecture.",
    },
    {
      name: "Next.js",
      category: "Frontend",
      level: "Core",
      experience: "4 yrs",
      summary: "App Router, streaming SSR, caching strategies, and edge middleware.",
    },
    {
      name: "Tailwind CSS",
      category: "Frontend",
      level: "Core",
      experience: "4 yrs",
      summary: "Design tokens, responsive layouts, and accessible dark/light theming.",
    },
    {
      name: "Playwright",
      category: "Frontend",
      level: "Proficient",
      experience: "3 yrs",
      summary: "End-to-end browser verification and visual regression testing.",
    },
    {
      name: "Node.js",
      category: "Backend",
      level: "Core",
      experience: "5 yrs",
      summary: "REST/GraphQL APIs, event streams, and worker queues.",
    },
    {
      name: "PostgreSQL",
      category: "Backend",
      level: "Core",
      experience: "5 yrs",
      summary: "Multi-tenant schemas, CTEs, partial indexes, and migrations.",
    },
    {
      name: "Redis",
      category: "Backend",
      level: "Proficient",
      experience: "3 yrs",
      summary: "Rate limiting, distributed locks, pub/sub, and response caching.",
    },
    {
      name: "GraphQL / tRPC",
      category: "Backend",
      level: "Proficient",
      experience: "3 yrs",
      summary: "Contract-first APIs with schema validation and generated clients.",
    },
    {
      name: "Docker",
      category: "Cloud & DevOps",
      level: "Proficient",
      experience: "4 yrs",
      summary: "Multi-stage container builds and local compose environments.",
    },
    {
      name: "AWS",
      category: "Cloud & DevOps",
      level: "Proficient",
      experience: "3 yrs",
      summary: "ECS, S3, CloudFront, RDS, and IAM least-privilege setups.",
    },
    {
      name: "GitHub Actions",
      category: "Cloud & DevOps",
      level: "Core",
      experience: "4 yrs",
      summary: "Automated lint, typecheck, test matrices, and preview deployments.",
    },
    {
      name: "OpenTelemetry",
      category: "Cloud & DevOps",
      level: "Familiar",
      experience: "2 yrs",
      summary: "Structured logs, distributed traces, and p95 latency dashboards.",
    },
  ] satisfies SkillItem[],

  projects: [
    {
      id: "pulse-telemetry",
      title: "PulseTrace",
      tagline: "Lightweight request tracing & p95 latency explorer for Node APIs",
      description:
        "Built an OpenTelemetry-compatible trace collector and minimal web inspector designed for small engineering teams who want instant latency breakdowns without enterprise APM bloat.",
      highlights: [
        "Ingests 12k+ spans/sec per instance with batched PostgreSQL writes",
        "Sub-50ms flamegraph filtering built with React and virtualized timelines",
        "Zero-dependency Node SDK (< 8KB gzipped) with automatic context propagation",
      ],
      tech: ["TypeScript", "Next.js", "PostgreSQL", "Go", "Tailwind CSS"],
      year: "2026",
      role: "Creator & Lead Engineer",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "schema-sync",
      title: "DiffGuard",
      tagline: "Zero-downtime PostgreSQL migration linter for GitHub Pull Requests",
      description:
        "CLI and GitHub Action that parses SQL migrations before merge, flagging table locks, unindexed foreign keys, and unsafe column drops directly in PR reviews.",
      highlights: [
        "Catches 14 classes of lock-inducing DDL statements in CI under 400ms",
        "Generates safe expand-and-contract migration templates automatically",
        "Adopted across 30+ internal and open-source backend repositories",
      ],
      tech: ["Go", "PostgreSQL", "SQL", "Docker", "GitHub Actions"],
      year: "2025",
      role: "Core Author",
      repoUrl: "https://github.com",
    },
    {
      id: "canvas-kit",
      title: "Monolith UI",
      tagline: "Keyboard-first command palette & accessible design primitives",
      description:
        "A minimalist React component suite focused on strict WAI-ARIA compliance, predictable keyboard navigation, and zero runtime CSS overhead.",
      highlights: [
        "100/100 Lighthouse Accessibility & Performance scores across demo suite",
        "Composable primitives tested with Playwright keyboard & screen-reader flows",
        "Dark and light tokens driven cleanly by CSS custom properties",
      ],
      tech: ["TypeScript", "React", "Tailwind CSS", "Playwright"],
      year: "2025",
      role: "Maintainer",
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "edge-cache-router",
      title: "EdgeKV Router",
      tagline: "Multi-region feature flag & rate-limit control plane",
      description:
        "Low-latency configuration service syncing rule updates to edge workers with Redis-backed sliding-window rate limits and instant rollback.",
      highlights: [
        "Reduced p99 flag evaluation overhead to under 2ms globally",
        "Audit log stream with immutable snapshots for instant config rollback",
        "Automated canary verification pipeline in GitHub Actions",
      ],
      tech: ["TypeScript", "Node.js", "Redis", "AWS", "Docker"],
      year: "2024",
      role: "Full-Stack Engineer",
      repoUrl: "https://github.com",
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      company: "Northstar Systems",
      role: "Senior Software Engineer",
      period: "2024 — Present",
      location: "San Francisco, CA",
      summary:
        "Leading frontend architecture and core API reliability for a developer analytics platform serving 40k+ weekly active engineers.",
      achievements: [
        "Re-architected the query dashboard on Next.js App Router, cutting initial page load by 48%.",
        "Introduced PostgreSQL read replicas and Redis query caching, reducing p95 API latency from 620ms to 110ms.",
        "Mentored 4 engineers through code reviews, RFC design docs, and automated Playwright CI gates.",
      ],
      tech: ["TypeScript", "Next.js", "React", "PostgreSQL", "Redis", "AWS"],
    },
    {
      company: "Kestrel Labs",
      role: "Software Engineer",
      period: "2022 — 2024",
      location: "Remote",
      summary:
        "Built customer-facing billing workflows, webhook delivery pipelines, and internal observability tooling.",
      achievements: [
        "Designed an idempotent webhook dispatcher in Go & Node.js handling 2M+ monthly events with automatic backoff.",
        "Built a type-safe design system in React and Tailwind CSS used across 3 product surfaces.",
        "Containerized local development and CI test suites with Docker and GitHub Actions.",
      ],
      tech: ["TypeScript", "React", "Node.js", "Go", "Docker", "Tailwind CSS"],
    },
    {
      company: "Beacon Digital",
      role: "Junior Full-Stack Engineer",
      period: "2021 — 2022",
      location: "Seattle, WA",
      summary:
        "Developed full-stack web applications, REST APIs, and automated test suites for B2B SaaS clients.",
      achievements: [
        "Delivered responsive customer portals with TypeScript, React, and PostgreSQL.",
        "Automated regression checks with Playwright, cutting manual QA cycles in half.",
      ],
      tech: ["TypeScript", "React", "Python", "SQL", "Playwright"],
    },
  ] satisfies ExperienceItem[],
};
