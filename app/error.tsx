"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell page-space">
      <section className="empty-state large-empty">
        <span className="overline">Something interrupted the preview</span>
        <h1>Let’s reopen this chapter.</h1>
        <p>
          The demo couldn’t display this page. Your sample bag may still be
          available in this browser.
        </p>
        <button className="button dark" onClick={reset}>
          Try again
        </button>
        <Link className="text-link" href="/shop">
          Back to the shelves
        </Link>
      </section>
    </div>
  );
}
