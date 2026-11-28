"use client";
import Link from "next/link";
import { BookOpenCheck, Info } from "lucide-react";
import { useCart } from "./CartProvider";
export function DemoComplete() {
  const { demoComplete } = useCart();
  return (
    <section className="confirmation">
      <div className="confirmation-icon">
        {demoComplete ? (
          <BookOpenCheck size={38} aria-hidden="true" />
        ) : (
          <Info size={38} aria-hidden="true" />
        )}
      </div>
      <span className="overline">DEMO ONLY</span>
      <h1>
        {demoComplete
          ? "That’s the experience."
          : "This is a checkout preview."}
      </h1>
      <div className="confirmation-statement">
        <strong>
          No order was placed.
          <br />
          No payment was collected.
        </strong>
      </div>
      <p>
        {demoComplete
          ? "Demo complete. Your entered contact and address details were not saved or sent anywhere."
          : "There is no completed demo in this page session. Explore the sample checkout to try the flow. No contact or address details are saved."}
      </p>
      <p className="muted">
        Your sample bag stays available for another demo. It does not reserve
        any books.
      </p>
      <div className="hero-actions">
        <Link className="button dark" href="/shop">
          Back to browsing
        </Link>
        <Link className="button secondary" href="/cart">
          View sample bag
        </Link>
      </div>
    </section>
  );
}
