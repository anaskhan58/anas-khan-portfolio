import { expect, test } from "@playwright/test";
import { getSitemapPaths } from "./helpers";

test.describe("homepage", () => {
  test("communicates who, what and availability above the fold", async ({ page }) => {
    await page.goto("/");
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toContainText("Anas Khan");
    await expect(h1).toContainText("Building intelligent systems");
    await expect(page.getByText("Open to full-time fresher roles (2027 graduate)").first()).toBeVisible();
    await expect(page.getByText("IIT Hyderabad").first()).toBeVisible();
    await expect(page.getByRole("link", { name: /View projects/ })).toBeVisible();
  });

  test("shows featured projects that link to case studies", async ({ page }) => {
    await page.goto("/");
    const cards = page.getByTestId("project-card");
    await expect(cards).toHaveCount(4);
    await cards.first().getByRole("link").click();
    await expect(page).toHaveURL(/\/projects\/[a-z0-9-]+$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("navigation", () => {
  const routes = [
    ["Projects", "/projects", "Engineering projects"],
    ["About", "/about", "From biomedical engineering"],
    ["Skills", "/skills", "Skills, with evidence"],
    ["Build in Public", "/build-in-public", "How this portfolio is being built"],
    ["Resume", "/resume", "Anas Khan"],
    ["Contact", "/contact", "Let's talk"],
  ] as const;

  for (const [label, path, heading] of routes) {
    test(`primary nav reaches ${path}`, async ({ page }) => {
      await page.goto("/");
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
      await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label, exact: true })).toHaveAttribute(
        "aria-current",
        "page",
      );
    });
  }

  test("resources page is reachable from the footer", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Footer" }).getByRole("link", { name: "Resources" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Learning resources");
  });
});

test.describe("missing and unpublished content", () => {
  test("unknown routes return 404 with a helpful page", async ({ page }) => {
    const res = await page.goto("/does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("This page does not exist");
    await expect(page.getByRole("link", { name: "View projects" })).toBeVisible();
  });

  test("unknown and draft project slugs return 404", async ({ request }) => {
    expect((await request.get("/projects/not-a-project")).status()).toBe(404);
    expect((await request.get("/projects/proofline-sandbox")).status()).toBe(404);
    expect((await request.get("/projects/localai-studio")).status()).toBe(404);
  });

  test("blog stays hidden while no reviewed article is published", async ({ page, request }) => {
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Blog" })).toHaveCount(0);
    const blog = await request.get("/blog");
    expect(blog.status()).toBe(404);
    const draft = await request.get("/blog/building-a-verifiable-portfolio");
    expect(await draft.text()).not.toContain("Building a portfolio that only states");
  });
});

test.describe("project detail pages", () => {
  test("every published case study renders with its title and sections", async ({ page, request }) => {
    const paths = (await getSitemapPaths(request)).filter((p) => p.startsWith("/projects/"));
    expect(paths.length).toBeGreaterThanOrEqual(5);
    for (const path of paths) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
    }
  });

  test("MedOps AI shows verified metrics with their sources and the synthetic-data notice", async ({ page }) => {
    await page.goto("/projects/medops-ai");
    await expect(page.getByText("All patient, provider and document data is synthetic")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Verified results" })).toBeVisible();
    await expect(page.getByText("Source: docs/VERIFICATION_REPORT.md").first()).toBeVisible();
    await expect(page.getByRole("link", { name: /Source code/ })).toHaveAttribute("href", "https://github.com/anaskhan58/medops-ai");
  });
});

test.describe("contact", () => {
  test("shows email and phone as mailto and tel links", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByRole("link", { name: /anaskhancareer58@gmail\.com/ })).toHaveAttribute(
      "href",
      "mailto:anaskhancareer58@gmail.com",
    );
    await expect(page.getByRole("link", { name: /\+91 93989 57720/ })).toHaveAttribute("href", "tel:+919398957720");
    await expect(page.getByRole("link", { name: /\+91 93989 57720/ })).not.toHaveAttribute("target", "_blank");
  });
});

test.describe("resume and build in public", () => {
  test("resume renders without a download button until a reviewed PDF is configured", async ({ page }) => {
    await page.goto("/resume");
    await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
    await expect(page.getByTestId("resume-download")).toHaveCount(0);
  });

  test("build in public shows a dated timeline", async ({ page }) => {
    await page.goto("/build-in-public");
    const timeline = page.getByRole("list", { name: "Development timeline" });
    await expect(timeline.getByRole("listitem").first()).toBeVisible();
    await expect(timeline.locator("time").first()).toHaveAttribute("datetime", /\d{4}-\d{2}-\d{2}/);
  });
});
