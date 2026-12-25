import WallPuttyPlasterPOP from '@/views/NavBar/Solutions/WallPuttyPlasterPOP';
import CategoryProductsTabs from '@/components/ProductsPage/CategoryProductsTabs';
import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/wall-putty-plaster-pop', { title: 'Wall Putty, Plaster & POP | Home Pride' });
}

export default async function WallPuttyPlasterPage() {
  const products = await readCollection('products').catch(() => []);
  return (
    <>
      <WallPuttyPlasterPOP />
      <CategoryProductsTabs products={products} defaultCategory="wallcare" />
    </>
  );
}
