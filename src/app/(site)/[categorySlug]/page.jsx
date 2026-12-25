import { notFound } from 'next/navigation';
import { getPageSeoByPath } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { categorySlug } = await params;
  const pagePath = `/${decodeURIComponent(categorySlug)}`;
  const seo = await getPageSeoByPath(pagePath).catch(() => null);
  if (!seo) {
    return {
      title: 'Page Not Found | Home Pride',
      robots: { index: false, follow: false },
    };
  }
  return buildPageMetadata(pagePath, {
    title: seo.title || `${categorySlug.replace(/-/g, ' ')} | Home Pride`,
    description: seo.description || '',
  });
}

export default async function DynamicCmsPage({ params }) {
  const { categorySlug } = await params;
  const pagePath = `/${decodeURIComponent(categorySlug)}`;
  const seo = await getPageSeoByPath(pagePath).catch(() => null);

  if (!seo || !seo.contentHtml) {
    notFound();
  }

  return (
    <main
      style={{
        maxWidth: 1180,
        margin: '0 auto',
        padding: '44px 20px 72px',
        fontFamily: "'Raleway', sans-serif",
        color: '#1f2937',
        lineHeight: 1.75,
      }}
    >
      <div
        className="hp-cms-page-content"
        dangerouslySetInnerHTML={{ __html: seo.contentHtml }}
      />
    </main>
  );
}
