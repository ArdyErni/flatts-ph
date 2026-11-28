import Link from "next/link";
import { Info } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
export function InfoPage({
  eyebrow,
  title,
  intro,
  policy = false,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  policy?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="shell page-space">
      <Breadcrumbs items={[{ label: eyebrow }]} />
      <div className="info-layout">
        <article className="info-article">
          <span className="overline">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="info-intro">{intro}</p>
          <div className="owner-placeholder">
            <Info size={24} aria-hidden="true" />
            <div>
              <strong>
                {policy
                  ? "Draft for owner review — Not an active policy"
                  : "Owner verification required — Demo content"}
              </strong>
              <p>
                {policy
                  ? "This page reserves space for the future policy. The owner must supply and approve the details before any real sales."
                  : "Positioning and business details are provisional. No real transactions or support requests are handled by this demo."}
              </p>
            </div>
          </div>
          {children}
          <Link className="button dark" href="/shop">
            Explore the shelves
          </Link>
        </article>
        <aside className="info-sidebar">
          <span className="overline">A little clarity</span>
          <h2>Good to know.</h2>
          <nav aria-label="Information pages">
            <Link href="/about">Our story</Link>
            <Link href="/contact">Contact & business details</Link>
            <Link href="/policies/shipping">Shipping draft</Link>
            <Link href="/policies/returns">Returns draft</Link>
            <Link href="/policies/privacy">Privacy draft</Link>
          </nav>
          <p className="small muted">
            Demo storefront · Sample products/prices · No purchases processed.
          </p>
        </aside>
      </div>
    </div>
  );
}
