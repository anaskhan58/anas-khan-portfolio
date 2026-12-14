// Captures real screenshots of the running site (desktop and mobile).
// Usage: node scripts/screenshots.mjs <baseUrl> <label>
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const [base = "http://localhost:3100", label = "local"] = process.argv.slice(2);
const out = "build-in-public/SCREENSHOTS";
mkdirSync(out, { recursive: true });
const pages = [
  ["home", "/"],
  ["projects", "/projects"],
  ["case-study-medops", "/projects/medops-ai"],
  ["skills", "/skills"],
  ["build-in-public", "/build-in-public"],
];
const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 375, height: 812 } };

const browser = await chromium.launch();
for (const [vpName, viewport] of Object.entries(viewports)) {
  for (const theme of ["dark", "light"]) {
    if (theme === "light" && vpName === "mobile") continue;
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2 });
    if (theme === "light") await ctx.addInitScript(() => localStorage.setItem("theme", "light"));
    const page = await ctx.newPage();
    for (const [name, path] of pages) {
      if (theme === "light" && name !== "home") continue;
      await page.goto(base + path, { waitUntil: "networkidle" });
      const file = `${out}/${label}-${name}-${vpName}${theme === "light" ? "-light" : ""}.png`;
      await page.screenshot({ path: file });
      console.log(file);
    }
    await ctx.close();
  }
}
await browser.close();
