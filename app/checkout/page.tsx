import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CheckoutForm } from "@/components/CheckoutForm";
export const metadata: Metadata = { title: "Checkout demo" };
export default function CheckoutPage() {
  return (
    <div className="shell page-space">
      <Breadcrumbs
        items={[
          { label: "Book bag", href: "/cart" },
          { label: "Checkout demo" },
        ]}
      />
      <div className="page-heading">
        <span className="overline">Try the experience</span>
        <h1>
          Your next chapter. <em>Just a demo.</em>
        </h1>
        <p className="muted">A preview of the journey, with no transactions.</p>
      </div>
      <CheckoutForm />
    </div>
  );
}
