"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { Dialog } from "./Dialog";
export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="FLATTS PH home">
      <span className="brand-mark" aria-hidden="true">
        ✦
      </span>
      <span className="wordmark">
        flatts<span>PH BOOKSTORE</span>
      </span>
    </Link>
  );
}
const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "All books" },
  {
    href: "/shop?category=philippine-literature",
    label: "Filipino literature",
  },
  { href: "/shop?category=book-collections", label: "Book bundles" },
  { href: "/about", label: "Our story" },
];
export function SearchForm({
  mobile = false,
  onSubmit,
}: {
  mobile?: boolean;
  onSubmit?: () => void;
}) {
  const router = useRouter();
  return (
    <form
      action="/shop"
      role="search"
      className={`search-form ${mobile ? "expanded-search" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
        onSubmit?.();
      }}
    >
      <label
        className="sr-only"
        htmlFor={mobile ? "mobile-search" : "header-search"}
      >
        Search books, authors, or categories
      </label>
      <input
        id={mobile ? "mobile-search" : "header-search"}
        name="q"
        placeholder="Search books, authors…"
        type="search"
        maxLength={200}
      />
      <button aria-label="Search catalog" type="submit">
        <Search size={18} />
      </button>
    </form>
  );
}
export function SiteHeader() {
  const [panel, setPanel] = useState<"menu" | "search" | null>(null);
  const { count } = useCart();
  const path = usePathname();
  return (
    <div className="sticky-header">
      <div className="demo-banner">
        <strong>✧ Design concept</strong>
        <span>
          Demo storefront · Sample products/prices · No purchases processed
        </span>
      </div>
      <header className="site-header">
        <div className="shell header-row">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={
                  !link.href.includes("?") && path === link.href
                    ? "page"
                    : undefined
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div className="desktop-search">
              <SearchForm />
            </div>
            <button
              className="icon-button search-toggle"
              aria-label="Open search"
              onClick={() => setPanel("search")}
            >
              <Search size={21} />
            </button>
            <Link
              href="/cart"
              className="icon-button bag-link"
              aria-label={`View book bag, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <ShoppingBag size={22} />
              <span className="cart-badge">{count}</span>
            </Link>
            <button
              className="icon-button menu-toggle"
              aria-label="Open navigation"
              aria-expanded={panel === "menu"}
              onClick={() => setPanel("menu")}
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>
      {panel && (
        <Dialog
          title={panel === "menu" ? "Explore FLATTS PH" : "Find your next read"}
          onClose={() => setPanel(null)}
          className="nav-dialog"
        >
          <SearchForm mobile onSubmit={() => setPanel(null)} />
          {panel === "menu" && (
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {[
                ...links,
                { href: "/contact", label: "Contact & shop information" },
              ].map((link) => (
                <Link
                  onClick={() => setPanel(null)}
                  key={link.href}
                  href={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
          <p className="muted small">
            A sample bookshelf. No orders or payments processed.
          </p>
        </Dialog>
      )}
    </div>
  );
}
