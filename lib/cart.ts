import { productById } from "./catalog";
export const CART_KEY = "flattsph.demo.cart.v1";
export type CartItem = { productId: string; quantity: number };
export function normalizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const result = new Map<string, number>();
  for (const item of value) {
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.productId !== "string" ||
      !Number.isInteger(item.quantity)
    )
      continue;
    const p = productById(item.productId);
    if (!p || p.stock <= 0) continue;
    result.set(
      p.id,
      Math.min(p.stock, Math.max(1, item.quantity + (result.get(p.id) ?? 0))),
    );
  }
  return [...result].map(([productId, quantity]) => ({ productId, quantity }));
}
export function parseCart(raw: string | null): CartItem[] {
  try {
    return normalizeCart(JSON.parse(raw ?? "[]"));
  } catch {
    return [];
  }
}
export function cartSubtotal(items: CartItem[]) {
  return items.reduce(
    (sum, item) =>
      sum + (productById(item.productId)?.pricePHP ?? 0) * item.quantity,
    0,
  );
}
