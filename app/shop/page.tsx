import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/Catalog";
import { CatalogSkeleton } from "@/components/CatalogSkeleton";
export const metadata: Metadata = {
  title: "Explore the shelves",
  description:
    "Browse the FLATTS PH sample catalog by title, author, category and price. No purchases processed.",
};
export default function ShopPage() {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <Catalog />
    </Suspense>
  );
}
