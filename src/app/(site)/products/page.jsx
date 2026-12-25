import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';
import ProductsIntro from '@/components/ProductsPage/ProductsIntro';
import ProductsGrid from '@/components/ProductsPage/ProductsGrid';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/products', {
    title: 'Products | Home Pride',
    description: 'Explore Home Pride tile adhesives, grouts, waterproofing chemicals, and construction solutions.',
  });
}

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const categorySlug = typeof params?.category === 'string' ? params.category : '';
  const products = await readCollection('products');

  return (
    <main>
      <ProductsIntro />
      <ProductsGrid categorySlug={categorySlug} products={products} />
    </main>
  );
}
