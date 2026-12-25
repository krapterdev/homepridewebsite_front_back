import TileSpacersAdhesiveGroutTrowelsTools from '@/views/NavBar/Solutions/TileSpacersAdhesiveGroutTrowelsTools';
import CategoryProductsTabs from '@/components/ProductsPage/CategoryProductsTabs';
import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-spacers-adhesive-grout-trowels-tools', {
    title: 'Tile Spacers, Adhesive & Grout Trowels Tools | Home Pride',
  });
}

export default async function TileSpacersToolsPage() {
  const products = await readCollection('products').catch(() => []);
  return (
    <>
      <TileSpacersAdhesiveGroutTrowelsTools />
      <CategoryProductsTabs products={products} defaultCategory="tools" />
    </>
  );
}
