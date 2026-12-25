'use client';

import { useState } from 'react';

export default function FaqAccordion({ faqs = [], categories = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(0);

  const visibleFaqs =
    activeCategory === 'All'
      ? faqs
      : faqs.filter((item) => item.category === activeCategory);

  return (
    <>
      <div className="hp-faq-filters" role="tablist" aria-label="FAQ categories">
        {['All', ...categories].map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`hp-faq-filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
            onClick={() => {
              setActiveCategory(cat);
              setOpenIndex(0);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="hp-faq-list">
        {visibleFaqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <article
              key={item.question}
              className={`hp-faq-item ${isOpen ? 'is-open' : ''}`}
            >
              <button
                type="button"
                className="hp-faq-question"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              >
                <span className="hp-faq-q-left">
                  <span className="hp-faq-cat-badge">{item.category}</span>
                  <span className="hp-faq-q-text">{item.question}</span>
                </span>
                <span className="hp-faq-icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="hp-faq-answer">
                  <p style={{ margin: 0 }}>{item.answer}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
