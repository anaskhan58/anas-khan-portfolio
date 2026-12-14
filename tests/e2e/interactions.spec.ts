import { expect, test } from "@playwright/test";

test.describe("project search and filtering", () => {
  test("search updates results and the URL (debounced)", async ({ page }) => {
    await page.goto("/projects");
    const total = await page.getByTestId("project-card").count();
    await page.getByLabel("Search projects").fill("pgvector");
    await expect(page.getByTestId("project-card")).toHaveCount(1);
    await expect(page).toHaveURL(/\?q=pgvector$/);
    expect(total).toBeGreaterThan(1);
  });

  test("category filter is reflected in the URL and can be combined", async ({ page }) => {
    await page.goto("/projects");
    await page.getByRole("group", { name: "Filter by category" }).getByRole("button", { name: "Analytics" }).click();
    await expect(page).toHaveURL(/category=analytics/);
    await expect(page.getByRole("button", { name: "Analytics" })).toHaveAttribute("aria-pressed", "true");
    const cards = page.getByTestId("project-card");
    await expect(cards.first()).toBeVisible();
    for (const text of await cards.allInnerTexts()) expect(text).not.toContain("MedOps");
  });

  test("a shared filtered URL restores the same view", async ({ page }) => {
    await page.goto("/projects?q=postgresql&category=backend");
    await expect(page.getByLabel("Search projects")).toHaveValue("postgresql");
    await expect(page.getByRole("button", { name: "Backend Engineering" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("project-card")).toHaveCount(1);
  });

  test("shows an empty state that clears filters", async ({ page }) => {
    await page.goto("/projects?q=zzz-no-match");
    await expect(page.getByTestId("empty-state")).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.getByTestId("project-card").first()).toBeVisible();
  });

  test("ignores invalid category values from the URL", async ({ page }) => {
    await page.goto("/projects?category=%3Cscript%3E");
    await expect(page.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("theme", () => {
  test("defaults to dark and persists the light theme across reloads", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveClass(/dark/);
    await page.getByTestId("theme-toggle").click();
    await expect(html).not.toHaveClass(/dark/);
    await page.reload();
    await expect(html).not.toHaveClass(/dark/);
    await page.getByTestId("theme-toggle").click();
    await expect(html).toHaveClass(/dark/);
  });
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("menu opens, closes with Escape and navigates", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Open menu" });
    await button.click();
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();
    await button.click();
    await menu.getByRole("link", { name: "Skills" }).click();
    await expect(page).toHaveURL("/skills");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  });
});

test.describe("keyboard accessibility", () => {
  test("first Tab reveals a working skip link", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  test("project cards and filters are reachable by keyboard", async ({ page }) => {
    await page.goto("/projects");
    await page.getByLabel("Search projects").focus();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "All" })).toBeFocused();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/category=/);
  });

  test("focused elements show a visible outline", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /View projects/ }).focus();
    const outline = await page.getByRole("link", { name: /View projects/ }).evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
  });
});
