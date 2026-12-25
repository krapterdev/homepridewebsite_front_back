import { getSiteSetting } from '@/lib/dataStore';
import { getSiteOrigin } from '@/lib/sitemapHelper';

export const dynamic = 'force-dynamic';

const ROBOTS_CACHE_HEADERS = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
  'CDN-Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
  'Vercel-CDN-Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
};

export async function GET(request) {
  const origin = getSiteOrigin(request);
  const fallback = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${origin}/sitemap_index.xml`;

  try {
    const setting = await getSiteSetting('robots_txt');
    let content = setting?.content ? String(setting.content) : fallback;
    if (!/Sitemap:/i.test(content)) {
      content += `\n\nSitemap: ${origin}/sitemap_index.xml`;
    }
    return new Response(content.trim() + '\n', { headers: ROBOTS_CACHE_HEADERS });
  } catch {
    return new Response(fallback + '\n', { headers: ROBOTS_CACHE_HEADERS });
  }
}
