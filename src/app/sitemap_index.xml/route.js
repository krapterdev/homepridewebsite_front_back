import { renderSitemapIndex } from '@/lib/sitemapHelper';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  return renderSitemapIndex(request);
}
