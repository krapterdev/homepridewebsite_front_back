import SealerDensifierEpoxyGelPowderPolish from '@/views/NavBar/Solutions/SealerDensifierEpoxyGelPowderPolish';
import CategoryProductsTabs from '@/components/ProductsPage/CategoryProductsTabs';
import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/sealer-densifier-epoxy-gel-powder-polish', {
    title: 'Sealer, Densifier, Epoxy Gel & Powder Polish | Home Pride',
  });
}

export default async function SealerPage() {
  const products = await readCollection('products').catch(() => []);
  return (
    <>
      <SealerDensifierEpoxyGelPowderPolish />
      <CategoryProductsTabs products={products} defaultCategory="marble" />
    </>
  );
}
