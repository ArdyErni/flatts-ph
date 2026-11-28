import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
export const metadata: Metadata = { title: "Returns — Owner review draft" };
export default function ReturnsPage() {
  return (
    <InfoPage
      policy
      eyebrow="Returns & refunds"
      title="Clear terms come first."
      intro="This is a placeholder for the shop’s future returns, cancellations and refund information. No return policy is active in this demo."
    >
      <h2>Owner decisions still required.</h2>
      <ul>
        <li>Cancellation and change-request procedures.</li>
        <li>Return eligibility and condition assessment.</li>
        <li>How to report damaged, missing or incorrect books.</li>
        <li>Refund process, timing and return shipping responsibilities.</li>
        <li>Verified support and complaint-resolution channels.</li>
      </ul>
      <h2>Nothing to return from this preview.</h2>
      <p>
        No real order or payment is processed by this site. There is no
        transaction to cancel or refund.
      </p>
      <div className="info-callout">
        <h3>Review before real sales.</h3>
        <p>
          The owner must finalize fair, clear terms and obtain appropriate local
          guidance before launch. This draft does not establish eligibility
          rules or limit any consumer rights.
        </p>
      </div>
    </InfoPage>
  );
}
