import assert from "node:assert/strict";
import { test } from "node:test";
import {
  emptyCheckout,
  validateCheckout,
  type CheckoutValues,
} from "../lib/validators";
const valid: CheckoutValues = {
  firstName: "Sample",
  lastName: "Reader",
  email: "reader@example.com",
  phone: "09123456789",
  street: "123 Example Street",
  barangay: "Sample",
  city: "Sample City",
  province: "Sample Province",
  postal: "1234",
  notes: "",
};
test("all required fields have inline errors and whitespace does not pass", () => {
  assert.equal(Object.keys(validateCheckout(emptyCheckout)).length, 9);
  assert.ok(validateCheckout({ ...valid, street: "   " }).street);
});
test("fictional contact and address fields validate with local and international phone forms", () => {
  assert.deepEqual(validateCheckout(valid), {});
  assert.deepEqual(
    validateCheckout({ ...valid, phone: "+63 912 345 6789" }),
    {},
  );
  const errors = validateCheckout({
    ...valid,
    email: "bad",
    phone: "123",
    postal: "ab12",
  });
  assert.deepEqual(Object.keys(errors).sort(), ["email", "phone", "postal"]);
});
