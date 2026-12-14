// Checks that every external link in the content files responds.
// Usage: npm run check:links
// Scans content/**/*.ts and *.mdx for https URLs and sends a GET to each.
// Some sites block bots; a 403/429 is reported as a warning, not a failure.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = [...walk("content"), "config/social.ts"].filter((f) => /\.(ts|mdx)$/.test(f));
const urls = new Set();
for (const f of files) {
  for (const m of readFileSync(f, "utf8").matchAll(/https:\/\/[^\s"'`)<>]+/g)) urls.add(m[0].replace(/[.,]$/, ""));
}

let failed = 0;
const results = await Promise.all(
  [...urls].map(async (url) => {
    try {
      const res = await fetch(url, {
        redirect: "follow",
        headers: { "user-agent": "Mozilla/5.0 (link-check)" },
        signal: AbortSignal.timeout(20000),
      });
      return { url, status: res.status };
    } catch (e) {
      return { url, status: 0, error: e.message };
    }
  }),
);
for (const r of results.sort((a, b) => a.url.localeCompare(b.url))) {
  const ok = r.status >= 200 && r.status < 400;
  const soft = r.status === 403 || r.status === 429;
  if (!ok && !soft) failed++;
  console.log(`${ok ? "OK  " : soft ? "WARN" : "FAIL"} ${r.status} ${r.url}${r.error ? " " + r.error : ""}`);
}
console.log(`\n${results.length} links checked, ${failed} failed.`);
process.exit(failed ? 1 : 0);
