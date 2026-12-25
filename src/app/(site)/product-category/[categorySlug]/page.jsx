import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';
import { getProductCategoryUrlSlug } from '@/lib/productUrl';
import ProductsGrid from '@/components/ProductsPage/ProductsGrid';

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { categorySlug } = await params;
  const categories = await readCollection('categories').catch(() => []);
  const norm = getProductCategoryUrlSlug(categorySlug);
  const cat = categories.find(
    (c) => c.slug === categorySlug || getProductCategoryUrlSlug(c.slug) === norm
  );

  return buildPageMetadata(`/product-category/${categorySlug}`, {
    title: cat?.seo?.title || `${cat?.name || categorySlug.replace(/-/g, ' ')} | Home Pride`,
    description: cat?.seo?.description || undefined,
  });
}

export default async function ProductCategoryPage({ params }) {
  const { categorySlug } = await params;
  const [products, categories] = await Promise.all([
    readCollection('products'),
    readCollection('categories').catch(() => []),
  ]);

  const norm = getProductCategoryUrlSlug(categorySlug);
  const category = categories.find(
    (c) => c.slug === categorySlug || getProductCategoryUrlSlug(c.slug) === norm
  );

  const title = category?.name || categorySlug.replace(/-/g, ' ');
  const description = category?.description || '';
  const bannerImage = category?.image || '';

  return (
    <main>
      <section
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '40px 20px 12px',
          fontFamily: "'Raleway', sans-serif",
        }}
      >
        {bannerImage && (
          <div
            style={{
              marginBottom: 22,
              borderRadius: 12,
              overflow: 'hidden',
              maxHeight: 320,
              background: '#f8fafc',
              border: '1px solid #e5e7eb',
            }}
          >
            <img
              src={bannerImage}
              alt={category?.alt || title}
              style={{ width: '100%', maxHeight: 320, objectFit: 'cover', display: 'block' }}
             loading="lazy" decoding="async"/>
          </div>
        )}

        <h1
          style={{
            fontFamily: "'Abel', sans-serif",
            fontSize: 'clamp(28px, 3.8vw, 42px)',
            margin: '0 0 14px',
            color: '#111827',
            textTransform: 'capitalize',
          }}
        >
          {title}
        </h1>

        {description && (
          <div
            style={{
              color: '#374151',
              fontSize: 16,
              lineHeight: 1.75,
            }}
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
      </section>

      <ProductsGrid categorySlug={categorySlug} products={products} />
    </main>
  );
}
