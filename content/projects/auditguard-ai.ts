import type { Project } from "@/lib/validation/schemas";

/**
 * Evidence: github.com/anaskhan58/auditguard-ai — README.md, DECISIONS.md,
 * outputs/audit_report.md, pyproject.toml. Data volumes come from the
 * generated dataset manifest (seed 42).
 */
export const auditguardAi: Project = {
  slug: "auditguard-ai",
  title: "AuditGuard AI",
  tagline: "Audit analytics on 100% of a synthetic procure-to-pay population",
  summary:
    "Computer-assisted audit tests over a fictional company's purchase orders, invoices, payments, approvals and inventory. 18 control tests, risk-rated observations, an Excel re-performance workbook and a Streamlit dashboard.",
  status: "published",
  featured: true,
  order: 2,
  kind: "Personal project",
  period: "2026",
  categories: ["Analytics", "Data Engineering"],
  stack: ["Python 3.12", "pandas", "openpyxl", "Streamlit", "Altair", "Excel", "pytest"],
  repo: "https://github.com/anaskhan58/auditguard-ai",
  demo: null,
  dataNotice: "The company is fictional and every transaction is synthetic. Results describe a controlled experiment, not client outcomes.",
  metrics: [
    {
      value: "47 / 47",
      label: "planted exceptions detected, with no false positives",
      source: "README.md",
      caveat:
        "Also 0 of 7 legitimate look-alikes flagged; same result on unseen seeds 7, 123 and 2026. The same author planted the exceptions and wrote the rules.",
    },
    {
      value: "18",
      label: "control tests run on the full population",
      source: "README.md, outputs/audit_report.md",
    },
    {
      value: "1,027 · 1,412",
      label: "purchase orders · payments tested",
      source: "data/transactions/manifest.json (seed 42)",
    },
    {
      value: "1,518",
      label: "invoice amounts in the Benford analysis",
      source: "outputs/audit_report.md",
      caveat: "Out of 1,524 invoice rows; credit notes and opening items are excluded.",
    },
  ],
  caseStudy: {
    overview:
      "AuditGuard AI applies internal-audit tests to every transaction of a fictional company rather than a sample. It covers duplicate invoices, three-way match, contract compliance, delegation of authority, segregation of duties, evidence and inventory, and turns results into risk-rated observations.",
    problem:
      "Manual audits usually test samples, so exceptions in the untested population go unseen. Analytics that test everything are only useful if they are precise: false positives waste auditor time and erode trust.",
    solution:
      "A rules engine in Python tests 100% of the population, scores each observation by impact × likelihood, and publishes the same results to a Streamlit dashboard and an Excel workbook that re-performs the key checks with formulas.",
    architecture: {
      summary:
        "A synthetic data generator plants known exceptions. The rules engine never sees the answer key; a firewall in the data layer refuses to return it, and a test checks that.",
      layers: [
        { name: "Data", items: ["Synthetic ledger generator (seeded)", "Answer-key firewall"] },
        {
          name: "Engine",
          items: ["18 control tests (rules.py)", "Decimal money arithmetic", "Impact × likelihood scoring", "BM25 policy search"],
        },
        { name: "Outputs", items: ["Streamlit dashboard", "Excel re-performance workbook", "Audit report"] },
      ],
    },
    decisions: [
      {
        title: "Deterministic rules instead of an LLM for detection",
        why: "Audit findings must be explainable and reproducible. The assistant is a deterministic keyword router with templates, so every answer traces back to a rule.",
      },
      {
        title: "Exact Decimal arithmetic for money",
        why: "Floating-point rounding would create false mismatches in three-way matching.",
      },
      {
        title: "Excel re-performance as an independent check",
        why: "Recomputing key results with spreadsheet formulas confirms the Python engine; 25 reconciliation checks come out at zero.",
      },
    ],
    challenges: ["Two rules produced false positives during development and were refined, which is recorded in the repository."],
    lessons: [
      "Planting exceptions and writing rules as the same person measures consistency, not real-world accuracy. The README states this limitation.",
      "Testing on unseen random seeds is a cheap way to catch rules that overfit one dataset.",
    ],
    testing: ["pytest suite (221 tests reported in the README).", "Detection validated on the default seed and on three unseen seeds."],
    limitations: [
      "Synthetic data only; real ledgers are messier.",
      "Runs locally; not deployed and no CI workflow.",
      "Detection accuracy is self-assessed against self-planted exceptions.",
    ],
    future: ["Add CI for the test suite.", "Validate the rules against an independently generated dataset."],
  },
};
