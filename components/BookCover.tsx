import type { Product } from "@/lib/catalog";
export function BookCover({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const title = product.title
    .replace(" Book Collection", "")
    .replace(" (28-title listing)", "");
  return (
    <div
      className={`book-cover theme-${product.coverTheme} ${className}`}
      role="img"
      aria-label={`Typographic mock cover for ${product.title}; not a product photograph`}
    >
      <span className="cover-mark">FLATTS PH · SAMPLE COVER</span>
      <div>
        <span className={`cover-title ${title.length > 22 ? "long" : ""}`}>
          {title}
        </span>
        <span className="cover-ornament" />
      </div>
      <span className="cover-author">{product.author}</span>
    </div>
  );
}
