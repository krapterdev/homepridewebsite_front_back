import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';
import BlogsView from '@/components/Blogs/BlogsView';
import ProductsGrid from '@/components/ProductsPage/ProductsGrid';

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
  return buildPageMetadata(`/tag/${tagSlug}`, {
    title: `${label} | Blogs & Products | Home Pride`,
    description: `Articles and products tagged with ${label} from Home Pride.`,
  });
}

export default async function BlogTagPage({ params }) {
  const { tagSlug } = await params;
  const target = slugifyTag(decodeURIComponent(tagSlug));

  const [blogs, products] = await Promise.all([
    readCollection('blogs'),
    readCollection('products'),
  ]);

  let displayTag = decodeURIComponent(tagSlug).replace(/-/g, ' ');

  const matchingBlogs = blogs.filter((b) => {
    if (!Array.isArray(b.tags)) return false;
    const hit = b.tags.find((t) => slugifyTag(t) === target);
    if (hit) {
      displayTag = hit;
      return true;
    }
    return false;
  });

  const matchingProducts = products.filter((p) => {
    if (!Array.isArray(p.tags)) return false;
    const hit = p.tags.find((t) => slugifyTag(t) === target);
    if (hit) {
      displayTag = hit;
      return true;
    }
    return false;
  });

  return (
    <main>
      <BlogsView
        blogs={matchingBlogs}
        allBlogs={blogs}
        categoryTitle={`Tag: ${displayTag}`}
      />
      {matchingProducts.length > 0 && (
        <section style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px 40px' }}>
          <h2 style={{ fontFamily: "'Abel', sans-serif", fontSize: 28, margin: '0 0 12px', color: '#111827' }}>
            Related Products ({displayTag})
          </h2>
          <ProductsGrid categorySlug="" products={matchingProducts} />
        </section>
      )}
    </main>
  );
}
