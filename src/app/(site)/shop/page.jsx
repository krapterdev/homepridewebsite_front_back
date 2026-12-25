import { readCollection } from "@/lib/dataStore";
import { toProductCards } from "@/lib/payloadTrim";
import { buildPageMetadata } from "@/lib/seoHelper";
import ProductsGrid from "@/components/ProductsPage/ProductsGrid";

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata("/shop", {
    title: "Shop | Home Pride",
    description:
      "Browse all Home Pride tile adhesives, epoxy grouts, waterproofing chemicals, wall care, cleaners, and tiling tools.",
  });
}

export default async function ShopPage({ searchParams }) {
  const params = await searchParams;
  const categorySlug = typeof params?.category === "string" ? params.category : "";
  const products = await readCollection("products");

  return (
    <main>
      <ProductsGrid categorySlug={categorySlug} products={toProductCards(products)} />
    </main>
  );
}
