import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
test("key screens and mobile dialogs pass automated WCAG A/AA checks", async ({
  page,
}) => {
  test.setTimeout(90000);
  const paths = [
    "/",
    "/shop",
    "/shop/a-little-bit-of-palmistry",
    "/cart",
    "/checkout",
    "/checkout/complete",
    "/about",
    "/contact",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
  ];
  await page.goto("/shop/a-little-bit-of-palmistry");
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  const violations = [];
  for (const path of paths) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    violations.push(
      ...results.violations.map((v) => ({
        path,
        rule: v.id,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          reason: n.failureSummary,
        })),
      })),
    );
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/shop");
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Open navigation" }).click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  expect(violations).toEqual([]);
});
test("populated bag and checkout remain usable at all target widths", async ({
  page,
}) => {
  await mkdir("artifacts/qa", { recursive: true });
  await page.goto("/shop/noli-el-fili-set");
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of ["/cart", "/checkout"]) {
      await page.goto(path);
      await expect(page.locator(".order-summary")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${path} at ${width}`,
      ).toBe(true);
      await page.screenshot({
        path: `artifacts/qa/${path.slice(1)}-${width}.png`,
        fullPage: true,
      });
    }
  }
});
