import TileEpoxyGrout from '@/views/NavBar/Solutions/TileEpoxyGrout';
import CategoryProductsTabs from '@/components/ProductsPage/CategoryProductsTabs';
import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-epoxy-grout', { title: 'Tile Epoxy Grout | Home Pride' });
}

export default async function TileEpoxyGroutPage() {
  const products = await readCollection('products').catch(() => []);
  return (
    <>
      <TileEpoxyGrout />
      <CategoryProductsTabs products={products} defaultCategory="grouts" />
    </>
  );
}
