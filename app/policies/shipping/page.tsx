import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
export const metadata: Metadata = { title: "Shipping — Owner review draft" };
export default function ShippingPage() {
  return (
    <InfoPage
      policy
      eyebrow="Shipping & delivery"
      title="A journey still being planned."
      intro="Discover books from across the Philippines. Actual delivery coverage, serviceability and shipping arrangements remain unconfirmed."
    >
      <h2>Owner decisions still required.</h2>
      <ul>
        <li>Delivery coverage and serviceable areas.</li>
        <li>Courier partners and available delivery services.</li>
        <li>Shipping costs and how they will be calculated.</li>
        <li>Processing times, packing and dispatch arrangements.</li>
        <li>Tracking, delivery issues and unserviceable addresses.</li>
      </ul>
      <h2>What this demo shows.</h2>
      <p>
        The bag and checkout show a sample items subtotal. Shipping is not
        calculated. No courier is selected, no shipment is created and no
        delivery timeline is promised.
      </p>
      <div className="info-callout">
        <h3>No confirmed rates or timelines.</h3>
        <p>
          Replace this draft with owner-approved shipping information before
          accepting any real sale.
        </p>
      </div>
    </InfoPage>
  );
}
