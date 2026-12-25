'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import BlogSidebar from './BlogSidebar';
import './BlogsView.css';

const PAGE_SIZE = 10;

function formatBlogDate(dateStr) {
  if (!dateStr) return '';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return String(dateStr).toUpperCase();
  return parsed
    .toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
    .toUpperCase();
}

function getBlogLeafCat(catSlug) {
  const parts = String(catSlug || 'blog').split('/').filter(Boolean);
  return parts[parts.length - 1] || 'blog';
}

export default function BlogsView({
  blogs = [],
  allBlogs = null,
  categoryTitle = '',
  categoryDescription = '',
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return blogs;
    return blogs.filter(
      (b) =>
        String(b.title || '').toLowerCase().includes(q) ||
        String(b.category || '').toLowerCase().includes(q) ||
        String(b.excerpt || '').toLowerCase().includes(q)
    );
  }, [blogs, searchQuery]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, blogs]);

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleBlogs = filteredBlogs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const pageNumbers = useMemo(() => {
    const pages = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);
    for (let i = start; i <= end; i += 1) pages.push(i);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <section className="hp-blogs-page">
      {categoryTitle && (
        <div style={{ marginBottom: 28 }}>
          <p style={{ margin: '0 0 6px', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#e31e24' }}>
            Blog Category
          </p>
          <h1 style={{ fontFamily: "'Abel', sans-serif", fontSize: 'clamp(28px, 3.6vw, 40px)', margin: '0 0 8px', color: '#1a1d24' }}>
            {categoryTitle}
          </h1>
          {categoryDescription && (
            <p style={{ margin: 0, color: '#4b5563', fontSize: 15, lineHeight: 1.6 }}>
              {categoryDescription}
            </p>
          )}
        </div>
      )}

      <div className="hp-blogs-layout">
        <div>
          {visibleBlogs.length === 0 ? (
            <p style={{ color: '#6b7280', fontSize: 16 }}>No blog posts found.</p>
          ) : (
            <>
              <div className="hp-blogs-grid">
                {visibleBlogs.map((blog) => {
                  const blogHref = `/${getBlogLeafCat(blog.categorySlug)}/${blog.slug}`;
                  const catList =
                    Array.isArray(blog.categories) && blog.categories.length > 0
                      ? blog.categories
                      : [{ name: blog.category || 'Blog', slug: blog.categorySlug || 'blog' }];
                  return (
                    <article key={blog.id || blog.slug} className="hp-blog-card">
                      <div className="hp-blog-card-media">
                        <Link href={blogHref} className="hp-blog-card-img-wrap">
                          {blog.image && (
                            <img
                              src={blog.image}
                              alt={blog.alt || blog.title}
                              loading="lazy"
                             decoding="async"/>
                          )}
                        </Link>
                        <div className="hp-blog-cat-badges">
                          {catList.map((c, idx) => (
                            <Link
                              key={`${c.slug || c.name}-${idx}`}
                              href={`/category/${c.slug || 'blog'}`}
                              className="hp-blog-cat-badge"
                            >
                              {c.name || 'Blog'}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="hp-blog-card-body">
                        {blog.date && (
                          <div className="hp-blog-date">{formatBlogDate(blog.date)}</div>
                        )}
                        <h2 className="hp-blog-card-title">
                          <Link href={blogHref}>{blog.title}</Link>
                        </h2>
                        <Link href={blogHref} className="hp-blog-read-more">
                          READ MORE
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="hp-blog-pagination">
                  <button
                    type="button"
                    className="hp-blog-page-btn"
                    disabled={currentPage <= 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    ← Prev
                  </button>

                  {pageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`hp-blog-page-btn${num === currentPage ? ' active' : ''}`}
                      onClick={() => {
                        setPage(num);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      {num}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="hp-blog-page-btn"
                    disabled={currentPage >= totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <BlogSidebar
          blogs={allBlogs || blogs}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>
    </section>
  );
}
