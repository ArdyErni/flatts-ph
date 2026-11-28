export function CatalogSkeleton() {
  return (
    <div
      className="shell page-space"
      role="status"
      aria-label="Loading sample bookshelf"
    >
      <div className="skeleton skeleton-heading" />
      <div className="product-grid">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton skeleton-card" />
        ))}
      </div>
      <span className="sr-only">Loading books…</span>
    </div>
  );
}
