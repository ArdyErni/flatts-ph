"use client";
import { useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { useCart } from "./CartProvider";
import { Quantity } from "./Quantity";
export function ProductPurchase({ product: p }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { add, items, ready } = useCart();
  const inBag = items.find((x) => x.productId === p.id)?.quantity ?? 0;
  const remaining = p.stock - inBag;
  const selected = Math.min(quantity, Math.max(1, remaining));
  return (
    <div className="purchase-panel">
      <p className={`stock ${p.stock === 0 ? "unavailable" : ""}`}>
        {p.stock === 0
          ? "Unavailable in demo"
          : `${p.stock} sample units available${inBag ? ` · ${inBag} in your bag` : ""}`}
      </p>
      <div className="purchase-actions">
        <Quantity
          label={p.title}
          value={selected}
          max={remaining}
          onChange={setQuantity}
        />
        <button
          className="button primary"
          disabled={!ready || remaining < 1}
          onClick={() => add(p.id, selected)}
        >
          <ShoppingBag size={18} />
          {p.stock === 0
            ? "Unavailable in demo"
            : remaining === 0
              ? "Demo stock limit reached"
              : "Add to bag"}
        </button>
      </div>
      <Link href="/cart" className="text-link">
        View your book bag
      </Link>
      <p className="small muted">
        Sample stock is for this preview only. Adding a book does not reserve
        inventory.
      </p>
    </div>
  );
}
