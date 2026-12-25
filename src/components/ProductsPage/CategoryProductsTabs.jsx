'use client';

import { useState } from 'react';
import ProductsGrid from './ProductsGrid';
import './CategoryProductsTabs.css';

const CATEGORY_TABS = [
  ['', 'All Products'],
  ['tile-adhesive', 'Tile & Stone Adhesives'],
  ['waterproofing', 'Water Proofing'],
  ['grouts', 'Grouts'],
  ['wallcare', 'Wall Care'],
  ['cleaner', 'Cleaner'],
  ['marble', 'Marble & Stone Care'],
  ['tools', 'Tools'],
];

export default function CategoryProductsTabs({ products = [], defaultCategory = '' }) {
  const [activeCategory, setActiveCategory] = useState(defaultCategory);

  return (
    <div>
      <div className="hp-cat-tabs-wrap">
        <div className="hp-cat-tabs" role="tablist" aria-label="Product categories">
          {CATEGORY_TABS.map(([slug, label]) => (
            <button
              key={slug || 'all'}
              type="button"
              role="tab"
              aria-selected={activeCategory === slug}
              className={`hp-cat-tab ${activeCategory === slug ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(slug)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <ProductsGrid categorySlug={activeCategory} products={products} />
    </div>
  );
}
