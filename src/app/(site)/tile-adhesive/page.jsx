import TileAdhesive from '@/views/NavBar/Solutions/TileAdhesive';
import CategoryProductsTabs from '@/components/ProductsPage/CategoryProductsTabs';
import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-adhesive', { title: 'Tile Adhesive Solutions | Home Pride' });
}

export default async function TileAdhesivePage() {
  const products = await readCollection('products').catch(() => []);
  return (
    <>
      <TileAdhesive />
      <CategoryProductsTabs products={products} defaultCategory="tile-adhesive" />
    </>
  );
}
