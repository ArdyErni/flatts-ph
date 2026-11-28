export const checkoutFields = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "street",
  "barangay",
  "city",
  "province",
  "postal",
  "notes",
] as const;
export type CheckoutField = (typeof checkoutFields)[number];
export type CheckoutValues = Record<CheckoutField, string>;
export const emptyCheckout: CheckoutValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  street: "",
  barangay: "",
  city: "",
  province: "",
  postal: "",
  notes: "",
};
export function validateCheckout(
  values: CheckoutValues,
): Partial<Record<CheckoutField, string>> {
  const errors: Partial<Record<CheckoutField, string>> = {};
  for (const key of checkoutFields) {
    if (key !== "notes" && !values[key].trim())
      errors[key] = "Please fill in this field using sample details.";
  }
  if (
    values.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  )
    errors.email = "Enter a valid sample email, such as reader@example.com.";
  if (
    values.phone.trim() &&
    !/^(09\d{9}|\+639\d{9})$/.test(values.phone.replace(/[\s()-]/g, ""))
  )
    errors.phone =
      "Use a Philippine mobile format: 09XXXXXXXXX or +639XXXXXXXXX.";
  if (values.postal.trim() && !/^\d{4}$/.test(values.postal.trim()))
    errors.postal = "Enter a four-digit Philippine postal code.";
  return errors;
}
