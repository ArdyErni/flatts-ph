import assert from "node:assert/strict";
import { test } from "node:test";
import { products, categories, filterCatalog, money } from "../lib/catalog";
test("catalog identifiers, routes and mock values satisfy the data contract", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  for (const p of products) {
    assert.match(p.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(categories.some((c) => c.id === p.categoryId));
    assert.ok(Number.isInteger(p.stock) && p.stock >= 0);
    assert.ok(Number.isInteger(p.pricePHP) && p.pricePHP > 0);
    assert.equal(p.condition, "Unverified — check listing");
    assert.equal(p.edition, "To be confirmed");
  }
});
test("search is partial, trimmed and case-insensitive across title, author and category", () => {
  assert.equal(
    filterCatalog({ q: "  PALMisTRy  " })[0]?.id,
    "a-little-bit-of-palmistry",
  );
  assert.equal(filterCatalog({ q: "turgenev" })[0]?.id, "fathers-and-sons");
  assert.ok(
    filterCatalog({ q: "Filipino" }).every(
      (p) => p.categoryId === "philippine-literature",
    ),
  );
  assert.equal(filterCatalog({ q: "zzzznotabook" }).length, 0);
});
test("combined category and price filters include exact boundaries and valid zero", () => {
  const result = filterCatalog({ category: "self-help", maxPrice: "300" });
  assert.equal(result.length, 3);
  assert.ok(
    result.every((p) => p.categoryId === "self-help" && p.pricePHP <= 300),
  );
  assert.equal(filterCatalog({ maxPrice: "0" }).length, 0);
  assert.equal(filterCatalog({ category: "historical-literature" }).length, 0);
  assert.equal(filterCatalog({ maxPrice: "invalid" }).length, products.length);
});
test("sorting reorders numeric price, titles and featured flags", () => {
  const asc = filterCatalog({ sort: "price-asc" });
  assert.equal(asc[0].pricePHP, 149);
  assert.equal(asc.at(-1)?.pricePHP, 6000);
  assert.deepEqual(
    filterCatalog({ sort: "price-desc" }).map((p) => p.pricePHP),
    asc.map((p) => p.pricePHP).reverse(),
  );
  const titles = filterCatalog({ sort: "title" }).map((p) => p.title);
  assert.deepEqual(
    titles,
    [...titles].sort((a, b) => a.localeCompare(b)),
  );
  const featured = filterCatalog({});
  assert.ok(
    featured
      .slice(0, products.filter((p) => p.featured).length)
      .every((p) => p.featured),
  );
});
test("currency uses integer Philippine pesos", () => {
  assert.equal(money(6000), "₱6,000");
  assert.equal(money(149), "₱149");
});
