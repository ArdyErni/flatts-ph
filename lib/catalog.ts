import data from "@/data/mock-products.json";

export type Product = (typeof data)[number];
export const products: Product[] = data;
export const categories = [
  {
    id: "philippine-literature",
    label: "Filipino literature",
    symbol: "✺",
    color: "#dfe4d5",
    ink: "#46634d",
  },
  {
    id: "book-collections",
    label: "Book collections",
    symbol: "▥",
    color: "#e9d8c9",
    ink: "#995947",
  },
  {
    id: "fiction",
    label: "Fiction & stories",
    symbol: "✦",
    color: "#e4dded",
    ink: "#6c5680",
  },
  {
    id: "self-help",
    label: "Self-help books",
    symbol: "☼",
    color: "#e6e8cb",
    ink: "#65733f",
  },
  {
    id: "classics",
    label: "Literary classics",
    symbol: "❦",
    color: "#d1e0d5",
    ink: "#497465",
  },
  {
    id: "poetry",
    label: "Poetry",
    symbol: "✳",
    color: "#f2d9d4",
    ink: "#98554e",
  },
  {
    id: "historical-literature",
    label: "History & memoirs",
    symbol: "◇",
    color: "#e7dfcc",
    ink: "#80633d",
  },
  {
    id: "childrens-books",
    label: "Children’s books",
    symbol: "★",
    color: "#f0e3b6",
    ink: "#806822",
  },
] as const;
export const categoryName = (id: string) =>
  categories.find((c) => c.id === id)?.label ?? "Unknown category";
export const productById = (id: string) => products.find((p) => p.id === id);
export const money = (value: number) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(value);
export type CatalogFilters = {
  q?: string;
  category?: string;
  sort?: string;
  maxPrice?: string;
};
export function filterCatalog(filters: CatalogFilters): Product[] {
  const query = (filters.q ?? "").trim().toLocaleLowerCase();
  const max =
    filters.maxPrice && /^\d+$/.test(filters.maxPrice)
      ? Number(filters.maxPrice)
      : Infinity;
  const list = products.filter(
    (p) =>
      (!filters.category || p.categoryId === filters.category) &&
      p.pricePHP <= max &&
      (!query ||
        `${p.title} ${p.author} ${categoryName(p.categoryId)}`
          .toLocaleLowerCase()
          .includes(query)),
  );
  if (filters.sort === "price-asc")
    list.sort((a, b) => a.pricePHP - b.pricePHP);
  else if (filters.sort === "price-desc")
    list.sort((a, b) => b.pricePHP - a.pricePHP);
  else if (filters.sort === "title")
    list.sort((a, b) => a.title.localeCompare(b.title));
  else list.sort((a, b) => Number(b.featured) - Number(a.featured));
  return list;
}
