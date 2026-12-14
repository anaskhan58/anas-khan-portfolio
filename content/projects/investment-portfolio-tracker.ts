import type { Project } from "@/lib/validation/schemas";

/** Evidence: github.com/anaskhan58/investment-portfolio-tracker — index.html, script.js, style.css. */
export const investmentPortfolioTracker: Project = {
  slug: "investment-portfolio-tracker",
  title: "Investment Portfolio Tracker",
  tagline: "An early vanilla-JavaScript frontend exercise",
  summary:
    "A single static page that calculates profit and loss for stock holdings the user enters by hand. One of my first frontend projects, kept here as a baseline for how my work has changed.",
  status: "published",
  featured: false,
  order: 7,
  kind: "Learning project",
  period: "2025",
  categories: ["Full Stack"],
  stack: ["HTML", "CSS", "JavaScript"],
  repo: "https://github.com/anaskhan58/investment-portfolio-tracker",
  demo: null,
  metrics: [],
  caseStudy: {
    overview:
      "A static page with a form for ticker, quantity, buy price and current price. Holdings live in an in-memory array and the page recalculates profit and loss on each change. It contains no personal financial data.",
    lessons: [
      "The README describes charts that the code does not have. Keeping documentation in step with the code is now a rule in every later project.",
      "Rows are rendered with innerHTML from user input without escaping, which is an injection risk. Using textContent or a framework that escapes by default fixes it.",
    ],
    limitations: ["No persistence: data is lost on reload.", "No live prices, no tests, not deployed."],
    future: ["Escape user input and add persistence with localStorage.", "Correct the README to match the implementation."],
  },
};
