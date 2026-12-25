import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import SchemaInjector from '@/components/common/SchemaInjector';
import RouteLoader from '@/components/common/RouteLoader';
import { readCollection } from '@/lib/dataStore';
import { toMenuProducts, toSchemaList } from '@/lib/payloadTrim';

export default async function SiteLayout({ children }) {
  let menuProducts = [];
  let categories = [];
  let colorShades = [];
  let pageSeoList = [];

  try {
    const [allProducts, allCategories, allShades, allSeo] = await Promise.all([
      readCollection('products'),
      readCollection('categories'),
      readCollection('colorShades'),
      readCollection('pageSeo'),
    ]);
    menuProducts = toMenuProducts(allProducts);
    categories = allCategories.filter((c) => c.isActive !== false);
    colorShades = allShades.filter((s) => s.isActive !== false);
    pageSeoList = toSchemaList(allSeo);
  } catch {
    // Fallback inside Navbar
  }

  return (
    <>
      <RouteLoader />
      <SchemaInjector pageSeoList={pageSeoList} />
      <Navbar menuProducts={menuProducts} categories={categories} colorShades={colorShades} />
      <main>{children}</main>
      <Footer />
    </>
  );
}
