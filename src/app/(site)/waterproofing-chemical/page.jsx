import WaterproofingChemical from '@/views/NavBar/Solutions/WaterproofingChemical';
import CategoryProductsTabs from '@/components/ProductsPage/CategoryProductsTabs';
import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/waterproofing-chemical', { title: 'Waterproofing Chemical | Home Pride' });
}

export default async function WaterproofingChemicalPage() {
  const products = await readCollection('products').catch(() => []);
  return (
    <>
      <WaterproofingChemical />
      <CategoryProductsTabs products={products} defaultCategory="waterproofing" />
    </>
  );
}
