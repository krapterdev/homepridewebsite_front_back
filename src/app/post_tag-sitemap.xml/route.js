import { renderSubSitemap } from '@/lib/sitemapHelper';
export const dynamic = 'force-dynamic';
export async function GET(request) { return renderSubSitemap('post_tag-sitemap.xml', request); }
