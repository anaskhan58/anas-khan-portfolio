// Runs Lighthouse (mobile and desktop presets) against a URL list and writes
// JSON reports plus a Markdown summary to build-in-public/PERFORMANCE/.
// Usage: node scripts/lighthouse.mjs <baseUrl> <label>
// Requires Google Chrome; set CHROME_PATH if it is not auto-detected.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const [base = "http://localhost:3100", label = "local"] = process.argv.slice(2);
const paths = ["/", "/projects", "/projects/medops-ai", "/about"];
const outDir = "build-in-public/PERFORMANCE";
mkdirSync(outDir, { recursive: true });

const rows = [];
let version = "";
for (const path of paths) {
  for (const preset of ["mobile", "desktop"]) {
    const name = `lh-${label}-${path === "/" ? "home" : path.slice(1).replaceAll("/", "_")}-${preset}`;
    const out = `${outDir}/${name}.json`;
    for (let attempt = 1; attempt <= 3; attempt++) {
      const args = [
        "--yes",
        "lighthouse@13.8.0",
        base + path,
        "--output=json",
        `--output-path=${out}`,
        "--quiet",
        "--chrome-flags=--headless=new",
      ];
      if (preset === "desktop") args.push("--preset=desktop");
      try {
        execFileSync("npx", args, { stdio: "ignore", shell: true });
      } catch {
        /* lighthouse exits non-zero on some runtime errors; the report says why */
      }
      const r = JSON.parse(readFileSync(out, "utf8"));
      if (!r.runtimeError) {
        version = r.lighthouseVersion;
        const s = (id) => Math.round(r.categories[id].score * 100);
        const a = r.audits;
        rows.push(
          `| ${path} | ${preset} | ${s("performance")} | ${s("accessibility")} | ${s("best-practices")} | ${s("seo")} | ${a["first-contentful-paint"].displayValue} | ${a["largest-contentful-paint"].displayValue} | ${a["total-blocking-time"].displayValue} | ${a["cumulative-layout-shift"].displayValue} |`,
        );
        break;
      }
      if (attempt === 3) rows.push(`| ${path} | ${preset} | error: ${r.runtimeError.code} after 3 attempts | | | | | | | |`);
    }
  }
}

const md = `# Lighthouse results: ${label}

- Base URL: ${base}
- Date: ${new Date().toISOString().slice(0, 10)}
- Lighthouse: ${version}; mobile = default emulation (Moto G Power class device, simulated slow 4G, 4x CPU slowdown); desktop = \`--preset=desktop\`
- Lab data from single runs. Scores vary by a few points between runs and machines. This is not real-user (field) data.

| Page | Preset | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${rows.join("\n")}
`;
writeFileSync(`${outDir}/SUMMARY-${label}.md`, md);
console.log(md);
