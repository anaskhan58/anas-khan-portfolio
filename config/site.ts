/**
 * Central site configuration. Edit this file to change personal details,
 * availability, contact links and the resume.
 *
 * Rule: a value set to `null` is NOT shown on the public site. Never put a
 * placeholder string here; use null and record the gap in
 * docs/CONTENT_CHECKLIST.md instead.
 */

const FALLBACK_URL = "https://anas-khan-portfolio.vercel.app";

/**
 * Resolves the canonical production URL.
 * 1. NEXT_PUBLIC_SITE_URL (set this once a custom domain exists)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (system variable Vercel sets at build time)
 * 3. The preferred Vercel URL
 */
export function resolveSiteUrl(env: NodeJS.ProcessEnv = process.env): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return FALLBACK_URL;
}

export const siteConfig = {
  name: "Anas Khan",
  title: "Anas Khan — Engineering Portfolio",
  shortTitle: "Anas Khan",
  headline: "Building intelligent systems that solve real-world problems.",
  description:
    "Engineering portfolio of Anas Khan, a B.Tech Biomedical Engineering student at IIT Hyderabad (2027) building AI, backend and data systems. Open to full-time fresher roles.",
  positioning:
    "An engineering student interested in building intelligent, reliable and scalable software systems, with a focus on artificial intelligence, backend engineering, data engineering and real-world applications.",
  url: resolveSiteUrl(),
  locale: "en_IN",
  education: {
    degree: "B.Tech in Biomedical Engineering",
    institution: "Indian Institute of Technology Hyderabad",
    institutionShort: "IIT Hyderabad",
    graduationYear: 2027,
  },
  availability: {
    open: true,
    label: "Open to full-time fresher roles (2027 graduate)",
  },
  targetRoles: [
    "AI Engineer",
    "Agentic AI Engineer",
    "Software Development Engineer",
    "Backend Engineer",
    "Data Engineer",
    "ML Engineer",
    "AI Automation Engineer",
    "Applied AI Engineer",
  ],
  /**
   * Resume PDF. Set `pdfPath` (e.g. "/documents/anas-khan-resume.pdf") only
   * after the PDF has been reviewed for public disclosure (no phone number,
   * no home address). While null, the download button is hidden.
   */
  resume: {
    pdfPath: null as string | null,
    updated: null as string | null,
  },
  /** Repository of this website. Null until the owner approves a public repo. */
  sourceRepo: "https://github.com/anaskhan58/anas-khan-portfolio" as string | null,
} as const;

export type SiteConfig = typeof siteConfig;
