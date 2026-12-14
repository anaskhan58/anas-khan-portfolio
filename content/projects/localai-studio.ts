import type { Project } from "@/lib/validation/schemas";

/**
 * DRAFT — not rendered in production until the owner reviews the public
 * repository (its git history needs a privacy review first).
 * Evidence: github.com/anaskhan58/localai-studio — README.md, PROGRESS.md, BENCHMARKS.md.
 */
export const localaiStudio: Project = {
  slug: "localai-studio",
  title: "LocalAI Studio",
  tagline: "A privacy-first local LLM desktop app",
  summary:
    "A desktop chat app that talks only to a local Ollama server on 127.0.0.1, with streaming chat, a permission-gated coding agent, inference benchmarks and an MCP server.",
  status: "draft",
  featured: false,
  order: 8,
  kind: "Personal project",
  period: "2026",
  categories: ["Artificial Intelligence", "Full Stack"],
  stack: ["Tauri 2", "Rust", "React", "TypeScript", "Vite", "SQLite", "Ollama", "MCP"],
  repo: "https://github.com/anaskhan58/localai-studio",
  demo: null,
  metrics: [
    {
      value: "0.22 s",
      label: "warm time to first token (llama3.2 3B, CPU only)",
      source: "BENCHMARKS.md",
      caveat: "Intel i5-1135G7, about 6.5 tokens/s.",
    },
  ],
  caseStudy: {
    overview: "A local-only LLM client with a Rust backend, SQLite history and benchmarks for small models on a laptop CPU.",
    testing: ["13 smoke tests that require a running Ollama server; not in CI."],
    limitations: [
      "Tool calling with llama3.2 is unreliable, so the coding agent is experimental.",
      "Installers are built but not tested end to end.",
    ],
  },
};
