import { readCollection } from '@/lib/dataStore';
import { toBlogCards } from '@/lib/payloadTrim';
import { buildPageMetadata } from '@/lib/seoHelper';
import BlogsView from '@/components/Blogs/BlogsView';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-adhesive-latest-product-trending-information', {
    title: 'Blogs & Latest Tile Adhesive Information | Home Pride',
    description:
      'Read the latest tile adhesive guides, waterproofing tips, wall care advice, and construction chemical news from Home Pride.',
  });
}

export default async function LatestTrendingBlogsPage() {
  const blogs = await readCollection('blogs');
  return <BlogsView blogs={toBlogCards(blogs)} />;
}
