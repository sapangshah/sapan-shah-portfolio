import type { ReactElement } from "react";

type Product = {
  name: string;
  category: string;
  price: string;
  rating: string;
  tone: string;
  art: ReactElement;
};

const products: Product[] = [
  {
    name: "Aero Runner",
    category: "Sneakers",
    price: "$128",
    rating: "4.8",
    tone: "tone-lilac",
    art: (
      <svg viewBox="0 0 48 32" aria-hidden="true">
        <path d="M4 22c0-3 1.5-4 3.5-4.5L14 16l4-6 6 4 6 2c6 1.5 12 2.5 12 8v3H4v-5Z" fill="#6d4aff" />
        <path d="M4 25h40v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3Z" fill="#1c1f33" />
        <path d="M18 10l3 5M23 12l3 4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Metro Backpack",
    category: "Bags",
    price: "$94",
    rating: "4.6",
    tone: "tone-sand",
    art: (
      <svg viewBox="0 0 48 32" aria-hidden="true">
        <path d="M18 8c0-3 2-5 6-5s6 2 6 5" fill="none" stroke="#1c1f33" strokeWidth="2.2" />
        <rect x="11" y="8" width="26" height="22" rx="7" fill="#f59e0b" />
        <rect x="16" y="18" width="16" height="8" rx="3" fill="#b45309" />
        <path d="M16 14h16" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Chrono Watch",
    category: "Watches",
    price: "$210",
    rating: "4.9",
    tone: "tone-mint",
    art: (
      <svg viewBox="0 0 48 32" aria-hidden="true">
        <rect x="19" y="1" width="10" height="30" rx="3" fill="#1c1f33" />
        <circle cx="24" cy="16" r="10.5" fill="#fff" stroke="#0f766e" strokeWidth="2.4" />
        <path d="M24 10v6l4 2.5" stroke="#1c1f33" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    name: "Pulse Headphones",
    category: "Audio",
    price: "$149",
    rating: "4.7",
    tone: "tone-sky",
    art: (
      <svg viewBox="0 0 48 32" aria-hidden="true">
        <path d="M10 20v-3a14 14 0 0 1 28 0v3" fill="none" stroke="#1c1f33" strokeWidth="2.6" strokeLinecap="round" />
        <rect x="7" y="18" width="8" height="11" rx="3.5" fill="#0ea5e9" />
        <rect x="33" y="18" width="8" height="11" rx="3.5" fill="#0ea5e9" />
      </svg>
    ),
  },
];

const categories = ["All", "Sneakers", "Bags", "Watches", "Audio"];

export function StorePreview() {
  return (
    <div className="pv pv-store">
      <div className="pv-store__nav">
        <span className="pv-store__logo">atelier</span>
        <span className="pv-store__links">
          <span>Shop</span>
          <span>New</span>
          <span>Sale</span>
          <span>Journal</span>
        </span>
        <span className="pv-store__tools">
          <span className="pv-store__search">Search products</span>
          <span className="pv-store__cart">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 7h14l-1.2 11H6.2L5 7Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M9 7a3 3 0 0 1 6 0" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <b>2</b>
          </span>
        </span>
      </div>

      <div className="pv-store__hero">
        <div>
          <span className="pv-store__eyebrow">New season</span>
          <strong>Everyday essentials, redesigned.</strong>
          <span className="pv-store__cta">Shop collection</span>
        </div>
        <svg className="pv-store__blob" viewBox="0 0 80 40" aria-hidden="true">
          <circle cx="58" cy="20" r="18" fill="#c4b5fd" />
          <circle cx="40" cy="26" r="12" fill="#fcd34d" />
          <rect x="52" y="8" width="20" height="24" rx="8" fill="#6d4aff" opacity=".85" />
        </svg>
      </div>

      <div className="pv-store__cats">
        {categories.map((cat, i) => (
          <span key={cat} className={i === 0 ? "is-active" : undefined}>
            {cat}
          </span>
        ))}
      </div>

      <div className="pv-store__grid">
        {products.map((product) => (
          <div key={product.name} className="pv-store__card">
            <div className={`pv-store__img ${product.tone}`}>{product.art}</div>
            <div className="pv-store__info">
              <span className="pv-store__cat">{product.category}</span>
              <strong>{product.name}</strong>
              <div className="pv-store__row">
                <b>{product.price}</b>
                <span>★ {product.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
