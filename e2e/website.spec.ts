import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
test("direct HTML and journey without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  const page = await context.newPage();
  await page.goto("/");
  await page
    .getByRole("link", { name: "Explore templates", exact: true })
    .click();
  await page
    .getByRole("link", { name: /The Technical/ })
    .first()
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The Technical",
  );
  if (test.info().project.name === "chromium") {
    await mkdir("docs/qa", { recursive: true });
    await page.screenshot({ path: "docs/qa/detail-no-js.png", fullPage: true });
  }
  await page.getByRole("link", { name: "Customize this template" }).click();
  await expect(page.locator(".summary")).toContainText("CA-TECH-001");
  await page.getByRole("link", { name: "Studio contact channels" }).click();
  await expect(page.locator("h1")).toHaveText("Talk to CvArts");
  await context.close();
});
test("canonical routing, staging directives and missing pages", async ({
  request,
}) => {
  const r = await request.get("/services");
  expect(r.status()).toBe(200);
  if (process.env.SITE_ENV !== "production")
    expect(r.headers()["x-robots-tag"]).toContain("noindex");
  expect(r.headers()["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  const alias = await request.get("/services/", { maxRedirects: 0 });
  expect([301, 307, 308]).toContain(alias.status());
  expect(new URL(alias.headers().location, "http://localhost").pathname).toBe(
    "/services",
  );
  for (const path of ["/absent", "/templates/unpublished"])
    expect((await request.get(path)).status()).toBe(404);
});
test("filter, inspect, customize and navigate back", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/templates");
  await page.getByLabel("Search designs").fill("nothing matches");
  await expect(page.getByText("0 designs")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByText("Filter designs", { exact: true }).click();
  await page
    .getByRole("checkbox", { name: "Engineering & IT", exact: true })
    .check();
  await expect(page.locator(".design-card")).toHaveCount(1);
  await page.locator(".design-card").click();
  await page.getByRole("link", { name: "Customize this template" }).click();
  await page.getByLabel("Page count").selectOption("2");
  await page.getByLabel("Terracotta").check();
  await page.getByRole("button", { name: "Page 2", exact: true }).click();
  await expect(page.locator(".preview-stage .paper")).toContainText(
    "Project notes",
  );
  await expect(page.locator(".preview-stage .paper")).toHaveClass(
    /accent-clay/,
  );
  await page.getByRole("button", { name: "Enlarge page" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Enlarge page" }),
  ).toBeFocused();
  await page.getByLabel("Page count").selectOption("1");
  await expect(page.locator(".summary")).toContainText("Terracotta. Pages: 1.");
  await expect(
    page.getByRole("button", { name: "Page 1", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("The Technical");
  await page.goForward();
  await expect(page.locator("h1")).toContainText("Customize");
  expect(errors).toEqual([]);
});
test("layout, keyboard and accessible pages", async ({ page }, info) => {
  test.skip(
    info.project.name !== "chromium",
    "Representative visual and axe checks use Chromium",
  );
  test.setTimeout(150000);
  await mkdir("docs/qa", { recursive: true });
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 960 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    if ([390, 768, 1440].includes(width))
      await page.screenshot({
        path: "docs/qa/home-" + width + ".png",
        fullPage: true,
      });
  }
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  for (const path of [
    "/",
    "/templates",
    "/templates/the-technical/customize",
    "/services",
    "/contact",
  ]) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const report = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      report.violations.map((v) => ({
        id: v.id,
        targets: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  }
});
