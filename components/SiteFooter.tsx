import Link from "next/link";
import { Logo } from "./SiteHeader";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>
              Good stories, great finds, and a little more room for reading. A
              frontend demo for FLATTS PH.
            </p>
          </div>
          <div>
            <h2>Discover</h2>
            <nav aria-label="Discover books">
              <Link href="/shop">All books</Link>
              <Link href="/shop?category=philippine-literature">
                Filipino literature
              </Link>
              <Link href="/shop?category=book-collections">
                Book collections
              </Link>
              <Link href="/shop?category=poetry">Poetry</Link>
            </nav>
          </div>
          <div>
            <h2>About the shop</h2>
            <nav aria-label="Shop information">
              <Link href="/about">Our story</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/policies/shipping">Shipping information</Link>
              <Link href="/policies/returns">Returns</Link>
            </nav>
          </div>
          <div>
            <h2>Good to know</h2>
            <nav aria-label="Policies">
              <Link href="/policies/privacy">Privacy notice</Link>
              <Link href="/checkout">Checkout demo</Link>
            </nav>
            <p className="small">
              Business details and policies await owner verification before real
              launch.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} FLATTS PH · Storefront concept only
          </span>
          <span>Sample prices & artwork · No real transactions</span>
        </div>
      </div>
    </footer>
  );
}
