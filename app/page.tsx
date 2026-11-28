import Link from "next/link";
import { BookOpen, Heart, LibraryBig } from "lucide-react";
import { categories, products } from "@/lib/catalog";
import { BookCover } from "@/components/BookCover";
import { ProductGrid } from "@/components/ProductCard";
function ShelfHeading({
  eyebrow,
  title,
  description,
  link = "View all books",
}: {
  eyebrow: string;
  title: string;
  description: string;
  link?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="overline">{eyebrow}</span>
        <h2>{title}</h2>
        <p className="muted">{description}</p>
      </div>
      <Link className="text-link" href="/shop">
        {link}
      </Link>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <section className="shell hero" aria-labelledby="hero-title">
        <div className="hero-wrap">
          <div className="hero-copy">
            <span className="eyebrow">A little bookstore for every reader</span>
            <h1 id="hero-title">
              Good books.
              <br />
              <em>Great finds.</em>
              <br />
              New chapters.
            </h1>
            <p>
              From Filipino classics to contemporary favorites, discover stories
              worth holding on to — all on one thoughtfully curated shelf.
            </p>
            <div className="hero-actions">
              <Link className="button primary" href="/shop">
                Explore the shelves
              </Link>
              <Link
                className="button secondary"
                href="/shop?category=philippine-literature"
              >
                Filipino literature
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-stamp" aria-hidden="true">
              FOR THE
              <br />
              LOVE OF
              <br />
              READING
              <br />✳
            </div>
            <div className="hero-books">
              {[products[0], products[3], products[8]].map((p, i) => (
                <div className={`hero-book hero-book-${i}`} key={p.id}>
                  <BookCover product={p} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="shell">
        <div className="clarity-strip">
          <div>
            <BookOpen aria-hidden="true" />
            <p>
              <strong>Stories for every shelf</strong>
              <span>From classics to contemporary fiction</span>
            </p>
          </div>
          <div>
            <LibraryBig aria-hidden="true" />
            <p>
              <strong>Collections & bundles</strong>
              <span>Discover reads that belong together</span>
            </p>
          </div>
          <div>
            <Heart aria-hidden="true" />
            <p>
              <strong>Made for book lovers</strong>
              <span>A calmer way to explore the shelves</span>
            </p>
          </div>
        </div>
        <section className="section">
          <ShelfHeading
            eyebrow="Browse by shelf"
            title="Follow your curiosity."
            description="A good next read can start anywhere."
            link="All collections"
          />
          <div className="category-grid">
            {categories.slice(0, 6).map((c) => (
              <Link
                key={c.id}
                href={`/shop?category=${c.id}`}
                className="category-card"
              >
                <span
                  className="category-art"
                  style={{ backgroundColor: c.color, color: c.ink }}
                  aria-hidden="true"
                >
                  {c.symbol}
                </span>
                <span>{c.label}</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="section">
          <ShelfHeading
            eyebrow="Handpicked from the shelves"
            title="Books worth a closer look."
            description="A little of everything, for every kind of reader."
          />
          <ProductGrid
            products={products.filter((p) => p.featured).slice(0, 8)}
          />
          <p className="small muted shelf-note">
            Sample listings, prices and conceptual cover illustrations. All
            product details require owner verification.
          </p>
        </section>
      </div>
      <section className="story-band">
        <div className="shell story-grid">
          <div className="story-copy">
            <span className="overline">More than a book listing</span>
            <h2>
              Some stories deserve
              <br />a place on your shelf.
            </h2>
            <p>
              Explore beloved classics, curious discoveries, and book bundles.
              FLATTS PH is building a calmer way to browse the books you love.
            </p>
            <Link href="/about" className="text-link">
              Get to know FLATTS PH
            </Link>
          </div>
          <div className="story-art">
            <BookCover product={products[9]} />
            <BookCover product={products[11]} />
          </div>
        </div>
      </section>
      <div className="shell">
        <section className="section">
          <ShelfHeading
            eyebrow="Fresh to the collection"
            title="The latest arrivals."
            description="Your next discovery could be waiting here."
            link="Browse books"
          />
          <ProductGrid
            products={products.filter((p) => p.isNewArrival).slice(0, 4)}
          />
          <p className="small muted shelf-note">
            New-arrival labels reflect this sample catalog, not live inventory.
          </p>
        </section>
        <section className="reading-cta">
          <div>
            <h2>Your next favorite book is out there.</h2>
            <p>
              Have a look through the shelves and see what catches your eye.
            </p>
          </div>
          <Link className="button light" href="/shop">
            Find your next read
          </Link>
        </section>
      </div>
    </>
  );
}
