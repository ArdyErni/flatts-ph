import { test, expect } from "@playwright/test";
import { mkdir } from "node:fs/promises";
const key = "flattsph.demo.cart.v1";
test("all required routes, product links and not-found pages work", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of [
    "/",
    "/shop",
    "/cart",
    "/checkout",
    "/checkout/complete",
    "/about",
    "/contact",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/shop/a-little-bit-of-palmistry",
  ]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator(".demo-banner")).toContainText(
      "No purchases processed",
    );
  }
  for (const path of ["/missing-page", "/shop/missing-book"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "A chapter we couldn’t find." }),
    ).toBeVisible();
  }
  expect(errors).toEqual([]);
});
test("search, query filters, sorting, no-results, clear and history work", async ({
  page,
}) => {
  await page.goto("/shop?q=%20PALMisTRy%20");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page.locator(".product-card h3")).toHaveText(
    "A Little Bit of Palmistry",
  );
  await page.goto("/shop?category=self-help&maxPrice=300&sort=title");
  await expect(page.locator(".product-card")).toHaveCount(3);
  await expect(page.locator(".product-card h3").first()).toHaveText(
    "A Little Bit of Palmistry",
  );
  await page.getByLabel("Sort by", { exact: true }).selectOption("price-desc");
  await expect(page).toHaveURL(/sort=price-desc/);
  await page.goto("/shop?sort=price-asc");
  await expect(page.locator(".product-card").first()).toHaveAttribute(
    "data-price",
    "149",
  );
  await page.getByLabel("Sort by", { exact: true }).selectOption("price-desc");
  await expect(page.locator(".product-card").first()).toHaveAttribute(
    "data-price",
    "6000",
  );
  await page.goBack();
  await expect(page.locator(".product-card").first()).toHaveAttribute(
    "data-price",
    "149",
  );
  await page.goto("/shop?maxPrice=0");
  await expect(
    page.getByRole("heading", { name: "No books on this shelf. Yet." }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Explore all books", exact: true })
    .click();
  await expect(page.locator(".product-card")).toHaveCount(18);
  await page.getByLabel("Maximum sample price").focus();
  await page.keyboard.press("Home");
  await expect(page).toHaveURL(/maxPrice=0/);
  await expect(page.locator(".product-card")).toHaveCount(0);
  await page.getByLabel("Maximum sample price").focus();
  await page.keyboard.press("End");
  await expect(page.locator(".product-card")).toHaveCount(18);
  await page.getByLabel("Search this catalog").fill("zzzznotabook");
  await page
    .locator(".catalog-search")
    .getByRole("button", { name: "Search", exact: true })
    .click();
  await expect(page).toHaveURL(/q=zzzznotabook/);
  await expect(page.locator(".product-card")).toHaveCount(0);
});
test("cart honors stock, persists only IDs/quantities, updates totals and removes items", async ({
  page,
}) => {
  await page.goto("/shop/jose-rizal-el-fili-bilingual");
  await expect(
    page.getByRole("button", { name: "Increase quantity", exact: false }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Demo stock limit reached" }),
  ).toBeDisabled();
  await page.goto("/shop/the-wish");
  await page
    .getByRole("button", { name: "Increase quantity of The Wish", exact: true })
    .click();
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await page.getByRole("link", { name: "View your book bag" }).click();
  await expect(page.locator(".summary-subtotal dd")).toHaveText("₱6,700");
  await page.reload();
  await expect(page.locator(".cart-line")).toHaveCount(2);
  await page
    .getByRole("button", { name: "Increase quantity of The Wish", exact: true })
    .click();
  await expect(page.locator(".summary-subtotal dd")).toHaveText("₱7,800");
  const stored = await page.evaluate(
    (k) => JSON.parse(localStorage.getItem(k)!),
    key,
  );
  expect(stored).toEqual([
    { productId: "jose-rizal-el-fili-bilingual", quantity: 1 },
    { productId: "the-wish", quantity: 3 },
  ]);
  await page.getByRole("button", { name: "Remove The Wish from bag" }).click();
  await expect(page.locator(".summary-subtotal dd")).toHaveText("₱4,500");
  await page.getByRole("button", { name: /Remove El Filibusterismo/ }).click();
  await expect(
    page.getByRole("heading", { name: "Your book bag is empty." }),
  ).toBeVisible();
});
test("corrupt storage, unknown IDs, sold-out products and empty checkout are safe", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate((k) => localStorage.setItem(k, "corrupt"), key);
  await page.goto("/cart");
  await expect(
    page.getByRole("heading", { name: "Your book bag is empty." }),
  ).toBeVisible();
  await page.evaluate(
    (k) =>
      localStorage.setItem(
        k,
        JSON.stringify([
          { productId: "missing", quantity: 1 },
          { productId: "jodi-picoult-collection", quantity: 1 },
          { productId: "the-wish", quantity: 999, name: "strip this" },
        ]),
      ),
    key,
  );
  await page.reload();
  await expect(page.locator(".cart-line")).toHaveCount(1);
  await expect(
    page.getByLabel("Selected quantity of The Wish", { exact: true }),
  ).toHaveText("4");
  await page.goto("/shop/jodi-picoult-collection");
  await expect(
    page.getByRole("button", { name: "Unavailable in demo", exact: true }),
  ).toBeDisabled();
  await page.evaluate((k) => localStorage.removeItem(k), key);
  await page.goto("/checkout");
  await expect(
    page.getByRole("heading", { name: "Your book bag is empty." }),
  ).toBeVisible();
});
test("checkout validates locally, transmits no PII, clears fields and retains sample bag", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/shop/a-little-bit-of-palmistry");
  await page.getByRole("button", { name: "Add to bag", exact: true }).click();
  await page.goto("/checkout");
  await page.getByRole("button", { name: "Complete demo checkout" }).click();
  await expect(page.locator("[aria-invalid=true]")).toHaveCount(9);
  await expect(page.locator("#firstName")).toBeFocused();
  const requests: string[] = [];
  page.on("request", (req) =>
    requests.push(`${req.url()} ${req.postData() ?? ""}`),
  );
  const sample = {
    firstName: "FictionalSecretFirst",
    lastName: "FictionalSecretLast",
    email: "fictionalsecret@example.com",
    phone: "09123456789",
    street: "123 FictionalSecret Street",
    barangay: "Sample barangay",
    city: "Sample city",
    province: "Sample province",
    postal: "1234",
    notes: "FictionalSecret note",
  };
  for (const [id, value] of Object.entries(sample))
    await page.locator(`#${id}`).fill(value);
  await expect(page.locator("[aria-invalid=true]")).toHaveCount(0);
  await page.getByRole("button", { name: "Complete demo checkout" }).click();
  await expect(page).toHaveURL(/\/checkout\/complete$/);
  await expect(
    page.getByRole("heading", { name: "That’s the experience." }),
  ).toBeVisible();
  await expect(page.locator(".confirmation-statement")).toContainText(
    "No order was placed.",
  );
  await expect(page.locator(".confirmation-statement")).toContainText(
    "No payment was collected.",
  );
  const storage = await page.evaluate(() => ({
    local: { ...localStorage },
    session: { ...sessionStorage },
    cookie: document.cookie,
  }));
  expect(storage.local).toEqual({
    [key]: JSON.stringify([
      { productId: "a-little-bit-of-palmistry", quantity: 1 },
    ]),
  });
  expect(storage.session).toEqual({});
  expect(storage.cookie).toBe("");
  expect(JSON.stringify(storage)).not.toContain("FictionalSecret");
  expect(requests.join(" ").toLowerCase()).not.toContain("fictionalsecret");
  expect(
    requests.every((req) => req.startsWith("http://127.0.0.1:3100/")),
  ).toBe(true);
  await page.goBack();
  await expect(page.locator("#firstName")).toHaveValue("");
  await page.locator("#firstName").fill("AnotherSecret");
  await page.reload();
  await expect(page.locator("#firstName")).toHaveValue("");
  await page.goto("/cart");
  await expect(page.locator(".cart-line")).toHaveCount(1);
  expect(errors).toEqual([]);
});
test("mobile dialogs trap focus, close with Escape, restore focus and apply filters", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 15; i++) {
    await page.keyboard.press("Tab");
    expect(
      await dialog.evaluate((el) => el.contains(document.activeElement)),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(menu).toBeFocused();
  await page.getByRole("button", { name: "Open search", exact: true }).click();
  await dialog
    .getByLabel("Search books, authors, or categories")
    .fill("Palmistry");
  await page.getByRole("button", { name: "Search catalog" }).click();
  await expect(page).toHaveURL(/q=Palmistry/);
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.goto("/shop");
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page
    .getByRole("dialog")
    .getByLabel("Book collections", { exact: true })
    .check();
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/category=book-collections/);
  await expect(page.locator(".product-card")).toHaveCount(5);
  await page.getByRole("button", { name: "Filters (1)", exact: true }).click();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.locator(".product-card")).toHaveCount(18);
});
test("responsive layouts have no horizontal overflow and save QA screenshots", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await mkdir("artifacts/qa", { recursive: true });
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of [
      "/",
      "/shop",
      "/shop/noli-el-fili-set",
      "/about",
      "/contact",
      "/policies/privacy",
      "/checkout/complete",
    ]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${width}: ${path}`,
      ).toBe(true);
      if (path === "/" || path === "/shop")
        await page.screenshot({
          path: `artifacts/qa/${path === "/" ? "home" : "catalog"}-${width}.png`,
          fullPage: true,
        });
    }
  }
  expect(errors).toEqual([]);
});
