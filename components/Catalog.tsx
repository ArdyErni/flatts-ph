"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, categoryName, filterCatalog, money } from "@/lib/catalog";
import { ProductGrid } from "./ProductCard";
import { Dialog } from "./Dialog";
import { Breadcrumbs } from "./Breadcrumbs";
type FilterValues = { category: string; maxPrice: string };
function FilterFields({
  value,
  onChange,
  prefix,
}: {
  value: FilterValues;
  onChange: (value: FilterValues) => void;
  prefix: string;
}) {
  return (
    <>
      <fieldset className="category-filters">
        <legend>Shop by category</legend>
        {[{ id: "", label: "All books" }, ...categories].map((c) => (
          <label
            key={c.id}
            className={value.category === c.id ? "selected" : ""}
          >
            <input
              type="radio"
              name={`${prefix}-category`}
              value={c.id}
              checked={value.category === c.id}
              onChange={() => onChange({ ...value, category: c.id })}
            />
            <span>{c.label}</span>
          </label>
        ))}
      </fieldset>
      <div className="price-filter">
        <label htmlFor={`${prefix}-max`}>Maximum sample price</label>
        <input
          id={`${prefix}-max`}
          type="range"
          min="0"
          max="6000"
          step="1"
          value={value.maxPrice || "6000"}
          onChange={(e) => onChange({ ...value, maxPrice: e.target.value })}
        />
        <output htmlFor={`${prefix}-max`}>
          {value.maxPrice
            ? `Up to ${money(Number(value.maxPrice))}`
            : "Any price"}
        </output>
        <button
          type="button"
          className="text-link"
          onClick={() => onChange({ ...value, maxPrice: "" })}
        >
          Any price
        </button>
      </div>
    </>
  );
}
export function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const rawPrice = params.get("maxPrice") ?? "";
  const maxPrice = /^\d+$/.test(rawPrice)
    ? String(Math.min(6000, Number(rawPrice)))
    : "";
  const rawSort = params.get("sort") ?? "featured";
  const sort = ["featured", "price-asc", "price-desc", "title"].includes(
    rawSort,
  )
    ? rawSort
    : "featured";
  const results = filterCatalog({ q, category, maxPrice, sort });
  const [draft, setDraft] = useState<FilterValues | null>(null);
  const filterCount = Number(Boolean(category)) + Number(Boolean(maxPrice));
  function update(values: Record<string, string>) {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(values)) {
      if (value && value !== "featured") next.set(key, value);
      else next.delete(key);
    }
    router.push(`/shop${next.size ? `?${next}` : ""}`, { scroll: false });
  }
  const heading = q.trim()
    ? `Find your next chapter.`
    : category
      ? `${categoryName(category)}.`
      : "Browse all books.";
  return (
    <div className="shell page-space">
      <Breadcrumbs items={[{ label: "Shop all books" }]} />
      <div className="catalog-heading">
        <div>
          <span className="overline">The FLATTS collection</span>
          <h1>{heading}</h1>
          <p className="muted" role="status">
            {results.length} sample{" "}
            {results.length === 1 ? "listing" : "listings"} to explore
            {q.trim() ? ` for “${q.trim()}”` : ""}.
          </p>
        </div>
        <div className="sort-control">
          <label htmlFor="catalog-sort">Sort by</label>
          <select
            id="catalog-sort"
            value={sort}
            onChange={(e) => update({ sort: e.target.value })}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="title">Title: A to Z</option>
          </select>
        </div>
      </div>
      <form
        className="catalog-search"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          update({ q: String(form.get("q") ?? "").trim() });
        }}
      >
        <label className="sr-only" htmlFor="catalog-search">
          Search this catalog
        </label>
        <Search size={20} aria-hidden="true" />
        <input
          key={q}
          id="catalog-search"
          name="q"
          defaultValue={q}
          placeholder="Search by title, author or category"
          type="search"
          maxLength={200}
        />
        <button type="submit" className="button dark">
          Search
        </button>
      </form>
      <div className="mobile-filter-row">
        <button
          className="button secondary"
          onClick={() => setDraft({ category, maxPrice })}
        >
          <SlidersHorizontal size={18} />
          Filters{filterCount ? ` (${filterCount})` : ""}
        </button>
        <Link className="text-link" href="/shop">
          Clear all
        </Link>
      </div>
      {(q || category || maxPrice) && (
        <div className="active-filters" aria-label="Active filters">
          {q && (
            <button onClick={() => update({ q: "" })}>
              Search: {q}
              <X size={15} />
            </button>
          )}
          {category && (
            <button onClick={() => update({ category: "" })}>
              {categoryName(category)}
              <X size={15} />
            </button>
          )}
          {maxPrice && (
            <button onClick={() => update({ maxPrice: "" })}>
              Up to {money(Number(maxPrice))}
              <X size={15} />
            </button>
          )}
        </div>
      )}
      <div className="catalog-layout">
        <aside className="filter-sidebar" aria-label="Catalog filters">
          <FilterFields
            prefix="desktop"
            value={{ category, maxPrice }}
            onChange={update}
          />
          <Link href="/shop" className="text-link">
            Clear all filters
          </Link>
          <p className="small muted">
            Sample prices and stock. No live inventory.
          </p>
        </aside>
        <div>
          {results.length ? (
            <>
              <h2 className="sr-only">Sample books in this collection</h2>
              <ProductGrid products={results} className="catalog-products" />
            </>
          ) : (
            <div className="empty-state">
              <Search size={38} aria-hidden="true" />
              <h2>No books on this shelf. Yet.</h2>
              <p>
                Try another title, author, category, or a wider price range.
              </p>
              <Link className="button dark" href="/shop">
                Explore all books
              </Link>
            </div>
          )}
          <p className="small muted shelf-note">
            Mock cover art · Sample prices · Product details must be verified
            before any real sale.
          </p>
        </div>
      </div>
      {draft && (
        <Dialog
          title={`Filter the shelves${filterCount ? ` (${filterCount})` : ""}`}
          onClose={() => setDraft(null)}
          className="filter-dialog"
        >
          <FilterFields prefix="mobile" value={draft} onChange={setDraft} />
          <div className="filter-dialog-actions">
            <button
              className="button secondary"
              onClick={() => setDraft({ category: "", maxPrice: "" })}
            >
              Reset filters
            </button>
            <button
              className="button dark"
              onClick={() => {
                update(draft);
                setDraft(null);
              }}
            >
              Apply filters
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
