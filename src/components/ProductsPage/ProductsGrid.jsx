'use client';

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getProductCategoryUrlSlug } from "@/lib/productUrl";
import "./ProductsGrid.css";

const PAGE_SIZE = 12;

const resolveImageUrl = (value) => {
  const valueAsString =
    typeof value === "string" ? value : value?.src || value?.url || value?.image;
  if (typeof valueAsString !== "string" || !valueAsString.trim()) return "";

  const path = valueAsString.trim().replace(/\\/g, "/");
  const assetMatch = path.match(/(?:^|\/)src\/assets\/products\/(.+)$/);

  if (assetMatch) {
    return `/products/${assetMatch[1]}`;
  }

  return path; // Example: /products/999.webp or https://.../999.webp
};

const getCoverImage = (product) => {
  const firstImage = Array.isArray(product.images) ? product.images[0] : null;
  return resolveImageUrl(firstImage || product.image);
};

const getProductRoute = (product) =>
  `/product/${encodeURIComponent(getProductCategoryUrlSlug(product.categorySlug))}/${encodeURIComponent(product.slug)}`;

const CATEGORY_ALIASES = {
  tools: ['tools', 'tiling-tools'],
  'tiling-tools': ['tools', 'tiling-tools'],
  marble: ['marble', 'stone-care', 'marble-stone-care'],
  'stone-care': ['marble', 'stone-care', 'marble-stone-care'],
  cleaner: ['cleaner', 'tile-and-tap-cleaner'],
  'tile-and-tap-cleaner': ['cleaner', 'tile-and-tap-cleaner'],
  wallcare: ['wallcare', 'wall-care'],
  'wall-care': ['wallcare', 'wall-care'],
  'tile-adhesive': ['tile-adhesive', 'tile-stone-adhesive'],
};

export default function ProductsGrid({ categorySlug = "tile-adhesive", products = [] }) {
  const [sortBy, setSortBy] = useState("default");
  const [page, setPage] = useState(1);
  const gridRef = useRef(null);

  const filteredProducts = useMemo(() => {
    if (!categorySlug) return products;
    const allowed = CATEGORY_ALIASES[categorySlug] || [categorySlug];
    return products.filter((item) => allowed.includes(item.categorySlug));
  }, [categorySlug, products]);

  const sortedProducts = useMemo(() => {
    const indexed = filteredProducts.map((product, index) => ({ product, index }));

    if (sortBy === "popularity") {
      indexed.sort(
        (a, b) =>
          (Number(a.product.popularity) || 999) - (Number(b.product.popularity) || 999) ||
          a.index - b.index
      );
    } else if (sortBy === "rating") {
      indexed.sort(
        (a, b) =>
          (Number(b.product.averageRating ?? b.product.rating) || 0) -
            (Number(a.product.averageRating ?? a.product.rating) || 0) ||
          a.index - b.index
      );
    } else if (sortBy === "date") {
      indexed.sort((a, b) => {
        const da = a.product.createdAt ? new Date(a.product.createdAt).getTime() : 0;
        const db = b.product.createdAt ? new Date(b.product.createdAt).getTime() : 0;
        return db - da || b.index - a.index;
      });
    } else if (sortBy === "price") {
      indexed.sort(
        (a, b) =>
          (Number(a.product.price) || 0) - (Number(b.product.price) || 0) ||
          a.index - b.index
      );
    } else if (sortBy === "price-desc") {
      indexed.sort(
        (a, b) =>
          (Number(b.product.price) || 0) - (Number(a.product.price) || 0) ||
          a.index - b.index
      );
    }

    return indexed.map(({ product }) => product);
  }, [filteredProducts, sortBy]);

  const total = sortedProducts.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const activePage = Math.min(page, totalPages);
  const firstItem = total === 0 ? 0 : (activePage - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(activePage * PAGE_SIZE, total);
  const visibleProducts = sortedProducts.slice(firstItem ? firstItem - 1 : 0, lastItem);

  useEffect(() => {
    setPage(1);
  }, [categorySlug]);

  const changePage = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === activePage) return;
    setPage(newPage);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="hp-products-grid-section"
      id="hp-products-grid"
      ref={gridRef}
      aria-label="Tile adhesive products"
    >
      <div className="hp-products-grid-section__container">
        <div className="hp-products-grid-section__toolbar">
          <p className="hp-products-grid-section__results" aria-live="polite">
            Showing {firstItem}–{lastItem} Of {total} Results
          </p>

          <label className="hp-products-grid-section__sort">
            <span className="hp-products-grid-section__sr-only">Sort products</span>
            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value);
                setPage(1);
              }}
            >
              <option value="default">Default sorting</option>
              <option value="popularity">Sort by popularity</option>
              <option value="rating">Sort by average rating</option>
              <option value="date">Sort by latest</option>
              <option value="price">Sort by price: low to high</option>
              <option value="price-desc">Sort by price: high to low</option>
            </select>
          </label>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="hp-products-grid-section__grid">
            {visibleProducts.map((product) => {
              const cover = getCoverImage(product);
              return (
                <article
                  key={`${product.categorySlug}-${product.slug}`}
                  className="hp-products-grid-section__card"
                >
                  <Link className="hp-products-grid-section__link" href={getProductRoute(product)}>
                    <span className="hp-products-grid-section__image-box">
                      {cover ? (
                        <img src={cover} alt={product.name} loading="lazy" decoding="async" />
                      ) : (
                        <span className="hp-products-grid-section__no-image">
                          Product image unavailable
                        </span>
                      )}
                    </span>
                    <span className="hp-products-grid-section__name">{product.name}</span>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="hp-products-grid-section__empty">
            Is category mein abhi products add nahi hue hain.
          </p>
        )}

        {total > 0 && (
          <nav className="hp-products-grid-section__pagination" aria-label="Products pagination">
            <button
              type="button"
              onClick={() => changePage(activePage - 1)}
              disabled={activePage === 1}
              aria-label="Previous page"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <button
                key={number}
                type="button"
                onClick={() => changePage(number)}
                className={activePage === number ? "is-active" : ""}
                aria-label={`Page ${number}`}
                aria-current={activePage === number ? "page" : undefined}
              >
                {number}
              </button>
            ))}
            <button
              type="button"
              onClick={() => changePage(activePage + 1)}
              disabled={activePage === totalPages}
              aria-label="Next page"
            >
              ›
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
