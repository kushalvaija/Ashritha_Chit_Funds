import { test, expect } from "@playwright/test";
test("home page exposes primary navigation", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /clarity in every step/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Primary navigation" }),
  ).toBeVisible();
});
test("FAQ search filters questions", async ({ page }) => {
  await page.goto("/questions");
  await page.getByLabel("Search questions").fill("guaranteed");
  await expect(
    page.getByText(/Is the illustrative net amount guaranteed/i),
  ).toBeVisible();
});
test("branch directory clearly labels sample data", async ({ page }) => {
  await page.goto("/branches");
  await expect(
    page.getByText(/Fictional sample entry only/i).first(),
  ).toBeVisible();
});
test("unknown route returns a custom not found page", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(page.getByText(/This page is not here/i)).toBeVisible();
});
test("comparison restores links and swaps", async ({ page }) => {
  await page.goto("/examples/?a=example-c&b=example-a");
  await expect(page.locator("#compare-a")).toHaveValue("example-c");
  await page.getByText("Swap examples").click();
  await expect(page).toHaveURL(/a=example-a&b=example-c/);
  await page.getByText("Reset comparison").click();
  await expect(page.locator("#compare-b")).toHaveValue("example-b");
});
test("alternative uses the original amount", async ({ page }) => {
  await page.goto("/examples/example-c/");
  await page.locator("#discount").fill("100");
  await page.getByText("Apply alternative").click();
  await expect(page.locator("#discount")).toHaveValue("12000");
  await expect(page.getByText("₹1,88,000")).toBeVisible();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.locator("#discount")).toHaveValue("24000");
});
test("FAQ selection survives reload and prints alone", async ({ page }) => {
  await page.goto("/visit-checklist/");
  await page.getByText("Clear", { exact: true }).click();
  await page.goto("/questions/");
  await page
    .getByText(/Add to visit checklist/)
    .first()
    .click();
  await expect(page.getByText("1 selected")).toBeVisible();
  await page.reload();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".check-row:visible")).toHaveCount(1);
  await expect(page.locator(".check-row:visible")).toContainText(
    "What is a chit fund?",
  );
});
test("mobile help and menu", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await expect(page.locator(".mobile-help")).toBeVisible();
  await page.getByLabel("Open menu").click();
  await page.getByLabel("Close menu").click();
  for (const path of [
    "",
    "about",
    "examples",
    "examples/example-c",
    "branches",
    "support",
    "questions",
    "visit-checklist",
    "how-it-works",
    "disclosures",
    "privacy",
  ]) {
    await page.goto("/" + path);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(360);
  }
});
test("walkthrough moves in both directions and resets", async ({ page }) => {
  await page.goto("/how-it-works/");
  const step = page.locator(".panel .step-no");
  await page.getByRole("button", { name: "Next" }).click();
  await expect(step).toHaveText("2");
  await page.getByRole("button", { name: "Previous" }).click();
  await expect(step).toHaveText("1");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(step).toHaveText("1");
});
test("sample area filter and empty results", async ({ page }) => {
  await page.goto("/branches/");
  await page.locator("#area").selectOption({ index: 1 });
  await expect(page.getByText(/Fictional sample entry only/)).toHaveCount(1);
  await page.locator("#branch-search").fill("nothing here");
  await expect(page.getByText(/No sample listings/)).toBeVisible();
});
