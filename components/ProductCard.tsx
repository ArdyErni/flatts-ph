"use client";
import Link from "next/link";
import { Plus } from "lucide-react";
import { categoryName, money, type Product } from "@/lib/catalog";
import { BookCover } from "./BookCover";
import { useCart } from "./CartProvider";
export function ProductCard({ product: p }: { product: Product }) {
  const { add, items, ready } = useCart();
  const atLimit =
    (items.find((x) => x.productId === p.id)?.quantity ?? 0) >= p.stock;
  // Popularity-based sample badges are omitted because they are not verified claims.
  const badge =
    p.stock === 0
      ? "Unavailable in demo"
      : p.isNewArrival
        ? "Sample new arrival"
        : p.categoryId === "book-collections"
          ? "Sample collection"
          : "";
  return (
    <article
      className="product-card"
      data-product-id={p.id}
      data-price={p.pricePHP}
    >
      <Link
        className="product-art"
        href={`/shop/${p.slug}`}
        aria-label={`View ${p.title}`}
      >
        {badge && <span className="product-badge">{badge}</span>}
        <BookCover product={p} />
      </Link>
      <div className="product-body">
        <span className="product-category">{categoryName(p.categoryId)}</span>
        <h3>
          <Link href={`/shop/${p.slug}`}>{p.title}</Link>
        </h3>
        <p className="product-author">{p.author}</p>
        <div className="product-bottom">
          <div>
            <span className="price">{money(p.pricePHP)}</span>
            <span className="sample-price">Sample price</span>
          </div>
          <button
            className="add-button"
            disabled={!ready || atLimit}
            onClick={() => add(p.id)}
            aria-label={
              p.stock === 0
                ? `${p.title}: unavailable in demo`
                : atLimit
                  ? `${p.title}: demo stock limit reached`
                  : `Add ${p.title} to bag`
            }
            title={atLimit ? "Demo stock limit reached" : "Add to bag"}
          >
            <Plus size={21} />
          </button>
        </div>
      </div>
    </article>
  );
}
export function ProductGrid({
  products,
  className = "",
}: {
  products: Product[];
  className?: string;
}) {
  return (
    <div className={`product-grid ${className}`}>
      {products.map((p) => (
        <ProductCard product={p} key={p.id} />
      ))}
    </div>
  );
}
