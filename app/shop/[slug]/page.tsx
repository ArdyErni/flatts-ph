import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, categoryName, money } from "@/lib/catalog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookCover } from "@/components/BookCover";
import { ProductPurchase } from "@/components/ProductPurchase";
import { ProductGrid } from "@/components/ProductCard";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  return {
    title: product?.title ?? "Book not found",
    description: product
      ? `${product.title} by ${product.author}. Sample listing and price; edition and condition require verification. No purchases processed.`
      : "This book is not in the sample catalog.",
  };
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  const related = products
    .filter((x) => x.categoryId === p.categoryId && x.id !== p.id)
    .slice(0, 4);
  return (
    <div className="shell page-space">
      <Breadcrumbs
        items={[
          { label: "All books", href: "/shop" },
          {
            label: categoryName(p.categoryId),
            href: `/shop?category=${p.categoryId}`,
          },
          { label: p.title },
        ]}
      />
      <section className="product-detail">
        <div>
          <div className="detail-art">
            <BookCover product={p} />
          </div>
          <p className="small muted">
            Conceptual mock cover. This is not a photograph of the edition
            offered.
          </p>
        </div>
        <div className="detail-copy">
          <Link className="overline" href={`/shop?category=${p.categoryId}`}>
            {categoryName(p.categoryId)}
          </Link>
          <h1>{p.title}</h1>
          <p className="detail-author">
            By {p.author} <span className="small muted">· Sample listing</span>
          </p>
          <div className="detail-price">
            <span className="price">{money(p.pricePHP)}</span>
            <span className="small muted">
              Sample price · Owner verification required
            </span>
          </div>
          <p>{p.description}</p>
          <ProductPurchase product={p} />
          <dl className="product-facts">
            <div>
              <dt>Condition</dt>
              <dd>{p.condition} · Please verify before ordering</dd>
            </div>
            <div>
              <dt>Edition & binding</dt>
              <dd>{p.edition}</dd>
            </div>
            <div>
              <dt>What’s included</dt>
              <dd>
                {p.categoryId === "book-collections" ||
                p.id === "noli-el-fili-set"
                  ? "Sample collection title only. Exact titles, quantities and bundle contents require owner confirmation."
                  : "Exact copy, format and any inclusions require owner confirmation."}
              </dd>
            </div>
          </dl>
          <div className="demo-note">
            <strong>A bookshelf preview, not a live offer.</strong> No orders or
            payments are processed. Shipping and returns remain drafts for owner
            review.
          </div>
          <div className="detail-policy-links">
            <Link href="/policies/shipping">Shipping draft</Link>
            <Link href="/policies/returns">Returns draft</Link>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section related">
          <div className="section-heading">
            <div>
              <span className="overline">Keep exploring</span>
              <h2>From the same shelf.</h2>
            </div>
            <Link href={`/shop?category=${p.categoryId}`} className="text-link">
              See the collection
            </Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
