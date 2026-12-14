/**
 * Skills grouped by area. Each skill lists the project slugs that show it in
 * use. No proficiency percentages: evidence instead.
 * A skill with no evidence must not be added.
 */
export type Skill = { name: string; evidence: string[] };
export type SkillGroup = { title: string; description: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming languages",
    description: "Languages I have shipped working code in.",
    skills: [
      { name: "Python", evidence: ["medops-ai", "auditguard-ai", "finops-ai", "ai-news-aggregator"] },
      { name: "TypeScript", evidence: ["medops-ai", "engineering-portfolio"] },
      { name: "JavaScript", evidence: ["investment-portfolio-tracker"] },
      { name: "SQL", evidence: ["medops-ai"] },
    ],
  },
  {
    title: "AI and machine learning",
    description: "Using models inside systems, with evaluation.",
    skills: [
      { name: "Retrieval-augmented generation (RAG)", evidence: ["medops-ai"] },
      { name: "Embeddings and vector search", evidence: ["medops-ai"] },
      { name: "LLM evaluation and guardrails", evidence: ["medops-ai", "finops-ai"] },
      { name: "Structured LLM output (Pydantic)", evidence: ["ai-news-aggregator"] },
    ],
  },
  {
    title: "Agentic AI and LLM systems",
    description: "Agents with human checkpoints and narrow tools.",
    skills: [
      { name: "LangGraph", evidence: ["medops-ai"] },
      { name: "Human-in-the-loop agent design", evidence: ["medops-ai"] },
      { name: "Ollama (local models)", evidence: ["medops-ai", "finops-ai"] },
      { name: "OpenAI-compatible APIs", evidence: ["medops-ai", "ai-news-aggregator"] },
      { name: "Claude Code", evidence: ["engineering-portfolio", "ai-news-aggregator"] },
    ],
  },
  {
    title: "Backend engineering",
    description: "APIs, auth and correctness under concurrency.",
    skills: [
      { name: "FastAPI", evidence: ["medops-ai"] },
      { name: "SQLAlchemy 2", evidence: ["medops-ai", "ai-news-aggregator"] },
      { name: "JWT authentication and RBAC", evidence: ["medops-ai"] },
      { name: "Transactional outbox", evidence: ["medops-ai"] },
      { name: "Database concurrency control", evidence: ["medops-ai"] },
    ],
  },
  {
    title: "Data engineering",
    description: "Pipelines and population-level analysis.",
    skills: [
      { name: "pandas", evidence: ["auditguard-ai", "finops-ai"] },
      { name: "Scheduled ingestion pipelines", evidence: ["ai-news-aggregator"] },
      { name: "Synthetic data generation", evidence: ["auditguard-ai", "finops-ai", "medops-ai"] },
      { name: "Excel automation (openpyxl)", evidence: ["auditguard-ai", "finops-ai"] },
    ],
  },
  {
    title: "Frontend engineering",
    description: "Server-first React interfaces.",
    skills: [
      { name: "Next.js (App Router)", evidence: ["engineering-portfolio", "medops-ai"] },
      { name: "React", evidence: ["engineering-portfolio", "medops-ai"] },
      { name: "Tailwind CSS", evidence: ["engineering-portfolio"] },
      { name: "Streamlit", evidence: ["auditguard-ai", "finops-ai"] },
    ],
  },
  {
    title: "Databases",
    description: "Relational modelling with constraints that enforce rules.",
    skills: [
      { name: "PostgreSQL", evidence: ["medops-ai", "ai-news-aggregator"] },
      { name: "pgvector", evidence: ["medops-ai"] },
      { name: "Alembic migrations", evidence: ["medops-ai"] },
      { name: "SQLite", evidence: ["medops-ai", "ai-news-aggregator"] },
    ],
  },
  {
    title: "DevOps and infrastructure",
    description: "Reproducible builds and automated pipelines.",
    skills: [
      { name: "Docker and Docker Compose", evidence: ["medops-ai"] },
      { name: "GitHub Actions", evidence: ["medops-ai", "ai-news-aggregator", "engineering-portfolio"] },
      { name: "Vercel", evidence: ["engineering-portfolio"] },
    ],
  },
  {
    title: "Testing and software quality",
    description: "Tests that prove the claims a project makes.",
    skills: [
      { name: "pytest", evidence: ["medops-ai", "auditguard-ai", "finops-ai"] },
      { name: "Vitest", evidence: ["medops-ai", "engineering-portfolio"] },
      { name: "Playwright", evidence: ["medops-ai", "engineering-portfolio"] },
      { name: "Accessibility testing (axe-core)", evidence: ["engineering-portfolio"] },
    ],
  },
];
