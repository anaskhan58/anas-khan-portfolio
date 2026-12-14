import type { Project } from "@/lib/validation/schemas";

/**
 * Evidence: github.com/anaskhan58/ai-news-aggregator — README.md, app/scrapers/,
 * app/agent/, .github/workflows/daily-digest.yml, tests/.
 */
export const aiNewsAggregator: Project = {
  slug: "ai-news-aggregator",
  title: "AI News Aggregator",
  tagline: "A daily, personalised AI news digest that runs itself",
  summary:
    "A scheduled pipeline that collects AI news from YouTube and blog feeds, summarises and ranks each item with an LLM against a reader profile, and emails the top ten stories every morning.",
  status: "published",
  featured: true,
  order: 3,
  kind: "Learning project",
  period: "2026",
  categories: ["Artificial Intelligence", "Data Engineering", "DevOps and Infrastructure"],
  stack: ["Python", "OpenAI SDK (OpenAI-compatible)", "Gemini", "Pydantic", "SQLAlchemy", "PostgreSQL (Neon)", "GitHub Actions", "SMTP"],
  repo: "https://github.com/anaskhan58/ai-news-aggregator",
  demo: null,
  metrics: [
    {
      value: "Daily",
      label: "scheduled run on GitHub Actions (cron)",
      source: ".github/workflows/daily-digest.yml",
    },
    {
      value: "3",
      label: "LLM stages: summarise, rank, compose email",
      source: "app/agent/",
    },
  ],
  caseStudy: {
    overview:
      "A pipeline that scrapes, summarises, ranks and emails AI news once a day. It was built by following a recorded live build, with the code generated in a Claude Code session under my direction, then deployed and kept running on free infrastructure.",
    problem: "Following AI news across YouTube channels and company blogs takes time, and most items are not relevant to any one reader.",
    solution:
      "Each stage is a separate, idempotent step: scrape → store content → summarise into a digest → rank against a reader profile → email the top ten. Re-running a step never duplicates work.",
    architecture: {
      summary:
        "A sequential pipeline of single-call LLM stages, triggered by a GitHub Actions schedule and backed by a managed Postgres database.",
      layers: [
        { name: "Sources", items: ["YouTube channels (RSS + transcripts)", "OpenAI news RSS", "Anthropic RSS mirrors"] },
        { name: "Pipeline", items: ["Scrapers", "Digest stage (LLM summary)", "Curator stage (0–10 relevance score)", "Email stage"] },
        { name: "Infrastructure", items: ["GitHub Actions cron", "Neon PostgreSQL", "Gmail SMTP"] },
      ],
    },
    dataFlow: [
      "Scrapers fetch new items and store them; existing items are skipped.",
      "The digest stage summarises each item into structured output validated by Pydantic, retrying with plain JSON on failure.",
      "The curator stage scores each summary from 0 to 10 against a static reader profile.",
      "The top ten are rendered into an email and sent.",
    ],
    decisions: [
      {
        title: "OpenAI-compatible client with a configurable provider",
        why: "The same code runs against Gemini in the scheduled workflow or any other compatible endpoint, so the provider can change without code changes.",
      },
      {
        title: "GitHub Actions as the scheduler",
        why: "A daily batch job does not need an always-on server; a cron workflow is free and keeps logs for every run.",
      },
    ],
    lessons: [
      "Some sources block scraping, so the OpenAI feed only uses item descriptions.",
      "'Agent' is a generous name for these stages: each is one LLM call with no tools and no coordination. I describe it as a pipeline.",
    ],
    testing: ["8 unit tests for core logic and the structured-output retry. They do not run in CI yet."],
    limitations: [
      "Personalisation is prompt-based against a fixed profile; there is no feedback loop.",
      "Three source types only.",
      "Small test suite.",
    ],
    future: ["Run tests in CI before the scheduled job.", "Add reader feedback to adjust ranking."],
  },
};
