import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
export const metadata: Metadata = { title: "Contact & business details" };
export default function ContactPage() {
  return (
    <InfoPage
      eyebrow="Contact the shop"
      title="A conversation starts here."
      intro="The owner’s verified contact channels will belong here. This demo does not send messages or collect inquiries."
    >
      <h2>Details awaiting owner verification.</h2>
      <dl className="placeholder-details">
        {[
          "Business / trading name",
          "Support email",
          "Mobile number",
          "Business address",
          "Support hours",
          "Business / tax registration",
        ].map((label) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>Owner to supply and verify</dd>
          </div>
        ))}
      </dl>
      <h2>Existing marketplace reference.</h2>
      <p>
        The supplied handoff identifies the existing Shopee storefront. It is an
        external reference, separate from this demo. Availability and listing
        details must be checked with the seller.
      </p>
      <p>
        <a
          href="https://shopee.ph/flattsph"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          View supplied Shopee shop reference (opens a new tab)
        </a>
      </p>
      <p className="small muted">
        This website has no Shopee connection, checkout integration or inventory
        synchronization.
      </p>
    </InfoPage>
  );
}
