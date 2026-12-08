export type SkillCategory =
  | "Languages"
  | "Backend & APIs"
  | "Data & Streaming"
  | "Cloud & Observability";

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
    name: "Rajkumar Akula",
    handle: "rajkumarakula.dev",
    role: "Software Engineer",
    headline: "Building scalable Java microservices and event-driven backend systems.",
    bio: "Software Engineer at Unvired specializing in Java 17, Spring Boot, Apache Kafka, PostgreSQL, Redis, and cloud-native distributed systems on AWS and Kubernetes.",
    location: "Bangalore, India",
    availability: "Software Engineer @ Unvired · Open to opportunities",
    email: "rajkumaromega1998@gmail.com",
    phone: "+91-7013461307",
    github: "https://github.com/rajkumariris",
    linkedin: "",
    x: "",
    resumeUrl: "#contact",
    metrics: [
      { label: "Current Role", value: "SDE @ Unvired" },
      { label: "Core Stack", value: "Java 17 & Spring Boot" },
      { label: "Specialties", value: "Microservices & Kafka" },
    ],
  },

  skillGroups: [
    {
      category: "Languages",
      tagline: "Core programming & query languages",
      description:
        "Writing clean, object-oriented backend services, optimized SQL queries, and ML/automation scripts.",
    },
    {
      category: "Backend & APIs",
      tagline: "Spring ecosystem & security",
      description:
        "RESTful MVC services, Spring Security with JWT/OAuth2, JPA/Hibernate persistence, and automated testing.",
    },
    {
      category: "Data & Streaming",
      tagline: "Databases, caching & event buses",
      description:
        "Transactional integrity, optimistic locking, Redis low-latency caching, Elasticsearch, and Kafka pipelines.",
    },
    {
      category: "Cloud & Observability",
      tagline: "Containers, AWS & telemetry",
      description:
        "Docker, Kubernetes HPA autoscaling, AWS deployments, Prometheus/Grafana metrics, and OpenTelemetry tracing.",
    },
  ] satisfies SkillGroup[],

  skills: [
    {
      name: "Java",
      category: "Languages",
      level: "Core",
      experience: "Production",
      summary:
        "Java 17 backend services, SOLID design patterns, concurrency, and JVM tuning.",
    },
    {
      name: "SQL",
      category: "Languages",
      level: "Core",
      experience: "Production",
      summary:
        "Relational schema design, query execution plan analysis, indexing, and transactions.",
    },
    {
      name: "Python",
      category: "Languages",
      level: "Proficient",
      experience: "Projects",
      summary:
        "Content-based recommendation engines using scikit-learn, TF-IDF, and cosine similarity.",
    },
    {
      name: "JavaScript",
      category: "Languages",
      level: "Familiar",
      experience: "Toolkit",
      summary:
        "Scripting, web fundamentals, and k6 load-testing scripts for backend API benchmarking.",
    },
    {
      name: "Spring Boot",
      category: "Backend & APIs",
      level: "Core",
      experience: "Production",
      summary:
        "Microservices, MVC REST APIs, centralized exception handling, validation, and Actuator.",
    },
    {
      name: "Spring Security",
      category: "Backend & APIs",
      level: "Core",
      experience: "Production",
      summary:
        "Authentication, JWT, OAuth 2.0, BCrypt password hashing, and role-based access control.",
    },
    {
      name: "JPA / Hibernate",
      category: "Backend & APIs",
      level: "Core",
      experience: "Production",
      summary:
        "Entity mappings, relationships, pagination, sorting, and optimistic locking.",
    },
    {
      name: "REST APIs",
      category: "Backend & APIs",
      level: "Core",
      experience: "Production",
      summary:
        "Contract-first API workflows, Swagger documentation, Bucket4j rate limiting, and Postman testing.",
    },
    {
      name: "JUnit & Mockito",
      category: "Backend & APIs",
      level: "Proficient",
      experience: "Production",
      summary:
        "Unit and integration test suites covering business logic, validations, and error flows.",
    },
    {
      name: "Apache Kafka",
      category: "Data & Streaming",
      level: "Core",
      experience: "Production",
      summary:
        "Asynchronous event-driven pipelines, consumer groups, retries, and Dead Letter Topics.",
    },
    {
      name: "PostgreSQL",
      category: "Data & Streaming",
      level: "Core",
      experience: "Production",
      summary:
        "Transactional persistence, HikariCP connection pool tuning, and query optimization.",
    },
    {
      name: "Redis",
      category: "Data & Streaming",
      level: "Core",
      experience: "Production",
      summary:
        "High-hit-ratio response and reference-data caching cutting API latency down to milliseconds.",
    },
    {
      name: "Elasticsearch",
      category: "Data & Streaming",
      level: "Proficient",
      experience: "Projects",
      summary:
        "Full-text search, custom/edge-ngram analyzers, completion suggestions, and filter caching.",
    },
    {
      name: "MySQL",
      category: "Data & Streaming",
      level: "Proficient",
      experience: "Projects",
      summary:
        "Relational modeling and transactional backend persistence for financial and web services.",
    },
    {
      name: "MongoDB",
      category: "Data & Streaming",
      level: "Familiar",
      experience: "Projects",
      summary:
        "Document storage for volatile currency conversion rates and cached financial payloads.",
    },
    {
      name: "Docker",
      category: "Cloud & Observability",
      level: "Core",
      experience: "Production",
      summary:
        "Containerized Spring Boot microservices, multi-node Nginx edge simulations, and local parity.",
    },
    {
      name: "AWS",
      category: "Cloud & Observability",
      level: "Proficient",
      experience: "Production",
      summary:
        "Production deployments, SQL/RDS connectivity, security groups, env config, and logging.",
    },
    {
      name: "Kubernetes",
      category: "Cloud & Observability",
      level: "Proficient",
      experience: "Projects",
      summary:
        "Deployments, Services, ConfigMaps, Secrets, and Horizontal Pod Autoscaling (HPA).",
    },
    {
      name: "Prometheus & Grafana",
      category: "Cloud & Observability",
      level: "Proficient",
      experience: "Projects",
      summary:
        "JVM, HTTP latency, HikariCP, and Kafka consumer lag dashboards with health alerting.",
    },
    {
      name: "OpenTelemetry",
      category: "Cloud & Observability",
      level: "Familiar",
      experience: "Projects",
      summary:
        "End-to-end distributed tracing with Jaeger and centralized Fluent Bit / Kibana logging.",
    },
    {
      name: "CI/CD & Git",
      category: "Cloud & Observability",
      level: "Core",
      experience: "Production",
      summary:
        "Git branching/release workflows, code reviews, Maven builds, and controlled deployments.",
    },
  ] satisfies SkillItem[],

  projects: [
    {
      id: "ott-streaming-platform",
      title: "Scalable Distributed OTT Streaming Platform",
      tagline:
        "Netflix-inspired distributed microservices backend with search, HLS transcoding, CDN caching, hybrid recommendations, and observability",
      description:
        "Designed and developed a scalable video streaming backend using Java 17 and Spring Boot microservices supporting user authentication, content discovery, personalized profiles, watchlists, viewing history, playback management, and event-driven workflows.",
      highlights: [
        "Distributed Search (Elasticsearch + Kafka + Redis): Full-text search across 10,000+ movies, Kafka-driven async indexing (1,000+ events/min), completion & edge-ngram autocomplete (<100ms p95), 40–60% p95 latency reduction, and 60%+ Redis cache hit ratio.",
        "Video Ingestion & Adaptive Bitrate Streaming: Spring Boot + MinIO S3-compatible storage with async FFmpeg transcoding (<3s upload API job acceptance) into 4 HLS renditions (360p, 480p, 720p, 1080p) and 99%+ segment delivery.",
        "Nginx Edge CDN Simulation: Edge proxy_cache for .m3u8/.ts assets targeting 75%+ cache hit ratio, 60% origin traffic reduction, <30s cache staleness, 30% lower delivery latency, and 99.9% delivery under edge failover (JMeter/k6).",
        "Hybrid Recommendation Engine: Combined popularity signals, Python/scikit-learn TF-IDF content similarity, and collaborative filtering (15–20% Precision@10 gain) powered by Kafka analytics (5,000+ events/min) and Redis-cached APIs (500+ req/s, <100ms p95).",
        "Full Observability & Auto-Scaling: Prometheus, Grafana, Micrometer, OpenTelemetry/Jaeger tracing, Fluent Bit/Kibana logging, HikariCP & Kafka lag dashboards; tested at 1,000 VUs with k6 and Kubernetes HPA scaling (2–5 pods, 30–40% p95 API latency cut).",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "PostgreSQL",
        "Redis",
        "Apache Kafka",
        "Elasticsearch",
        "Docker",
        "Kubernetes",
        "Python",
        "Prometheus & Grafana",
        "OpenTelemetry",
      ],
      year: "2025",
      role: "Distributed Systems Architecture",
    },
    {
      id: "transaction-api",
      title: "Transaction API | Rate Limiter | Core System",
      tagline:
        "Low-latency currency conversion, rate-limited financial reporting, and RBAC-secured core API",
      description:
        "Engineered a secured financial transaction and reporting system following SOLID principles and MVC architecture, combining Redis caching, MongoDB storage for volatile exchange rates, and Bucket4j rate limiting.",
      highlights: [
        "Reduced currency conversion API response time from 500ms to 2ms using Redis caching.",
        "Stored cached results in MongoDB for efficient handling of volatile currency conversion rates alongside MySQL persistence.",
        "Secured every endpoint with Spring Security and JWT, enforcing client role and authority-based authorization.",
        "Built a secured Financial Reporting API protected with Bucket4j rate limiting and documented with Swagger API.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "JPA / Hibernate",
        "REST APIs",
        "MySQL",
        "Redis",
        "MongoDB",
      ],
      year: "2024",
      role: "Backend Engineer",
      repoUrl: "https://github.com/rajkumariris/TransactionApi",
    },
    {
      id: "ecommerce-microservices",
      title: "E-Commerce Application | Java, Microservices",
      tagline:
        "Scalable multi-microservice e-commerce backend with OAuth 2.0, Stripe/RazorPay payments, and monitoring",
      description:
        "Built a distributed e-commerce backend platform with multiple Spring Boot microservices, integrating payment gateways, Redis API caching, Kafka event communication, and Prometheus/Grafana observability on AWS.",
      highlights: [
        "Optimized API response time from ~120ms to 8ms by caching API responses with Redis.",
        "Integrated Stripe and RazorPay payment gateways alongside OAuth 2.0 authentication for secure checkout flows.",
        "Connected microservices via Apache Kafka, Spring Cloud, and containerized deployments with Docker.",
        "Implemented system logging and monitoring using Prometheus, Grafana, and AWS.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "JPA / Hibernate",
        "REST APIs",
        "Apache Kafka",
        "Redis",
        "Docker",
        "AWS",
        "Prometheus & Grafana",
      ],
      year: "2024",
      role: "Backend Engineer",
      repoUrl: "https://github.com/rajkumariris/industryProject",
    },
  ] as ProjectItem[],

  experience: [
    {
      company: "Unvired",
      role: "Software Engineer | Trade Capture Engine",
      period: "Oct 2024 — Present",
      location: "Bangalore, India",
      summary:
        "Designing, building, and maintaining a financial Trade Capture Engine in Java and Spring Boot to capture, validate, persist, and asynchronously process trade transactions.",
      achievements: [
        "Developed RESTful MVC APIs for trade creation, modification, retrieval, and cancellation with comprehensive validations (product, counterparty, quantity, price, delivery date, duplicate trade, and user authorization checks).",
        "Implemented Spring Security, JWT, OAuth2, and BCrypt for authentication, role-based access control (RBAC), and API security.",
        "Designed PostgreSQL schemas and JPA/Hibernate entity mappings with pagination, sorting, optimized queries, optimistic locking, and database transactions to prevent concurrent updates.",
        "Used Apache Kafka to publish and consume asynchronous trade lifecycle events, and integrated Redis caching for frequently accessed reference data.",
        "Built centralized exception handling, request validation, logging, and standardized API responses, verified via JUnit/Mockito unit & integration tests and Postman API workflows.",
        "Containerized services with Docker and deployed to AWS (RDS/SQL connectivity, security groups, environment variables, logging), supporting Git release workflows and production root-cause debugging.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "PostgreSQL",
        "JPA / Hibernate",
        "Apache Kafka",
        "Redis",
        "Docker",
        "AWS",
        "JUnit & Mockito",
        "REST APIs",
      ],
    },
  ] satisfies ExperienceItem[],

  achievements: [
    {
      title: "Data Structures & Algorithms",
      detail:
        "Solved DSA problems across platforms including LeetCode, building strong problem-solving intuition and algorithmic efficiency.",
    },
  ],
};
