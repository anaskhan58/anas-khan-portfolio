import type { Project } from "@/lib/validation/schemas";

/**
 * Evidence: github.com/anaskhan58/medops-ai — README.md, docs/VERIFICATION_REPORT.md,
 * docs/TESTING.md, docs/SECURITY.md, backend/pyproject.toml, frontend/package.json.
 */
export const medopsAi: Project = {
  slug: "medops-ai",
  title: "MedOps AI",
  tagline: "Agentic healthcare operations platform",
  summary:
    "An admin console for clinic operations: conflict-free scheduling, a cited RAG knowledge assistant, a human-confirmed operations agent, document extraction and event-driven automation. Built on synthetic data only.",
  status: "published",
  featured: true,
  order: 1,
  kind: "Personal project",
  period: "2026",
  categories: ["Artificial Intelligence", "Agentic AI", "Backend Engineering", "Full Stack"],
  stack: [
    "Python",
    "FastAPI",
    "SQLAlchemy 2",
    "Alembic",
    "PostgreSQL 17",
    "pgvector",
    "LangGraph",
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Docker",
    "Pytest",
    "Vitest",
    "Playwright",
    "GitHub Actions",
  ],
  repo: "https://github.com/anaskhan58/medops-ai",
  demo: null,
  dataNotice:
    "All patient, provider and document data is synthetic. The system gives no diagnosis or treatment advice and is not HIPAA-compliant.",
  metrics: [
    {
      value: "218",
      label: "backend tests passing on PostgreSQL",
      source: "docs/VERIFICATION_REPORT.md",
      caveat: "Plus 40 frontend (Vitest) and 6 end-to-end (Playwright) tests: 264 across the three suites.",
    },
    {
      value: "93%",
      label: "backend line coverage",
      source: "docs/VERIFICATION_REPORT.md",
    },
    {
      value: "69.5% → 93.2%",
      label: "document field extraction, rules-only → rules + LLM fallback",
      source: "docs/VERIFICATION_REPORT.md",
      caveat:
        "41/59 → 55/59 field slots on a 13-document synthetic set. A regression check, not a held-out benchmark: the same author wrote the set and the system.",
    },
    {
      value: "1 of 5",
      label: "concurrent bookings for the same slot succeed",
      source: "docs/VERIFICATION_REPORT.md",
      caveat: "With the database constraint removed as a negative control, all 5 succeeded in 15/15 trials.",
    },
  ],
  caseStudy: {
    overview:
      "MedOps AI is a full-stack operations console for a fictional clinic. It covers appointment scheduling, a knowledge-base assistant, a LangGraph operations agent, document intelligence and workflow automation. The goal was to practise the parts of backend engineering that break in production: concurrency, idempotency, access control and honest evaluation of LLM features.",
    problem:
      "Clinic front offices juggle schedules, policy questions and incoming paperwork across disconnected tools. Double bookings, lost follow-up tasks and unverified answers to policy questions are common failure modes, and any AI added to this workflow must not act without a human and must refuse clinical questions.",
    solution:
      "A FastAPI backend over PostgreSQL that enforces scheduling rules in the database itself, an outbox-driven automation worker, a RAG assistant that cites its sources and refuses clinical or emergency questions before calling a model, and an agent that only proposes bookings. A human confirms every change.",
    architecture: {
      summary:
        "The Next.js server holds the JWT in an httpOnly cookie and proxies API calls, so the browser never talks to the API directly. FastAPI modules share one PostgreSQL database that also stores vector embeddings.",
      layers: [
        { name: "Client", items: ["Next.js 16 admin console", "Server-side session (httpOnly JWT cookie)"] },
        {
          name: "API — FastAPI",
          items: [
            "Auth + role checks (admin, staff, provider)",
            "Scheduling",
            "Knowledge assistant (RAG)",
            "Operations agent (LangGraph)",
            "Document intelligence",
          ],
        },
        { name: "Async", items: ["Transactional outbox", "Automation worker (SKIP LOCKED)"] },
        { name: "Data", items: ["PostgreSQL 17", "pgvector HNSW index", "Alembic migrations"] },
        { name: "Models", items: ["Offline mock (default)", "Ollama: llama3.2 + nomic-embed-text", "Any OpenAI-compatible endpoint"] },
      ],
    },
    dataFlow: [
      "Staff action or uploaded document reaches the FastAPI module through the Next.js server.",
      "The write and an outbox event are committed in the same database transaction.",
      "The worker claims events with SELECT … FOR UPDATE SKIP LOCKED; a unique key stops duplicate tasks.",
      "Agent proposals wait in a review queue until a human confirms them.",
    ],
    decisions: [
      {
        title: "Prevent double bookings in the database, not only in application code",
        why: "An EXCLUDE USING gist constraint over (provider, time range) makes overlapping appointments impossible even when two requests race past application checks.",
        alternatives:
          "Application-level checks alone fail under concurrency; this was demonstrated with a negative control where all 5 racing bookings succeeded.",
      },
      {
        title: "Transactional outbox for automation",
        why: "Writing the event in the same transaction as the business change means no event is lost if the process crashes between the two.",
        alternatives: "Publishing directly to a queue after commit risks lost or phantom events and would have added a broker to run.",
      },
      {
        title: "Human confirmation for every agent action",
        why: "The agent routes requests to scheduling, analytics or knowledge sub-agents but only creates proposals. Booking requires an explicit human step.",
      },
      {
        title: "Offline mock model as the default provider",
        why: "Tests and CI run deterministically without a paid API or a local model. Ollama or an OpenAI-compatible endpoint can be switched on by configuration.",
      },
    ],
    challenges: [
      "Proving the concurrency guarantees, which needed a repeatable race test and a negative control rather than a single passing run.",
      "Keeping the API contract in sync with the frontend: CI fails when backend routes change without regenerating the OpenAPI client.",
    ],
    lessons: [
      "An evaluation set written by the same person who builds the system is a regression check, not a benchmark. The report says so explicitly.",
      "The first CI run failed on API-contract drift; regenerating types became part of the workflow.",
    ],
    security: [
      "JWT signed with HS256, algorithm pinned on decode; roles enforced on every route.",
      "Clinical and emergency questions are refused before any model call.",
      "A heuristic prompt-injection tripwire and grounding checks on document extraction.",
      "Known gaps, documented in docs/SECURITY.md: in-memory rate limiting, no refresh tokens or revocation, CSP allows 'unsafe-inline'.",
    ],
    testing: [
      "Backend: 218 tests passing on PostgreSQL with 93% coverage; 211 passing on SQLite with 7 skipped.",
      "Frontend: 40 Vitest tests. End-to-end: 6 Playwright tests against the Docker stack.",
      "RAG retrieval on 22 questions: hit@1 0.95, hit@4 1.00. Guardrails 19/19.",
      "CI runs lint, SQLite and PostgreSQL + pgvector test suites, frontend checks and an API-contract check. End-to-end tests and Docker builds are not in CI.",
    ],
    limitations: [
      "Verified locally only; not deployed.",
      "Single instance of each service; no metrics or alerting.",
      "Plain-text documents only; the confidence indicator is not calibrated.",
      "Evaluation sets are small and single-author.",
    ],
    future: [
      "Add end-to-end tests and image builds to CI.",
      "Replace in-memory rate limiting with a shared store and add token revocation.",
      "Build a larger, independently written evaluation set for extraction and retrieval.",
    ],
  },
};
