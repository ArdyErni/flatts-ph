import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CartContents } from "@/components/CartContents";
export const metadata: Metadata = { title: "Your book bag" };
export default function CartPage() {
  return (
    <div className="shell page-space">
      <Breadcrumbs items={[{ label: "Your book bag" }]} />
      <div className="page-heading">
        <span className="overline">Room for another chapter</span>
        <h1>Your book bag.</h1>
        <p className="muted">
          A few good finds, all in one place. Sample products and prices only.
        </p>
      </div>
      <CartContents />
    </div>
  );
}
