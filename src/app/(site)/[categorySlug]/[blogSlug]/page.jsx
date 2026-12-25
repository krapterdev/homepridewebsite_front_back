import Link from 'next/link';
import { notFound } from 'next/navigation';
import { readCollection } from '@/lib/dataStore';
import { SITE_URL, parseRobotsTag } from '@/lib/seoHelper';
import BlogSidebar from '@/components/Blogs/BlogSidebar';
import '@/components/Blogs/BlogsView.css';

export const revalidate = 86400;

function getLeafSlug(catSlug) {
  const parts = String(catSlug || 'blog').split('/').filter(Boolean);
  return parts[parts.length - 1] || 'blog';
}

function slugifyTag(val) {
  return String(val || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function findBlog(blogs, categorySlug, blogSlug) {
  return blogs.find(
    (b) =>
      b.slug === blogSlug &&
      (b.categorySlug === categorySlug || getLeafSlug(b.categorySlug) === categorySlug)
  );
}

export async function generateMetadata({ params }) {
  const { categorySlug, blogSlug } = await params;
  const blogs = await readCollection('blogs');
  const blog = findBlog(blogs, categorySlug, blogSlug);

  if (!blog) {
    return {
      title: 'Blog Not Found | Home Pride',
      robots: { index: false, follow: false },
    };
  }

  const exactUrl = `${SITE_URL}/${getLeafSlug(blog.categorySlug)}/${blog.slug}`;
  return {
    title: blog.seo?.title || `${blog.title} | Home Pride`,
    description: blog.seo?.description || blog.excerpt || blog.title,
    keywords: blog.seo?.keywords || undefined,
    robots: parseRobotsTag(blog.seo?.robots),
    alternates: { canonical: exactUrl },
    openGraph: {
      locale: 'en_US',
      type: 'article',
      title: blog.seo?.title || blog.title,
      description: blog.seo?.description || blog.excerpt || blog.title,
      url: exactUrl,
      images: blog.image ? [{ url: blog.image, alt: blog.alt || blog.title }] : undefined,
    },
  };
}

export default async function CategoryBlogDetailPage({ params }) {
  const { categorySlug, blogSlug } = await params;
  const blogs = await readCollection('blogs');
  const blog = findBlog(blogs, categorySlug, blogSlug);

  if (!blog) {
    notFound();
  }

  const blogCats =
    Array.isArray(blog.categories) && blog.categories.length > 0
      ? blog.categories
      : [{ name: blog.category || 'Blog', slug: blog.categorySlug || 'blog' }];

  return (
    <section className="hp-blogs-page">
      <div className="hp-blogs-layout">
        <article className="hp-blog-detail-article">
          <Link
            href="/tile-adhesive-latest-product-trending-information"
            style={{ color: '#e31e24', fontWeight: 700, textDecoration: 'none', fontSize: 14 }}
          >
            ← Back to All Blogs
          </Link>

          <div
            style={{
              marginTop: 14,
              fontSize: 12,
              fontWeight: 700,
              color: '#e31e24',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              alignItems: 'center',
            }}
          >
            {blogCats.map((c, idx) => (
              <span key={c.slug || idx}>
                {idx > 0 ? ', ' : ''}
                <Link href={`/category/${c.slug}`} style={{ color: '#e31e24', textDecoration: 'none' }}>
                  {c.name}
                </Link>
              </span>
            ))}
            {blog.date ? ` • ${blog.date}` : ''}
            {blog.author ? ` • ${blog.author}` : ''}
          </div>

          <h1
            style={{
              fontFamily: "'Abel', sans-serif",
              fontSize: 'clamp(28px, 3.8vw, 40px)',
              margin: '10px 0 8px',
              lineHeight: 1.2,
              color: '#111827',
            }}
          >
            {blog.title}
          </h1>

          {blog.image && (
            <img
              src={blog.image}
              alt={blog.alt || blog.title}
              className="hp-blog-detail-cover"
             loading="lazy" decoding="async"/>
          )}

          <div
            className="hp-blog-detail-content"
            dangerouslySetInnerHTML={{
              __html: blog.content || `<p>${blog.excerpt || ''}</p>`,
            }}
          />

          {Array.isArray(blog.tags) && blog.tags.length > 0 && (
            <div style={{ marginTop: 28, paddingTop: 18, borderTop: '1px solid #e5e7eb', display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <strong style={{ fontSize: 13, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Tags:</strong>
              {blog.tags.map((tag, idx) => (
                <Link
                  key={`${tag}-${idx}`}
                  href={`/tag/${slugifyTag(tag)}`}
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: '#1f2937',
                    background: '#f3f4f6',
                    border: '1px solid #e5e7eb',
                    padding: '4px 10px',
                    borderRadius: 999,
                    textDecoration: 'none',
                  }}
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
        </article>

        <BlogSidebar blogs={blogs} />
      </div>
    </section>
  );
}
