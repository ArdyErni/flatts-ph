import assert from "node:assert/strict";
import { test } from "node:test";
import { parseCart, normalizeCart, cartSubtotal } from "../lib/cart";
test("corrupt, old and unexpected storage values fail closed", () => {
  for (const raw of [
    null,
    "broken",
    "null",
    "{}",
    '"text"',
    '[{"id":"the-wish","qty":1}]',
  ])
    assert.deepEqual(parseCart(raw), []);
});
test("unknown and unavailable products are dropped; quantities clamp to mock stock", () => {
  assert.deepEqual(
    normalizeCart([
      { productId: "unknown", quantity: 5 },
      { productId: "jodi-picoult-collection", quantity: 1 },
      { productId: "the-wish", quantity: 100 },
      { productId: "ikigai", quantity: 0 },
      { productId: "rich-dad-poor-dad", quantity: 1.5 },
      { productId: "point-blanc", quantity: "1" },
      null,
    ]),
    [
      { productId: "the-wish", quantity: 4 },
      { productId: "ikigai", quantity: 1 },
    ],
  );
});
test("duplicates consolidate and extra properties are never persisted", () => {
  const clean = normalizeCart([
    { productId: "the-wish", quantity: 1, email: "discard@example.com" },
    { productId: "the-wish", quantity: 2 },
  ]);
  assert.deepEqual(clean, [{ productId: "the-wish", quantity: 3 }]);
  assert.equal(cartSubtotal(clean), 3300);
  assert.deepEqual(parseCart(JSON.stringify(clean)), clean);
});
