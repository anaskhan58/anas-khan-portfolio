import type { Project } from "@/lib/validation/schemas";

/** Evidence: github.com/anaskhan58/finops-ai — README.md, DECISIONS.md, pyproject.toml. */
export const finopsAi: Project = {
  slug: "finops-ai",
  title: "FinOps AI",
  tagline: "FP&A and plant-finance analytics on a synthetic ledger",
  summary:
    "Budgets, forecasts, variance analysis, standard-cost manufacturing variances, financial statements and a monthly MIS for a fictional manufacturer, with a formula-driven Excel MIS and a Streamlit dashboard.",
  status: "published",
  featured: false,
  order: 4,
  kind: "Personal project",
  period: "2026",
  categories: ["Analytics", "Data Engineering"],
  stack: ["Python", "pandas", "openpyxl", "Streamlit", "Altair", "Excel", "pytest"],
  repo: "https://github.com/anaskhan58/finops-ai",
  demo: null,
  dataNotice: "The company and its ledger are fictional and synthetic.",
  metrics: [
    { value: "31", label: "months of synthetic ledger data", source: "README.md" },
    { value: "18", label: "month-end reconciliations", source: "README.md" },
  ],
  caseStudy: {
    overview:
      "FinOps AI computes the reports a plant-finance team produces each month: budget versus actual, forecasts, standard-cost variances, statements and KPIs, from one synthetic general ledger.",
    problem: "Monthly finance reporting is repetitive and error-prone when numbers are copied between spreadsheets by hand.",
    solution:
      "A Python engine computes every figure with exact Decimal arithmetic, writes an Excel MIS that uses live SUMIFS formulas so the numbers can be audited in Excel, and serves the same data in a 10-page Streamlit dashboard.",
    decisions: [
      {
        title: "Deterministic assistant by default",
        why: "An experiment with an LLM agent framework failed on quality: a crash, a mislabelled number that still passed a numbers-only grounding check, and 67–169 seconds per answer. The default answers are deterministic; an optional local-LLM summary is checked against them and off by default.",
      },
    ],
    lessons: ["A grounding check that only compares numbers can pass an answer that attaches the right number to the wrong label."],
    testing: ["pytest suite plus a verification command that checks the computed figures; Excel checks evaluated to 0.00 in Excel."],
    limitations: [
      "Synthetic data; no GST/TDS or work-in-progress accounting.",
      "Power BI measures are written but were never run in Power BI.",
      "Runs locally; no CI.",
    ],
  },
};
