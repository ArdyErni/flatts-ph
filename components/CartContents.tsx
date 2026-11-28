"use client";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { productById, money } from "@/lib/catalog";
import { useCart } from "./CartProvider";
import { BookCover } from "./BookCover";
import { Quantity } from "./Quantity";
export function EmptyBag({ checkout = false }: { checkout?: boolean }) {
  return (
    <section className="empty-state large-empty">
      <ShoppingBag size={42} aria-hidden="true" />
      <h2>Your book bag is empty.</h2>
      <p>
        {checkout
          ? "Add a sample book to explore the checkout demo."
          : "All good stories begin with a first find."}
      </p>
      <Link className="button dark" href="/shop">
        Explore the shelves
      </Link>
      {checkout && (
        <Link className="text-link" href="/cart">
          Return to your bag
        </Link>
      )}
    </section>
  );
}
export function OrderSummary({ checkout = false }: { checkout?: boolean }) {
  const { items, subtotal, count } = useCart();
  return (
    <aside className="order-summary" aria-label="Sample bag summary">
      <span className="overline">A preview of your picks</span>
      <h2>
        {checkout ? "Your book bag" : "Bag summary"}{" "}
        <span className="muted">({count})</span>
      </h2>
      {checkout && (
        <ul className="summary-products">
          {items.map((item) => {
            const p = productById(item.productId)!;
            return (
              <li key={p.id}>
                <span>
                  {p.title}
                  <small>
                    {money(p.pricePHP)} × {item.quantity}
                  </small>
                </span>
                <strong>{money(p.pricePHP * item.quantity)}</strong>
              </li>
            );
          })}
        </ul>
      )}
      <dl className="summary-totals">
        <div>
          <dt>Sample items</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>Not calculated — demo only</dd>
        </div>
        <div className="summary-subtotal">
          <dt>Items subtotal</dt>
          <dd>{money(subtotal)}</dd>
        </div>
      </dl>
      <p className="small muted">
        Excludes shipping and any taxes or charges. This is not a final payable
        amount.
      </p>
      <div className="demo-note">
        <strong>DEMO ONLY</strong>No order will be placed. No payment will be
        collected.
      </div>
      {!checkout && (
        <Link className="button primary full-width" href="/checkout">
          Preview checkout
        </Link>
      )}
      {checkout && (
        <Link className="text-link" href="/cart">
          Edit your bag
        </Link>
      )}
    </aside>
  );
}
export function CartContents() {
  const { items, ready, setQuantity, remove, count } = useCart();
  if (!ready)
    return (
      <div
        className="skeleton skeleton-card"
        role="status"
        aria-label="Loading your book bag"
      />
    );
  if (!items.length) return <EmptyBag />;
  return (
    <div className="bag-layout">
      <div>
        <p className="muted">
          {count} sample {count === 1 ? "item" : "items"} · Quantities are
          limited to mock stock.
        </p>
        <ul className="bag-items">
          {items.map((item) => {
            const p = productById(item.productId)!;
            return (
              <li className="cart-line" key={p.id}>
                <Link href={`/shop/${p.slug}`} aria-label={`View ${p.title}`}>
                  <BookCover product={p} />
                </Link>
                <div className="cart-line-info">
                  <span className="small muted">Sample listing</span>
                  <h2>
                    <Link href={`/shop/${p.slug}`}>{p.title}</Link>
                  </h2>
                  <p className="small muted">{p.author}</p>
                  <p className="small">{money(p.pricePHP)} each</p>
                  <div className="cart-line-controls">
                    <Quantity
                      label={p.title}
                      value={item.quantity}
                      max={p.stock}
                      onChange={(n) => setQuantity(p.id, n)}
                    />
                    <button
                      className="remove-button"
                      aria-label={`Remove ${p.title} from bag`}
                      onClick={() => remove(p.id)}
                    >
                      <Trash2 size={16} />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
                <strong className="cart-line-total">
                  {money(p.pricePHP * item.quantity)}
                </strong>
              </li>
            );
          })}
        </ul>
        <Link href="/shop" className="text-link continue-shopping">
          Continue shopping
        </Link>
        <p className="small muted">
          Your bag is saved in this browser. No books are reserved and no live
          stock is changed.
        </p>
      </div>
      <OrderSummary />
    </div>
  );
}
