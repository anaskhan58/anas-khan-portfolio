import type { Resource } from "@/lib/validation/schemas";

/**
 * Learning resources. Only add links that are checked by
 * `npm run check:links` (scripts/check-links.mjs). Official documentation is
 * preferred over third-party summaries.
 */
export const resources: Resource[] = [
  {
    title: "The Python Tutorial",
    url: "https://docs.python.org/3/tutorial/",
    category: "Python",
    kind: "Official docs",
    note: "The official tour of the language; the best first reference.",
  },
  {
    title: "pandas User Guide",
    url: "https://pandas.pydata.org/docs/user_guide/index.html",
    category: "Python",
    kind: "Official docs",
    note: "Used in AuditGuard AI and FinOps AI for population-level analysis.",
  },
  {
    title: "pytest documentation",
    url: "https://docs.pytest.org/en/stable/",
    category: "Python",
    kind: "Official docs",
    note: "Fixtures and parametrisation, used across my Python projects.",
  },

  {
    title: "Anthropic: Building effective agents",
    url: "https://www.anthropic.com/engineering/building-effective-agents",
    category: "AI Engineering",
    kind: "Guide",
    note: "When a workflow is enough and when an agent is justified.",
  },
  {
    title: "Claude Code documentation",
    url: "https://docs.claude.com/en/docs/claude-code/overview",
    category: "AI Engineering",
    kind: "Official docs",
    note: "The assistant this website was built with.",
  },
  {
    title: "Ollama documentation",
    url: "https://docs.ollama.com/",
    category: "AI Engineering",
    kind: "Official docs",
    note: "Running open models locally, as in MedOps AI and LocalAI Studio.",
  },

  {
    title: "LangGraph documentation",
    url: "https://docs.langchain.com/oss/python/langgraph/overview",
    category: "Agentic AI",
    kind: "Official docs",
    note: "State graphs for agents; used for the MedOps AI supervisor agent.",
  },
  {
    title: "Model Context Protocol",
    url: "https://modelcontextprotocol.io/",
    category: "Agentic AI",
    kind: "Official docs",
    note: "The open protocol for connecting models to tools and data.",
  },

  {
    title: "pgvector",
    url: "https://github.com/pgvector/pgvector",
    category: "RAG",
    kind: "Reference",
    note: "Vector search inside PostgreSQL; HNSW indexes for retrieval.",
  },
  {
    title: "BEIR retrieval benchmark",
    url: "https://github.com/beir-cellar/beir",
    category: "RAG",
    kind: "Reference",
    note: "A benchmark suite that shows how retrieval quality is measured.",
  },

  {
    title: "FastAPI documentation",
    url: "https://fastapi.tiangolo.com/",
    category: "Backend Engineering",
    kind: "Official docs",
    note: "Dependency injection, validation and OpenAPI generation.",
  },
  {
    title: "SQLAlchemy 2.0 Unified Tutorial",
    url: "https://docs.sqlalchemy.org/en/20/tutorial/index.html",
    category: "Backend Engineering",
    kind: "Official docs",
    note: "Sessions, transactions and the 2.0 query style.",
  },
  {
    title: "PostgreSQL: Explicit Locking",
    url: "https://www.postgresql.org/docs/current/explicit-locking.html",
    category: "Backend Engineering",
    kind: "Official docs",
    note: "Row locks and SKIP LOCKED, the basis of the outbox worker.",
  },

  {
    title: "PostgreSQL documentation",
    url: "https://www.postgresql.org/docs/current/",
    category: "Data Engineering",
    kind: "Official docs",
    note: "Constraints, indexes and transactions from the source.",
  },
  {
    title: "Alembic tutorial",
    url: "https://alembic.sqlalchemy.org/en/latest/tutorial.html",
    category: "Data Engineering",
    kind: "Official docs",
    note: "Versioned schema migrations.",
  },

  {
    title: "Microservices.io: Transactional outbox",
    url: "https://microservices.io/patterns/data/transactional-outbox.html",
    category: "System Design",
    kind: "Reference",
    note: "The pattern behind reliable event publishing in MedOps AI.",
  },
  {
    title: "The Twelve-Factor App",
    url: "https://12factor.net/",
    category: "System Design",
    kind: "Guide",
    note: "Configuration, processes and disposability for deployable services.",
  },

  {
    title: "Kubernetes: Liveness, Readiness and Startup Probes",
    url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/",
    category: "DevOps",
    kind: "Official docs",
    note: "Why liveness should not depend on the database.",
  },
  {
    title: "Docker documentation",
    url: "https://docs.docker.com/",
    category: "DevOps",
    kind: "Official docs",
    note: "Images, Compose and multi-stage builds.",
  },
  {
    title: "GitHub Actions documentation",
    url: "https://docs.github.com/en/actions",
    category: "DevOps",
    kind: "Official docs",
    note: "CI for this site and scheduled jobs for the news digest.",
  },
  {
    title: "Next.js documentation",
    url: "https://nextjs.org/docs",
    category: "DevOps",
    kind: "Official docs",
    note: "The framework this site runs on; rendering, caching and deployment.",
  },

  {
    title: "NeetCode roadmap",
    url: "https://neetcode.io/roadmap",
    category: "Interview Preparation",
    kind: "Course",
    note: "Pattern-based data structures and algorithms practice.",
  },
  {
    title: "The System Design Primer",
    url: "https://github.com/donnemartin/system-design-primer",
    category: "Interview Preparation",
    kind: "Guide",
    note: "A widely used open guide to system design interviews.",
  },
];
