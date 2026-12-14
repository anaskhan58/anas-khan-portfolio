import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { getSitemapPaths } from "./helpers";

test.describe("site-wide quality checks", () => {
  test("no broken internal links on any published page", async ({ page, request }) => {
    const pages = await getSitemapPaths(request);
    const checked = new Map<string, number>();
    for (const path of pages) {
      await page.goto(path);
      const hrefs = await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!.split("#")[0]));
      for (const href of new Set(hrefs)) {
        if (!href || checked.has(href)) continue;
        const res = await request.get(href);
        checked.set(href, res.status());
      }
    }
    const broken = [...checked].filter(([, status]) => status >= 400);
    expect(broken, JSON.stringify(broken)).toEqual([]);
    expect(checked.size).toBeGreaterThan(10);
  });

  for (const width of [375, 768, 1024, 1440]) {
    test(`no horizontal overflow at ${width}px`, async ({ page, request }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of await getSitemapPaths(request)) {
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  for (const theme of ["dark", "light"] as const) {
    test(`no serious accessibility violations (${theme} theme)`, async ({ page, request }) => {
      if (theme === "light") {
        await page.addInitScript(() => localStorage.setItem("theme", "light"));
      }
      const failures: string[] = [];
      for (const path of await getSitemapPaths(request)) {
        await page.goto(path);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        for (const v of results.violations) {
          if (v.impact === "serious" || v.impact === "critical") {
            failures.push(`${path}: ${v.id} (${v.nodes.length}) ${v.nodes[0]?.target.join(" ")}`);
          }
        }
      }
      expect(failures, failures.join("\n")).toEqual([]);
    });
  }

  test("pages have unique titles, descriptions, canonicals and social images", async ({ page, request }) => {
    const titles = new Set<string>();
    for (const path of await getSitemapPaths(request)) {
      await page.goto(path);
      const title = await page.title();
      expect(titles.has(title), `duplicate title ${title}`).toBe(false);
      titles.add(title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\//);
      const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      expect(og, path).toMatch(/^https:\/\//);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    }
  });

  test("social images and metadata files are served", async ({ request }) => {
    const og = await request.get("/opengraph-image");
    expect(og.status()).toBe(200);
    expect(og.headers()["content-type"]).toContain("image/png");
    for (const path of ["/sitemap.xml", "/robots.txt", "/manifest.webmanifest", "/icon.svg"]) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  });

  test("structured data is present and valid JSON", async ({ page }) => {
    await page.goto("/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.flatMap((b) => [JSON.parse(b)].flat().map((x: { "@type": string }) => x["@type"]));
    expect(types).toEqual(expect.arrayContaining(["Person", "WebSite"]));
  });

  test("no console errors, warnings or CSP violations on any page", async ({ page, request }) => {
    const problems: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error" || m.type() === "warning") problems.push(`${page.url()}: ${m.type()} ${m.text()}`);
    });
    await page.addInitScript(() => {
      document.addEventListener("securitypolicyviolation", (e) => console.error(`CSP ${e.violatedDirective} ${e.blockedURI}`));
    });
    for (const path of await getSitemapPaths(request)) {
      await page.goto(path);
      await page.mouse.wheel(0, 4000);
      await page.waitForTimeout(300);
    }
    expect(problems, problems.join("\n")).toEqual([]);
  });

  test("security headers are set", async ({ request }) => {
    const res = await request.get("/");
    const h = res.headers();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["x-powered-by"]).toBeUndefined();
  });

  test("no private details or unfinished placeholders appear in published pages", async ({ page, request }) => {
    const forbidden = [/iith\.ac\.in/i, /TODO/, /lorem ipsum/i, /placeholder/i, /\bCGPA\b/i, /Envision/i, /\+91[\s-]?\d/];
    for (const path of await getSitemapPaths(request)) {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      for (const re of forbidden) expect(text, `${path} matches ${re}`).not.toMatch(re);
    }
  });
});
