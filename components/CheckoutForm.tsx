"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Info } from "lucide-react";
import {
  checkoutFields,
  emptyCheckout,
  validateCheckout,
  type CheckoutValues,
  type CheckoutField,
} from "@/lib/validators";
import { useCart } from "./CartProvider";
import { EmptyBag, OrderSummary } from "./CartContents";
const fields: Record<
  Exclude<CheckoutField, "notes">,
  { label: string; placeholder: string; type?: string; wide?: boolean }
> = {
  firstName: { label: "First name", placeholder: "Sample" },
  lastName: { label: "Last name", placeholder: "Reader" },
  email: { label: "Email", placeholder: "reader@example.com", type: "email" },
  phone: { label: "Mobile number", placeholder: "09XX XXX XXXX", type: "tel" },
  street: {
    label: "House number and street",
    placeholder: "123 Sample Street",
    wide: true,
  },
  barangay: { label: "Barangay", placeholder: "Sample barangay" },
  city: { label: "City / municipality", placeholder: "Sample city" },
  province: {
    label: "Province / Metro Manila",
    placeholder: "Sample province",
  },
  postal: { label: "Postal code", placeholder: "4 digits" },
};
export function CheckoutForm() {
  const { items, ready, completeDemo } = useCart();
  const [values, setValues] = useState<CheckoutValues>({ ...emptyCheckout });
  const [errors, setErrors] = useState<Partial<Record<CheckoutField, string>>>(
    {},
  );
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  useEffect(() => {
    // Clear volatile form values if the browser retains this document in its back-forward cache.
    const reset = () => {
      setValues({ ...emptyCheckout });
      setErrors({});
      setAttempted(false);
    };
    window.addEventListener("pagehide", reset);
    window.addEventListener("pageshow", reset);
    return () => {
      window.removeEventListener("pagehide", reset);
      window.removeEventListener("pageshow", reset);
    };
  }, []);
  function change(key: CheckoutField, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (attempted) setErrors(validateCheckout(next));
  }
  function renderField(key: Exclude<CheckoutField, "notes">) {
    const f = fields[key];
    return (
      <div className={`field ${f.wide ? "wide" : ""}`} key={key}>
        <label htmlFor={key}>
          {f.label} <span aria-hidden="true">*</span>
        </label>
        <input
          id={key}
          type={f.type ?? "text"}
          value={values[key]}
          placeholder={f.placeholder}
          autoComplete="off"
          required
          maxLength={key === "postal" ? 4 : 160}
          inputMode={key === "postal" ? "numeric" : undefined}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `${key}-error` : undefined}
          onChange={(e) => change(key, e.target.value)}
        />
        {errors[key] && (
          <p className="field-error" id={`${key}-error`}>
            {errors[key]}
          </p>
        )}
      </div>
    );
  }
  if (!ready)
    return (
      <div
        className="skeleton skeleton-card"
        role="status"
        aria-label="Loading demo checkout"
      />
    );
  if (!items.length) return <EmptyBag checkout />;
  return (
    <>
      <div className="checkout-warning">
        <Info size={24} aria-hidden="true" />
        <div>
          <strong>DEMO ONLY — Please use made-up details.</strong>
          <p>
            This form only validates in your browser. Details are not submitted
            or saved. No order will be placed and no payment will be collected.
          </p>
        </div>
      </div>
      <form
        ref={formRef}
        noValidate
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          const nextErrors = validateCheckout(values);
          setErrors(nextErrors);
          setAttempted(true);
          const firstError = checkoutFields.find((key) => nextErrors[key]);
          if (firstError) {
            formRef.current
              ?.querySelector<HTMLInputElement>(`#${firstError}`)
              ?.focus();
            return;
          }
          setValues({ ...emptyCheckout });
          setErrors({});
          completeDemo();
          router.push("/checkout/complete");
        }}
      >
        <div className="checkout-layout">
          <div className="checkout-sections">
            {attempted && Object.keys(errors).length > 0 && (
              <div className="error-summary" role="alert">
                Please check the highlighted fields. Sample details are enough
                to try this demo.
              </div>
            )}
            <fieldset className="form-section">
              <legend>
                <span>01</span> Contact information
              </legend>
              <p className="small muted">
                All fields marked * are required. Use fictional details.
              </p>
              <div className="field-grid">
                {(["firstName", "lastName", "email", "phone"] as const).map(
                  renderField,
                )}
              </div>
            </fieldset>
            <fieldset className="form-section">
              <legend>
                <span>02</span> Sample delivery address
              </legend>
              <p className="small muted">
                Explore the address form. Delivery coverage and rates are not
                confirmed.
              </p>
              <div className="field-grid">
                {(
                  ["street", "barangay", "city", "province", "postal"] as const
                ).map(renderField)}
                <div className="field wide">
                  <label htmlFor="notes">
                    Sample notes <span className="muted">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    value={values.notes}
                    maxLength={500}
                    autoComplete="off"
                    placeholder="Try a fictional delivery note. Nothing will be sent."
                    onChange={(e) => change("notes", e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            </fieldset>
            <section className="payment-placeholder">
              <LockKeyhole size={23} aria-hidden="true" />
              <div>
                <h2>No payment step in this demo.</h2>
                <p>
                  Payment setup is required before launch. Do not enter payment
                  details in any field.
                </p>
              </div>
            </section>
            <div className="checkout-submit">
              <p className="small muted">
                Completing this preview validates your sample entries only. It
                does not create an order or send a message.
              </p>
              <button type="submit" className="button primary full-width">
                Complete demo checkout
              </button>
            </div>
          </div>
          <OrderSummary checkout />
        </div>
      </form>
    </>
  );
}
