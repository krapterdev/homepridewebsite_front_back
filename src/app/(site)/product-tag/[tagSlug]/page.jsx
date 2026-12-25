import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';
import ProductsGrid from '@/components/ProductsPage/ProductsGrid';
import BlogsView from '@/components/Blogs/BlogsView';

export const revalidate = 86400;

function slugifyTag(val) {
  return String(val || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function generateMetadata({ params }) {
  const { tagSlug } = await params;
  const label = decodeURIComponent(tagSlug).replace(/-/g, ' ');
  return buildPageMetadata(`/product-tag/${tagSlug}`, {
    title: `${label} | Product Tag | Home Pride`,
    description: `Browse Home Pride products tagged with ${label}.`,
  });
}

export default async function ProductTagPage({ params }) {
  const { tagSlug } = await params;
  const target = slugifyTag(decodeURIComponent(tagSlug));
  const [products, blogs] = await Promise.all([
    readCollection('products'),
    readCollection('blogs'),
  ]);

  let displayTag = decodeURIComponent(tagSlug).replace(/-/g, ' ');
  const matchingProducts = products.filter((p) => {
    if (!Array.isArray(p.tags)) return false;
    const hit = p.tags.find((t) => slugifyTag(t) === target);
    if (hit) {
      displayTag = hit;
      return true;
    }
    return false;
  });

  const matchingBlogs = blogs.filter((b) => {
    if (!Array.isArray(b.tags)) return false;
    return b.tags.some((t) => slugifyTag(t) === target);
  });

  return (
    <main>
      <section style={{ maxWidth: 1240, margin: '0 auto', padding: '42px 20px 8px' }}>
        <p style={{ margin: '0 0 6px', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#e31e24' }}>
          Product Tag
        </p>
        <h1 style={{ fontFamily: "'Abel', sans-serif", fontSize: 'clamp(28px, 3.6vw, 40px)', margin: 0, color: '#111827', textTransform: 'capitalize' }}>
          {displayTag}
        </h1>
      </section>
      <ProductsGrid categorySlug="" products={matchingProducts} />

      {matchingBlogs.length > 0 && (
        <section style={{ maxWidth: 1240, margin: '0 auto', padding: '16px 20px 40px' }}>
          <h2 style={{ fontFamily: "'Abel', sans-serif", fontSize: 28, margin: '0 0 8px', color: '#111827' }}>
            Related Blogs ({displayTag})
          </h2>
          <BlogsView blogs={matchingBlogs} allBlogs={blogs} />
        </section>
      )}
    </main>
  );
}
