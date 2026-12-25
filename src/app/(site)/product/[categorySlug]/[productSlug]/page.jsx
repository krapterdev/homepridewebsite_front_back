import { readCollection } from '@/lib/dataStore';
import { toProductCards } from '@/lib/payloadTrim';
import { SITE_URL, parseRobotsTag } from '@/lib/seoHelper';
import { getProductCategoryUrlSlug } from '@/lib/productUrl';
import ProductDetails from '@/views/Products/ProductDetails';

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { categorySlug, productSlug } = await params;
  const products = await readCollection('products');
  const product = products.find(
    (item) =>
      getProductCategoryUrlSlug(item.categorySlug) === getProductCategoryUrlSlug(categorySlug) &&
      item.slug === productSlug
  );

  if (!product) {
    return {
      title: 'Product Not Found | Home Pride',
      robots: { index: false, follow: false },
    };
  }

  const exactUrl = `${SITE_URL}/product/${getProductCategoryUrlSlug(product.categorySlug)}/${product.slug}`;
  const rawCanonical = String(product.seo?.canonical || '').trim();
  const canonicalUrl = rawCanonical
    ? rawCanonical.startsWith('http')
      ? rawCanonical
      : `${SITE_URL}${rawCanonical.startsWith('/') ? '' : '/'}${rawCanonical}`
    : exactUrl;

  const title = product.seo?.title || `${product.name} | Home Pride`;
  const description = product.seo?.description || product.name;
  const imgUrl = product.seo?.ogImage || product.images?.[0] || '';
  const imgAlt = product.imageAlts?.[0] || product.seo?.title || product.name;

  return {
    title,
    description,
    keywords: product.seo?.keywords || undefined,
    robots: parseRobotsTag(product.seo?.robots),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      locale: 'en_US',
      type: 'website',
      title,
      description,
      url: exactUrl,
      images: imgUrl ? [{ url: imgUrl, alt: imgAlt }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: imgUrl ? [imgUrl] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { categorySlug, productSlug } = await params;
  const products = await readCollection('products');
  const trimmed = products.map((item) => {
    const isCurrent =
      getProductCategoryUrlSlug(item.categorySlug) === getProductCategoryUrlSlug(categorySlug) &&
      item.slug === productSlug;
    return isCurrent ? item : toProductCards([item])[0];
  });
  return <ProductDetails products={trimmed} />;
}
