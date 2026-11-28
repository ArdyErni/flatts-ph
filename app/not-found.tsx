import Link from "next/link";
import { BookOpen } from "lucide-react";
export default function NotFound() {
  return (
    <div className="shell page-space">
      <section className="empty-state large-empty">
        <BookOpen size={46} aria-hidden="true" />
        <span className="overline">Page not found · 404</span>
        <h1>A chapter we couldn’t find.</h1>
        <p>
          This page or sample book isn’t on our shelves. There’s still plenty to
          discover.
        </p>
        <Link className="button dark" href="/shop">
          Back to the shelves
        </Link>
      </section>
    </div>
  );
}
