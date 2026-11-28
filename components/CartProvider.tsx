"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from "react";
import Link from "next/link";
import {
  CART_KEY,
  cartSubtotal,
  normalizeCart,
  parseCart,
  type CartItem,
} from "@/lib/cart";
import { productById } from "@/lib/catalog";

type State = {
  items: CartItem[];
  ready: boolean;
  message: string;
  storageError: boolean;
  demoComplete: boolean;
};
type Action =
  | { type: "load"; items: CartItem[] }
  | { type: "add"; id: string; quantity: number }
  | { type: "quantity"; id: string; quantity: number }
  | { type: "remove"; id: string }
  | { type: "message"; message: string }
  | { type: "storageError" }
  | { type: "complete" };
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "load":
      return { ...state, items: action.items, ready: true };
    case "storageError":
      return { ...state, storageError: true };
    case "message":
      return { ...state, message: action.message };
    case "complete":
      return { ...state, demoComplete: true };
    case "remove":
      return {
        ...state,
        items: state.items.filter((x) => x.productId !== action.id),
        message: "Book removed from your bag.",
      };
    case "quantity":
      return {
        ...state,
        items: normalizeCart(
          state.items.map((x) =>
            x.productId === action.id ? { ...x, quantity: action.quantity } : x,
          ),
        ),
        message: "Bag quantity updated.",
      };
    case "add": {
      const product = productById(action.id);
      if (
        !product ||
        product.stock < 1 ||
        !Number.isInteger(action.quantity) ||
        action.quantity < 1
      )
        return state;
      const existing =
        state.items.find((x) => x.productId === action.id)?.quantity ?? 0;
      if (existing + action.quantity > product.stock)
        return {
          ...state,
          message: `Only ${product.stock} sample units available. Your bag is at the demo stock limit.`,
        };
      return {
        ...state,
        items: normalizeCart([
          ...state.items,
          { productId: action.id, quantity: action.quantity },
        ]),
        message: `${product.title} added to your book bag (${existing + action.quantity} in bag).`,
      };
    }
  }
}
type CartContextValue = State & {
  count: number;
  subtotal: number;
  add: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  completeDemo: () => void;
};
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    items: [],
    ready: false,
    message: "",
    storageError: false,
    demoComplete: false,
  });
  const lastWritten = useRef("");
  useEffect(() => {
    try {
      dispatch({
        type: "load",
        items: parseCart(localStorage.getItem(CART_KEY)),
      });
    } catch {
      dispatch({ type: "load", items: [] });
      dispatch({ type: "storageError" });
    }
    function sync(event: StorageEvent) {
      if (event.key === CART_KEY || event.key === null)
        dispatch({ type: "load", items: parseCart(event.newValue) });
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (!state.ready) return;
    const serialized = JSON.stringify(state.items);
    if (serialized === lastWritten.current) return;
    try {
      localStorage.setItem(CART_KEY, serialized);
      lastWritten.current = serialized;
    } catch {
      dispatch({ type: "storageError" });
    }
  }, [state.items, state.ready]);
  useEffect(() => {
    if (!state.message) return;
    const timer = setTimeout(
      () => dispatch({ type: "message", message: "" }),
      4500,
    );
    return () => clearTimeout(timer);
  }, [state.message]);
  const add = useCallback(
    (id: string, quantity = 1) => dispatch({ type: "add", id, quantity }),
    [],
  );
  return (
    <CartContext.Provider
      value={{
        ...state,
        count: state.items.reduce((n, x) => n + x.quantity, 0),
        subtotal: cartSubtotal(state.items),
        add,
        setQuantity: (id, quantity) =>
          dispatch({ type: "quantity", id, quantity }),
        remove: (id) => dispatch({ type: "remove", id }),
        completeDemo: () => dispatch({ type: "complete" }),
      }}
    >
      {children}
      {state.storageError && (
        <div className="storage-warning" role="status">
          Browser storage is unavailable. Your demo bag will last only while
          this page is open.
        </div>
      )}
      <div
        className={`toast ${state.message ? "show" : ""}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {state.message && (
          <>
            {state.message} <Link href="/cart">View bag</Link>
          </>
        )}
      </div>
    </CartContext.Provider>
  );
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("Cart components require CartProvider");
  return value;
}
