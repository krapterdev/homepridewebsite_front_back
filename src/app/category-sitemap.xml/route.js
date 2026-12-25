import { renderSubSitemap } from '@/lib/sitemapHelper';
export const dynamic = 'force-dynamic';
export async function GET(request) { return renderSubSitemap('category-sitemap.xml', request); }
