import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
export const metadata: Metadata = { title: "Our story" };
export default function AboutPage() {
  return (
    <InfoPage
      eyebrow="Our story"
      title="Books worth finding."
      intro="A little more room for reading. A calmer way to find your next chapter."
    >
      <h2>A shelf for curious readers.</h2>
      <p>
        FLATTS PH is exploring an independent storefront for readers across the
        Philippines. This concept brings Filipino literature, literary classics,
        fiction, poetry, self-help, children’s books and collections into one
        inviting space.
      </p>
      <p>
        The idea is simple: give books room to breathe, make discovery easy, and
        put the details readers need close at hand.
      </p>
      <h2>A preview of what could be.</h2>
      <p>
        This site demonstrates that reading-room experience. Every price, stock
        count and cover illustration is sample content. The owner’s story,
        approved brand assets and exact product details are still to be
        supplied.
      </p>
      <div className="info-callout">
        <h3>The owner’s chapter is still to come.</h3>
        <p>
          Founding history, team details and business information are
          placeholders for owner approval. No biography or founding date is
          asserted here.
        </p>
        <Link className="text-link" href="/contact">
          See what still needs verification
        </Link>
      </div>
    </InfoPage>
  );
}
