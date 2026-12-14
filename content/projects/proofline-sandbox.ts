import type { Project } from "@/lib/validation/schemas";

/**
 * DRAFT — not rendered in production.
 * This sandbox was built for evaluating a third-party PR-review product as
 * part of a job application. Publish only after the owner confirms public
 * disclosure is permitted. Only the sandbox engineering is described here;
 * nothing about the evaluation results or the vendor's output.
 *
 * Evidence: github.com/anaskhan58/proofline-sandbox — README.md,
 * docs/architecture.md, k8s/deployment.yaml, app/db.py, tests/.
 */
export const prooflineSandbox: Project = {
  slug: "proofline-sandbox",
  title: "Deployment Reliability Sandbox",
  tagline: "Connection budgets and health probes for a FastAPI service on Kubernetes",
  summary:
    "A small FastAPI + PostgreSQL service with Kubernetes manifests, built as an engineering assessment, where database connection budgets and probe rules are checked by tests against the manifests themselves.",
  status: "draft",
  featured: false,
  order: 6,
  kind: "Engineering assessment",
  period: "2026",
  categories: ["Backend Engineering", "DevOps and Infrastructure", "Engineering Assessments"],
  stack: ["Python", "FastAPI", "SQLAlchemy 2", "PostgreSQL", "Docker", "Kubernetes", "pytest", "GitHub Actions"],
  repo: null,
  demo: null,
  metrics: [
    {
      value: "75 ≤ 90",
      label: "worst-case DB connections vs budget (of 100 max)",
      source: "docs/architecture.md",
      caveat: "(12 replicas + 1 surge + 2 terminating) × 1 worker × (pool 4 + overflow 1).",
    },
  ],
  caseStudy: {
    overview:
      "An items API used as a sandbox for deployment-reliability work: sizing database connection pools across replicas and configuring liveness, readiness and startup probes correctly.",
    problem:
      "Connection pools that look fine for one pod can exhaust the database when multiplied across replicas, rolling-update surge and terminating pods. A liveness probe that depends on the database restarts healthy pods during a database blip.",
    solution:
      "An explicit connection budget, liveness and startup probes on a /health endpoint that never touches the database, readiness on /ready, and tests that parse the Kubernetes manifests and fail if the budget or probe rules are broken.",
    decisions: [
      {
        title: "Separate liveness from readiness",
        why: "/health only proves the process is alive; /ready runs SELECT 1 and returns 503 when the database is down, so the pod leaves the load balancer without being restarted.",
      },
      {
        title: "Test the manifests, not just the code",
        why: "Configuration errors such as port mismatches and oversized pools are caught in CI before deployment.",
      },
    ],
    testing: ["21 pytest tests, including 10 that validate deployment configuration; CI runs on every push and pull request."],
    limitations: ["The manifests are illustrative and have not been deployed to a cluster."],
  },
};
