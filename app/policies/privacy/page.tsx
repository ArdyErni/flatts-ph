import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
export const metadata: Metadata = { title: "Privacy — Owner review draft" };
export default function PrivacyPage() {
  return (
    <InfoPage
      policy
      eyebrow="Privacy notice"
      title="A small demo footprint."
      intro="This page describes how the frontend demo behaves. A complete owner-approved privacy policy is required before a real store launches."
    >
      <h2>Your demo book bag.</h2>
      <p>
        This app uses your browser’s localStorage under{" "}
        <code>flattsph.demo.cart.v1</code> to remember only sample product IDs
        and quantities. Remove books from your bag or clear this site’s browser
        data to remove those saved selections. If browser storage is
        unavailable, the bag stays in memory only.
      </p>
      <h2>Your sample checkout entries.</h2>
      <p>
        Use fictional details. Contact information, addresses and notes stay in
        the form’s memory while you try it. The app does not submit, log, or put
        those entries in storage or URLs. Values are cleared on completion,
        refresh, or when leaving the checkout.
      </p>
      <h2>Other demo behavior.</h2>
      <p>
        Catalog search and filter terms appear in the URL so you can share a
        shelf. Do not enter personal details in catalog search. The demo
        includes no analytics, customer accounts, contact submission service or
        payment collection. Fonts and mock cover artwork are served locally.
      </p>
      <p>
        The supplied Shopee reference opens an external site with its own data
        practices. Any hosting provider may have its own access logs; this demo
        is not a statement about those operations.
      </p>
      <h2>Before a real launch.</h2>
      <ul>
        <li>Verify the business’s privacy contact and responsible party.</li>
        <li>Document lawful purposes, consent and any service providers.</li>
        <li>
          Define retention, deletion, security and rights-request handling.
        </li>
        <li>
          Review the final implementation and policy with appropriate local
          expertise.
        </li>
      </ul>
    </InfoPage>
  );
}
