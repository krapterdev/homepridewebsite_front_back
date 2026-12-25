import { renderSubSitemap } from '@/lib/sitemapHelper';
export const dynamic = 'force-dynamic';
export async function GET(request) { return renderSubSitemap('product_brand-sitemap.xml', request); }
